import { create } from "zustand";
import { acharApp, type IdApp } from "@/content/desktop/icones";
import { tocar } from "./sons";

// Em que "momento" o computador está: ligando (boot) ou já no desktop
// Novo Jogo: menu -> nome (escolhe o personagem) -> intro (tela preta com a data) -> desktop
export type Fase = "boot" | "menu" | "nome" | "intro" | "desktop";

// Uma janela aberta. O id é o próprio id do app: cada app tem no máximo UMA janela.
export type Janela = {
  id: IdApp;
  x: number;
  y: number;
  largura: number;
  altura: number;
  minimizada: boolean;
  maximizada: boolean;
  z: number; // quanto maior, mais na frente
};

type SistemaStore = {
  fase: Fase;
  janelas: Janela[];
  focadaId: IdApp | null; // janela ativa (a da frente)
  topoZ: number; // contador pra sempre gerar um z maior que todos
  dormirPerguntando: boolean; // a caixa "Deseja mesmo ir dormir?" está aberta

  irParaMenu: () => void;
  irParaNome: () => void;
  irParaIntro: () => void;
  irParaDesktop: () => void;
  sair: () => void; // "desliga o computador": volta pra tela de boot e fecha tudo
  pedirDormir: () => void; // abre a caixa de confirmação (vem do menu Iniciar ou da barra)
  cancelarDormir: () => void;
  abrir: (id: IdApp) => void;
  fechar: (id: IdApp) => void;
  minimizar: (id: IdApp) => void;
  alternarMaximizar: (id: IdApp) => void;
  focar: (id: IdApp) => void;
  mover: (id: IdApp, x: number, y: number) => void;
  alternarPelaBarra: (id: IdApp) => void; // clique no botão da barra de tarefas
};

// Descobre qual janela deve ficar ativa: a visível que está mais na frente
function proximaFocada(janelas: Janela[]): IdApp | null {
  const visiveis = janelas.filter((j) => !j.minimizada);
  if (visiveis.length === 0) return null;
  return visiveis.reduce((a, b) => (a.z > b.z ? a : b)).id;
}

// Zustand: uma "caixinha" global de estado que qualquer componente consegue ler.
// Ainda NÃO usamos persist (localStorage): o boot deve aparecer sempre que a página carrega.
export const useSistema = create<SistemaStore>((set, get) => ({
  fase: "boot",
  janelas: [],
  focadaId: null,
  topoZ: 0,
  dormirPerguntando: false,

  irParaMenu: () => set({ fase: "menu" }),
  irParaNome: () => set({ fase: "nome" }),
  irParaIntro: () => set({ fase: "intro" }),
  irParaDesktop: () => set({ fase: "desktop" }),
  sair: () => set({ fase: "boot", janelas: [], focadaId: null, topoZ: 0, dormirPerguntando: false }),
  pedirDormir: () => set({ dormirPerguntando: true }),
  cancelarDormir: () => set({ dormirPerguntando: false }),

  abrir: (id) => {
    const { janelas, topoZ } = get();

    // Já está aberta? Então só traz pra frente (e restaura se estava minimizada)
    if (janelas.some((j) => j.id === id)) {
      get().focar(id);
      return;
    }

    tocar("abrir"); // "whoosh" só quando a janela é nova
    const app = acharApp(id);
    const z = topoZ + 1;
    // Cada janela nova nasce um pouquinho deslocada (efeito cascata do Windows)
    const deslocamento = (janelas.length % 6) * 32;

    set({
      janelas: [
        ...janelas,
        {
          id,
          x: 140 + deslocamento,
          y: 30 + deslocamento,
          largura: app.largura,
          altura: app.altura,
          minimizada: false,
          maximizada: false,
          z,
        },
      ],
      topoZ: z,
      focadaId: id,
    });
  },

  fechar: (id) => {
    const janelas = get().janelas.filter((j) => j.id !== id);
    set({ janelas, focadaId: proximaFocada(janelas) });
  },

  minimizar: (id) => {
    const janelas = get().janelas.map((j) => (j.id === id ? { ...j, minimizada: true } : j));
    set({ janelas, focadaId: proximaFocada(janelas) });
  },

  alternarMaximizar: (id) =>
    set({
      janelas: get().janelas.map((j) => (j.id === id ? { ...j, maximizada: !j.maximizada } : j)),
    }),

  focar: (id) => {
    const z = get().topoZ + 1;
    set({
      janelas: get().janelas.map((j) => (j.id === id ? { ...j, z, minimizada: false } : j)),
      topoZ: z,
      focadaId: id,
    });
  },

  mover: (id, x, y) =>
    set({ janelas: get().janelas.map((j) => (j.id === id ? { ...j, x, y } : j)) }),

  // Igual ao Windows: clicar no botão da barra
  //  - janela minimizada  -> restaura
  //  - janela ativa       -> minimiza
  //  - janela em 2º plano -> traz pra frente
  alternarPelaBarra: (id) => {
    const janela = get().janelas.find((j) => j.id === id);
    if (!janela) return;
    if (janela.minimizada || get().focadaId !== id) get().focar(id);
    else get().minimizar(id);
  },
}));
