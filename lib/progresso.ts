import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CHAVE_SAVE } from "./save";

// Progresso do jogador. Persistido na chave "ctrl2010-progresso".
interface EstadoProgresso {
  // Nome do personagem. É CANÔNICO: os clientes (Correio) e o Bugue chamam o jogador por ele.
  nome: string;
  licoesConcluidas: string[]; // ids das lições, ex: ["1.1", "1.2"]
  missoesConcluidas: string[]; // ids das missões, ex: ["padaria"]
  codigos: Record<string, string>; // último código salvo no BugStudio, por missão
  // Maior nível de dica (1 a 3) já pedido em cada objetivo. A chave é "missao.objetivo", ex: "padaria.h1"
  dicas: Record<string, number>;
  // XP que cada missão rendeu NA HORA em que foi concluída (já com o desconto das dicas ou o bônus Na Raça)
  xpMissoes: Record<string, number>;
  conquistas: string[]; // ids das conquistas desbloqueadas
  // Correio: ids dos e-mails que já chegaram (na ordem de chegada) e dos que o jogador já abriu
  emailsRecebidos: string[];
  emailsLidos: string[];
  missaoAtiva: string | null; // a missão que o BugStudio está mostrando (escolhida no Correio)
  // Estatísticas do jogador (seção 14 do GDD)
  teclas: number; // teclas digitadas no editor do BugStudio
  segundosCodando: number; // tempo com o BugStudio aberto
  pesquisas: string[]; // o que o jogador já pesquisou no Buscaí (sem acento, minúsculo, sem repetir)
  definirNome: (nome: string) => void;
  registrarDica: (chave: string, nivel: number) => void;
  concluirLicao: (id: string) => void;
  concluirMissao: (id: string, xp?: number) => void;
  desbloquearConquista: (id: string) => void;
  receberEmail: (id: string) => void;
  lerEmail: (id: string) => void;
  definirMissaoAtiva: (id: string) => void;
  somarTecla: () => void;
  somarSegundos: (n: number) => void;
  registrarPesquisa: (consulta: string) => void;
  salvarCodigo: (missaoId: string, codigo: string) => void;
  reiniciar: () => void; // Novo Jogo: zera tudo na memória
}

export const useProgresso = create<EstadoProgresso>()(
  persist(
    (set) => ({
      nome: "",
      licoesConcluidas: [],
      missoesConcluidas: [],
      codigos: {},
      dicas: {},
      xpMissoes: {},
      conquistas: [],
      emailsRecebidos: [],
      emailsLidos: [],
      missaoAtiva: null,
      teclas: 0,
      segundosCodando: 0,
      pesquisas: [],
      definirNome: (nome) => set({ nome }),
      // Só guarda se o nível subiu: pedir a mesma dica de novo não custa mais XP
      registrarDica: (chave, nivel) =>
        set((s) => ((s.dicas[chave] ?? 0) >= nivel ? s : { dicas: { ...s.dicas, [chave]: nivel } })),
      // Não duplica: concluir a mesma lição duas vezes não muda nada
      concluirLicao: (id) =>
        set((s) => (s.licoesConcluidas.includes(id) ? s : { licoesConcluidas: [...s.licoesConcluidas, id] })),
      // Só a PRIMEIRA conclusão conta (refazer a missão não rende XP de novo)
      concluirMissao: (id, xp) =>
        set((s) =>
          s.missoesConcluidas.includes(id)
            ? s
            : {
                missoesConcluidas: [...s.missoesConcluidas, id],
                xpMissoes: xp === undefined ? s.xpMissoes : { ...s.xpMissoes, [id]: xp },
              },
        ),
      desbloquearConquista: (id) => set((s) => (s.conquistas.includes(id) ? s : { conquistas: [...s.conquistas, id] })),
      receberEmail: (id) => set((s) => (s.emailsRecebidos.includes(id) ? s : { emailsRecebidos: [...s.emailsRecebidos, id] })),
      lerEmail: (id) => set((s) => (s.emailsLidos.includes(id) ? s : { emailsLidos: [...s.emailsLidos, id] })),
      definirMissaoAtiva: (id) => set({ missaoAtiva: id }),
      somarTecla: () => set((s) => ({ teclas: s.teclas + 1 })),
      somarSegundos: (n) => set((s) => ({ segundosCodando: s.segundosCodando + n })),
      // Um save antigo não tem "pesquisas": o ?? [] evita quebrar
      registrarPesquisa: (consulta) =>
        set((s) => {
          const atuais = s.pesquisas ?? [];
          return atuais.includes(consulta) ? s : { pesquisas: [...atuais, consulta].slice(-50) };
        }),
      salvarCodigo: (missaoId, codigo) => set((s) => ({ codigos: { ...s.codigos, [missaoId]: codigo } })),
      reiniciar: () => set({ nome: "", licoesConcluidas: [], missoesConcluidas: [], codigos: {}, dicas: {}, xpMissoes: {}, conquistas: [], emailsRecebidos: [], emailsLidos: [], missaoAtiva: null, teclas: 0, segundosCodando: 0, pesquisas: [] }),
    }),
    { name: CHAVE_SAVE },
  ),
);
