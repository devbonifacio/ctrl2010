"use client";

import { useEffect, useState } from "react";
import { useBugue, type FalaAtual } from "@/lib/bugue";
import { tocar } from "@/lib/sons";
import styles from "./BalaoBugue.module.css";

const MS_POR_LETRA = 28; // velocidade da "digitação"

// Balão de dica dos assistentes de 2001: amarelo-claro, borda preta fina e um "rabinho" pro Bugue.
// O texto aparece letra por letra. Use key={fala.id} ao renderizar: nova fala = componente novo,
// e a contagem de letras recomeça do zero sem precisar de efeito pra "resetar".
export default function BalaoBugue({ fala, lado }: { fala: FalaAtual; lado: "direita" | "esquerda" }) {
  const terminouDigitar = useBugue((s) => s.terminouDigitar);
  const fecharFala = useBugue((s) => s.fecharFala);

  const [reduzir] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [letras, setLetras] = useState(0);
  const pronto = reduzir || letras >= fala.texto.length;

  // Digitação: a cada MS_POR_LETRA mostra mais uma letra e, a cada 3, um "blip" baixinho
  useEffect(() => {
    if (reduzir) return;
    let n = 0;
    const timer = setInterval(() => {
      n++;
      setLetras(n);
      if (n % 3 === 0 && fala.texto[n - 1] !== " ") tocar("bugue");
      if (n >= fala.texto.length) clearInterval(timer);
    }, MS_POR_LETRA);
    return () => clearInterval(timer);
  }, [fala.texto, reduzir]);

  // Quando acaba de digitar: a boca do Bugue para, e começa a contagem pro balão sumir sozinho
  useEffect(() => {
    if (!pronto) return;
    terminouDigitar();
    const espera = fala.duracao ?? (fala.botoes.length ? 15000 : 3500 + fala.texto.length * 45);
    const t = setTimeout(fecharFala, espera);
    return () => clearTimeout(t);
  }, [pronto, fala, terminouDigitar, fecharFala]);

  return (
    <div className={`${styles.balao} ${lado === "direita" ? styles.paraDireita : styles.paraEsquerda}`}>
      <button type="button" className={styles.fechar} onClick={fecharFala} aria-label="Fechar balão do Bugue">
        &#10005;
      </button>

      {/* leitor de tela lê o texto INTEIRO de uma vez; o texto que "digita" fica escondido dele */}
      <span className={styles.soLeitor} role="status">
        {fala.texto}
      </span>
      <p className={styles.texto} aria-hidden="true">
        <strong>Bugue:</strong> {reduzir ? fala.texto : fala.texto.slice(0, letras)}
      </p>

      {fala.botoes.length > 0 && pronto && (
        <div className={styles.botoes}>
          {fala.botoes.map((b) => (
            <button
              key={b.rotulo}
              type="button"
              className={styles.botao}
              onClick={() => {
                tocar("clique");
                fecharFala();
                b.acao?.();
              }}
            >
              {b.rotulo}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
