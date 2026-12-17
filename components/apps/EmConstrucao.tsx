import { acharApp, type IdApp } from "@/content/desktop/icones";
import IconeApp from "@/components/desktop/IconeApp";
import styles from "./EmConstrucao.module.css";

// Conteúdo provisório dos apps que ainda não foram construídos
export default function EmConstrucao({ id }: { id: IdApp }) {
  return (
    <div className={styles.caixa}>
      <IconeApp id={id} tamanho={64} />
      <p className={styles.aviso}>{acharApp(id).nome} ainda está em construção.</p>
    </div>
  );
}
