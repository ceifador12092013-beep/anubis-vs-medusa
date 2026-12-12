# Efeitos sonoros — Anúbis vs Medusa

Todos os efeitos foram **sintetizados do zero** com Python (numpy + scipy),
pelo script `synth-sfx.py` neste diretório. Nenhum sample de terceiros foi
baixado ou usado. São obras originais, livres para usar (CC0 — domínio público).

| Arquivo | Duração | O que é | Usado em |
|---|---|---|---|
| `gaze.wav` | 0.60 s | Olhar de pedra (brilho ascendente + crepitação) | S02, S05, S07, S08, S12, cartão VS |
| `thunder.wav` | 3.00 s | Trovão grave (ruído marrom, passa-baixa) | cartões, S01, S09–S12 |
| `explosion.wav` | 2.00 s | Explosão forte (ruído + subgrave 55 Hz) | S09 (olhar × espelho) |
| `staff.wav` | 0.80 s | Assobio do cajado + impacto metálico | S04 (cajado rebate), S07, S11 |
| `mirror.wav` | 0.70 s | Sino agudo do espelho polido | S06 (espelho reflete o olhar) |
| `hum.wav` | 2.50 s | Zumbido da balança, crescendo (120 Hz + harmônicos) | S05 (balança), S08 |
| `hiss.wav` | 1.10 s | 3 sibilos de cobra (ruído em banda) | S01, S04, cartão da Medusa |
| `impact.wav` | 0.45 s | Impacto CRASH! (grave 90 Hz + estalo) | S02, S03, S04, S06, S07, S09, S11 |
| `stone.wav` | 0.90 s | Rachadura de petrificação (estalo + grave + estilhaços) | S02, S03, S09–S11 |

## Mix

`mux-shot.sh` mistura, por shot: narração v2 (loudnorm −16 LUFS, volume 1.3 —
sempre por cima) + efeitos (volume 0.3–0.9; só a explosão do S09 vai a 1.0).
Narração começa 0.3 s dentro de cada shot.
