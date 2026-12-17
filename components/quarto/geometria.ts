// A CONTA DA CÂMERA (leia com calma, é a parte mais legal da cena!)
//
// O quarto é desenhado num "palco" de tamanho fixo: 1600 x 900 unidades.
// A câmera é só um `transform: translate(...) scale(...)` aplicado nesse palco inteiro.
// Dois enquadramentos:
//
//  1) DENTRO do monitor: a tela do CRT tem que ocupar a janela do navegador INTEIRA,
//     pro jogador não perceber que o jogo "mudou". Se a tela do monitor tem largura `telaW`
//     (em unidades do palco) e a janela tem largura `W` (em pixels), então o zoom é
//         escala = W / telaW
//     E pra a tela ficar no canto da janela, a gente puxa o palco pra cima/esquerda:
//         translate(-telaX * escala, -telaY * escala)
//     (telaX/telaY = onde está o canto da tela dentro do palco).
//
//  2) FORA, vendo o quarto todo: é só caber o palco inteiro na janela, centralizado:
//         escala = min(W / 1600, H / 900)
//
// A animação de ~2s é o navegador "interpolando" de um translate+scale pro outro (CSS transition).
// Como os dois enquadramentos usam as MESMAS funções (translate e scale, nessa ordem), ele consegue.

export const PALCO_W = 1600;
export const PALCO_H = 900;

// Centro da tela do monitor no palco e o espaço máximo que ela pode ocupar (4:3, como um CRT)
const CENTRO_X = 800;
const CENTRO_Y = 314;
const MAX_W = 384;
const MAX_H = 288;

export type Medidas = {
  // tela do monitor, em unidades do palco
  telaX: number;
  telaY: number;
  telaW: number;
  telaH: number;
};

// A tela do monitor tem o MESMO formato (proporção) da janela do navegador.
// Assim, quando a câmera chega "dentro", o jogo preenche a janela certinho, sem barras.
export function medirTela(W: number, H: number): Medidas {
  const proporcao = W / H;
  const telaW = Math.min(MAX_W, MAX_H * proporcao);
  const telaH = telaW / proporcao;
  return { telaX: CENTRO_X - telaW / 2, telaY: CENTRO_Y - telaH / 2, telaW, telaH };
}

// Enquadramento 1: a tela do monitor preenche a janela
export function cameraDentro(W: number, H: number): string {
  const { telaX, telaY, telaW } = medirTela(W, H);
  const escala = W / telaW;
  return `translate(${-telaX * escala}px, ${-telaY * escala}px) scale(${escala})`;
}

// Enquadramento 2: o quarto inteiro cabe na janela (com barras escuras se a janela não for 16:9)
export function cameraFora(W: number, H: number): { transform: string; escala: number } {
  const escala = Math.min(W / PALCO_W, H / PALCO_H);
  const x = (W - PALCO_W * escala) / 2;
  const y = (H - PALCO_H * escala) / 2;
  return { transform: `translate(${x}px, ${y}px) scale(${escala})`, escala };
}
