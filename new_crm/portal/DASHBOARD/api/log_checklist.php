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

// CSRF Protection
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$csrfToken = $_POST['csrf_token'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!isset($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $csrfToken)) {
    error_log("CSRF FAILED: " . $_SERVER['REMOTE_ADDR'] . "/" . basename(__FILE__) . " at " . date('Y-m-d H:i:s'));
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'CSRF token validation failed.']);
    exit;
}

// Input validation helper functions
function requirePost($data, $fields) {
    foreach ($fields as $field) {
        if (!isset($data[$field]) || trim($data[$field]) === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => "Missing required field: $field"]);
            exit;
        }
    }
}

function sanitizeInput($value) {
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function validatePhotoFile($file) {
    $allowedMimes = [
        'image/jpeg' => ['jpg', 'jpeg'],
        'image/png'  => ['png'],
        'image/webp' => ['webp']
    ];
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
    $maxSize = 2 * 1024 * 1024; // 2MB

    if (!isset($file['error']) || !is_int($file['error'])) {
        return ['valid' => false, 'reason' => 'Invalid file error code'];
    }

    if ($file['error'] !== UPLOAD_ERR_OK) {
        return ['valid' => false, 'reason' => "Upload error: " . $file['error']];
    }

    if ($file['size'] > $maxSize) {
        return ['valid' => false, 'reason' => 'File exceeds 2MB limit'];
    }

    $filename = basename($file['name']);
    if (strpos($filename, '..') !== false || strpos($filename, '/') !== false) {
        return ['valid' => false, 'reason' => 'Invalid filename (path traversal attempt)'];
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);

    if (!array_key_exists($mimeType, $allowedMimes)) {
        return ['valid' => false, 'reason' => "Invalid MIME type: $mimeType"];
    }

    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if (!in_array($ext, $allowedExts)) {
        return ['valid' => false, 'reason' => "Invalid file extension: $ext"];
    }

    return ['valid' => true, 'mimeType' => $mimeType, 'extension' => $ext];
}

// Function to generate email message from data
function buildChecklistEmail($data) {
    $message = "<h2>New Maintenance Checklist</h2>\n";
    $message .= "<p><strong>Technician ID:</strong> " . htmlspecialchars($data['tech_id'] ?? 'Unknown') . "</p>\n";
    $message .= "<p><strong>Date:</strong> " . htmlspecialchars($data['date'] ?? '') . "</p>\n";

    foreach ($data as $section => $content) {
        if ($section === 'id' || $section === 'server_time' || $section === 'signatures' || $section === 'photos' || $section === 'email_failure') continue;

        if (is_array($content)) {
            $message .= "<h3 style='color:#1E90FF;'>" . htmlspecialchars(strtoupper(preg_replace('/(?<!^)[A-Z]/', ' $0', $section))) . "</h3>\n";
            $message .= "<ul>\n";

            foreach($content as $k => $v) {
                if (is_array($v)) {
                    $item = htmlspecialchars($v['item'] ?? $k);
                    $status = htmlspecialchars($v['status'] ?? '');
                    $notes = htmlspecialchars($v['notes'] ?? '');
                    $message .= "<li style='margin-bottom:6px;'><strong>{$item}</strong>: " . ($status ? "{$status}" : "") . ($notes ? " <span style='color:#555;'>({$notes})</span>" : "") . "</li>\n";
                }
            }

            $message .= "</ul>\n";
        }
    }

    return $message;
}

// Parse POST data
$rawData = file_get_contents("php://input");

// Check if this is Multipart form data (photo upload)
if (strpos($_SERVER['CONTENT_TYPE'], 'multipart/form-data') !== false) {
    $data = [];
    foreach ($_POST as $key => $value) {
        $data[$key] = sanitizeInput($value);
    }

    // Process files
    foreach ($_FILES as $fieldName => $file) {
        $validation = validatePhotoFile($file);
        if (!$validation['valid']) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $validation['reason']]);
            exit;
        }

        $data[$fieldName] = [
            'name' => $file['name'],
            'tmp_name' => $file['tmp_name'],
            'mimeType' => $validation['mimeType'],
            'extension' => $validation['extension'],
            'size' => $file['size']
        ];
    }
} else {
    // Parse JSON payload
    $data = json_decode($rawData, true);
    if (!$data) {
        echo json_encode(['success' => false, 'message' => 'Invalid JSON payload.']);
        exit;
    }

    // Sanitize all string fields
    foreach ($data as $key => $value) {
        if (is_string($value)) {
            $data[$key] = sanitizeInput($value);
        }
    }

    // Validate required fields
    requirePost($data, ['tech_id', 'tech_name', 'company', 'date']);

    // Validate lowercase tech_id matches uppercase
    if (!preg_match('/^[A-Z]{5,}$/', $data['tech_id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Technician ID must be 5+ uppercase letters']);
        exit;
    }

    // Validate email
    if (!validateEmail($data['tech_email'] ?? $data['tech_id'] . '@dawuelihle.local')) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid email format']);
        exit;
    }

    // Validate numeric fields
    $numericFields = ['perf[pressLow]', 'perf[pressHigh]', 'perf[voltage]', 'perf[amps]'];
    foreach ($numericFields as $field) {
        if (isset($data[$field]) && !preg_match('/^-?\d+(\.\d+)?$/', $data[$field])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => "Invalid value for $field: must be numeric"]);
            exit;
        }
    }

    // Handle photo file uploads instead of Base64 JSON
    if (isset($_FILES['photos']) && is_array($_FILES['photos'])) {
        $data['photos'] = [];

        foreach ($_FILES['photos']['name'] as $index => $filename) {
            $tmp_name = $_FILES['photos']['tmp_name'][$index];

            // Validate uploaded file
            $validation = validatePhotoFile($_FILES['photos']);
            if (!$validation['valid']) {
                http_response_code(400);
                echo json_encode(['success' => false, 'message' => $validation['reason']]);
                exit;
            }

            // Move file to secure location
            $photoDir = $dataDir . '/photos';
            if (!is_dir($photoDir)) {
                mkdir($photoDir, 0755, true);
                file_put_contents($photoDir . '/.htaccess', "Require all denied\n");
            }

            $savedName = uniqid('chk_') . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '_', $filename);
            $savePath = $photoDir . '/' . $savedName;

            if (move_uploaded_file($tmp_name, $savePath)) {
                $data['photos'][] = '/data/photos/' . $savedName;
            }
        }
    }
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
    // Send Email with failure logging
    $to = 'portal@dawuelihle.co.za';
    $subject = 'New Maintenance Checklist - ' . ($data['tech_id'] ?? 'Unknown');
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: portal@dawuelihle.co.za\r\n";

    $message = buildChecklistEmail($data);
    $emailSuccess = @mail($to, $subject, $message, $headers);

    if (!$emailSuccess) {
        $data['email_failure'] = true;
        logEmailFailure($data);
    }

    echo json_encode([
        'success' => true,
        'message' => 'Checklist saved and emailed successfully.',
        'id' => $data['id']
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to write data file. Check permissions.']);
}

// Function to log email failures to separate error file
function logEmailFailure($data) {
    $errorLogFile = dirname(__DIR__) . '/data/email_errors.log';
    $logEntry = date('Y-m-d H:i:s') . ' | Checklist ' . ($data['id'] ?? 'unknown') . ' from ' . ($data['tech_id'] ?? 'unknown') . ' | Email sending failed' . PHP_EOL;

    // Permission check and write
    if (is_writable(dirname($errorLogFile))) {
        file_put_contents($errorLogFile, $logEntry, FILE_APPEND);
        error_log("Email Error Logged: Failed to send checklist email for " . ($data['id'] ?? 'unknown'));
    }
}

// End of file
?>
