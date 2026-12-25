<?php
$conn = new mysqli("localhost", "usuario", "senha", "sistema_ripes");

if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
}

$sql = "SELECT i.nome, i.sigla, p.nome as pais, i.matriculados, i.concluintes 
        FROM instituicoes i 
        JOIN paises p ON i.pais_id = p.id";

$result = $conn->query($sql);
$dados = [];

while($row = $result->fetch_assoc()) {
    $dados[] = $row;
}

echo json_encode($dados); // Retorna os dados para o Dashboard
?>