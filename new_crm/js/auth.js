/* ══════════════════════════════════════════════════════════
   BOOT & AUTHENTICATION — FIREBASE
══════════════════════════════════════════════════════════ */

const firebaseConfig = {
  apiKey: 'AIzaSyBGLh32GBwRCQ37TejhJT05mo8lDWlbvBM',
  authDomain: 'dawuelihle-crm.firebaseapp.com',
  databaseURL: 'https://dawuelihle-crm-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'dawuelihle-crm',
  storageBucket: 'dawuelihle-crm.firebasestorage.app',
  messagingSenderId: '446384072942',
  appId: '1:446384072942:web:9817079d8ff7760359abff',
  measurementId: 'G-8LPPDVERKN',
};

const fbApp = firebase.initializeApp(firebaseConfig);
const fbAuth = firebase.auth();
const fbDb = firebase.firestore();

try {
  const origWarn = console.warn;
  console.warn = function (...args) {
    if (args[0] && typeof args[0] === 'string') {
      if (args[0].includes('will be deprecated in the future')) return;
      if (args[0].includes('BloomFilter error')) return;
    }
    origWarn.apply(console, args);
  };
  fbDb.enablePersistence({ synchronizeTabs: true }).catch(function (e) {
    console.warn('Persistence:', e.code);
  });
} catch (err) {
  console.warn('Firestore persistence setup error:', err);
}

/* ── Exported Validation Functions (for testing) ───────────────── */

/**
 * Validate email format
 */
function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
function validatePassword(password) {
  if (!password || typeof password !== 'string') return false;
  // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
}

/**
 * Get current authenticated user
 */
function getCurrentUser() {
  return fbAuth.currentUser;
}

/**
 * Store auth token in localStorage
 */
function storeAuthToken(token) {
  if (token) localStorage.setItem('auth_token', token);
}

/**
 * Retrieve auth token from localStorage
 */
function getAuthToken() {
  return localStorage.getItem('auth_token');
}

/**
 * Clear auth token from localStorage
 */
function clearAuthToken() {
  localStorage.removeItem('auth_token');
}

/**
 * Set company ID in localStorage
 */
function setCompanyId(companyId) {
  if (companyId) localStorage.setItem('company_id', companyId);
}

/**
 * Get company ID from localStorage
 */
function getCompanyId() {
  return localStorage.getItem('company_id');
}

/**
 * Clear company ID from localStorage
 */
function clearCompanyId() {
  localStorage.removeItem('company_id');
}

/* ── Membership Service Integration ────────────────────────── */

/**
 * Initialize MembershipService with current Firebase instances
 * @returns {Promise<MembershipService|null>}
 */
async function initializeMembershipService() {
  if (typeof MembershipService === 'undefined' || !fbAuth.currentUser) {
    return null;
  }
  try {
    // Dynamic import or check if MembershipService is available globally
    if (typeof getMembershipService === 'function') {
      const membershipService = getMembershipService(fbDb, fbAuth);
      return membershipService;
    }
  } catch (error) {
    console.warn('MembershipService not available:', error);
  }
  return null;
}

/**
 * Get current user's membership data
 * @returns {Promise<UserModel|null>}
 */
async function getCurrentUserMembership() {
  const membershipService = await initializeMembershipService();
  if (!membershipService) return null;
  return membershipService.getCurrentUserMembership();
}

/**
 * Check if current user has a specific permission
 * @param {string} permission - Permission to check
 * @returns {Promise<boolean>}
 */
async function checkUserPermission(permission) {
  const membershipService = await initializeMembershipService();
  if (!membershipService) return false;
  
  const user = await membershipService.getCurrentUserMembership();
  if (!user) return false;
  
  return membershipService.checkPermission(user, permission);
}

/**
 * Get user's role display name
 * @returns {Promise<string>}
 */
async function getCurrentUserRoleDisplayName() {
  const membershipService = await initializeMembershipService();
  if (!membershipService) return 'Unknown';
  
  const user = await membershipService.getCurrentUserMembership();
  if (!user) return 'Unknown';
  
  // Import getRoleDisplayName if available
  if (typeof getRoleDisplayName === 'function') {
    return getRoleDisplayName(user.role);
  }
  return user.role;
}

/* ── Auth UI Helpers ─────────────────────────────────── */
function showAuthError(msg, isSuccess = false) {
  const errEl = isSuccess ? el('auth-success') : el('auth-error');
  const otherEl = isSuccess ? el('auth-error') : el('auth-success');
  if (otherEl) otherEl.style.display = 'none';
  if (errEl) {
    let displayMsg = msg;
    if (typeof msg === 'string') {
      if (
        msg.includes('invalid-credential') ||
        msg.includes('wrong-password') ||
        msg.includes('user-not-found')
      ) {
        displayMsg = 'Invalid email or password. Please verify your credentials.';
      } else if (msg.includes('too-many-requests')) {
        displayMsg =
          'Access temporarily locked due to many failed attempts. Try again later or reset password.';
      } else if (msg.includes('network-request-failed')) {
        displayMsg = 'Network connection failed. Please check your internet connection.';
      } else if (msg.includes('user-disabled')) {
        displayMsg = 'This account has been disabled. Please contact your administrator.';
      }
    }
    errEl.textContent = displayMsg;
    errEl.style.display = 'block';
  }
}

function clearAuthErrors() {
  if (el('auth-error')) el('auth-error').style.display = 'none';
  if (el('auth-success')) el('auth-success').style.display = 'none';
}

function toggleAuthLoading(btnId, isLoading, customText) {
  const btn = el(btnId);
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.original) btn.dataset.original = btn.innerHTML;
    btn.innerHTML = customText || 'Please wait...';
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.dataset.original || 'Sign In';
    btn.disabled = false;
  }
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateAuth(email, pass, isSignup = false) {
  if (!email || !emailRegex.test(email)) return 'Please enter a valid email address.';
  if (!pass) return 'Please enter a password.';
  if (isSignup) {
    if (pass.length < 8) return 'Password must be at least 8 characters long.';
  }
  return null;
}

/* ── Password Visibility Toggle Feature ─────────────── */
function setupPasswordToggle(btnId, inputId, eyeId, eyeOffId) {
  const btn = el(btnId);
  const input = el(inputId);
  const eye = el(eyeId);
  const eyeOff = el(eyeOffId);
  if (!btn || !input) return;
  btn.onclick = e => {
    e.preventDefault();
    if (input.type === 'password') {
      input.type = 'text';
      if (eye) eye.style.display = 'none';
      if (eyeOff) eyeOff.style.display = 'block';
      btn.title = 'Hide password';
    } else {
      input.type = 'password';
      if (eye) eye.style.display = 'block';
      if (eyeOff) eyeOff.style.display = 'none';
      btn.title = 'Show password';
    }
  };
}
setupPasswordToggle('btn-toggle-pass', 'auth-pass', 'eye-icon', 'eye-off-icon');
setupPasswordToggle(
  'btn-toggle-update-pass',
  'auth-update-pass',
  'eye-icon-update',
  'eye-off-icon-update'
);

/* ── Keyboard Enter Key Support ─────────────────────── */
['auth-email', 'auth-pass'].forEach(id => {
  const elem = el(id);
  if (elem) {
    elem.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const btn = el('btn-login');
        if (btn && !btn.disabled) btn.click();
      }
    });
  }
});
if (el('auth-forgot-email')) {
  el('auth-forgot-email').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const btn = el('btn-send-reset');
      if (btn && !btn.disabled) btn.click();
    }
  });
}
if (el('auth-update-pass')) {
  el('auth-update-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const btn = el('btn-update-pass');
      if (btn && !btn.disabled) btn.click();
    }
  });
}

/* ── Reveal signup button if invite link ───────────── */
if (new URLSearchParams(window.location.search).has('invite')) {
  const signupBtn = el('btn-signup');
  if (signupBtn) signupBtn.style.display = 'flex';
}

/* ── Forgot password navigation ─────────────────────── */
if (el('auth-forgot-link'))
  el('auth-forgot-link').onclick = e => {
    e.preventDefault();
    clearAuthErrors();
    el('auth-view-login').style.display = 'none';
    el('auth-view-forgot').style.display = 'block';
  };
if (el('btn-back-login'))
  el('btn-back-login').onclick = () => {
    clearAuthErrors();
    el('auth-view-forgot').style.display = 'none';
    el('auth-view-login').style.display = 'block';
  };

/* ── Sign In ─────────────────────────────────────────── */
if (el('btn-login'))
  el('btn-login').onclick = async () => {
    clearAuthErrors();
    const emailInput = el('auth-email');
    const passInput = el('auth-pass');
    const email = (emailInput ? emailInput.value : '').trim();
    const pass = passInput ? passInput.value : '';

    const vErr = validateAuth(email, pass);
    if (vErr) {
      showAuthError(vErr);
      return;
    }

    toggleAuthLoading('btn-login', true, 'Signing in...');
    try {
      await fbAuth.signInWithEmailAndPassword(email, pass);
      toggleAuthLoading('btn-login', true, 'Loading workspace...');
    } catch (error) {
      toggleAuthLoading('btn-login', false);
      showAuthError(error.message || 'Login failed. Please check your credentials.');
    }
  };

/* ── Signup ──────────────────────────────────────────── */
if (el('btn-signup'))
  el('btn-signup').onclick = async () => {
    clearAuthErrors();
    const email = (el('auth-email').value || '').trim();
    const pass = el('auth-pass').value;
    const vErr = validateAuth(email, pass, true);
    if (vErr) {
      showAuthError(vErr);
      return;
    }
    toggleAuthLoading('btn-signup', true, 'Creating account...');
    try {
      await fbAuth.createUserWithEmailAndPassword(email, pass);
      toggleAuthLoading('btn-signup', true, 'Loading workspace...');
    } catch (error) {
      toggleAuthLoading('btn-signup', false);
      showAuthError(error.message);
    }
  };

/* ── Send Password Reset Email ──────────────────────── */
if (el('btn-send-reset'))
  el('btn-send-reset').onclick = async () => {
    clearAuthErrors();
    const email = (el('auth-forgot-email').value || '').trim();
    if (!email || !emailRegex.test(email)) {
      showAuthError('Please enter a valid email address.');
      return;
    }
    toggleAuthLoading('btn-send-reset', true, 'Sending link...');
    try {
      await fbAuth.sendPasswordResetEmail(email);
      showAuthError('Password reset link sent! Please check your email.', true);
    } catch (error) {
      showAuthError(error.message);
    }
    toggleAuthLoading('btn-send-reset', false);
  };

/* ── Update Password ────────────────────────────────── */
if (el('btn-update-pass'))
  el('btn-update-pass').onclick = async () => {
    clearAuthErrors();
    const pass = el('auth-update-pass').value;
    if (pass.length < 8) {
      showAuthError('Password must be at least 8 characters long.');
      return;
    }
    toggleAuthLoading('btn-update-pass', true, 'Updating...');
    try {
      const user = fbAuth.currentUser;
      if (user) {
        await user.updatePassword(pass);
        showAuthError('Password updated successfully! Redirecting...', true);
        setTimeout(() => window.location.reload(), 1500);
      } else {
        showAuthError('No authenticated user found. Please log in again.');
      }
    } catch (error) {
      showAuthError(error.message);
    }
    toggleAuthLoading('btn-update-pass', false);
  };

/* ── Auth State Listener ────────────────────────────── */
fbAuth.onAuthStateChanged(async user => {
  if (user) {
    toggleAuthLoading('btn-login', true, 'Loading workspace...');
    try {
      const userDoc = await fbDb.collection('app_users').doc(user.uid).get();
      if (userDoc.exists) {
        const userData = userDoc.data();
        
        // Check for legacy roles (technician, worker) - these should use Employee Portal
        if (userData.role === 'technician' || userData.role === 'worker') {
          await fbAuth.signOut();
          toggleAuthLoading('btn-login', false);
          showAuthError(
            'Access denied. Employee accounts must log in through the Employee Portal.'
          );
          return;
        }
        
        // Check for valid role using membership system
        const validRoles = ['super_admin', 'owner', 'admin', 'manager', 'employee'];
        if (!validRoles.includes(userData.role)) {
          await fbAuth.signOut();
          toggleAuthLoading('btn-login', false);
          showAuthError(
            'Invalid role configuration. Please contact your administrator.'
          );
          return;
        }
        
        // Check if user is active
        if (userData.isActive === false) {
          await fbAuth.signOut();
          toggleAuthLoading('btn-login', false);
          showAuthError(
            'Your account has been deactivated. Please contact your administrator.'
          );
          return;
        }
      } else {
        // User document doesn't exist - this shouldn't happen for authenticated users
        console.warn('User document not found for:', user.uid);
      }
    } catch (authCheckErr) {
      console.warn('Auth check non-fatal error:', authCheckErr);
    }

    try {
      await API.fetchAll();
    } catch (apiErr) {
      console.error('API.fetchAll error:', apiErr);
    }

    try {
      el('auth-portal').style.display = 'none';
      el('app').style.display = 'flex';
      renderSidebar();
      if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar();
      renderDashboard();
    } catch (uiErr) {
      console.error('UI render error:', uiErr);
      el('auth-portal').style.display = 'none';
      el('app').style.display = 'flex';
    }

    toggleAuthLoading('btn-login', false);

    // Background automations
    if (typeof checkAndRunMonthlyAutomations === 'function') {
      try {
        checkAndRunMonthlyAutomations();
      } catch {
        // Ignore automation errors
      }
    }
  } else {
    toggleAuthLoading('btn-login', false);
    el('auth-portal').style.display = 'flex';
    el('app').style.display = 'none';
  }
});

/* ── Exports ───────────────────────────────────────────────── */
// Attach to window for global access in the app
if (typeof window !== 'undefined') {
  window.Auth = {
    validateEmail,
    validatePassword,
    getCurrentUser,
    storeAuthToken,
    getAuthToken,
    clearAuthToken,
    setCompanyId,
    getCompanyId,
    clearCompanyId,
    // Membership integration
    getCurrentUserMembership,
    checkUserPermission,
    getCurrentUserRoleDisplayName,
  };
}

// Also export for testing (vite/vitest) - use globalThis for cross-environment compatibility
if (typeof globalThis !== 'undefined' && !globalThis.__TAURAI_EXPORTS__) {
  globalThis.__TAURAI_EXPORTS__ = {
    validateEmail,
    validatePassword,
    getCurrentUser,
    storeAuthToken,
    getAuthToken,
    clearAuthToken,
    setCompanyId,
    getCompanyId,
    clearCompanyId,
    // Membership integration
    getCurrentUserMembership,
    checkUserPermission,
    getCurrentUserRoleDisplayName,
  };
}
