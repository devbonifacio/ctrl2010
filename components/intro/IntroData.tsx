"use client";

import { useEffect, useState } from "react";
import { iniciarAmbiente, pararAmbiente } from "@/lib/ambiente";
import { useSistema } from "@/lib/store";
import styles from "./Intro.module.css";

const SEMANA = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

// Tela preta com a data do dia em que o jogador entrou, mas no ano de 2010.
// Ex: se hoje é quarta, 16 de dezembro -> "Quarta-feira, 16 de Dezembro de 2010".
// O som de escritório toca de fundo e some com fade quando o desktop aparece.
export default function IntroData() {
  const irParaDesktop = useSistema((s) => s.irParaDesktop);
  const [hoje] = useState(() => new Date());

  useEffect(() => {
    iniciarAmbiente();
    return () => pararAmbiente(); // o fade-out continua tocando por cima do desktop
  }, []);

  // Duas linhas: o dia da semana em cima e a data (maior) embaixo
  const diaSemana = SEMANA[hoje.getDay()];
  const dataCompleta = `${hoje.getDate()} de ${MESES[hoje.getMonth()]} de 2010`;

  return (
    <div
      className={styles.tela}
      tabIndex={0}
      ref={(el) => el?.focus()}
      onClick={irParaDesktop} // clique ou tecla pula a intro
      onKeyDown={(e) => (e.key === "Enter" || e.key === " " || e.key === "Escape") && irParaDesktop()}
    >
      {/* A animação dura ~7s (aparece, segura, some); quando acaba, entra no desktop */}
      <div className={styles.data} onAnimationEnd={irParaDesktop}>
        <p className={styles.semana}>{diaSemana}</p>
        <p className={styles.dia}>{dataCompleta}</p>
      </div>
    </div>
  );
}
