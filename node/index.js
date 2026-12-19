const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'nodeuser',
  password: process.env.DB_PASSWORD || 'nodepass',
  database: process.env.DB_NAME || 'nodedb',
  waitForConnections: true,
  connectionLimit: 10
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

app.get('/', async (_req, res) => {
  try {
    const name = 'Visitante ' + new Date().toISOString();
    await pool.execute('INSERT INTO people (name) VALUES (?)', [name]);
    const [people] = await pool.query('SELECT name FROM people ORDER BY id ASC');
    const items = people.map(person => `<li>${escapeHtml(person.name)}</li>`).join('');
    res.type('html').send(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Full Cycle Rocks!</title></head><body><h1>Full Cycle Rocks!</h1><ul>${items}</ul></body></html>`);
  } catch (error) {
    console.error('Erro ao acessar o banco:', error);
    res.status(500).type('text').send('Erro interno ao acessar o banco de dados.');
  }
});

async function start() {
  for (let attempt = 1; attempt <= 30; attempt++) {
    try {
      await pool.query(`CREATE TABLE IF NOT EXISTS people (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      )`);
      app.listen(Number(process.env.PORT) || 3000, '0.0.0.0', () => {
        console.log('Node.js pronto na porta 3000');
      });
      return;
    } catch (error) {
      console.error(`Tentativa ${attempt}/30 de inicialização:`, error.message);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  process.exit(1);
}

start();
