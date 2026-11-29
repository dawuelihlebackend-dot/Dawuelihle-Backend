<?php
/**
 * DAWUELIHLE REFRIGERATION & HVAC
 * Admin Data API — Returns all employee submission data to authorised admin only
 */

header('Content-Type: application/json');
// No CORS header needed — admin_data.php is only called from the same origin


// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// --- CSRF Protection ---
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$csrfToken = $_POST['csrf_token'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!isset($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $csrfToken)) {
    // Log failed CSRF attempt
    error_log("CSRF FAILED: " . $_SERVER['REMOTE_ADDR'] . " at " . date('Y-m-d H:i:s'));
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'CSRF token validation failed.']);
    exit;
}

$raw  = file_get_contents('php://input');
$req  = json_decode($raw, true);

// --- Auth check ---
// Verify the caller is the ADMIN account using users.json
$usersFile = dirname(__DIR__) . '/data/users.json';
$users     = file_exists($usersFile) ? (json_decode(file_get_contents($usersFile), true) ?: []) : [];

$tech_id = isset($req['tech_id']) ? htmlspecialchars(trim($req['tech_id'])) : '';
$pin     = $req['pin'] ?? '';

// Validate required fields
if (!$tech_id || !$pin) {
    error_log("ADMIN AUTH FAILED: Missing tech_id or pin at " . date('Y-m-d H:i:s'));
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Authentication required.']);
    exit;
}

$isAdmin = false;
foreach ($users as $u) {
    if ($u['id'] === $tech_id && $u['pin'] === $pin && $u['id'] === 'ADMIN') {
        $isAdmin = true;
        break;
    }
}

if (!$isAdmin) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorised.']);
    exit;
}

// --- Load data files ---
$dataDir = dirname(__DIR__) . '/data';

function loadJson($path) {
    if (!file_exists($path)) return [];
    $raw = file_get_contents($path);
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

$type = $req['type'] ?? 'all';

$response = ['success' => true];

if ($type === 'all' || $type === 'checklists') {
    $checklists = loadJson($dataDir . '/checklists.json');
    // Strip photo data for list view (too heavy) — include flag so frontend knows
    $response['checklists'] = array_map(function($c) {
        $stripped = $c;
        if (isset($stripped['photos'])) {
            $stripped['photo_count'] = count(array_filter($c['photos']));
            unset($stripped['photos']);
        } else {
            $stripped['photo_count'] = 0;
        }
        return $stripped;
    }, $checklists);
}

if ($type === 'all' || $type === 'daily_logs') {
    $logs = loadJson($dataDir . '/work_logs.json');
    $response['daily_logs'] = array_map(function($l) {
        $stripped = $l;
        if (isset($stripped['photos'])) {
            $stripped['photo_count'] = count(array_filter($l['photos']));
            unset($stripped['photos']);
        } else {
            $stripped['photo_count'] = 0;
        }
        return $stripped;
    }, $logs);
}

if ($type === 'all' || $type === 'work_tracker') {
    $tracker = loadJson($dataDir . '/work_tracker.json');
    // Convert from hash-keyed object to array
    $response['work_tracker'] = array_values($tracker);
}

// --- Detail fetch (single record with photos) ---
if ($type === 'checklist_detail' && isset($req['id'])) {
    $checklists = loadJson($dataDir . '/checklists.json');
    $record = null;
    foreach ($checklists as $c) {
        if (($c['id'] ?? '') === $req['id']) { $record = $c; break; }
    }
    echo json_encode(['success' => true, 'record' => $record]);
    exit;
}

if ($type === 'log_detail' && isset($req['id'])) {
    $logs = loadJson($dataDir . '/work_logs.json');
    $record = null;
    foreach ($logs as $l) {
        if (($l['id'] ?? '') === $req['id']) { $record = $l; break; }
    }
    echo json_encode(['success' => true, 'record' => $record]);
    exit;
}

echo json_encode($response);
?>
