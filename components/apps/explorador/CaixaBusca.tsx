"use client";

import { useState } from "react";
import Icone from "@/components/ui/Icone";
import styles from "./Explorador.module.css";

type Props = {
  valorInicial?: string;
  grande?: boolean; // na página inicial do Buscaí a caixa é maior
  aoPesquisar: (consulta: string) => void;
  aoTerSorte: (consulta: string) => void;
};

// A caixa de busca do Buscaí, com os botões "Pesquisar" e "Estou com sorte".
export default function CaixaBusca({ valorInicial = "", grande = false, aoPesquisar, aoTerSorte }: Props) {
  const [texto, setTexto] = useState(valorInicial);

  return (
    <form
      className={`${styles.caixaBusca} ${grande ? styles.caixaGrande : ""}`}
      onSubmit={(e) => {
        e.preventDefault(); // sem isso a página inteira recarregava ao apertar Enter
        aoPesquisar(texto);
      }}
    >
      <input
        className={styles.campoBusca}
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="O que você quer descobrir?"
        aria-label="Pesquisar no Buscaí"
        autoComplete="off"
        spellCheck={false}
      />
      <div className={styles.botoesBusca}>
        <button type="submit" className={styles.botaoBusca}>
          <Icone nome="lupa" tamanho={16} /> Pesquisar
        </button>
        <button type="button" className={styles.botaoBusca} onClick={() => aoTerSorte(texto)}>
          Estou com sorte
        </button>
      </div>
    </form>
  );
}
