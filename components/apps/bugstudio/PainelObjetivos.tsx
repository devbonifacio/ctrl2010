import Icone from "@/components/ui/Icone";
import type { Missao } from "@/content/missoes/tipos";
import styles from "./PainelObjetivos.module.css";

// Lista de objetivos da missão. Cada um vira um ✔ verde quando o teste passa.
export default function PainelObjetivos({ missao, passou }: { missao: Missao; passou: Record<string, boolean> }) {
  const feitos = missao.objetivos.filter((o) => passou[o.id]).length;

  return (
    <div className={styles.painel}>
      <h3 className={styles.cabecalho}>
        <Icone nome="arquivo" tamanho={18} /> Arquivos
      </h3>
      <p className={styles.arquivo}>index.html</p>

      <h3 className={`${styles.cabecalho} ${styles.amarelo}`}>Objetivos</h3>
      <p className={styles.missao}>
        <strong>Missão:</strong> {missao.titulo}
      </p>
      <p className={styles.briefing}>
        <strong>{missao.cliente}:</strong> “{missao.briefing}”
      </p>

      <ul className={styles.lista}>
        {missao.objetivos.map((o) => (
          <li key={o.id} className={passou[o.id] ? styles.feito : undefined}>
            <Icone nome={passou[o.id] ? "check" : "vazio"} tamanho={16} />
            <span>{o.descricao}</span>
          </li>
        ))}
      </ul>
      <p className={styles.contagem}>
        {feitos} de {missao.objetivos.length} objetivos
      </p>
    </div>
  );
}
