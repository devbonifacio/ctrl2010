"use client";

import { useConfig } from "@/lib/config";
import { tocar } from "@/lib/sons";
import styles from "./BotaoSomMenu.module.css";

// Botão Aero no canto inferior direito do menu: liga/desliga o som (música e efeitos).
// Usa o mesmo "mudo" do store que o ícone da barra de tarefas, então os dois ficam sempre iguais.
export default function BotaoSomMenu() {
  const mudo = useConfig((s) => s.mudo);
  const alternarMudo = useConfig((s) => s.alternarMudo);

  function clicar() {
    // mesmo truque da bandeja: o "tic" só toca com o som ligado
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
      title={mudo ? "Som desligado" : "Som ligado"}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M3 9 H7 L12 4.5 V19.5 L7 15 H3 Z" fill="#fff" />
        {mudo ? (
          <path d="M15 9 L21 15 M21 9 L15 15" stroke="#ff7b6b" strokeWidth="2.2" strokeLinecap="round" />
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
