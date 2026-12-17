// Contas de XP e nível. Só funções puras (sem React), fáceis de testar.
import { NIVEIS, XP_POR_LICAO } from "@/content/progressao";
import { acharMissao } from "@/content/missoes";
import type { Missao } from "@/content/missoes/tipos";
import { BONUS_NA_RACA, descontoDaMissao } from "./dicas";

// XP que a missão rende: o XP base com o desconto das dicas ou o bônus "Na Raça" (sem nenhuma dica)
export function calcularXpMissao(missao: Missao, dicas: Record<string, number>): number {
  const desconto = descontoDaMissao(missao, dicas);
  const fator = desconto === 0 ? 1 + BONUS_NA_RACA / 100 : 1 - desconto / 100;
  return Math.round(missao.xp * fator);
}

// XP total = lições + missões. É CALCULADO do que foi concluído (não existe um número "xp" solto
// que possa ficar desencontrado do resto). O XP de cada missão fica fixado na hora em que ela é concluída;
// missões concluídas antes do sistema de XP existir valem o XP base.
export function xpTotal(licoes: number, missoesConcluidas: string[], xpMissoes: Record<string, number>): number {
  const dasMissoes = missoesConcluidas.reduce((soma, id) => soma + (xpMissoes[id] ?? acharMissao(id)?.xp ?? 0), 0);
  return licoes * XP_POR_LICAO + dasMissoes;
}

// Atalho: XP total a partir do estado do progresso (o que o store guarda)
export function xpDoEstado(s: { licoesConcluidas: string[]; missoesConcluidas: string[]; xpMissoes: Record<string, number> }): number {
  return xpTotal(s.licoesConcluidas.length, s.missoesConcluidas, s.xpMissoes);
}

export interface InfoNivel {
  indice: number;
  titulo: string;
  xpDoNivel: number; // XP que você já tem DENTRO deste nível
  xpParaProximo: number | null; // quanto este nível tem de largura (null = nível máximo)
  proximoTitulo: string | null;
}

export function infoNivel(xp: number): InfoNivel {
  let indice = 0;
  NIVEIS.forEach((n, i) => {
    if (xp >= n.xpMinimo) indice = i;
  });
  const atual = NIVEIS[indice];
  const proximo = NIVEIS[indice + 1];
  return {
    indice,
    titulo: atual.titulo,
    xpDoNivel: xp - atual.xpMinimo,
    xpParaProximo: proximo ? proximo.xpMinimo - atual.xpMinimo : null,
    proximoTitulo: proximo?.titulo ?? null,
  };
}
