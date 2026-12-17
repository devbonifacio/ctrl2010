import styles from "./CodigoColorido.module.css";

// Pinta o HTML só pra ficar bonito e mais fácil de ler (não executa nada).
// O split com parênteses mantém os pedaços casados: tags e textos entre aspas.
const PEDACOS = /(<\/?[a-zA-Z0-9]+|\/?>|"[^"]*")/g;

export default function CodigoColorido({ codigo, className }: { codigo: string; className?: string }) {
  return (
    <pre className={`${styles.codigo} ${className ?? ""}`}>
      {codigo.split(PEDACOS).map((p, i) => {
        if (p.startsWith('"')) return <span key={i} className={styles.texto}>{p}</span>;
        if (p.startsWith("<") || p.endsWith(">")) return <span key={i} className={styles.tag}>{p}</span>;
        return p;
      })}
    </pre>
  );
}
