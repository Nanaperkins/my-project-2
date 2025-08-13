<?php
// Simple example endpoint for local testing only.
// Replace with real validation and email/DB logic on the server.
header('Content-Type: application/json');

$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$message = $_POST['message'] ?? '';

if (!$name || !$email || strlen(trim($message)) < 10) {
  echo json_encode([ "ok" => false, "error" => "Invalid input" ]);
  exit;
}

// Pretend we did something useful here.
echo json_encode([ "ok" => true ]);
