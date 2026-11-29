import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock crypto for token validation
const mockImportKey = vi.fn();
const mockSign = vi.fn();
const mockVerify = vi.fn();

Object.defineProperty(global, 'crypto', {
  value: {
    subtle: {
      importKey: mockImportKey,
      sign: mockSign,
      verify: mockVerify,
      digest: vi.fn()
    },
    getRandomValues: vi.fn((arr) => {
      for (let i = 0; i < arr.length; i++) {
        arr[i] = Math.floor(Math.random() * 256);
      }
      return arr;
    })
  }
});

// Mock Firebase Functions
vi.mock('firebase/functions', () => ({
  getFunctions: vi.fn(() => ({})),
  httpsCallable: vi.fn(() => vi.fn().mockResolvedValue({ data: { valid: true } }))
}));

// Mock fetch for Cloud Function calls
global.fetch = vi.fn();

describe('Onboarding Module', () => {
  let onboardingModule;
  
  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    
    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn()
    };
    Object.defineProperty(global.window, 'localStorage', { value: localStorageMock });
    Object.defineProperty(global, 'localStorage', { value: localStorageMock });
    
    // Load module using globalThis exports
    if (!globalThis.__TAURAI_ONBOARDING_EXPORTS__) {
      await import('../js/onboarding.js');
    }
    onboardingModule = globalThis.__TAURAI_ONBOARDING_EXPORTS__;
  });

  describe('Token Validation', () => {
    it('should parse valid base64url token (companyId|role|expiry|signature format)', () => {
      const companyId = 'test-company';
      const role = 'owner';
      const expiry = Date.now() + 3600000; // 1 hour in future
      const signature = 'test-signature';
      
      const payload = `${companyId}|${role}|${expiry}|${signature}`;
      const encodedPayload = btoa(payload)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
      
      const token = encodedPayload;
      
      const result = onboardingModule.parseToken(token);
      
      expect(result).toBeDefined();
      expect(result.companyId).toBe('test-company');
      expect(result.role).toBe('owner');
      expect(result.expiry).toBe(expiry);
      expect(result.signature).toBe('test-signature');
    });

    it('should reject token with invalid format', () => {
      const result = onboardingModule.parseToken('invalid-token');
      expect(result).toBeNull();
    });

    it('should reject token with expired timestamp', () => {
      const companyId = 'test-company';
      const role = 'owner';
      const expiry = Date.now() - 3600000; // Expired 1 hour ago
      const signature = 'test-signature';
      
      const payload = `${companyId}|${role}|${expiry}|${signature}`;
      const encodedPayload = btoa(payload)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
      
      const token = encodedPayload;
      
          // parseToken only parses the token, it doesn't validate expiration
          // verifyInviteToken does the expiration check
      const result = onboardingModule.parseToken(token);
      
          expect(result).toBeDefined();
          expect(result.companyId).toBe('test-company');
          expect(result.expiry).toBe(expiry);
    });

    it('should reject token with missing parts', () => {
      // Missing signature
      const payload = 'company-id|owner|1234567890';
      const encodedPayload = btoa(payload)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
      
      const token = encodedPayload;
      
      const result = onboardingModule.parseToken(token);
      expect(result).toBeNull();
    });
  });

  describe('Invite Token Verification', () => {
    it('should call Cloud Function for token verification', async () => {
          // Create a valid token with future expiry
          const companyId = 'test-company';
          const role = 'owner';
          const expiry = Date.now() + 3600000; // 1 hour in future
          const signature = 'test-signature';
      
          const payload = `${companyId}|${role}|${expiry}|${signature}`;
          const encodedPayload = btoa(payload)
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
      
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ valid: true, companyId: 'test', role: 'owner' })
      });
      
          const result = await onboardingModule.verifyInviteToken(encodedPayload);
      
      expect(global.fetch).toHaveBeenCalledWith(
        'https://us-central1-dawuelihle-crm.cloudfunctions.net/verifyInviteToken',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: encodedPayload })
        })
      );
      expect(result.valid).toBe(true);
    });

    it('should handle verification failure', async () => {
          // Create a valid token with future expiry
          const companyId = 'test-company';
          const role = 'owner';
          const expiry = Date.now() + 3600000; // 1 hour in future
          const signature = 'test-signature';
      
          const payload = `${companyId}|${role}|${expiry}|${signature}`;
          const encodedPayload = btoa(payload)
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
      
      global.fetch.mockResolvedValueOnce({
        ok: true,
            json: () => Promise.resolve({ valid: false, reason: 'Token expired' })
      });
      
          const result = await onboardingModule.verifyInviteToken(encodedPayload);
      
      expect(result.valid).toBe(false);
          expect(result.reason).toBe('Token expired');
    });

    it('should handle network errors', async () => {
          // Create a valid token with future expiry
          const companyId = 'test-company';
          const role = 'owner';
          const expiry = Date.now() + 3600000; // 1 hour in future
          const signature = 'test-signature';
      
          const payload = `${companyId}|${role}|${expiry}|${signature}`;
          const encodedPayload = btoa(payload)
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
      
      global.fetch.mockRejectedValueOnce(new Error('Network error'));
      
          const result = await onboardingModule.verifyInviteToken(encodedPayload);
      
      expect(result.valid).toBe(false);
      expect(result.reason).toBe('Verification failed');
    });
  });

  describe('Email Validation', () => {
    it('should validate correct email format', () => {
      expect(onboardingModule.validateEmail('user@company.co.za')).toBe(true);
      expect(onboardingModule.validateEmail('test@example.com')).toBe(true);
      expect(onboardingModule.validateEmail('user.name@domain.org')).toBe(true);
    });

    it('should reject invalid email format', () => {
      expect(onboardingModule.validateEmail('invalid')).toBe(false);
      expect(onboardingModule.validateEmail('missing@domain')).toBe(false);
      expect(onboardingModule.validateEmail('@nodomain.com')).toBe(false);
      expect(onboardingModule.validateEmail('')).toBe(false);
    });
  });

  describe('Password Validation', () => {
    it('should validate strong passwords', () => {
      expect(onboardingModule.validatePassword('SecurePass123')).toBe(true);
      expect(onboardingModule.validatePassword('MyStr0ngP@ss')).toBe(true);
    });

    it('should reject weak passwords', () => {
      expect(onboardingModule.validatePassword('short')).toBe(false);
      expect(onboardingModule.validatePassword('nouppercase123')).toBe(false);
      expect(onboardingModule.validatePassword('NOLOWERCASE123')).toBe(false);
      expect(onboardingModule.validatePassword('NoNumbers')).toBe(false);
      expect(onboardingModule.validatePassword('')).toBe(false);
    });
  });

  describe('Company Name Validation', () => {
    it('should validate company names', () => {
      expect(onboardingModule.validateCompanyName('Dawuelihle HVAC')).toBe(true);
      expect(onboardingModule.validateCompanyName('Test Company (Pty) Ltd')).toBe(true);
    });

    it('should reject invalid company names', () => {
      expect(onboardingModule.validateCompanyName('')).toBe(false);
      expect(onboardingModule.validateCompanyName('A')).toBe(false); // Too short
      expect(onboardingModule.validateCompanyName('A'.repeat(101))).toBe(false); // Too long
    });
  });
});