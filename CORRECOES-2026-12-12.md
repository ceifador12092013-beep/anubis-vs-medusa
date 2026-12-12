# Correcoes 2026-12-12 (revisao do Daniel)

- SEM AUDIO: o MP4 final sai so com video (sem stream de audio). Narracao
  (audio_v2_energetica/) e SFX (sfx/) continuam neste zip para por depois,
  mas nao sao juntados agora.
- Comeco direto no cartao de confronto animado (shot00a = primeiro frame),
  depois cartao de local (00b), individual (00c) e a batalha 01-12.
- Legendas sincronizadas com a narracao queimadas na tela (captions/*.ass,
  parte inferior, tempo de cada frase da narracao).
- Luta sem "bater e voltar de costas": walkTo (que vira o personagem)
  proibido nos shots de luta; movimento via tracks actors.<id>.x/y
  encarando o oponente + guarda/esquiva/contra-ataque.
- Cada habilidade com animacao propria sincronizada: movimento -> efeito
  -> impacto -> reacao no mesmo timing.
- Causa raiz da duracao dobrada/congelada: shots com narracao mono 96kHz
  (loudnorm) + cartoes stereo 44.1kHz; o concat interpretava os samples no
  rate errado e esticava o audio (video 74s, audio 161s). Protecao dura no
  assemble.sh: normaliza cada entrada, corta no total exato e FALHA o build
  se a duracao final != soma dos shots ou se houver stream de audio.

## Correção grande (Daniel, 2026-12-12) — cajado na mão, petrificação, efeitos por habilidade
- CAJADO SEGURADO DE VERDADE: prop `staff` via ação `grab` do motor em TODOS os shots com Anúbis (00a, 01–12): ponto de empunhadura do cabo (0,-62) preso na âncora `hand` (mão da frente), direção travada na vertical do corpo (fixed), mão desenhada por cima do cabo. Nada de arma flutuando com tracks soltas (removidas dos shots 04/07/09/12).
- PETRIFICAÇÃO CONVINCENTE (09–12): crosta de pedra subindo dos pés com frente jagged (PETRI_FRONT) marcando onde a carne vira pedra, rachaduras crescendo junto, onda de pedra cinza, 2 fragmentos caindo por shot com poeira no impacto, poeira acompanhando a altura da frente, cobras endurecendo na crosta, estátua completa imóvel no 12.
- EFEITOS DIFERENTES POR HABILIDADE, NA COR DO PERSONAGEM: Anúbis dourado/preto — arco dourado do cajado, escudo-ankh (imunidade), feixe vertical dourado + círculo mágico da balança, almas/espectros do submundo, redemoinho de areia, aura preta/dourada; Medusa verde venenoso — anéis concêntricos dos olhos + feixe verde do olhar, rastros verdes e veneno das cobras, fumaça verde, aura verde; espelho = clarão branco/dourado; petrificação = cinza pedra. FX do motor colorizados por habilidade (color/fill).
- CTA final no código: "COMENTA A PRÓXIMA BATALHA!" (nada de "COMENTA A DUPLA!").
- validate-scenes.mjs novo: compila as 15 cenas com o motor antes de renderizar (também no workflow).
