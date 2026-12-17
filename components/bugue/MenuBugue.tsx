"use client";

import { useEffect } from "react";
import { bugue, useBugue } from "@/lib/bugue";
import { tocar } from "@/lib/sons";
import styles from "./MenuBugue.module.css";

// Menuzinho do botão direito, no estilo dos menus de contexto do sistema.
export default function MenuBugue({ x, y, aoFechar }: { x: number; y: number; aoFechar: () => void }) {
  const dormindo = useBugue((s) => s.dormindo);

  // Fecha com Esc ou clicando fora
  useEffect(() => {
    function aoClicarFora(e: PointerEvent) {
      if (!(e.target as HTMLElement).closest("[data-menu-bugue]")) aoFechar();
    }
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") aoFechar();
    }
    document.addEventListener("pointerdown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aoFechar]);

  function escolher(acao: () => void) {
    return () => {
      tocar("clique");
      aoFechar();
      acao();
    };
  }

  return (
    <ul className={styles.menu} style={{ left: x, top: y }} role="menu" aria-label="Menu do Bugue" data-menu-bugue>
      <li role="none">
        <button type="button" role="menuitem" autoFocus onClick={escolher(bugue.animar)}>
          Animar!
        </button>
      </li>
      <li role="none">
        <button type="button" role="menuitem" onClick={escolher(dormindo ? () => useBugue.getState().acordar() : bugue.dormir)}>
          {dormindo ? "Acordar o Bugue" : "Mandar dormir"}
        </button>
      </li>
      <li role="none" className={styles.separador} />
      <li role="none">
        <button type="button" role="menuitem" onClick={escolher(bugue.esconder)}>
          Esconder o Bugue
        </button>
      </li>
    </ul>
  );
}
