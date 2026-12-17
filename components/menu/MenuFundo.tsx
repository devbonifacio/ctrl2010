import styles from "./MenuFundo.module.css";

// Vídeo de fundo do menu. Não precisa ser "use client": é só HTML puro, sem estado.
export default function MenuFundo() {
  return (
    <div className={styles.fundo} aria-hidden="true">
      {/* muted é OBRIGATÓRIO: sem ele o navegador bloqueia o autoplay.
          O vídeo foi feito pra emendar o último frame no primeiro, então o loop nativo basta. */}
      <video className={styles.video} src="/video/menu-fundo-loop.mp4" autoPlay muted loop playsInline preload="auto" />
      <div className={styles.sombra} />
    </div>
  );
}
