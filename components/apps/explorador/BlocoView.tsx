"use client";

import Icone from "@/components/ui/Icone";
import type { Bloco } from "@/content/internet/tipos";
import BlocoCodigo from "./BlocoCodigo";
import styles from "./Sites.module.css";

type Props = {
  bloco: Bloco;
  dentroDeRespostaAceita?: boolean; // o código copiado daqui rende a conquista Ctrl+C Ctrl+V Consciente
  aoIr: (endereco: string) => void;
  aoCopiar: (deRespostaAceita: boolean) => void;
};

// Desenha UM bloco de uma página fake. Pergunta e resposta têm blocos dentro, então ele chama a si mesmo.
export default function BlocoView({ bloco, dentroDeRespostaAceita = false, aoIr, aoCopiar }: Props) {
  const filhos = (corpo: Bloco[], aceita: boolean) =>
    corpo.map((b, i) => <BlocoView key={i} bloco={b} dentroDeRespostaAceita={aceita} aoIr={aoIr} aoCopiar={aoCopiar} />);

  switch (bloco.t) {
    case "titulo":
      return <h2 className={styles.titulo}>{bloco.texto}</h2>;
    case "p":
      return <p className={styles.paragrafo}>{bloco.texto}</p>;
    case "lista":
      return (
        <ul className={styles.lista}>
          {bloco.itens.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "codigo":
      return <BlocoCodigo codigo={bloco.codigo} aoCopiar={() => aoCopiar(dentroDeRespostaAceita)} />;
    case "explica":
      return <p className={styles.explica}>{bloco.texto}</p>;
    case "destaque":
      return <p className={styles.destaque}>{bloco.texto}</p>;
    case "links":
      return (
        <ul className={styles.links}>
          {bloco.itens.map((l) => (
            <li key={l.endereco}>
              <a
                href={`#${l.endereco}`}
                onClick={(e) => {
                  e.preventDefault();
                  aoIr(l.endereco);
                }}
              >
                {l.texto}
              </a>
              {l.resumo && <span className={styles.linkResumo}>{l.resumo}</span>}
            </li>
          ))}
        </ul>
      );
    case "pergunta":
      return (
        <section className={styles.post}>
          <div className={styles.votos}>
            <strong>{bloco.votos}</strong>
            <span>votos</span>
          </div>
          <div className={styles.postCorpo}>
            {filhos(bloco.corpo, false)}
            <p className={styles.autor}>perguntado por {bloco.autor}</p>
          </div>
        </section>
      );
    case "resposta":
      return (
        <section className={`${styles.post} ${bloco.aceita ? styles.aceita : ""}`}>
          <div className={styles.votos}>
            <strong>{bloco.votos}</strong>
            <span>votos</span>
            {bloco.aceita && (
              <span className={styles.selo} title="Resposta aceita">
                <Icone nome="check" tamanho={26} />
              </span>
            )}
          </div>
          <div className={styles.postCorpo}>
            {filhos(bloco.corpo, bloco.aceita)}
            <p className={styles.autor}>respondido por {bloco.autor}</p>
          </div>
        </section>
      );
  }
}
