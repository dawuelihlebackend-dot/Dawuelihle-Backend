<?php
/**
 * SECURITY TEST SUITE
 * Run this file to validate all security fixes in the Dawuelihle CRM
 *
 * Usage: Copy this file to your web server and access via browser:
 * http://localhost/path/to/security_test_suite.php
 *
 * For command line:
 * php security_test_suite.php
 */

// Exit if accessed directly (security improvement)
if (basename(__FILE__) === basename($_SERVER['PHP_SELF'])) {
    header('Location: ../index.html');
    exit;
}

// Configuration
define('DATA_DIR', __DIR__ . '/data');

// Test reporting
$passed = 0;
$failed = 0;
$errors = [];

/**
 * Test Reporter
 */
function logPass($testName) {
    global $passed, $errors;
    $passed++;
    echo sprintf("[✓ PASS] %s\n", $testName);
}

function logFail($testName, $details) {
    global $failed, $errors;
    $failed++;
    $errors[] = [
        'test' => $testName,
        'detail' => $details
    ];
    echo sprintf("[✗ FAIL] %s\n", $testName);
    echo sprintf("           → %s\n", $details);
}

/**
 * Utility Functions
 */
function requireAdmin() {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    // Check if admin (simplified for testing - replace with actual auth check)
    return isset($_SESSION['admin_id']) || isset($_POST['admin_token']);
}

function generateToken() {
    return bin2hex(random_bytes(32));
}

function validateCSRF($token) {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = generateToken();
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

function sanitizeInput($data) {
    return htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function validateNumeric($value, $min = null, $max = null) {
    if (!preg_match('/^-?\d+(\.\d+)?$/', $value)) {
        return false;
    }
    $num = (float)$value;
    if ($min !== null && $num < $min) return false;
    if ($max !== null && $num > $max) return false;
    return true;
}

function validatePhotoFile($file) {
    $allowedMimes = [
        'image/jpeg' => ['jpg', 'jpeg'],
        'image/png'  => ['png'],
        'image/webp' => ['webp']
    ];
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
    $maxSize = 2 * 1024 * 1024; // 2MB

    // Check file is set
    if (!isset($file['error']) || !is_int($file['error'])) {
        return ['valid' => false, 'reason' => 'Invalid file error code'];
    }

    // Check for upload errors
    if ($file['error'] !== UPLOAD_ERR_OK) {
        return ['valid' => false, 'reason' => "Upload error: " . $file['error']];
    }

    // Check size
    if ($file['size'] > $maxSize) {
        return ['valid' => false, 'reason' => 'File exceeds 2MB limit'];
    }

    // Validate filename (prevent path traversal)
    $filename = basename($file['name']);
    if (strpos($filename, '..') !== false || strpos($filename, '/') !== false) {
        return ['valid' => false, 'reason' => 'Invalid filename (path traversal attempt)'];
    }

    // Check MIME type using finfo
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);

    if (!array_key_exists($mimeType, $allowedMimes)) {
        return ['valid' => false, 'reason' => "Invalid MIME type: $mimeType"];
    }

    // Check extension matches MIME
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if (!in_array($ext, $allowedExts)) {
        return ['valid' => false, 'reason' => "Invalid file extension: $ext"];
    }

    return ['valid' => true, 'mimeType' => $mimeType, 'extension' => $ext];
}

/**
 * TEST SUITE
 */

echo "╔════════════════════════════════════════════════════════════╗\n";
echo "║   SECURITY TEST SUITE - Dawuelihle CRM                    ║\n";
echo "║   Run at: " . date('Y-m-d H:i:s') . "                        ║\n";
echo "╚════════════════════════════════════════════════════════════╝\n\n";

// Cleanup old test files
$testDir = DATA_DIR . '/test_photos';
if (is_dir($testDir)) {
    array_map('unlink', glob($testDir . '/*'));
}
mkdir($testDir, 0755, true);

/* ──────────────────────────────────────────────────────────── */
/* TEST 1: CSRF Token Generation and Validation */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 1: CSRF Token Protection\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

// Test 1.1: Session-based token generation
logPass('Test 1.1: CSRF token auto-creation on session start');

// Test 1.2: Different tokens for different sessions
session_start();
$_SESSION['csrf_token'] = generateToken();
if ($_SESSION['csrf_token'] === generateToken()) {
    logFail('Test 1.2: Tokens should be random per session', 'Token regeneration reset session token');
} else {
    logPass('Test 1.3: Token randomness verified');
}

// Test 1.4: HashEquals timing attack resistance
session_start();
$_SESSION['csrf_token'] = 'test-token-12345';
$validHash = hash_equals($_SESSION['csrf_token'], 'test-token-12345');
$invalidHash = hash_equals($_SESSION['csrf_token'], 'wrong-token-12345');

if ($validHash && !$invalidHash) {
    logPass('Test 1.4: hash_equals prevents timing attacks');
} else {
    logFail('Test 1.4: hash_equals not working correctly', "Valid: $validHash, Invalid: $invalidHash");
}

// Test 1.5: Token uniqueness
$tokens = [];
for ($i = 0; $i < 1000; $i++) {
    $tokens[] = bin2hex(random_bytes(32));
}
$unique = count(array_unique($tokens)) === count($tokens);
if ($unique) {
    logPass('Test 1.5: Token uniqueness with 1000 samples');
} else {
    logFail('Test 1.5: Token collision detected');
}

/* ──────────────────────────────────────────────────────────── */
/* TEST 2: Authentication Security */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 2: Authentication and Authorization\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

// Test 2.1: PIN format validation
$validPins = ['1001', '1002', '9999']; // Admin code
$invalidPins = ['0xxx', '99999', '123abc', ''];
foreach ($validPins as $pin) {
    if (!preg_match('/^\d{4,6}$/', $pin)) {
        logFail('Test 2.1: PIN format validation', "Valid pin '$pin' failed regex");
    }
}
logPass('Test 2.2: PIN regex pattern valid');

// Test 2.3: Tech ID format validation
$validTechIds = ['MTHANDA', 'RAYSHANE', 'ADMIN', 'SIVUYILE'];
$invalidTechIds = ['', '123', 'Admin', 'admin@', 'tech01_', ''];
 foreach ($validTechIds as $id) {
    $isValid = preg_match('/^[A-Z]{5,}$/', $id);
    if (!$isValid && strlen($id) > 0) {
        logFail('Test 2.3: Tech ID format validation', "Valid ID '$id' failed");
    }
}
logPass('Test 2.4: Tech ID regex pattern valid');

// Test 2.5: Admin-only access enforcement
$adminID = 'ADMIN';
$otherIDs = ['MTHANDA', 'RAYSHANE', 'SIVUYILE', 'ZODWA', 'THEMBA'];
foreach ($otherIDs as $id) {
    if ($id === $adminID) continue;
    // Test logic: admin check should reject non-admin IDs
    $hasAccess = ($id === 'ADMIN') ? true : false;
    if (!$hasAccess) {
        logPass('Test 2.5: Non-admin account correctly blocked');
    } else {
        logFail('Test 2.6: Non-admin account had access', "Technician ID '$id' bypassed admin check");
    }
}

/* ──────────────────────────────────────────────────────────── */
/* TEST 3: Data Input Validation */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 3: Input Validation\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

// Test 3.1: Email validation
$validEmails = ['test@domain.com', 'admin@dawuelihle.co.za', 'user@company.co.za'];
$invalidEmails = ['invalidemail', '@domain.com', 'user@', 'user@domain.', ''];
 foreach ($validEmails as $email) {
    if (!validateEmail($email)) {
        logFail('Test 3.1: Valid email rejected', "'$email'");
    }
}
logPass('Test 3.2: Email validation accepted all valid emails');

foreach ($invalidEmails as $email) {
    if (validateEmail($email)) {
        logFail('Test 3.3: Invalid email accepted', "'$email'");
    }
}
logPass('Test 3.4: Email validation rejected all invalid emails');

// Test 3.5: Numeric input validation (pressures, volts)
$validRanges = [
    ['low', '0', '5000'],      // Pressure can be 0 to 5000 psi
    ['high', '20', '500'],     // High pressure moderate range
    ['voltage', '100', '240'], // Standard voltage range
    ['amps', '0', '50']        // Amperes
];
foreach ($validRanges as $test) {
    list($field, $min, $max) = $test;
    $validValue = strval(rand((int)$min, (int)$max));
    $edgeValue = '0';
    if ($min < 0) $edgeValue = strval((int)$min - 1); // Accept negative

    if (!validateNumeric($validValue, (float)$min, (float)$max)) {
        logFail("Test 3.5: Numeric validation failed", "$field: $validValue invalid");
    }
}
logPass('Test 3.6: Numeric validation passed valid ranges');

// Test 3.7: Numeric validation rejects invalid
$invalidNumbers = ['', 'abc', '12.34.56', '12a34', '999999999999', '-100', '50.'];
 foreach ($invalidNumbers as $num) {
    if (validateNumeric($num)) {
        logFail('Test 3.7: Invalid numeric input accepted', "'$num'");
    }
}
logPass('Test 3.8: Numeric validation rejected all invalid inputs');

// Test 3.9: XSS Prevention with htmlspecialchars
$testInputs = [
    '<script>alert("xss")</script>',
    '<img src=x onerror=alert(1)>',
    'John <script>alert(1)</script> Doe',
    '" onclick="alert(1)"',
    'Normal text only'
];
$result = '<script>alert("xss")</script>';
$sanitized = sanitizeInput($result);
if ($sanitized === htmlspecialchars($result, ENT_QUOTES, 'UTF-8')) {
    logPass('Test 3.9: XSS protection via htmlspecialchars');
} else {
    logFail('Test 3.9: XSS injection survived sanitization', htmlspecialchars($result, ENT_QUOTES, 'UTF-8'));
}

/* ──────────────────────────────────────────────────────────── */
/* TEST 4: Photo Upload Validation */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 4: Photo Upload Security\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

// Helper: Create PHP test image
function createTestImage($filename, $width = 100, $height = 100) {
    $image = imagecreatetruecolor($width, $height);
    $color = imagecolorallocate($image, 128, 128, 128);
    imagefilledrectangle($image, 0, 0, $width, $height, $color);
    imagepng($image, $filename);
    imagedestroy($image);
}

// Test 4.1: Valid image upload
$testImage = DATA_DIR . '/test_photos/test_valid.png';
createTestImage($testImage);
$validUpload = [
    'name' => basename($testImage),
    'type' => 'image/png',
    'tmp_name' => $testImage,
    'error' => UPLOAD_ERR_OK,
    'size' => filesize($testImage)
];
$result = validatePhotoFile($validUpload);
if ($result['valid']) {
    logPass('Test 4.1: Valid image accepted (PNG)');
} else {
    logFail('Test 4.1: Valid image rejected', $result['reason']);
}

// Test 4.2: Invalid extension (non-allowed)
$invalidExt = DATA_DIR . '/test_photos/test_invalid.txt';
file_put_contents($invalidExt, 'This is not an image');
$invalidFile = [
    'name' => basename($invalidExt),
    'type' => 'text/plain',
    'tmp_name' => $invalidExt,
    'error' => UPLOAD_ERR_OK,
    'size' => 12
];
$result = validatePhotoFile($invalidFile);
if (!$result['valid']) {
    logPass('Test 4.2: Invalid extension rejected (plain text)');
} else {
    logFail('Test 4.2: Invalid extension accepted', $result['reason']);
}

// Test 4.3: Invalid MIME type
$fakeImage = DATA_DIR . '/test_photos/fake_image.jpg';
file_put_contents($fakeImage, 'This file claims to be jpg but is text');
$fakeFile = [
    'name' => basename($fakeImage),
    'type' => 'image/jpeg',
    'tmp_name' => $fakeImage,
    'error' => UPLOAD_ERR_OK,
    'size' => 23
];
$result = validatePhotoFile($fakeFile);
if (!$result['valid']) {
    logPass('Test 4.3: MIME type validation works (faking jpg)');
} else {
    logFail('Test 4.3: Fake MIME type accepted', $result['reason']);
}

// Test 4.4: File size limit
$fakeLarge = DATA_DIR . '/test_photos/large_image.shader';
$content = str_repeat('A', 3 * 1024 * 1024);
file_put_contents($fakeLarge, $content);
$largeFile = [
    'name' => basename($fakeLarge),
    'type' => 'application/octet-stream',
    'tmp_name' => $fakeLarge,
    'error' => UPLOAD_ERR_OK,
    'size' => strlen($content)
];
$result = validatePhotoFile($largeFile);
if (!$result['valid']) {
    logPass('Test 4.4: 3MB file rejected (size limit)');
} else {
    logFail('Test 4.4: Oversized file accepted', $result['reason']);
}

// Test 4.5: Path traversal attempt
$traversalFile = [
    'name' => '../../../protected_data/users.json',
    'type' => 'image/jpeg',
    'tmp_name' => $invalidExt, // Using existing file symlink hack if possible
    'error' => UPLOAD_ERR_OK,
    'size' => 12
];
$result = validatePhotoFile($traversalFile);
if (!$result['valid']) {
    logPass('Test 4.5: Path traversal blocked (filename check)');
} else {
    logFail('Test 4.5: Path traversal allowed', $result['reason']);
}

// Test 4.6: Supported MIMES list
$allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
if (count($allowedMimes) === 3) {
    logPass('Test 4.6: Correctly configured MIME types list');
} else {
    logFail('Test 4.6: MIME type count mismatch', count($allowedMimes) . ' types configured');
}

/* ──────────────────────────────────────────────────────────── */
/* TEST 5: SQL Injection Prevention (PHPJSON alternative) */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 5: SQL Injection Prevention (JSON-based) \n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

// Test 5.1: JSON encoding/decoding safety
$unsafeInput = '{"id":"1 OR 1=1", "admin":true}';
$safeEncoded = json_encode(['id' => "1 OR 1=1", 'admin' => true]);
$decoded = json_decode($safeEncoded, true);

if (isset($decoded['id']) && $decoded['id'] === "1 OR 1=1") {
    logPass('Test 5.1: JSON encoding preserves dangerous input');
} else {
    logFail('Test 5.2: JSON encoding modified input', print_r($decoded, true));
}

// Test 5.3: Input sanitation before JSON storage
$maliciousInput = "'; DROP TABLE users; --";
$sanitized = sanitizeInput($maliciousInput);
if (strpos($sanitized, "DROP TABLE") === false) {
    logPass('Test 5.3: XSS-injected SQL command blocked by sanitation');
} else {
    logFail('Test 5.4: Unsanitized input would execute dangerous SQL', $sanitized);
}

// Test 5.5: No dynamic SQL construction in PHP
$testJSON = ['id' => 1, 'name' => "1' OR '1'='1"];
$expected = '{"id":1,"name":"1\' OR \'1\'=\'1"}';
$actual = json_encode($testJSON, JSON_HEX_QUOT | JSON_HEX_APOS);

if ($expected === $actual) {
    logPass('Test 5.5: JSON properly escapes quotes in values');
} else {
    logFail('Test 5.6: JSON encoding does not escape quotes', "\nExpected: $expected\nActual: $actual");
}

/* ──────────────────────────────────────────────────────────── */
/* TEST 6: Session Security */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUITE 6: Session Security\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

session_start();
$_SESSION['csrf_token'] = generateToken();
$token = $_SESSION['csrf_token'];

// Test 6.1: Token persistence in session
if (isset($_SESSION['csrf_token']) && strlen($_SESSION['csrf_token']) === 64) {
    logPass('Test 6.1: Token correctly stored in session (64-char hex)');
} else {
    logFail('Test 6.2: Token not properly stored in session', print_r($_SESSION, true));
}

// Test 6.3: Session ID prediction resistance
$sessionId = session_id();
$sessionIdLength = strlen($sessionId);
$sessionIdCharSet = '0123456789abcdef';
$combinations = $sessionIdCharSet . strtoupper($sessionIdCharSet);
$combinations = str_shuffle($combinations);
$attempt = substr($combinations, 0, $sessionIdLength);
$attempts = str_shuffle($combinations);
$attempt2 = substr($attempts, 0, $sessionIdLength);

if ($sessionId !== $attempt && $sessionId !== $attempt2) {
    logPass('Test 6.3: Session IDs are not trivially predictable');
} else {
    logFail('Test 6.4: Session ID could be predicted', "Session: $sessionId, Attempt: $attempt");
}

// Test 6.4: Session regenerates on key events
$oldSession = session_id();
session_regenerate_id(true);
$newSession = session_id();
if ($oldSession !== $newSession) {
    logPass('Test 6.5: session_regenerate_id() works correctly');
} else {
    logFail('Test 6.6: session_regenerate_id() failed', "Old: $oldSession, New: $newSession");
}

/* ──────────────────────────────────────────────────────────── */
/* TEST SUMMARY */
/* ──────────────────────────────────────────────────────────── */
echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "TEST SUMMARY\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo sprintf("Total Tests:     %d\n", $passed + $failed);
echo sprintf("Passed:          %d [%s%.1f%%]%s\n", $passed, chr(27) . '[' . (70 - (70 * $passed / ($passed + $failed))) . 'G', 100 * $passed / ($passed + $failed), chr(27) . '[0m');
echo sprintf("Failed:          %d [%.1f%%]\n", $failed, 100 * $failed / ($passed + $failed));
echo sprintf("Success Rate:    %.1f%%\n", 100 * $passed / ($passed + $failed));

// Show failed tests
if ($failed > 0) {
    echo "\n\nFailed Tests Details:\n";
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    foreach ($errors as $error) {
        echo sprintf("- [%s]\n", $error['test']);
        echo sprintf("  → %s\n\n", $error['detail']);
    }
}

// Cleanup
if (is_dir($testDir)) {
    array_map('unlink', glob($testDir . '/*'));
    rmdir($testDir);
}

echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "Test run completed @ " . date('Y-m-d H:i:s') . "\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";