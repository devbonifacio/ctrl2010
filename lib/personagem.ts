import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CABELO_PADRAO, type Genero, type IdCabelo, type IdRoupa } from "@/content/personagem";
import { CHAVE_PERSONAGEM } from "./save";

// Aparência do personagem. Persistida numa chave PRÓPRIA, separada do progresso.
// O NOME não fica aqui: ele é canônico e continua em useProgresso.nome (lib/progresso.ts).
interface EstadoPersonagem {
  genero: Genero;
  cabelo: IdCabelo;
  corCabelo: number; // posição em CORES_CABELO
  roupa: IdRoupa;
  pele: number; // posição em PELES
  definirGenero: (genero: Genero) => void;
  definirCabelo: (cabelo: IdCabelo) => void;
  definirCorCabelo: (cor: number) => void;
  definirRoupa: (roupa: IdRoupa) => void;
  definirPele: (pele: number) => void;
  reiniciar: () => void; // Novo Jogo: volta pro visual padrão
}

// Padrão: menino, cabelo curto, roupa arrumado, pele morena
const PADRAO = {
  genero: "m" as Genero,
  cabelo: "curto" as IdCabelo,
  corCabelo: 0,
  roupa: "arrumado" as IdRoupa,
  pele: 2,
};

export const usePersonagem = create<EstadoPersonagem>()(
  persist(
    (set) => ({
      ...PADRAO,
      // Trocar o gênero troca o cabelo junto (menino -> curto, menina -> longo).
      // Depois o jogador pode escolher outro cabelo normalmente.
      definirGenero: (genero) => set({ genero, cabelo: CABELO_PADRAO[genero] }),
      definirCabelo: (cabelo) => set({ cabelo }),
      definirCorCabelo: (corCabelo) => set({ corCabelo }),
      definirRoupa: (roupa) => set({ roupa }),
      definirPele: (pele) => set({ pele }),
      reiniciar: () => set(PADRAO),
    }),
    { name: CHAVE_PERSONAGEM },
  ),
);
