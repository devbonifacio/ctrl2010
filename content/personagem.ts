// Opções de personalização do personagem (aba Personagem do desktop).
// Fica em content/ porque é só DADO: pra adicionar um cabelo novo não precisa mexer em componente.

export type Genero = "m" | "f";

export type IdCabelo = "curto" | "topete" | "black" | "longo" | "coque";
export type IdRoupa = "lenhador" | "fazenda" | "terno" | "pijama" | "arrumado" | "desajeitado";

export const GENEROS: { id: Genero; nome: string }[] = [
  { id: "m", nome: "Menino" },
  { id: "f", nome: "Menina" },
];

export const CABELOS: { id: IdCabelo; nome: string }[] = [
  { id: "curto", nome: "Curto" },
  { id: "topete", nome: "Topete" },
  { id: "black", nome: "Black power" },
  { id: "longo", nome: "Longo" },
  { id: "coque", nome: "Coque" },
];

// 4 cores de cabelo (o personagem guarda só o NÚMERO da cor, a posição nesta lista)
export const CORES_CABELO: { nome: string; cor: string }[] = [
  { nome: "Preto", cor: "#1c1410" },
  { nome: "Castanho", cor: "#5a3418" },
  { nome: "Ruivo", cor: "#b57a2e" },
  { nome: "Loiro", cor: "#e8c06a" },
];

export const ROUPAS: { id: IdRoupa; nome: string }[] = [
  { id: "lenhador", nome: "Lenhador" },
  { id: "fazenda", nome: "Homem da fazenda" },
  { id: "terno", nome: "De terno" },
  { id: "pijama", nome: "Pijama" },
  { id: "arrumado", nome: "Arrumado" },
  { id: "desajeitado", nome: "Desajeitado" },
];

// 5 tons de pele (mesma ideia: o personagem guarda a posição na lista)
export const PELES: { nome: string; cor: string }[] = [
  { nome: "Clara", cor: "#f6d2b0" },
  { nome: "Média", cor: "#e0a878" },
  { nome: "Morena", cor: "#b97a4a" },
  { nome: "Morena escura", cor: "#8a5530" },
  { nome: "Negra", cor: "#5c3720" },
];

// Cabelo que vem junto quando o jogador troca de gênero (menino -> curto, menina -> longo)
export const CABELO_PADRAO: Record<Genero, IdCabelo> = { m: "curto", f: "longo" };
