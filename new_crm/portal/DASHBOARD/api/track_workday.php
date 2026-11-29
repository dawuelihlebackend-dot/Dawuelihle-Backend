<?php
/**
 * DAWUELIHLE REFRIGERATION & HVAC
 * Daily Work Tracker — Check-In Logger (Security Enhanced)
 */
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// CSRF Protection
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$csrfToken = $_POST['_token'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!isset($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $csrfToken)) {
    error_log("CSRF FAILED in track_workday.php: " . $_SERVER['REMOTE_ADDR'] . " at " . date('Y-m-d H:i:s'));
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Session expired. Please refresh and try again.']);
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

// Initialize defaults
if (!isset($data['email_failure'])) {
    $data['email_failure'] = false;
}
if (!isset($data['phone'])) {
    $data['phone'] = '';
}
if (!isset($data['gender'])) {
    $data['gender'] = '';
}

// Sanitize text fields
$name  = isset($data['name']) ? htmlspecialchars(trim($data['name'])) : '';
$email = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
$date  = isset($data['date']) ? date('Y-m-d', strtotime($data['date'])) : date('Y-m-d');

// Validate email
if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    error_log("TRACK FAILED: Invalid email at " . date('Y-m-d H:i:s'));
    echo json_encode(['success' => false, 'message' => 'Valid email address is required.']);
    exit;
}

$dataDir     = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
    file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
}

$trackerFile = $dataDir . '/work_tracker.json';
$tracker     = file_exists($trackerFile) ? (json_decode(file_get_contents($trackerFile), true) ?: []) : [];

$key = md5($email);

if (!isset($tracker[$key])) {
    $tracker[$key] = [
        'email'     => $email,
        'name'      => $name,
        'phone'     => '',
        'gender'    => '',
        'days'      => [],
        'total'     => 0,
        'last_checkin' => ''
    ];
}

// Validate phone number if present (only digits, spaces, dashes, parentheses)
if ($data['phone']) {
    $cleanPhone = preg_replace('/[^0-9\s\-().]/', '', $data['phone']);
    if (!preg_match('/^.{7,15}$/', $cleanPhone)) { // Minimum 7, maximum 15 digits
        error_log("TRACK FAILED: Invalid phone number at " . date('Y-m-d H:i:s'));
        echo json_encode(['success' => false, 'message' => 'Phone number format is invalid.']);
        exit;
    }
    $tracker[$key]['phone'] = $cleanPhone;
}

// Validate date - prevent future dates
$currentDate = date('Y-m-d');
if ($date > $currentDate) {
    error_log("TRACK FAILED: Future date ($date) at " . date('Y-m-d H:i:s'));
    echo json_encode(['success' => false, 'message' => 'Cannot log work days in the future.']);
    exit;
}

// Duplicate check
if (in_array($date, $tracker[$key]['days'])) {
    echo json_encode([
        'success'        => false,
        'already_logged' => true,
        'message'        => "Workday $date already logged.",
        'total_days'     => $tracker[$key]['total'],
    ]);
    exit;
}

$tracker[$key]['days'][]     = $date;
$tracker[$key]['total']      = count($tracker[$key]['days']);
$tracker[$key]['name']       = $name;
$tracker[$key]['last_checkin'] = date('c');

sort($tracker[$key]['days']); // Keep days sorted

// Save tracker
file_put_contents($trackerFile, json_encode($tracker, JSON_PRETTY_PRINT), LOCK_EX);

// Email notification with failure logging
$to      = 'portal@dawuelihle.co.za';
$subject = "Work Day Logged — $name ($date)";
$headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=UTF-8\r\nFrom: portal@dawuelihle.co.za\r\n";

$msg     = "<h2 style='color:#36dab7;'>Work Day Logged ✅</h2>"
         . "<p><strong>Worker:</strong> " . htmlspecialchars($name) . "</p>"
         . "<p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>";

if ($tracker[$key]['phone']) {
    $msg .= "<p><strong>Phone:</strong> " . htmlspecialchars($tracker[$key]['phone']) . "</p>";
}

if ($data['gender']) {
    $msg .= "<p><strong>Gender:</strong> " . htmlspecialchars($data['gender']) . "</p>";
}

$msg .= "<p><strong>Date:</strong> " . htmlspecialchars($date) . "</p>"
       . "<p><strong>Total Days This Record:</strong> {$tracker[$key]['total']}</p>";

$emailSuccess = @mail($to, $subject, $msg, $headers);

if (!$emailSuccess) {
    $tracker[$key]['email_failure'] = true;
    // Log to email_errors.log
    logEmailFailureToTracker($tracker[$key], $date);
}

// Save tracker again if email failed
if (!$emailSuccess) {
    file_put_contents($trackerFile, json_encode($tracker, JSON_PRETTY_PRINT), LOCK_EX);
}

echo json_encode([
    'success'   => true,
    'message'   => "Workday $date logged successfully!",
    'total_days'=> $tracker[$key]['total'],
    'date'      => $date,
    'email_sent'=> $emailSuccess
]);

// Helper function for email failure logging
function logEmailFailureToTracker($trackerData, $date) {
    $errorLogFile = dirname(__DIR__) . '/data/email_errors.log';
    $logEntry = date('Y-m-d H:i:s') . ' | Work Day ' . ($trackerData['days'] ?? []) . ' from ' . ($trackerData['name'] ?? 'unknown') . ' | Email sending failed' . PHP_EOL;

    if (is_writable(dirname($errorLogFile))) {
        file_put_contents($errorLogFile, $logEntry, FILE_APPEND);
        error_log("Email Error Logged: Failed to send work day email for " . ($trackerData['name'] ?? 'unknown'));
    }
}
?>
