import type { ReactNode } from "react";
import styles from "./Grade.module.css";

// Um "bloco" clicável da grade: miniatura (ou amostra de cor) + nome da opção.
// aria-pressed deixa leitor de tela saber qual está escolhida.
export default function Opcao({
  selecionada,
  rotulo,
  aoEscolher,
  children,
}: {
  selecionada: boolean;
  rotulo: string;
  aoEscolher: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" className={styles.bloco} aria-pressed={selecionada} onClick={aoEscolher}>
      {children}
      <span className={styles.rotulo}>{rotulo}</span>
    </button>
  );
}
