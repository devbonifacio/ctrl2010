"use client";

import { useEffect, useRef } from "react";
import { ANIMACOES, FPS, TAMANHO_FRAME, type Animacao } from "@/content/bugue";
import styles from "./BugueSprite.module.css";

type Props = {
  animacao: Animacao;
  rodada?: number; // muda a cada pedido: faz a mesma animação recomeçar do frame 0
  tamanho?: number; // px na tela (o frame original tem 128)
  aoTerminar?: () => void; // chamado quando uma animação SEM loop chega ao fim
};

// COMO FUNCIONA UMA SPRITE SHEET:
// O PNG é uma "tirinha" com os frames lado a lado (128x128 cada). A <div> tem o tamanho de UM frame
// e usa a tirinha de fundo. Mudando o `background-position`, a gente "desliza" a tirinha e a janelinha
// passa a mostrar o próximo frame. Trocar de frame 12x por segundo = animação (igual desenho animado!).
export default function BugueSprite({ animacao, rodada = 0, tamanho = 96, aoTerminar }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const callback = useRef(aoTerminar);
  useEffect(() => {
    callback.current = aoTerminar;
  });

  const { arquivo, frames, loop } = ANIMACOES[animacao];

  useEffect(() => {
    const div = el.current;
    if (!div) return;

    const mostrar = (frame: number) => {
      div.style.backgroundPositionX = `${-frame * tamanho}px`;
    };
    mostrar(0);

    // prefers-reduced-motion: só o primeiro frame, sem ficar trocando.
    // Animação sem loop ainda "termina" depois de um tempinho, pro Bugue voltar ao estado normal.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (loop) return;
      const t = setTimeout(() => callback.current?.(), 1500);
      return () => clearTimeout(t);
    }

    // requestAnimationFrame roda a cada "quadro" da tela (~60x/s). A gente só troca o frame da sprite
    // quando já passou 1/12 de segundo desde a última troca. (Medimos o tempo em vez de contar quadros,
    // porque assim a velocidade fica certa em monitores de 60, 120 ou 144 Hz.)
    const msPorFrame = 1000 / FPS;
    let inicio: number | null = null;
    let ultimoFrame = 0;
    let raf = 0;

    const passo = (agora: number) => {
      if (inicio === null) inicio = agora;
      const total = Math.floor((agora - inicio) / msPorFrame);

      if (loop) {
        const frame = total % frames;
        if (frame !== ultimoFrame) {
          ultimoFrame = frame;
          mostrar(frame);
        }
      } else if (total >= frames) {
        // Sem loop: toca uma vez, fica no último frame e avisa que acabou
        mostrar(frames - 1);
        callback.current?.();
        return; // para o loop de quadros
      } else if (total !== ultimoFrame) {
        ultimoFrame = total;
        mostrar(total);
      }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);

    // Ao trocar de animação (ou desmontar), cancela o loop antigo
    return () => cancelAnimationFrame(raf);
  }, [arquivo, frames, loop, rodada, tamanho]);

  return (
    <div
      ref={el}
      className={styles.sprite}
      aria-hidden="true"
      style={{
        width: tamanho,
        height: tamanho,
        backgroundImage: `url(/bugue/${arquivo})`,
        // a tirinha inteira, redimensionada na mesma proporção do frame
        backgroundSize: `${frames * tamanho}px ${tamanho}px`,
        // Reduzir um PNG de 128 pra 96 com `pixelated` deixa o serrilhado de GIF antigo (de propósito!)
        imageRendering: tamanho === TAMANHO_FRAME ? "auto" : "pixelated",
      }}
    />
  );
}
