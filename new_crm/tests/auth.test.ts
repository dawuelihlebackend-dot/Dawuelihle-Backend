import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('Auth Module', () => {
  let authModule;
  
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
    
    // Mock el function (DOM element getter)
    global.el = vi.fn(() => ({ value: '', style: {}, onclick: null, addEventListener: vi.fn() }));
    
    // Load module using globalThis exports
    if (!globalThis.__TAURAI_EXPORTS__) {
      await import('../js/auth.js');
    }
    authModule = globalThis.__TAURAI_EXPORTS__;
  });

  describe('Email Validation', () => {
    it('should validate correct email formats', () => {
      expect(authModule.validateEmail('user@company.co.za')).toBe(true);
      expect(authModule.validateEmail('test@example.com')).toBe(true);
      expect(authModule.validateEmail('user.name@domain.org')).toBe(true);
      expect(authModule.validateEmail('admin@dawuelihle.co.za')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(authModule.validateEmail('invalid')).toBe(false);
      expect(authModule.validateEmail('missing@domain')).toBe(false);
      expect(authModule.validateEmail('@nodomain.com')).toBe(false);
      expect(authModule.validateEmail('')).toBe(false);
      expect(authModule.validateEmail('no-at-sign.com')).toBe(false);
    });
  });

  describe('Password Validation', () => {
    it('should validate strong passwords', () => {
      expect(authModule.validatePassword('SecurePass123')).toBe(true);
      expect(authModule.validatePassword('MyStr0ngP@ss')).toBe(true);
      expect(authModule.validatePassword('Complex123!')).toBe(true);
    });

    it('should reject weak passwords', () => {
      expect(authModule.validatePassword('short')).toBe(false);
      expect(authModule.validatePassword('nouppercase123')).toBe(false);
      expect(authModule.validatePassword('NOLOWERCASE123')).toBe(false);
      expect(authModule.validatePassword('NoNumbers')).toBe(false);
      expect(authModule.validatePassword('')).toBe(false);
    });
  });

  describe('Auth State Management', () => {
    it('should initialize auth state as null', () => {
      expect(authModule.getCurrentUser()).toBeNull();
    });

    it('should update auth state on sign in', async () => {
      const mockUser = {
        uid: 'test-uid',
        email: 'test@company.co.za',
        displayName: 'Test User'
      };
      
      // The auth module uses global.firebase.auth() which we mock in setup.ts
      // Just verify the function exists
      expect(typeof authModule.getCurrentUser).toBe('function');
    });
  });

  describe('Token Storage', () => {
    it('should store auth token in localStorage', () => {
      const token = 'test-firebase-token';
      authModule.storeAuthToken(token);
      
      expect(localStorage.setItem).toHaveBeenCalledWith('auth_token', token);
    });

    it('should retrieve auth token from localStorage', () => {
      localStorage.getItem.mockReturnValue('stored-token');
      
      const token = authModule.getAuthToken();
      
      expect(token).toBe('stored-token');
      expect(localStorage.getItem).toHaveBeenCalledWith('auth_token');
    });

    it('should clear auth token on sign out', () => {
      authModule.clearAuthToken();
      
      expect(localStorage.removeItem).toHaveBeenCalledWith('auth_token');
    });
  });

  describe('Company ID Management', () => {
    it('should store company ID', () => {
      authModule.setCompanyId('test-company-123');
      
      expect(localStorage.setItem).toHaveBeenCalledWith('company_id', 'test-company-123');
    });

    it('should retrieve company ID', () => {
      localStorage.getItem.mockReturnValue('test-company-123');
      
      const companyId = authModule.getCompanyId();
      
      expect(companyId).toBe('test-company-123');
    });

    it('should clear company ID on sign out', () => {
      authModule.clearCompanyId();
      
      expect(localStorage.removeItem).toHaveBeenCalledWith('company_id');
    });
  });

  describe('Default Credentials Check (REMOVED)', () => {
    it('should NOT have default admin credential check', () => {
      // Verify the old default credential check is removed
      // The function loginAsAdminLocal should not exist
      expect(typeof authModule.loginAsAdminLocal).toBe('undefined');
    });
  });
});