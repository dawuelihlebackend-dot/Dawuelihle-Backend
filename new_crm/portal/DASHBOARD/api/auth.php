<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (!$data || !isset($data['tech_id']) || !isset($data['pin'])) {
    echo json_encode(['success' => false, 'message' => 'Please provide Technician ID and PIN.']);
    exit;
}

// Load staff from users.json (dynamic — allows PIN changes)
$usersFile = dirname(__DIR__) . '/data/users.json';
$users = [];
if (file_exists($usersFile)) {
    $users = json_decode(file_get_contents($usersFile), true) ?? [];
}

$req_id  = strtoupper(trim($data['tech_id']));
$req_pin = trim($data['pin']);

$matched = null;
foreach ($users as $user) {
    if ($user['id'] === $req_id && $user['pin'] === $req_pin) {
        $matched = $user;
        break;
    }
}

if ($matched) {
    // SECURITY: Only allow ADMIN access
    if ($matched['id'] !== 'ADMIN') {
        // Log failed attempt
        error_log("AUTH FAILED: Non-admin tech_id attempted: " . $req_id . " at " . date('Y-m-d H:i:s'));
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Access denied. Admin privileges required.']);
        exit;
    }

    echo json_encode([
        'success'    => true,
        'message'    => 'Login successful',
        'tech_name'  => $matched['name']
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid Tech ID or PIN.']);
}
?>
