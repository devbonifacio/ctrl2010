"use client";

import { useEffect } from "react";
import styles from "./DialogoMenu.module.css";

type Props = {
  titulo: string;
  onFechar: () => void;
  children: React.ReactNode;
};

// Janelinha estilo Aero que abre por cima do menu (Opções, Manual, Créditos, confirmações)
export default function DialogoMenu({ titulo, onFechar, children }: Props) {
  // Esc fecha o diálogo
  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [onFechar]);

  return (
    // Clicar no fundo escurecido também fecha
    <div className={styles.fundo} onClick={onFechar}>
      <section
        className={styles.janela}
        role="dialog"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()} // clique dentro da janela não fecha
      >
        <header className={styles.titulo}>
          <span className={styles.nome}>{titulo}</span>
          <button type="button" className={styles.fechar} onClick={onFechar} aria-label="Fechar">
            &#10005;
          </button>
        </header>
        <div className={styles.conteudo}>{children}</div>
      </section>
    </div>
  );
}
