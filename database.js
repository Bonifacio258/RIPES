const mysql = require('mysql2');

// Configuração baseada nos detalhes que você enviou
const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '', // Senha vazia conforme padrão MariaDB/XAMPP
  database: 'ripes_db', // Nome do banco que você criar
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Testar a conexão
pool.getConnection((err, connection) => {
  if (err) {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') console.error('Conexão com o banco perdida.');
    if (err.code === 'ER_CON_COUNT_ERROR') console.error('Muitas conexões abertas.');
    if (err.code === 'ECONNREFUSED') console.error('Conexão recusada. O XAMPP está ligado?');
    if (err.code === 'ER_BAD_DB_ERROR') console.error('Banco de dados "ripes_db" não encontrado. Crie-o no phpMyAdmin.');
  }
  if (connection) {
    connection.release();
    console.log('✅ Conexão com MariaDB (XAMPP) estabelecida com sucesso!');
  }
  return;
});

module.exports = pool.promise();