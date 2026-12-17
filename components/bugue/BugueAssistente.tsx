"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { bugue, saudarUmaVez, useBugue } from "@/lib/bugue";
import { useQuarto } from "@/lib/quarto";
import { useViewport } from "@/lib/useViewport";
import BalaoBugue from "./BalaoBugue";
import BugueSprite from "./BugueSprite";
import MenuBugue from "./MenuBugue";
import styles from "./BugueAssistente.module.css";

const TAMANHO = 96; // px do Bugue na tela
const BARRA = 40; // altura da barra de tarefas: o Bugue vive acima dela
const MARGEM = 14;
const DISTANCIA_DESVIO = 150; // se o cursor do editor chegar a menos disso, ele sai do caminho

const limitar = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

// O assistente: o Bugue "morando" num canto da tela, arrastável, com balão e menu de botão direito.
export default function BugueAssistente() {
  const { W, H: Htotal } = useViewport();
  const H = Htotal - BARRA; // área livre (sem a barra de tarefas)

  const escondido = useBugue((s) => s.escondido);
  const pos = useBugue((s) => s.pos);
  const animacao = useBugue((s) => s.animacao);
  const rodada = useBugue((s) => s.rodada);
  const falando = useBugue((s) => s.falando);
  const fala = useBugue((s) => s.fala);
  const cursor = useBugue((s) => s.cursor);
  const dormindo = useBugue((s) => s.dormindo);
  const terminouAnimacao = useBugue((s) => s.terminouAnimacao);
  const cena = useQuarto((s) => s.cena);

  const [arrasto, setArrasto] = useState<{ left: number; top: number } | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const origem = useRef<{ x: number; y: number; left: number; top: number; moveu: boolean } | null>(null);
  const ultimaAtividade = useRef(0);

  // Saudação (acenar) na primeira vez que o desktop aparece na sessão
  useEffect(() => {
    const t = setTimeout(saudarUmaVez, 900);
    return () => clearTimeout(t);
  }, []);

  // Qualquer movimento/tecla = "o jogador está aqui": reinicia o sono (e acorda se dormiu sozinho)
  useEffect(() => {
    function aoMexer() {
      const agora = Date.now();
      if (agora - ultimaAtividade.current < 1000) return; // não precisa avisar a cada pixel do mouse
      ultimaAtividade.current = agora;
      bugue.atividade();
    }
    window.addEventListener("pointermove", aoMexer);
    window.addEventListener("pointerdown", aoMexer);
    window.addEventListener("keydown", aoMexer);
    return () => {
      window.removeEventListener("pointermove", aoMexer);
      window.removeEventListener("pointerdown", aoMexer);
      window.removeEventListener("keydown", aoMexer);
    };
  }, []);

  // Durante a cena do "Ir Dormir" (quarto) ou escondido: não desenha nada
  if (escondido || cena !== "jogo") return null;

  // ===== Onde ele fica =====
  const maxLeft = Math.max(W - TAMANHO, 0);
  const maxTop = Math.max(H - TAMANHO, 0);
  const casaLeft = pos ? pos.fx * maxLeft : maxLeft - MARGEM;
  const casaTop = pos ? pos.fy * maxTop : maxTop - MARGEM / 2;

  // Desvio: se o cursor do editor está perto do "cantinho" dele, ele desliza pro lado oposto da tela.
  // (A distância é medida até a casa dele, não até onde ele está agora: assim não fica fugindo e voltando.)
  const perto = cursor !== null && Math.hypot(cursor.x - (casaLeft + TAMANHO / 2), cursor.y - (casaTop + TAMANHO / 2)) < DISTANCIA_DESVIO;
  const left = arrasto ? arrasto.left : perto ? maxLeft - casaLeft : casaLeft;
  const top = arrasto ? arrasto.top : casaTop;

  // O balão abre pro lado que tem mais espaço (e pra baixo se o Bugue estiver colado no topo)
  const lado = left < W / 2 ? "direita" : "esquerda";
  const abaixo = top < 150;

  // ===== Arrastar =====
  function aoApertar(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    // Botões do balão ([Mostrar dica], X...) ficam DENTRO do Bugue: se capturássemos o ponteiro aqui,
    // o clique deles seria engolido. Clicou num botão? Não é arrasto.
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    origem.current = { x: e.clientX, y: e.clientY, left, top, moveu: false };
  }

  function aoMover(e: PointerEvent<HTMLDivElement>) {
    const o = origem.current;
    if (!o) return;
    const dx = e.clientX - o.x;
    const dy = e.clientY - o.y;
    if (!o.moveu && Math.hypot(dx, dy) < 4) return; // movimento minúsculo = ainda é um clique
    o.moveu = true;
    setArrasto({ left: limitar(o.left + dx, 0, maxLeft), top: limitar(o.top + dy, 0, maxTop) });
  }

  function aoSoltar() {
    const o = origem.current;
    origem.current = null;
    if (o?.moveu && arrasto) {
      // Salva a posição como fração da área livre (resiste a mudar o tamanho da janela)
      useBugue.getState().definirPos({ fx: maxLeft ? arrasto.left / maxLeft : 1, fy: maxTop ? arrasto.top / maxTop : 1 });
    } else if (useBugue.getState().dormindo) {
      useBugue.getState().acordar(); // clique nele acorda
    }
    setArrasto(null);
  }

  function aoBotaoDireito(e: MouseEvent) {
    e.preventDefault();
    setMenu({ x: e.clientX, y: e.clientY });
  }

  function aoTeclar(e: KeyboardEvent) {
    if (e.key === "Enter") bugue.animar();
  }

  const animacaoNaTela = dormindo ? "dormir" : animacao === "parado" && falando ? "falar" : animacao;

  return (
    <>
      <div
        className={`${styles.bugue} ${arrasto ? styles.arrastando : ""}`}
        style={{ left, top, width: TAMANHO, height: TAMANHO }}
        role="button"
        tabIndex={0}
        aria-label="Bugue, seu assistente. Enter anima, botão direito abre o menu"
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onDoubleClick={bugue.motivar}
        onContextMenu={aoBotaoDireito}
        onKeyDown={aoTeclar}
      >
        <BugueSprite animacao={animacaoNaTela} rodada={rodada} tamanho={TAMANHO} aoTerminar={terminouAnimacao} />
        {fala && (
          <div className={abaixo ? styles.balaoAbaixo : undefined}>
            <BalaoBugue key={fala.id} fala={fala} lado={lado} />
          </div>
        )}
      </div>

      {menu && <MenuBugue x={menu.x} y={menu.y} aoFechar={() => setMenu(null)} />}
    </>
  );
}
