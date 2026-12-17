"use client";

import { useState } from "react";
import type { IconeDesktop } from "@/content/desktop/icones";
import { contarNaoLidos } from "@/lib/correio";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import IconeApp from "./IconeApp";
import styles from "./DesktopIcon.module.css";

export default function DesktopIcon({ icone }: { icone: IconeDesktop }) {
  // Um clique seleciona o ícone; duplo clique abre o app (igual ao Windows)
  const [selecionado, setSelecionado] = useState(false);
  const abrir = useSistema((s) => s.abrir);
  // Só o ícone do Correio mostra o número vermelho de e-mails não lidos
  const naoLidos = useProgresso((s) => (icone.id === "correio" ? contarNaoLidos(s.emailsRecebidos, s.emailsLidos) : 0));

  return (
    <button
      type="button"
      className={`${styles.icone} ${selecionado ? styles.selecionado : ""}`}
      onClick={(e) => {
        e.stopPropagation(); // não deixa o clique chegar no fundo (que desmarca)
        setSelecionado(true);
        tocar("clique");
      }}
      onDoubleClick={() => abrir(icone.id)}
      onKeyDown={(e) => e.key === "Enter" && abrir(icone.id)} // acessível pelo teclado
      onBlur={() => setSelecionado(false)}
    >
      <span className={styles.figura}>
        <IconeApp id={icone.id} />
        {naoLidos > 0 && (
          <span className={styles.selo} aria-label={`${naoLidos} e-mail(s) não lido(s)`}>
            {naoLidos}
          </span>
        )}
      </span>
      <span className={styles.nome}>{icone.nome}</span>
    </button>
  );
}
