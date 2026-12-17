import styles from "./Sala.module.css";

// Os objetos da mesa: teclado, mouse + mousepad, caneca de café com vapor e pilha de livros.
export default function ObjetosMesa() {
  return (
    <g>
      {/* teclado */}
      <path d="M590 640 L1010 640 L1030 700 L570 700Z" fill="#e4dcc6" stroke="#8c856e" strokeWidth={3} />
      <g fill="#cfc7ae" stroke="#9c947c">
        <rect x={600} y={650} width={400} height={12} rx={2} />
        <rect x={595} y={666} width={410} height={12} rx={2} />
        <rect x={590} y={682} width={420} height={12} rx={2} />
      </g>

      {/* mousepad + mouse (com o fio indo pro computador) */}
      <rect x={1060} y={630} width={170} height={110} rx={10} fill="#1f3f73" />
      <path d="M1140 650 q30 0 30 34 q0 34 -30 34 q-30 0 -30 -34 q0 -34 30 -34z" fill="#e4dcc6" stroke="#8c856e" strokeWidth={3} />
      <path d="M1140 650 V676 M1110 676 H1170" stroke="#8c856e" strokeWidth={2} />
      <path d="M1140 650 Q1135 620 1100 600 Q1060 585 1020 610" fill="none" stroke="#6b6552" strokeWidth={4} />

      {/* caneca de café: 3 fumaças que sobem em tempos diferentes */}
      <g transform="translate(400,500)">
        <path className={styles.vapor} style={{ animationDelay: "0s" }} d="M30 0 q-12 -20 0 -38 q12 -18 0 -36" />
        <path className={styles.vapor} style={{ animationDelay: "1.1s" }} d="M52 4 q-12 -20 0 -38 q12 -18 0 -36" />
        <path className={styles.vapor} style={{ animationDelay: "2.1s" }} d="M74 0 q-12 -20 0 -38 q12 -18 0 -36" />
        <path d="M100 32 q42 0 42 34 q0 34 -42 34" fill="none" stroke="#c94a3d" strokeWidth={14} />
        <rect x={0} y={12} width={110} height={118} rx={14} fill="#d95446" />
        <ellipse cx={55} cy={14} rx={55} ry={12} fill="#e9675a" />
        <ellipse cx={55} cy={16} rx={46} ry={8} fill="#3b2314" />
        <text x={55} y={86} textAnchor="middle" fontFamily="Consolas,monospace" fontSize={22} fontWeight={700} fill="#fff">
          {"{ }"}
        </text>
      </g>

      {/* pilha de livros */}
      <g transform="translate(160,470)">
        <rect x={0} y={60} width={190} height={30} fill="#2f6e4a" />
        <rect x={12} y={30} width={170} height={30} fill="#b03a2e" />
        <rect x={6} y={0} width={180} height={30} fill="#24456e" />
        <text x={95} y={21} textAnchor="middle" fontFamily="Tahoma" fontSize={15} fontWeight={700} fill="#e8e1cc">
          HTML &amp; CSS
        </text>
        <text x={97} y={51} textAnchor="middle" fontFamily="Tahoma" fontSize={15} fontWeight={700} fill="#e8e1cc">
          JAVASCRIPT
        </text>
      </g>
    </g>
  );
}
