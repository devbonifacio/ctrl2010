"use client";

import { useState } from "react";
import { acharSite } from "@/content/internet/sites";
import {
  ENDERECO_INICIAL,
  HOST_BUSCAI,
  analisar,
  buscar,
  enderecoDeBusca,
  limparEndereco,
  pareceBusca,
} from "@/lib/internet";
import {
  avancar,
  enderecoAtual,
  irPara,
  novoHistorico,
  podeAvancar,
  podeVoltar,
  voltar,
} from "@/lib/navegador";
import { registrarCopia, registrarPesquisa } from "@/lib/pesquisa";
import { tocar } from "@/lib/sons";
import BarraEndereco from "./BarraEndereco";
import Buscai from "./Buscai";
import PaginaErro from "./PaginaErro";
import PaginaSite from "./PaginaSite";
import styles from "./Explorador.module.css";

// O app Explorador: um navegador fake. Todas as "páginas" são locais (nada de internet de verdade).
export default function Explorador() {
  // O histórico mora aqui: ao fechar e abrir a janela, começa de novo no Buscaí
  const [historico, setHistorico] = useState(() => novoHistorico(ENDERECO_INICIAL));
  const endereco = enderecoAtual(historico);

  function navegar(destino: string) {
    tocar("clique");
    setHistorico((h) => irPara(h, destino));
  }

  // Pesquisa feita nas caixas de busca do Buscaí
  function pesquisar(consulta: string) {
    if (!consulta.trim()) return;
    registrarPesquisa(consulta); // conta pro "Pesquisador" e guarda o que foi pesquisado
    navegar(enderecoDeBusca(consulta));
  }

  // "Estou com sorte": vai direto pro primeiro resultado (se não tiver nenhum, mostra a página de "nada encontrado")
  function terSorte(consulta: string) {
    if (!consulta.trim()) return;
    registrarPesquisa(consulta);
    const primeiro = buscar(consulta)[0];
    navegar(primeiro ? primeiro.endereco : enderecoDeBusca(consulta));
  }

  // O que foi digitado na barra de endereço: pesquisa ou endereço?
  function digitouNaBarra(digitado: string) {
    if (!digitado.trim()) return;
    if (pareceBusca(digitado)) pesquisar(digitado);
    else navegar(limparEndereco(digitado));
  }

  return (
    <div className={styles.navegador}>
      <BarraEndereco
        key={`barra-${endereco}`}
        endereco={endereco}
        podeVoltar={podeVoltar(historico)}
        podeAvancar={podeAvancar(historico)}
        aoVoltar={() => setHistorico(voltar)}
        aoAvancar={() => setHistorico(avancar)}
        aoIrParaInicio={() => navegar(ENDERECO_INICIAL)}
        aoNavegar={digitouNaBarra}
      />
      <div className={styles.pagina} key={`pagina-${endereco}`}>
        {escolherPagina(endereco)}
      </div>
    </div>
  );

  // Decide qual "site" mostrar de acordo com o endereço
  function escolherPagina(end: string) {
    const { host, caminho, parametros } = analisar(end);

    if (host === HOST_BUSCAI) {
      const consulta = caminho === "busca" ? (parametros.get("q") ?? "") : null;
      return <Buscai consulta={consulta} aoPesquisar={pesquisar} aoTerSorte={terSorte} aoIr={navegar} />;
    }

    // Os outros sites vêm de content/internet/sites.ts. Host que existe mas caminho que não = 404 do site.
    const site = acharSite(host);
    const pagina = site?.paginas[caminho];
    if (site && pagina) return <PaginaSite site={site} pagina={pagina} aoIr={navegar} aoCopiar={registrarCopia} />;

    return (
      <PaginaErro
        tipo={site ? "paginaNaoExiste" : "servidorNaoEncontrado"}
        endereco={end}
        aoVoltarAoBuscai={() => navegar(ENDERECO_INICIAL)}
      />
    );
  }
}
