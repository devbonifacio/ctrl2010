import { useId } from "react";
import type { IdApp } from "@/content/desktop/icones";

// Ícones dos apps, desenhados em SVG (grade 48x48) no estilo cômico do jogo:
// contorno azul-marinho grosso, cores vivas, sombra dura e uma CARINHA em cada um.
// Nada de marca real: tudo desenhado aqui. `tamanho` muda só o tamanho na tela.
// O mesmo ícone aparece no desktop, na janela, na barra de tarefas e no menu Iniciar.
const C = "#12306b"; // cor do contorno

export default function IconeApp({ id, tamanho = 48 }: { id: IdApp; tamanho?: number }) {
  // Cada SVG precisa de um id de gradiente único, senão um "pisa" no outro quando aparecem juntos.
  const g = `g-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg viewBox="0 0 48 48" width={tamanho} height={tamanho} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={CORES[id][0]} />
          <stop offset="1" stopColor={CORES[id][1]} />
        </linearGradient>
      </defs>

      {/* Sombra dura (igual à dos botões do jogo) + base arredondada, igual pra todos */}
      <rect x="5" y="5" width="41" height="41" rx="10" fill={C} />
      <rect x="2.5" y="2.5" width="41" height="41" rx="10" fill={`url(#${g})`} stroke={C} strokeWidth="2.5" />
      {/* Brilhinho de desenho animado no canto */}
      <path d="M8 13 Q9 7.5 15 6.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />

      {DESENHOS[id]}
    </svg>
  );
}

// [cor de cima, cor de baixo] da base de cada ícone
const CORES: Record<IdApp, [string, string]> = {
  escola: ["#4eb0ff", "#1f6fe0"],
  bugstudio: ["#6ff06a", "#25a83b"],
  explorador: ["#5fd6ff", "#1e8fff"],
  correio: ["#ffe96b", "#ffb300"],
  progresso: ["#ffd84a", "#ff8f1a"],
  personagem: ["#ffc27a", "#ff7a2e"],
  painel: ["#cfd7e3", "#7f8da5"],
};

// Um olho de desenho animado: bola branca com contorno e pupila (px/py empurram a pupila)
function Olho({ x, y, r = 3.4, px = 0, py = 0 }: { x: number; y: number; r?: number; px?: number; py?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={C} strokeWidth="1.6" />
      <circle cx={x + px} cy={y + py} r={r * 0.48} fill={C} />
    </>
  );
}

// Brilho de 4 pontas (estrelinha)
function Brilho({ x, y, s }: { x: number; y: number; s: number }) {
  const d = s * 0.32;
  return (
    <path
      d={`M${x} ${y - s} L${x + d} ${y - d} L${x + s} ${y} L${x + d} ${y + d} L${x} ${y + s} L${x - d} ${y + d} L${x - s} ${y} L${x - d} ${y - d}Z`}
      fill="#fff"
      stroke={C}
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  );
}

// O desenho de cada app, por cima da base
const DESENHOS: Record<IdApp, React.ReactNode> = {
  // Escola.exe: livro aberto de olhos arregalados, com chapéu de formatura torto
  escola: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 21 Q16 17 24 21 L24 39 Q16 35 8 39Z" fill="#fff" stroke={C} strokeWidth="2.2" />
      <path d="M40 21 Q32 17 24 21 L24 39 Q32 35 40 39Z" fill="#fff" stroke={C} strokeWidth="2.2" />
      <Olho x={16.5} y={27.5} r={3.6} px={0.8} py={0.6} />
      <Olho x={31.5} y={27.5} r={3.6} px={-0.8} py={0.6} />
      <path d="M19.5 33.5 Q24 38 28.5 33.5" fill="none" stroke={C} strokeWidth="2" />
      <g transform="rotate(-12 24 12)">
        <path d="M24 5.5 L39 11 L24 16.5 L9 11Z" fill="#2b2f8f" stroke={C} strokeWidth="2" />
        <path d="M38 11.5 V18" stroke="#ffd814" strokeWidth="2" />
        <circle cx="38" cy="19" r="2" fill="#ffd814" stroke={C} strokeWidth="1.2" />
      </g>
    </g>
  ),

  // BugStudio: chaves { } com um bugzinho de antenas espiando no meio
  bugstudio: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[
        "M18 11 Q13 11 13 16 L13 21 Q13 24 10 24 Q13 24 13 27 L13 32 Q13 37 18 37",
        "M30 11 Q35 11 35 16 L35 21 Q35 24 38 24 Q35 24 35 27 L35 32 Q35 37 30 37",
      ].map((d) => (
        <g key={d}>
          <path d={d} stroke={C} strokeWidth="6.5" />
          <path d={d} stroke="#fff" strokeWidth="3" />
        </g>
      ))}
      <path d="M22 22 L19 14.5 M26 22 L29 14.5" stroke={C} strokeWidth="1.8" />
      <circle cx="19" cy="14" r="1.9" fill="#ffd814" stroke={C} strokeWidth="1.3" />
      <circle cx="29" cy="14" r="1.9" fill="#ffd814" stroke={C} strokeWidth="1.3" />
      <circle cx="24" cy="27.5" r="6.3" fill="#ffe96b" stroke={C} strokeWidth="2" />
      <Olho x={21.8} y={26.5} r={2.1} px={0.3} />
      <Olho x={26.2} y={26.5} r={2.1} px={-0.3} />
      <path d="M21.5 30.5 Q24 33 26.5 30.5" stroke={C} strokeWidth="1.6" />
    </g>
  ),

  // Explorador: globo de óculos escuros com a língua de fora :P
  explorador: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="24" cy="24.5" r="15.5" fill="#9fe6ff" stroke={C} strokeWidth="2.2" />
      <path d="M13 17 Q18 13 24 15 Q22 20 17 21 Q12 22 13 17Z" fill="#4ade50" stroke={C} strokeWidth="1.3" />
      <path d="M30 28 Q36 25 38 30 Q35 36 30 34Z" fill="#4ade50" stroke={C} strokeWidth="1.3" />
      <path d="M10.5 21 H21 V25.5 Q21 29.5 15.8 29.5 Q10.5 29.5 10.5 25.5Z" fill={C} />
      <path d="M27 21 H37.5 V25.5 Q37.5 29.5 32.3 29.5 Q27 29.5 27 25.5Z" fill={C} />
      <path d="M21 22.5 H27" stroke={C} strokeWidth="2" />
      <path d="M12.5 23 L15 22.6 M29 23 L31.5 22.6" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
      <path d="M17.5 33 Q24 37.5 30.5 33" fill="none" stroke={C} strokeWidth="2" />
      <path d="M22.5 35.2 V38.6 Q22.5 41.3 25 41.3 Q27.5 41.3 27.5 38.6 V34.6Z" fill="#ff7a9a" stroke={C} strokeWidth="1.5" />
    </g>
  ),

  // Correio: envelope de aba aberta, piscando e dando risada
  correio: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 20 L24 8 L40 20Z" fill="#ff6b5a" stroke={C} strokeWidth="2.2" />
      <rect x="8" y="20" width="32" height="19" rx="2.5" fill="#fff" stroke={C} strokeWidth="2.2" />
      <Olho x={17.5} y={27} r={3.3} px={0.5} py={0.4} />
      <path d="M27 27.5 Q30 24 33 27.5" fill="none" stroke={C} strokeWidth="2" />
      <path d="M17.5 31 Q24 38.5 30.5 31Z" fill="#e53935" stroke={C} strokeWidth="1.6" />
    </g>
  ),

  // Meu Progresso: troféu feliz cercado de estrelinhas
  progresso: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M14 14 H8.5 Q8.5 24 15 25 M34 14 H39.5 Q39.5 24 33 25" fill="none" stroke={C} strokeWidth="2.4" />
      <path d="M14 9 H34 V22 Q34 31 24 31 Q14 31 14 22Z" fill="#ffe96b" stroke={C} strokeWidth="2.2" />
      <rect x="21" y="31" width="6" height="5.5" fill="#ffe96b" stroke={C} strokeWidth="2" />
      <rect x="15" y="36.5" width="18" height="5" rx="1.8" fill="#ff7a2e" stroke={C} strokeWidth="2" />
      <Olho x={20.2} y={18} r={2.7} px={0.4} />
      <Olho x={27.8} y={18} r={2.7} px={-0.4} />
      <path d="M20 22.5 Q24 27 28 22.5" fill="none" stroke={C} strokeWidth="1.8" />
      <Brilho x={40} y={9} s={4.5} />
      <Brilho x={7.5} y={34} s={3.5} />
    </g>
  ),

  // Personagem: carinha de cabelo todo espetado e sorrisão
  personagem: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="24" cy="27" r="12.5" fill="#ffe0bd" stroke={C} strokeWidth="2.2" />
      <path
        d="M11.5 25 L9.5 15 L16 19 L17 8.5 L22 16 L26 6.5 L29 16 L34 9.5 L34.5 19 L39 14.5 L36.5 25 Q24 14.5 11.5 25Z"
        fill="#5b3a1e"
        stroke={C}
        strokeWidth="2"
      />
      <Olho x={19} y={27.5} r={3.3} px={0.4} />
      <Olho x={29} y={27.5} r={3.3} px={-0.4} />
      <path d="M17.5 32.5 Q24 40.5 30.5 32.5Z" fill="#e53935" stroke={C} strokeWidth="1.7" />
      <circle cx="14" cy="32" r="2.2" fill="#ff7a9a" opacity="0.7" />
      <circle cx="34" cy="32" r="2.2" fill="#ff7a9a" opacity="0.7" />
    </g>
  ),

  // Painel de Controle: engrenagem de olhos vesgos e boca torta o_O
  painel: (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[0, 45, 90, 135].map((a) => (
        <rect key={a} x="20.5" y="5.5" width="7" height="37" rx="2" transform={`rotate(${a} 24 24)`} fill="#eef2f8" stroke={C} strokeWidth="2" />
      ))}
      <circle cx="24" cy="24" r="13" fill="#eef2f8" stroke={C} strokeWidth="2.2" />
      <Olho x={19} y={22.5} r={4.1} px={1.8} py={1.4} />
      <Olho x={29} y={22.5} r={4.1} px={-1.8} py={1.4} />
      <path d="M19 31 Q21.5 28.5 24 31 Q26.5 33.5 29 31" fill="none" stroke={C} strokeWidth="1.9" />
    </g>
  ),
};
