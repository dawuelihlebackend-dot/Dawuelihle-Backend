<?php
/**
 * Plesk Email Sender for CRM
 * Supports sending emails with or without a Base64 PDF attachment.
 */

header("Access-Control-Allow-Origin: https://crm.dawuelihle.co.za");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit();
}

$to = $data['to_email'] ?? '';
$to_name = $data['to_name'] ?? '';
$subject = $data['subject'] ?? '';
$message = $data['message'] ?? '';
$attachment = $data['attachment'] ?? null; // Expects a Base64 string without the data URI prefix
$filename = $data['filename'] ?? 'Document.pdf';
$from_email = 'no-reply@' . $_SERVER['HTTP_HOST'];

if (empty($to) || empty($subject) || empty($message)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit();
}

if ($attachment) {
    // Generate a boundary string
    $boundary = md5(time());

    // Headers for multipart email
    $headers = "From: CRM System <$from_email>\r\n";
    $headers .= "Reply-To: $from_email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

    // Plain text message body
    $body = "--$boundary\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $body .= $message . "\r\n\r\n";

    // Strip out the data URI prefix if it exists (e.g., "data:application/pdf;base64,")
    if (strpos($attachment, 'base64,') !== false) {
        $attachment = explode('base64,', $attachment)[1];
    }

    // PDF Attachment
    $body .= "--$boundary\r\n";
    $body .= "Content-Type: application/pdf; name=\"$filename\"\r\n";
    $body .= "Content-Disposition: attachment; filename=\"$filename\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split($attachment) . "\r\n";
    $body .= "--$boundary--";
} else {
    // Standard plain text email
    $headers = "From: CRM System <$from_email>\r\n";
    $headers .= "Reply-To: $from_email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    
    $body = $message;
}

// Send email
$success = mail($to, $subject, $body, $headers);

if ($success) {
    echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to send email. Check your Plesk mail server configuration.']);
}
?>
