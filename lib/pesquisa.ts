// O que acontece no jogo quando o jogador PESQUISA ou COPIA na internet fake.
import { falaCopiouDoForum } from "@/content/bugue";
import type { Missao } from "@/content/missoes/tipos";
import { bugue, contexto } from "./bugue";
import { conquistar } from "./conquistas";
import { normalizar } from "./internet";
import { useProgresso } from "./progresso";
import { tocar } from "./sons";

// Chamado quando o jogador faz uma busca no Buscaí (caixa de busca, "Estou com sorte" ou barra de endereço).
export function registrarPesquisa(consulta: string) {
  const limpa = normalizar(consulta).trim();
  if (!limpa) return;
  useProgresso.getState().registrarPesquisa(limpa);
  conquistar("pesquisador"); // só desbloqueia na 1ª vez
}

// A missão pede uma pesquisa (ex: "jquery") e o jogador já buscou isso? (gancho pro Módulo 4)
export function jaPesquisou(missao: Missao): boolean {
  if (!missao.pesquisaNecessaria) return true;
  const termo = normalizar(missao.pesquisaNecessaria);
  return (useProgresso.getState().pesquisas ?? []).some((p) => p.includes(termo));
}

// Chamado quando o jogador copia um bloco de código.
// `deRespostaAceita` = o código estava numa resposta ✔ do StackUnderflow (com a explicação logo abaixo).
export function registrarCopia(deRespostaAceita: boolean) {
  tocar("plim");
  if (!deRespostaAceita) return;
  const primeira = !useProgresso.getState().conquistas.includes("ctrlcv");
  conquistar("ctrlcv");
  // O Bugue só comenta na primeira vez, pra não virar chato
  if (primeira) bugue.fazer("apontar", falaCopiouDoForum(contexto()));
}

// Copia o texto pra área de transferência (o Ctrl+V do BugStudio cola daqui).
export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Plano B: alguns navegadores só deixam copiar via um textarea escondido
    const area = document.createElement("textarea");
    area.value = texto;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const deuCerto = document.execCommand("copy");
    area.remove();
    return deuCerto;
  }
}
