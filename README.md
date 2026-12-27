# Rocketseat Explorer

Este repositório reúne os projetos, desafios e exercícios desenvolvidos ao longo da trilha **Explorer** da Rocketseat, centralizados em um único backup.

> **Nota:** A pasta `27 FOOD EXPLORER` não está incluída neste repositório (ignorada via `.gitignore`).

## Projetos incluídos

### HTML & CSS
- **1 AMBIENTES UNICOS** — Página estática de apresentação de ambientes.
- **2 FLUTUAR** — Landing page estilizada em HTML e CSS.
- **3 TREINE.ME** — Landing page para treinos e academia.
- **4 ROCK.SECT** — Landing page com foco em segurança de dados.
- **6 FORMULARIO** — Formulário estilizado com HTML e CSS.
- **7 MOBILE-FIRST** — Layout responsivo seguindo a abordagem Mobile First.
- **9 CHEESCAKE DE FRUTAS** — Página de receita responsiva.
- **9 GRID** — Galeria/layout utilizando CSS Grid.
- **10 FOTOBLOG** — Galeria de fotos em layout responsivo.
- **11 BLOG DE GATOS** — Blog responsivo utilizando Grid e Flexbox.
- **14 EXPLORE SEM LIMITES** — Página completa com múltiplas seções e formulário.

### JavaScript & Interatividade
- **12 DESAFIO 1 JS** — Exercícios de lógica e fundamentos em JavaScript.
- **13 DESAFIO 2 JS** — Exercícios práticos de funções e estruturas em JavaScript.
- **15 INICIANDO COM JAVASCRIPT** — Introdução à linguagem JavaScript.
- **16 JOGO DA ADIVINHAÇAO** — Jogo interativo de adivinhação de números.
- **17 BISCOITO DA SORTE** — Aplicação interativa com frases aleatórias.
- **18 CALCULADORA DE IMC** — Calculadora de Índice de Massa Corporal com modal de resultado.
- **19 FOCUS TIMER** — Temporizador estilo Pomodoro com sons e alternância de tema.
- **20 FOCUS TIMER 2.0** — Evolução do Pomodoro com sons ambiente e controles de áudio.

### SPA & APIs
- **21 SPA** — Single Page Application com roteamento em JavaScript puro.
- **22 SPA UNIVERSE** — SPA temática com navegação dinâmica entre páginas.
- **23 GitHub Users** — Consumo da API do GitHub para listagem de usuários favoritos.
- **24 Git-Fav** — Aplicação de favoritos do GitHub com persistência em `localStorage`.

### Full Stack (Node.js + React)
- **25 ROCKET NOTES** — Aplicação de notas com tags e links:
  - `25 ROCKET NOTES - BACK END` (API Node.js / Express / Knex / SQLite)
  - `27 ROCKET NOTES - FRONT END` (Interface em React / Vite)
- **26 ROCKET MOVIES** — Aplicação para catálogo e avaliação de filmes:
  - `26 ROCKET MOVIES - BACK END` (API Node.js / Express / Knex / SQLite)
  - `28 ROCKET MOVIES FRONT` (Interface em React / Vite)

## Como executar

- **Projetos estáticos (HTML/CSS/JS):** abra o `index.html` diretamente no navegador (ou use a extensão *Live Server*).
- **Projetos com Node.js / React:** entre na subpasta desejada, instale as dependências com `npm install` e execute o script configurado no `package.json` (por exemplo, `npm run dev`).
- **Variáveis de ambiente e banco:** arquivos `.env` e bancos locais `*.db` são ignorados pelo `.gitignore`. Quando houver `.env.example` (como em `26 ROCKET MOVIES - BACK END`), crie uma cópia chamada `.env` com os valores locais antes de rodar.

## Observações

- Pastas pesadas/geradas (`node_modules/`, builds e caches), arquivos sensíveis (`.env`, chaves), bancos locais (`*.db`) e uploads temporários (`tmp/`) não são versionados.
