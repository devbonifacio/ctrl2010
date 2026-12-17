"use client";

import type { IdApp } from "@/content/desktop/icones";
import BugStudioApp from "./bugstudio/BugStudioApp";
import Correio from "./correio/Correio";
import EmConstrucao from "./EmConstrucao";
import Explorador from "./explorador/Explorador";
import Escola from "./escola/Escola";
import PainelControle from "./PainelControle";
import Personagem from "./personagem/Personagem";
import Progresso from "./progresso/Progresso";

// Escolhe o que aparece dentro da janela de cada app.
// A cada fase nova, um app sai de "em construção" e ganha seu próprio componente aqui.
export default function ConteudoApp({ id }: { id: IdApp }) {
  switch (id) {
    case "escola":
      return <Escola />;
    case "bugstudio":
      return <BugStudioApp />;
    case "correio":
      return <Correio />;
    case "explorador":
      return <Explorador />;
    case "personagem":
      return <Personagem />;
    case "progresso":
      return <Progresso />;
    case "painel":
      return <PainelControle />;
    default:
      return <EmConstrucao id={id} />;
  }
}
