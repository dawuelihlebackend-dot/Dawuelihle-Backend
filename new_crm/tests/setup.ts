// Test setup file - runs before each test file
import { vi } from 'vitest';

// Create a comprehensive mock Firebase object for global scope
const mockFirebase = {
  initializeApp: vi.fn(() => ({})),
  auth: vi.fn(() => ({
    currentUser: null,
    onAuthStateChanged: vi.fn((callback) => callback(null)),
    signInWithEmailAndPassword: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    sendPasswordResetEmail: vi.fn(),
    updatePassword: vi.fn(),
    updateProfile: vi.fn()
  })),
  firestore: vi.fn(() => ({
    enablePersistence: vi.fn().mockResolvedValue(undefined),
    collection: vi.fn(),
    doc: vi.fn(),
    getDoc: vi.fn(),
    getDocs: vi.fn(),
    setDoc: vi.fn(),
    updateDoc: vi.fn(),
    deleteDoc: vi.fn(),
    query: vi.fn(),
    where: vi.fn(),
    orderBy: vi.fn(),
    limit: vi.fn(),
    onSnapshot: vi.fn(),
    writeBatch: vi.fn(() => ({
      set: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      commit: vi.fn()
    })),
    serverTimestamp: vi.fn(() => new Date()),
    Timestamp: { now: () => ({ seconds: Date.now() / 1000, nanoseconds: 0 }) }
  })),
  functions: vi.fn(() => ({})),
  apps: [],
  SDK_VERSION: 'test'
};

// Set global firebase before any modules load
global.firebase = mockFirebase;

// Mock Firebase modules for ESM imports
vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
  getApp: vi.fn()
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({
    currentUser: null,
    onAuthStateChanged: vi.fn((callback) => callback(null)),
    signInWithEmailAndPassword: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    sendPasswordResetEmail: vi.fn(),
    updatePassword: vi.fn(),
    updateProfile: vi.fn()
  })),
  EmailAuthProvider: { PROVIDER_ID: 'password' },
  reauthenticateWithCredential: vi.fn(),
  OAuthProvider: vi.fn(),
  GithubAuthProvider: vi.fn(),
  GoogleAuthProvider: vi.fn(),
  FacebookAuthProvider: vi.fn(),
  TwitterAuthProvider: vi.fn(),
  PhoneAuthProvider: vi.fn(),
  RecaptchaVerifier: vi.fn()
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  collection: vi.fn(),
  doc: vi.fn(),
  getDoc: vi.fn(),
  getDocs: vi.fn(),
  setDoc: vi.fn(),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
  query: vi.fn(),
  where: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
  onSnapshot: vi.fn(),
  writeBatch: vi.fn(() => ({
    set: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    commit: vi.fn()
  })),
  serverTimestamp: vi.fn(() => new Date()),
  Timestamp: { now: () => ({ seconds: Date.now() / 1000, nanoseconds: 0 }) }
}));

vi.mock('firebase/functions', () => ({
  getFunctions: vi.fn(() => ({})),
  httpsCallable: vi.fn(() => vi.fn().mockResolvedValue({ data: { valid: true } }))
}));

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn()
};

// Setup window mock before any tests run
// happy-dom provides window, but we need to ensure it's available
if (typeof global.window === 'undefined') {
  global.window = {} as any;
}
Object.defineProperty(global.window, 'localStorage', { value: localStorageMock });
Object.defineProperty(global.window, 'location', {
  value: { href: 'http://localhost', origin: 'http://localhost' },
  writable: true
});

// Also set on global for direct access
Object.defineProperty(global, 'localStorage', { value: localStorageMock });

// Mock fetch
global.fetch = vi.fn();

// Mock crypto for token validation
Object.defineProperty(global, 'crypto', {
  value: {
    subtle: {
      importKey: vi.fn(),
      sign: vi.fn(),
      verify: vi.fn(),
      digest: vi.fn()
    },
    getRandomValues: vi.fn((arr: Uint8Array) => {
      for (let i = 0; i < arr.length; i++) {
        arr[i] = Math.floor(Math.random() * 256);
      }
      return arr;
    })
  }
});

// Console suppression for clean test output
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;
console.error = (...args) => {
  if (args[0]?.includes?.('act(...')) return;
  originalConsoleError.apply(console, args);
};
console.warn = (...args) => {
  if (args[0]?.includes?.('act(...')) return;
  originalConsoleWarn.apply(console, args);
};

// Reset all mocks before each test
beforeEach(() => {
  vi.clearAllMocks();
  localStorageMock.getItem.mockReset();
  localStorageMock.setItem.mockReset();
  localStorageMock.removeItem.mockReset();
  localStorageMock.clear.mockReset();
  global.fetch.mockReset();
});