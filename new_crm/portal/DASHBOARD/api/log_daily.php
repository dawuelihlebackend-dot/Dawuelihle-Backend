<?php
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
    error_log("CSRF FAILED in log_daily.php: " . $_SERVER['REMOTE_ADDR'] . " at " . date('Y-m-d H:i:s'));
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Session expired. Please refresh and try again.']);
    exit;
}

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid payload.']);
    exit;
}

$dataDir = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
    file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
}

$dataFile = $dataDir . '/work_logs.json';

// Initialize default fields
if (!isset($data['email_failure'])) {
    $data['email_failure'] = false;
}

// Sanitize text fields
foreach ($data as $key => $value) {
    if (is_string($value)) {
        $data[$key] = htmlspecialchars(trim($value));
    }
}

$logs = [];
if (file_exists($dataFile)) {
    $existing = file_get_contents($dataFile);
    if ($existing) {
        $logs = json_decode($existing, true);
        if (!is_array($logs)) $logs = [];
    }
}

$data['id'] = uniqid('work_');
$data['server_time'] = date('c');

array_push($logs, $data);

if (file_put_contents($dataFile, json_encode($logs, JSON_PRETTY_PRINT), LOCK_EX)) {
    // Send Email with failure logging
    $to = 'portal@dawuelihle.co.za';
    $subject = 'New Daily Log Submitted - ' . ($data['tech_id'] ?? 'Unknown');
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: portal@dawuelihle.co.za\r\n";

    $message = "<h2>New Daily Work Log</h2>\n<ul>\n";

    // Build email output (skip photos array)
    foreach ($data as $k => $v) {
        if ($k === 'photos' || $k === 'id' || $k === 'server_time' || $k === 'email_failure' || is_array($v)) {
            continue;
        }

        $label = htmlspecialchars(ucwords(str_replace('_', ' ', $k)));
        $message .= "<li><strong>{$label}</strong>: " . htmlspecialchars($v) . "</li>\n";
    }
    $message .= "</ul>";

    $emailSuccess = @mail($to, $subject, $message, $headers);

    if (!$emailSuccess) {
        $data['email_failure'] = true;
        logEmailFailure($data);
    }

    echo json_encode([
        'success' => true,
        'message' => 'Daily log saved and emailed successfully.',
        'id' => $data['id']
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to save daily log.']);
}

// Helper function for email failure logging
function logEmailFailure($data) {
    $errorLogFile = dirname(__DIR__) . '/data/email_errors.log';
    $logEntry = date('Y-m-d H:i:s') . ' | Work Log ' . ($data['id'] ?? 'unknown') . ' from ' . ($data['tech_id'] ?? 'unknown') . ' | Email sending failed' . PHP_EOL;

    if (is_writable(dirname($errorLogFile))) {
        file_put_contents($errorLogFile, $logEntry, FILE_APPEND);
        error_log("Email Error Logged: Failed to send work log email for " . ($data['id'] ?? 'unknown'));
    }
}
?>
