"use client";

import type { PaginaSite as DadosPagina, Site } from "@/content/internet/tipos";
import BlocoView from "./BlocoView";
import PopupBlog from "./PopupBlog";
import styles from "./Sites.module.css";

type Props = {
  site: Site;
  pagina: DadosPagina;
  aoIr: (endereco: string) => void;
  aoCopiar: (deRespostaAceita: boolean) => void;
};

// Cada tema muda só as cores (variáveis CSS). A estrutura é a mesma pra todos os sites.
const CLASSE_TEMA = {
  forum: styles.temaForum,
  biblioteca: styles.temaBiblioteca,
  referencia: styles.temaReferencia,
  blog: styles.temaBlog,
};

// Um site fake: cabeçalho com nome e menu + os blocos da página + rodapé.
export default function PaginaSite({ site, pagina, aoIr, aoCopiar }: Props) {
  return (
    <div className={`${styles.site} ${CLASSE_TEMA[site.tema]}`}>
      {pagina.popup && <PopupBlog />}

      <header className={styles.cabecalho}>
        <div>
          <p className={styles.nomeSite}>{site.nome}</p>
          <p className={styles.slogan}>{site.slogan}</p>
        </div>
        <nav className={styles.menu} aria-label={`Menu do ${site.nome}`}>
          {site.menu.map((m) => (
            <a
              key={m.endereco}
              href={`#${m.endereco}`}
              onClick={(e) => {
                e.preventDefault();
                aoIr(m.endereco);
              }}
            >
              {m.texto}
            </a>
          ))}
        </nav>
      </header>

      <main className={styles.conteudo}>
        {pagina.blocos.map((b, i) => (
          <BlocoView key={i} bloco={b} aoIr={aoIr} aoCopiar={aoCopiar} />
        ))}
      </main>

      <footer className={styles.rodape}>
        {site.nome} © 2010 · Você é o visitante nº {site.nome.length * 1337}
      </footer>
    </div>
  );
}
