# 🚀 Guia de Instalação — Portal RIPES

## Pré-requisitos
- XAMPP rodando (Apache + MySQL/MariaDB)
- Node.js instalado

---

## PASSO 1 — Criar o banco de dados no phpMyAdmin

1. Abra: http://localhost/phpmyadmin
2. Clique em **"Importar"** no menu superior
3. Clique em **"Escolher arquivo"** → selecione o arquivo **`ripes_db.sql`**
4. Clique em **"Executar"**

Deve aparecer: ✅ *ripes_db instalado com sucesso!*

---

## PASSO 2 — Organizar os arquivos do projeto

Coloque todos estes arquivos na mesma pasta (ex: `E:/Estagio supervisionado/Site-Ripes/`):

```
Site-Ripes/
├── .env
├── package.json
├── server.js
├── db.js
├── index.html
├── scripts.js
├── style.css
├── Marca-RIPES-1024x341.jpg
├── Logo_Unilab.png
├── logo_ABC_OFICIAL1-300x165.jpg
├── CPLP-300x145.jpg
└── node_modules/   ← criado pelo npm
```

---

## PASSO 3 — Instalar as dependências Node.js

Abra o **CMD** ou **PowerShell** dentro da pasta do projeto e execute:

```bash
npm install
```

---

## PASSO 4 — Iniciar o servidor

No mesmo terminal:

```bash
node server.js
```

Deve aparecer:
```
🚀 Servidor RIPES rodando em http://localhost:3000
✅ Conectado ao banco de dados: ripes_db
```

---

## PASSO 5 — Abrir o portal

Abra o navegador em:

**http://localhost:3000**

ou abra diretamente o arquivo `index.html` no navegador
(o CORS já está habilitado, então funciona nos dois modos).

---

## Problemas comuns

| Erro | Causa | Solução |
|------|-------|---------|
| `ECONNREFUSED` | XAMPP desligado | Ligue o XAMPP → Start MySQL |
| `ER_BAD_DB_ERROR` | Banco não criado | Execute o passo 1 novamente |
| `Cannot GET /api/...` | Servidor não iniciado | Execute `node server.js` |
| Dropdown mostra "Erro" | Servidor não iniciado | Execute `node server.js` |
| `Logo_Unilab.png` não carrega | Nome do arquivo errado | Renomeie para `Logo_Unilab.png` (sem espaço) |

---

## Estrutura do banco de dados

```
ripes_db
├── paises         — países membros da CPLP
├── instituicoes   — universidades parceiras
├── conteudos      — páginas do portal (Institucional, Estratégias, Contatos)
└── noticias       — notícias publicadas
```
