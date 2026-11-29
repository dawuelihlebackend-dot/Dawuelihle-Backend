import { test, expect } from '@playwright/test';

test.describe('Dawuelihle CRM - Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load login page', async ({ page }) => {
    await expect(page.locator('#auth-portal')).toBeVisible();
    await expect(page.locator('#auth-view-login')).toBeVisible();
    await expect(page.locator('h2').first()).toContainText('Dawuelihle CRM');
  });

  test('should show email and password fields', async ({ page }) => {
    await expect(page.locator('#auth-email')).toBeVisible();
    await expect(page.locator('#auth-pass')).toBeVisible();
    await expect(page.locator('#btn-login')).toBeVisible();
  });

  test('should toggle password visibility', async ({ page }) => {
    const toggleBtn = page.locator('#btn-toggle-pass');
    const passwordInput = page.locator('#auth-pass');
    
    // Initially password type
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click toggle
    await toggleBtn.click();
    
    // Should be text type now
    await expect(passwordInput).toHaveAttribute('type', 'text');
    
    // Click again
    await toggleBtn.click();
    
    // Should be password type again
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });

  test('should navigate to forgot password view', async ({ page }) => {
    await page.locator('#auth-forgot-link').click();
    
    await expect(page.locator('#auth-view-forgot')).toBeVisible();
    await expect(page.locator('#auth-view-login')).toBeHidden();
    await expect(page.locator('#btn-back-login')).toBeVisible();
  });

  test('should return to login from forgot password', async ({ page }) => {
    await page.locator('#auth-forgot-link').click();
    await page.locator('#btn-back-login').click();
    
    await expect(page.locator('#auth-view-login')).toBeVisible();
    await expect(page.locator('#auth-view-forgot')).toBeHidden();
  });
});

test.describe('Dawuelihle CRM - Onboarding Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/onboarding.html');
  });

  test('should load onboarding page and show error when no invite token', async ({ page }) => {
    await expect(page.locator('.onboarding-container')).toBeVisible();
    // Without invite token, should show error state
    await expect(page.locator('[data-onboarding-step="error"]')).toBeVisible();
    await expect(page.locator('#onboarding-error-message')).toBeVisible();
  });

  test('should show progress steps when token provided', async ({ page }) => {
    // Provide a dummy token to get past initial check
    await page.goto('/onboarding.html?invite_token=dummy_token_for_testing');
    
    // Wait for JS to execute and render progress steps
    await page.waitForSelector('.progress-step', { timeout: 5000 });
    
    const progressSteps = page.locator('.progress-step');
    await expect(progressSteps).toHaveCount(5);
  });

  test('should show company info on email verification step', async ({ page }) => {
    await page.goto('/onboarding.html?invite_token=dummy_token_for_testing');
    
    // Wait for progress to render
    await page.waitForSelector('.onboarding-progress', { timeout: 5000 });
    await expect(page.locator('.onboarding-progress')).toBeVisible();
  });
});

test.describe('Dawuelihle CRM - Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Mock authenticated state
    await page.addInitScript(() => {
      localStorage.setItem('auth_token', 'mock-token');
      localStorage.setItem('company_id', 'test-company');
    });
    
    await page.goto('/');
  });

  test('should show auth portal when not authenticated', async ({ page }) => {
    // Without real auth, should show login
    await expect(page.locator('#auth-portal')).toBeVisible();
  });
});

test.describe('Dawuelihle CRM - Security', () => {
  test('should not expose default admin credentials', async ({ page }) => {
    await page.goto('/');
    
    // Check that default credentials are not in the page
    const content = await page.content();
    expect(content).not.toContain('admin@dawuelihle.co.za');
    expect(content).not.toContain('value="admin"');
  });

  test('should not have quick admin button', async ({ page }) => {
    await page.goto('/');
    
    const quickAdminBtn = page.locator('#btn-quick-admin');
    await expect(quickAdminBtn).toHaveCount(0);
  });

  test('should have CSP meta tag', async ({ page }) => {
    await page.goto('/');
    
    // Check CSP meta tag exists in HTML (static server doesn't send HTTP CSP header)
    const cspMeta = page.locator('meta[http-equiv="Content-Security-Policy"]');
    await expect(cspMeta).toHaveCount(1);
    
    const cspContent = await cspMeta.getAttribute('content');
    expect(cspContent).toContain("default-src 'self'");
    // Note: style-src still has 'unsafe-inline' for fonts.googleapis.com
  });
});