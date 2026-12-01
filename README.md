# 🎓 Aulas interativas · Intercultura

Página inicial com todas as aulas: **https://qualmarcos.github.io/aulas-interativas/**

| Aula | Pasta | Link direto |
|---|---|---|
| NAB3 · Unidade 3 | `nab3-unidade3/` | https://qualmarcos.github.io/aulas-interativas/nab3-unidade3/ |
| NAB3 · Unidade 2 | `nab3-unidade2/` | https://qualmarcos.github.io/aulas-interativas/nab3-unidade2/ |
| VIA Brasil 1 · Unidade 2 | `via-brasil1-unidade2/` | https://qualmarcos.github.io/aulas-interativas/via-brasil1-unidade2/ |
| NAB2 · Unidade 3 | `nab2-unidade3/` | https://qualmarcos.github.io/aulas-interativas/nab2-unidade3/ |

Cada pasta é uma aula completa (mesmo motor: equipes, roleta, notas, forca). Para criar uma aula nova, copie uma pasta, troque `content.js` e `credits.js` (e o prefixo do localStorage) e acrescente a aula à lista `AULAS` em `index.html`, indicando o nível (`level`) e a unidade (`unit`).

## 📖 Sumário dos módulos
`sumario/` mostra o tema de cada aula, parte por parte (capa, estrutura e atividades), o mapa de temas que se repetem, os estados visitados e a revisão de qualidade.
Os dados vêm de `node ferramentas/gerar_sumario.js` (escreve `sumario/dados.js`). Rode de novo sempre que gerar ou mudar uma aula.

## ✅ Correções de qualidade
`ferramentas/correcoes.json` guarda títulos, capas e atividades revisados das aulas geradas.
`gerar_aulas.py` aplica as correções sozinho; para aplicar nos arquivos já gerados: `python3 ferramentas/aplicar_correcoes.py`.

## 🎡 Gira-Letras (`jogos-letras/`)
Jogo de roda de pontos e painel de letras, em equipes e em rodadas. As regras estão no topo de `jogos-letras/letras.js` e no slide "Como jogar".
O dicionário (`jogos-letras/dicionario.js`) tem uma linha por palavra: `PALAVRA|definição|nível` (1 básico, 2 intermediário, 3 avançado).
A dificuldade (fácil, médio, difícil) é calculada pela palavra: nível + tamanho + letras raras.
O motor das aulas aceita tipos extras de um jogo por `window.TIPOS_EXTRA`; `gerar_jogos.py` inclui os scripts próprios do jogo (`extra`).

## 📘 Livros-base nas aulas
Cada aula mostra onde está o conteúdo no livro (Novo Avenida Brasil 1–3, Português Via Brasil):
capa principal com a lição e as páginas, capa de cada parte com a página, etiqueta 📘 nos slides de atividade e o slide final “📘 No livro: onde estudar”.
- Páginas por tema: `ferramentas/livros_paginas.py` (conferidas nos livros) → `python3 ferramentas/livros_refs.py` → `livros-refs.js` (lido pelo motor de todas as aulas).
- Conteúdo novo baseado no livro: seções em `"novas"` dentro de `ferramentas/correcoes.json` (entram antes da capa indicada; as capas são renumeradas).
- Ordem ao mudar algo: `aplicar_correcoes.py` → `livros_gerar.py` (se mudar livros_mapa.py) → `node gerar_sumario.js` → `livros_refs.py`.
- O texto dos livros (OCR) fica só em `~/Documents/livros-base/` (direitos autorais: não publicar).
