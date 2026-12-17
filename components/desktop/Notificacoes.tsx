"use client";

import Icone from "@/components/ui/Icone";
import type { NomeIcone } from "@/components/ui/Icone";
import { useNotificacoes } from "@/lib/notificacoes";
import type { TipoNotificacao } from "@/lib/notificacoes";
import styles from "./Notificacoes.module.css";

// Qual desenho cada tipo de aviso usa
const ICONE: Record<TipoNotificacao, NomeIcone> = {
  conquista: "trofeu",
  nivel: "trofeu",
  email: "arquivo",
  info: "lampada",
};

// Os balõezinhos de notificação do sistema, empilhados no canto superior direito.
export default function Notificacoes() {
  const itens = useNotificacoes((s) => s.itens);
  const fechar = useNotificacoes((s) => s.fechar);

  // aria-live: o leitor de tela anuncia cada aviso novo sem o jogador precisar procurar
  return (
    <div className={styles.pilha} role="status" aria-live="polite">
      {itens.map((n) => (
        <div key={n.id} className={`${styles.aviso} ${styles[n.tipo]}`}>
          <Icone nome={ICONE[n.tipo]} tamanho={34} />
          <div className={styles.texto}>
            <strong>{n.titulo}</strong>
            <span>{n.texto}</span>
          </div>
          <button type="button" className={styles.fechar} aria-label="Fechar notificação" onClick={() => fechar(n.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
