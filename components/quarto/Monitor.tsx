import BugueSprite from "@/components/bugue/BugueSprite";

// Monitor CRT bege (do tipo "tubo", fundão), com base, moldura, LED e o Bugue em cima.
// A TELA em si (o jogo) NÃO é desenhada aqui: o Cena.tsx coloca o desktop de verdade
// por cima do retângulo preto (608,170 -> 384x288).
export default function Monitor({ ligado, bugueDormindo }: { ligado: boolean; bugueDormindo: boolean }) {
  return (
    <g>
      {/* base e pé */}
      <path d="M560 470 L1040 470 L1010 520 L590 520Z" fill="#b8b096" />
      <rect x={700} y={510} width={200} height={28} fill="#aaa287" />
      <rect x={640} y={534} width={320} height={34} rx={8} fill="url(#sala-bege)" stroke="#8c856e" strokeWidth={3} />
      {/* corpo, moldura escura e o "vidro" preto da tela */}
      <rect x={560} y={120} width={480} height={370} rx={26} fill="url(#sala-bege)" stroke="#8c856e" strokeWidth={4} />
      <rect x={592} y={152} width={416} height={322} rx={18} fill="#57534a" />
      <rect x={608} y={170} width={384} height={288} rx={6} fill="#0a0d0b" />
      {/* LED (verde ligado, marrom apagado) e botão */}
      <circle cx={1000} cy={476} r={5} fill={ligado ? "#3cff5a" : "#4a2a10"} />
      <rect x={600} y={472} width={34} height={9} rx={3} fill="#aaa287" />
      {/* Bugue em cima do monitor: o MESMO sprite do assistente (acordado: "parado"; de noite: "dormir").
          foreignObject é o jeito de colocar HTML (a div do sprite) dentro de um SVG. */}
      <foreignObject x={740} y={6} width={120} height={120}>
        <BugueSprite animacao={bugueDormindo ? "dormir" : "parado"} tamanho={120} />
      </foreignObject>
    </g>
  );
}
