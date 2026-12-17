// O histórico do Explorador (botões voltar/avançar).
// São só funções puras: recebem o histórico e devolvem um novo. O componente guarda isso num useState,
// então toda vez que a janela abre, o histórico começa do zero (sempre no Buscaí).

export type Historico = { paginas: string[]; posicao: number };

export function novoHistorico(inicio: string): Historico {
  return { paginas: [inicio], posicao: 0 };
}

export const enderecoAtual = (h: Historico) => h.paginas[h.posicao];
export const podeVoltar = (h: Historico) => h.posicao > 0;
export const podeAvancar = (h: Historico) => h.posicao < h.paginas.length - 1;

// Ir pra uma página nova apaga o "futuro" (igual a um navegador de verdade)
export function irPara(h: Historico, endereco: string): Historico {
  if (endereco === enderecoAtual(h)) return h; // já está aqui: não duplica
  return { paginas: [...h.paginas.slice(0, h.posicao + 1), endereco], posicao: h.posicao + 1 };
}

export function voltar(h: Historico): Historico {
  return podeVoltar(h) ? { ...h, posicao: h.posicao - 1 } : h;
}

export function avancar(h: Historico): Historico {
  return podeAvancar(h) ? { ...h, posicao: h.posicao + 1 } : h;
}
