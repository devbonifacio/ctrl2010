"use client";

import { useEffect } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cancelarTimersQuarto, useQuarto } from "@/lib/quarto";
import { useViewport } from "@/lib/useViewport";
import Ambientacao from "./Ambientacao";
import BoaNoite from "./BoaNoite";
import Fio from "./Fio";
import { cameraDentro, cameraFora, medirTela, PALCO_H, PALCO_W } from "./geometria";
import Sala from "./Sala";
import styles from "./Cena.module.css";

// A GRANDE IDEIA: o desktop (children) NUNCA é desmontado nem recriado.
// A hierarquia  palco > camera > tela > crt > conteudo > {children}  é sempre a mesma;
// só mudam os estilos. Assim, o que o jogador estava fazendo (código digitado, janelas) fica intacto.
//
//  - Modo normal (cena "jogo"): todos esses divs ocupam a tela toda e sem transform: o jogo é puro.
//  - Modo cena: o palco vira o quarto (1600x900), a `tela` vira o retângulo do monitor,
//    e o `conteudo` (do tamanho real da janela) é ENCOLHIDO pra caber na tela do monitor.
export default function Cena({ children }: { children: ReactNode }) {
  const cena = useQuarto((s) => s.cena);
  const crt = useQuarto((s) => s.crt);
  const luz = useQuarto((s) => s.luz);
  const escuro = useQuarto((s) => s.escuro);
  const puxarFio = useQuarto((s) => s.puxarFio);
  const { W, H } = useViewport();

  // Se o componente sair da tela no meio da cena, cancela os timers e zera o estado
  useEffect(() => {
    return () => {
      cancelarTimersQuarto();
      useQuarto.setState({ cena: "jogo", crt: "ligado", luz: true, escuro: false, fim: false });
    };
  }, []);

  const emCena = cena !== "jogo";
  const m = medirTela(W, H);
  const fora = cameraFora(W, H);

  // Em que enquadramento a câmera está? (dentro do monitor ou vendo o quarto)
  const noMonitor = cena === "jogo" || cena === "preparando" || cena === "voltando";
  const animando = cena === "saindo" || cena === "voltando";

  const estiloCamera: CSSProperties = emCena
    ? {
        position: "absolute",
        left: 0,
        top: 0,
        width: PALCO_W,
        height: PALCO_H,
        transformOrigin: "0 0",
        willChange: "transform",
        transform: noMonitor ? cameraDentro(W, H) : fora.transform,
        // a animação de ~2,2s: o navegador interpola de um enquadramento pro outro
        transition: animando ? "transform 2.2s cubic-bezier(0.6, 0, 0.25, 1)" : "none",
      }
    : { position: "absolute", inset: 0 };

  const estiloTela: CSSProperties = emCena
    ? {
        position: "absolute",
        left: m.telaX,
        top: m.telaY,
        width: m.telaW,
        height: m.telaH,
        overflow: "hidden",
        background: "#000",
        borderRadius: noMonitor ? 0 : 8, // dentro do monitor a tela é a janela toda (sem cantos redondos)
      }
    : { position: "absolute", inset: 0 };

  // O jogo continua com o tamanho REAL da janela (W x H); aqui só encolhemos pra caber na tela do monitor
  const estiloConteudo: CSSProperties = emCena
    ? { position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `scale(${m.telaW / W})` }
    : { position: "absolute", inset: 0 };

  const classeCRT = `${styles.crt} ${
    crt === "desligando" ? styles.desligando : crt === "desligado" ? styles.desligado : crt === "ligando" ? styles.ligando : ""
  }`;

  return (
    <div className={`${styles.palco} ${emCena ? styles.noite : ""}`}>
      <div className={styles.camera} style={estiloCamera}>
        {emCena && <Sala monitorLigado={crt === "ligado" || crt === "ligando"} bugueDormindo={escuro} />}

        <div className={styles.tela} style={estiloTela}>
          <div className={classeCRT}>
            {/* inert: enquanto é cena, o jogo não recebe clique nem foco de teclado */}
            <div style={estiloConteudo} inert={emCena}>
              {children}
            </div>
          </div>
          {/* linhas de varredura + escurecer as bordas: some quando a câmera entra no monitor */}
          {emCena && <div className={styles.vidro} style={{ opacity: noMonitor ? 0 : 1 }} />}
        </div>

        {emCena && (
          <>
            <Ambientacao luz={luz} escuro={escuro} dica={cena === "mesa"} />
            <Fio focar={cena === "mesa"} escala={fora.escala} aoPuxar={puxarFio} />
          </>
        )}
      </div>

      {emCena && <BoaNoite />}
    </div>
  );
}
