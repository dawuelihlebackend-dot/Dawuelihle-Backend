/* ══════════════════════════════════════════════════════════
   FIREBASE CLOUD FUNCTIONS - SECURE ADMIN ONBOARDING
   ──────────────────────────────────────────────────────────
   Provides secure invite token generation and verification
   for first-admin onboarding. No client-side secrets.
══════════════════════════════════════════════════════════ */

const functions = require('firebase-functions');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();
const db = admin.firestore();

// ─── Secret Key for HMAC Signatures ────────────────────────
// In production, store this in Secret Manager or environment variable
const INVITE_SECRET = process.env.INVITE_SECRET || functions.config().invite?.secret || 'dev-secret-change-in-production';

/**
 * Generates a secure invite token for admin onboarding
 * Callable only by existing admins or Super Administrators
 */
exports.generateInviteToken = functions.https.onCall(async (data, context) => {
  // Verify caller is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  // Verify caller is admin or super_admin
  const callerDoc = await db.collection('app_users').doc(context.auth.uid).get();
  if (!callerDoc.exists) {
    throw new functions.https.HttpsError('permission-denied', 'User profile not found');
  }

  const callerData = callerDoc.data();
  const isSuperAdmin = callerData.role === 'super_admin';
  const isCompanyAdmin = callerData.role === 'admin';
  
  if (!isSuperAdmin && !isCompanyAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only administrators can generate invite tokens');
  }

  // Determine company ID
  let companyId = data.companyId;
  if (!companyId) {
    if (isSuperAdmin && data.targetCompanyId) {
      companyId = data.targetCompanyId;
    } else if (isCompanyAdmin) {
      companyId = callerData.company_id;
    } else {
      throw new functions.https.HttpsError('invalid-argument', 'Company ID required');
    }
  }

  // Verify company exists
  const companyDoc = await db.collection('companies').doc(companyId).get();
  if (!companyDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'Company not found');
  }

  // Check if company already has an admin (for first-admin onboarding)
  const existingAdmins = await db.collection('app_users')
    .where('company_id', '==', companyId)
    .where('role', 'in', ['admin', 'super_admin'])
    .limit(1)
    .get();

  if (!existingAdmins.empty && !isSuperAdmin) {
    throw new functions.https.HttpsError('failed-precondition', 'Company already has an administrator');
  }

  // Generate token
  const role = data.role || 'admin';
  const expiryHours = data.expiryHours || 72;
  const expiry = Date.now() + (expiryHours * 60 * 60 * 1000);
  
  const payload = `${companyId}|${role}|${expiry}`;
  const signature = crypto.createHmac('sha256', INVITE_SECRET).update(payload).digest('base64url');
  
  const token = Buffer.from(`${payload}|${signature}`).toString('base64url');
  const inviteUrl = `${functions.config().app?.url || 'https://dawuelihle-crm.web.app'}/onboarding.html?invite_token=${token}`;

  // Log the invite generation
  await db.collection('invite_tokens').add({
    company_id: companyId,
    role,
    created_by: context.auth.uid,
    created_at: admin.firestore.FieldValue.serverTimestamp(),
    expires_at: admin.firestore.Timestamp.fromMillis(expiry),
    used: false,
    token_hash: crypto.createHash('sha256').update(token).digest('hex')
  });

  return {
    token,
    inviteUrl,
    expiresAt: new Date(expiry).toISOString(),
    companyId,
    role
  };
});

/**
 * Verifies an invite token (called from client during onboarding)
 * Public endpoint - no authentication required
 */
exports.verifyInviteToken = functions.https.onRequest(async (req, res) => {
  // CORS headers
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { companyId, role, expiry, signature } = req.body;
    
    if (!companyId || !role || !expiry || !signature) {
      res.status(400).json({ valid: false, reason: 'Missing required fields' });
      return;
    }

    const payload = `${companyId}|${role}|${expiry}`;
    const expectedSignature = crypto.createHmac('sha256', INVITE_SECRET).update(payload).digest('base64url');
    
    // Constant-time comparison
    const valid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    if (!valid) {
      res.json({ valid: false, reason: 'Invalid signature' });
      return;
    }

    // Check expiry
    if (Date.now() > parseInt(expiry, 10)) {
      res.json({ valid: false, reason: 'Token expired' });
      return;
    }

    // Check company exists
    const companyDoc = await db.collection('companies').doc(companyId).get();
    if (!companyDoc.exists) {
      res.json({ valid: false, reason: 'Company not found' });
      return;
    }

    res.json({ valid: true });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ valid: false, reason: 'Verification failed' });
  }
});

/**
 * Marks an invite token as used (called after successful onboarding)
 */
exports.markInviteTokenUsed = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  const { tokenHash } = data;
  if (!tokenHash) {
    throw new functions.https.HttpsError('invalid-argument', 'Token hash required');
  }

  const tokensRef = db.collection('invite_tokens')
    .where('token_hash', '==', tokenHash)
    .limit(1);
  
  const snapshot = await tokensRef.get();
  if (snapshot.empty) {
    throw new functions.https.HttpsError('not-found', 'Token not found');
  }

  const tokenDoc = snapshot.docs[0];
  await tokenDoc.ref.update({
    used: true,
    used_by: context.auth.uid,
    used_at: admin.firestore.FieldValue.serverTimestamp()
  });

  return { success: true };
});

/**
 * Creates the first company and super admin (platform initialization)
 * Should only be callable once when no companies exist
 */
exports.initializePlatform = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  // Check if platform already initialized
  const companiesSnapshot = await db.collection('companies').limit(1).get();
  if (!companiesSnapshot.empty) {
    throw new functions.https.HttpsError('failed-precondition', 'Platform already initialized');
  }

  const { companyName, adminEmail } = data;
  if (!companyName || !adminEmail) {
    throw new functions.https.HttpsError('invalid-argument', 'Company name and admin email required');
  }

  // Create company
  const companyId = 'co_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  
  await db.collection('companies').doc(companyId).set({
    name: companyName,
    created_at: admin.firestore.FieldValue.serverTimestamp(),
    created_by: adminEmail,
    subscription_tier: 'trial',
    settings: {
      currency: 'ZAR',
      timezone: 'Africa/Johannesburg',
      date_format: 'DD/MM/YYYY'
    }
  });

  // The admin user will be created via the normal onboarding flow
  // after they sign up and verify their email

  return { companyId };
});

/**
 * Gets invite token status (for admin panel)
 */
exports.getInviteTokens = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  const callerDoc = await db.collection('app_users').doc(context.auth.uid).get();
  if (!callerDoc.exists) {
    throw new functions.https.HttpsError('permission-denied', 'User profile not found');
  }

  const callerData = callerDoc.data();
  const isSuperAdmin = callerData.role === 'super_admin';
  const isCompanyAdmin = callerData.role === 'admin';

  if (!isSuperAdmin && !isCompanyAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only administrators can view invite tokens');
  }

  let query = db.collection('invite_tokens').orderBy('created_at', 'desc').limit(50);
  
  if (isCompanyAdmin && !isSuperAdmin) {
    query = query.where('company_id', '==', callerData.company_id);
  }

  const snapshot = await query.get();
  const tokens = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    created_at: doc.data().created_at?.toDate?.()?.toISOString() || doc.data().created_at,
    expires_at: doc.data().expires_at?.toDate?.()?.toISOString() || doc.data().expires_at,
    used_at: doc.data().used_at?.toDate?.()?.toISOString() || doc.data().used_at
  }));

  return { tokens };
});

/**
 * Revokes an invite token
 */
exports.revokeInviteToken = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  const { tokenId } = data;
  if (!tokenId) {
    throw new functions.https.HttpsError('invalid-argument', 'Token ID required');
  }

  const callerDoc = await db.collection('app_users').doc(context.auth.uid).get();
  if (!callerDoc.exists) {
    throw new functions.https.HttpsError('permission-denied', 'User profile not found');
  }

  const callerData = callerDoc.data();
  const isSuperAdmin = callerData.role === 'super_admin';

  const tokenDoc = await db.collection('invite_tokens').doc(tokenId).get();
  if (!tokenDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'Token not found');
  }

  const tokenData = tokenDoc.data();
  if (!isSuperAdmin && tokenData.company_id !== callerData.company_id) {
    throw new functions.https.HttpsError('permission-denied', 'Cannot revoke token for another company');
  }

  await tokenDoc.ref.delete();

  return { success: true };
});