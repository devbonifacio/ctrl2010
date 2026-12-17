"use client";

import { acharApp, type IdApp } from "@/content/desktop/icones";
import Avatar from "@/components/personagem/Avatar";
import Icone from "@/components/ui/Icone";
import BugueRosto from "@/components/bugue/BugueRosto";
import { bugue, useBugue } from "@/lib/bugue";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import IconeApp from "./IconeApp";
import styles from "./MenuIniciar.module.css";

// Coluna da esquerda: os programas. Coluna da direita: coisas "da pessoa".
const PROGRAMAS: IdApp[] = ["escola", "bugstudio", "explorador", "correio"];
const LUGARES: IdApp[] = ["progresso", "personagem", "painel"];

// Menu Iniciar estilo Windows 7. Quem decide se ele está aberto é a Taskbar;
// aqui só desenhamos e avisamos (aoFechar) quando o jogador escolhe algo.
export default function MenuIniciar({ aoFechar }: { aoFechar: () => void }) {
  const abrir = useSistema((s) => s.abrir);
  const pedirDormir = useSistema((s) => s.pedirDormir);
  const nome = useProgresso((s) => s.nome);
  const bugueEscondido = useBugue((s) => s.escondido);

  function abrirApp(id: IdApp) {
    tocar("clique");
    aoFechar();
    abrir(id);
  }

  function dormir() {
    tocar("clique");
    aoFechar();
    pedirDormir();
  }

  function item(id: IdApp) {
    return (
      <li key={id}>
        <button type="button" className={styles.item} onClick={() => abrirApp(id)}>
          <IconeApp id={id} tamanho={28} />
          <span>{acharApp(id).nome}</span>
        </button>
      </li>
    );
  }

  return (
    <div className={styles.menu} role="dialog" aria-label="Menu Iniciar">
      <div className={styles.programas}>
        <ul className={styles.lista}>{PROGRAMAS.map(item)}</ul>
      </div>

      <div className={styles.lugares}>
        <div className={styles.usuario}>
          <Avatar tamanho={54} />
          <strong className={styles.nome}>{nome || "Jogador"}</strong>
        </div>
        <ul className={styles.lista}>
          {LUGARES.map(item)}
          {/* Só aparece se o jogador escondeu o Bugue: é o caminho de volta */}
          {bugueEscondido && (
            <li>
              <button
                type="button"
                className={styles.item}
                onClick={() => {
                  tocar("clique");
                  aoFechar();
                  bugue.chamar();
                }}
              >
                <BugueRosto tamanho={28} />
                <span>Chamar o Bugue</span>
              </button>
            </li>
          )}
        </ul>
      </div>

      <footer className={styles.rodape}>
        <button type="button" className={styles.dormir} onClick={dormir}>
          <Icone nome="lua" tamanho={20} />
          Ir Dormir
        </button>
      </footer>
    </div>
  );
}
