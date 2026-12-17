"use client";

import Avatar from "@/components/personagem/Avatar";
import Icone from "@/components/ui/Icone";
import { CONQUISTAS } from "@/content/conquistas";
import { MISSOES } from "@/content/missoes";
import { MODULO_1 } from "@/content/licoes/modulo1";
import { useProgresso } from "@/lib/progresso";
import { infoNivel, xpTotal } from "@/lib/xp";
import styles from "./Progresso.module.css";

// Mostra quanto tempo em português: "1h 05min", "12min" ou "menos de 1min"
function formatarTempo(segundos: number): string {
  const min = Math.floor(segundos / 60);
  if (min < 1) return "menos de 1min";
  const h = Math.floor(min / 60);
  return h > 0 ? `${h}h ${String(min % 60).padStart(2, "0")}min` : `${min}min`;
}

// Janela "Meu Progresso": nível, barra de XP e estatísticas.
export default function Progresso() {
  const nome = useProgresso((s) => s.nome);
  const licoesConcluidas = useProgresso((s) => s.licoesConcluidas);
  const missoesConcluidas = useProgresso((s) => s.missoesConcluidas);
  const xpMissoes = useProgresso((s) => s.xpMissoes);
  const teclas = useProgresso((s) => s.teclas);
  const segundos = useProgresso((s) => s.segundosCodando);
  const conquistas = useProgresso((s) => s.conquistas);

  const xp = xpTotal(licoesConcluidas.length, missoesConcluidas, xpMissoes);
  const nivel = infoNivel(xp);
  // Barra: quanto já andou DENTRO do nível atual (no nível máximo fica cheia)
  const porcento = nivel.xpParaProximo ? Math.min(100, (nivel.xpDoNivel / nivel.xpParaProximo) * 100) : 100;

  const estatisticas = [
    { rotulo: "Lições feitas", valor: `${licoesConcluidas.length} de ${MODULO_1.licoes.length}` },
    { rotulo: "Missões feitas", valor: `${missoesConcluidas.length} de ${MISSOES.length}` },
    { rotulo: "Teclas digitadas", valor: teclas.toLocaleString("pt-BR") },
    { rotulo: "Tempo codando", valor: formatarTempo(segundos) },
  ];

  return (
    <div className={styles.app}>
      <section className={styles.cartao} aria-label="Seu nível">
        <Avatar tamanho={64} />
        <div className={styles.dados}>
          <p className={styles.nome}>{nome || "Jogador"}</p>
          <p className={styles.titulo}>
            Nível {nivel.indice + 1}: {nivel.titulo}
          </p>
          <div
            className={styles.barra}
            role="progressbar"
            aria-label="XP até o próximo nível"
            aria-valuemin={0}
            aria-valuemax={nivel.xpParaProximo ?? 100}
            aria-valuenow={nivel.xpParaProximo ? nivel.xpDoNivel : 100}
          >
            <div className={styles.enchimento} style={{ width: `${porcento}%` }} />
          </div>
          <p className={styles.xp}>
            {xp} XP no total
            {nivel.xpParaProximo
              ? ` · faltam ${nivel.xpParaProximo - nivel.xpDoNivel} pra ${nivel.proximoTitulo}`
              : " · nível máximo, lenda! :D"}
          </p>
        </div>
      </section>

      <h3 className={styles.secao}>Estatísticas</h3>
      <ul className={styles.grade}>
        {estatisticas.map((e) => (
          <li key={e.rotulo} className={styles.item}>
            <span className={styles.valor}>{e.valor}</span>
            <span className={styles.rotulo}>{e.rotulo}</span>
          </li>
        ))}
      </ul>

      <h3 className={styles.secao}>
        Conquistas ({conquistas.length} de {CONQUISTAS.length})
      </h3>
      <ul className={styles.conquistas}>
        {CONQUISTAS.map((c) => {
          const ganhou = conquistas.includes(c.id);
          // As que ainda não dá pra ganhar ficam um mistério ("???")
          const segredo = !ganhou && !c.disponivel;
          return (
            <li key={c.id} className={`${styles.conquista} ${ganhou ? styles.ganha : styles.trancada}`}>
              <Icone nome={ganhou ? "trofeu" : "cadeado"} tamanho={32} />
              <div>
                <strong>{segredo ? "???" : c.titulo}</strong>
                <span>{segredo ? "Em breve..." : c.descricao}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
