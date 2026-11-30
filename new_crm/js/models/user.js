/* ══════════════════════════════════════════════════════════
   USER MODEL — Company-scoped user with role hierarchy
══════════════════════════════════════════════════════════ */

/**
 * Role hierarchy (ascending privilege)
 * @readonly
 * @enum {string}
 */
export const ROLES = /** @type {const} */ Object.freeze({
  SUPER_ADMIN: 'super_admin', // Platform-level administration
  OWNER: 'owner', // Company owner - full control
  ADMIN: 'admin', // Company admin - delegated management
  MANAGER: 'manager', // Manager - authorized business operations
  EMPLOYEE: 'employee', // Employee - limited assigned access
});

/**
 * Role value type (the actual string values used in Firestore)
 * @typedef {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} RoleValue
 */

/**
 * Role permissions mapping
 * @readonly
 */
export const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.SUPER_ADMIN]: [
    'platform.manage',
    'companies.create',
    'companies.read',
    'companies.update',
    'companies.delete',
    'users.manage_all',
    'billing.manage_all',
    'audit.read_all',
  ],
  [ROLES.OWNER]: [
    'company.manage',
    'company.settings',
    'company.billing',
    'company.delete',
    'users.invite',
    'users.manage',
    'users.change_role',
    'data.export',
    'integrations.manage',
  ],
  [ROLES.ADMIN]: [
    'company.settings',
    'users.invite',
    'users.manage',
    'users.change_role',
    'data.read_all',
    'data.write_all',
    'reports.generate',
    'integrations.configure',
  ],
  [ROLES.MANAGER]: [
    'team.manage',
    'team.reports',
    'data.read_department',
    'data.write_department',
    'projects.manage',
    'tasks.assign',
    'clients.manage_assigned',
  ],
  [ROLES.EMPLOYEE]: [
    'data.read_assigned',
    'data.write_assigned',
    'tasks.view_assigned',
    'tasks.update_assigned',
    'profile.manage_own',
  ],
});

/**
 * Role hierarchy levels (higher = more privilege)
 * @readonly
 */
export const ROLE_HIERARCHY = Object.freeze({
  [ROLES.SUPER_ADMIN]: 5,
  [ROLES.OWNER]: 4,
  [ROLES.ADMIN]: 3,
  [ROLES.MANAGER]: 2,
  [ROLES.EMPLOYEE]: 1,
});

/**
 * Default user model structure
 * @typedef {Object} UserModel
 * @property {string} uid - Firebase Auth UID
 * @property {string} email - User email
 * @property {string} displayName - Display name
 * @property {string} companyId - Company ID (required for non-super_admin)
 * @property {string} role - User role from ROLES enum
 * @property {string[]} permissions - Computed permissions from role
 * @property {Object} profile - Extended profile data
 * @property {string} profile.phone - Phone number
 * @property {string} profile.avatar - Avatar URL
 * @property {Object} profile.preferences - User preferences
 * @property {Date} createdAt - Creation timestamp
 * @property {Date} updatedAt - Last update timestamp
 * @property {boolean} isActive - Account status
 * @property {string} invitedBy - UID of user who invited
 * @property {Date | undefined} lastLoginAt - Last login timestamp
 */

/**
 * Create a new user model object
 * @param {Object} data - User data
 * @param {string} data.uid - Firebase Auth UID
 * @param {string} data.email - User email
 * @param {string} data.displayName - Display name
 * @param {string} [data.companyId] - Company ID (required for non-super_admin)
 * @param {string} [data.role=ROLES.EMPLOYEE] - User role
 * @param {Object} [data.profile] - Profile data
 * @returns {UserModel} Validated user model
 */
export function createUserModel(data) {
  const { uid, email, displayName, companyId, role, profile = {} } = data;

  // Validate required fields
  if (!uid || typeof uid !== 'string') {
    throw new Error('User UID is required');
  }
  if (!email || !validateEmail(email)) {
    throw new Error('Valid email is required');
  }
  if (!displayName || typeof displayName !== 'string') {
    throw new Error('Display name is required');
  }

  // Validate role - accept both role keys (SUPER_ADMIN) and values ('super_admin')
  /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
  const userRoleValue = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (role || ROLES.EMPLOYEE);
  /** @type {boolean} */
  const isValidRole = Object.values(ROLES).includes(userRoleValue);
  if (!isValidRole) {
    throw new Error(
      `Invalid role: ${userRoleValue}. Must be one of: ${Object.values(ROLES).join(', ')}`
    );
  }
  /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
  const userRole = userRoleValue;

  // Super admins don't need company_id, everyone else does
  if (userRole !== ROLES.SUPER_ADMIN && (!companyId || typeof companyId !== 'string')) {
    throw new Error('Company ID is required for non-super-admin users');
  }

  const now = new Date();
  const permissions = ROLE_PERMISSIONS[userRole] || [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const companyIdValue = companyId?.trim() || null;

  return {
    uid,
    email: email.toLowerCase().trim(),
    displayName: displayName.trim(),
    // @ts-expect-error - companyId is intentionally nullable for SUPER_ADMIN
    companyId: companyIdValue,
    role: userRole,
    permissions,
    profile: {
      phone: profile.phone?.trim() || '',
      avatar: profile.avatar?.trim() || '',
      preferences: {
        theme: profile.preferences?.theme || 'system',
        language: profile.preferences?.language || 'en',
        notifications: profile.preferences?.notifications ?? true,
        timezone: profile.preferences?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
    },
    createdAt: now,
    updatedAt: now,
    isActive: true,
    invitedBy: profile.invitedBy || null,
    lastLoginAt: undefined,
  };
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if a role can manage another role
 * @param {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} managerRole - Role of the managing user
 * @param {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} targetRole - Role being managed
 * @returns {boolean}
 */
export function canManageRole(managerRole, targetRole) {
  const managerLevel = ROLE_HIERARCHY[managerRole] || 0;
  const targetLevel = ROLE_HIERARCHY[targetRole] || 0;

  // Can only manage roles strictly below your level
  return managerLevel > targetLevel;
}

/**
 * Check if a role can assign a specific role
 * @param {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} assignerRole - Role of the user assigning
 * @param {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} targetRole - Role being assigned
 * @returns {boolean}
 */
export function canAssignRole(assignerRole, targetRole) {
  // Super admin can assign any role
  if (assignerRole === ROLES.SUPER_ADMIN) return true;

  // Owner can assign any role except super_admin and owner
  if (assignerRole === ROLES.OWNER) {
    return targetRole !== ROLES.SUPER_ADMIN && targetRole !== ROLES.OWNER;
  }

  // Admin can assign manager and employee
  if (assignerRole === ROLES.ADMIN) {
    return targetRole === ROLES.MANAGER || targetRole === ROLES.EMPLOYEE;
  }

  // Manager and employee cannot assign roles
  return false;
}

/**
 * Check if user has a specific permission
 * @param {UserModel} user - User model
 * @param {string} permission - Permission to check
 * @returns {boolean}
 */
export function hasPermission(user, permission) {
  if (!user || !user.permissions) return false;
  return user.permissions.includes(permission);
}

/**
 * Check if user belongs to a company
 * @param {UserModel} user - User model
 * @param {string} companyId - Company ID to check
 * @returns {boolean}
 */
export function belongsToCompany(user, companyId) {
  if (!user) return false;
  if (user.role === ROLES.SUPER_ADMIN) return true;
  return user.companyId === companyId;
}

/**
 * Get role display name
 * @param {typeof ROLES[keyof typeof ROLES]} role - Role value (e.g., 'super_admin', 'owner')
 * @returns {string} Human-readable role name
 */
export function getRoleDisplayName(role) {
  const displayNames = {
    [ROLES.SUPER_ADMIN]: 'Super Administrator',
    [ROLES.OWNER]: 'Company Owner',
    [ROLES.ADMIN]: 'Company Administrator',
    [ROLES.MANAGER]: 'Manager',
    [ROLES.EMPLOYEE]: 'Employee',
  };
  return displayNames[role] || role;
}

/**
 * Update user model with new data
 * @param {UserModel} user - Existing user model
 * @param {Object} updates - Fields to update
 * @returns {UserModel} Updated user model
 */
export function updateUserModel(user, updates) {
  const { role, companyId, profile, ...otherUpdates } = updates;
  const updated = { ...user, ...otherUpdates, updatedAt: new Date() };

  // Handle role change with validation
  if (role && role !== user.role) {
    if (!Object.values(ROLES).includes(role)) {
      throw new Error(`Invalid role: ${role}`);
    }
    updated.role = role;
    updated.permissions = ROLE_PERMISSIONS[role] || [];
  }

  // Handle company change
  if (companyId !== undefined) {
    if (updated.role !== ROLES.SUPER_ADMIN && (!companyId || typeof companyId !== 'string')) {
      throw new Error('Company ID is required for non-super-admin users');
    }
    updated.companyId = companyId?.trim() || null;
  }

  // Handle profile updates
  if (profile) {
    updated.profile = {
      ...user.profile,
      ...profile,
      preferences: {
        ...user.profile.preferences,
        ...(profile.preferences || {}),
      },
    };
  }

  return updated;
}

/**
 * Convert Firestore document to UserModel
 * @param {Object} doc - Firestore document snapshot
 * @returns {UserModel|null}
 */
export function userFromFirestore(doc) {
  if (!doc.exists) return null;
  const data = doc.data();
  return {
    uid: doc.id,
    email: data.email,
    displayName: data.displayName,
    companyId: data.companyId,
    role: data.role,
    permissions: data.permissions || ROLE_PERMISSIONS[data.role] || [],
    profile: data.profile || {},
    createdAt: data.createdAt?.toDate?.() || new Date(data.createdAt),
    updatedAt: data.updatedAt?.toDate?.() || new Date(data.updatedAt),
    isActive: data.isActive ?? true,
    invitedBy: data.invitedBy || null,
    lastLoginAt:
      data.lastLoginAt?.toDate?.() || (data.lastLoginAt ? new Date(data.lastLoginAt) : undefined),
  };
}

/**
 * Convert UserModel to Firestore document data
 * @param {UserModel} user - User model
 * @returns {Object} Firestore-ready data
 */
export function userToFirestore(user) {
  const { uid, ...data } = user;
  return {
    ...data,
    createdAt: user.createdAt instanceof Date ? user.createdAt : new Date(user.createdAt),
    updatedAt: user.updatedAt instanceof Date ? user.updatedAt : new Date(user.updatedAt),
    lastLoginAt:
      user.lastLoginAt instanceof Date
        ? user.lastLoginAt
        : user.lastLoginAt
          ? new Date(user.lastLoginAt)
          : null,
  };
}

/* ── Exports for testing ───────────────────────────────────── */
if (typeof globalThis !== 'undefined' && !globalThis.__TAURAI_USER_EXPORTS__) {
  globalThis.__TAURAI_USER_EXPORTS__ = {
    ROLES,
    ROLE_PERMISSIONS,
    ROLE_HIERARCHY,
    createUserModel,
    validateEmail,
    canManageRole,
    canAssignRole,
    hasPermission,
    belongsToCompany,
    getRoleDisplayName,
    updateUserModel,
    userFromFirestore,
    userToFirestore,
  };
}
