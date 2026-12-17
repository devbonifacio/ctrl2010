"use client";

import { useEffect, useRef, useState } from "react";
import PainelControle from "@/components/apps/PainelControle";
import { CREDITOS, MANUAL } from "@/content/menu/textos";
import { pararMusicaMenu, tocarMusicaMenu } from "@/lib/musicaMenu";
import { usePersonagem } from "@/lib/personagem";
import { useProgresso } from "@/lib/progresso";
import { apagarProgresso, temProgresso } from "@/lib/save";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import BotaoSomMenu from "./BotaoSomMenu";
import DialogoMenu from "./DialogoMenu";
import MenuFundo from "./MenuFundo";
import styles from "./MenuInicial.module.css";

type IdItem = "novo" | "continuar" | "opcoes" | "manual" | "creditos" | "sair";
type Dialogo = "confirmarNovo" | "opcoes" | "manual" | "creditos" | null;

export default function MenuInicial() {
  const irParaDesktop = useSistema((s) => s.irParaDesktop);
  const irParaNome = useSistema((s) => s.irParaNome);
  const sair = useSistema((s) => s.sair);

  // Só lê o localStorage uma vez, ao abrir o menu (função dentro do useState = "lazy init")
  const [temSave] = useState(temProgresso);
  const [indice, setIndice] = useState(temSave ? 1 : 0); // com save, já cai em "Continuar"
  const [dialogo, setDialogo] = useState<Dialogo>(null);
  const [saindo, setSaindo] = useState(false);

  const raiz = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const itens: { id: IdItem; rotulo: string; desabilitado?: boolean }[] = [
    { id: "novo", rotulo: "Novo Jogo" },
    { id: "continuar", rotulo: "Continuar", desabilitado: !temSave },
    { id: "opcoes", rotulo: "Opções" },
    { id: "manual", rotulo: "Manual" },
    { id: "creditos", rotulo: "Créditos" },
    { id: "sair", rotulo: "Sair" },
  ];

  // Mantém o foco no menu pro teclado (setas/Enter) funcionar; devolve o foco quando um diálogo fecha
  useEffect(() => {
    if (dialogo === null) raiz.current?.focus();
  }, [dialogo]);

  // Música do menu: começa quando o menu aparece e para (fade-out) quando ele sai da tela,
  // seja entrando no desktop ou clicando em Sair
  useEffect(() => {
    void tocarMusicaMenu();
    return () => pararMusicaMenu();
  }, []);

  // Se o usuário sair da página durante o "desligando", cancela o timer
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function comecarNovo() {
    // Zera na memória E no localStorage (nessa ordem: o persist reescreve a chave ao mudar o estado)
    useProgresso.getState().reiniciar();
    usePersonagem.getState().reiniciar(); // visual do personagem volta ao padrão
    apagarProgresso();
    tocar("abrir");
    irParaNome(); // primeiro o jogador escolhe o nome do personagem
  }

  function ativar(id: IdItem) {
    tocar("clique");
    switch (id) {
      case "novo":
        // Se já existe progresso, não apaga sem perguntar
        if (temSave) setDialogo("confirmarNovo");
        else comecarNovo();
        break;
      case "continuar":
        tocar("abrir");
        // Save antigo, de antes do nome existir: pede o nome antes de entrar
        if (useProgresso.getState().nome) irParaDesktop();
        else irParaNome();
        break;
      case "opcoes":
      case "manual":
      case "creditos":
        setDialogo(id);
        break;
      case "sair":
        setSaindo(true);
        tocar("desligar");
        timer.current = setTimeout(sair, 1600); // dá tempo do fade + som antes de voltar pro boot
        break;
    }
  }

  // Move a seleção pulando itens desabilitados
  function mover(passo: 1 | -1) {
    let i = indice;
    do {
      i = (i + passo + itens.length) % itens.length;
    } while (itens[i].desabilitado);
    setIndice(i);
    tocar("tecla");
  }

  function aoTeclar(e: React.KeyboardEvent) {
    if (dialogo || saindo) return; // com diálogo aberto, quem manda nas teclas é o diálogo
    if (e.key === "ArrowDown") {
      e.preventDefault();
      mover(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      mover(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      ativar(itens[indice].id);
    }
  }

  return (
    <div className={styles.tela} ref={raiz} tabIndex={0} onKeyDown={aoTeclar}>
      <MenuFundo />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/ctrl2010-logo-v2.svg" alt="Ctrl+2010" className={styles.logo} />

      <nav className={styles.lista} aria-label="Menu inicial">
        {itens.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.item} ${i === indice ? styles.ativo : ""}`}
            disabled={item.desabilitado}
            onMouseEnter={() => {
              if (!item.desabilitado && i !== indice) {
                setIndice(i);
                tocar("tecla");
              }
            }}
            onClick={() => ativar(item.id)}
          >
            {item.rotulo}
          </button>
        ))}
      </nav>

      <p className={styles.rodape}>JanelaOS 7 · Use as setas e Enter, ou o mouse</p>
      <BotaoSomMenu />

      {dialogo === "confirmarNovo" && (
        <DialogoMenu titulo="Novo Jogo" onFechar={() => setDialogo(null)}>
          <div className={styles.confirmar}>
            <p>Já existe um progresso salvo. Começar um novo jogo vai apagar tudo. Tem certeza?</p>
            <div className={styles.botoes}>
              <button type="button" className={styles.botao} onClick={comecarNovo}>
                Sim, apagar e começar
              </button>
              <button type="button" className={styles.botao} onClick={() => setDialogo(null)}>
                Cancelar
              </button>
            </div>
          </div>
        </DialogoMenu>
      )}

      {dialogo === "opcoes" && (
        <DialogoMenu titulo="Opções" onFechar={() => setDialogo(null)}>
          <PainelControle />
        </DialogoMenu>
      )}

      {dialogo === "manual" && (
        <DialogoMenu titulo="Manual" onFechar={() => setDialogo(null)}>
          <dl className={styles.texto}>
            {MANUAL.map((t) => (
              <div key={t.titulo}>
                <dt>{t.titulo}</dt>
                <dd>{t.texto}</dd>
              </div>
            ))}
          </dl>
        </DialogoMenu>
      )}

      {dialogo === "creditos" && (
        <DialogoMenu titulo="Créditos" onFechar={() => setDialogo(null)}>
          <dl className={styles.texto}>
            {CREDITOS.map((t) => (
              <div key={t.titulo}>
                <dt>{t.titulo}</dt>
                <dd>{t.texto}</dd>
              </div>
            ))}
          </dl>
        </DialogoMenu>
      )}

      {/* Ao sair: a tela vai escurecendo até ficar preta */}
      <div className={`${styles.apagar} ${saindo ? styles.apagando : ""}`} />
    </div>
  );
}
