"use client";

import { useState } from "react";
import { prepararMusicaMenu } from "@/lib/musicaMenu";
import { precarregarBugue } from "@/lib/precarregarBugue";
import { iniciarAudio, tocar } from "@/lib/sons";
import styles from "./BootScreen.module.css";

type Props = {
  onTerminar: () => void;
};

export default function BootScreen({ onTerminar }: Props) {
  // false = esperando o clique | true = barra de carregamento rodando
  const [ligando, setLigando] = useState(false);

  // O clique do usuário é o que "libera" o áudio do navegador: sem ele, o som seria bloqueado.
  function ligar() {
    if (ligando) return;
    iniciarAudio();
    prepararMusicaMenu(); // já começa a baixar/decodificar a música do menu durante o boot
    precarregarBugue(); // baixa as 9 folhas do Bugue agora, pra não piscar quando ele aparecer
    tocar("boot");
    setLigando(true);
  }

  return (
    <div
      className={styles.tela}
      onClick={ligar}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ligar()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/ctrl2010-logo-v2.svg" alt="Ctrl+2010" className={styles.logo} />

      {ligando ? (
        // Barra estilo 2010: um bloco brilhante que fica correndo dentro da moldura.
        // Quando a animação de "entrada" acaba, chamamos onTerminar e vamos pro desktop.
        <div className={styles.barra} aria-label="Carregando">
          <div className={styles.corredor} onAnimationEnd={onTerminar}>
            <span className={styles.bloco} />
            <span className={styles.bloco} />
            <span className={styles.bloco} />
          </div>
        </div>
      ) : (
        <p className={styles.aviso}>Clique para ligar o computador</p>
      )}

      <p className={styles.rodape}>JanelaOS 7 · Aprenda. Digite. Compile.</p>
    </div>
  );
}
