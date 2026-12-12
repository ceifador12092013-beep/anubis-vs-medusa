# Anúbis vs Medusa — 1080x1920, 30 fps, ~62 s

Vídeo 2D chapado (traço grosso, vertical 9:16) feito com **animeStudio**
(TypeScript, sem Manim, sem Remotion, sem voxel). **ANÚBIS VENCE.**
Mitologia original, sem Marvel, sem roleta, sem historinha — só batalha.

## Quem vence — e por quê (mitologia original)

**Anúbis vence.** O argumento é o mesmo do vídeo de referência
[@roletadofolcloreofc — Anúbis vs Medusa](https://www.youtube.com/shorts/6E9mlVPZFv4)
e da pesquisa abaixo:

- **O olhar de Medusa só petrifica mortais.** Medusa é a única Górgona
  **mortal** — foi decapitada por Perseu, um semideus, que só chegou perto
  dela olhando o reflexo no escudo espelhado de Atena. Anúbis é um deus
  completo, senhor dos mortos: o olhar não funciona com ele, porque ele já
  vive entre os mortos e está além de maldições sobre o corpo vivo.
- **Anúbis é deus; Medusa é monstro amaldiçoado.** Ele guarda as tumbas,
  inventou a mumificação, guia as almas e pesa o coração do morto contra a
  pena de Maat no julgamento. Ela opera um nível abaixo: foi morta por um
  herói mortal bem equipado.
- **O espelho vira o jogo.** Perseu venceu olhando o reflexo, não os olhos.
  No vídeo, Anúbis ergue o espelho (S06) e o olhar reflete de volta para a
  própria Medusa — e ela vira pedra (S09–S11).

### Fontes

- Vídeo de referência @roletadofolcloreofc, "Anúbis vs Medusa" — Anúbis
  imune ao olhar, Medusa vira pedra:
  https://www.youtube.com/shorts/6E9mlVPZFv4
- Who Would Win — "Anubis vs Medusa: Who Would Win? Anubis Has the Edge":
  deus completo com autoridade sobre a morte, "divine nature likely
  provides immunity to petrification", Medusa é "a cursed mortal":
  https://www.whowouldwin.club/anubis-vs-medusa
- Medusa, a Górgona mortal de olhar petrificante, morta por Perseu com o
  escudo-espelho: https://monster.fandom.com/wiki/Medusa
- Anúbis, deus dos ritos funerários e protetor das tumbas, que supervisiona
  a balança em que o coração é pesado contra a pena de Maat:
  https://ilove-cursor.com/blog/mythology-cursors-myths-behind-the-designs
- Anúbis pesa os corações dos mortos contra a pena da verdade (de Maat):
  https://athenatrivia.ca/trivia/religion/mythology
- Ovídio, *Metamorfoses* IV — Medusa amaldiçoada por Atena (cabelo de
  serpentes, olhar que petrifica).

## O que tem neste projeto

- Cartão de confronto (shot00a) **ANIMADO**: eu estudei os frames de
  referência de verdade (`ref-frames/anubis-cartao-vs-01.jpg`,
  `medusa-cartao-individual-01.jpg`, medidos em
  `ref-frames/LAYOUT-CARTAO-VS.md`). No original, o protetor fica VERDE EM
  CIMA e a caçadora VERMELHA EMBAIXO, com diagonal rasgada subindo da
  esquerda para a direita (~25°), sunburst, nome dourado enorme, VS
  prateado gigante no centro, faixa amarela com a dica, chamas nas
  laterais e ⚡ ao lado do VS. Aqui: **ANÚBIS em cima (verde) e MEDUSA
  embaixo (vermelho)**. Animação em 4 batidas (5,0 s): Anúbis desliza da
  esquerda → Medusa desliza da direita → VS entra com slam (tremor +
  explosão, escala 0.2→1.15→1.0) → faixa "NÃO OLHE!" desliza e as chamas
  acendem → VS pulsa com zoom da câmera. Sem rótulos de atacante/defensor:
  pílula de cima "BATALHA", pílula de baixo "ANÚBIS VS MEDUSA" — é BATALHA.
- Personagens detalhados por código: **Anúbis** — chacal preto (orelhas
  pontudas, focinho, olhos dourados), nemes dourado e azul, colar usekh de
  ouro, ankh no peito; **Medusa** — pele verde, 6 cobras vivas no cabelo
  (olhos vermelhos, língua bifurcada), olhos verdes brilhantes, presas de
  veneno, escamas no vestido.
- Adereços por código: cajado de Anúbis (ankh no topo), ankh dourado,
  balança do julgamento (coração vermelho × pena branca), espelho de bronze
  polido, cobras, raio verde do olhar de pedra, tochas, poeira de pedra.
- Arena: **tumba egípcia** — paredes de arenito com hieróglifos, colunas,
  pirâmide ao fundo, sarcófago, tochas acesas, chão de pedra (racha no S09).
- Medidor **PEDRA** subindo 12% (S01) → 92% (S11/S12).
- **NADA foi renderizado localmente.** A renderização é feita pelo GitHub
  Actions (ver abaixo).

## Stack

- **animeStudio 0.6.2** (MIT) — `@anime-studio/core`, `@anime-studio/kit`,
  `@anime-studio/cli` (`toon`). Personagens `cartoonCharacter()` + injeções
  de SVG por código (orelhas/focinho de chacal, nemes, colar, cobras, olhos
  brilhantes) e adereços SVG (cajado, ankh, balança, espelho, cobras, olhar)
  animados por `tracks`. FX do motor: lightning, explosion, shockwave,
  impact, beam, dust, smoke, stars.
- **rsvg-convert** (librsvg2-bin, LGPL) — rasterização dos frames SVG do
  `toon video`.
- **ffmpeg** — concatenação dos shots e mixagem da narração.
- **Narração pt-BR v2 (energizante)** — voz `avocado_v2:MAI_03_pt_br`.
  Energia veio de texto exclamativo, `--speed 110` e loudnorm −16 LUFS +
  volume 1.3 no mix. Arquivos em `audio_v2_energetica/` (s01–s12 + completo
  em `audio_v2_energetica/narr-v2-completa.mp3`).
- **Efeitos sonoros sintetizados** — `sfx/` (9 arquivos, ver
  `sfx/SFX-SOURCES.md`): olhar, trovão, explosão, cajado, espelho, zumbido
  da balança, sibilo de cobra, impacto, pedra. 100% sintetizados com Python
  (numpy/scipy, `synth-sfx.py`), CC0, sem samples de terceiros. Mix por shot
  em `mux-shot.sh` (narração sempre por cima, exceto a explosão do S09).

## Como renderizar — GitHub Actions (caminho oficial)

Estimativa: **~10-15 min** no total. Os 14 shots rodam EM PARALELO (um job
por shot); localmente, sequencial, levava ~90 min. Em repositório PÚBLICO
no GitHub, o Actions é grátis e sem limite de minutos.

1. Crie um repositório **PÚBLICO** no GitHub (ex.: `anubis-vs-medusa`).
   Não suba nada por conta própria para um repositório que não seja o seu —
   o Daniel decide o repositório.
2. Suba o conteúdo DESTE diretório (o ZIP `anubis-vs-medusa-codigo.zip`):
   pode ser pela página do GitHub (Add file → Upload files) ou por git:
   ```bash
   git init && git add . && git commit -m "Anubis vs Medusa"
   git remote add origin https://github.com/SEU-USUARIO/anubis-vs-medusa.git
   git push -u origin main
   ```
3. No GitHub, aba **Actions** → workflow **"Render Anubis vs Medusa"** →
   **Run workflow** (ou faça um push na main — o workflow também roda).
4. Aguarde o job `assemble` terminar (os 14 jobs de `render` terminam
   primeiro, em paralelo).
5. Na página da execução do workflow, baixe o artifact
   **anubis-vs-medusa-final** — é o `anubis-vs-medusa-final.mp4`
   (1080x1920, 30 fps, com narração + efeitos).
6. Os 14 shots separados também ficam nos artifacts `renders-shotXX`
   (7 dias de retenção; o final fica 30 dias).

## Como rodar localmente (alternativa, lento)

```bash
sudo apt-get install -y librsvg2-bin   # rsvg-convert
npm install                            # @anime-studio/core @anime-studio/kit
npm install -g @anime-studio/cli       # comando `toon`
node build-chars.mjs && node customize.mjs   # Anúbis, Medusa (+ detalhes SVG)
node build-shots.mjs                   # gera shot00a..shot12 .scene.json
./render-all.sh                        # renderiza cada shot em renders/*.mp4
./assemble.sh                          # muxa narração+efeitos e monta o final
```

Saída: `anubis-vs-medusa-final.mp4` (1080x1920, 30 fps, com áudio).

## Shots (~62 s)

| # | Duração | Conteúdo |
|---|---------|----------|
| 00b | 2,0 s | Cartão de local: TUMBA EGÍPCIA / NOITE DE TOCHAS |
| 00c | 2,0 s | Cartão individual: MEDUSA (poderes com barras — OLHAR DE PEDRA 10/10, COBRAS 9/10, VENENO 8/10, ESPELHO 0/10; PODER: "olhou, virou pedra"); embaixo "ANÚBIS VS MEDUSA / BATALHA DE DEUSES!" |
| 00a | 5,0 s | **Cartão VS ANIMADO:** ANÚBIS verde em cima, MEDUSA vermelha embaixo, diagonal rasgada, VS gigante com slam e pulso, faixa "NÃO OLHE!", chamas 🔥 e ⚡. Pílulas "BATALHA" (em cima) e "ANÚBIS VS MEDUSA" (embaixo) |
| 01 | 4,5 s | Entrada Anúbis vs Medusa, tochas, ankh, medidor PEDRA 12% |
| 02 | 4,5 s | Medusa abre os olhos, o olhar de pedra voa; "CRASH!"; PEDRA 25% |
| 03 | 4,0 s | O olhar bate e NÃO petrifica Anúbis — ele é um deus, imune; "CADA OLHADA = + PEDRA"; PEDRA 30% |
| 04 | 5,0 s | Cobras atacam; Anúbis rebate com o cajado; "NÃO OLHE!"; PEDRA 45% |
| 05 | 4,5 s | Balança gigante do julgamento; "A BALANÇA PESA / CORAÇÃO X PENA"; PEDRA 55% |
| 06 | 4,0 s | Espelho reflete o olhar de volta; "VOCÊ SOBREVIVEU"; PEDRA 60% |
| 07 | 4,5 s | Cajado acerta em cheio; "CRASH!"; PEDRA 70% |
| 08 | 4,0 s | Pose de poder dos dois; "PEDRA É COISA DE VIVO"; PEDRA 75% |
| 09 | 5,0 s | Choque olhar × espelho, explosão, tumba racha; "ELA VIRA PEDRA"; PEDRA 85% |
| 10 | 4,0 s | Poeira de pedra baixa; "OS DOIS DE PÉ!"; PEDRA 88% |
| 11 | 4,5 s | Golpe final: Anúbis pesa o coração de Medusa, ela cai de pedra; "NÃO SOBREVIVEU"; PEDRA 92% |
| 12 | 5,0 s | "ANÚBIS VENCE!" + CTA "COMENTA A PRÓXIMA BATALHA!"; PEDRA 92% |

## Narração v2 (pt-BR, energizante, voz avocado_v2:MAI_03_pt_br, speed 110)

| Shot | Texto |
|---|---|
| S01 | "Anúbis contra Medusa! O deus dos mortos chegou!" |
| S02 | "Medusa abre os olhos! O olhar de pedra vem com tudo!" |
| S03 | "Anúbis não virou pedra! Ele é um deus!" |
| S04 | "As cobras atacam! Anúbis rebate com o cajado! Que defesa!" |
| S05 | "A balança do julgamento! Coração contra a pena!" |
| S06 | "Medusa tenta de novo! Anúbis ergue o espelho!" |
| S07 | "Crash! O cajado acerta em cheio! Ela cambaleia!" |
| S08 | "Pedra é coisa de vivo! Anúbis não teme a morte!" |
| S09 | "O olhar rebateu! A pedra sobe por ela! Ela vira pedra!" |
| S10 | "Os dois de pé! Mas Medusa já está rachando!" |
| S11 | "Golpe final! O coração pesou! Não sobreviveu!" |
| S12 | "Anúbis vence! O deus dos mortos venceu! Comenta a dupla!" |

## Frases na tela (estilo @roletadofolcloreofc, exatas/adaptadas)

Frases de 2–5 palavras em CAIXA ALTA, pergunta/desafio, sem rótulo de
atacante/defensor (ordem do Daniel: é BATALHA). "ZÁS!", "POW!" e "BOOM!"
não existem no referencial — o impacto é "CRASH!" (amarelo, estilo
quadrinhos, com linhas de movimento), a única onomatopeia vista nos vídeos.
Faixa do cartão VS: "NÃO OLHE!". Textos por shot na tabela acima. Narração
v2 S12: "Anúbis vence! Comenta a dupla!"

## Licenças

- animeStudio — MIT © Dener Fernandes — https://github.com/denerFernandes/animeStudio
- Rhubarb Lip Sync — MIT (não usado; narração é voice-over muxada no ffmpeg)
- ffmpeg — LGPL/GPL (ferramenta de linha de comando)
- Referências de estilo: https://www.youtube.com/shorts/6E9mlVPZFv4 e
  https://www.youtube.com/shorts/ta1H1XU7pJA
