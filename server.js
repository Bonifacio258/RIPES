// server.js — Servidor Express do Portal RIPES
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const db      = require('./db');

require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Serve os arquivos estáticos do front-end (index.html, style.css, scripts.js, imagens)
app.use(express.static(path.join(__dirname)));

// ── Rotas da API ─────────────────────────────────────────────

// GET /api/instituicoes — lista todas as instituições para o dropdown
app.get('/api/instituicoes', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        i.id,
        i.sigla,
        i.Nome_Oficial AS nome_oficial,
        i.website,
        p.nome AS pais
      FROM instituicoes i
      JOIN paises p ON p.id = i.pais_id
      ORDER BY i.sigla
    `);
    res.json(rows);
  } catch (err) {
    console.error('/api/instituicoes:', err.message);
    res.status(500).json({ erro: err.message });
  }
});

// GET /api/conteudo/:chave — retorna página por chave (PROJETO, ESTRATEGIAS, CONTATO…)
app.get('/api/conteudo/:chave', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM conteudos WHERE chave = ?',
      [req.params.chave.toUpperCase()]
    );
    if (!rows.length) {
      return res.status(404).json({ erro: 'Conteúdo não encontrado para a chave: ' + req.params.chave });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('/api/conteudo:', err.message);
    res.status(500).json({ erro: err.message });
  }
});

// GET /api/noticias — lista notícias publicadas
app.get('/api/noticias', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM noticias WHERE publicada = 1 ORDER BY data_postagem DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('/api/noticias:', err.message);
    res.status(500).json({ erro: err.message });
  }
});

// GET /api/pesquisa?q=termo — busca em conteúdos e notícias
app.get('/api/pesquisa', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  const termo = `%${q}%`;
  try {
    const [conteudos] = await db.query(`
      SELECT id, titulo AS nome, 'Conteúdo' AS tipo
      FROM conteudos
      WHERE titulo LIKE ? OR html_content LIKE ?
    `, [termo, termo]);

    const [noticias] = await db.query(`
      SELECT id, titulo AS nome, 'Notícia' AS tipo
      FROM noticias
      WHERE titulo LIKE ? OR html_content LIKE ?
    `, [termo, termo]);

    const [inst] = await db.query(`
      SELECT id, Nome_Oficial AS nome, 'Instituição' AS tipo
      FROM instituicoes
      WHERE Nome_Oficial LIKE ? OR sigla LIKE ?
    `, [termo, termo]);

    res.json([...conteudos, ...noticias, ...inst]);
  } catch (err) {
    console.error('/api/pesquisa:', err.message);
    res.status(500).json({ erro: err.message });
  }
});

// ── Inicia o servidor ────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor RIPES rodando em http://localhost:${PORT}`);
  console.log(`   Banco de dados: ${process.env.DB_NAME || 'ripes_db'} @ ${process.env.DB_HOST || 'localhost'}\n`);
});
