"use client";

import { useRef } from "react";
import { acharApp } from "@/content/desktop/icones";
import { useSistema, type Janela } from "@/lib/store";
import ConteudoApp from "@/components/apps/ConteudoApp";
import { tocar } from "@/lib/sons";
import IconeApp from "./IconeApp";
import styles from "./Window.module.css";

const ALTURA_TASKBAR = 40;
const ALTURA_TITULO = 30;

// Mantém um número dentro de um intervalo
function limitar(valor: number, min: number, max: number) {
  return Math.min(Math.max(valor, min), max);
}

export default function Window({ janela }: { janela: Janela }) {
  const app = acharApp(janela.id);
  const focada = useSistema((s) => s.focadaId === janela.id);
  const focar = useSistema((s) => s.focar);
  const fechar = useSistema((s) => s.fechar);
  const minimizar = useSistema((s) => s.minimizar);
  const alternarMaximizar = useSistema((s) => s.alternarMaximizar);
  const mover = useSistema((s) => s.mover);

  // Guarda a distância entre o mouse e o canto da janela enquanto arrasta.
  // useRef (e não useState) porque mudar isso não precisa redesenhar nada.
  const arrasto = useRef<{ dx: number; dy: number } | null>(null);

  function comecarArrasto(e: React.PointerEvent<HTMLDivElement>) {
    if (janela.maximizada || e.button !== 0) return; // maximizada não arrasta
    if ((e.target as HTMLElement).closest("button")) return; // clique nos botões não arrasta
    arrasto.current = { dx: e.clientX - janela.x, dy: e.clientY - janela.y };
    // "Captura" o mouse: mesmo que ele saia da barra de título, continuamos recebendo os eventos
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function arrastar(e: React.PointerEvent<HTMLDivElement>) {
    if (!arrasto.current) return;
    // Os limites impedem a janela de "fugir" da tela: sempre sobra um pedaço da barra de título pra agarrar
    const x = limitar(e.clientX - arrasto.current.dx, 100 - janela.largura, window.innerWidth - 100);
    const y = limitar(e.clientY - arrasto.current.dy, 0, window.innerHeight - ALTURA_TASKBAR - ALTURA_TITULO);
    mover(janela.id, x, y);
  }

  function soltar() {
    arrasto.current = null;
  }

  // Maximizada: ocupa a área toda (menos a barra de tarefas). Normal: usa x/y/tamanho guardados.
  const estilo = janela.maximizada
    ? { zIndex: janela.z }
    : { left: janela.x, top: janela.y, width: janela.largura, height: janela.altura, zIndex: janela.z };

  const classes = [
    styles.janela,
    focada ? styles.focada : "",
    janela.maximizada ? styles.maximizada : "",
    janela.minimizada ? styles.minimizada : "", // display:none, mas a janela continua "viva" (guarda o estado)
  ].join(" ");

  return (
    <section className={classes} style={estilo} onPointerDown={() => focar(janela.id)}>
      {/* Barra de título: arrasta a janela; duplo clique maximiza */}
      <div
        className={styles.titulo}
        onPointerDown={comecarArrasto}
        onPointerMove={arrastar}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onDoubleClick={() => alternarMaximizar(janela.id)}
      >
        <IconeApp id={janela.id} tamanho={18} />
        <span className={styles.nome}>{app.nome}</span>

        <div className={styles.botoes}>
          <button type="button" className={styles.botao} onClick={() => { tocar("clique"); minimizar(janela.id); }} aria-label="Minimizar">
            &#8211;
          </button>
          <button
            type="button"
            className={styles.botao}
            onClick={() => { tocar("clique"); alternarMaximizar(janela.id); }}
            aria-label={janela.maximizada ? "Restaurar" : "Maximizar"}
          >
            {janela.maximizada ? "❐" : "□"}
          </button>
          <button
            type="button"
            className={`${styles.botao} ${styles.fechar}`}
            onClick={() => { tocar("clique"); fechar(janela.id); }}
            aria-label="Fechar"
          >
            &#10005;
          </button>
        </div>
      </div>

      {/* Conteúdo: cada app tem o seu (veja components/apps/ConteudoApp.tsx) */}
      <div className={styles.conteudo}>
        <ConteudoApp id={janela.id} />
      </div>
    </section>
  );
}
