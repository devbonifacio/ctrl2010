"use client";

import type { Email } from "@/content/correio";
import { acharMissao } from "@/content/missoes";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import styles from "./Correio.module.css";

// O e-mail aberto: cabeçalho, texto e (se for um pedido de cliente) o botão "Aceitar missão".
export default function LeituraEmail({ email }: { email: Email }) {
  const nome = useProgresso((s) => s.nome) || "Jogador";
  const missoesConcluidas = useProgresso((s) => s.missoesConcluidas);
  const xpMissoes = useProgresso((s) => s.xpMissoes);
  const abrir = useSistema((s) => s.abrir);

  const missao = email.missaoId ? acharMissao(email.missaoId) : undefined;
  const feita = !!missao && missoesConcluidas.includes(missao.id);

  // Aceitar = escolher essa missão e abrir o BugStudio nela
  function aceitar() {
    if (!missao) return;
    tocar("clique");
    useProgresso.getState().definirMissaoAtiva(missao.id);
    abrir("bugstudio");
  }

  return (
    <article className={styles.leitura}>
      <header className={styles.cabecalho}>
        <p>
          <strong>De:</strong> {email.de}
        </p>
        <p>
          <strong>Para:</strong> {nome}
        </p>
        <h2 className={styles.titulo}>{email.assunto}</h2>
      </header>

      <div className={styles.corpo}>
        {email.corpo.map((p, i) => (
          <p key={i}>{p.replaceAll("{nome}", nome)}</p>
        ))}
      </div>

      {missao && (
        <footer className={styles.rodape}>
          <button type="button" className={styles.aceitar} onClick={aceitar}>
            {feita ? "Refazer a missão" : "Aceitar missão"}
          </button>
          <span className={styles.recompensa}>
            {feita
              ? `Concluída! Rendeu ${xpMissoes[missao.id] ?? missao.xp} XP.`
              : `Recompensa: até ${Math.round(missao.xp * 1.2)} XP (${missao.xp} XP base + bônus Na Raça)`}
          </span>
        </footer>
      )}
    </article>
  );
}
