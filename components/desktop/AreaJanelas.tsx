"use client";

import { useSistema } from "@/lib/store";
import Window from "./Window";
import styles from "./AreaJanelas.module.css";

// A "mesa" onde as janelas vivem: tudo menos a barra de tarefas
export default function AreaJanelas() {
  const janelas = useSistema((s) => s.janelas);

  return (
    <div className={styles.area}>
      {janelas.map((janela) => (
        <Window key={janela.id} janela={janela} />
      ))}
    </div>
  );
}
