// Formato de uma missão (seção 13 do GDD). Os campos de dicas e do Correio entram nas fases 6 e 7.

// Um objetivo é um teste simples: recebe o DOM da página que o jogador montou e diz se passou.
// Esse "documento" é uma cópia inerte (DOMParser): nada dele executa script.
export interface Objetivo {
  id: string;
  descricao: string; // aparece na lista de objetivos
  teste: (doc: Document) => boolean;
  dicas: DicasObjetivo; // o kit de dicas em 3 níveis deste objetivo (Fase 6)
}

// Uma "peça" do texto fantasma: o pedacinho que o Bugue mostra em cinza.
// `feito` (opcional) diz como saber que o jogador já digitou essa peça do jeito dele
// (ex: ele pode ter escolhido outro nome de arquivo no src da imagem).
export type Peca = string | { texto: string; feito: RegExp };

export interface DicasObjetivo {
  pista: string; // nível 1: um texto que ajuda sem entregar a resposta
  linha: (linhas: string[]) => number; // nível 2: qual linha (1, 2, 3...) o editor destaca
  fantasma: Peca[]; // nível 3: peças em ordem; o Bugue mostra UMA por vez (nunca a linha inteira)
}

// Um e-mail do cliente (o corpo é uma lista de parágrafos). "{nome}" vira o nome do jogador.
export interface TextoEmail {
  assunto: string;
  corpo: string[];
}

export interface Missao {
  id: string;
  titulo: string; // ex: "Página da Padaria do Zé"
  cliente: string;
  briefing: string; // o resumo do pedido, que aparece na lateral do BugStudio
  licoesNecessarias: string[]; // ids das lições que precisam estar feitas pro e-mail da missão chegar
  email: TextoEmail; // o e-mail com o pedido do cliente
  agradecimento: TextoEmail; // o e-mail que o cliente manda quando a missão é cumprida
  codigoInicial: string; // o que já vem no editor
  objetivos: Objetivo[];
  xp: number; // recompensa base (o XP de verdade entra na Fase 7)
  // Opcional: uma palavra que o jogador precisa ter pesquisado no Buscaí (ex: "jquery").
  // Nenhuma missão atual usa; vale pra missões que exigem uma tecnologia externa (Módulo 4).
  pesquisaNecessaria?: string;
}
