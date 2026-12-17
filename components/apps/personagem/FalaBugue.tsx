"use client";

import BugueRosto from "@/components/bugue/BugueRosto";
import { usePersonagem } from "@/lib/personagem";
import { g } from "@/lib/genero";
import styles from "./Personagem.module.css";

// Balão de fala do Bugue. O texto concorda com o gênero do personagem (helper g).
export default function FalaBugue() {
  const genero = usePersonagem((s) => s.genero);

  return (
    <p className={styles.fala}>
      <BugueRosto tamanho={36} />
      <span>
        <strong>Bugue:</strong> {g(genero, "Ficou estiloso demais!", "Ficou estilosa demais!")}{" "}
        {g(genero, "Pronto", "Pronta")} pra codar? :)
      </span>
    </p>
  );
}
