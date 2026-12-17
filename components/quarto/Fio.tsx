"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import styles from "./Fio.module.css";

// O fio do abajur. Dá pra puxar de 3 jeitos (acessibilidade!):
//   1. clicando  2. arrastando pra baixo  3. com Enter ou Espaço (ele recebe foco).
export default function Fio({
  focar,
  escala,
  aoPuxar,
}: {
  focar: boolean; // true quando é a hora de puxar: leva o foco do teclado pro fio
  escala: number; // zoom atual da câmera (o arraste é medido em pixels da tela, o fio vive no palco)
  aoPuxar: () => void;
}) {
  const el = useRef<HTMLDivElement>(null);
  const inicioY = useRef<number | null>(null);

  useEffect(() => {
    if (focar) el.current?.focus();
  }, [focar]);

  function descer(e: PointerEvent) {
    inicioY.current = e.clientY;
    el.current?.setPointerCapture(e.pointerId); // continua recebendo o mouse mesmo fora do fio
  }

  function mover(e: PointerEvent) {
    if (inicioY.current === null || !el.current) return;
    // limita o arraste a 60 unidades do palco; divide pela escala pra converter px de tela em unidades
    const dy = Math.max(0, Math.min(60, (e.clientY - inicioY.current) / escala));
    el.current.style.transform = `translateY(${dy}px)`;
  }

  function soltar() {
    inicioY.current = null;
    puxar();
  }

  function puxar() {
    // "Sacudida" do fio: desce, passa um pouco e volta (Web Animations API)
    el.current?.animate(
      [
        { transform: el.current.style.transform || "translateY(0)" },
        { transform: "translateY(46px)" },
        { transform: "translateY(-6px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 450, easing: "ease-out" },
    );
    if (el.current) el.current.style.transform = "";
    aoPuxar();
  }

  function aoTeclar(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      puxar();
    }
  }

  return (
    <div
      ref={el}
      className={styles.fio}
      tabIndex={0}
      role="button"
      aria-label="Puxar o fio do abajur"
      onPointerDown={descer}
      onPointerMove={mover}
      onPointerUp={soltar}
      onKeyDown={aoTeclar}
    >
      <div className={styles.linha} />
      <div className={styles.bolinha} />
    </div>
  );
}
