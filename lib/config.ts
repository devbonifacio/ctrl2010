import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Tema = "claro" | "escuro";

type ConfigStore = {
  tema: Tema;
  volume: number; // 0 a 1
  mudo: boolean;

  definirTema: (tema: Tema) => void;
  definirVolume: (volume: number) => void;
  alternarMudo: () => void;
};

// Store separado só das configurações, porque ESTE a gente salva no localStorage.
// O store de janelas (lib/store.ts) não é salvo: ao recarregar, o computador "reinicia".
// `persist` faz o trabalho: grava a cada mudança e lê de volta quando a página abre.
export const useConfig = create<ConfigStore>()(
  persist(
    (set) => ({
      tema: "claro",
      volume: 0.7,
      mudo: false,

      definirTema: (tema) => set({ tema }),
      definirVolume: (volume) => set({ volume }),
      alternarMudo: () => set((s) => ({ mudo: !s.mudo })),
    }),
    { name: "ctrl2010-config" } // chave usada no localStorage
  )
);
