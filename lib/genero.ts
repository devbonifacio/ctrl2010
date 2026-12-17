import type { Genero } from "@/content/personagem";

// Escolhe a palavra certa de acordo com o gênero do personagem.
// Exemplo:  g(genero, "programador", "programadora")
//   genero "m" -> "programador"   |   genero "f" -> "programadora"
// Nos componentes, pegue o gênero com: const genero = usePersonagem((s) => s.genero);
// Fora de componente (em funções comuns): usePersonagem.getState().genero
export function g(genero: Genero, masculino: string, feminino: string): string {
  return genero === "f" ? feminino : masculino;
}
