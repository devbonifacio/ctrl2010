// Dados dos apps do desktop (seção 6 do GDD).
// Fica separado dos componentes: pra mexer no conteúdo, não precisa mexer no visual.

export type IdApp =
  | "escola"
  | "bugstudio"
  | "explorador"
  | "correio"
  | "progresso"
  | "personagem"
  | "painel";

export type IconeDesktop = {
  id: IdApp;
  nome: string; // aparece no ícone, na barra de título e na barra de tarefas
  largura: number; // tamanho inicial da janela (px)
  altura: number;
};

export const ICONES_DESKTOP: IconeDesktop[] = [
  { id: "escola", nome: "Escola.exe", largura: 760, altura: 500 },
  { id: "bugstudio", nome: "BugStudio 2010", largura: 960, altura: 600 },
  { id: "explorador", nome: "Explorador", largura: 780, altura: 520 },
  { id: "correio", nome: "Correio", largura: 780, altura: 500 },
  { id: "progresso", nome: "Meu Progresso", largura: 540, altura: 560 },
  { id: "personagem", nome: "Personagem", largura: 720, altura: 500 },
  { id: "painel", nome: "Painel de Controle", largura: 480, altura: 380 },
];

// Acha os dados de um app pelo id
export function acharApp(id: IdApp): IconeDesktop {
  return ICONES_DESKTOP.find((app) => app.id === id)!;
}
