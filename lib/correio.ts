// Lógica do Correio: quais e-mails existem, quando cada um "chega" e qual missão o BugStudio mostra.
import { EMAIL_BOAS_VINDAS, ID_BOAS_VINDAS, type Email } from "@/content/correio";
import { MISSOES } from "@/content/missoes";
import type { Missao } from "@/content/missoes/tipos";
import { bugue } from "./bugue";
import { notificar } from "./notificacoes";
import { useProgresso } from "./progresso";
import { tocar } from "./sons";

// Todos os e-mails que o jogo pode ter, na ordem em que podem chegar
export const TODOS_EMAILS: Email[] = [
  EMAIL_BOAS_VINDAS,
  ...MISSOES.flatMap((m): Email[] => [
    { id: `missao:${m.id}`, de: m.cliente, assunto: m.email.assunto, corpo: m.email.corpo, missaoId: m.id },
    { id: `fim:${m.id}`, de: m.cliente, assunto: m.agradecimento.assunto, corpo: m.agradecimento.corpo },
  ]),
];

export function acharEmail(id: string): Email | undefined {
  return TODOS_EMAILS.find((e) => e.id === id);
}

// A missão está liberada quando TODAS as lições necessárias foram concluídas
export function missaoLiberada(missao: Missao, licoes: string[]): boolean {
  return missao.licoesNecessarias.every((id) => licoes.includes(id));
}

// Este e-mail já deveria estar na caixa de entrada?
function deveChegar(email: Email, licoes: string[], missoesFeitas: string[]): boolean {
  if (email.id === ID_BOAS_VINDAS) return true;
  const [tipo, missaoId] = email.id.split(":");
  const missao = MISSOES.find((m) => m.id === missaoId);
  if (!missao) return false;
  if (tipo === "missao") return missaoLiberada(missao, licoes);
  return missoesFeitas.includes(missaoId); // "fim": o cliente agradece depois da missão cumprida
}

// Confere o progresso e entrega os e-mails que faltam. Chamado ao abrir o desktop e a cada mudança de progresso.
export function verificarCorreio() {
  const { licoesConcluidas, missoesConcluidas, emailsRecebidos, receberEmail } = useProgresso.getState();

  for (const email of TODOS_EMAILS) {
    if (emailsRecebidos.includes(email.id) || !deveChegar(email, licoesConcluidas, missoesConcluidas)) continue;
    receberEmail(email.id);

    if (email.id === ID_BOAS_VINDAS) continue; // o de boas-vindas chega quietinho
    // Pedido de uma missão que o jogador JÁ fez (save antigo): chega, mas sem fazer barulho
    if (email.missaoId && missoesConcluidas.includes(email.missaoId)) continue;

    tocar("notificacao");
    notificar({ tipo: "email", titulo: `Novo e-mail de ${email.de}`, texto: email.assunto });
    if (email.missaoId) bugue.fazer("acenar", "Chegou e-mail de cliente novo! Dá uma olhada no Correio. :)");
  }
}

// Liga o Correio ao progresso: toda vez que uma lição ou missão é concluída, confere se chegou e-mail novo.
// Devolve a função que desliga (pro useEffect limpar).
export function ligarCorreio(): () => void {
  verificarCorreio();
  return useProgresso.subscribe(verificarCorreio);
}

// Quantos e-mails ainda não foram abertos (o número vermelho no ícone)
export function contarNaoLidos(recebidos: string[], lidos: string[]): number {
  return recebidos.filter((id) => !lidos.includes(id)).length;
}

// Qual missão o BugStudio mostra: a que o jogador aceitou no Correio; se nunca aceitou nenhuma,
// a primeira liberada que ele ainda não fez (ou a primeira liberada). Sem nenhuma liberada: undefined.
export function missaoParaBugStudio(ativa: string | null, licoes: string[], feitas: string[]): Missao | undefined {
  const escolhida = MISSOES.find((m) => m.id === ativa);
  if (escolhida) return escolhida;
  const liberadas = MISSOES.filter((m) => missaoLiberada(m, licoes));
  return liberadas.find((m) => !feitas.includes(m.id)) ?? liberadas[0];
}
