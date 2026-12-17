// Som ambiente da sala (gente falando, teclado, mouse), tocado em loop na tela da data.
// Mesma técnica da música do menu: decodifica o arquivo pra memória (AudioBuffer) e usa
// loop=true no AudioBufferSourceNode, que emenda sem nenhum buraquinho de silêncio.
// Tenta o .ogg primeiro (emenda melhor em loop); se o navegador não decodificar, cai no .mp3.

import { useConfig } from "./config";
import { contextoAudio } from "./sons";

const ARQUIVOS = ["/audio/ambiente-sala-boni-loop.ogg", "/audio/ambiente-sala-boni-loop.mp3"];
const FADE_IN = 1.5; // segundos
const FADE_OUT = 1.5;

let buffer: AudioBuffer | null = null;
let carregando: Promise<void> | null = null;
let desejado = false; // a tela da data QUER o som agora? (evita tocar atrasado se já saiu)
let tocando: { fonte: AudioBufferSourceNode; ganho: GainNode } | null = null;

// Baixa e decodifica. Chamado cedo (na tela do nome) pra estar pronto quando a data aparecer.
export function prepararAmbiente() {
  const ctx = contextoAudio();
  if (!ctx || buffer || carregando) return;
  carregando = (async () => {
    for (const url of ARQUIVOS) {
      try {
        const resposta = await fetch(url);
        buffer = await ctx.decodeAudioData(await resposta.arrayBuffer());
        return;
      } catch {
        // formato não suportado: tenta o próximo
      }
    }
  })().finally(() => {
    carregando = null;
  });
}

export async function iniciarAmbiente() {
  const ctx = contextoAudio();
  if (!ctx) return;
  desejado = true;
  prepararAmbiente();
  if (carregando) await carregando;

  // Se enquanto carregava o jogador já pulou a intro, não toca
  if (!desejado || !buffer || tocando) return;

  const { volume, mudo } = useConfig.getState();
  if (mudo) return;

  const ganho = ctx.createGain();
  ganho.gain.setValueAtTime(0.0001, ctx.currentTime);
  // volume ao quadrado: o ouvido percebe volume em curva
  ganho.gain.exponentialRampToValueAtTime(Math.max(volume * volume, 0.0002), ctx.currentTime + FADE_IN);
  ganho.connect(ctx.destination);

  const fonte = ctx.createBufferSource();
  fonte.buffer = buffer;
  fonte.loop = true;
  fonte.connect(ganho);
  fonte.start();
  tocando = { fonte, ganho };
}

// Fade-out e depois desliga. O fade continua tocando por cima do desktop.
export function pararAmbiente() {
  desejado = false;
  const ctx = contextoAudio();
  if (!ctx || !tocando) return;
  const { fonte, ganho } = tocando;
  tocando = null;

  const t = ctx.currentTime;
  ganho.gain.cancelScheduledValues(t);
  ganho.gain.setValueAtTime(Math.max(ganho.gain.value, 0.0001), t);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t + FADE_OUT);
  setTimeout(() => {
    fonte.stop();
    ganho.disconnect();
  }, FADE_OUT * 1000 + 100);
}
