// Sons 100% originais, gerados no código com a Web Audio API (nenhum arquivo de áudio).
// A ideia: osciladores (ondas) + "envelope" (o som sobe e desce de volume) = nota musical.

import { useConfig } from "./config";

export type NomeSom =
  | "boot"
  | "desligar"
  | "clique"
  | "abrir"
  | "erro"
  | "notificacao"
  | "conquista"
  | "missao"
  | "tecla"
  | "bugue"
  | "tic"
  | "plim"
  | "fio"
  | "crtDesligar"
  | "crtLigar";

let ctx: AudioContext | null = null;
let master: GainNode | null = null; // "botão de volume geral": tudo passa por ele
let ruido: AudioBuffer | null = null; // ruído branco pronto pra reaproveitar (whoosh e tecla)

// O navegador só deixa criar/ligar o áudio depois de um clique do usuário.
// Por isso o BootScreen chama isto no clique de "ligar o computador".
export function iniciarAudio() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);

    // 1 segundo de ruído aleatório
    ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const dados = ruido.getChannelData(0);
    for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
}

// Outros módulos (a música do menu) precisam do MESMO AudioContext, senão cada um teria o seu
export function contextoAudio(): AudioContext | null {
  return ctx;
}

type OpcoesNota = {
  tipo?: OscillatorType; // formato da onda: sine (suave), triangle, square (8-bit), sawtooth (áspero)
  volume?: number;
  ataque?: number; // segundos pra "subir" até o volume máximo
  ate?: number; // se informado, a frequência desliza até esse valor
};

// Toca UMA nota: frequência (Hz), quando começa (s), quanto dura (s)
function nota(freq: number, inicio: number, duracao: number, op: OpcoesNota = {}) {
  if (!ctx || !master) return;
  const { tipo = "sine", volume = 0.25, ataque = 0.01, ate } = op;
  const t0 = ctx.currentTime + inicio;

  const osc = ctx.createOscillator();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t0);
  if (ate) osc.frequency.exponentialRampToValueAtTime(ate, t0 + duracao);

  // Envelope: sobe rápido (ataque) e some devagar (decaimento).
  // Sem isso o som "estala" no começo e no fim.
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.exponentialRampToValueAtTime(volume, t0 + ataque);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + duracao + 0.05);
}

// Ruído filtrado: serve pro "whoosh" (varredura de frequência) e pro clique de teclado
function sopro(inicio: number, duracao: number, de: number, ate: number, volume: number) {
  if (!ctx || !master || !ruido) return;
  const t0 = ctx.currentTime + inicio;

  const fonte = ctx.createBufferSource();
  fonte.buffer = ruido;

  const filtro = ctx.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.frequency.setValueAtTime(de, t0);
  filtro.frequency.exponentialRampToValueAtTime(ate, t0 + duracao);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.exponentialRampToValueAtTime(volume, t0 + duracao * 0.3);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

  fonte.connect(filtro).connect(env).connect(master);
  fonte.start(t0);
  fonte.stop(t0 + duracao + 0.05);
}

// Cada som é uma "receita" de notas
const RECEITAS: Record<NomeSom, () => void> = {
  // Acorde suave subindo (~3s)
  boot: () => {
    const pad: OpcoesNota = { tipo: "triangle", ataque: 0.4, volume: 0.16 };
    nota(261.6, 0, 2.8, pad); // Dó
    nota(329.6, 0.35, 2.5, pad); // Mi
    nota(392.0, 0.7, 2.2, pad); // Sol
    nota(523.3, 1.05, 1.9, { ...pad, tipo: "sine", volume: 0.2 }); // Dó oitava acima
    nota(784.0, 1.4, 1.5, { tipo: "sine", ataque: 0.3, volume: 0.1 }); // brilho final
  },
  // Acorde descendo
  desligar: () => {
    const pad: OpcoesNota = { tipo: "triangle", ataque: 0.2, volume: 0.16 };
    nota(784.0, 0, 1.2, pad);
    nota(523.3, 0.3, 1.2, pad);
    nota(392.0, 0.6, 1.2, pad);
    nota(261.6, 0.9, 1.6, pad);
  },
  // "Tic" curtinho
  clique: () => nota(1400, 0, 0.04, { tipo: "square", volume: 0.07, ate: 900 }),
  // "Whoosh" leve
  abrir: () => sopro(0, 0.22, 500, 2200, 0.18),
  // "Dum" grave
  erro: () => {
    nota(130, 0, 0.35, { tipo: "sawtooth", volume: 0.22, ate: 85 });
    nota(98, 0, 0.35, { tipo: "square", volume: 0.1, ate: 70 });
  },
  // "Plim" de dois tons
  notificacao: () => {
    nota(880, 0, 0.18, { volume: 0.2 });
    nota(1175, 0.13, 0.3, { volume: 0.2 });
  },
  // Arpejo alegre
  conquista: () => {
    [523.3, 659.3, 784, 1046.5].forEach((f, i) => nota(f, i * 0.09, 0.3, { tipo: "triangle", volume: 0.2 }));
  },
  // Fanfarrinha
  missao: () => {
    nota(523.3, 0, 0.14, { tipo: "square", volume: 0.1 });
    nota(523.3, 0.16, 0.14, { tipo: "square", volume: 0.1 });
    nota(523.3, 0.32, 0.14, { tipo: "square", volume: 0.1 });
    nota(659.3, 0.48, 0.2, { tipo: "square", volume: 0.1 });
    nota(784, 0.7, 0.6, { tipo: "square", volume: 0.12 });
    nota(1046.5, 0.7, 0.6, { tipo: "triangle", volume: 0.12 });
  },
  // Tecla mecânica baixinha
  tecla: () => sopro(0, 0.04, 3000, 1500, 0.06),
  // "Blip" fofinho do Bugue
  bugue: () => nota(700, 0, 0.09, { volume: 0.15, ate: 1000 }),

  // ===== Personagem e "Ir Dormir" =====
  // Clique de botão, bem seco
  tic: () => nota(1800, 0, 0.04, { tipo: "square", volume: 0.05 }),
  // Aviso de diálogo: duas notinhas subindo
  plim: () => {
    nota(880, 0, 0.25, { volume: 0.12 });
    nota(1320, 0.12, 0.35, { volume: 0.1 });
  },
  // "Clique" do interruptor do abajur
  fio: () => {
    nota(2400, 0, 0.03, { tipo: "square", volume: 0.08 });
    nota(900, 0.07, 0.05, { tipo: "square", volume: 0.08 });
  },
  // Monitor de tubo desligando: chiado agudo + "tum" grave
  crtDesligar: () => {
    nota(15000, 0, 0.5, { volume: 0.03, ate: 9000 });
    nota(140, 0, 0.35, { tipo: "triangle", volume: 0.25, ate: 40 });
  },
  // Monitor de tubo ligando: "tum" subindo + chiado
  crtLigar: () => {
    nota(60, 0, 0.3, { tipo: "triangle", volume: 0.2, ate: 180 });
    nota(9000, 0, 0.6, { volume: 0.03, ate: 15000 });
  },
};

export function tocar(nome: NomeSom) {
  if (!ctx || !master) return; // áudio ainda não liberado (antes do clique do boot)
  const { volume, mudo } = useConfig.getState();
  if (mudo) return;
  // volume ao quadrado: o ouvido humano percebe volume de forma "curva", não reta
  master.gain.value = volume * volume;
  RECEITAS[nome]();
}
