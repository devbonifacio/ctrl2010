"use client";

import { useState } from "react";
import { copiarTexto } from "@/lib/pesquisa";
import styles from "./Sites.module.css";

type Props = {
  codigo: string;
  aoCopiar: () => void; // avisa o jogo que o jogador copiou (som, conquista...)
};

// Um pedaço de código com o botão "Copiar". Também vale copiar na mão (selecionar + Ctrl+C).
export default function BlocoCodigo({ codigo, aoCopiar }: Props) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    if (!(await copiarTexto(codigo))) return;
    aoCopiar();
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  }

  return (
    <div className={styles.codigoCaixa}>
      <button type="button" className={styles.botaoCopiar} onClick={copiar}>
        {copiado ? "Copiado!" : "Copiar"}
      </button>
      {/* onCopy pega o Ctrl+C feito na mão em cima do código */}
      <pre className={styles.codigo} onCopy={aoCopiar}>
        <code>{codigo}</code>
      </pre>
    </div>
  );
}
