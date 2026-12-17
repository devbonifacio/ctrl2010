import Monitor from "./Monitor";
import ObjetosMesa from "./ObjetosMesa";

// O quarto do personagem, desenhado num SVG de 1600 x 900 (o "palco").
// Ordem de desenho = de trás pra frente: parede -> janela -> mesa -> objetos -> monitor -> abajur.
export default function Sala({ monitorLigado, bugueDormindo }: { monitorLigado: boolean; bugueDormindo: boolean }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      width={1600}
      height={900}
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", left: 0, top: 0 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sala-parede" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4a6b" />
          <stop offset="1" stopColor="#2a3650" />
        </linearGradient>
        <linearGradient id="sala-madeira" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a34" />
          <stop offset="1" stopColor="#5c3a1e" />
        </linearGradient>
        <linearGradient id="sala-bege" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe9d8" />
          <stop offset="1" stopColor="#c3bba2" />
        </linearGradient>
        <linearGradient id="sala-ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1736" />
          <stop offset="1" stopColor="#23356a" />
        </linearGradient>
      </defs>

      {/* parede */}
      <rect width={1600} height={900} fill="url(#sala-parede)" />

      {/* pôster na parede */}
      <g transform="translate(1290,90) rotate(3)">
        <rect width={190} height={250} fill="#e8e1cc" />
        <rect x={14} y={14} width={162} height={150} fill="#1a5fae" />
        <text x={95} y={105} textAnchor="middle" fontFamily="Consolas,monospace" fontSize={40} fontWeight={700} fill="#fff">
          {"</>"}
        </text>
        <text x={95} y={200} textAnchor="middle" fontFamily="Tahoma" fontSize={20} fontWeight={700} fill="#333">
          HELLO
        </text>
        <text x={95} y={226} textAnchor="middle" fontFamily="Tahoma" fontSize={20} fontWeight={700} fill="#333">
          WORLD
        </text>
      </g>

      {/* janela com lua, estrelas e a cidade ao longe */}
      <g transform="translate(110,80)">
        <rect width={330} height={300} fill="url(#sala-ceu)" />
        <circle cx={235} cy={85} r={38} fill="#f4f1d6" />
        <circle cx={251} cy={74} r={34} fill="#16234b" opacity={0.9} />
        <g fill="#fff">
          <circle cx={60} cy={60} r={2} />
          <circle cx={120} cy={40} r={1.5} />
          <circle cx={90} cy={130} r={1.8} />
          <circle cx={290} cy={190} r={1.5} />
          <circle cx={170} cy={170} r={1.2} />
        </g>
        <path d="M0 240 L60 205 L110 225 L170 190 L230 215 L330 185 L330 300 L0 300Z" fill="#0a1128" />
        <g fill="#ffd27a" opacity={0.8}>
          <rect x={70} y={250} width={8} height={10} />
          <rect x={190} y={230} width={8} height={10} />
          <rect x={260} y={245} width={8} height={10} />
        </g>
        <rect width={330} height={300} fill="none" stroke="#e9e4d6" strokeWidth={16} />
        <path d="M165 0 V300 M0 150 H330" stroke="#e9e4d6" strokeWidth={10} />
      </g>

      {/* escrivaninha */}
      <rect x={0} y={560} width={1600} height={30} fill="#9b6a40" />
      <rect x={0} y={590} width={1600} height={310} fill="url(#sala-madeira)" />

      <ObjetosMesa />
      <Monitor ligado={monitorLigado} bugueDormindo={bugueDormindo} />

      {/* abajur: base, haste e cúpula (o fio e a luz ficam em Fio.tsx e Ambientacao.tsx) */}
      <ellipse cx={1330} cy={560} rx={80} ry={16} fill="#3a3a3a" />
      <rect x={1322} y={300} width={16} height={262} fill="#5a5a5a" />
      <path d="M1240 330 L1420 330 L1375 220 L1285 220Z" fill="#f2d48a" stroke="#c9a85a" strokeWidth={4} />
      <ellipse cx={1330} cy={330} rx={90} ry={12} fill="#e6c370" />
    </svg>
  );
}
