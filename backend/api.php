<?php
header("Content-Type: application/json; charset=UTF-8");

$input = file_get_contents("php://input");
$endereco = __DIR__ . "/../data/ceps.json";

$opcao = $_GET['opcao'] ?? null;

$conteudoArquivo = file_get_contents($endereco);
$jsonArquivo = json_decode($conteudoArquivo, true);
$jsonFormulario = json_decode($input, true);

switch ($opcao) {
    case null:
        $existe = array_filter($jsonArquivo, function($item) use ($jsonFormulario) {
            return isset($item['cep'], $jsonFormulario['cep']) && $item['cep'] === $jsonFormulario['cep'];
        });

        if (!empty($existe)) {
            echo json_encode([
                "status" => "erro",
                "mensagem" => "CEP já cadastrado"
            ]);
            return;
        }

        $jsonArquivo[] = $jsonFormulario;
        $novoConteudo = json_encode($jsonArquivo, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
        file_put_contents($endereco, $novoConteudo);

        echo json_encode([
            "status" => "ok",
            "mensagem" => "CEP adicionado com sucesso"
        ]);
        return; 

    case "listar":
        echo json_encode([
            "status" => "ok",
            "dado" => $jsonArquivo
        ]);
        return;

    default:
        echo json_encode([
            "status" => "erro",
            "mensagem" => "Opção inválida"
        ]);
        return;
}