"use client";

import { useEffect, useState } from "react";
import styles from "./Clock.module.css";

export default function Clock() {
  // O relógio só aparece depois do boot (que exige um clique), então ele nunca é
  // renderizado no servidor. Por isso dá pra iniciar direto com a hora atual
  // sem risco de erro de hidratação.
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    // Atualiza a cada segundo (o minuto vira na hora certa)
    const timer = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(timer); // limpa o timer quando o componente sai da tela
  }, []);

  const hora = agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const data = agora.toLocaleDateString("pt-BR");

  return (
    <div className={styles.relogio} title={agora.toLocaleDateString("pt-BR", { dateStyle: "full" })}>
      <span>{hora}</span>
      <span>{data}</span>
    </div>
  );
}
