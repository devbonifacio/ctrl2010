import type { Email } from "@/content/correio";
import styles from "./Correio.module.css";

// Uma linha da caixa de entrada: remetente e assunto. Não lido = negrito e bolinha azul.
export default function ItemEmail({
  email,
  lido,
  selecionado,
  aoEscolher,
}: {
  email: Email;
  lido: boolean;
  selecionado: boolean;
  aoEscolher: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        className={`${styles.item} ${selecionado ? styles.itemAtivo : ""} ${lido ? "" : styles.naoLido}`}
        aria-current={selecionado ? "true" : undefined}
        onClick={aoEscolher}
      >
        <span className={styles.bolinha} aria-label={lido ? "lido" : "não lido"} />
        <span className={styles.itemTexto}>
          <span className={styles.de}>{email.de}</span>
          <span className={styles.assunto}>{email.assunto}</span>
        </span>
      </button>
    </li>
  );
}
