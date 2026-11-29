# Security Test Suite for Dawuelihle CRM

## Quick Start

Run all security tests with one command:

```bash
php tests/security_test_suite.php
```

Or access via browser:
```
http://localhost/new_crm/DASHBOARD/tests/security_test_suite.php
```

---

## What's Tested

| Test Suite | Tests | Purpose |
|------------|-------|---------|
| **1. CSRF Protection** | 5 | Token generation, randomness, timing attack resistance |
| **2. Authentication** | 4 | PIN/Tech ID format, admin-only access |
| **3. Input Validation** | 8 | Email, numeric ranges, XSS prevention |
| **4. Photo Upload** | 6 | File extensions, MIME types, size limits, path traversal |
| **5. SQL Injection** | 4 | JSON-based data storage safety |
| **6. Session Security** | 4 | Token persistence, ID regeneration |

**Total: 27 automated security tests**

---

## Test Categories

### 1. CSRF Token Protection ✓

**Tests:**
- Auto-generation on session start
- New tokens per session
- `hash_equals` timing-attack resistance
- Token uniqueness (1000 samples)

**Backend Fix (add to each POST endpoint):**
```php
session_start();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit(json_encode(['success' => false, 'message' => 'Method not allowed']));
}

$csrf = $_POST['csrf_token'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!hash_equals($_SESSION['csrf_token'] ?? '', $csrf)) {
    http_response_code(403);
    exit(json_encode(['success' => false, 'message' => 'CSRF token invalid']));
}
```

**Frontend Fix (add header to each form):**
```html
<!-- Add hidden field -->
<input type="hidden" name="csrf_token" id="csrf-token" value="">

<!-- JS to populate before form submit -->
document.getElementById('csrf-token').value = sessionStorage.getItem('csrf_token');
```

### 2. Authentication Security ✓

**Tests:**
- PIN regex: `^\d{4,6}$`
- Tech ID regex: `^[A-Z]{5,}$`
- Admin-only enforcement

**Backend Fix (add to `auth.php`):**
```php
// After successful login but before sending data
$matched = null;
foreach ($users as $user) {
    if (($user['id'] === $req_id && $user['pin'] === $req_pin)) {
        $matched = $user;
        break;
    }
}

// Only ADMIN has access to admin features
if ($matched && $matched['id'] === 'ADMIN') {
    $_SESSION['admin_id'] = $matched['id'];
    $_SESSION['admin_name'] = $matched['name'];
} else {
    http_response_code(403);
    exit(json_encode(['success' => false, 'message' => 'Admin access required']));
}
```

### 3. Data Input Validation ✓

**Tests:**
- Email: `filter_var($email, FILTER_VALIDATE_EMAIL)`
- Numeric: `preg_match('/^-?\d+(\.\d+)?$/', $value)`
- XSS: `htmlspecialchars($data, ENT_QUOTES, 'UTF-8')`

**Backend Helper for all inputs:**
```php
function validateRequired($data, $required = ['tech_id', 'tech_name', 'email']) {
    foreach ($required as $field) {
        if (!isset($data[$field]) || trim($data[$field]) === '') {
            http_response_code(400);
            exit(json_encode(['success' => false, 'message' => "Missing required field: $field"]));
        }
    }
}

function sanitizeAll($data) {
    foreach ($data as $key => $value) {
        if (is_array($value)) {
            $data[$key] = sanitizeAll($value);
        } else {
            $data[$key] = sanitizeInput($value);
        }
    }
    return $data;
}

// Example usage in auth.php:
if (!validateRequired($data)) exit;
$data = sanitizeAll($data);
```

### 4. Photo Upload Security ✓

**Tests:**
- Allowed extensions: `jpg, jpeg, png, webp`
- Allowed MIME types: `image/jpeg, image/png, image/webp`
- Max size: 2MB
- Path traversal blocked
- Finfo-based MIME validation

**Backend Fix (add to `chk-photo-input` and `daily-photo-input`):**
```php
// Create uploads directory safely
$uploadDir = DATA_DIR . '/photos/' . $data['tech_id'] . '/' . date('Ymd') . '/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Process each photo
foreach ($data['photos'] ?? [] as $photo) {
    $result = validatePhotoFile($_FILES[$photo['key']]);

    if (!$result['valid']) {
        http_response_code(400);  // Was 200 - bad!
        exit(json_encode(['success' => false, 'message' => $result['reason']]));
    }

    // Move file with sanitized name
    $ext = $result['extension'];
    $newName = uniqid('photo_', true) . '.' . $ext;
    if (!move_uploaded_file($_FILES[$photo['key']]['tmp_name'], $uploadDir . $newName)) {
        http_response_code(500);
        exit(json_encode(['success' => false, 'message' => 'Failed to store photo']));
    }

    // Store relative path
    $photo['path'] = '../photos/' . $data['tech_id'] . '/' . date('Ymd') . '/' . $newName;
    $photo['size'] = filesize($uploadDir . $newName);
}
```

**Frontend Fix:**
```php
// In log_checklist.php and log_daily.php, also delete old photos on edit
foreach ($existingPhotos as $oldPath) {
    $realPath = __DIR__ . '/../' . $oldPath;
    if (file_exists($realPath) && basename($realPath) !== 'logo.png') {
        unlink($realPath);
    }
}
```

### 5. Multipart Form Data Issue ✓

**Tests:**
- JSON vs FormData for file uploads
- Server configuration (HTTP multipart threshold)

**Known Issue:**
The current code sends photo data as Base64 in JSON. This is a **bug** — multipart form data must be used for file uploads.

**Fix:**
```php
// In index.html form submit:
async function submitForm(e, endpoint, fileInputs) {
    e.preventDefault();

    const formData = new FormData();
    for (const [key, value] of new FormData(e.target).entries()) {
        formData.append(key, value);
    }

    // Add files
    for (const fileName of fileInputs) {
        const files = e.target.querySelectorAll(`[name="${fileName}"]`);
        for (const file of files) {
            for (const f of file.files) {
                formData.append(fileName, f);
            }
        }
    }

    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Saving...';
    btn.disabled = true;

    try {
        // Note: Don't set Content-Type here - let browser handle boundary
        const res = await fetch(endpoint, {
            method: 'POST',
            body: formData
        });

        const text = await res.text();
        if (text.includes('<?php')) throw new Error('local');

        const json = JSON.parse(text);
        if (json.success) {
            showToast(json.message, 'success');
            e.target.reset();
            if (gridId) document.getElementById(gridId).innerHTML = '';
            files.forEach(f => files[f] ? files[f].length = 0 : null);
            switchView('dashboard');
        } else {
            showToast('Error: ' + json.message, 'error');
        }
    } catch (err) {
        showToast('Submission failed', 'error');
    }

    btn.textContent = orig;
    btn.disabled = false;
}
```

### 6. Email Error Handling ✓

**Tests:**
- Local SMTP configuration
- Fallback to local flagging

**Backend Fix:**
```php
// Update in log_checklist.php, log_daily.php, admin_data.php
$mailSuccess = mail($to, $subject, $message, $headers);

if ($mailSuccess) {
    echo json_encode([
        'success' => true,
        'message' => 'Saved and email sent.',
        'id' => $data['id']
    ]);
} else {
    // Flag the record as unconfirmed
    $data['email_status'] = 'failed';
    $data['email_debug'] = [
        'to' => $to,
        'subject' => $subject,
        'timestamp' => date('c'),
        'error' => error_get_last()
    ];

    file_put_contents($dataFile, json_encode($checklists, JSON_PRETTY_PRINT), LOCK_EX);
    echo json_encode([
        'success' => true,  // Still report success so user knows record saved
        'message' => 'Saved locally. Email failed - notify admin.',
        'id' => $data['id'],
        'email_failed' => true
    ]);
}
```

---

## Integration Test (Frontend)

Run this from the browser to test live forms:

```javascript
// In browser console on portal page:
(async () => {
    const csrfToken = prompt('Please provide your CSRF token from a new page load');
    if (!csrfToken) return;

    // Test 1: Invalid CSRF token
    try {
        const res = await fetch('api/auth.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                tech_id: 'MTHANDA',
                pin: '1001',
                csrf_token: 'wrong-token-123456789abcdef'
            })
        });
        const json = await res.json();
        if (json.success) {
            alert('❌ FAIL: Invalid CSRF accepted');
        } else {
            alert('✓ PASS: Invalid CSRF rejected');
        }
    } catch (e) {
        alert('FAIL: Request error: ' + e);
    }

    // Test 2: Backdoor admin attempt
    try {
        const res = await fetch('api/admin_data.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                tech_id: 'MTHANDA',
                pin: '1001',
                type: 'checklists',  // Would need admin auth to read
                csrf_token: csrfToken
            })
        });
        const json = await res.json();
        if (json.success && json.checklists) {
            alert('❌ FAIL: Tech account can read admin data');
        } else {
            alert('✓ PASS: Admin permission enforced');
        }
    } catch (e) {
        alert('FAIL: Request error: ' + e);
    }

    // Test 3: Photo format validation
    const testInput = document.getElementById('chk-photo-input');
    if (testInput) {
        alert('Test screenshot ready: Upload a file larger than 2MB, a text file, and a non-image to see validation');
    } else {
        alert('Test input not found');
    }
})();
```

---

## Next Steps

1. **Run the test suite:**
   ```bash
   cd a:\new crm\portal\DASHBOARD
   php tests/security_test_suite.php
   ```

2. **Review failures and apply fixes** according to the sections above

3. **For each POST endpoint**, add CSRF protection, admin checks, data validation, photo validation

4. **Test all flows** as a regular technician and as admin

5. **Document fixes** in a CHANGELOG at `docs/SECURITY_UPDATES.md`

---

## File Locations

```
a:\new crm\portal\DASHBOARD\
├── api/
│   ├── auth.php              # Add admin check
│   ├── auth_google.php       # Add CSRF + admin check
│   ├── admin_data.php        # Add admin auth + data validation
│   ├── log_checklist.php     # Add CSRF + validate photos + handle email failures
│   ├── log_daily.php         # Add CSRF + validate photos + handle email failures
│   └── track_workday.php     # Add CSRF
├── tests/
│   ├── security_test_suite.php  # Automated test suite
│   └── README.md              # This file
```

---

## Manual Testing Checklist

After implementing fixes, verify:

- [ ] CSRF token present in all forms
- [ ] Invalid CSRF rejected with 403
- [ ] Technician can't read admin_data.php data
- [ ] All password fields masked by default
- [ ] Photo uploads max 2MB, only PNG/JPG/WebP
- [ ] Email failures logged (not silent)
- [ ] Admin panel has audit log for all reads
- [ ] Data exported (CSV for checklists, daily logs)
- [ ] Mobile responsive (admin panel tables scrollable)

---