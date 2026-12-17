"use client";

import {
  CABELO_PADRAO,
  CABELOS,
  CORES_CABELO,
  GENEROS,
  PELES,
  ROUPAS,
} from "@/content/personagem";
import { usePersonagem } from "@/lib/personagem";
import { tocar } from "@/lib/sons";
import Boneco from "@/components/personagem/Boneco";
import Opcao from "./Opcao";
import styles from "./Grade.module.css";

export type Aba = "genero" | "cabelo" | "roupa" | "pele";

// A grade de blocos da aba escolhida. Cada bloco mostra uma miniatura do boneco
// JÁ com aquela opção aplicada (o resto do visual continua o do jogador).
export default function GradeOpcoes({ aba }: { aba: Aba }) {
  const p = usePersonagem();

  // Toca o clique e executa a troca
  const escolher = (acao: () => void) => () => {
    tocar("clique");
    acao();
  };

  return (
    <div className={styles.grade} role="tabpanel">
      {aba === "genero" &&
        GENEROS.map((gen) => (
          <Opcao key={gen.id} rotulo={gen.nome} selecionada={p.genero === gen.id} aoEscolher={escolher(() => p.definirGenero(gen.id))}>
            {/* miniatura do corpo inteiro: viewBox mais estreito, só o boneco */}
            <div className={styles.miniCorpo}>
              <Boneco {...p} genero={gen.id} cabelo={CABELO_PADRAO[gen.id]} viewBox="40 0 120 320" />
            </div>
          </Opcao>
        ))}

      {aba === "cabelo" && (
        <>
          {CABELOS.map((c) => (
            <Opcao key={c.id} rotulo={c.nome} selecionada={p.cabelo === c.id} aoEscolher={escolher(() => p.definirCabelo(c.id))}>
              {/* miniatura só da cabeça: viewBox "recortado" */}
              <div className={styles.miniCabeca}>
                <Boneco {...p} cabelo={c.id} roupa="arrumado" viewBox="40 0 120 130" />
              </div>
            </Opcao>
          ))}
          {CORES_CABELO.map((c, i) => (
            <Opcao key={c.nome} rotulo={c.nome} selecionada={p.corCabelo === i} aoEscolher={escolher(() => p.definirCorCabelo(i))}>
              <span className={styles.amostra} style={{ background: c.cor }} />
            </Opcao>
          ))}
        </>
      )}

      {aba === "roupa" &&
        ROUPAS.map((r) => (
          <Opcao key={r.id} rotulo={r.nome} selecionada={p.roupa === r.id} aoEscolher={escolher(() => p.definirRoupa(r.id))}>
            <div className={styles.miniCorpo}>
              <Boneco {...p} roupa={r.id} viewBox="20 0 160 310" />
            </div>
          </Opcao>
        ))}

      {aba === "pele" &&
        PELES.map((c, i) => (
          <Opcao key={c.nome} rotulo={c.nome} selecionada={p.pele === i} aoEscolher={escolher(() => p.definirPele(i))}>
            <span className={styles.amostra} style={{ background: c.cor }} />
          </Opcao>
        ))}
    </div>
  );
}
