// Regras de progressão (seção 14 do GDD): quanto XP vale cada coisa e quais são os níveis.
// Fica em content/ pra ajustar o equilíbrio do jogo sem mexer em componente.

export const XP_POR_LICAO = 10;

export interface Nivel {
  titulo: string; // títulos "da época"
  xpMinimo: number; // XP total pra chegar nesse nível
}

// Em ordem crescente. Os números são um chute inicial: a gente ajusta jogando.
export const NIVEIS: Nivel[] = [
  { titulo: "Estagiário", xpMinimo: 0 },
  { titulo: "Júnior", xpMinimo: 100 },
  { titulo: "Pleno", xpMinimo: 250 },
  { titulo: "Sênior", xpMinimo: 500 },
  { titulo: "Hacker de Lan House", xpMinimo: 900 },
];
