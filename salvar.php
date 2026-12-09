<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function responder(int $status, array $dados): void
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function campoPost(string $nome): string
{
    $valor = $_POST[$nome] ?? '';
    return is_string($valor) ? trim($valor) : '';
}

function dentroDoLimite(string $valor, int $limite): bool
{
    $tamanho = preg_match_all('/./us', $valor);
    return $tamanho !== false && $tamanho <= $limite;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(405, ['erro' => 'Método não permitido.']);
}

$tipo = campoPost('tipo');
$nome = campoPost('nome');

if ($nome === '' || !dentroDoLimite($nome, 120)) {
    responder(422, ['erro' => 'Informe um nome válido.']);
}

try {
    require __DIR__ . '/conexao.php';

    if ($tipo === 'inscricao') {
        $email = campoPost('email');
        $whatsapp = campoPost('whatsapp');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !dentroDoLimite($email, 254)) {
            responder(422, ['erro' => 'Informe um e-mail válido.']);
        }
        if ($whatsapp === '' || !dentroDoLimite($whatsapp, 30)) {
            responder(422, ['erro' => 'Informe um WhatsApp válido.']);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO inscricoes (nome, email, whatsapp) VALUES (:nome, :email, :whatsapp)'
        );
        $stmt->execute([
            'nome' => $nome,
            'email' => $email,
            'whatsapp' => $whatsapp,
        ]);

        responder(201, ['mensagem' => 'Inscrição feita! Te chamamos no WhatsApp!']);
    }

    if ($tipo === 'contato') {
        $mensagem = campoPost('mensagem');

        if ($mensagem === '' || !dentroDoLimite($mensagem, 2000)) {
            responder(422, ['erro' => 'Informe uma mensagem válida.']);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO contatos (nome, mensagem) VALUES (:nome, :mensagem)'
        );
        $stmt->execute([
            'nome' => $nome,
            'mensagem' => $mensagem,
        ]);

        responder(201, ['mensagem' => 'Mensagem enviada! Responderemos em breve.']);
    }

    responder(422, ['erro' => 'Tipo de formulário inválido.']);
} catch (PDOException $erro) {
    error_log($erro->getMessage());
    responder(500, ['erro' => 'Erro ao salvar os dados. Verifique a conexão com o banco de dados.']);
}
