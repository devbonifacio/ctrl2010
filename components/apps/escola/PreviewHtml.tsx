import styles from "./PreviewHtml.module.css";

// Pré-visualização do HTML. O código do jogador roda SÓ aqui dentro de um iframe com
// sandbox="allow-scripts" (sem allow-same-origin): ele não enxerga nossa página,
// nem o localStorage, nem os cookies. Por isso nunca usamos eval na página principal.
const BASE = `<!doctype html><meta charset="utf-8"><style>
  body { font: 14px "Segoe UI", Tahoma, sans-serif; margin: 10px; color: #1b1b1b; background: #fff; }
</style>`;

export default function PreviewHtml({ html, titulo }: { html: string; titulo: string }) {
  return <iframe className={styles.preview} title={titulo} sandbox="allow-scripts" srcDoc={BASE + html} />;
}
