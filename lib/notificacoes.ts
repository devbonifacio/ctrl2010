import { create } from "zustand";

// Notificações do sistema (os "balõezinhos" no canto da tela). Só ficam na memória.
export type TipoNotificacao = "conquista" | "email" | "nivel" | "info";

export interface Notificacao {
  id: number;
  tipo: TipoNotificacao;
  titulo: string;
  texto: string;
}

// Terminar uma missão pode disparar vários avisos de uma vez (missão, nível, conquistas, e-mail do cliente)
const MAXIMO_NA_TELA = 5;
const DURACAO_MS = 6000;

let proximoId = 1;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

interface EstadoNotificacoes {
  itens: Notificacao[];
  notificar: (n: Omit<Notificacao, "id">) => void;
  fechar: (id: number) => void;
}

export const useNotificacoes = create<EstadoNotificacoes>()((set, get) => ({
  itens: [],
  notificar: (n) => {
    const id = proximoId++;
    // Passou de 3 na tela? A mais antiga sai pra dar lugar
    const atuais = get().itens;
    const sobra = atuais.length >= MAXIMO_NA_TELA ? atuais.slice(atuais.length - MAXIMO_NA_TELA + 1) : atuais;
    set({ itens: [...sobra, { ...n, id }] });
    timers.set(id, setTimeout(() => get().fechar(id), DURACAO_MS));
  },
  fechar: (id) => {
    const t = timers.get(id);
    if (t) clearTimeout(t);
    timers.delete(id);
    set((s) => ({ itens: s.itens.filter((i) => i.id !== id) }));
  },
}));

// Atalho pro resto do jogo: notificar({ tipo, titulo, texto })
export const notificar = (n: Omit<Notificacao, "id">) => useNotificacoes.getState().notificar(n);
