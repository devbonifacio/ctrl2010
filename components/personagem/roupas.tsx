import type { IdRoupa } from "@/content/personagem";

// Desenho das roupas do boneco (SVG). Fica separado do Boneco.tsx pra ele não virar um arquivão.
// Tudo aqui usa o mesmo "papel" de 200 x 320 do boneco: centro em x = 100.

// Os padrões (xadrez do lenhador e estrelas do pijama) são <pattern> que precisam de um id.
// Cada boneco recebe ids únicos (useId) porque a tela pode ter VÁRIOS bonecos ao mesmo tempo
// (preview + miniaturas), e id repetido no HTML dá problema.
export type IdsPadroes = { xadrez: string; estrelas: string };

export function Padroes({ ids }: { ids: IdsPadroes }) {
  return (
    <defs>
      <pattern id={ids.xadrez} width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#b3261e" />
        <rect width="16" height="5" y="5" fill="#1a1a1a" opacity=".75" />
        <rect width="5" height="16" x="5" fill="#1a1a1a" opacity=".6" />
      </pattern>
      <pattern id={ids.estrelas} width="20" height="20" patternUnits="userSpaceOnUse">
        <rect width="20" height="20" fill="#9cc7ff" />
        <circle cx="5" cy="5" r="2.2" fill="#fff" />
        <circle cx="15" cy="14" r="1.6" fill="#fff8c0" />
      </pattern>
    </defs>
  );
}

type Props = {
  roupa: IdRoupa;
  pele: string; // cor da pele (mãos e, em alguns casos, pernas)
  feminino: boolean; // menina: ombros e pernas um pouco mais estreitos
  ids: IdsPadroes;
};

// Camisa, calça e sapato de cada roupa
function cores(roupa: IdRoupa, ids: IdsPadroes): [string, string, string] {
  switch (roupa) {
    case "lenhador":
      return [`url(#${ids.xadrez})`, "#3b5b8c", "#6b3e1f"];
    case "fazenda":
      return ["#f2e6c9", "#3d6db3", "#7a4a22"];
    case "terno":
      return ["#2b2f3a", "#2b2f3a", "#111"];
    case "pijama":
      return [`url(#${ids.estrelas})`, `url(#${ids.estrelas})`, "#7fb0ff"];
    case "arrumado":
      return ["#2e9e6b", "#c8b48a", "#f4f4f4"];
    case "desajeitado":
      return ["#7a7f87", "#3f3f3f", "#d33"];
  }
}

// O corpo todo (do pé ao ombro), desenhado em camadas, de trás pra frente:
// pernas -> sapatos -> mangas e mãos -> tronco -> detalhes da roupa
export function Roupa({ roupa, pele, feminino, ids }: Props) {
  const [camisa, calca, sapato] = cores(roupa, ids);
  const desaj = roupa === "desajeitado";
  const botas = roupa === "lenhador" || roupa === "fazenda";
  const curta = roupa === "arrumado"; // manga curta: o braço de baixo aparece com a cor da pele

  const ombroE = feminino ? 58 : 52;
  const ombroD = feminino ? 142 : 148;
  const mL = ombroE - (desaj ? 8 : 0); // o desajeitado usa camisa larga: ombros mais abertos
  const mR = ombroD + (desaj ? 8 : 0);
  const baixo = desaj ? 232 : 212; // até onde o tronco desce
  const pL = feminino ? 74 : 70;
  const pR = feminino ? 126 : 130;
  const sapatoD = desaj ? "#2b62c9" : sapato; // o desajeitado calça pés trocados

  return (
    <g>
      {/* PERNAS */}
      {desaj ? (
        <>
          <rect x={pL} y={205} width={98 - pL} height={85} fill={pele} />
          <rect x={102} y={205} width={pR - 102} height={85} fill={pele} />
          <rect x={pL - 2} y={205} width={100 - pL} height={48} fill={calca} />
          <rect x={100} y={205} width={pR - 98} height={48} fill={calca} />
          <rect x={pL} y={262} width={98 - pL} height={24} fill="#fff" />
        </>
      ) : (
        <>
          <rect x={pL} y={205} width={98 - pL} height={85} fill={calca} />
          <rect x={102} y={205} width={pR - 102} height={85} fill={calca} />
        </>
      )}

      {/* SAPATOS (botas mais altas pro lenhador e pro homem da fazenda) */}
      <rect x={pL - 6} y={botas ? 272 : 284} width={104 - pL} height={botas ? 28 : 16} rx={6} fill={sapato} />
      <rect x={98} y={botas ? 272 : 284} width={pR - 92} height={botas ? 28 : 16} rx={6} fill={sapatoD} />
      {roupa === "pijama" && (
        <>
          <ellipse cx={(pL + 98) / 2 - 3} cy={292} rx={20} ry={9} fill="#ffd1e0" />
          <ellipse cx={(102 + pR) / 2 + 3} cy={292} rx={20} ry={9} fill="#ffd1e0" />
        </>
      )}

      {/* MANGAS E MÃOS */}
      <rect x={mL - 20} y={116} width={22} height={curta ? 40 : 84} rx={10} fill={camisa} />
      <rect x={mR - 2} y={116} width={22} height={curta ? 40 : 84} rx={10} fill={camisa} />
      {curta && (
        <>
          <rect x={mL - 18} y={150} width={18} height={52} rx={9} fill={pele} />
          <rect x={mR} y={150} width={18} height={52} rx={9} fill={pele} />
        </>
      )}
      <circle cx={mL - 9} cy={206} r={10} fill={pele} />
      <circle cx={mR + 9} cy={206} r={10} fill={pele} />

      {/* TRONCO */}
      <path
        d={`M${mL} 128 Q${mL} 112 ${mL + 14} 112 L${mR - 14} 112 Q${mR} 112 ${mR} 128 L${mR - 2} ${baixo} L${mL + 2} ${baixo}Z`}
        fill={camisa}
      />

      {/* DETALHES de cada roupa (por cima do tronco) */}
      {roupa === "fazenda" && (
        <>
          <rect x={72} y={150} width={56} height={62} rx={4} fill={calca} />
          <path d="M74 150 L64 114 M126 150 L136 114" stroke={calca} strokeWidth={9} />
          <circle cx={78} cy={156} r={3.5} fill="#e8c874" />
          <circle cx={122} cy={156} r={3.5} fill="#e8c874" />
        </>
      )}
      {roupa === "terno" && (
        <>
          <path d="M86 112 L100 160 L114 112Z" fill="#fff" />
          <path d="M96 118 L104 118 L106 150 L100 160 L94 150Z" fill="#c62828" />
          <path d="M86 112 L100 160 L84 140Z M114 112 L100 160 L116 140Z" fill="#1d2029" />
          <circle cx={100} cy={178} r={3} fill="#555" />
          <circle cx={100} cy={194} r={3} fill="#555" />
        </>
      )}
      {roupa === "arrumado" && (
        <>
          <path d="M84 112 L100 126 L116 112 L110 108 L100 116 L90 108Z" fill="#247f56" />
          <circle cx={100} cy={134} r={2.5} fill="#fff" />
          <rect x={mL + 2} y={202} width={mR - mL - 4} height={8} fill="#4a3320" />
          <rect x={95} y={202} width={10} height={8} fill="#c9a85a" />
        </>
      )}
      {roupa === "lenhador" && <path d="M88 112 L100 128 L112 112" fill="none" stroke="#1a1a1a" strokeWidth={3} />}
      {roupa === "pijama" && (
        <>
          <path d="M88 112 L100 126 L112 112" fill="none" stroke="#fff" strokeWidth={4} />
          <circle cx={100} cy={150} r={3} fill="#fff" />
          <circle cx={100} cy={172} r={3} fill="#fff" />
        </>
      )}
      {desaj && (
        <>
          <path d="M78 112 Q100 140 122 112" fill="none" stroke="#5d626a" strokeWidth={6} />
          <path d="M92 128 l-2 22 M108 128 l2 18" stroke="#ddd" strokeWidth={3} />
          <ellipse cx={116} cy={182} rx={9} ry={6} fill="#6b4a2a" opacity={0.7} />
          <rect x={mL + 6} y={160} width={mR - mL - 12} height={34} rx={6} fill="#6c7179" />
        </>
      )}
    </g>
  );
}

// Peças que ficam POR CIMA do cabelo: o chapéu de palha e os fios arrepiados do desajeitado
export function AcessorioCabeca({ roupa, corCabelo }: { roupa: IdRoupa; corCabelo: string }) {
  if (roupa === "fazenda") {
    return (
      <>
        <path d="M72 40 Q74 8 100 8 Q126 8 128 40Z" fill="#e2c06b" stroke="#b8963f" strokeWidth={2} />
        <rect x={72} y={30} width={56} height={8} fill="#8b5a2b" />
        <ellipse cx={100} cy={40} rx={60} ry={10} fill="#e8c874" stroke="#b8963f" strokeWidth={2} />
      </>
    );
  }
  if (roupa === "desajeitado") {
    return (
      <path d="M70 40 l-8 -10 M130 38 l9 -9 M100 28 l2 -12" stroke={corCabelo} strokeWidth={5} strokeLinecap="round" />
    );
  }
  return null;
}
