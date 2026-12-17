"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { missaoParaBugStudio } from "@/lib/correio";
import { useProgresso } from "@/lib/progresso";
import SemMissao from "./SemMissao";

// O BugStudio carrega o Monaco (editor pesado). Com dynamic + ssr:false ele só é baixado
// quando o jogador abre o app, e não atrasa o resto do jogo.
const BugStudio = dynamic(() => import("./BugStudio"), {
  ssr: false,
  loading: () => <p style={{ padding: 16 }}>Abrindo o BugStudio...</p>,
});

// Escolhe qual missão o BugStudio mostra (a aceita no Correio) ou avisa que ainda não chegou nenhuma.
export default function BugStudioApp() {
  const ativa = useProgresso((s) => s.missaoAtiva);
  const licoes = useProgresso((s) => s.licoesConcluidas);
  const feitas = useProgresso((s) => s.missoesConcluidas);

  const missao = missaoParaBugStudio(ativa, licoes, feitas);

  // Sem missão escolhida, o jogo sugere uma. Gravamos essa sugestão como a missão ATIVA: senão, ao concluir
  // a missão, "a primeira que falta fazer" mudaria sozinha e o BugStudio trocaria de missão na sua cara.
  const sugestao = missao?.id;
  useEffect(() => {
    if (!ativa && sugestao) useProgresso.getState().definirMissaoAtiva(sugestao);
  }, [ativa, sugestao]);

  if (!missao) return <SemMissao />;

  // key: quando o jogador aceita OUTRA missão com a janela aberta, o editor recomeça nela
  return <BugStudio key={missao.id} missao={missao} />;
}
