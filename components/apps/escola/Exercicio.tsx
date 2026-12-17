"use client";

import { useState } from "react";
import type { ClipboardEvent, DragEvent, KeyboardEvent } from "react";
import type { Licao } from "@/content/licoes/tipos";
import { bugue } from "@/lib/bugue";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import BugueRosto from "@/components/bugue/BugueRosto";
import Icone from "@/components/ui/Icone";
import PreviewHtml from "./PreviewHtml";
import styles from "./Exercicio.module.css";

// O "Agora você": o jogador DIGITA o código. Colar (Ctrl+V, menu do mouse, arrastar) é bloqueado.
// A checagem roda a cada letra, olhando só o texto digitado (nada é executado).
export default function Exercicio({ licao }: { licao: Licao }) {
  const { exercicio } = licao;
  const [codigo, setCodigo] = useState(exercicio.inicial);
  const concluida = useProgresso((s) => s.licoesConcluidas.includes(licao.id));
  const concluirLicao = useProgresso((s) => s.concluirLicao);

  // O Bugue (assistente da tela) dá a bronca. "essencial": explica a regra do jogo, então ele
  // aparece mesmo se o jogador tiver escondido ele.
  function bugueAvisa() {
    tocar("erro");
    bugue.dizer("parado", "colar", { essencial: true });
  }

  function aoDigitar(novo: string) {
    setCodigo(novo);
    // Se passou em todas as checagens pela primeira vez, a lição está concluída
    const passouTudo = exercicio.checagens.every((c) => c.teste(novo));
    if (passouTudo && !concluida) {
      concluirLicao(licao.id);
      tocar("conquista");
    }
  }

  // Três portas pro colar: atalho, evento de colar (menu do mouse) e soltar texto arrastado
  function aoTeclar(e: KeyboardEvent) {
    const colar = ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") || (e.shiftKey && e.key === "Insert");
    if (colar) {
      e.preventDefault();
      bugueAvisa();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      tocar("tecla");
    }
  }
  function aoColar(e: ClipboardEvent) {
    e.preventDefault();
    bugueAvisa();
  }
  function aoSoltar(e: DragEvent) {
    e.preventDefault();
    bugueAvisa();
  }

  return (
    <section className={styles.exercicio}>
      <h3>
        <BugueRosto tamanho={26} /> Agora você {concluida && <span className={styles.ok}>Concluída!</span>}</h3>
      <p>{exercicio.enunciado}</p>

      <div className={styles.area}>
        <textarea
          className={styles.editor}
          value={codigo}
          onChange={(e) => aoDigitar(e.target.value)}
          onKeyDown={aoTeclar}
          onPaste={aoColar}
          onDrop={aoSoltar}
          spellCheck={false}
          autoComplete="off"
          aria-label="Digite seu código aqui"
          placeholder="Digite o código aqui (colar é bloqueado)..."
        />
        <div className={styles.preview}>
          <PreviewHtml html={codigo} titulo="Resultado do seu código" />
        </div>
      </div>

      <ul className={styles.checagens}>
        {exercicio.checagens.map((c) => {
          const passou = c.teste(codigo);
          return (
            <li key={c.descricao} className={passou ? styles.passou : undefined}>
              <Icone nome={passou ? "check" : "vazio"} tamanho={16} /> {c.descricao}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
