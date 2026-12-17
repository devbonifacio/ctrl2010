"use client";

import { useState } from "react";
import { bugue, useBugue } from "@/lib/bugue";
import { useConfig, type Tema } from "@/lib/config";
import { apagarProgresso } from "@/lib/save";
import { tocar } from "@/lib/sons";
import styles from "./PainelControle.module.css";

export default function PainelControle() {
  const tema = useConfig((s) => s.tema);
  const volume = useConfig((s) => s.volume);
  const mudo = useConfig((s) => s.mudo);
  const definirTema = useConfig((s) => s.definirTema);
  const definirVolume = useConfig((s) => s.definirVolume);
  const alternarMudo = useConfig((s) => s.alternarMudo);

  const escondido = useBugue((s) => s.escondido);

  // Apagar é destrutivo: pedimos confirmação dentro da própria janela (sem alert() do navegador)
  const [confirmando, setConfirmando] = useState(false);

  function escolherTema(novo: Tema) {
    definirTema(novo);
    tocar("clique");
  }

  function confirmarApagar() {
    // Apaga o save e recarrega a página pra começar do zero (a lógica do save está em lib/save.ts)
    apagarProgresso();
    window.location.reload();
  }

  return (
    <div className={styles.painel}>
      <fieldset className={styles.grupo}>
        <legend>Aparência</legend>
        <label className={styles.opcao}>
          <input type="radio" name="tema" checked={tema === "claro"} onChange={() => escolherTema("claro")} />
          Tema claro (padrão)
        </label>
        <label className={styles.opcao}>
          <input type="radio" name="tema" checked={tema === "escuro"} onChange={() => escolherTema("escuro")} />
          Tema escuro
        </label>
      </fieldset>

      <fieldset className={styles.grupo}>
        <legend>Som</legend>
        <label className={styles.opcao}>
          Volume
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => definirVolume(Number(e.target.value) / 100)}
            onPointerUp={() => tocar("notificacao")} // ao soltar o controle, toca um som pra você ouvir o nível
            aria-label="Volume"
          />
          <span className={styles.valor}>{Math.round(volume * 100)}%</span>
        </label>
        <label className={styles.opcao}>
          <input type="checkbox" checked={mudo} onChange={alternarMudo} />
          Mudo
        </label>
      </fieldset>

      <fieldset className={styles.grupo}>
        <legend>Assistente</legend>
        <label className={styles.opcao}>
          <input
            type="checkbox"
            checked={!escondido}
            onChange={() => (escondido ? bugue.chamar() : bugue.esconder())}
          />
          Mostrar o Bugue na tela
        </label>
      </fieldset>

      <fieldset className={styles.grupo}>
        <legend>Dados</legend>
        {confirmando ? (
          <div className={styles.confirmar}>
            <span>Isso apaga todo o seu progresso. Tem certeza?</span>
            <button type="button" className={styles.botao} onClick={confirmarApagar}>
              Sim, apagar
            </button>
            <button type="button" className={styles.botao} onClick={() => setConfirmando(false)}>
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" className={styles.botao} onClick={() => setConfirmando(true)}>
            Apagar progresso...
          </button>
        )}
      </fieldset>
    </div>
  );
}
