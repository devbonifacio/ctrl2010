// Dados do Bugue: as animações (vêm do bugue.json dos sprites) e as FALAS.
// Fica em content/ porque é só conteúdo: pra mudar uma frase não precisa mexer em componente.
import type { Genero } from "@/content/personagem";
import { g } from "@/lib/genero";
import dados from "@/public/bugue/bugue.json";

// ===== Animações =====
export type Animacao = "parado" | "falar" | "acenar" | "dica" | "apontar" | "pensar" | "comemorar" | "tonto" | "dormir";

export type DadosAnimacao = { arquivo: string; frames: number; loop: boolean };

// O bugue.json é a "fonte da verdade": quantos frames cada folha tem, fps e se faz loop
export const ANIMACOES = dados.animacoes as Record<Animacao, DadosAnimacao>;
export const FPS: number = dados.fps; // 12
export const TAMANHO_FRAME: number = dados.tamanhoFrame; // 128 (px de cada frame na folha)
export const LISTA_ANIMACOES = Object.keys(ANIMACOES) as Animacao[];

// ===== Falas =====
// Cada fala é uma função: recebe o gênero e o nome do jogador e devolve o texto certinho
// (pronto/pronta, estiloso/estilosa...). O jogador é chamado pelo nome canônico.
export type Contexto = { genero: Genero; nome: string };
export type Fala = (c: Contexto) => string;

export const FALAS = {
  saudacao: ((c) => `Fala, ${c.nome}! ${g(c.genero, "Pronto", "Pronta")} pra codar hoje? :)`) as Fala,
  bomDia: ((c) => `Bom dia, ${c.nome}! Dormiu bem? Bora codar!`) as Fala,
  colar: (() => "Aqui é na raça, digita aí! :P") as Fala,
  pensando: ((c) => `Tá pensando, ${c.nome}? Sem pressa. Se travar, é só chamar!`) as Fala,
  erro: (() => "Opa, deu erro! Calma, todo dev passa por isso. Lê o console com atenção. o_O") as Fala,
  comemorar: ((c) => `Mandou bem, ${c.nome}! Missão cumprida! XD`) as Fala,
  dormiu: (() => "Zzz... (o Bugue cochilou)") as Fala,
  acordou: ((c) => `Opa, ${c.nome}! Voltou! Bora?`) as Fala,
};

// Falas que dependem de mais coisas além do nome e do gênero (XP ganho, título do nível)
export const falaMissaoCumprida = (c: Contexto, xp: number, nivelNovo?: string) =>
  `Mandou bem, ${c.nome}! Missão cumprida: +${xp} XP!` + (nivelNovo ? ` E você subiu pra ${nivelNovo}! XD` : " XD");

// Primeira vez que o jogador copia o código de uma resposta aceita do StackUnderflow
export const falaCopiouDoForum = (c: Contexto) =>
  `Copiou, ${c.nome}! Agora lê a caixinha "O que isso faz?" antes de colar. Copiar é ótimo quando você entende! :)`;

export const falaNivel = (c: Contexto, titulo: string) => `Subiu de nível, ${c.nome}! Agora você é ${titulo}! :D`;

// Frase aleatória do clique duplo
export const FRASES_MOTIVACAO: Fala[] = [
  (c) => `Você consegue, ${c.nome}! Um erro de cada vez.`,
  () => "Todo dev profissional já esqueceu de fechar uma tag. Sério!",
  (c) => `${g(c.genero, "Orgulhoso", "Orgulhosa")} de você, ${c.nome}! Continua assim.`,
  () => "Dica de ouro: lê a mensagem de erro. Ela quase sempre te diz onde olhar.",
  () => "Programar é igual a Lego: uma peça de cada vez. :)",
  (c) => `${g(c.genero, "Calmo", "Calma")}, ${c.nome}. Respira, toma um café e volta.`,
  () => "Digitar o código na mão é treino: seus dedos aprendem junto!",
  () => "Compilou de primeira? Desconfia. XD",
];
