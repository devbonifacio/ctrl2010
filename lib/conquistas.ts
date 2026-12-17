// O "porteiro" das conquistas: qualquer parte do jogo chama conquistar("id") quando o jogador faz algo.
import { acharConquista } from "@/content/conquistas";
import { notificar } from "./notificacoes";
import { useProgresso } from "./progresso";
import { tocar } from "./sons";

// Desbloqueia a conquista UMA vez só: se já tinha, não faz nada (nem toca som).
export function conquistar(id: string) {
  const conquista = acharConquista(id);
  if (!conquista || !conquista.disponivel) return;
  if (useProgresso.getState().conquistas.includes(id)) return;

  useProgresso.getState().desbloquearConquista(id);
  tocar("conquista");
  notificar({ tipo: "conquista", titulo: "Conquista desbloqueada!", texto: conquista.titulo });
}

// Madrugador: jogou entre meia-noite e 5h da manhã (hora do computador do jogador)
export function verificarMadrugador(agora: Date = new Date()) {
  if (agora.getHours() < 5) conquistar("madrugador");
}
