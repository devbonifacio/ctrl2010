import { create } from "zustand";
import { pararAmbiente } from "./ambiente";
import { bugue } from "./bugue";
import { pararMusicaMenu } from "./musicaMenu";
import { tocar } from "./sons";

// A cena do "Ir Dormir" é uma pequena MÁQUINA DE ESTADOS. Cada `cena` é um momento:
//   jogo       -> normal, o desktop ocupa a tela toda (nada de quarto)
//   preparando -> câmera "dentro" do monitor, mas já como cena (1 frame, sem animação)
//   saindo     -> a câmera se afasta do monitor (~2,2s)
//   mesa       -> vendo o quarto; esperando o jogador puxar o fio do abajur
//   noite      -> abajur apagado, CRT desligado, "Boa noite"
//   acordando  -> luz volta e o CRT liga
//   voltando   -> a câmera entra de volta no monitor (~2,2s); depois vira "jogo"
export type Cena = "jogo" | "preparando" | "saindo" | "mesa" | "noite" | "acordando" | "voltando";
export type EstadoCRT = "ligado" | "desligando" | "desligado" | "ligando";

type QuartoStore = {
  cena: Cena;
  crt: EstadoCRT;
  luz: boolean; // abajur aceso?
  escuro: boolean; // quarto escuro, com luz de lua?
  fim: boolean; // mostra o "Boa noite" e o botão de acordar
  iniciarDormir: () => void;
  puxarFio: () => void;
  acordar: () => void;
};

// Os timers ficam fora do store pra poder cancelar todos de uma vez
let timers: ReturnType<typeof setTimeout>[] = [];
function agendar(fn: () => void, ms: number) {
  timers.push(setTimeout(fn, ms));
}
export function cancelarTimersQuarto() {
  timers.forEach(clearTimeout);
  timers = [];
}

// Quem pede "menos movimento" no sistema: sem câmera nem CRT, troca direta (delays viram ~0)
function semMovimento(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const useQuarto = create<QuartoStore>((set, get) => ({
  cena: "jogo",
  crt: "ligado",
  luz: true,
  escuro: false,
  fim: false,

  iniciarDormir: () => {
    if (get().cena !== "jogo") return;
    const r = semMovimento();
    // O progresso já está salvo: o Zustand grava no localStorage a cada mudança.
    // Música e ambiente saem de cena (pararAmbiente já faz fade-out suave).
    pararAmbiente();
    pararMusicaMenu();
    set({ cena: "preparando", crt: "ligado", luz: true, escuro: false, fim: false });
    // 1) espera um frame pintar a câmera "dentro" 2) manda a câmera sair (aí o CSS anima)
    agendar(() => set({ cena: "saindo" }), r ? 0 : 80);
    agendar(() => set({ cena: "mesa" }), r ? 20 : 80 + 2300);
  },

  puxarFio: () => {
    const { cena } = get();
    const r = semMovimento();
    if (cena === "noite") {
      tocar("fio"); // brincar com o fio de noite: só faz o "clique"
      return;
    }
    if (cena !== "mesa") return;
    tocar("fio");
    set({ cena: "noite", luz: false });
    agendar(() => {
      tocar("crtDesligar");
      set({ crt: "desligando" });
    }, r ? 0 : 350);
    agendar(() => set({ crt: "desligado" }), r ? 10 : 350 + 700);
    agendar(() => set({ escuro: true }), r ? 20 : 900);
    agendar(() => set({ fim: true }), r ? 30 : 2000);
  },

  acordar: () => {
    if (get().cena !== "noite") return;
    const r = semMovimento();
    tocar("fio");
    set({ cena: "acordando", fim: false, luz: true, escuro: false });
    agendar(() => {
      tocar("crtLigar");
      set({ crt: "ligando" });
    }, r ? 0 : 500);
    agendar(() => set({ crt: "ligado", cena: "voltando" }), r ? 10 : 1300);
    agendar(() => {
      set({ cena: "jogo" });
      bugue.dizer("acenar", "bomDia"); // de volta ao desktop: o Bugue te recebe
    }, r ? 20 : 1300 + 2300);
  },
}));
