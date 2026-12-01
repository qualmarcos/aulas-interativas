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
