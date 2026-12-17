// Ponto único de acesso ao save do jogo no localStorage.
// O conteúdo do progresso (lições feitas, XP...) é gravado nesta chave (ver lib/progresso.ts).
export const CHAVE_SAVE = "ctrl2010-progresso";
// A aparência do personagem fica em outra chave, mas faz parte do mesmo save
export const CHAVE_PERSONAGEM = "ctrl2010-personagem";
const CHAVE = CHAVE_SAVE;

// Existe progresso salvo? (o menu usa isso pra habilitar o "Continuar")
export function temProgresso(): boolean {
  return typeof window !== "undefined" && localStorage.getItem(CHAVE) !== null;
}

export function apagarProgresso() {
  localStorage.removeItem(CHAVE);
  localStorage.removeItem(CHAVE_PERSONAGEM);
}
