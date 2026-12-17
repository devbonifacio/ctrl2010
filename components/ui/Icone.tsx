import type { ReactElement } from "react";

// Ícones desenhados à mão (em SVG) no estilo cartoon: contorno grosso azul-marinho e cores vivas.
// Servem no lugar dos emojis modernos, que não existiam em 2010.
export type NomeIcone = "lampada" | "codigo" | "olho" | "alerta" | "aluno" | "check" | "vazio" | "play" | "disquete" | "arquivo" | "lua" | "trofeu" | "cadeado" | "voltar" | "avancar" | "casa" | "lupa";

const C = "#12306b"; // cor do contorno de todos os desenhos

// Cada desenho cabe numa grade de 32x32
const DESENHOS: Record<NomeIcone, ReactElement> = {
  // Setas do navegador (voltar / avançar)
  voltar: <path d="M27 11H14V5L3 16l11 11v-6h13z" fill="#2fcf4a" stroke={C} strokeWidth="2.2" strokeLinejoin="round" />,
  avancar: <path d="M5 11h13V5l11 11-11 11v-6H5z" fill="#2fcf4a" stroke={C} strokeWidth="2.2" strokeLinejoin="round" />,
  // Casinha (página inicial)
  casa: (
    <>
      <path d="M16 3L2 15h4v13h20V15h4z" fill="#ffd814" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <rect x="13" y="18" width="6" height="10" fill="#ff9a2e" stroke={C} strokeWidth="2" />
    </>
  ),
  // Lupa (pesquisar)
  lupa: (
    <>
      <circle cx="13" cy="13" r="9" fill="#bfe6ff" stroke={C} strokeWidth="2.4" />
      <path d="M20 20l9 9" stroke={C} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M8.5 11a5 5 0 0 1 4-3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  // Troféu dourado (conquistas)
  trofeu: (
    <>
      <path d="M8 4h16v9a8 8 0 0 1-16 0z" fill="#ffd814" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 7H3.5c0 5 2 7.5 5 8M24 7h4.5c0 5-2 7.5-5 8" stroke={C} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M16 21v4" stroke={C} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="9.5" y="25" width="13" height="4.5" rx="1.5" fill="#ff9a2e" stroke={C} strokeWidth="2" />
      <path d="M12 7v6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // Cadeado (conquista ainda trancada)
  cadeado: (
    <>
      <path d="M10 14V10a6 6 0 0 1 12 0v4" stroke={C} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <rect x="5" y="13" width="22" height="16" rx="3.5" fill="#c9d3e3" stroke={C} strokeWidth="2" />
      <circle cx="16" cy="20" r="2.2" fill={C} />
      <path d="M16 21v3" stroke={C} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // Lua crescente com estrelinhas (pro "Ir Dormir")
  lua: (
    <>
      <path d="M22 3a13 13 0 1 0 7 22.5A11 11 0 0 1 22 3z" fill="#ffe833" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <path d="M26 5l.9 2.1L29 8l-2.1.9L26 11l-.9-2.1L23 8l2.1-.9z" fill="#fff" stroke={C} strokeWidth="1" strokeLinejoin="round" />
      <circle cx="8" cy="7" r="1.4" fill="#fff" />
    </>
  ),
  // Lâmpada acesa com raios
  lampada: (
    <>
      <path d="M16 2v3M5 7l2 2M27 7l-2 2M2 16h3M27 16h3" stroke="#ffb000" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 7a8 8 0 0 0-4.5 14.6V24h9v-2.4A8 8 0 0 0 16 7z" fill="#ffe833" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <rect x="11.5" y="24" width="9" height="4.5" rx="1.5" fill="#c9d3e3" stroke={C} strokeWidth="2" />
      <path d="M13 14c0-2 1.2-3.2 3-3.2" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  // Etiqueta laranja com "</>"
  codigo: (
    <>
      <rect x="2.5" y="5" width="27" height="22" rx="5" fill="#ff9a2e" stroke={C} strokeWidth="2" />
      <path d="M12 11l-5 5 5 5M20 11l5 5-5 5M17.5 10l-3 12" stroke={C} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  // Olho arregalado
  olho: (
    <>
      <path d="M2 16C6 8 26 8 30 16 26 24 6 24 2 16z" fill="#fff" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="5.5" fill="#1e8fff" stroke={C} strokeWidth="2" />
      <circle cx="16" cy="16" r="2.3" fill={C} />
      <circle cx="14.3" cy="14.2" r="1.2" fill="#fff" />
    </>
  ),
  // Placa de cuidado
  alerta: (
    <>
      <path d="M16 3L30 28H2z" fill="#ffd814" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 11v9" stroke={C} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="16" cy="24" r="1.9" fill={C} />
    </>
  ),
  // Aluno sorridente
  aluno: (
    <>
      <path d="M5 29c0-7 5-10 11-10s11 3 11 10z" fill="#1e8fff" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="16" cy="11" r="7" fill="#ffd9a8" stroke={C} strokeWidth="2" />
      <circle cx="13.3" cy="10.5" r="1.2" fill={C} />
      <circle cx="18.7" cy="10.5" r="1.2" fill={C} />
      <path d="M12.8 13.8c1.8 2 4.6 2 6.4 0" stroke={C} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </>
  ),
  // Bolinha verde com certo
  check: (
    <>
      <circle cx="16" cy="16" r="13" fill="#2fcf4a" stroke={C} strokeWidth="2" />
      <path d="M9 16.5l5 5 9-10.5" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  // Bolinha vazia (ainda não feito)
  vazio: <circle cx="16" cy="16" r="12" fill="#fff" stroke={C} strokeWidth="2.5" strokeDasharray="1 0" />,
  // Botão de executar: triângulo verde
  play: (
    <>
      <path d="M8 4l19 12L8 28z" fill="#2fcf4a" stroke={C} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M11.5 9.5l8 6" stroke="#b9ffb0" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // Disquete (salvar), clássico
  disquete: (
    <>
      <path d="M4 4h19l5 5v19H4z" fill="#1e8fff" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <rect x="9" y="4.5" width="13" height="8" fill="#e8f1ff" stroke={C} strokeWidth="1.6" />
      <rect x="17.5" y="6" width="2.5" height="5" fill={C} />
      <rect x="8" y="17" width="16" height="11" rx="1" fill="#fff" stroke={C} strokeWidth="1.6" />
    </>
  ),
  // Folha de arquivo com a pontinha dobrada
  arquivo: (
    <>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 3v6h6" fill="#ffd814" stroke={C} strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 15h11M11 19h11M11 23h7" stroke="#1e8fff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

export default function Icone({ nome, tamanho = 20 }: { nome: NomeIcone; tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 32 32"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "middle", flex: "none", overflow: "visible" }}
    >
      {DESENHOS[nome]}
    </svg>
  );
}
