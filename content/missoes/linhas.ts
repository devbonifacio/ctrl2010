// Ajudantes pra descobrir "qual linha do código" cada dica deve destacar.
// Todas recebem o código quebrado em linhas e devolvem o número da linha (começando em 1).

// Primeira linha que contém o trecho (sem ligar pra maiúsculas). Devolve 0 se não achar.
export function linhaDe(linhas: string[], trecho: string): number {
  const i = linhas.findIndex((l) => l.toLowerCase().includes(trecho.toLowerCase()));
  return i + 1;
}

// A linha logo antes do </body>: é onde o jogador costuma escrever o que falta.
export function fimDoBody(linhas: string[]): number {
  const fim = linhaDe(linhas, "</body>");
  return fim > 1 ? fim - 1 : Math.max(linhas.length, 1);
}
