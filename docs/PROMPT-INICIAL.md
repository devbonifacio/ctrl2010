# Prompt inicial para colar no Claude Code

## Antes de colar
1. Crie uma pasta vazia `ctrl2010` e abra ela no VS Code.
2. Coloque os arquivos assim:
   ```
   Ctrl + 2010/
   ├─ CLAUDE.md
   └─ docs/
      ├─ GDD.md
      └─ ctrl2010-logo.svg
   ```
3. Abra o Claude Code no terminal do VS Code e cole o prompt abaixo.

---

## Prompt (copie tudo daqui pra baixo)

Fala salomao! Vamos construir o **Ctrl+2010**, um jogo web que ensina programação simulando o computador de um dev em 2010 (desktop estilo Windows 7 Aero, IDE nostálgica, internet fake e o mascote Bugue).

Leia primeiro o `CLAUDE.md` e o `docs/GDD.md` inteiros. Eles têm todas as regras e o design do jogo.

Depois, faça **só a Fase 1**:

1. Crie o projeto Next.js com TypeScript (App Router, ESLint, **sem Tailwind**) aqui nesta pasta, sem apagar `CLAUDE.md` e `docs/`.
2. Instale o `zustand`.
3. Copie `docs/ctrl2010-logo.svg` para `public/logo/`.
4. Crie as variáveis CSS do tema claro nostálgico (cores da seção 16 do GDD) em `app/globals.css`.
5. Faça a **tela de boot**: fundo preto, logo do Ctrl+2010, barra de carregamento animada estilo 2010 e o texto "Clique para ligar o computador" (o clique libera o áudio do navegador; por enquanto, sem som).
6. Depois do boot, mostre o **desktop do JanelaOS 7**: papel de parede azul com gradiente, os 6 ícones do desktop (seção 6 do GDD, ainda sem abrir nada), a **barra de tarefas** translúcida com o orb do menu Iniciar e o **relógio** funcionando.

Antes de escrever código, me mostre em poucas linhas o plano e a estrutura de pastas da Fase 1. Depois, construa explicando as partes importantes como mentor. No final, me diga como rodar (`npm run dev`) e o que eu devo conferir na tela.
