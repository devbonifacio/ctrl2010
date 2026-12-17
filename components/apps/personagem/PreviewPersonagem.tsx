"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Boneco from "@/components/personagem/Boneco";
import { g } from "@/lib/genero";
import { usePersonagem } from "@/lib/personagem";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import styles from "./Personagem.module.css";

// Lado esquerdo: boneco grande, saudação e o campo do nome.
export default function PreviewPersonagem() {
  const p = usePersonagem();
  const nome = useProgresso((s) => s.nome);
  const definirNome = useProgresso((s) => s.definirNome);

  // Rascunho: o jogador digita à vontade, mas o nome canônico só muda quando vale (2 a 16 letras)
  const [rascunho, setRascunho] = useState(nome);
  const [erro, setErro] = useState("");

  function confirmar(e?: FormEvent) {
    e?.preventDefault();
    const limpo = rascunho.trim().replace(/\s+/g, " ");
    if (limpo.length < 2) {
      tocar("erro");
      setErro("Mínimo 2 letras.");
      setRascunho(nome); // volta pro nome de antes
      return;
    }
    setErro("");
    setRascunho(limpo);
    if (limpo !== nome) {
      definirNome(limpo);
      tocar("conquista");
    }
  }

  return (
    <section className={styles.preview} aria-label="Seu personagem">
      <h2 className={styles.ola}>Olá, {g(p.genero, "programador", "programadora")}!</h2>
      <div className={styles.palco}>
        <Boneco {...p} titulo={`Seu personagem, ${nome}`} />
      </div>
      <div className={styles.pedestal} aria-hidden="true" />

      <form className={styles.nome} onSubmit={confirmar}>
        <label htmlFor="nome-personagem">Nome:</label>
        <input
          id="nome-personagem"
          value={rascunho}
          maxLength={16}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setRascunho(e.target.value)}
          onBlur={() => confirmar()} // sair do campo também confirma
        />
      </form>
      <p className={styles.erro} role="alert">
        {erro}
      </p>
    </section>
  );
}
