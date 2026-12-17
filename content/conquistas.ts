// Conquistas do jogo (seção 14 do GDD). Só os DADOS: quem desbloqueia é lib/conquistas.ts.

export interface Conquista {
  id: string;
  titulo: string;
  descricao: string; // como ganhar
  disponivel: boolean; // false = ainda não dá pra ganhar (depende de algo que chega depois no jogo)
}

export const CONQUISTAS: Conquista[] = [
  { id: "helloWorld", titulo: "Hello World!", descricao: "Executou o seu primeiro código no BugStudio.", disponivel: true },
  { id: "naRaca", titulo: "Na Raça", descricao: "Completou uma missão sem pedir nenhuma dica.", disponivel: true },
  { id: "madrugador", titulo: "Madrugador", descricao: "Jogou depois da meia-noite.", disponivel: true },
  // Estas duas vêm da internet fake (Fase 8): Buscaí e StackUnderflow
  { id: "pesquisador", titulo: "Pesquisador", descricao: "Usou o Buscaí pela primeira vez.", disponivel: true },
  {
    id: "ctrlcv",
    titulo: "Ctrl+C Ctrl+V Consciente",
    descricao: "Copiou do StackUnderflow e entendeu o que copiou.",
    disponivel: true,
  },
];

export function acharConquista(id: string): Conquista | undefined {
  return CONQUISTAS.find((c) => c.id === id);
}
