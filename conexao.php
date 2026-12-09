<?php
declare(strict_types=1);

$host = 'sql304.infinityfree.com';
$database = 'if0_43649172_empreenda';
$username = 'if0_43649172';
$password = 'nObjD7OLvrorD';

$dsn = "mysql:host={$host};dbname={$database};charset=utf8mb4";

$pdo = new PDO($dsn, $username, $password, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
