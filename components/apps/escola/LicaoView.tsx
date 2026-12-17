import type { Licao } from "@/content/licoes/tipos";
import Icone from "@/components/ui/Icone";
import CodigoColorido from "./CodigoColorido";
import Exercicio from "./Exercicio";
import PreviewHtml from "./PreviewHtml";
import styles from "./LicaoView.module.css";

// Mostra uma lição inteira, sempre na mesma ordem do GDD:
// O que é → Sintaxe → Exemplo (com preview) → Agora você → Erro comum
// Cada bloco tem sua cor pra a aula não ficar "uma parede de texto".
export default function LicaoView({ licao }: { licao: Licao }) {
  return (
    <article className={styles.licao}>
      <header className={styles.topo}>
        <span className={styles.numero}>{licao.id}</span>
        <h2>{licao.titulo}</h2>
      </header>

      {/* Post-it amarelo: a explicação */}
      <section className={styles.postit}>
        <h3>
          <Icone nome="lampada" tamanho={24} /> O que é
        </h3>
        <p>{licao.oQueE}</p>
      </section>

      <section className={styles.bloco}>
        <h3>
          <Icone nome="codigo" tamanho={24} /> Sintaxe
        </h3>
        <CodigoColorido codigo={licao.sintaxe} />
      </section>

      <section className={styles.bloco}>
        <h3>
          <Icone nome="olho" tamanho={24} /> Exemplo
        </h3>
        <div className={styles.exemplo}>
          <CodigoColorido codigo={licao.exemplo} className={styles.codigoExemplo} />
          <div className={styles.preview}>
            <span className={styles.etiqueta}>Resultado</span>
            <PreviewHtml html={licao.exemplo} titulo={`Exemplo da lição ${licao.id}`} />
          </div>
        </div>
      </section>

      {/* key = id da lição: ao trocar de lição o exercício começa limpo */}
      <Exercicio key={licao.id} licao={licao} />

      {/* Post-it rosa/laranja: o aviso de cuidado */}
      <section className={styles.erro}>
        <h3>
          <Icone nome="alerta" tamanho={24} /> Erro comum
        </h3>
        <p>{licao.erroComum}</p>
      </section>
    </article>
  );
}
