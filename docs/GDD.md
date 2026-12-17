# Ctrl+2010 — Documento de Design do Jogo (GDD)

> **Slogan:** Aprenda. Digite. Compile.
> **Autor:** Bonifácio Jr. (BoniDev)
> **Versão do documento:** 1.0

---

## 1. A ideia em uma frase

Um jogo que coloca você no computador de um programador **em 2010**: você **aprende** cada comando numa aula dentro do desktop fake, **aplica** em missões de clientes, **pesquisa** tecnologias numa "internet" da época e é guiado pelo **Bugue**, um mascote pequenininho que dá dicas sem entregar a resposta.

## 2. Por que esse jogo existe

Hoje muita coisa é feita com IA: a gente cola e aplica a resposta, mas não pensa. O Ctrl+2010 traz de volta:

- o **foco mental** de digitar código linha por linha;
- a **lógica de programador** (ler o erro, pesquisar, testar de novo);
- o **prazer** de passar umas horas teclando por gosto.

**Regra de ouro do design:** o jogo **nunca** entrega a solução inteira. Ele ensina, dá pistas em níveis e deixa o jogador chegar lá.

## 3. Público

- Uso pessoal do Boni e, depois, dos colegas da turma.
- Iniciantes totais (nunca programaram) até quem sabe o básico.
- Idioma do jogo: **português do Brasil**.

## 4. Plataforma

- **Web** (Next.js), com deploy na **Vercel**. Pra jogar, é só mandar o link.
- Progresso salvo no **localStorage**. V1 sem login.
- Feito pra **desktop/notebook** (teclado físico). No celular, mostra um aviso: "Esse jogo é pra jogar no PC, igual em 2010 😉".
- No futuro (V2): empacotar como app de PC com **Tauri**.

## 5. O que o jogador programa

A linguagem da web de 2010, que é a mais fácil de começar e roda direto no navegador:

1. **HTML**, a estrutura da página
2. **CSS**, o visual
3. **JavaScript**, a lógica
4. **jQuery**, a biblioteca que dominava a web em 2010. O jogador tem que **pesquisar no Buscaí** e copiar a linha `<script>` pra usar.

O código roda **de verdade**, num iframe isolado dentro da IDE.

---

## 6. O desktop fake (a tela principal)

Visual inspirado no **Windows 7 (tema Aero)**: barra de tarefas translúcida azulada, janelas com bordas de vidro, botões com brilho e papel de parede azul. Nada de logos ou marcas reais da Microsoft: o "sistema operacional" do jogo é fictício e se chama **JanelaOS 7**.

### Ícones / apps do desktop

| App | Nome no jogo | Função |
|---|---|---|
| 📘 Aulas | **Escola.exe** | Ensina cada comando, com explicação + exemplo + mini exercício |
| 💻 IDE | **BugStudio 2010** | Editor onde o jogador escreve e executa o código |
| 🌐 Navegador | **Explorador** | Abre a "internet" fake (Buscaí, fórum, sites de biblioteca) |
| ✉️ E-mail | **Correio** | Os clientes mandam as missões por aqui |
| 🏆 Conquistas | **Meu Progresso** | XP, nível, conquistas, missões feitas |
| ⚙️ Configurações | **Painel de Controle** | Tema claro/escuro, volume, apagar progresso |

### Comportamentos do desktop
- As janelas podem ser **arrastadas, minimizadas, maximizadas e fechadas**.
- Barra de tarefas com **menu Iniciar** (orb redondo), apps abertos e **relógio**.
- Duplo clique no ícone abre o app.
- **Tela de boot** ao abrir o jogo: logo do Ctrl+2010, barra de carregamento e som de inicialização.

---

## 7. Ciclo de jogo (core loop)

```
APRENDER (Escola.exe)  →  RECEBER MISSÃO (Correio)  →  CODAR (BugStudio)
        ↑                                                   ↓
   GANHAR XP  ←  COMPILAR + PASSAR NOS TESTES  ←  PESQUISAR (Explorador/Buscaí)
                                                    + DICAS DO BUGUE
```

1. **Aprender:** o jogador abre a aula na Escola.exe, lê o comando, vê o exemplo e faz o mini exercício.
2. **Missão:** aparece um e-mail de cliente no Correio (ex: "Preciso de uma página pra minha padaria").
3. **Codar:** o jogador abre o BugStudio com a missão carregada e digita.
4. **Pesquisar:** quando a missão pede uma tecnologia nova, ele busca no Buscaí e copia o que precisa.
5. **Compilar:** clica em **▶ Executar**. O jogo roda o código e checa os **testes da missão**.
6. **Recompensa:** XP, conquista, som de vitória e a próxima missão liberada.

> **Regra:** uma missão só libera depois que o jogador faz a aula correspondente. **Primeiro ensina, depois aplica.**

---

## 8. Escola.exe (o modo aula)

Cada **lição** segue sempre o mesmo formato:

1. **O que é:** explicação curta e simples, com analogia do dia a dia
2. **Sintaxe:** o comando destacado
3. **Exemplo:** código pronto, com uma pré-visualização ao vivo do resultado
4. **Agora você:** mini exercício (o jogador digita, **não cola**) com checagem automática
5. **Erro comum:** o que costuma dar errado nesse comando

Exemplo de lição:

> **Lição 1.3 — Títulos `<h1>`**
> **O que é:** o `<h1>` é a manchete da página, tipo o título gigante de um jornal.
> **Sintaxe:** `<h1>Seu texto</h1>`
> **Exemplo:** `<h1>Padaria do Zé</h1>` → (preview mostra o título)
> **Agora você:** escreva um título com o nome do seu bairro.
> **Erro comum:** esquecer de fechar com `</h1>` e a página inteira virar título 😅

**Anti-colar nas aulas:** no mini exercício, o colar (Ctrl+V) fica **bloqueado** e o Bugue avisa: *"Aqui é na raça, digita aí! ⌨️"*. Nas missões o colar é liberado, porque copiar do Buscaí faz parte do jogo.

---

## 9. Currículo (V1)

### Módulo 1: HTML, o esqueleto
1.1 O que é HTML e a estrutura básica (`<html>`, `<head>`, `<body>`)
1.2 Parágrafos `<p>`
1.3 Títulos `<h1>` a `<h6>`
1.4 Links `<a href>`
1.5 Imagens `<img>`
1.6 Listas `<ul>`, `<ol>`, `<li>`
1.7 Divs e organização
**Missão:** "Página da Padaria do Zé" (título, parágrafo, lista de pães e imagem)

### Módulo 2: CSS, o visual
2.1 Como ligar o CSS (`<style>`)
2.2 Cores (`color`, `background-color`)
2.3 Fontes e tamanho
2.4 Margem e espaçamento (`margin`, `padding`)
2.5 Bordas e caixas
2.6 Classes e IDs
**Missão:** "Deixa a padaria bonita" (o cliente quer o site com cara de padaria)

### Módulo 3: JavaScript, o cérebro
3.1 `alert()` e `console.log()`
3.2 Variáveis (`var`, porque em 2010 era `var` 😎)
3.3 Números e textos
3.4 `if / else`
3.5 Laços `for`
3.6 Funções
3.7 Eventos (`onclick`)
**Missão:** "Botão de pedido" (clica, mostra mensagem com o total do pedido)

### Módulo 4: jQuery, o poder de 2010
4.1 O que é uma biblioteca e por que pesquisar
4.2 Instalando o jQuery (achar a linha `<script>` no Buscaí)
4.3 `$(document).ready()`
4.4 Selecionar elementos `$("#id")`
4.5 `.click()`
4.6 `.hide()`, `.show()`, `.fadeIn()`
**Missão final V1:** "Galeria de fotos animada" (obriga a pesquisar o jQuery no Buscaí)

> Na V1 basta o **Módulo 1 completo e jogável**. Os outros entram depois, usando a mesma estrutura de dados.

---

## 10. BugStudio 2010 (a IDE)

### Layout
```
┌──────────────────────────────────────────────────────────┐
│ Arquivo  Editar  Exibir  Executar  Ajuda       [_][□][X] │
├──────────────────────────────────────────────────────────┤
│ [▶ Executar] [💾 Salvar] [💡 Dica]        Missão: Padaria│
├────────────┬─────────────────────────────┬───────────────┤
│ Arquivos   │  1 <html>                   │  Pré-visual.  │
│ index.html │  2   <body>                 │  (resultado)  │
│            │  3     <h1>Padaria|         │               │
│ Objetivos  │                             │               │
│ ☑ Título   │                      🐛     │               │
│ ☐ Lista    │                   (Bugue)   │               │
├────────────┴─────────────────────────────┴───────────────┤
│ Saída / Console:  ✔ Compilado com sucesso                │
├──────────────────────────────────────────────────────────┤
│ Ln 3, Col 20        HTML        UTF-8                    │
└──────────────────────────────────────────────────────────┘
```

### Funcionalidades
- Editor **Monaco** com destaque de sintaxe, números de linha e fonte **Consolas**.
- **Tema claro nostálgico** (padrão): fundo branco-acinzentado `#F5F5F0`, barras `#D4D0C8`, detalhes em azul `#3C7FB1`, como as IDEs de 2010.
- **Tema escuro nostálgico**: fundo `#1E1E1E` com barras cinza e o azul de 2010.
- Lista de **objetivos** da missão que vão sendo marcados ✅ conforme os testes passam.
- Painel **Saída/Console** com mensagens no estilo antigo: `Compilando...`, `0 erro(s), 0 aviso(s)`, `Build bem-sucedido`.
- **Pré-visualização** ao vivo num iframe com `sandbox`.

---

## 11. Bugue (o mascote guia)

- **Visual:** um bugzinho verde, redondo, de olhos grandes e antenas com bolinhas amarelas, em **3D pré-renderizado**, no estilo dos assistentes animados do começo dos anos 2000. Vem de *sprite sheets* em `public/bugue/` (frames de 128×128, 12 fps, descritos em `bugue.json`). Aparece com **96px**, com serrilhado de GIF antigo (`image-rendering: pixelated`).
- **Onde fica:** no **canto inferior direito da tela** (acima da barra de tarefas). O jogador pode **arrastar** (a posição fica salva). Nunca na frente do cursor: se o cursor do editor chegar perto, ele desliza pro lado oposto.
- **Fala:** balão de dica de 2001 (fundo `#FFFFE1`, borda preta de 1px, "rabinho"). O texto aparece letra por letra, com um "blip" baixinho, enquanto o Bugue mexe a boca. Pode ter botões. Fecha sozinho ou no X.
- **Controles:** clique direito abre o menu (*Animar!*, *Mandar dormir*, *Esconder o Bugue*); clique duplo = acena + frase de motivação. Quem esconde o Bugue chama de volta pelo **Painel de Controle** ou pelo menu Iniciar.
- **Animações e quando tocam:**

| Animação | Quando |
|---|---|
| `acenar` | O jogo abre / ao acordar |
| `parado` | Padrão (respira e pisca sozinho) |
| `falar` | Enquanto o texto do balão é digitado |
| `pensar` | ~30s sem digitar no editor |
| `dica` | Dica nível 1 (Fase 6) |
| `apontar` | Dica nível 2 (Fase 6) |
| `comemorar` | Passou nos testes / completou a missão |
| `tonto` | Erro de compilação ou de execução |
| `dormir` | "Mandar dormir", 3 min sem mexer em nada, ou no quarto à noite |

- **Código:** `bugue.fazer(animacao, fala?)` (em `lib/bugue.ts`) é a função que qualquer parte do jogo usa. As falas ficam em `content/bugue.ts` e usam o gênero e o nome do jogador.
- **Acessibilidade:** com `prefers-reduced-motion`, só o primeiro frame de cada animação.
- **Personalidade:** brincalhão, motivador, fala informal em PT-BR. Nunca humilha.

### Sistema de dicas em 3 níveis

| Nível | Quando | O que o Bugue faz | Custo |
|---|---|---|---|
| **1. Pista** | Clicou em 💡 Dica ou ficou 60s parado sem digitar | Dica em texto: *"Hmm, faltou fechar alguma tag... 🤔"* | -10% XP |
| **2. Destaque** | Pediu dica de novo | Destaca a **linha** onde está o problema | -25% XP |
| **3. Texto fantasma** | Pediu dica pela 3ª vez | Mostra a **próxima palavra/trecho em negrito fantasma** no editor (o jogador ainda precisa digitar) | -50% XP |

- O texto fantasma **nunca** completa a linha inteira de uma vez, só a próxima palavra.
- Se a missão precisa de uma tecnologia externa, o Bugue avisa: *"Falta o jQuery! Pesquisa 'jquery' no Buscaí e copia a linha do script 🔎"*.
- **Sem dica = bônus "Na Raça"** de +20% XP.

**Como está implementado (Fase 6):**
- **O nível é por objetivo.** O botão 💡 Dica roda os testes no código atual (sem executar) e atua no **primeiro objetivo ainda não cumprido**, entregando o próximo nível dele. O maior nível usado na missão define o desconto de XP. Pedir de novo no nível 3 mostra a próxima peça sem custo extra.
- **Dados em `content/missoes/`:** cada objetivo tem `dicas: { pista, linha, fantasma }`. `linha` é uma função que acha a linha a destacar; `fantasma` é uma lista de **peças** (`<h1>`, o texto, `</h1>`...) que o Bugue mostra uma por vez. Uma peça pode ter um `feito` (regex) pra reconhecer o jeito do jogador (ex: outro nome de arquivo no `src`).
- **Nível 2:** a animação `apontar` e a linha pintada de amarelo no editor. **Nível 3:** o cursor vai pra linha destacada e a próxima peça aparece em azul translúcido, só o que ainda falta dela. Some sozinha quando o jogador digita a peça.
- **60s parado:** o Bugue **oferece** a dica com [Mostrar dica] [Agora não]. Só cobra se o jogador aceitar.
- **Registro:** `useProgresso.dicas` guarda o maior nível por objetivo (`"missao.objetivo"`). Ao cumprir a missão, o console mostra "Na Raça! +20% de XP" ou "Dicas usadas: −X% de XP". O XP de verdade e a conquista "Na Raça" entram na Fase 7.
- **Código:** a lógica pura fica em `lib/dicas.ts`; o editor (decorações do Monaco) em `components/apps/bugstudio/EditorCodigo.tsx`.

---

## 11-A. Personagem

- **Personagem.exe** (ícone no desktop e no menu Iniciar): janela com o boneco à esquerda e abas **Gênero, Cabelo, Roupa e Pele** à direita, em grade de miniaturas. Tem o campo de nome e a fala do Bugue.
- **Opções:** gênero (menino/menina), 5 cabelos (curto, topete, black power, longo, coque) em 4 cores, 6 roupas (lenhador, homem da fazenda, de terno, pijama, arrumado, desajeitado), 5 tons de pele. Padrão: menino, cabelo curto, roupa arrumado, pele morena. Trocar o gênero troca o cabelo padrão (menino → curto, menina → longo).
- **O boneco é SVG em camadas** (`components/personagem/Boneco.tsx`): cabelo de trás → corpo e roupa → pescoço e cabeça → rosto → cabelo da frente → chapéu. A miniatura é o mesmo desenho com o `viewBox` recortado.
- **Nome canônico:** continua em `useProgresso.nome` e é o nome que os clientes e o Bugue usam. A aparência fica em `lib/personagem.ts` (chave própria no localStorage). O Novo Jogo zera as duas.
- **O jogo sabe o gênero:** o helper `g(genero, "programador", "programadora")` (`lib/genero.ts`) escolhe a palavra certa nas falas do Bugue, saudações e na tela de "boa noite".
- **Avatar:** a carinha do personagem aparece na etiqueta da Escola e no topo do menu Iniciar, como a foto de usuário do Windows 7.

## 11-B. Ir Dormir

- **Menu Iniciar** (orb) com avatar, nome, programas e **Ir Dormir**; o botão de lua também fica na barra de tarefas. Clicar abre *"Deseja mesmo ir dormir? Seu progresso já foi salvo."*
- **Cena do quarto** (`components/quarto/`): a câmera se afasta do monitor em ~2s (o jogo encolhe pra dentro da tela de um CRT bege). Na mesa: caneca com vapor, livros, teclado, mouse, abajur, janela com lua e o Bugue em cima do monitor. Aparece *"Puxe o fio do abajur ↓"* (clique, arraste ou Enter/Espaço).
- **Ao puxar o fio:** clique, a luz apaga, o CRT vira uma linha e depois um ponto, o quarto escurece com luz de lua, o Bugue dorme (Zzz) e aparece *"Boa noite, {nome}!"* com o botão **Acordar e ligar o PC**, que faz tudo ao contrário.
- **A câmera é um `transform: translate() scale()`** num palco fixo de 1600×900. A tela do monitor tem a mesma proporção da janela do navegador, então a escala "dentro" é `largura da janela / largura da tela do monitor`.
- **O desktop nunca é desmontado:** o jogo só é reposicionado, então nada do que a pessoa estava fazendo se perde. O BugStudio salva o código a cada digitada.
- Ao dormir, música e ambiente saem de cena. Com `prefers-reduced-motion`: sem câmera nem CRT, só a troca direta.

## 12. Explorador + a internet de 2010

Um navegador fake com barra de endereço, botões voltar/avançar e um favicon simples. **Todas as páginas são locais** (nada de internet de verdade).

### Sites fictícios
- **Buscaí** (`www.buscai.com`): o buscador. Logo colorido estilo 2010, caixa de busca e botões "Pesquisar" / "Estou com sorte". Os resultados vêm de um índice local de palavras-chave.
- **StackUnderflow** (`stackunderflow.com`): fórum de perguntas e respostas no estilo da época, com respostas "aceitas" ✔ que trazem trechos de código para copiar.
- **jquery-docs** (`jquery.org.fake`): página da biblioteca com a linha `<script src="...">` para copiar.
- **W3Escola** (`w3escola.com`): referência de comandos HTML/CSS/JS.
- **BlogDoDev2010**: blog com tutoriais e pop-ups engraçados da época ("Você é o visitante 1.000.000!" 😂).

> **Importante:** nada de marcas reais (Google, Microsoft, Stack Overflow, W3Schools). Tudo é paródia original. Isso evita problema de direitos e deixa o jogo mais engraçado.

### Como está implementado (Fase 8)
- **O navegador:** `components/apps/explorador/`. O histórico (voltar/avançar) é um `useState` com funções puras de `lib/navegador.ts`, então a janela sempre abre no Buscaí. Na barra de endereço, texto com espaço ou sem ponto vira **pesquisa**; o resto é endereço (`lib/internet.ts`).
- **Buscaí:** `content/internet/indice.ts` é a lista de páginas com palavras-chave. A busca ignora acento e maiúscula: palavra-chave exata vale 2 pontos, aparecer no título/resumo vale 1. "Estou com sorte" abre o 1º resultado.
- **Sites:** `content/internet/sites.ts` descreve cada site como **dados** (blocos: título, parágrafo, lista, código, explicação, links, pergunta/resposta). `BlocoView` desenha cada bloco; cada site só troca as cores (tema). Nenhum HTML solto, nenhum iframe. Site que existe mas caminho que não = "Página não encontrada"; host desconhecido = "Servidor não encontrado".
- **Copiar:** todo bloco de código tem botão **Copiar** (e o Ctrl+C na mão também vale). Copiar de uma **resposta aceita** do StackUnderflow desbloqueia **Ctrl+C Ctrl+V Consciente** (a resposta traz a caixinha "O que isso faz?" logo abaixo, é o "entendeu" da conquista) e o Bugue comenta na primeira vez.
- **Pesquisador:** a 1ª busca no Buscaí desbloqueia a conquista. O que foi pesquisado fica em `pesquisas` no progresso.
- **Gancho `pesquisaNecessaria`:** campo opcional da missão + `jaPesquisou(missao)` em `lib/pesquisa.ts`. Nenhuma missão usa ainda (entra com o Módulo 4, jQuery).
- **Blog:** o pop-up "visitante 1.000.000!" fecha no X; se clicar no botão, leva a "pegadinha" educativa.

---

## 13. Missões (formato)

Cada missão chega como e-mail no Correio:

> **De:** Seu Zé da Padaria
> **Assunto:** Preciso de um site urgente!!!
> Olá, me indicaram você. Quero uma página com o nome da padaria, um texto falando que é a melhor do bairro e uma lista dos pães. Pago bem (em XP 😄).

Dados de uma missão:
- `id`, `titulo`, `cliente`, `email` (texto)
- `licoesNecessarias`: lista de ids de lições que precisam estar completas
- `codigoInicial`: o que já vem no editor
- `objetivos`: lista de testes (ex: "tem um `<h1>`", "tem um `<ul>` com 3+ `<li>`")
- `dicas`: textos dos 3 níveis por objetivo
- `xp`: recompensa base
- `pesquisaNecessaria` (opcional): palavra-chave que o jogador precisa buscar no Buscaí

### Como o Correio está implementado (Fase 7)
- **Os e-mails:** o de boas-vindas do Bugue (sempre, quietinho) e, pra cada missão, o **pedido** do cliente e o **agradecimento** que chega quando a missão é cumprida. O texto de cada missão mora na própria missão (`email` e `agradecimento`); `{nome}` vira o nome do jogador.
- **Quando o pedido chega:** quando todas as `licoesNecessarias` estão concluídas. `lib/correio.ts` confere ao abrir o desktop e a cada mudança de progresso, entrega os que faltam (a ordem de chegada fica salva) e avisa com notificação, som e o Bugue. Num save antigo, o pedido de uma missão já feita chega sem fazer barulho.
- **Ícone do Correio:** número vermelho com os e-mails não lidos. Abrir o e-mail marca como lido.
- **Aceitar missão:** o botão do e-mail grava a `missaoAtiva` e abre o BugStudio nela (se ele já estava aberto, troca de missão). O BugStudio aberto pelo ícone mostra a missão aceita; se nunca aceitou nenhuma, a primeira liberada. Sem nenhuma liberada, uma tela explica e leva ao Correio ou à Escola.
- **Missões do V1:** Padaria do Zé (100 XP; lições 1.2, 1.3, 1.5, 1.6) e Salão da Dona Lúcia (150 XP; lições 1.2, 1.3, 1.4, 1.6; usa h2 e link). Cada objetivo tem seu kit de dicas.

### Como os testes funcionam
O código do jogador roda num iframe `sandbox`. Depois de executar, o jogo inspeciona o **DOM** do iframe e captura o `console.log` via `postMessage`. Cada objetivo é uma função simples, por exemplo:

```ts
// objetivo: a página precisa ter um <h1> com texto
(doc) => {
  const h1 = doc.querySelector("h1");
  return h1 !== null && h1.textContent.trim().length > 0;
}
```

---

## 14. Progressão

- **XP** por lição (pouco) e por missão (muito).
- **Níveis** com títulos da época: Estagiário → Júnior → Pleno → Sênior → Hacker de Lan House 😎
- **Conquistas**, que aparecem como notificação do sistema no canto da tela:
  - "Hello World!": executou o primeiro código
  - "Na Raça": completou uma missão sem dica
  - "Pesquisador": usou o Buscaí pela primeira vez
  - "Ctrl+C Ctrl+V Consciente": copiou do StackUnderflow e entendeu
  - "Madrugador": jogou depois da meia-noite 🌙
- **Estatísticas:** teclas digitadas, horas codando, missões feitas.

**Como está implementado (Fase 7):**
- **XP:** lição = 10 XP. Missão = XP base × (bônus ou desconto das dicas): **+20%** sem nenhuma dica (Na Raça) ou **−10% / −25% / −50%** pelo maior nível de dica usado. Só a **primeira** conclusão rende XP; refazer não rende de novo. O XP de cada missão fica fixado em `xpMissoes` quando ela é concluída.
- **O XP total é calculado** (lições + missões), não guardado: nunca fica desencontrado do resto do save. Missões concluídas antes do sistema de XP valem o XP base.
- **Níveis** (`content/progressao.ts`): Estagiário (0), Júnior (100), Pleno (250), Sênior (500), Hacker de Lan House (900). Os números são ajustáveis.
- **Avisos:** ao concluir a missão aparece a notificação "Missão cumprida! +N XP" e o Bugue comemora citando o XP (e o nível novo, se subiu). Subir de nível por lição ou missão dispara a notificação "Você subiu de nível!" com o som da conquista. Abrir o jogo nunca dispara esse aviso.
- **Notificações do sistema** (`lib/notificacoes.ts`): canto superior direito, até 5 na tela, somem em 6s ou no X. Servem pra conquistas, e-mails novos, missão cumprida e nível.
- **Conquistas disponíveis:** Hello World!, Na Raça e Madrugador (jogou entre 0h e 5h). Pesquisador e Ctrl+C Ctrl+V Consciente também estão disponíveis desde a Fase 8 (Buscaí e StackUnderflow).
- **Meu Progresso:** nível, barra de XP, lições e missões feitas, teclas digitadas, tempo codando (soma enquanto o BugStudio está aberto) e a lista de conquistas.

---

## 15. Sons nostálgicos 🔊

Sons com a **vibe** de desktop de 2010, mas **originais**. Não usar os sons reais do Windows (são da Microsoft e têm direitos autorais). Duas opções:
- **Gerados no código** com a **Web Audio API** (osciladores + envelopes), sem precisar de arquivo nenhum;
- ou arquivos **CC0 / domínio público** (ex: Freesound com licença CC0, ou criados no jsfxr).

| Evento | Som |
|---|---|
| Boot do jogo | Acorde suave subindo ("tan-tan-taaan" etéreo, 2–3s) |
| Desligar / sair | Acorde descendo |
| Clique em ícone/botão | "Tic" curtinho |
| Abrir janela | "Whoosh" leve |
| Erro de compilação | "Dum" grave (o clássico som de erro) |
| Notificação / e-mail novo | "Plim" de dois tons |
| Conquista desbloqueada | Arpejo alegre |
| Missão completa | Fanfarrinha curta 🎉 |
| Digitação (opcional) | Clique de teclado mecânico baixinho |
| Bugue falando | "Blip" fofinho |

- Controle de **volume** e botão **mudo** no Painel de Controle e na bandeja da barra de tarefas (ícone 🔊).
- Navegadores bloqueiam áudio antes do primeiro clique, então a tela de boot começa com **"Clique para ligar o computador"**. Isso resolve o bloqueio e ainda fica nostálgico.

---

## 16. Identidade visual

- **Logo:** tecla "Ctrl" + "2010" em fonte monoespaçada + cursor verde + Bugue em cima (arquivo `ctrl2010-logo.svg`).
- **Cores principais:**
  - Azul Aero `#1A5FAE` / `#2B7FD4`
  - Cinza janela `#D4D0C8`
  - Branco sujo `#F5F5F0`
  - Verde Bugue `#2F9E2F` / `#9DF07A`
  - Amarelo antena / tooltip `#FFD23F` / `#FFFFE1`
- **Fontes:** `Segoe UI`, `Tahoma`, `Verdana` (interface) · `Consolas`, `Courier New` (código).
- **Efeitos:** gradientes com brilho (gloss), bordas de vidro, sombras suaves. Bem 2010.

---

## 17. Stack técnica

- **Next.js** (App Router) + **TypeScript**
- **CSS Modules**, ou CSS puro com variáveis pros temas (o visual 2010 é muito específico; framework de CSS mais atrapalha que ajuda aqui)
- **@monaco-editor/react** para o editor
- **Zustand** para o estado global (janelas abertas, progresso, configurações), salvando no localStorage
- **Web Audio API** para os sons
- **jQuery** servido localmente em `/public/libs/` para o código do jogador usar no iframe
- Deploy: **Vercel**

### Estrutura de pastas sugerida
```
ctrl2010/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx              # monta o Desktop
│  └─ globals.css           # variáveis de tema
├─ components/
│  ├─ desktop/              # Desktop, Taskbar, StartMenu, DesktopIcon, Window, BootScreen
│  ├─ apps/                 # Escola, BugStudio, Explorador, Correio, Progresso, PainelControle
│  ├─ bugue/                # Bugue.tsx + balão de fala
│  └─ ui/                   # Botão Aero, Tooltip, Notificação
├─ content/
│  ├─ licoes/               # modulo1.ts, modulo2.ts...
│  ├─ missoes/              # missoes.ts
│  └─ internet/             # páginas fake + índice do Buscaí
├─ lib/
│  ├─ store.ts              # Zustand
│  ├─ sons.ts               # Web Audio
│  ├─ executar.ts           # roda o código no iframe
│  └─ testes.ts             # checagem dos objetivos
└─ public/
   ├─ logo/ctrl2010-logo.svg
   └─ libs/jquery-1.4.2.min.js
```

---

## 18. Roadmap

**V1 (MVP jogável)**
- Boot + desktop com janelas
- Escola.exe com o Módulo 1 (HTML)
- BugStudio com execução e testes
- Bugue com as dicas em 3 níveis
- Correio com 1–2 missões
- Explorador + Buscaí básico
- Sons + tema claro/escuro + salvar progresso
- Deploy na Vercel

### Polimento da V1 (Fase 9)
- Ícones dos apps redesenhados no estilo cômico do jogo (contorno grosso, sombra dura e uma carinha em cada um).
- Título, descrição e cor do tema no link compartilhado; página 404 e tela de erro do jogo (`app/not-found.tsx`, `app/error.tsx`).
- Aviso por cima do jogo em tela pequena (menos de 900px), com "Jogar assim mesmo". Fica por cima (não troca o jogo), então redimensionar nunca perde a partida.
- Acessibilidade: foco visível em tudo e `prefers-reduced-motion` global.
- Peso: a primeira tela da produção carrega ~670 KB. O Monaco só baixa ao abrir o BugStudio e o vídeo do menu vai em streaming.

**V2**
- Módulos 2, 3 e 4 (CSS, JS, jQuery)
- Mais sites fake (StackUnderflow completo, blogs)
- Conquistas completas + estatísticas
- Easter eggs: Paciência fake, protetor de tela de labirinto 3D, "Bugue no Paint"
- **Salas cooperativas com chat de voz** (até 6 pessoas): fazer lições e missões juntos e codar em tempo real. Cada pessoa escolhe sua parte do código, ou a missão distribui as partes e o jogo trava a edição na parte do outro. Todos veem o código dos outros aparecendo ao vivo. Continua **na web (Vercel)**; o app de PC com Tauri fica pra depois.

**V3**
- Ranking entre amigos (backend com Supabase)
- Editor de missões, pra colegas e professores criarem desafios
- Módulos de PHP e MySQL (a outra metade da web de 2010)
