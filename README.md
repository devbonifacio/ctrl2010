# Ctrl+2010

Um jogo web que **ensina programação** simulando o computador de um dev em **2010**: desktop "JanelaOS 7" (visual Windows 7 Aero), a IDE nostálgica **BugStudio 2010**, uma internet fake e o mascote **Bugue**, que dá dicas.

> **Aprenda. Digite. Compile.**

Feito por Bonifácio Jr. (BoniDev). Todo o design do jogo está em [`docs/GDD.md`](docs/GDD.md).

## Como jogar
1. **Escola.exe**: lições de HTML com mini exercícios (aqui o colar é bloqueado: é na raça!).
2. **Correio**: clientes mandam pedidos de site (missões).
3. **BugStudio 2010**: você escreve o código, executa e os objetivos viram ✓ quando passam nos testes. Pediu ajuda? O **Bugue** dá dicas em 3 níveis (cada uma custa XP).
4. **Explorador + Buscaí**: pesquise, copie código do StackUnderflow (e entenda o que copiou!).
5. Ganhe **XP**, suba de nível (Estagiário até Hacker de Lan House) e desbloqueie **conquistas** no *Meu Progresso*.

## Como rodar

```bash
npm install     # também copia o editor Monaco pra public/monaco (script postinstall)
npm run dev     # http://localhost:3000
```

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run build` | build de produção |
| `npm start` | roda o build de produção |
| `npm run lint` | confere o código com o ESLint |

## Tecnologias
- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **CSS Modules** com variáveis CSS (tema claro/escuro). Sem Tailwind nem biblioteca de UI.
- **Zustand** para o estado (progresso salvo no `localStorage`)
- **Monaco Editor** (o mesmo do VS Code), servido pelo próprio jogo, sem CDN
- **Web Audio API** para os sons (todos originais)

## Segurança
O código que o jogador escreve roda **somente** num `<iframe sandbox="allow-scripts">`. Nunca existe `eval` na página principal. A internet do jogo é toda local e fictícia (paródias originais, sem marcas reais).

## Estrutura

```
app/          páginas do Next (home, 404, tela de erro) e estilos globais
components/   um componente por arquivo: desktop, janelas, apps, Bugue, menu, quarto...
content/      TODO o conteúdo do jogo como dados TS: lições, missões, e-mails, sites fake, falas do Bugue
lib/          lógica e estado: stores (Zustand), XP, conquistas, sons, busca do Buscaí...
public/       áudio, vídeo, sprites do Bugue, logo e o Monaco (copiado no install)
docs/         GDD (design do jogo) e materiais de apoio
```

## Fases do projeto
1. Setup + boot + desktop · 2. Janelas · 3. Sons + Painel de Controle · 4. Escola.exe (Módulo 1) · 5. BugStudio · 6. Bugue + dicas em 3 níveis · 7. Correio + missões + XP/níveis/conquistas · 8. Explorador + Buscaí + sites fake · 9. Polimento + deploy

## Créditos e licenças
- **Áudios** (música do menu e ambiente da sala): gerados com IA por **Bonifácio Jr. (BoniDev)** e licenciados sob **CC BY 4.0**. Pode usar, mas **precisa dar o crédito**: "Áudio criado por Bonifácio Jr. (BoniDev)" e, se puder, marcar o perfil [@devbonifacio](https://github.com/devbonifacio). Detalhes em [`public/audio/LICENCA.md`](public/audio/LICENCA.md).
- **Efeitos sonoros**: sintetizados pelo código (Web Audio API), sem arquivos.
- Todas as marcas do jogo (Buscaí, StackUnderflow, W3Escola, JanelaOS...) são paródias originais.

## Próximo (V2)
Módulos de CSS, JavaScript e jQuery, mais sites e easter eggs, e **salas cooperativas com chat de voz** (até 6 pessoas codando juntas em tempo real). Veja o roadmap no GDD.
