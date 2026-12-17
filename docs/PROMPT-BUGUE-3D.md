# Prompt: Bugue 3D (assistente estilo 2001)

## Antes de colar
Descompacte o `bugue-sprites.zip` dentro de `public/bugue/` no projeto:
```
public/bugue/
├─ bugue.json            # tamanho do frame, fps e nº de frames de cada animação
├─ bugue-parado.png      # cada PNG é uma "folha" com os frames lado a lado (128×128 cada)
├─ bugue-falar.png
├─ bugue-acenar.png
├─ bugue-dica.png
├─ bugue-apontar.png
├─ bugue-pensar.png
├─ bugue-comemorar.png
├─ bugue-tonto.png
├─ bugue-dormir.png
└─ bugue-3d-grande.png   # versão grande (512px) pra usar em telas e no README
```

---

## Prompt (copie daqui pra baixo e cole no Claude Code)

Agora o Bugue vai virar um assistente virtual no estilo dos ajudantes animados em 3D do começo dos anos 2000: um bonequinho pré-renderizado, brilhante, que fica num canto da tela, anima e fala num balão amarelo.

Os sprites já estão prontos em `public/bugue/`. Cada PNG é uma folha com os frames lado a lado (128×128 cada), e o `bugue.json` diz quantos frames cada animação tem, o fps (12) e se ela fica em loop. **Não redesenhe o Bugue**, use esses sprites.

Analise como o Bugue está implementado hoje no projeto e **adapte** pra essa versão nova. Antes de mexer, me mostre o plano.

**1. `components/bugue/BugueSprite.tsx`**
- Toca uma animação da folha trocando o `background-position` frame a frame, com `requestAnimationFrame` ou `setInterval`, a 12 fps.
- Tamanho na tela: **96px**, com `image-rendering: pixelated` pra manter o serrilhado de GIF antigo.
- Animações com `loop: false` (acenar, dica, comemorar) tocam uma vez e voltam pro `parado`.
- Pré-carrega todas as folhas quando o jogo inicia, pra não piscar na troca.

**2. Quando cada animação toca (`lib/bugue.ts` + Zustand):**
| Animação | Quando |
|---|---|
| `acenar` | O jogo abre / o Bugue aparece pela primeira vez |
| `parado` | Padrão (respira e pisca sozinho) |
| `falar` | Enquanto o texto do balão está sendo "digitado" |
| `pensar` | O jogador ficou ~30s sem digitar |
| `dica` | Dica nível 1 (a lâmpada acende) |
| `apontar` | Dica nível 2 (aponta pra linha destacada) |
| `comemorar` | Passou nos testes / completou a missão |
| `tonto` | Erro de compilação |
| `dormir` | Ir Dormir, ou 3 minutos parado |

Crie uma função simples `bugue.fazer(animacao, fala?)` pra qualquer parte do jogo usar.

**3. Balão de fala (`components/bugue/BalaoBugue.tsx`)**
- Estilo de dica de 2001: fundo amarelo-claro `#FFFFE1`, borda preta de 1px, cantos arredondados e um "rabinho" apontando pro Bugue.
- O texto aparece letra por letra, enquanto toca a animação `falar` e um "blip" baixinho a cada poucas letras (Web Audio).
- Pode ter botões embaixo, tipo [Mostrar dica] [Agora não].
- Fecha sozinho depois de uns segundos, ou no X.

**4. Comportamento de assistente clássico**
- O Bugue fica no **canto inferior direito** e **nunca cobre o cursor**: se o cursor do editor chegar perto, ele desliza pro outro lado.
- Dá pra **arrastar** o Bugue pela tela, e a posição fica salva.
- **Clique com o botão direito** abre um menuzinho no estilo do sistema: "Animar!" (toca uma animação aleatória), "Esconder o Bugue" e "Mandar dormir".
- Clique duplo: ele acena e solta uma frase aleatória de motivação.

**5. Regras**
- Com `prefers-reduced-motion`, mostra só o primeiro frame de cada animação, sem ficar trocando.
- Use o helper de gênero nas falas (pronto/pronta, estiloso/estilosa).
- Rode `npm run lint` e `npm run build`. Commits em português, só no meu nome.

Explique como mentor como funciona a animação por sprite sheet (o `background-position` andando frame a frame) e por que pré-carregar as imagens.
