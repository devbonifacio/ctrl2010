// Lógica do sistema de dicas em 3 níveis (seção 10 do GDD). Só funções puras, sem React.
import type { Missao, Objetivo, Peca } from "@/content/missoes/tipos";
import { lerDocumento } from "./executar";

export const NIVEL_MAXIMO = 3;
// Quanto de XP cada nível custa (em %). O maior nível usado na missão é o que conta.
export const CUSTO_NIVEL: Record<number, number> = { 1: 10, 2: 25, 3: 50 };
export const BONUS_NA_RACA = 20; // % de XP extra de quem fez a missão sem nenhuma dica

export const chaveDica = (missaoId: string, objetivoId: string) => `${missaoId}.${objetivoId}`;

// Roda os testes dos objetivos no código ATUAL (sem executar nada: é a mesma cópia inerte do DOMParser)
export function objetivosPendentes(missao: Missao, codigo: string): Objetivo[] {
  const doc = lerDocumento(codigo);
  return missao.objetivos.filter((o) => {
    try {
      return !o.teste(doc);
    } catch {
      return true; // teste que quebra conta como "não passou"
    }
  });
}

// Desconto de XP da missão: pelo MAIOR nível usado em qualquer objetivo (0 = nenhuma dica)
export function descontoDaMissao(missao: Missao, dicas: Record<string, number>): number {
  const maior = Math.max(0, ...missao.objetivos.map((o) => dicas[chaveDica(missao.id, o.id)] ?? 0));
  return CUSTO_NIVEL[maior] ?? 0;
}

// ===== Texto fantasma =====
// Percorre as peças em ordem e acha a primeira que o jogador AINDA não digitou.
// A busca é sequencial: cada peça só vale se aparecer DEPOIS da anterior
// (assim o "Padaria do Zé" do <title> não conta como o texto do <h1>).
export function proximaPeca(pecas: Peca[], codigo: string): string | null {
  let pos = 0;
  for (const p of pecas) {
    const texto = typeof p === "string" ? p : p.texto;
    const resto = codigo.slice(pos);
    let achou: { indice: number; tamanho: number } | null = null;
    if (typeof p === "string") {
      const i = resto.indexOf(p);
      if (i >= 0) achou = { indice: i, tamanho: p.length };
    } else {
      const m = p.feito.exec(resto);
      if (m) achou = { indice: m.index, tamanho: m[0].length };
    }
    if (!achou) return texto;
    pos += achou.indice + achou.tamanho;
  }
  return null; // todas as peças já estão no código
}
