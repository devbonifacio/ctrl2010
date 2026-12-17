// Avisa quando o jogador sobe de nível (por lição ou por missão).
import { NIVEIS } from "@/content/progressao";
import { falaNivel } from "@/content/bugue";
import { bugue, contexto, useBugue } from "./bugue";
import { notificar } from "./notificacoes";
import { useProgresso } from "./progresso";
import { tocar } from "./sons";
import { infoNivel, xpDoEstado } from "./xp";

const nivelAtual = () => infoNivel(xpDoEstado(useProgresso.getState())).indice;

// Fica de olho no progresso. Ao ligar, só "memoriza" o nível de agora: abrir o jogo nunca dispara o aviso.
// Devolve a função que desliga (pro useEffect limpar).
export function ligarNivel(): () => void {
  let anterior = nivelAtual();

  return useProgresso.subscribe(() => {
    const agora = nivelAtual();
    if (agora > anterior) subiuDeNivel(agora);
    anterior = agora; // se o nível DESCEU (Novo Jogo), só atualiza a referência
  });
}

function subiuDeNivel(indice: number) {
  const titulo = NIVEIS[indice].titulo;
  notificar({ tipo: "nivel", titulo: "Você subiu de nível!", texto: `Nível ${indice + 1}: ${titulo}` });
  // o som espera um pouquinho pra não atropelar a fanfarra da missão
  setTimeout(() => tocar("conquista"), 900);
  // O Bugue comemora, a não ser que já esteja falando (ex: o balão do fim da missão, que já cita o nível)
  setTimeout(() => {
    if (!useBugue.getState().fala) bugue.fazer("comemorar", falaNivel(contexto(), titulo));
  }, 300);
}
