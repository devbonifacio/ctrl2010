"use client";

import { useEffect, useRef, useState } from "react";
import Icone from "@/components/ui/Icone";
import { acharApp } from "@/content/desktop/icones";
import { useSistema } from "@/lib/store";
import { tocar } from "@/lib/sons";
import BandejaSom from "./BandejaSom";
import Clock from "./Clock";
import IconeApp from "./IconeApp";
import MenuIniciar from "./MenuIniciar";
import styles from "./Taskbar.module.css";

export default function Taskbar() {
  const janelas = useSistema((s) => s.janelas);
  const focadaId = useSistema((s) => s.focadaId);
  const alternarPelaBarra = useSistema((s) => s.alternarPelaBarra);
  const pedirDormir = useSistema((s) => s.pedirDormir);

  // Menu Iniciar aberto/fechado. O "inicio" guarda o orb + o menu pra detectar clique FORA deles.
  const [menuAberto, setMenuAberto] = useState(false);
  const inicio = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuAberto) return;
    // Clique fora fecha (pointerdown pega mouse e toque)
    function aoClicarFora(e: PointerEvent) {
      if (!inicio.current?.contains(e.target as Node)) setMenuAberto(false);
    }
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuAberto(false);
    }
    document.addEventListener("pointerdown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [menuAberto]);

  return (
    <footer className={styles.barra}>
      <div ref={inicio} className={styles.inicio}>
        {menuAberto && <MenuIniciar aoFechar={() => setMenuAberto(false)} />}
        <button
          type="button"
          className={styles.orb}
          aria-label="Iniciar"
          aria-expanded={menuAberto}
          title="Iniciar"
          onClick={() => {
            tocar("clique");
            setMenuAberto((aberto) => !aberto);
          }}
        >
          <span className={styles.orbBrilho} />
          <span className={styles.orbTexto}>2010</span>
        </button>
      </div>

      {/* Um botão por janela aberta; o da janela ativa fica "apertado" */}
      <div className={styles.apps}>
        {janelas.map((janela) => {
          const ativa = focadaId === janela.id;
          return (
            <button
              key={janela.id}
              type="button"
              className={`${styles.appBotao} ${ativa ? styles.appAtivo : ""}`}
              onClick={() => {
                tocar("clique");
                alternarPelaBarra(janela.id);
              }}
            >
              <IconeApp id={janela.id} tamanho={20} />
              <span className={styles.appNome}>{acharApp(janela.id).nome}</span>
            </button>
          );
        })}
      </div>

      {/* Botão de dormir (a confirmação abre no Desktop) */}
      <button
        type="button"
        className={styles.dormir}
        title="Ir Dormir"
        onClick={() => {
          tocar("clique");
          pedirDormir();
        }}
      >
        <Icone nome="lua" tamanho={18} />
        <span>Ir Dormir</span>
      </button>

      {/* Bandeja do sistema: som + relógio */}
      <BandejaSom />
      <Clock />
    </footer>
  );
}
