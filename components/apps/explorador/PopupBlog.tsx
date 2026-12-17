"use client";

import { useState } from "react";
import { tocar } from "@/lib/sons";
import styles from "./Sites.module.css";

// O pop-up chato dos blogs de 2010. Fecha no X. Se clicar no botão gigante, leva uma "lição".
export default function PopupBlog() {
  const [etapa, setEtapa] = useState<"aberto" | "pegadinha" | "fechado">("aberto");
  if (etapa === "fechado") return null;

  return (
    // O wrapper sticky tem altura 0: assim o pop-up acompanha a rolagem da página
    <div className={styles.popupFaixa}>
      <div className={styles.popup} role="dialog" aria-label="Aviso do blog">
        <button type="button" className={styles.popupX} onClick={() => setEtapa("fechado")} aria-label="Fechar aviso">
          X
        </button>
        {etapa === "aberto" ? (
          <>
            <h3>PARABÉNS!!!</h3>
            <p>Você é o visitante número 1.000.000!</p>
            <button
              type="button"
              className={styles.popupBotao}
              onClick={() => {
                tocar("erro");
                setEtapa("pegadinha");
              }}
            >
              CLIQUE AQUI E RESGATE SEU PRÊMIO
            </button>
          </>
        ) : (
          <>
            <h3>Pegadinha! :P</h3>
            <p>Não existe prêmio. Na internet de verdade, nunca clique em botões assim, tá?</p>
            <button type="button" className={styles.popupBotao} onClick={() => setEtapa("fechado")}>
              Entendi
            </button>
          </>
        )}
      </div>
    </div>
  );
}
