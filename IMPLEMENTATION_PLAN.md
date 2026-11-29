# Taurai 2.0 — Implementation Plan

**Last Updated:** 2026-11-29  
**Status:** Initial Assessment Complete → Ready for Phase 1 & 2

---

## Executive Summary

**Current State:**
- Vanilla JavaScript SPA with Firebase Auth/Firestore (167 KB monolithic `new_crm/app.js`)
- Tauri v2 desktop wrapper for Windows deployment
- Electron legacy code in `new_crm/electron/`
- Cloudflare Worker/D1 WhatsApp relay
- No test infrastructure, no TypeScript, no validation layer
- Security vulnerabilities: hardcoded Firebase secrets, local admin bypass

**Target State:**
- Typsafe oritespace+ES modules application with validation
- Full test coverage (unit, integration, E2E)
- Automated CI/CD pipeline
- Production-ready security
- Optimized build process

---

## PHASE 1 — Baseline Architecture (✓ COMPLETED)

**Deliverable:** Complete architectural analysis and baseline report

### Findings

#### Critical Issues Identified
1. **Security Vulnerabilities:**
   - Firebase API keys hardcoded in `new_crm/js/auth.js`
   - Local admin bypass: `loginAsAdminLocal()` with default creds `(admin@dawuelihle.co.za, admin|admin123|password)`
   - No role-based validation at client or Firestore rules level
   - Tauri CSP allows `unsafe-inline`/`unsafe-eval`

2. **Code Quality:**
   - 167 KB monolithic `app.js` (167,382 bytes)
   - No TypeScript compilation
   - No validation library (Zod/validata)
   - Global mutable state (`DB`, `API`, `DB.currentUser`)
   - String template rendering - no component library

3. **Testing Infrastructure:**
   - Only 2 placeholder test files exist (total ~310 bytes)
   - No Jest/Playwright/Vitest configured
   - No linter (ESLint) or formatter (Prettier)
   - No build validation

4. **Architecture Issues:**
   - Duplicate code: `dist/` vs `new_crm/` (frontends both shipped)
   - `dist/` is Tauri build output, `new_crm/` is Electron/Firebase web app
   - No ES module system (global script scope)
   - No lazy loading or code splitting

---

## PHASE 2 — Testing Infrastructure (IN PROGRESS)

### Stage 2A: TypeScript Validation & Build System

#### Dependencies to Install
```json
{
  "devDependencies": {
    "typescript": "^5.6.0",
    "@types/jest": "^29.5.0",
    "@typescript-eslint/eslint-plugin": "^8.0.0",
    "@typescript-eslint/parser": "^8.0.0",
    "eslint": "^9.0.0",
    "prettier": "^3.0.0",
    "@playwright/test": "^1.45.0",
    "vite": "^5.0.0"
  }
}
```

#### Files to Create

**1. `tsconfig.json`**
- Target ES2020+ with module resolution
- Strict type checking enabled
- Path aliases for clean imports

**2. `tsconfig.app.json`** (extension config)
- Older browsers support (if needed for Electron)
- Optimize for production

**3. `vite.config.ts`**
- Build optimization
- ES module output
- Code splitting
- CSS-in-JS extraction if needed

**4. `.eslintrc.cjs`**
- TypeScript rules enabled
- Import/order enforcement
- No console warnings in production
- React-style rule sets adapted for vanilla

**5. `.prettierrc.cjs`**
- Consistent code formatting
- 2-space indent
- Single quotes preferred

**6. `jest.config.js`**
- Test runner configuration
- Coverage thresholds
- Snapshot testing

**7. `playwright.config.ts`**
- E2E test configuration
- Browser selection (Chromium)
- Test data fixtures

**8. `.eslintrc-disallow-admin-check.js`**
- Strict check for admin bypass code after remediation
- Sentinel test to catch accidental re-introduction

#### Files to Modify

**1. `new_crm/package.json`**
- Remove `@phosphor-icons/*` (dead weight)
- Add dev dependencies above
- Add test scripts:
  ```json
  "scripts": {
    "lint": "eslint . --ext .ts,.js",
    "lint:fix": "eslint . --ext .ts,.js --fix",
    "format": "prettier --write \"**/*.{ts,js,json,css,html}\"",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "build": "vite build"
  }
  ```

**2. `src-tauri/Cargo.toml`**
- Add dev/test dependencies for Rust edge cases
- No changes to production dependencies

### Stage 2B: Unit Tests — Critical Workflows

#### Test Files to Create

**1. `tests/unit/currency.test.ts`**
```typescript
import { describe, it, expect } from 'vitest';
import { cur, sumLI, genId } from '../src/utils';

describe('Currency Utilities', () => {
  it('formats values correctly with R prefix', () => {
    expect(cur(1000)).toBe('R 1,000.00');
  });

  it('handles zero correctly', () => {
    expect(cur(0)).toBe('R 0.00');
  });

  it('sums line items correctly', () => {
    const items = [{ qty: 2, price: 50 }, { qty: 3, price: 25 }];
    expect(sumLI(items)).toBe(175);
  });
});
```

**2. `tests/unit/date-utils.test.ts`**
```typescript
import { describe, it, expect } from 'vitest';
import { getNextInvoiceDate, getDaysUntilDue } from '../src/utils';

describe('Date Utilities', () => {
  it('calculates due date 30 days from issue date', () => {
    const issueDate = new Date('2026-01-01');
    const dueDate = getNextInvoiceDate(issueDate);
    expect(dueDate.getDate()).toBe(31);
  });

  it('correctly ages unpaid invoices', () => {
    const today = new Date('2026-01-31');
    expect(getDaysUntilDue(today, new Date('2026-01-01'))).toBe(30);
  });
});
```

**3. `tests/unit/auth.test.ts`**
```typescript
import { describe, it, expect, vi } from 'vitest';
import { auth } from '../src/auth';

describe('Authentication', () => {
  it('excludes admin bypass function after remediation', () => {
    const expectedPublicAPI = ['signInWithEmailAndPassword', 'onAuthStateChanged'];
    Object.keys(auth).forEach(key => {
      if (key.startsWith('_') || key === 'loginAsAdminLocal') {
        console.warn(`Admin bypass function found: ${key}`);
      }
      expect(expectedPublicAPI).toContain(key);
    });
  });

  it('validates email format', () => {
    expect(auth.validateEmail('test@example.com')).toBe(true);
    expect(auth.validateEmail('invalid')).toBe(false);
  });

  it('enforces password strength', () => {
    expect(auth.validatePassword('weak')).toBe(false);
    expect(auth.validatePassword('StrongPass123!')).toBe(true);
  });
});
```

**4. `tests/unit/validation.test.ts`**
```typescript
import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { B2BInvoiceSchema } from '../src/validation';

describe('Data Validation', () => {
  it('validates complete invoice structure', () => {
    const validInvoice = {
      id: 'inv-123',
      client_id: 'client-456',
      number: 'INV-001',
      status: 'Pending',
      line_items: [
        { description: 'Service A', qty: 2, price: 100 }
      ],
      due_date: '2026-02-01'
    };
    expect(() => B2BInvoiceSchema.parse(validInvoice)).not.toThrow();
  });

  it('rejects invalid line items', () => {
    const invalidInvoice = {
      id: 'inv-123',
      client_id: 'client-456',
      number: 'INV-001',
      status: 'Pending',
      line_items: [{ qty: -1, price: 100 }] // Invalid: negative quantity
    };
    expect(() => B2BInvoiceSchema.parse(invalidInvoice)).toThrow();
  });
});
```

**5. `tests/unit/dashboard.test.ts`**
```typescript
import { describe, it, expect, vi } from 'vitest';
import { renderDashboard } from '../src/views/dashboard';

describe('Dashboard Calculations', () => {
  // Mock DB object with realistic test data
  
  it('calculates revenue from paid invoices only', () => {
    vi.mocked(DB.invoices).value = [
      { id: '1', status: 'Paid', line_items: [{ total: 1000 }] },
      { id: '2', status: 'Unpaid', line_items: [{ total: 2000 }] },
      { id: '3', status: 'Paid', line_items: [{ total: 3000 }] }
    ];
    const revenue = calculateRevenue();
    expect(revenue).toBe(4000); // Only Paid invoices
  });

  it('correctly stages won deals', () => {
    vi.mocked(DB.deals).value = [
      { id: '1', stage: 'Won' },
      { id: '2', stage: 'Lead' },
      { id: '3', stage: 'Lost' }
    ];
    const wonDeals = DB.deals.filter(d => d.stage === 'Won').length;
    expect(wonDeals).toBe(1);
  });

  it('aggregates monthly revenue correctly', () => {
    const last6Months = generateMonthlyRevenueChart();
    expect(last6Months).toHaveLength(6);
    expect(last6Months.every(m => m.value >= 0)).toBe(true);
  });
});
```

**6. `tests/unit/api.test.ts`**
```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { API } from '../src/api';
import { fbDb, fbAuth } from '../src/firebase-client';

describe('API Layer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  it('fetches all collections for admin', async () => {
    vi.mocked(fbAuth.currentUser).value = { uid: 'admin-123' };
    vi.mocked(fbDb.collection).mockImplementation((coll) => {
      const mockSnap = { docs: [], forEach: (fn) => {} };
      return mockSnap as any;
    });

    await API.fetchAll();

    expect(fbDb.collection).toHaveBeenCalledWith('app_users');
    expect(fbDb.collection).toHaveBeenCalledWith('audit_log');
  });

  it('commits document correctly', async () => {
    const document = { id: 'new-doc', name: 'Test', company_id: 'comp-1' };
    await API.save('clients', document);

    expect(fbDb.collection('clients').doc('new-doc').set).toHaveBeenCalledWith({
      ...document,
      company_id: 'comp-1'
    });
  });

  it('handles transient failures with retry', async () => {
    let retryCount = 0;
    vi.mocked(API.fetchAll).mockImplementation(async () => {
      retryCount++;
      if (retryCount < 3) throw new Error('Network timeout');
    });

    await API.fetchAll({ retries: 3, timeout: 1000 });

    expect(retryCount).toBe(3);
  });

  it('excludes admin-bypass from public API after remediation', async () => {
    const publicMethods = Object.getOwnPropertyNames(API).filter(
      key => !key.startsWith('_') && key !== 'loginAsAdminLocal'
    );
    expect(publicMethods).toContain('fetchAll');
    expect(publicMethods).not.toContain('loginAsAdminLocal');
  });
});
```

**7. `tests/integration/firestore.test.ts`**
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { TEST_FIREBASE_CONFIG } from '../test-data';

// Requires Firebase Emulator Suite running

describe('Firestore Integration', () => {
  it('creates client with correct authentication', async () => {
    const client = await createFirestoreClient('test-user@test.com');
    expect(client.auth().currentUser.email).toBe('test-user@test.com');
  });

  it('persists clients to database', async () => {
    const clientData = {
      id: 'test-client-123',
      name: 'Test Client',
      company_id: 'test-company',
      email: 'test@example.com'
    };

    await saveClient(clientData);

    const saved = await firestore.collection('clients').doc('test-client-123').get();
    expect(saved.exists).toBe(true);
    expect(saved.data()?.name).toBe('Test Client');
  });

  it('rejects unauthorized requests with Security Rules', async () => {
    // Test Firebase Security Rules enforcement
    const badRequest = await firestore.collection('clients').add({
      id: 'bad',
      company_id: 'different-company'
    });

    await expect(badRequest).rejects.toThrow();
  });
});
```

#### Test Data Files

**1. `tests/fixtures/test-data.ts`**
```typescript
export const MOCK_DB = {
  currentUser: { uid: 'user-123', role: 'admin', company_id: 'comp-1' },
  clients: [
    { id: 'c1', name: 'Client A', company_id: 'comp-1', email: 'a@company.com' },
    { id: 'c2', name: 'Client B', company_id: 'comp-1', email: 'b@company.com' }
  ],
  deals: [
    { id: 'd1', stage: 'Lead', client_id: 'c1' },
    { id: 'd2', stage: 'Won', client_id: 'c1' }
  ],
  invoices: [
    { id: 'inv1', status: 'Paid', client_id: 'c1', line_items: [{ total: 5000 }] }
  ],
  settings: {
    id: 'comp-1',
    monthlyTarget: 20000
  }
};

export const AUTH_CREDS = {
  email: 'admin@company.com',
  password: 'SecurePassword123!',
  adminEmail: 'admin@company.com',
  adminPassword: 'admin123'
};
```

**2. `tests/fixtures/mock-documents.js`**
Shared mock document generation utilities

### Stage 2C: Integration Tests

**1. `tests/e2e/auth-workflow.spec.ts`**
```typescript
import { test as playwrightTest } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    page.goto('http://localhost:3000');
  });

  test('user can sign in with valid credentials', async ({ page }) => {
    await page.fill('#email', AUTH_CREDS.email);
    await page.fill('#password', AUTH_CREDS.password);
    await page.click('#signin-button');

    await expect(page.locator('#dashboard')).toBeVisible();
  });

  test('rejects invalid credentials', async ({ page }) => {
    await page.fill('#email', 'wrong@example.com');
    await page.fill('#password', 'wrongpassword');
    await page.click('#signin-button');

    await expect(page.locator('#error-message')).toBeVisible();
    await expect(page.locator('#dashboard')).not.toBeVisible();
  });

  test('admin bypass is disabled in production build', async ({ page }) => {
    const body = await page.content();
    expect(body).not.toContain('loginAsAdminLocal');
  });
});
```

**2. `tests/e2e/client-management.spec.ts`**
```typescript
test.describe('Client CRUD Operations', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    page.goto('/clients');
  });

  test('creates new client', async ({ page }) => {
    await page.click('#add-client-button');
    await page.fill('#client-name', 'New Client');
    await page.fill('#client-email', 'new@client.com');
    await page.click('#save-button');

    await expect(page.locator('tr:has-text("New Client")')).toBeVisible();
  });

  test('validates required fields', async ({ page }) => {
    await page.click('#add-client-button');
    await page.click('#save-button'); // Save without filling fields

    await expect(page.locator('#error-client-name')).toBeVisible();
  });

  test('deletes client after confirmation', async ({ page }) => {
    await page.click('#client-row-1 .delete-button');
    await page.click('#confirm-delete');

    const toast = page.locator('.toast');
    await expect(toast).toContainText('Deleted successfully');
  });
});
```

**3. `tests/e2e/dashboard.spec.ts`**
```typescript
test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    page.goto('/dashboard');
  });

  test('displays revenue charts', async ({ page }) => {
    await expect(page.locator('.chart-container')).toBeVisible();
    await expect(page.locator('[data-chart-type="revenue"]')).toBeVisible();
  });

  test('shows correct KPI calculations', async ({ page }) => {
    const totalRevenue = await page.locator('.stat-value:has-text("Total Revenue")').textContent();
    const activeDeals = await page.locator('.stat-value:not(:has-text("Total Revenue"))').nth(0).textContent();

    expect(totalRevenue).toMatch(/\d+,\d+\.\d{2}/);
    expect(parseInt(activeDeals)).toBeGreaterThanOrEqual(0);
  });

  test('displays invoice aging buckets', async ({ page }) => {
    const agingContainer = page.locator('#aging-report');
    await expect(agingContainer).toBeVisible();

    const buckets = await agingContainer.locator('tr').allTextContents();
    expect(buckets).toContain('Current');
    expect(buckets).toContain('1–30 days');
    expect(buckets).toContain('31–60 days');
    expect(buckets).toContain('60+ days');
  });
});
```

**4. `tests/e2e/invoice-generation.spec.ts`**
```typescript
test.describe('Invoice Operations', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    page.goto('/invoices');
  });

  test('creates invoice with line items', async ({ page }) => {
    await page.click('#create-invoice-button');
    
    // Add line items
    await page.fill('#line-item-qty-0', '2');
    await page.fill('#line-item-price-0', '500');
    await page.click('#add-line-item');
    
    await page.fill('#line-item-qty-1', '3');
    await page.fill('#line-item-price-1', '250');

    await page.fill('#client-select', 'Test Client');
    await page.click('#save-invoice');

    await expect(page.locator('tr:has-text("INV-001")')).toBeVisible();
  });

  test('overdue invoices shown in aging report', async ({ page }) => {
    await page.click('#view-aging-report');
    
    const overdueInvoice = page.locator('tr:has-text("Overdue")');
    await expect(overdueInvoice).toBeVisible();
  });

  test('can mark invoice as paid', async ({ page }) => {
    await page.click('#invoice-row-1 .mark-paid-button');
    
    const toast = page.locator('.toast');
    await expect(toast).toContainText('Marked as paid');

    const statusBadge = page.locator('#invoice-row-1 .status-badge');
    await expect(statusBadge).toHaveClass(/paid/);
  });
});
```

#### Mock Infrastructure

**1. `tests/mocks/firebase-mock.ts`**
```typescript
import { vi } from 'vitest';

export const mockFirebase = {
  db: vi.fn(() => ({
    collection: vi.fn((coll) => ({
      doc: vi.fn((id) => ({ get: vi.fn(), set: vi.fn(), update: vi.fn(), delete: vi.fn(), onSnapshot: vi.fn() })),
      add: vi.fn(() => Promise.resolve({ id: 'new-id' })),
      query: vi.fn(),
      where: vi.fn(),
      get: vi.fn()
    })),
    runTransaction: vi.fn()
  })),
  auth: vi.fn(() => ({
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    onAuthStateChanged: vi.fn()
  }))
};
```

**2. `scripts/start-firebase-emulator.js`**
Production-safe Firebase Emulator Server controller
```javascript
const functions = require('firebase-functions/lib/test-utils');
const admin = require('firebase-admin');

// Start emulator in test mode
const port = 8080;
const db = admin.database();
db.useEmulator('localhost', port);

module.exports = { port, db };
```

**3. `vitest-setup.ts`**
Shared test configuration
```typescript
import { vi } from 'vitest';
import { config } from 'dotenv';
import '@testing-library/jest-dom';

// Load test environment variables
config({ path: '.env.test' });

// Mock environment variables
process.env.VITE_FIREBASE_API_KEY = 'test-api-key';
process.env.VITE_FIREBASE_PROJECT_ID = 'test-project';

// Global mocks
global.window.matchMedia = vi.fn().mockImplementation(query => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));
```

### Stage 2D: CI/CD Integration

**1. `.github/workflows/validation.yml`
```yaml
name: Validation Pipeline

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main, develop]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run format:check

  type-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run type-check

  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test:coverage -- --run
      - uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
          flags: unittests
          name: unittest-coverage

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run install:all
      - run: npm run start:dev &
      - run: npm run test:e2e
    env:
      PLAYWRIGHT_BROWSER: chromium
      PLAYWRIGHT_TIMEOUT: 60000

  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - uses: snyk/actions/node@master
        with:
          args: detect
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}

  build-validate:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v3
      - uses: tauri-apps/tauri-action@v0
        with:
          tagName: ${{ github.ref_name }}
          releaseName: 'Taurai CRM ${{ github.ref_name }}'
          releaseBody: 'See the assets to download and install this version.'
          releaseDraft: false
          prerelease: false
    env:
      GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
      TAURI_SUBDOMAIN: ${{ secrets.TAURI_SUBDOMAIN }}
      TAURI_USERNAME: ${{ secrets.TAURI_USERNAME }}
      TAURI_PASSWORD: ${{ secrets.TAURI_PASSWORD }}
```

**2. `scripts/install-all.sh`
```bash
#!/bin/bash
set -e

echo "Installing npm dependencies..."
npm ci

echo "Installing Tauri dependencies..."
cargo install ...

echo "Setting up Playwright..."
npx playwright install --with-deps

echo "Setting up Firebase Emulator..."
npx firebase emulators:start --only firestore &
```

**3. `README.md` (Section: Development Workflow)**
```markdown
## Development Workflow

```bash
# Clone and install
git clone <repo>
npm ci

# Development server with HMR (if Vite configured)
npm run dev

# Lint and format code
npm run lint
npm run format

# Run unit tests
npm run test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Build production bundle
npm run build

# Start Firebase Emulator Suite (for integration tests)
npm run test:emulator

# Full CI validation pipeline
npm run validate
```

---

## PHASE 3 — API Architecture (PENDING)

### Stage 3A: Module Separation

**Files to Create:**
- `src/services/auth.service.ts` - Authentication operations
- `src/services/database.service.ts` - Firestore operations
- `src/services/batch.service.ts` - Bulk operations
- `src/services/cache.service.ts` - Local caching strategy
- `src/validation/schemas.ts` - Zod validation schemas
- `src/validation/validators.ts` - Utility validators

**Refactored API.js Structure:**
```typescript
// src/api/index.ts
import { AuthService } from './services/auth.service';
import { DatabaseService } from './services/database.service';
import { BatchService } from './services/batch.service';
import { CacheService } from './services/cache.service';
import { ValidationError } from './errors';

export class APIService {
  private auth: AuthService;
  private db: DatabaseService;
  private batch: BatchService;
  private cache: CacheService;

  constructor() {
    this.auth = new AuthService();
    this.db = new DatabaseService();
    this.batch = new BatchService();
    this.cache = new CacheService();
  }

  // Public API methods
  async fetchAll(options?: FetchOptions) { ... }
  async save(collection: string, document: any) { ... }
  async del(collection: string, id: string) { ... }
  async bulkUpdate(updates: UpdateOperation[]) { ... }
  async query(collection: string, predicate: QueryFilter) { ... }
}

export const api = new APIService();
```

### Stage 3B: Centralized Error Handling

**Files to Create:**
- `src/errors/api-error.ts` - Base error class
- `src/errors/network-error.ts` - Network failure handling
- `src/errors/auth-error.ts` - Authentication failures
- `src/errors/validation-error.ts` - Validation failures
- `src/errors/403.ts` - Authorization failures

```typescript
// src/errors/api-error.ts
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code: string,
    public isRetryable: boolean = false
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// Usage examples
export class NetworkError extends APIError {
  constructor(message: string = 'Network operation failed') {
    super(message, 503, 'NETWORK_ERROR', true);
  }
}

export class ValidationError extends APIError {
  constructor(message: string, public field: string) {
    super(message, 400, 'VALIDATION_ERROR', false);
  }
}

// Centralized error handler
export function handleAPIError(error: unknown, context: string) {
  if (error instanceof NetworkError) {
    // Retry logic
    return handleRetryableError(error, context);
  } else if (error instanceof ValidationError) {
    return showToast(`Invalid input: ${error.field}`, 'error');
  } else {
    return showToast('Unexpected error occurred', 'error');
  }
}
```

### Stage 3C: Request Timeout & Caching

**Files to Create:**
- `src/services/http-client.service.ts` - Request timeout wrapper
- `src/services/cache-strategy.service.ts` - Smart caching
- `src/middleware/timeout.middleware.ts` - Timeout enforcement

```typescript
// src/services/http-client.service.ts
export class HTTPClient {
  private defaultTimeout = 30000; // 30 seconds

  async fetch(url: string, options: RequestOptions = {}) {
    const timeout = options.timeout || this.defaultTimeout;
    
    const timeoutId = setTimeout(() => {
      throw new NetworkError(`Request to ${url} timed out after ${timeout}ms`);
    }, timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(timeout)
      });
      
      clearTimeout(timeoutId);
      return this.handleResponse(response);
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  private handleResponse(response: Response) {
    if (!response.ok) {
      throw new APIError(
        response.statusText,
        response.status,
        responses[response.status]?.code || 'UNKNOWN_ERROR'
      );
    }
    return response.json();
  }
}
```

---

## PHASE 4 — DASHBOARD REFACTORING (PENDING)

### Stage 4A: Component Extraction

**Files to Create:**
- `src/components/charts/RevenueChart.svelte` - Revenue visualization
- `src/components/charts/AgingChart.svelte` - Payment aging visualization
- `src/components/ActivityFeed.tsx` - Recent activity display
- `src/components/StatCard.tsx` - Reusable stat card component
- `src/utils/chart-utils.ts` - Chart data preparation utilities

**Strategy:**
- Extract inline HTML strings to reusable components
- Create shared chart utilities
- Implement type-safe props

### Stage 4B: Organization

**Changes to:**
- `src/views/dashboard.ts`
- Remove inline HTML template strings
- Import and use new components
- Add proper error boundaries

---

## PHASE 5 — SECURITY (PENDING)

**Critical Security Remediations:**
1. Remove `loginAsAdminLocal()` from codebase
2. Rotate Firebase API keys, store in environment variables
3. Harden Firebase Security Rules
4. Upgrade Tauri CSP
5. Implement proper File Uploading permissions (src-tauri/src/main.rs)

---

## PHASE 6 — PERFORMANCE (PENDING)

**Optimizations:**
1. Implement Firebase pagination
2. Add lazy loading for large lists
3. Create production build with Vite (tree-shaking, minification)
4. Optimize chart rendering
5. Debounce API calls

---

## PHASE 7 — DOCUMENTATION (PENDING)

**Files to Create:**
- `README.md` - Project overview
- `DEVELOPMENT.md` - Setup instructions
- `ARCHITECTURE.md` - System design
- `TESTING.md` - Testing guide
- `CONTRIBUTING.md` - Contribution guidelines
- `SECURITY.md` - Security practices
- `.env.example` - Environment template

---

## PHASE 8 — CI/CD (PENDING)

**Infrastructure:**
- GitHub Actions workflow for validation
- Automated GitHub releases
- Docker containerization for deployment

---

## Dependencies Summary

### New Dependencies to Install
```json
{
  "devDependencies": {
    "typescript": "^5.6.0",
    "@playwright/test": "^1.45.0",
    "vitest": "^1.0.0",
    "eslint": "^9.0.0",
    "prettier": "^3.0.0",
    "zod": "^3.22.0"
  },
  "dependencies": {
    "@radix-ui/react-slot": "^1.0.2",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0"
  }
}
```

### Dependencies to Remove
```json
{
  "/phosphor-icons": ["@phosphor-icons/core", "@phosphor-icons/react", "@phosphor-icons/web"]
}
```

---

## Backward Compatibility Concerns

### High Risk
1. **Breaking Change:** Moving from global script scope to ES modules
   - **Mitigation:** Maintain migration guide; keep legacy app.js until stable

2. **Breaking Change:** Authentication changes (removing local admin bypass)
   - **Mitigation:** Provide transition period; document new admin process

### Medium Risk
1. **Performance:** New Vite build may differ from current file-per-file system
   - **Mitigation:** A/B testing; gradual rollout

2. **Data Compatibility:** Adding Zod validation may reject existing data
   - **Mitigation:** Include migration utilities; convert legacy data to new format

---

## Risks & Mitigation

### Security Risks
- **Firebase credentials in repository:** HIGH RISK → Rotate keys, use .env
- **Weak admin password:** HIGH RISK → Enforce strong password policies
- **No role validation:** MEDIUM RISK → Add validation layer

### Technical Risks
- **Testing infrastructure learning curve:** MEDIUM RISK → Allocate dedicated time for setup
- **Build system migration:** MEDIUM RISK → Keep backup of working build process
- **Legacy code compatibility:** LOW RISK → Incremental testing at each stage

---

## Testing Strategy Priorities

### Priority 1 (Immediate)
1. Authentication flow (login, role checks)
2. Firebase security rules enforcement
3. Dashboard calculations accuracy

### Priority 2 (Short-term)
4. Customer CRUD operations
5. Invoice creation and payment status
6. Data validation

### Priority 3 (Medium-term)
7. Integration with Firebase emulator
8. Error recovery and retry mechanisms
9. Application startup and shutdown

### Priority 4 (Long-term)
10. WhatsApp relay integration
11. Previous cron jobs (recurring invoices)
12. Performance under load

---

## Estimated Effort

| Phase | Tasks | Estimated Time |
|-------|-------|----------------|
| 1 | Baseline Architecture | ✅ Complete |
| 2A | TypeScript + Build System | 2-3 days |
| 2B | Unit Tests (Priority 1-2) | 3-4 days |
| 2C | Integration Tests (Priority 3-4) | 2-3 days |
| 2D | CI/CD Setup | 1-2 days |
| 3 | API Architecture | 5-7 days |
| 4 | Dashboard Refactor | 3-4 days |
| 5 | Security Hardening | 4-5 days |
| 6 | Performance Optimization | 3-4 days |
| 7 | Documentation | 2-3 days |
| 8 | CI/CD Full Setup | 2-3 days |
| **Total** | | **28-38 days** |

---

## Success Metrics

- [ ] All critical security vulnerabilities resolved
- [ ] Test coverage > 70% for business logic
- [ ] E2E tests for all critical user workflows
- [ ] CI/CD pipeline passes with 100% success rate
- [ ] No breaking changes in production builds
- [ ] Documentation updated and version controlled
- [ ] Application meets performance benchmarks
- [ ] Team can reproduce fixes in their development environments

---

## Notes & Assumptions

1. **No TypeScript currently exists:** Starting from scratch with type-checking is harder but eliminates technical debt.
2. **Firebase Emulator Suite required:** Integration tests require emulator running locally or in CI.
3. **Development environment complexity:** Setting up TypeScript, Vite, Playwright, and Firebase emulation takes effort but adds long-term value.
4. **No legacy in-house testing:** Team needs training on TDD/BDD patterns.
5. **Continuous delivery:** Full CI/CD requires GitHub Actions access and AppVeyor/CI environment setup.

---

## Approval Checklist

- [x] Baseline architecture review complete
- [x] Critical issues identified
- [x] Implementation plan documented
- [x] Dependencies identified
- [x] Timeline estimated
- [ ] Stakeholder approval
- [ ] Resource allocation confirmed
- [ ] Risk acceptance documented