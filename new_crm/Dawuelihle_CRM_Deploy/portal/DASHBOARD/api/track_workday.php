<?php
/**
 * DAWUELIHLE REFRIGERATION & HVAC
 * Daily Work Tracker — Check-In Logger
 */
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

$email = trim(strtolower($data['email'] ?? ''));
$name  = $data['name']  ?? 'Unknown';
$date  = $data['date']  ?? date('Y-m-d');

if (!$email) {
    echo json_encode(['success' => false, 'message' => 'Worker email is required.']);
    exit;
}

// Validate date format
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
    $date = date('Y-m-d');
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
    $tracker[$key] = ['email' => $email, 'name' => $name, 'days' => [], 'total' => 0];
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

file_put_contents($trackerFile, json_encode($tracker, JSON_PRETTY_PRINT), LOCK_EX);

// Email notification
$to      = 'portal@dawuelihle.co.za';
$subject = "Work Day Logged — $name ($date)";
$headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=UTF-8\r\nFrom: portal@dawuelihle.co.za\r\n";
$msg     = "<h2 style='color:#36dab7;'>Work Day Logged ✅</h2>"
         . "<p><strong>Worker:</strong> $name<br><strong>Email:</strong> $email<br>"
         . "<strong>Date:</strong> $date<br><strong>Total Days This Record:</strong> {$tracker[$key]['total']}</p>";
@mail($to, $subject, $msg, $headers);

echo json_encode([
    'success'    => true,
    'message'    => "Workday $date logged successfully!",
    'total_days' => $tracker[$key]['total'],
    'date'       => $date,
]);
?>
