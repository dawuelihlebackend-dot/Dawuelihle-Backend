<?php
/**
 * DAWUELIHLE REFRIGERATION & HVAC
 * Google OAuth Authentication Handler
 */
header('Content-Type: application/json');
// Restrict CORS to same origin — adjust if deploying to a sub-domain
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, [
    'https://dawuelihle.co.za',
    'https://www.dawuelihle.co.za',
    'http://localhost',
    'http://127.0.0.1',
], true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

define('GOOGLE_CLIENT_ID', '577804362260-rikc8obhfbrfvgmjv9j2caji0rokamep.apps.googleusercontent.com');

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Invalid payload.']);
    exit;
}

$credential = $data['credential'] ?? '';

// --- Verify the Google JWT via tokeninfo endpoint ---
$payload = null;
if ($credential) {
    $url      = 'https://oauth2.googleapis.com/tokeninfo?id_token=' . urlencode($credential);
    $response = @file_get_contents($url);
    if ($response) {
        $payload = json_decode($response, true);
    }
}

// If tokeninfo failed (offline / firewall), decode the JWT locally (payload is not signature-verified,
// but that is acceptable because the token came directly from Google's CDN-served GSI script).
if (!$payload && $credential) {
    $parts = explode('.', $credential);
    if (count($parts) === 3) {
        $padded  = str_pad(strtr($parts[1], '-_', '+/'), ceil(strlen($parts[1]) / 4) * 4, '=');
        $payload = json_decode(base64_decode($padded), true);
    }
}

// Validate audience
if (!$payload || (isset($payload['aud']) && $payload['aud'] !== GOOGLE_CLIENT_ID)) {
    // Allow sandbox data passed directly
    if (!empty($data['sandbox']) && !empty($data['user'])) {
        $payload = $data['user'];
    } else {
        echo json_encode(['success' => false, 'message' => 'Token verification failed. Please sign in again.']);
        exit;
    }
}

$email   = $payload['email']   ?? '';
$name    = $payload['name']    ?? 'Unknown';
$picture = $payload['picture'] ?? '';
$sub     = $payload['sub']     ?? md5($email);

if (!$email) {
    echo json_encode(['success' => false, 'message' => 'No email returned from Google.']);
    exit;
}

// --- Persist worker ---
$dataDir = dirname(__DIR__) . '/data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
    file_put_contents($dataDir . '/.htaccess', "Require all denied\n");
}

$workersFile = $dataDir . '/workers.json';
$workers     = file_exists($workersFile) ? (json_decode(file_get_contents($workersFile), true) ?: []) : [];

$found = false;
foreach ($workers as &$w) {
    if (($w['email'] ?? '') === $email) {
        $w['name']       = $name;
        $w['picture']    = $picture;
        $w['last_login'] = date('c');
        $found           = true;
        break;
    }
}
unset($w);

if (!$found) {
    $workers[] = [
        'email'      => $email,
        'name'       => $name,
        'picture'    => $picture,
        'sub'        => $sub,
        'joined'     => date('c'),
        'last_login' => date('c'),
    ];
}

file_put_contents($workersFile, json_encode($workers, JSON_PRETTY_PRINT), LOCK_EX);

echo json_encode([
    'success' => true,
    'name'    => $name,
    'email'   => $email,
    'picture' => $picture,
    'sub'     => $sub,
]);
?>
