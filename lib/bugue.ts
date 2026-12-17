import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ANIMACOES, LISTA_ANIMACOES, FRASES_MOTIVACAO, FALAS, type Animacao, type Contexto } from "@/content/bugue";
import { usePersonagem } from "./personagem";
import { useProgresso } from "./progresso";

// ===== Tipos =====
export type BotaoFala = { rotulo: string; acao?: () => void };
export type OpcoesFala = {
  botoes?: BotaoFala[]; // ex: [Mostrar dica] [Agora não]
  duracao?: number; // ms que o balão fica depois de digitado (padrão: depende do tamanho do texto)
  essencial?: boolean; // mensagem importante: aparece mesmo se o jogador tiver escondido o Bugue
};
export type FalaAtual = { id: number; texto: string; botoes: BotaoFala[]; duracao?: number };

// A posição é guardada em FRAÇÕES da área livre (0 = encostado à esquerda/topo, 1 = direita/base).
// Assim, se a janela mudar de tamanho, o Bugue continua no "mesmo lugar" proporcional.
export type PosicaoBugue = { fx: number; fy: number };

type BugueStore = {
  // --- salvo no localStorage ---
  escondido: boolean;
  pos: PosicaoBugue | null; // null = canto inferior direito (padrão)
  // --- só na memória ---
  animacao: Animacao; // animação pedida
  rodada: number; // sobe a cada pedido: faz a MESMA animação tocar de novo
  fala: FalaAtual | null;
  falando: boolean; // texto ainda sendo digitado (aí o Bugue mexe a boca: "falar")
  dormindo: boolean;
  dormiuSozinho: boolean; // true = acorda com qualquer atividade; false = só com clique nele
  cursor: { x: number; y: number } | null; // onde está o cursor do editor (em px da janela)

  fazer: (animacao: Animacao, fala?: string | (OpcoesFala & { texto: string })) => void;
  terminouAnimacao: () => void;
  terminouDigitar: () => void;
  fecharFala: () => void;
  esconder: () => void;
  chamar: () => void;
  mandarDormir: (sozinho?: boolean) => void;
  acordar: () => void;
  definirPos: (pos: PosicaoBugue) => void;
  definirCursor: (c: { x: number; y: number } | null) => void;
};

let idFala = 0;

export const useBugue = create<BugueStore>()(
  persist(
    (set, get) => ({
      escondido: false,
      pos: null,
      animacao: "parado",
      rodada: 0,
      fala: null,
      falando: false,
      dormindo: false,
      dormiuSozinho: false,
      cursor: null,

      fazer: (animacao, fala) => {
        const s = get();
        const op = typeof fala === "string" ? { texto: fala } : fala;
        // Escondido: ignora tudo, a não ser mensagem essencial (aí ele reaparece)
        if (s.escondido && !op?.essencial) return;
        if (s.dormindo && animacao !== "dormir") get().acordar();
        set({
          escondido: false,
          animacao,
          rodada: get().rodada + 1,
          fala: op ? { id: ++idFala, texto: op.texto, botoes: op.botoes ?? [], duracao: op.duracao } : get().fala,
          falando: op ? true : get().falando,
        });
      },

      // Animação sem loop acabou: volta pro "parado" (que vira "falar" se ainda está digitando)
      terminouAnimacao: () => {
        if (!ANIMACOES[get().animacao].loop) set({ animacao: "parado" });
      },

      // O balão terminou de digitar: a boca para
      terminouDigitar: () => set({ falando: false }),

      fecharFala: () => set({ fala: null, falando: false }),

      esconder: () => set({ escondido: true, fala: null, falando: false }),

      chamar: () => {
        set({ escondido: false });
        get().fazer("acenar");
      },

      mandarDormir: (sozinho = false) => {
        set({ dormindo: true, dormiuSozinho: sozinho, animacao: "dormir", rodada: get().rodada + 1, fala: null, falando: false });
      },

      acordar: () => {
        if (!get().dormindo) return;
        set({ dormindo: false, animacao: "parado", rodada: get().rodada + 1 });
      },

      definirPos: (pos) => set({ pos }),
      definirCursor: (cursor) => set({ cursor }),
    }),
    {
      name: "ctrl2010-bugue",
      // Só estas duas coisas vão pro localStorage; o resto é "momento" e não deve voltar após recarregar
      partialize: (s) => ({ escondido: s.escondido, pos: s.pos }),
    },
  ),
);

// ===== Contexto (gênero e nome pro texto das falas) =====
export function contexto(): Contexto {
  return { genero: usePersonagem.getState().genero, nome: useProgresso.getState().nome || "Jogador" };
}

// ===== Inatividade =====
// 3 minutos sem mexer em nada -> o Bugue cochila. Qualquer atividade reinicia a contagem.
const TEMPO_SONO_MS = 3 * 60 * 1000;
// 30 segundos sem digitar no editor -> ele "fica pensando".
const TEMPO_PENSAR_MS = 30 * 1000;
// 60 segundos sem digitar -> ele OFERECE uma dica (com botões; só conta se o jogador aceitar).
const TEMPO_OFERECER_MS = 60 * 1000;
let timerSono: ReturnType<typeof setTimeout> | null = null;
let timerPensar: ReturnType<typeof setTimeout> | null = null;
let timerOferecer: ReturnType<typeof setTimeout> | null = null;
let observandoDigitacao = false;
let oferecerDica: (() => void) | null = null; // quem sabe oferecer a dica (o BugStudio) entrega aqui

function reiniciarSono() {
  if (timerSono) clearTimeout(timerSono);
  timerSono = setTimeout(() => useBugue.getState().mandarDormir(true), TEMPO_SONO_MS);
}

function reiniciarPensar() {
  if (timerPensar) clearTimeout(timerPensar);
  if (timerOferecer) clearTimeout(timerOferecer);
  if (!observandoDigitacao) return;
  timerOferecer = setTimeout(() => {
    const s = useBugue.getState();
    if (!s.dormindo && !s.escondido && !s.fala) oferecerDica?.();
  }, TEMPO_OFERECER_MS);
  timerPensar = setTimeout(() => {
    const s = useBugue.getState();
    if (!s.dormindo && s.animacao === "parado" && !s.fala) s.fazer("pensar");
  }, TEMPO_PENSAR_MS);
}

// ===== A API que o resto do jogo usa =====
export const bugue = {
  // bugue.fazer("comemorar", "Mandou bem!")  -> anima e (se tiver texto) fala no balão
  fazer: (animacao: Animacao, fala?: string | (OpcoesFala & { texto: string })) => useBugue.getState().fazer(animacao, fala),
  chamar: () => useBugue.getState().chamar(),
  esconder: () => useBugue.getState().esconder(),
  dormir: () => useBugue.getState().mandarDormir(false),

  // Frase de motivação aleatória (clique duplo)
  motivar: () => {
    const f = FRASES_MOTIVACAO[Math.floor(Math.random() * FRASES_MOTIVACAO.length)];
    useBugue.getState().fazer("acenar", f(contexto()));
  },
  // Qualquer animação aleatória (menu "Animar!")
  animar: () => {
    const opcoes = LISTA_ANIMACOES.filter((a) => a !== "parado" && a !== "dormir");
    useBugue.getState().fazer(opcoes[Math.floor(Math.random() * opcoes.length)]);
  },

  // O jogador mexeu em algo (mouse/teclado): reinicia o sono; se ele dormiu sozinho, acorda
  atividade: () => {
    const s = useBugue.getState();
    if (s.dormindo && s.dormiuSozinho) s.acordar();
    reiniciarSono();
  },

  // BugStudio: avisa quando o jogador digita / começa e para de observar a digitação
  // `oferecer` é a função que o BugStudio usa pra perguntar "quer uma dica?" depois de 60s parado
  observarDigitacao: (ligado: boolean, oferecer?: () => void) => {
    observandoDigitacao = ligado;
    oferecerDica = ligado ? (oferecer ?? null) : null;
    if (ligado) reiniciarPensar();
    else {
      if (timerPensar) clearTimeout(timerPensar);
      if (timerOferecer) clearTimeout(timerOferecer);
    }
  },
  digitou: () => {
    const s = useBugue.getState();
    if (s.animacao === "pensar") useBugue.setState({ animacao: "parado", rodada: s.rodada + 1 });
    reiniciarPensar();
  },
  cursorEm: (c: { x: number; y: number } | null) => useBugue.getState().definirCursor(c),

  // Atalhos pras falas prontas (já com gênero e nome)
  dizer: (animacao: Animacao, chave: keyof typeof FALAS, op?: OpcoesFala) =>
    useBugue.getState().fazer(animacao, { texto: FALAS[chave](contexto()), ...op }),
};

// Saudação do primeiro desktop da sessão (acenar). Só acontece uma vez por carregamento da página.
let saudou = false;
export function saudarUmaVez() {
  if (saudou) return;
  saudou = true;
  bugue.dizer("acenar", "saudacao");
  reiniciarSono();
}
