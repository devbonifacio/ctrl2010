"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icone from "@/components/ui/Icone";
import type { Missao } from "@/content/missoes/tipos";
import { LINHAS_EXTRAS, TEMPO_LIMITE_MS, lerDocumento, montarSrcDoc } from "@/lib/executar";
import type { MensagemDoIframe } from "@/lib/executar";
import { falaMissaoCumprida } from "@/content/bugue";
import { bugue, contexto } from "@/lib/bugue";
import { notificar } from "@/lib/notificacoes";
import { conquistar } from "@/lib/conquistas";
import {
  BONUS_NA_RACA,
  CUSTO_NIVEL,
  NIVEL_MAXIMO,
  chaveDica,
  descontoDaMissao,
  objetivosPendentes,
  proximaPeca,
} from "@/lib/dicas";
import { useProgresso } from "@/lib/progresso";
import { calcularXpMissao, infoNivel, xpDoEstado } from "@/lib/xp";
import { tocar } from "@/lib/sons";
import EditorCodigo from "./EditorCodigo";
import PainelObjetivos from "./PainelObjetivos";
import SaidaConsole from "./SaidaConsole";
import type { LinhaSaida, TipoLinha } from "./SaidaConsole";
import styles from "./BugStudio.module.css";

// A missão vem de fora (BugStudioApp escolhe: a que o jogador aceitou no Correio).
// O pai usa key={missao.id}, então trocar de missão remonta o BugStudio inteiro com o estado limpo.
export default function BugStudio({ missao }: { missao: Missao }) {
  // Código: o que o jogador salvou da última vez, ou o código inicial da missão
  const [codigo, setCodigo] = useState(() => useProgresso.getState().codigos[missao.id] ?? missao.codigoInicial);
  const [linhas, setLinhas] = useState<LinhaSaida[]>([]);
  const [passou, setPassou] = useState<Record<string, boolean>>({});
  const [srcDoc, setSrcDoc] = useState<string | null>(null);
  const [executando, setExecutando] = useState(false);
  const [cursor, setCursor] = useState({ linha: 1, coluna: 1 });
  // Dicas: qual objetivo está com a linha destacada (nível 2+) e qual peça fantasma foi pedida (nível 3)
  const [destaqueObj, setDestaqueObj] = useState<string | null>(null);
  const [fantasmaPedido, setFantasmaPedido] = useState<{ objetivo: string; peca: string } | null>(null);

  const iframe = useRef<HTMLIFrameElement>(null);
  const token = useRef(""); // identifica a execução atual (mensagens de execuções antigas são ignoradas)
  const contagem = useRef({ erros: 0, avisos: 0 });
  const proximoId = useRef(0);
  const limite = useRef<ReturnType<typeof setTimeout> | null>(null);

  const escrever = useCallback((tipo: TipoLinha, texto: string) => {
    setLinhas((l) => [...l, { id: proximoId.current++, tipo, texto }]);
  }, []);

  // A página terminou de carregar: roda os testes dos objetivos no DOM (cópia inerte) e mostra o relatório
  const finalizar = useCallback(
    (html: string) => {
      const doc = lerDocumento(html);
      const resultado: Record<string, boolean> = {};
      for (const o of missao.objetivos) {
        try {
          resultado[o.id] = o.teste(doc);
        } catch {
          resultado[o.id] = false; // um teste que quebra conta como "não passou"
        }
      }
      setPassou(resultado);

      const { erros, avisos } = contagem.current;
      const feitos = missao.objetivos.filter((o) => resultado[o.id]).length;
      const total = missao.objetivos.length;

      escrever("sistema", `${erros} erro(s), ${avisos} aviso(s)`);
      if (erros === 0) escrever("ok", "Build bem-sucedido");
      else escrever("erro", "Build concluído com erros");
      escrever("sistema", `Objetivos: ${feitos} de ${total}`);

      if (feitos === total && erros === 0) {
        escrever("ok", `Missão cumprida! ${missao.cliente} adorou o site.`);
        const progresso = useProgresso.getState();
        const primeiraVez = !progresso.missoesConcluidas.includes(missao.id);
        // Resultado das dicas: sem nenhuma = bônus "Na Raça"; com dicas = desconto no XP
        const desconto = descontoDaMissao(missao, progresso.dicas);
        if (desconto === 0) escrever("ok", `Sem nenhuma dica: Na Raça! Bônus de +${BONUS_NA_RACA}% de XP.`);
        else escrever("sistema", `Dicas usadas: −${desconto}% de XP nesta missão.`);
        if (primeiraVez) {
          const xp = calcularXpMissao(missao, progresso.dicas);
          const nivelAntes = infoNivel(xpDoEstado(progresso)).indice;
          progresso.concluirMissao(missao.id, xp);
          const nivelDepois = infoNivel(xpDoEstado(useProgresso.getState()));
          escrever("ok", `Você ganhou ${xp} XP!`);
          notificar({ tipo: "info", titulo: "Missão cumprida!", texto: `+${xp} XP · ${missao.cliente}` });
          if (desconto === 0) conquistar("naRaca"); // missão cumprida sem nenhuma dica
          tocar("missao");
          // O Bugue comemora citando o XP (e o nível novo, se subiu)
          bugue.fazer("comemorar", falaMissaoCumprida(contexto(), xp, nivelDepois.indice > nivelAntes ? nivelDepois.titulo : undefined));
        } else {
          escrever("sistema", "Missão já concluída antes: refazer não rende XP de novo.");
          tocar("missao");
          bugue.dizer("comemorar", "comemorar");
        }
      } else {
        tocar(erros > 0 ? "erro" : "notificacao");
        if (erros > 0) bugue.dizer("tonto", "erro"); // erro: o Bugue fica tonto
      }
      setExecutando(false);
    },
    [escrever, missao],
  );


  // Recebe as mensagens do espião que roda dentro do iframe (ver lib/executar.ts)
  useEffect(() => {
    function aoReceber(e: MessageEvent<MensagemDoIframe>) {
      // Só aceita mensagens do NOSSO iframe e da execução atual
      if (e.source !== iframe.current?.contentWindow) return;
      const msg = e.data;
      if (!msg || msg.token !== token.current) return;

      if (msg.tipo === "log") {
        if (msg.nivel === "warn") contagem.current.avisos++;
        if (msg.nivel === "error") contagem.current.erros++;
        const tipo: TipoLinha = msg.nivel === "error" ? "erro" : msg.nivel === "warn" ? "aviso" : msg.nivel === "alert" ? "alert" : "log";
        escrever(tipo, msg.texto);
      } else if (msg.tipo === "erro") {
        contagem.current.erros++;
        const onde = msg.linha ? ` (linha ${Math.max(msg.linha - LINHAS_EXTRAS, 1)})` : "";
        escrever("erro", `Erro: ${msg.texto}${onde}`);
      } else if (msg.tipo === "pronto") {
        if (limite.current) clearTimeout(limite.current);
        finalizar(msg.html);
      }
    }
    window.addEventListener("message", aoReceber);
    return () => window.removeEventListener("message", aoReceber);
  }, [escrever, finalizar]);

  // Limpa o timer de limite se a janela for fechada no meio de uma execução
  useEffect(
    () => () => {
      if (limite.current) clearTimeout(limite.current);
    },
    [],
  );

  // Enquanto o BugStudio está aberto, o Bugue "observa" a digitação (30s parado = ele fica pensando)
  // e desvia do cursor. Ao fechar a janela, ele para de observar.
  // Depois de 60s parado ele também OFERECE uma dica (a função chama sempre a versão mais nova via ref).
  const oferta = useRef<() => void>(() => {});
  useEffect(() => {
    bugue.observarDigitacao(true, () => oferta.current());
    return () => {
      bugue.observarDigitacao(false);
      bugue.cursorEm(null);
    };
  }, []);

  // Estatística "horas codando": a cada 10s com o BugStudio aberto (e a aba visível) soma 10 segundos
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") useProgresso.getState().somarSegundos(10);
    }, 10000);
    return () => clearInterval(id);
  }, []);

  // O que as dicas mostram é calculado do código ATUAL: se o jogador resolve o objetivo, o destaque some sozinho
  const pendentes = useMemo(() => objetivosPendentes(missao, codigo), [missao, codigo]);
  const linhaDestaque = useMemo(() => {
    const o = pendentes.find((p) => p.id === destaqueObj);
    return o ? o.dicas.linha(codigo.split(/\r?\n/)) : null;
  }, [pendentes, destaqueObj, codigo]);
  const fantasma = useMemo(() => {
    const o = fantasmaPedido && pendentes.find((p) => p.id === fantasmaPedido.objetivo);
    // Só mostra enquanto aquela peça ainda é a próxima que falta; digitou, some
    return o && proximaPeca(o.dicas.fantasma, codigo) === fantasmaPedido.peca ? fantasmaPedido.peca : null;
  }, [pendentes, fantasmaPedido, codigo]);

  // Botão 💡 Dica: pega o primeiro objetivo que ainda não passou e entrega o PRÓXIMO nível dele
  function pedirDica() {
    tocar("clique");
    const alvo = objetivosPendentes(missao, codigo)[0];
    if (!alvo) {
      bugue.fazer("acenar", "Tá tudo certinho no seu código! Aperta Executar pra conferir. :)");
      return;
    }
    const progresso = useProgresso.getState();
    const chave = chaveDica(missao.id, alvo.id);
    const antes = progresso.dicas[chave] ?? 0;
    const descontoAntes = descontoDaMissao(missao, progresso.dicas);
    const nivel = Math.min(antes + 1, NIVEL_MAXIMO); // no nível 3, pedir de novo mostra a próxima peça sem custo extra
    progresso.registrarDica(chave, nivel);
    const descontoDepois = descontoDaMissao(missao, useProgresso.getState().dicas);
    if (descontoDepois > descontoAntes) escrever("sistema", `Dica nível ${nivel} usada: −${CUSTO_NIVEL[nivel]}% de XP nesta missão.`);

    if (nivel === 1) {
      setDestaqueObj(null);
      setFantasmaPedido(null);
      bugue.fazer("dica", alvo.dicas.pista);
    } else if (nivel === 2) {
      setDestaqueObj(alvo.id);
      setFantasmaPedido(null);
      bugue.fazer("apontar", "Olha a linha que eu pintei no editor. É por ali que você precisa mexer!");
    } else {
      setDestaqueObj(alvo.id);
      const peca = proximaPeca(alvo.dicas.fantasma, codigo);
      setFantasmaPedido(peca ? { objetivo: alvo.id, peca } : null);
      bugue.fazer(
        "apontar",
        peca
          ? "Em cinza, no editor, tá a próxima peça. Eu não digito por você: digita aí! :P"
          : "Já tem as peças todas aí! Confere se o texto tá certinho e se nenhuma tag ficou sem fechar.",
      );
    }
  }

  // Parou 60s: o Bugue pergunta. Só cobra XP se o jogador aceitar.
  useEffect(() => {
    oferta.current = () => {
      if (objetivosPendentes(missao, codigo).length === 0) return;
      bugue.fazer("dica", {
        texto: "Tá parado faz um tempinho... Quer uma dica? Ela custa um pouquinho de XP.",
        botoes: [{ rotulo: "Mostrar dica", acao: pedirDica }, { rotulo: "Agora não" }],
      });
    };
  });

  function executar() {
    if (executando) return;
    tocar("clique");
    conquistar("helloWorld"); // executou o primeiro código
    useProgresso.getState().salvarCodigo(missao.id, codigo); // executar também salva
    token.current = crypto.randomUUID();
    contagem.current = { erros: 0, avisos: 0 };
    setLinhas([{ id: proximoId.current++, tipo: "sistema", texto: "Compilando..." }]);
    setExecutando(true);
    setSrcDoc(montarSrcDoc(codigo, token.current));

    // Se o código travar (ex: while(true)), a gente desiste depois de alguns segundos
    if (limite.current) clearTimeout(limite.current);
    limite.current = setTimeout(() => {
      token.current = ""; // ignora qualquer mensagem que chegue depois
      setSrcDoc("");
      escrever("erro", "Tempo esgotado: o programa demorou demais (será que tem um loop infinito?)");
      escrever("erro", "Build falhou");
      tocar("erro");
      setExecutando(false);
    }, TEMPO_LIMITE_MS);
  }

  function salvar() {
    useProgresso.getState().salvarCodigo(missao.id, codigo);
    tocar("clique");
    escrever("sistema", "index.html salvo.");
  }

  const feitos = missao.objetivos.filter((o) => passou[o.id]).length;

  return (
    <div className={styles.ide}>
      {/* Barra de menu: ainda só enfeite (os menus de verdade ficam pra uma fase futura) */}
      <div className={styles.menu} aria-hidden="true">
        {["Arquivo", "Editar", "Exibir", "Executar", "Ajuda"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div className={styles.ferramentas}>
        <button type="button" className={`${styles.botao} ${styles.executar}`} onClick={executar} disabled={executando}>
          <Icone nome="play" tamanho={18} /> {executando ? "Executando..." : "Executar"}
        </button>
        <button type="button" className={styles.botao} onClick={salvar}>
          <Icone nome="disquete" tamanho={18} /> Salvar
        </button>
        <button type="button" className={styles.botao} onClick={pedirDica} title="Pedir uma dica ao Bugue (custa um pouco de XP)">
          <Icone nome="lampada" tamanho={18} /> Dica
        </button>
        <span className={styles.titulo}>Missão: {missao.titulo}</span>
      </div>

      <div className={styles.principal}>
        <aside className={styles.lateral}>
          <PainelObjetivos missao={missao} passou={passou} />
        </aside>

        <section className={styles.editor}>
          <EditorCodigo
            valorInicial={codigo}
            aoMudar={(novo) => {
              setCodigo(novo);
              bugue.digitou();
              useProgresso.getState().salvarCodigo(missao.id, novo); // salva sozinho: dormir/fechar não perde nada
            }}
            aoCursorNaTela={bugue.cursorEm}
            aoTecla={useProgresso.getState().somarTecla}
            aoMoverCursor={(linha, coluna) => setCursor({ linha, coluna })}
            aoExecutar={executar}
            aoSalvar={salvar}
            destaqueLinha={linhaDestaque}
            fantasma={fantasma}
          />
        </section>

        <section className={styles.previa}>
          <h3 className={styles.cabecalhoVerde}>Pré-visualização</h3>
          <div className={styles.moldura}>
            {/* O código do jogador roda SÓ aqui, no iframe isolado (sandbox sem allow-same-origin) */}
            <iframe ref={iframe} title="Pré-visualização do site" sandbox="allow-scripts" srcDoc={srcDoc ?? undefined} />
            {srcDoc === null && <p className={styles.aviso}>Aperte Executar pra ver o seu site aqui.</p>}
          </div>
        </section>
      </div>

      <section className={styles.saida}>
        <h3 className={styles.cabecalhoAzul}>Saída / Console</h3>
        <SaidaConsole linhas={linhas} />
      </section>

      <div className={styles.status}>
        <span>
          Ln {cursor.linha}, Col {cursor.coluna}
        </span>
        <span>HTML</span>
        <span>UTF-8</span>
        <span className={styles.direita}>
          {executando ? "Executando..." : `Objetivos ${feitos}/${missao.objetivos.length}`}
        </span>
      </div>
    </div>
  );
}
