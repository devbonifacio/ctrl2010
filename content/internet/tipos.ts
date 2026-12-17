// Como um site fake é descrito. As páginas são DADOS: os componentes só sabem desenhar cada tipo de bloco.
// (Assim dá pra criar sites novos sem mexer em nenhum componente, e nada de HTML solto na tela.)

export type Link = { texto: string; endereco: string; resumo?: string };

export type Bloco =
  | { t: "titulo"; texto: string }
  | { t: "p"; texto: string }
  | { t: "lista"; itens: string[] }
  | { t: "codigo"; codigo: string } // bloco com botão "Copiar"
  | { t: "explica"; texto: string } // caixinha "O que esse código faz?"
  | { t: "links"; itens: Link[] }
  | { t: "destaque"; texto: string } // caixa chamativa (blog)
  // Fórum: a pergunta e as respostas têm blocos dentro
  | { t: "pergunta"; autor: string; votos: number; corpo: Bloco[] }
  | { t: "resposta"; autor: string; votos: number; aceita: boolean; corpo: Bloco[] };

export type PaginaSite = {
  titulo: string;
  blocos: Bloco[];
  popup?: boolean; // blog: abre um pop-up chato ao entrar
};

export type TemaSite = "forum" | "biblioteca" | "referencia" | "blog";

export type Site = {
  host: string;
  nome: string;
  slogan: string;
  tema: TemaSite;
  menu: Link[];
  paginas: Record<string, PaginaSite>; // chave = caminho depois do host ("" = página inicial)
};
