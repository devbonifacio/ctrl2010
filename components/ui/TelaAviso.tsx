import type { ReactNode } from "react";
import Icone from "./Icone";
import styles from "./TelaAviso.module.css";

// Uma telinha de aviso em tela cheia, no estilo cartoon do jogo.
// Serve pra 404, erro inesperado e aviso de "tela pequena demais".
// Sem "use client": é só visual, quem usa decide o que os botões fazem (children).
export default function TelaAviso({ titulo, texto, children }: { titulo: string; texto: string; children?: ReactNode }) {
  return (
    <main className={styles.tela} role="alert">
      <div className={styles.cartao}>
        <Icone nome="alerta" tamanho={64} />
        <h1 className={styles.titulo}>{titulo}</h1>
        <p className={styles.texto}>{texto}</p>
        {children && <div className={styles.botoes}>{children}</div>}
      </div>
    </main>
  );
}
