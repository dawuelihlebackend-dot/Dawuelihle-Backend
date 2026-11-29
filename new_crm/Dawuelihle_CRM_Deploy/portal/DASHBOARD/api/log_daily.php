<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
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
    // Send Email
    $to = 'portal@dawuelihle.co.za';
    $subject = 'New Daily Log Submitted - ' . ($data['tech_id'] ?? 'Unknown');
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: portal@dawuelihle.co.za\r\n";
    
    $message = "<h2>New Daily Work Log</h2>\n<ul>\n";
    foreach ($data as $k => $v) {
        if ($k === 'photos' || is_array($v)) continue;
        $label = htmlspecialchars(ucwords(str_replace('_', ' ', $k)));
        $message .= "<li><strong>{$label}</strong>: " . htmlspecialchars($v) . "</li>\n";
    }
    $message .= "</ul>";
    
    @mail($to, $subject, $message, $headers);

    echo json_encode(['success' => true, 'message' => 'Daily log saved and emailed successfully.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to save daily log.']);
}
?>
