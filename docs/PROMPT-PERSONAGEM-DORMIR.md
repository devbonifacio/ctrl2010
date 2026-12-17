# Prompt: Personagem + Ir Dormir (Ctrl+2010)

## Antes de colar
Coloque a demo no projeto como referência (ela **não** vai ser usada direto, serve de modelo):
```
docs/
└─ referencias/
   └─ demo-personagem-dormir.html
```

---

## Prompt (copie daqui pra baixo e cole no Claude Code)

Fala! Tenho uma demo pronta em `docs/referencias/demo-personagem-dormir.html` com duas funcionalidades novas pro Ctrl+2010. Abra ela no navegador e leia o código todo. Depois, **adapte** as duas pro nosso projeto seguindo as regras do `CLAUDE.md` (Next.js + TypeScript, CSS Modules, Zustand, componentes pequenos, conteúdo em `content/`). Não copie o HTML inteiro. Quebre em componentes.

Antes de começar, olhe o que já existe no projeto (desktop, janelas, store, sons) e **me mostre um plano curto**: quais arquivos vai criar, quais vai mudar e em que ordem. Espere eu aprovar.

### Parte 1: Personagem.exe (customização do bonequinho)
1. **Dados** em `content/personagem.ts`: as listas de gênero, cabelos (curto, topete, black power, longo, coque), 4 cores de cabelo, roupas (lenhador, homem da fazenda, de terno, pijama, arrumado, desajeitado) e 5 tons de pele. Use os mesmos nomes e cores da demo.
2. **Store** (Zustand, persistido): `personagem: { genero: "m" | "f", cabelo, corCabelo, roupa, pele, nome }`. Padrão: menino, cabelo curto, roupa arrumado, pele morena, nome "Boni".
3. **`components/personagem/Boneco.tsx`**: desenha o boneco em SVG por camadas (cabelo de trás → pernas e sapatos → mangas e mãos → tronco e detalhes da roupa → pescoço e cabeça → rosto → cabelo da frente → chapéu). Recebe as opções e um `viewBox` opcional (pra fazer as miniaturas). Separe o desenho das roupas em `components/personagem/roupas.tsx` pra não virar um arquivo gigante.
4. **`components/apps/Personagem/`**: o app que abre numa janela do nosso sistema de janelas, com o preview do boneco à esquerda e as abas (Gênero, Cabelo, Roupa, Pele) com uma grade de blocos à direita. Cada bloco mostra uma miniatura do boneco com aquela opção. Também tem o campo de nome e a fala do Bugue embaixo.
5. **O jogo sabe o gênero:** crie um helper `lib/genero.ts` com uma função tipo `g(genero, "programador", "programadora")` e use em todos os textos que mudam (saudações, falas do Bugue, conquistas). Quando o gênero muda, o cabelo padrão muda junto (menino → curto, menina → longo).
6. Coloque o ícone **Personagem** no desktop e no menu Iniciar.
7. O boneco aparece pequenininho também no **menu Iniciar**, ao lado do nome do jogador, igual a foto de usuário do Windows 7.

### Parte 2: Ir Dormir (sair do jogo)
1. Botão **"Ir Dormir"** (com ícone de lua) na barra de tarefas e no menu Iniciar.
2. Clicar abre uma caixa de diálogo no estilo do sistema: *"Deseja mesmo ir dormir? Seu progresso já foi salvo."* com os botões [Ir Dormir] [Cancelar].
3. Ao confirmar, troca para a **cena do quarto** (`components/quarto/Quarto.tsx`), seguindo a demo:
   - a câmera **afasta do monitor** com uma transição de ~2s: o jogo inteiro encolhe pra dentro da tela de um monitor CRT bege, em cima de uma mesa de madeira;
   - na mesa: caneca de café com vapor animado, livros, teclado, mouse, abajur aceso, janela com lua e o Bugue em cima do monitor;
   - aparece *"Puxe o fio do abajur ↓"*. O fio funciona com clique, arrastando pra baixo e com Enter/Espaço (acessibilidade);
   - ao puxar: *clique*, a luz apaga, o monitor desliga com o efeito de CRT (vira uma linha e depois um ponto), o quarto escurece com luz de lua, o Bugue fecha os olhos e solta "Zzz", e aparece *"Boa noite, {nome}!"*;
   - o botão **"Acordar e ligar o PC"** faz tudo ao contrário e volta pro jogo.
4. Dica técnica: na demo, a "câmera" é um `transform: translate() scale()` num container de tamanho fixo (1600×900), com o jogo posicionado exatamente no retângulo da tela do monitor. Mantenha essa ideia e explique pra mim como a conta do zoom funciona.
5. Antes de entrar no quarto, salve o progresso. Ao "ir dormir", pare a música e o ambiente com fade-out.

### Sons
Adicione no `lib/sons.ts` (Web Audio, originais, igual à demo): `tic` (clique de botão), `plim` (diálogo), `fio` (clique do abajur), `crtDesligar` e `crtLigar`.

### Regras
- Respeite `prefers-reduced-motion`: sem animação de câmera e sem CRT, só a troca direta.
- Rode `npm run lint` e `npm run build` no final.
- Commits pequenos em português, **só no meu nome** (sem Co-Authored-By).
- Atualize o `docs/GDD.md` com uma seção nova: **"Personagem"** e **"Ir Dormir"**.

Explique como mentor as partes importantes: SVG em camadas, como o gênero muda os textos e a câmera com `transform`. No final, me diga como testar.
