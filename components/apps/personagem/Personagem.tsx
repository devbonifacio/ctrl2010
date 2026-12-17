"use client";

import { useState } from "react";
import { tocar } from "@/lib/sons";
import FalaBugue from "./FalaBugue";
import GradeOpcoes, { type Aba } from "./GradeOpcoes";
import PreviewPersonagem from "./PreviewPersonagem";
import styles from "./Personagem.module.css";
import grade from "./Grade.module.css";

const ABAS: { id: Aba; nome: string }[] = [
  { id: "genero", nome: "Gênero" },
  { id: "cabelo", nome: "Cabelo" },
  { id: "roupa", nome: "Roupa" },
  { id: "pele", nome: "Pele" },
];

// Janela "Personagem": preview à esquerda, abas + grade à direita, fala do Bugue embaixo.
// Tudo é salvo na hora (o store persiste no localStorage sozinho).
export default function Personagem() {
  const [aba, setAba] = useState<Aba>("genero");

  return (
    <div className={styles.app}>
      <PreviewPersonagem />

      <div className={styles.direita}>
        <div className={grade.abas} role="tablist" aria-label="Partes do personagem">
          {ABAS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              className={grade.aba}
              aria-selected={aba === a.id}
              onClick={() => {
                tocar("clique");
                setAba(a.id);
              }}
            >
              {a.nome}
            </button>
          ))}
        </div>
        <GradeOpcoes aba={aba} />
      </div>

      <FalaBugue />
    </div>
  );
}
