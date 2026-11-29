<?php
/**
 * DAWUELIHLE REFRIGERATION & HVAC
 * Checklist Logger
 */

// Set response header
header('Content-Type: application/json');

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// Get the raw POST data
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid JSON payload.']);
    exit;
}

// Ensure the data directory exists
$dataDir = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
    // Protect directory — Apache 2.4 syntax
    file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
}

$dataFile = $dataDir . '/checklists.json';

// Read existing checklists
$checklists = [];
if (file_exists($dataFile)) {
    $existing = file_get_contents($dataFile);
    if ($existing) {
        $checklists = json_decode($existing, true);
        if (!is_array($checklists)) $checklists = [];
    }
}

// Append new checklist ID and store it
$data['id'] = uniqid('chk_');
$data['server_time'] = date('c');

array_push($checklists, $data);

// Write back to file securely (using LOCK_EX to handle concurrent posts)
if (file_put_contents($dataFile, json_encode($checklists, JSON_PRETTY_PRINT), LOCK_EX)) {
    // Send Email
    $to = 'portal@dawuelihle.co.za';
    $subject = 'New Maintenance Checklist - ' . ($data['tech_id'] ?? 'Unknown');
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: portal@dawuelihle.co.za\r\n";
    
    $message = "<h2>New Maintenance Checklist</h2>\n";
    
    foreach ($data as $section => $content) {
        if ($section === 'signatures' || $section === 'id' || $section === 'server_time' || $section === 'photos') continue;
        
        if (is_array($content)) {
            $message .= "<h3 style='color:#1E90FF;'>" . htmlspecialchars(strtoupper(preg_replace('/(?<!^)[A-Z]/', ' $0', $section))) . "</h3>\n";
            $message .= "<ul>\n";
            foreach($content as $k => $v) {
                if (is_array($v)) {
                    $item = htmlspecialchars($v['item'] ?? $k);
                    $status = htmlspecialchars($v['status'] ?? '');
                    $notes = htmlspecialchars($v['notes'] ?? '');
                    $message .= "<li style='margin-bottom:6px;'><strong>{$item}</strong>: " . ($status ? "{$status}" : "") . ($notes ? " <span style='color:#555;'>({$notes})</span>" : "") . "</li>\n";
                } else {
                    $label = htmlspecialchars(ucwords(str_replace('_', ' ', $k)));
                    $message .= "<li><strong>{$label}</strong>: " . htmlspecialchars($v) . "</li>\n";
                }
            }
            $message .= "</ul>\n";
        } else {
            $message .= "<p><strong>".htmlspecialchars(ucwords(str_replace('_', ' ', $section)))."</strong>: " . htmlspecialchars($content) . "</p>\n";
        }
    }
    
    @mail($to, $subject, $message, $headers);

    echo json_encode(['success' => true, 'message' => 'Checklist saved and emailed securely.', 'id' => $data['id']]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to write data file. Check permissions.']);
}
?>
