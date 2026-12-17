"use client";

import { useEffect, useRef } from "react";
import { g } from "@/lib/genero";
import { usePersonagem } from "@/lib/personagem";
import { useProgresso } from "@/lib/progresso";
import { useQuarto } from "@/lib/quarto";
import styles from "./BoaNoite.module.css";

// Texto "Boa noite, {nome}!" + botão de acordar. Fica na tela (não no palco): sempre legível.
export default function BoaNoite() {
  const nome = useProgresso((s) => s.nome) || "Jogador";
  const genero = usePersonagem((s) => s.genero);
  const mostrar = useQuarto((s) => s.fim);
  const acordar = useQuarto((s) => s.acordar);
  const botao = useRef<HTMLButtonElement>(null);

  // Quando aparece, leva o foco pro botão (dá pra acordar só com Enter)
  useEffect(() => {
    if (mostrar) botao.current?.focus();
  }, [mostrar]);

  return (
    <div className={`${styles.fim} ${mostrar ? styles.on : ""}`} aria-hidden={!mostrar}>
      <h1>Boa noite, {nome}!</h1>
      <p>Bom descanso, {g(genero, "programador", "programadora")}. Amanhã tem mais código.</p>
      <button ref={botao} type="button" className={styles.botao} onClick={acordar} tabIndex={mostrar ? 0 : -1}>
        Acordar e ligar o PC
      </button>
    </div>
  );
}
