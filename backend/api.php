<?php
header("Content-Type: application/json; charset=UTF-8");

$input = file_get_contents("php://input");

$dado = json_decode($input, true);
$dado = $_POST['dado'];

echo json_encode([
    "status" => "ok",
    "recebido" => $dado
]);