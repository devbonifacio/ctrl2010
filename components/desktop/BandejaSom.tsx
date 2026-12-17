"use client";

import { useConfig } from "@/lib/config";
import { tocar } from "@/lib/sons";
import styles from "./BandejaSom.module.css";

// Ícone de alto-falante na bandeja (ao lado do relógio): clicar liga/desliga o mudo
export default function BandejaSom() {
  const mudo = useConfig((s) => s.mudo);
  const alternarMudo = useConfig((s) => s.alternarMudo);

  function clicar() {
    // O "tic" só toca com o som ligado: ao silenciar, tocamos ANTES de mudar;
    // ao reativar, tocamos DEPOIS (assim você ouve que voltou).
    if (mudo) {
      alternarMudo();
      tocar("clique");
    } else {
      tocar("clique");
      alternarMudo();
    }
  }

  return (
    <button
      type="button"
      className={styles.botao}
      onClick={clicar}
      aria-label={mudo ? "Ativar som" : "Silenciar"}
      title={mudo ? "Som desligado (clique para ativar)" : "Som ligado (clique para silenciar)"}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M3 9 H7 L12 4.5 V19.5 L7 15 H3 Z" fill="#fff" />
        {mudo ? (
          <path d="M15 9 L21 15 M21 9 L15 15" stroke="#ff7b6b" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path
            d="M15.5 8.5 Q18 12 15.5 15.5 M18 6 Q22.5 12 18 18"
            fill="none"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  );
}
