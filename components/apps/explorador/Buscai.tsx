"use client";

import { buscar } from "@/lib/internet";
import CaixaBusca from "./CaixaBusca";
import styles from "./Explorador.module.css";

type Props = {
  consulta: string | null; // null = página inicial; texto = página de resultados
  aoPesquisar: (consulta: string) => void;
  aoTerSorte: (consulta: string) => void;
  aoIr: (endereco: string) => void;
};

// Logo do Buscaí: cada letra de uma cor, meio torta, com contorno (visual cartoon, 100% original)
const LETRAS = [
  { l: "B", cor: "#1e8fff" },
  { l: "u", cor: "#ff4d3d" },
  { l: "s", cor: "#ffd814" },
  { l: "c", cor: "#2fcf4a" },
  { l: "a", cor: "#ff7a1a" },
  { l: "í", cor: "#b44dff" },
];

export function LogoBuscai({ pequeno = false }: { pequeno?: boolean }) {
  return (
    <h1 className={`${styles.logo} ${pequeno ? styles.logoPequeno : ""}`} aria-label="Buscaí">
      {LETRAS.map((x, i) => (
        <span key={i} aria-hidden="true" style={{ color: x.cor, transform: `rotate(${i % 2 ? 4 : -4}deg)` }}>
          {x.l}
        </span>
      ))}
    </h1>
  );
}

// O site Buscaí: página inicial (logo + caixa) ou página de resultados.
export default function Buscai({ consulta, aoPesquisar, aoTerSorte, aoIr }: Props) {
  // ----- Página inicial -----
  if (consulta === null) {
    return (
      <div className={styles.buscaiInicio}>
        <LogoBuscai />
        <p className={styles.slogan}>O buscador mais rápido do bairro!</p>
        <CaixaBusca grande aoPesquisar={aoPesquisar} aoTerSorte={aoTerSorte} />
        <p className={styles.rodapeBuscai}>Buscaí © 2010 - Melhor visto em 1024x768 :)</p>
      </div>
    );
  }

  // ----- Resultados -----
  const resultados = buscar(consulta);
  // Um tempinho inventado, só pra dar o clima da época
  const segundos = (0.05 + (consulta.length % 7) * 0.013).toFixed(2).replace(".", ",");

  return (
    <div className={styles.resultados}>
      <header className={styles.topoResultados}>
        <LogoBuscai pequeno />
        {/* key = recria a caixa quando a pesquisa muda (ex: voltar), assim o texto acompanha */}
        <CaixaBusca key={consulta} valorInicial={consulta} aoPesquisar={aoPesquisar} aoTerSorte={aoTerSorte} />
      </header>

      {resultados.length > 0 ? (
        <>
          <p className={styles.estatistica}>
            Aproximadamente {resultados.length * 1234} resultados ({segundos} segundos)
          </p>
          <ol className={styles.listaResultados}>
            {resultados.map((r) => (
              <li key={r.endereco} className={styles.resultado}>
                <a
                  className={styles.tituloResultado}
                  href={`#${r.endereco}`}
                  onClick={(e) => {
                    e.preventDefault();
                    aoIr(r.endereco);
                  }}
                >
                  {r.titulo}
                </a>
                <span className={styles.urlResultado}>{r.endereco}</span>
                <p className={styles.resumoResultado}>{r.resumo}</p>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className={styles.semResultado}>
          <p className={styles.semResultadoTitulo}>
            Nenhum documento encontrado pra <strong>&quot;{consulta}&quot;</strong> :(
          </p>
          <ul>
            <li>Confira se as palavras estão escritas direitinho.</li>
            <li>Tente palavras mais simples (ex: &quot;html&quot;, &quot;jquery&quot;, &quot;lista&quot;).</li>
            <li>Tente menos palavras.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
