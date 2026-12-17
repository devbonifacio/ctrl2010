"use client";

import { useEffect } from "react";
import DialogoMenu from "@/components/menu/DialogoMenu";
import Icone from "@/components/ui/Icone";
import { useQuarto } from "@/lib/quarto";
import { tocar } from "@/lib/sons";
import { useSistema } from "@/lib/store";
import styles from "./DialogoDormir.module.css";

// "Deseja mesmo ir dormir?" Reaproveita a janelinha Aero do menu inicial (DialogoMenu),
// que já fecha com Esc e com clique no fundo.
export default function DialogoDormir() {
  const cancelarDormir = useSistema((s) => s.cancelarDormir);
  const iniciarDormir = useQuarto((s) => s.iniciarDormir);

  function confirmar() {
    tocar("tic");
    cancelarDormir();
    iniciarDormir(); // o progresso já está salvo (Zustand grava a cada mudança)
  }

  // plim ao abrir a caixa (efeito de aviso)
  useEffect(() => {
    tocar("plim");
  }, []);

  return (
    <div className={styles.camada}>
      <DialogoMenu titulo="Ir Dormir" onFechar={cancelarDormir}>
        <div className={styles.corpo}>
          <Icone nome="lua" tamanho={44} />
          <p>Deseja mesmo ir dormir? Seu progresso já foi salvo.</p>
        </div>
        <div className={styles.botoes}>
          <button type="button" className={styles.botao} onClick={confirmar} autoFocus>
            Ir Dormir
          </button>
          <button type="button" className={styles.botao} onClick={cancelarDormir}>
            Cancelar
          </button>
        </div>
      </DialogoMenu>
    </div>
  );
}
