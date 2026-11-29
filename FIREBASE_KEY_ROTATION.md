# Firebase API Key Rotation Guide

## ⚠️ CRITICAL: Exposed Firebase Configuration

The following Firebase configuration has been **exposed in the repository** and **must be rotated immediately**:

```javascript
// EXPOSED IN: new_crm/js/auth.js, dist/js/auth.js
const firebaseConfig = {
  apiKey: "AIzaSyD13AymoM5D7MIMGMiCy1nGGL7LQtYkNxA",
  authDomain: "dawuelihle-crm.firebaseapp.com",
  databaseURL: "https://dawuelihle-crm-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "dawuelihle-crm",
  storageBucket: "dawuelihle-crm.firebasestorage.app",
  messagingSenderId: "446384072942",
  appId: "1:446384072942:web:9817079d8ff7760359abff",
  measurementId: "G-8LPPDVERKN"
};
```

## Why This Is Critical

While Firebase **client configuration** (apiKey, authDomain, projectId, etc.) is designed to be public, the **API key** combined with unrestricted referrers allows:
- Unauthorized authentication attempts against your project
- Potential abuse of Firebase Auth quotas
- Database/Firestore read/write if security rules are misconfigured
- Storage abuse if bucket permissions are not locked down

## Immediate Rotation Steps

### 1. Rotate the API Key (Priority: IMMEDIATE)

1. Go to [Firebase Console](https://console.firebase.google.com) → Project Settings
2. Navigate to **General** tab → **Your apps** → Web app
3. Click **Create new API key** (or rotate existing)
4. Update all frontend files with the new key:
   - `new_crm/js/auth.js`
   - `dist/js/auth.js`
   - `new_crm/onboarding.html`
   - Any other files referencing the old key

### 2. Restrict API Key Referrers (Priority: HIGH)

1. Go to [Google Cloud Console](https://console.cloud.google.com) → APIs & Services → Credentials
2. Find the API key for your Firebase project
3. Click **Edit** → **Application restrictions** → **HTTP referrers**
4. Add allowed referrers:
   - `https://dawuelihle-crm.firebaseapp.com/*`
   - `https://dawuelihle-crm.web.app/*`
   - `https://your-custom-domain.com/*`
   - `http://localhost:*` (for development only)
   - `file://*` (for Electron/Tauri local files)
5. Click **Save**

### 3. Restrict Firebase Auth Domains (Priority: HIGH)

1. Go to Firebase Console → Authentication → Settings → Authorized domains
2. Remove `localhost` from production (keep only for development)
3. Add only your production domains:
   - `dawuelihle-crm.firebaseapp.com`
   - `dawuelihle-crm.web.app`
   - Your custom domain if configured

### 4. Audit Firestore Security Rules (Priority: HIGH)

The rules in `new_crm/firestore.rules` have been updated to enforce company-scoped access. **Deploy immediately**:

```bash
firebase deploy --only firestore:rules
```

### 5. Review Storage Rules (Priority: MEDIUM)

Check Firebase Console → Storage → Rules. Ensure:
- Only authenticated users from your company can read/write
- No public read access unless explicitly needed

```javascript
// Example secure storage rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /companies/{companyId}/{allPaths=**} {
      allow read, write: if request.auth != null 
        && request.auth.token.company_id == companyId;
    }
  }
}
```

### 6. Enable App Check (Priority: MEDIUM)

1. Firebase Console → App Check
2. Register your web app with reCAPTCHA v3 or DeviceCheck
3. Enforce App Check for:
   - Firebase Authentication
   - Cloud Firestore
   - Cloud Storage

## Post-Rotation Checklist

- [ ] New API key deployed to all frontend files
- [ ] Old API key revoked in Google Cloud Console
- [ ] API key referrers restricted to known domains
- [ ] Firebase Auth authorized domains updated
- [ ] Firestore security rules deployed
- [ ] Storage rules reviewed and secured
- [ ] App Check enabled and enforced
- [ ] All authentication flows tested (login, signup, password reset)
- [ ] Onboarding flow tested with new invite tokens
- [ ] Electron and Tauri builds tested locally

## Files Requiring Key Updates

| File | Status |
|------|--------|
| `new_crm/js/auth.js` | ⚠️ NEEDS UPDATE |
| `dist/js/auth.js` | ⚠️ NEEDS UPDATE |
| `new_crm/onboarding.html` | ⚠️ NEEDS UPDATE |
| `new_crm/index.html` (if inline config) | CHECK |

## Automated Rotation Script

```bash
#!/bin/bash
# rotate-firebase-key.sh
# Usage: ./rotate-firebase-key.sh <NEW_API_KEY>

NEW_KEY="$1"
if [ -z "$NEW_KEY" ]; then
  echo "Usage: $0 <NEW_API_KEY>"
  exit 1
fi

FILES=(
  "new_crm/js/auth.js"
  "dist/js/auth.js"
  "new_crm/onboarding.html"
)

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    sed -i "s/AIzaSyD13AymoM5D7MIMGMiCy1nGGL7LQtYkNxA/$NEW_KEY/g" "$file"
    echo "Updated: $file"
  fi
done

echo "All files updated. Remember to:"
echo "1. Deploy Firestore rules: firebase deploy --only firestore:rules"
echo "2. Build and test: npm run build:web"
echo "3. Test Electron: npm run dev"
```

## Long-Term Security

1. **Use separate Firebase projects** for development/staging/production
2. **Store API keys in environment variables** (not committed to git)
3. **Implement a build-time injection** for API keys using Vite/env files
4. **Regular rotation schedule** (every 90 days recommended)
5. **Monitor usage** via Firebase Console → Usage tab

## Emergency Contacts

If you suspect active abuse:
1. Immediately revoke the API key in Google Cloud Console
2. Check Firebase Console → Authentication → Users for unknown accounts
3. Check Firestore → Data for unauthorized collections/documents
4. Review Cloud Logging for suspicious API calls
5. Contact Firebase Support if needed

---

**Last Updated**: 2025-01-29
**Status**: URGENT - Keys exposed in repository history