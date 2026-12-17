// Lista de todas as missões do jogo (na ordem em que chegam no Correio).
import { MISSAO_PADARIA } from "./padaria";
import { MISSAO_SALAO } from "./salao";
import type { Missao } from "./tipos";

export const MISSOES: Missao[] = [MISSAO_PADARIA, MISSAO_SALAO];

export function acharMissao(id: string): Missao | undefined {
  return MISSOES.find((m) => m.id === id);
}
