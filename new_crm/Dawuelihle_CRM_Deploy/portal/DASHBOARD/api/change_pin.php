<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (!$data || !isset($data['tech_id'], $data['current_pin'], $data['new_pin'], $data['confirm_pin'])) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields.']);
    exit;
}

$tech_id     = strtoupper(trim($data['tech_id']));
$current_pin = trim($data['current_pin']);
$new_pin     = trim($data['new_pin']);
$confirm_pin = trim($data['confirm_pin']);

// Validate new PIN
if (strlen($new_pin) < 4) {
    echo json_encode(['success' => false, 'message' => 'New PIN must be at least 4 characters.']);
    exit;
}
if ($new_pin !== $confirm_pin) {
    echo json_encode(['success' => false, 'message' => 'New PINs do not match.']);
    exit;
}
if ($new_pin === $current_pin) {
    echo json_encode(['success' => false, 'message' => 'New PIN must be different from your current PIN.']);
    exit;
}

// Load users
$usersFile = dirname(__DIR__) . '/data/users.json';
if (!file_exists($usersFile)) {
    echo json_encode(['success' => false, 'message' => 'User store not found.']);
    exit;
}

$users = json_decode(file_get_contents($usersFile), true) ?? [];

$found = false;
foreach ($users as &$user) {
    if ($user['id'] === $tech_id) {
        if ($user['pin'] !== $current_pin) {
            echo json_encode(['success' => false, 'message' => 'Current PIN is incorrect.']);
            exit;
        }
        $user['pin'] = $new_pin;
        $found = true;
        break;
    }
}
unset($user);

if (!$found) {
    echo json_encode(['success' => false, 'message' => 'Tech ID not found.']);
    exit;
}

// Write back
if (file_put_contents($usersFile, json_encode($users, JSON_PRETTY_PRINT), LOCK_EX)) {
    echo json_encode(['success' => true, 'message' => 'PIN changed successfully! Please use your new PIN next time you log in.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to save new PIN. Check server permissions.']);
}
?>
