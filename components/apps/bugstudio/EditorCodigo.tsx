"use client";

import { useEffect, useRef } from "react";
import Editor, { loader } from "@monaco-editor/react";
import type { BeforeMount, OnMount } from "@monaco-editor/react";
import { useConfig } from "@/lib/config";
import { tocar } from "@/lib/sons";

// O Monaco é servido pelo próprio jogo (public/monaco, copiado por scripts/copiar-monaco.mjs).
// Sem isso a biblioteca tentaria baixar de uma CDN na internet.
loader.config({ paths: { vs: "/monaco/vs" } });

// Temas com as cores nostálgicas do GDD (claro: #F5F5F0 / azul 2010; escuro: #1E1E1E)
const definirTemas: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("bugstudio-claro", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "tag", foreground: "0A58D6", fontStyle: "bold" },
      { token: "delimiter.html", foreground: "0A58D6" },
      { token: "attribute.name", foreground: "C25D00" },
      { token: "attribute.value", foreground: "0A8A22" },
      { token: "comment", foreground: "8A8A8A", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#F5F5F0",
      "editor.lineHighlightBackground": "#FFF3B8",
      "editorLineNumber.foreground": "#7F9BB8",
      "editorLineNumber.activeForeground": "#0A58D6",
      "editorGutter.background": "#E9E7DF",
    },
  });
  monaco.editor.defineTheme("bugstudio-escuro", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "tag", foreground: "5BB0FF", fontStyle: "bold" },
      { token: "delimiter.html", foreground: "5BB0FF" },
      { token: "attribute.name", foreground: "FFB454" },
      { token: "attribute.value", foreground: "8DF08A" },
      { token: "comment", foreground: "7A8A99", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#1E1E1E",
      "editor.lineHighlightBackground": "#2A2D33",
    },
  });
};

interface Props {
  valorInicial: string; // só usado na abertura: depois quem manda no texto é o próprio Monaco
  aoMudar: (novo: string) => void;
  aoMoverCursor: (linha: number, coluna: number) => void;
  aoCursorNaTela: (pos: { x: number; y: number } | null) => void; // posição em px da janela (o Bugue desvia dele)
  aoTecla: () => void; // a cada tecla de caractere digitada (estatística "teclas digitadas")
  aoExecutar: () => void;
  aoSalvar: () => void;
  destaqueLinha: number | null; // dica nível 2: linha pintada de amarelo
  fantasma: string | null; // dica nível 3: peça em cinza que aparece no cursor
}

export default function EditorCodigo({
  valorInicial,
  aoMudar,
  aoMoverCursor,
  aoCursorNaTela,
  aoTecla,
  aoExecutar,
  aoSalvar,
  destaqueLinha,
  fantasma,
}: Props) {
  const tema = useConfig((s) => s.tema);

  // As decorações (linha destacada e fantasma) são redesenhadas quando as props mudam OU o cursor anda.
  // Guardamos o que desenhar numa ref e a função de desenhar noutra (ela só existe depois do onMount).
  const dica = useRef({ destaqueLinha, fantasma });
  const redesenhar = useRef<() => void>(() => {});
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const fantasmaAnterior = useRef<string | null>(null);
  useEffect(() => {
    dica.current = { destaqueLinha, fantasma };
    // Pediu o texto fantasma agora? Leva o cursor pro fim da linha destacada e foca o editor,
    // senão o cinza apareceria no lugar onde o cursor tinha ficado (que pode estar longe).
    const editor = editorRef.current;
    const modelo = editor?.getModel();
    if (editor && modelo && fantasma && fantasma !== fantasmaAnterior.current && destaqueLinha) {
      const l = Math.min(Math.max(destaqueLinha, 1), modelo.getLineCount());
      editor.setPosition({ lineNumber: l, column: modelo.getLineMaxColumn(l) });
      editor.revealLineInCenterIfOutsideViewport(l);
      editor.focus();
    }
    fantasmaAnterior.current = fantasma;
    redesenhar.current();
  }, [destaqueLinha, fantasma]);

  // Os atalhos são registrados UMA vez no onMount, então guardamos as funções mais recentes
  // numa ref (senão o atalho ficaria "preso" no código antigo).
  const acoes = useRef({ aoExecutar, aoSalvar });
  useEffect(() => {
    acoes.current = { aoExecutar, aoSalvar };
  });

  const aoMontar: OnMount = (editor, monaco) => {
    // Monaco diz onde o cursor está DENTRO do editor; somamos a posição do editor na janela
    const avisarCursorNaTela = () => {
      const pos = editor.getPosition();
      const dentro = pos ? editor.getScrolledVisiblePosition(pos) : null;
      const caixa = editor.getDomNode()?.getBoundingClientRect();
      aoCursorNaTela(dentro && caixa ? { x: caixa.left + dentro.left, y: caixa.top + dentro.top + dentro.height / 2 } : null);
    };
    editorRef.current = editor;
    // Decorações das dicas. O Monaco troca todas de uma vez a cada "set".
    const decoracoes = editor.createDecorationsCollection();
    redesenhar.current = () => {
      const modelo = editor.getModel();
      const pos = editor.getPosition();
      const { destaqueLinha: linha, fantasma: peca } = dica.current;
      const lista: Array<Parameters<typeof decoracoes.set>[0][number]> = [];

      if (modelo && linha) {
        const l = Math.min(Math.max(linha, 1), modelo.getLineCount());
        lista.push({ range: { startLineNumber: l, startColumn: 1, endLineNumber: l, endColumn: 1 }, options: { isWholeLine: true, className: "linha-dica-bugue" } });
      }
      if (modelo && pos && peca) {
        // Se o jogador já digitou o começo da peça ("<h" de "<h1>"), mostra só o que falta
        const antes = modelo.getValueInRange({ startLineNumber: pos.lineNumber, startColumn: 1, endLineNumber: pos.lineNumber, endColumn: pos.column });
        let falta = peca;
        for (let k = Math.min(peca.length, antes.length); k > 0; k--) {
          if (peca.startsWith(antes.slice(-k))) {
            falta = peca.slice(k);
            break;
          }
        }
        if (falta) {
          lista.push({
            range: { startLineNumber: pos.lineNumber, startColumn: pos.column, endLineNumber: pos.lineNumber, endColumn: pos.column },
            // showIfCollapsed: a posição é um ponto (início = fim), então precisa avisar o Monaco pra desenhar mesmo assim
            options: { showIfCollapsed: true, after: { content: falta, inlineClassName: "fantasma-bugue" } },
          });
        }
      }
      decoracoes.set(lista);
    };
    editor.onDidChangeModelContent(() => redesenhar.current());
    redesenhar.current();

    editor.onDidChangeCursorPosition((e) => {
      aoMoverCursor(e.position.lineNumber, e.position.column);
      avisarCursorNaTela();
      redesenhar.current();
    });
    editor.onDidScrollChange(avisarCursorNaTela);
    avisarCursorNaTela();
    editor.onKeyDown((e) => {
      if (e.browserEvent.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        tocar("tecla");
        aoTecla();
      }
    });
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => acoes.current.aoExecutar());
    editor.addCommand(monaco.KeyCode.F5, () => acoes.current.aoExecutar());
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => acoes.current.aoSalvar());
    editor.focus();
  };

  return (
    <Editor
      height="100%"
      language="html"
      // defaultValue (e NÃO value): se o React controlasse o texto, digitar rápido faria o estado
      // atrasado sobrescrever o editor e embaralhar as letras.
      defaultValue={valorInicial}
      theme={tema === "escuro" ? "bugstudio-escuro" : "bugstudio-claro"}
      beforeMount={definirTemas}
      onMount={aoMontar}
      onChange={(v) => aoMudar(v ?? "")}
      loading={<p style={{ padding: 12 }}>Carregando editor...</p>}
      options={{
        fontFamily: 'Consolas, "Courier New", monospace',
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true, // acompanha o tamanho da janela
        tabSize: 2,
        // Sem "ajuda demais": aprender é digitar. Nada de autocompletar nem fechar tag sozinho.
        quickSuggestions: false,
        suggestOnTriggerCharacters: false,
        wordBasedSuggestions: "off",
        parameterHints: { enabled: false },
        autoClosingBrackets: "never",
        autoClosingQuotes: "never",
        autoSurround: "never",
        acceptSuggestionOnEnter: "off",
        renderLineHighlight: "all",
      }}
    />
  );
}
