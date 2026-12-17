"use client";

import { useEffect } from "react";
import { verificarMadrugador } from "@/lib/conquistas";
import { ligarCorreio } from "@/lib/correio";
import { ligarNivel } from "@/lib/nivel";
import { useSistema } from "@/lib/store";
import { ICONES_DESKTOP } from "@/content/desktop/icones";
import BugueAssistente from "@/components/bugue/BugueAssistente";
import DialogoDormir from "./DialogoDormir";
import AreaJanelas from "./AreaJanelas";
import DesktopIcon from "./DesktopIcon";
import Notificacoes from "./Notificacoes";
import Taskbar from "./Taskbar";
import styles from "./Desktop.module.css";

export default function Desktop() {
  const dormirPerguntando = useSistema((s) => s.dormirPerguntando);

  // Correio: entrega os e-mails que já deviam ter chegado e fica de olho em lições/missões novas
  useEffect(() => ligarCorreio(), []);

  // Aviso de "subiu de nível" (notificação + Bugue comemorando)
  useEffect(() => ligarNivel(), []);

  // Conquista "Madrugador": confere ao abrir o desktop e a cada minuto (quem passa da meia-noite jogando também ganha)
  useEffect(() => {
    verificarMadrugador();
    const id = setInterval(() => verificarMadrugador(), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className={styles.desktop}>
      {/* Ícones em coluna, no canto esquerdo (como no Windows) */}
      <div className={styles.icones}>
        {ICONES_DESKTOP.map((icone) => (
          <DesktopIcon key={icone.id} icone={icone} />
        ))}
      </div>

      <AreaJanelas />
      <BugueAssistente />
      <Taskbar />
      <Notificacoes />
      {dormirPerguntando && <DialogoDormir />}
    </main>
  );
}
