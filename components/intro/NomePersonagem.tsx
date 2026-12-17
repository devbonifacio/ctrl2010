"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { prepararAmbiente } from "@/lib/ambiente";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import styles from "./Intro.module.css";

// Tela preta onde o jogador escolhe o nome do personagem.
// Esse nome é canônico: fica no save e é usado pelos clientes e pelo Bugue.
export default function NomePersonagem() {
  const irParaIntro = useSistema((s) => s.irParaIntro);
  const irParaMenu = useSistema((s) => s.irParaMenu);
  const definirNome = useProgresso((s) => s.definirNome);

  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    campo.current?.focus();
    prepararAmbiente(); // já vai baixando o som da sala enquanto o jogador digita o nome
  }, []);

  function confirmar(e: FormEvent) {
    e.preventDefault();
    // Tira espaços das pontas e junta espaços repetidos
    const limpo = nome.trim().replace(/\s+/g, " ");
    if (limpo.length < 2) {
      tocar("erro");
      setErro("Digite pelo menos 2 letras.");
      return;
    }
    tocar("clique");
    definirNome(limpo);
    irParaIntro();
  }

  function aoTeclar(e: KeyboardEvent) {
    if (e.key === "Escape") irParaMenu(); // desistiu: volta pro menu
  }

  return (
    <div className={styles.tela} onKeyDown={aoTeclar}>
      <form className={styles.form} onSubmit={confirmar}>
        <h1 className={styles.titulo}>Qual é o seu nome?</h1>
        <p className={styles.texto}>
          Esse vai ser o nome do seu personagem. Os clientes e o Bugue vão te chamar por ele, então escolha com carinho.
        </p>
        <input
          ref={campo}
          className={styles.campo}
          value={nome}
          maxLength={16}
          onChange={(e) => {
            setNome(e.target.value);
            setErro("");
          }}
          placeholder="Seu nome"
          aria-label="Nome do personagem"
          autoComplete="off"
          spellCheck={false}
        />
        <p className={styles.erro} role="alert">
          {erro}
        </p>
        <button type="submit" className={styles.botao}>
          Começar
        </button>
        <p className={styles.dica}>Enter confirma · Esc volta pro menu</p>
      </form>
    </div>
  );
}
