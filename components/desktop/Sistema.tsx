"use client";

import { useEffect, useState } from "react";
import IntroData from "@/components/intro/IntroData";
import NomePersonagem from "@/components/intro/NomePersonagem";
import Cena from "@/components/quarto/Cena";
import MenuInicial from "@/components/menu/MenuInicial";
import TelaAviso from "@/components/ui/TelaAviso";
import { useConfig } from "@/lib/config";
import { useSistema } from "@/lib/store";
import { useViewport } from "@/lib/useViewport";
import BootScreen from "./BootScreen";
import Desktop from "./Desktop";

// Decide o que mostrar, de acordo com a fase no store: boot -> menu -> (nome -> intro) -> desktop
export default function Sistema() {
  const fase = useSistema((s) => s.fase);
  const irParaMenu = useSistema((s) => s.irParaMenu);
  const tema = useConfig((s) => s.tema);
  // Tela pequena (celular): o jogo é um computador de mesa. Avisa, mas deixa jogar assim mesmo se a pessoa quiser.
  const { W } = useViewport();
  const [ignorouAviso, setIgnorouAviso] = useState(false);

  // Aplica o tema: coloca data-tema="claro|escuro" no <html>.
  // O CSS (globals.css) reage a esse atributo e troca todas as variáveis de cor de uma vez.
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  // O aviso fica POR CIMA do jogo (não troca ele): assim redimensionar a janela nunca desmonta a partida.
  return (
    <>
      {escolherTela()}
      {W < 900 && !ignorouAviso && (
        <TelaAviso
          titulo="Tela pequena demais :("
          texto="O Ctrl+2010 é um computador de mesa! Abre num PC (ou aumenta a janela do navegador) pra jogar direitinho."
        >
          <button type="button" onClick={() => setIgnorouAviso(true)}>
            Jogar assim mesmo
          </button>
        </TelaAviso>
      )}
    </>
  );

  function escolherTela() {
    if (fase === "boot") return <BootScreen onTerminar={irParaMenu} />;
    if (fase === "menu") return <MenuInicial />;
    if (fase === "nome") return <NomePersonagem />;
    if (fase === "intro") return <IntroData />;
    // O Desktop fica dentro da Cena: é ela que cuida da câmera do "Ir Dormir" sem desmontar o jogo
    return (
      <Cena>
        <Desktop />
      </Cena>
    );
  }
}
