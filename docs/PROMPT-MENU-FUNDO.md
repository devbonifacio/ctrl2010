# Prompt: fundo animado + música do menu (Ctrl+2010)

## Antes de colar
Coloque os arquivos no projeto:
```
public/
├─ video/menu-fundo-loop.mp4
└─ audio/menu-musica-loop.ogg
   audio/menu-musica-loop.mp3   (reserva, para navegadores sem .ogg)
```

---

## Prompt (copie daqui pra baixo e cole no Claude Code)

Bora colocar o fundo e a música na **tela inicial (menu)** do Ctrl+2010. Os arquivos já estão em `public/video/menu-fundo-loop.mp4` e `public/audio/menu-musica-loop.ogg` (com `menu-musica-loop.mp3` de reserva).

**1. Vídeo de fundo (`components/menu/MenuFundo.tsx`)**
- `<video>` com `autoPlay`, `muted`, `loop` e `playsInline`, ocupando a tela inteira atrás do menu (`position: fixed; inset: 0; object-fit: cover; z-index: -1`).
- O vídeo foi feito pra emendar o último frame no primeiro, então o `loop` nativo já basta.
- Ele **não tem som**, e o `muted` é obrigatório: sem ele, o navegador bloqueia o autoplay.
- Use `preload="auto"` e uma cor de fundo azul `#0B3B78` enquanto o vídeo carrega, pra não piscar branco.

**2. Música em loop (`lib/musicaMenu.ts`)**
- Toque a música com a **Web Audio API**: `fetch` → `decodeAudioData` → `AudioBufferSourceNode` com `loop = true`. Não use `<audio loop>`, porque ele deixa um "buraquinho" de silêncio na emenda e esse método não deixa.
- Tente carregar o `.ogg` e, se `decodeAudioData` falhar, use o `.mp3`.
- Passe o som por um `GainNode` pra controlar o volume.
- Funções exportadas: `tocarMusicaMenu()`, `pararMusicaMenu()` (com fade-out de ~1s) e `setVolumeMusica(0..1)`.
- Só comece a tocar **depois do primeiro clique** do jogador (o "Clique para ligar o computador" da tela de boot), porque os navegadores bloqueiam áudio antes de uma interação. Faça um fade-in de ~2s.
- Ao sair do menu (entrar no desktop), chame `pararMusicaMenu()`.
- O volume e o mudo vêm do store (Zustand) e são salvos no localStorage.

**3. Botão de som no menu**
- Ícone 🔊/🔇 no canto inferior direito, no estilo botão Aero, que liga e desliga a música.

Explique como mentor por que a Web Audio API faz o loop sem buraco e por que o vídeo precisa do `muted`. No final, me diga como testar (`npm run dev`).
