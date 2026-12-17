import { useEffect, useRef } from "react";
import styles from "./SaidaConsole.module.css";

// Tipos de linha da saída. "sistema" = mensagens do compilador; os outros vêm do código do jogador.
export type TipoLinha = "sistema" | "ok" | "erro" | "aviso" | "log" | "alert";
export interface LinhaSaida {
  id: number;
  tipo: TipoLinha;
  texto: string;
}

export default function SaidaConsole({ linhas }: { linhas: LinhaSaida[] }) {
  const fim = useRef<HTMLDivElement>(null);

  // Sempre rola até a última mensagem
  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [linhas]);

  return (
    <div className={styles.console} role="log" aria-label="Saída do console">
      {linhas.length === 0 && <p className={styles.vazio}>Aperte Executar (ou Ctrl+Enter) para compilar.</p>}
      {linhas.map((l) => (
        <p key={l.id} className={`${styles.linha} ${styles[l.tipo]}`}>
          {l.tipo === "log" && "> "}
          {l.tipo === "alert" && "[alert] "}
          {l.texto}
        </p>
      ))}
      <div ref={fim} />
    </div>
  );
}
