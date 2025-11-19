<?php
header("Content-Type: application/json; charset=UTF-8");

$input = file_get_contents("php://input");
$endereco = __DIR__ . "/../data/ceps.json";

if (!file_exists($endereco)) {
    $arquivo = fopen($endereco, "w");
    if ($arquivo) {
        fwrite($arquivo, "[]");
        fclose($arquivo);
    }
}

$conteudoArquivo = file_get_contents($endereco);

$jsonArquivo = json_decode($conteudoArquivo, true);

$jsonFormulario = json_decode($input, true);

$jsonArquivo[] = $jsonFormulario;

$novoConteudo = json_encode($jsonArquivo, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

file_put_contents($endereco, $novoConteudo);

echo json_encode([
    "status" => "ok",
    "recebido" => json_decode($input)
]);
