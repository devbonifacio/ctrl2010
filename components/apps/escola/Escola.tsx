"use client";

import { useState } from "react";
import { MODULO_1 } from "@/content/licoes/modulo1";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import Avatar from "@/components/personagem/Avatar";
import Icone from "@/components/ui/Icone";
import LicaoView from "./LicaoView";
import styles from "./Escola.module.css";

// Escola.exe: lista de lições à esquerda, lição aberta à direita.
export default function Escola() {
  const concluidas = useProgresso((s) => s.licoesConcluidas);
  const nome = useProgresso((s) => s.nome);
  // Abre na primeira lição que ainda não foi feita (ou na última, se já fez tudo)
  const [atualId, setAtualId] = useState(
    () => (MODULO_1.licoes.find((l) => !concluidas.includes(l.id)) ?? MODULO_1.licoes[MODULO_1.licoes.length - 1]).id,
  );
  const atual = MODULO_1.licoes.find((l) => l.id === atualId) ?? MODULO_1.licoes[0];
  const feitas = MODULO_1.licoes.filter((l) => concluidas.includes(l.id)).length;

  return (
    <div className={styles.escola}>
      <nav className={styles.lista} aria-label="Lições">
        <p className={styles.modulo}>{MODULO_1.titulo}</p>
        {nome && (
          <p className={styles.aluno}>
            <Avatar tamanho={24} /> {nome}
          </p>
        )}
        <p className={styles.contagem}>
          {feitas} de {MODULO_1.licoes.length} lições
        </p>
        <div className={styles.barra}>
          <div className={styles.barraCheia} style={{ width: `${(feitas / MODULO_1.licoes.length) * 100}%` }} />
        </div>
        <ul>
          {MODULO_1.licoes.map((l) => (
            <li key={l.id}>
              <button
                className={`${styles.item} ${l.id === atual.id ? styles.ativo : ""}`}
                onClick={() => {
                  tocar("clique");
                  setAtualId(l.id);
                }}
              >
                <span className={styles.marca}><Icone nome={concluidas.includes(l.id) ? "check" : "vazio"} tamanho={16} /></span>
                {l.id} {l.titulo}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.conteudo}>
        <LicaoView licao={atual} />
      </div>
    </div>
  );
}
