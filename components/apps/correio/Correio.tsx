"use client";

import { useEffect, useState } from "react";
import { acharEmail } from "@/lib/correio";
import { useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/sons";
import ItemEmail from "./ItemEmail";
import LeituraEmail from "./LeituraEmail";
import styles from "./Correio.module.css";

// O app Correio: caixa de entrada à esquerda, e-mail aberto à direita (igual aos clientes de e-mail de 2010).
export default function Correio() {
  const recebidos = useProgresso((s) => s.emailsRecebidos);
  const lidos = useProgresso((s) => s.emailsLidos);

  // Do mais novo pro mais velho
  const emails = [...recebidos]
    .reverse()
    .map((id) => acharEmail(id))
    .filter((e) => e !== undefined);

  // Ao abrir: já mostra o e-mail novo mais recente que ainda não foi lido (ou o mais recente de todos)
  const [escolhido, setEscolhido] = useState<string | null>(
    () => emails.find((e) => !lidos.includes(e.id))?.id ?? emails[0]?.id ?? null,
  );

  // Abrir um e-mail = marcar como lido (isso apaga o número vermelho do ícone)
  useEfeitoLer(escolhido);

  const aberto = emails.find((e) => e.id === escolhido);
  const naoLidos = emails.filter((e) => !lidos.includes(e.id)).length;

  return (
    <div className={styles.app}>
      <aside className={styles.caixa}>
        <h3 className={styles.pasta}>
          Caixa de entrada {naoLidos > 0 && <span className={styles.contador}>{naoLidos}</span>}
        </h3>
        <ul className={styles.lista}>
          {emails.map((e) => (
            <ItemEmail
              key={e.id}
              email={e}
              lido={lidos.includes(e.id)}
              selecionado={e.id === escolhido}
              aoEscolher={() => {
                tocar("clique");
                setEscolhido(e.id);
              }}
            />
          ))}
        </ul>
      </aside>

      <section className={styles.painel}>
        {aberto ? <LeituraEmail key={aberto.id} email={aberto} /> : <p className={styles.vazio}>Nenhum e-mail ainda.</p>}
      </section>
    </div>
  );
}

// Marca o e-mail escolhido como lido
function useEfeitoLer(id: string | null) {
  useEffect(() => {
    if (id) useProgresso.getState().lerEmail(id);
  }, [id]);
}
