/* ══════════════════════════════════════════════════════════
   MEMBERSHIP SERVICE — Invitations, role management, authorization
══════════════════════════════════════════════════════════ */

import {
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
} from '../models/user.js';

/**
 * Invitation status enum
 * @readonly
 */
export const INVITATION_STATUS = Object.freeze({
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  EXPIRED: 'expired',
  REVOKED: 'revoked',
});

/**
 * Default invitation expiry (7 days)
 * @type {number}
 */
export const INVITATION_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * @typedef {import('../models/user.js').UserModel} UserModel
 */

/**
 * Membership service class for managing company users and invitations
 */
export class MembershipService {
  /**
   * @param {FirebaseFirestore.Firestore} db - Firestore instance
   * @param {firebase.auth.Auth} auth - Firebase Auth instance
   */
  constructor(db, auth) {
    this.db = db;
    this.auth = auth;
  }

  /**
   * Get current user's membership data
   * @returns {Promise<UserModel|null>}
   */
  async getCurrentUserMembership() {
    const user = this.auth.currentUser;
    if (!user) return null;

    const doc = await this.db.collection('app_users').doc(user.uid).get();
    /** @type {UserModel|null} */
    return userFromFirestore(doc);
  }

  /**
   * Get user's company ID
   * @param {string} uid - User UID
   * @returns {Promise<string|null>}
   */
  async getUserCompanyId(uid) {
    const doc = await this.db.collection('app_users').doc(uid).get();
    if (!doc.exists) return null;
    const data = doc.data();
    if (!data) return null;
    /** @type {UserModel} */
    // @ts-expect-error - Firestore DocumentData needs conversion to UserModel
    const userData = data;
    return userData.companyId || null;
  }

  /**
   * Get user's role
   * @param {string} uid - User UID
   * @returns {Promise<string|null>}
   */
  async getUserRole(uid) {
    const doc = await this.db.collection('app_users').doc(uid).get();
    if (!doc.exists) return null;
    const data = doc.data();
    if (!data) return null;
    /** @type {UserModel} */
    // @ts-expect-error - Firestore DocumentData needs conversion to UserModel
    const userData = data;
    return userData.role || null;
  }

  /**
   * Check if current user can manage target user
   * @param {string} targetUid - Target user UID
   * @returns {Promise<boolean>}
   */
  async canManageUser(targetUid) {
    const currentUser = await this.getCurrentUserMembership();
    const targetUser = await this.getUserMembership(targetUid);

    if (!currentUser || !targetUser) return false;

    // Super admin can manage everyone
    if (currentUser.role === ROLES.SUPER_ADMIN) return true;

    // Must be in same company
    if (!belongsToCompany(currentUser, targetUser.companyId)) return false;

    // Cannot manage yourself
    if (currentUser.uid === targetUid) return false;

    // Check role hierarchy
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const managerRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (currentUser.role);
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const targetRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (targetUser.role);
    return canManageRole(managerRole, targetRole);
  }

  /**
   * Get user membership by UID
   * @param {string} uid - User UID
   * @returns {Promise<UserModel|null>}
   */
  async getUserMembership(uid) {
    const doc = await this.db.collection('app_users').doc(uid).get();
    return userFromFirestore(doc);
  }

  /**
   * Create an invitation for a new team member
   * @param {Object} params - Invitation parameters
   * @param {string} params.email - Invitee email
   * @param {string} params.role - Role to assign
   * @param {string} [params.companyId] - Company ID (defaults to current user's company)
   * @param {string} [params.message] - Optional personal message
   * @returns {Promise<Object>} Invitation data
   */
  async createInvitation({ email, role, companyId, message }) {
    const currentUser = await this.getCurrentUserMembership();
    if (!currentUser) {
      throw new Error('Not authenticated');
    }

    // Validate email
    if (!validateEmail(email)) {
      throw new Error('Invalid email address');
    }

    // Validate role assignment authorization
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const targetRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (role || ROLES.EMPLOYEE);
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const assignerRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (currentUser.role);
    if (!canAssignRole(assignerRole, targetRole)) {
      throw new Error(
        `You are not authorized to assign the role: ${getRoleDisplayName(targetRole)}`
      );
    }

    // Determine company ID
    const targetCompanyId = companyId || currentUser.companyId;
    if (!targetCompanyId && currentUser.role !== ROLES.SUPER_ADMIN) {
      throw new Error('Company ID is required');
    }

    // Check if user already exists in this company
    const existingQuery = await this.db
      .collection('app_users')
      .where('email', '==', email.toLowerCase().trim())
      .where('companyId', '==', targetCompanyId)
      .limit(1)
      .get();

    if (!existingQuery.empty) {
      throw new Error('User already exists in this company');
    }

    // Check for existing pending invitation
    const existingInvite = await this.db
      .collection('invitations')
      .where('email', '==', email.toLowerCase().trim())
      .where('companyId', '==', targetCompanyId)
      .where('status', '==', INVITATION_STATUS.PENDING)
      .limit(1)
      .get();

    if (!existingInvite.empty) {
      throw new Error('Pending invitation already exists for this email');
    }

    // Create invitation document
    const now = new Date();
    const expiresAt = new Date(now.getTime() + INVITATION_EXPIRY_MS);

    const invitationData = {
      email: email.toLowerCase().trim(),
      role: targetRole,
      companyId: targetCompanyId,
      status: INVITATION_STATUS.PENDING,
      invitedBy: currentUser.uid,
      invitedByName: currentUser.displayName,
      message: message?.trim() || '',
      createdAt: now,
      expiresAt,
      acceptedAt: null,
      acceptedBy: null,
    };

    const inviteRef = await this.db.collection('invitations').add(invitationData);

    // TODO: Send invitation email via Cloud Function / email service
    // await this.sendInvitationEmail(inviteRef.id, invitationData);

    return {
      id: inviteRef.id,
      ...invitationData,
    };
  }

  /**
   * Get invitations for a company
   * @param {string} companyId - Company ID
   * @param {Object} [options] - Query options
   * @param {string} [options.status] - Filter by status
   * @param {number} [options.limit=50] - Max results
   * @returns {Promise<Array>}
   */
  async getCompanyInvitations(companyId, options = {}) {
    const { status, limit = 50 } = options;

    let query = this.db
      .collection('invitations')
      .where('companyId', '==', companyId)
      .orderBy('createdAt', 'desc')
      .limit(limit);

    if (status) {
      query = query.where('status', '==', status);
    }

    const snapshot = await query.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Get invitation by ID
   * @param {string} invitationId - Invitation ID
   * @returns {Promise<Object|null>}
   */
  async getInvitation(invitationId) {
    const doc = await this.db.collection('invitations').doc(invitationId).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  }

  /**
   * Accept an invitation
   * @param {string} invitationId - Invitation ID
   * @param {Object} userData - New user data
   * @param {string} userData.displayName - Display name
   * @param {string} userData.password - Password (for new account)
   * @returns {Promise<UserModel>} Created user model
   */
  async acceptInvitation(invitationId, userData) {
    const invitation = await this.getInvitation(invitationId);
    if (!invitation) {
      throw new Error('Invitation not found');
    }

    if (invitation.status !== INVITATION_STATUS.PENDING) {
      throw new Error(`Invitation is ${invitation.status}`);
    }

    if (invitation.expiresAt && new Date(invitation.expiresAt) < new Date()) {
      await this.db.collection('invitations').doc(invitationId).update({
        status: INVITATION_STATUS.EXPIRED,
      });
      throw new Error('Invitation has expired');
    }

    // Check if user already exists with this email
    const existingUserQuery = await this.auth.fetchSignInMethodsForEmail(invitation.email);
    let userCredential;

    if (existingUserQuery.length > 0) {
      // User exists - sign them in (this would need password or email link)
      // For now, we'll create the user document linked to existing auth
      // In practice, you'd use email link auth or password
      throw new Error('User already exists. Please sign in instead.');
    } else {
      // Create new auth user
      userCredential = await this.auth.createUserWithEmailAndPassword(
        invitation.email,
        userData.password
      );
    }

    const newUser = userCredential.user;

    // Create user document
    const userModel = createUserModel({
      uid: newUser.uid,
      email: invitation.email,
      displayName: userData.displayName,
      companyId: invitation.companyId,
      role: invitation.role,
      profile: {
        invitedBy: invitation.invitedBy,
      },
    });

    await this.db.collection('app_users').doc(newUser.uid).set(userToFirestore(userModel));

    // Update invitation status
    await this.db.collection('invitations').doc(invitationId).update({
      status: INVITATION_STATUS.ACCEPTED,
      acceptedAt: new Date(),
      acceptedBy: newUser.uid,
    });

    // Log audit trail
    await this.logAudit('invitation.accepted', {
      invitationId,
      userId: newUser.uid,
      role: invitation.role,
      companyId: invitation.companyId,
    });

    return userModel;
  }

  /**
   * Revoke a pending invitation
   * @param {string} invitationId - Invitation ID
   * @returns {Promise<void>}
   */
  async revokeInvitation(invitationId) {
    const currentUser = await this.getCurrentUserMembership();
    if (!currentUser) {
      throw new Error('Not authenticated');
    }

    const invitation = await this.getInvitation(invitationId);
    if (!invitation) {
      throw new Error('Invitation not found');
    }

    // Check authorization
    if (!belongsToCompany(currentUser, invitation.companyId)) {
      throw new Error('Not authorized to revoke this invitation');
    }

    if (invitation.status !== INVITATION_STATUS.PENDING) {
      throw new Error('Can only revoke pending invitations');
    }

    await this.db.collection('invitations').doc(invitationId).update({
      status: INVITATION_STATUS.REVOKED,
      revokedAt: new Date(),
      revokedBy: currentUser.uid,
    });

    await this.logAudit('invitation.revoked', {
      invitationId,
      revokedBy: currentUser.uid,
      companyId: invitation.companyId,
    });
  }

  /**
   * Change a user's role
   * @param {string} targetUid - Target user UID
   * @param {string} newRole - New role
   * @returns {Promise<UserModel>} Updated user model
   */
  async changeUserRole(targetUid, newRole) {
    const currentUser = await this.getCurrentUserMembership();
    const targetUser = await this.getUserMembership(targetUid);

    if (!currentUser || !targetUser) {
      throw new Error('User not found');
    }

    // Cannot change own role
    if (currentUser.uid === targetUid) {
      throw new Error('Cannot change your own role');
    }

    // Must be in same company
    if (!belongsToCompany(currentUser, targetUser.companyId)) {
      throw new Error('Not authorized to change role of user in different company');
    }

    // Validate new role
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const targetRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (newRole);
    if (!Object.values(ROLES).includes(targetRole)) {
      throw new Error(`Invalid role: ${targetRole}`);
    }

    // Check authorization to assign this role
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const assignerRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (currentUser.role);
    if (!canAssignRole(assignerRole, targetRole)) {
      throw new Error(`You are not authorized to assign the role: ${getRoleDisplayName(targetRole)}`);
    }

    // Cannot promote to same or higher level
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const managerRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (currentUser.role);
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const targetUserRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (targetUser.role);
    if (!canManageRole(managerRole, targetUserRole)) {
      throw new Error('Cannot change role of user with same or higher privilege');
    }

    // Cannot promote to owner unless super_admin
    if (targetRole === ROLES.OWNER && currentUser.role !== ROLES.SUPER_ADMIN) {
      throw new Error('Only Super Administrators can assign Owner role');
    }

    // Update user document
    const updatedUser = updateUserModel(targetUser, { role: newRole });
    await this.db
      .collection('app_users')
      .doc(targetUid)
      .set(userToFirestore(updatedUser), { merge: true });

    // Log audit trail
    await this.logAudit('user.role_changed', {
      targetUid,
      oldRole: targetUser.role,
      newRole,
      changedBy: currentUser.uid,
      companyId: targetUser.companyId,
    });

    return updatedUser;
  }

  /**
   * Deactivate/activate a user
   * @param {string} targetUid - Target user UID
   * @param {boolean} isActive - Active status
   * @returns {Promise<UserModel>} Updated user model
   */
  async setUserActiveStatus(targetUid, isActive) {
    const currentUser = await this.getCurrentUserMembership();
    const targetUser = await this.getUserMembership(targetUid);

    if (!currentUser || !targetUser) {
      throw new Error('User not found');
    }

    // Cannot change own status
    if (currentUser.uid === targetUid) {
      throw new Error('Cannot change your own status');
    }

    // Must be in same company
    if (!belongsToCompany(currentUser, targetUser.companyId)) {
      throw new Error('Not authorized');
    }

    // Check role hierarchy
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const managerRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (currentUser.role);
    /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */
    const targetUserRole = /** @type {'super_admin' | 'owner' | 'admin' | 'manager' | 'employee'} */ (targetUser.role);
    if (!canManageRole(managerRole, targetUserRole)) {
      throw new Error('Insufficient permissions');
    }

    const updatedUser = updateUserModel(targetUser, { isActive });
    await this.db
      .collection('app_users')
      .doc(targetUid)
      .set(userToFirestore(updatedUser), { merge: true });

    await this.logAudit('user.status_changed', {
      targetUid,
      isActive,
      changedBy: currentUser.uid,
      companyId: targetUser.companyId,
    });

    return updatedUser;
  }

  /**
   * Get all users in a company
   * @param {string} companyId - Company ID
   * @param {Object} [options] - Query options
   * @param {string} [options.role] - Filter by role
   * @param {boolean} [options.activeOnly=true] - Only active users
   * @returns {Promise<UserModel[]>}
   */
  async getCompanyUsers(companyId, options = {}) {
    const { role, activeOnly = true } = options;

    let query = this.db.collection('app_users').where('companyId', '==', companyId);

    if (activeOnly) {
      query = query.where('isActive', '==', true);
    }

    if (role) {
      query = query.where('role', '==', role);
    }

    query = query.orderBy('displayName');

    const snapshot = await query.get();
    /** @type {UserModel[]} */
    const users = snapshot.docs
      .map(doc => userFromFirestore(doc))
      .filter((user) => user !== null);
    return users;
  }

  /**
   * Check if user has permission
   * @param {UserModel} user - User model
   * @param {string} permission - Permission to check
   * @returns {boolean}
   */
  checkPermission(user, permission) {
    return hasPermission(user, permission);
  }

  /**
   * Get user's effective permissions
   * @param {string} uid - User UID
   * @returns {Promise<string[]>}
   */
  async getUserPermissions(uid) {
    const user = await this.getUserMembership(uid);
    return user?.permissions || [];
  }

  /**
   * Audit logging
   * @param {string} action - Action name
   * @param {Object} data - Audit data
   * @returns {Promise<void>}
   */
  async logAudit(action, data) {
    try {
      await this.db.collection('audit_logs').add({
        action,
        ...data,
        timestamp: new Date(),
        ip: null, // Would be filled by Cloud Function
      });
    } catch (err) {
      console.warn('Audit log failed:', err);
    }
  }

  /**
   * Get audit logs for a company
   * @param {string} companyId - Company ID
   * @param {Object} [options] - Query options
   * @param {number} [options.limit=100] - Max results
   * @param {Date} [options.startDate] - Start date
   * @param {Date} [options.endDate] - End date
   * @returns {Promise<Array>}
   */
  async getCompanyAuditLogs(companyId, options = {}) {
    const { limit = 100, startDate, endDate } = options;

    let query = this.db
      .collection('audit_logs')
      .where('companyId', '==', companyId)
      .orderBy('timestamp', 'desc')
      .limit(limit);

    if (startDate) {
      query = query.where('timestamp', '>=', startDate);
    }
    if (endDate) {
      query = query.where('timestamp', '<=', endDate);
    }

    const snapshot = await query.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
}

/* ── Factory function ──────────────────────────────────────── */
let _membershipServiceInstance = null;

/**
 * Get or create MembershipService singleton
 * @param {FirebaseFirestore.Firestore} db - Firestore instance
 * @param {Object} auth - Firebase Auth instance
 * @returns {MembershipService}
 */
export function getMembershipService(db, auth) {
  if (!_membershipServiceInstance) {
    _membershipServiceInstance = new MembershipService(db, auth);
  }
  return _membershipServiceInstance;
}

/* ── Exports for testing ───────────────────────────────────── */
if (typeof globalThis !== 'undefined' && !globalThis.__TAURAI_MEMBERSHIP_EXPORTS__) {
  globalThis.__TAURAI_MEMBERSHIP_EXPORTS__ = {
    INVITATION_STATUS,
    INVITATION_EXPIRY_MS,
    MembershipService,
    getMembershipService,
  };
}
