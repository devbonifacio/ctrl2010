"use client";

import TelaAviso from "@/components/ui/TelaAviso";

// Se algo quebrar de verdade durante o jogo, o jogador vê isso em vez de uma tela branca.
// O progresso fica salvo no localStorage, então recarregar não perde nada.
export default function Erro({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <TelaAviso titulo="Deu tela azul! o_O" texto="Algo quebrou aqui. Calma, seu progresso está salvo! Tenta de novo, ou recarrega a página.">
      <button type="button" onClick={reset}>
        Tentar de novo
      </button>
      <button type="button" onClick={() => window.location.reload()}>
        Recarregar
      </button>
    </TelaAviso>
  );
}
