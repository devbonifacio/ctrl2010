import { useId } from "react";
import { CORES_CABELO, PELES, type Genero, type IdCabelo, type IdRoupa } from "@/content/personagem";
import { AcessorioCabeca, Padroes, Roupa } from "./roupas";

export type AparenciaBoneco = {
  genero: Genero;
  cabelo: IdCabelo;
  corCabelo: number; // posição em CORES_CABELO
  roupa: IdRoupa;
  pele: number; // posição em PELES
};

type Props = AparenciaBoneco & {
  // O "pedaço" do desenho que aparece. Padrão: o boneco inteiro (200 x 320).
  // Miniatura da roupa = viewBox mais aberto; miniatura do cabelo = só a cabeça. É só mudar isso!
  viewBox?: string;
  titulo?: string; // texto pra leitor de tela
};

// A parte da frente do cabelo (franja). Cada estilo é um desenho (path) diferente.
const CABELO_FRENTE: Record<IdCabelo, string> = {
  curto: "M64 64 Q64 26 100 26 Q136 26 136 64 Q128 44 100 42 Q72 44 64 64Z",
  topete: "M64 64 Q64 30 100 30 Q136 30 136 64 Q128 46 100 44 Q72 46 64 64Z M82 36 Q90 8 124 18 Q110 26 106 38Z",
  black: "M60 66 Q58 20 100 18 Q142 20 140 66 Q130 42 100 40 Q70 42 60 66Z",
  longo: "M62 70 Q58 26 100 26 Q142 26 138 70 Q132 46 112 40 Q96 52 70 50 Q64 58 62 70Z",
  coque: "M64 62 Q64 30 100 30 Q136 30 136 62 Q128 46 100 44 Q72 46 64 62Z",
};

// O boneco é um SVG desenhado por CAMADAS, de trás pra frente (a de baixo é pintada primeiro):
//   1. cabelo de trás  2. corpo e roupa  3. pescoço e cabeça  4. rosto  5. cabelo da frente  6. chapéu
export default function Boneco({ genero, cabelo, corCabelo, roupa, pele, viewBox = "0 0 200 320", titulo }: Props) {
  const idBase = useId().replace(/:/g, ""); // ":r1:" tem caractere ruim pra usar dentro de url(#...)
  const ids = { xadrez: `${idBase}-xadrez`, estrelas: `${idBase}-estrelas` };

  const corPele = PELES[pele]?.cor ?? PELES[2].cor;
  const corFio = CORES_CABELO[corCabelo]?.cor ?? CORES_CABELO[0].cor;
  const menina = genero === "f";

  return (
    <svg
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <Padroes ids={ids} />

      {/* 1) CABELO DE TRÁS: o que aparece atrás do pescoço e dos ombros */}
      {cabelo === "black" && <circle cx={100} cy={58} r={52} fill={corFio} />}
      {cabelo === "longo" && <path d="M62 58 Q58 140 76 152 L124 152 Q142 140 138 58Z" fill={corFio} />}
      {cabelo === "coque" && <circle cx={100} cy={24} r={15} fill={corFio} />}

      {/* 2) CORPO E ROUPA (pernas, sapatos, mangas, mãos, tronco): ver roupas.tsx */}
      <Roupa roupa={roupa} pele={corPele} feminino={menina} ids={ids} />

      {/* 3) PESCOÇO E CABEÇA (com as orelhas, que ficam atrás do rosto) */}
      <rect x={90} y={96} width={20} height={20} fill={corPele} />
      <circle cx={64} cy={70} r={7} fill={corPele} />
      <circle cx={136} cy={70} r={7} fill={corPele} />
      <circle cx={100} cy={66} r={36} fill={corPele} />

      {/* 4) ROSTO: olhos com brilho e sorriso. Menina: cílios e bochechas. Menino: sobrancelhas. */}
      <circle cx={86} cy={68} r={4.5} fill="#1a1a1a" />
      <circle cx={114} cy={68} r={4.5} fill="#1a1a1a" />
      <circle cx={87.5} cy={66.5} r={1.4} fill="#fff" />
      <circle cx={115.5} cy={66.5} r={1.4} fill="#fff" />
      <path d="M88 84 Q100 93 112 84" stroke="#5a2d1a" strokeWidth={3} fill="none" strokeLinecap="round" />
      {menina ? (
        <>
          <path
            d="M80 63 l-4 -4 M84 61 l-2 -5 M120 63 l4 -4 M116 61 l2 -5"
            stroke="#1a1a1a"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={78} cy={80} r={5} fill="#e0607a" opacity={0.35} />
          <circle cx={122} cy={80} r={5} fill="#e0607a" opacity={0.35} />
        </>
      ) : (
        <path d="M79 58 h13 M108 58 h13" stroke={corFio} strokeWidth={4} strokeLinecap="round" />
      )}

      {/* 5) CABELO DA FRENTE (franja) */}
      <path d={CABELO_FRENTE[cabelo]} fill={corFio} />

      {/* 6) CHAPÉU / fios arrepiados: por cima de tudo */}
      <AcessorioCabeca roupa={roupa} corCabelo={corFio} />
    </svg>
  );
}
