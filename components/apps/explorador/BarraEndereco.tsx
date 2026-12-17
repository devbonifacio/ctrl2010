"use client";

import { useState } from "react";
import Icone from "@/components/ui/Icone";
import styles from "./Explorador.module.css";

type Props = {
  endereco: string;
  podeVoltar: boolean;
  podeAvancar: boolean;
  aoVoltar: () => void;
  aoAvancar: () => void;
  aoIrParaInicio: () => void;
  aoNavegar: (digitado: string) => void;
};

// A barra de cima do navegador: voltar, avançar, início e o endereço.
// O Explorador usa key={endereco} nela: quando a página muda, ela é recriada
// já mostrando o endereço novo (assim não precisa de useEffect pra sincronizar).
export default function BarraEndereco({ endereco, podeVoltar, podeAvancar, aoVoltar, aoAvancar, aoIrParaInicio, aoNavegar }: Props) {
  const [texto, setTexto] = useState(endereco);

  return (
    <div className={styles.barra}>
      <button type="button" className={styles.botaoNav} onClick={aoVoltar} disabled={!podeVoltar} aria-label="Voltar" title="Voltar">
        <Icone nome="voltar" tamanho={22} />
      </button>
      <button type="button" className={styles.botaoNav} onClick={aoAvancar} disabled={!podeAvancar} aria-label="Avançar" title="Avançar">
        <Icone nome="avancar" tamanho={22} />
      </button>
      <button type="button" className={styles.botaoNav} onClick={aoIrParaInicio} aria-label="Página inicial" title="Página inicial">
        <Icone nome="casa" tamanho={22} />
      </button>

      <form
        className={styles.formEndereco}
        onSubmit={(e) => {
          e.preventDefault();
          aoNavegar(texto);
        }}
      >
        <span className={styles.protocolo}>http://</span>
        <input
          className={styles.campoEndereco}
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onFocus={(e) => e.target.select()}
          aria-label="Endereço"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className={styles.botaoIr}>
          Ir
        </button>
      </form>
    </div>
  );
}
