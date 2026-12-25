-- ============================================================
--  RIPES DB — Script de instalação (versão RESET COMPLETO)
--  Se o banco já existir, apaga tudo e recria do zero.
--  Execute no phpMyAdmin: Importar > ripes_db.sql
-- ============================================================

-- Apaga e recria o banco para garantir estado limpo
DROP DATABASE IF EXISTS ripes_db;
CREATE DATABASE ripes_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ripes_db;

-- ------------------------------------------------------------
-- Tabela: paises
-- ------------------------------------------------------------
CREATE TABLE paises (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(100) NOT NULL,
  sigla_iso CHAR(3)      NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO paises (nome, sigla_iso) VALUES
  ('Angola',             'AGO'),
  ('Brasil',             'BRA'),
  ('Cabo Verde',         'CPV'),
  ('Guiné-Bissau',       'GNB'),
  ('Moçambique',         'MOZ'),
  ('Portugal',           'PRT'),
  ('São Tomé e Príncipe','STP'),
  ('Timor-Leste',        'TLS');

-- ------------------------------------------------------------
-- Tabela: instituicoes
-- ------------------------------------------------------------
CREATE TABLE instituicoes (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sigla        VARCHAR(20)  NOT NULL,
  Nome_Oficial VARCHAR(200) NOT NULL,
  pais_id      INT UNSIGNED NOT NULL,
  website      VARCHAR(255) DEFAULT NULL,
  matriculados INT          DEFAULT 0,
  concluintes  INT          DEFAULT 0,
  FOREIGN KEY (pais_id) REFERENCES paises(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO instituicoes (sigla, Nome_Oficial, pais_id, website, matriculados, concluintes) VALUES
  ('UAN',       'Universidade Agostinho Neto',                                          1, 'https://www.uan.ao',          15000, 1200),
  ('UNILAB',    'Universidade da Integração Internacional da Lusofonia Afro-Brasileira',2, 'https://unilab.edu.br',        5000,  600),
  ('Uni-CV',    'Universidade de Cabo Verde',                                           3, 'https://www.unicv.edu.cv',     4500,  500),
  ('UNIbissau', 'Universidade de Bissau',                                               4,  NULL,                          1200,  100),
  ('UEM',       'Universidade Eduardo Mondlane',                                        5, 'https://www.uem.mz',          20000, 2000),
  ('UP-MOZ',    'Universidade Pedagógica de Moçambique',                                5, 'https://www.up.ac.mz',         8000,  800),
  ('UNL',       'Universidade Nova de Lisboa',                                          6, 'https://www.unl.pt',          18000, 2500),
  ('USTP',      'Universidade de São Tomé e Príncipe',                                  7,  NULL,                           800,   60),
  ('UNTL',      'Universidade Nacional Timor Lorosa\'e',                                8, 'https://www.untl.edu.tl',      3000,  280),
  ('UniLúrio',  'Universidade Lúrio',                                                   5, 'https://www.unilurio.ac.mz',   5500,  450);

-- ------------------------------------------------------------
-- Tabela: conteudos  (páginas do portal)
-- ------------------------------------------------------------
CREATE TABLE conteudos (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  chave        VARCHAR(50)  NOT NULL UNIQUE,
  titulo       VARCHAR(200) NOT NULL,
  html_content LONGTEXT     NOT NULL,
  atualizado   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO conteudos (chave, titulo, html_content) VALUES

('PROJETO',
 'Projeto RIPES',
 '<p class="mb-4">A <strong>Rede de Instituições Públicas de Educação Superior (RIPES)</strong> é uma iniciativa multilateral que reúne universidades públicas dos países membros da Comunidade dos Países de Língua Portuguesa (CPLP).</p><p class="mb-4">Criada para promover a cooperação acadêmica e científica entre as nações lusófonas, a RIPES tem como missão fortalecer o ensino superior público, estimular a mobilidade estudantil e docente, e fomentar projetos de pesquisa e extensão conjuntos.</p><p class="mb-4">A rede é coordenada pela <strong>UNILAB — Universidade da Integração Internacional da Lusofonia Afro-Brasileira</strong>, sediada no Brasil, e conta com o apoio da Agência Brasileira de Cooperação (ABC) e da CPLP.</p><h2 class="text-xl font-bold text-[#6D1F26] mt-6 mb-3">Objetivos Estratégicos</h2><ul class="list-disc pl-6 space-y-2 text-gray-700"><li>Promover a integração e a cooperação entre instituições de ensino superior da CPLP;</li><li>Estimular a mobilidade de estudantes, docentes e pesquisadores;</li><li>Desenvolver programas conjuntos de graduação e pós-graduação;</li><li>Fortalecer a capacidade institucional das universidades parceiras.</li></ul>'),

('ESTRATEGIAS',
 'Estratégias e Ações',
 '<p class="mb-4">As estratégias da RIPES são estruturadas em quatro eixos fundamentais que orientam toda a atuação da rede junto às instituições parceiras.</p><div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"><div class="p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]"><h3 class="font-bold text-[#6D1F26] mb-2">Eixo 1 — Mobilidade Acadêmica</h3><p class="text-sm text-gray-600">Programas de intercâmbio de estudantes e docentes entre as instituições membros, com reconhecimento mútuo de créditos e diplomas.</p></div><div class="p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]"><h3 class="font-bold text-[#6D1F26] mb-2">Eixo 2 — Pesquisa Conjunta</h3><p class="text-sm text-gray-600">Financiamento e execução de projetos de pesquisa multilaterais em áreas prioritárias para o desenvolvimento dos países lusófonos.</p></div><div class="p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]"><h3 class="font-bold text-[#6D1F26] mb-2">Eixo 3 — Capacitação Docente</h3><p class="text-sm text-gray-600">Formação continuada de professores e gestores universitários, com foco em metodologias ativas e internacionalização do currículo.</p></div><div class="p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]"><h3 class="font-bold text-[#6D1F26] mb-2">Eixo 4 — Extensão e Impacto Social</h3><p class="text-sm text-gray-600">Projetos de extensão universitária voltados para as comunidades locais, articulando o conhecimento acadêmico com as demandas sociais de cada país.</p></div></div>'),

('CONTATO',
 'Contatos',
 '<p class="mb-6 text-gray-600">Entre em contato com a secretaria da RIPES ou com a equipe da UNILAB responsável pela rede.</p><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h2 class="text-lg font-bold text-[#6D1F26] mb-4 border-b pb-2">Secretaria RIPES / UNILAB</h2><div class="space-y-3 text-sm text-gray-700"><p><i class="fas fa-map-marker-alt text-[#6D1F26] w-5"></i> Rodovia CE 060 - Km51, n 122 - Acarape - CE - Brasil</p><p><i class="fas fa-phone text-[#6D1F26] w-5"></i> +55 (85) 3332-1052</p><p><i class="fas fa-envelope text-[#6D1F26] w-5"></i> ripes@unilab.edu.br</p></div></div><div><h2 class="text-lg font-bold text-[#6D1F26] mb-4 border-b pb-2">CPLP - Secretaria-Executiva</h2><div class="space-y-3 text-sm text-gray-700"><p><i class="fas fa-map-marker-alt text-[#6D1F26] w-5"></i> Rua de São Caetano, 32 - Lisboa, Portugal</p><p><i class="fas fa-phone text-[#6D1F26] w-5"></i> +351 213 924 000</p><p><i class="fas fa-envelope text-[#6D1F26] w-5"></i> comunicacao@cplp.org</p></div></div></div>');

-- ------------------------------------------------------------
-- Tabela: noticias
-- ------------------------------------------------------------
CREATE TABLE noticias (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  titulo         VARCHAR(255) NOT NULL,
  html_content   LONGTEXT     NOT NULL,
  data_postagem  DATE         NOT NULL,
  publicada      TINYINT(1)   DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO noticias (titulo, html_content, data_postagem) VALUES
  ('RIPES realiza encontro anual de reitores em Lisboa',
   '<p>Os reitores das dez universidades membros da RIPES reuniram-se em Lisboa para definir o plano de ação 2026-2028, com foco em mobilidade estudantil e pesquisa conjunta.</p>',
   '2026-05-10'),
  ('Novo edital de mobilidade estudantil abre em julho',
   '<p>A secretaria da RIPES anunciou a abertura do edital de bolsas de mobilidade para o segundo semestre de 2026. As inscrições ocorrem de 1 a 31 de julho pelo portal.</p>',
   '2026-06-01'),
  ('UNILAB sedia seminário internacional sobre lusofonia e inovação',
   '<p>O evento, previsto para setembro de 2026, reunirá pesquisadores dos oito países da CPLP para discutir inovação, sustentabilidade e desenvolvimento académico na lusofonia.</p>',
   '2026-06-05');

-- Confirmação final
SELECT 'ripes_db instalado com sucesso!' AS status;
