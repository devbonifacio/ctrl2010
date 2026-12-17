"use client";

import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import styles from "./SemMissao.module.css";

// O que o BugStudio mostra quando nenhum cliente mandou missão ainda (faltam lições na Escola).
export default function SemMissao() {
  const abrir = useSistema((s) => s.abrir);

  return (
    <div className={styles.tela}>
      <h2 className={styles.titulo}>Nenhuma missão por aqui... ainda!</h2>
      <p>
        O BugStudio roda os projetos dos clientes. Os pedidos chegam por e-mail assim que você aprende o necessário na
        Escola.exe.
      </p>
      <button
        type="button"
        className={styles.botao}
        onClick={() => {
          tocar("clique");
          abrir("correio");
        }}
      >
        Abrir o Correio
      </button>
      <button
        type="button"
        className={styles.botao}
        onClick={() => {
          tocar("clique");
          abrir("escola");
        }}
      >
        Ir pra Escola.exe
      </button>
    </div>
  );
}
