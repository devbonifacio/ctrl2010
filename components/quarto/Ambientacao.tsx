import styles from "./Ambientacao.module.css";

// Camadas de luz POR CIMA do quarto (todas ignoram o mouse: pointer-events none no CSS).
// Cada uma é uma <div> que só muda de opacidade; o CSS faz o "fade" sozinho (transition).
export default function Ambientacao({
  luz,
  escuro,
  dica,
}: {
  luz: boolean; // abajur aceso: brilho quente em volta dele
  escuro: boolean; // noite: escurece o quarto e liga a luz azulada da lua
  dica: boolean; // mostra "Puxe o fio do abajur"
}) {
  return (
    <>
      <div className={styles.luz} style={{ opacity: luz ? 1 : 0 }} />
      <div className={styles.escuro} style={{ opacity: escuro ? 0.72 : 0 }} />
      <div className={styles.lua} style={{ opacity: escuro ? 1 : 0 }} />
      <div className={styles.zzz} style={{ opacity: escuro ? 1 : 0 }} aria-hidden="true">
        <span>Z</span>
        <span>z</span>
        <span>z</span>
      </div>
      <div className={`${styles.dica} ${dica ? styles.dicaOn : ""}`}>Puxe o fio do abajur ↓</div>
    </>
  );
}
