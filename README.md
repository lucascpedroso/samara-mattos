# Samara Mattos · Portfólio e Media Kit

Site estático (HTML + CSS + JS puro), publicado via GitHub Pages.

**Live:** https://lucascpedroso.github.io/samara-mattos/

## Como atualizar

| O quê | Onde |
|---|---|
| Número de WhatsApp (ativa os botões) | `main.js` → `CONFIG.whatsapp` (ex.: `5519999999999`) |
| Números (seguidores, views) | `index.html` → seção `.stats` (`data-count` + texto) |
| Textos, cases, marcas | `index.html` |
| Cores e fontes | `styles.css` → `:root` |

## Fotos

Cada espaço de foto tem `data-photo="..."`. Para trocar um placeholder, substitua o `<div class="ph">…</div>` dentro dele por:

```html
<img src="assets/img/NOME.webp" alt="Descrição da foto" width="800" height="1000" loading="lazy" decoding="async">
```

(No hero, use `fetchpriority="high"` e **não** use `loading="lazy"`.)

| Código | `data-photo` | Proporção | Conteúdo |
|---|---|---|---|
| F01 | `hero` | 3:4 vertical | Retrato editorial principal |
| F02 | `sobre` | 4:5 vertical | Bastidores / foto pessoal |
| F03 | `sobre-2` | 1:1 quadrada | Ela num provador |
| F04 | `case-amale` | 4:5 | Amale |
| F05 | `case-dynamo` | 4:5 | Dynamo Hair |
| F06 | `case-penaareia` | 4:5 | Pé na Areia |
| F07 | `case-lelita` | 4:5 | Lelita Semijoias |
| V01 | `reel-1` | 9:16 | Reel Pé na Areia (vídeo ou capa) |
| V02 | `reel-2` | 9:16 | Reel Dynamo Hair |
| V03 | `reel-3` | 9:16 | Reel Lelita |
| V04 | `reel-4` | 9:16 | Provador Amale |

**Status (30/12/2026):** F01 a F08, V01 a V04 e G01 a G08 já estão no site (`assets/img`, `assets/video`). Logo criado em `assets/logo/`. Logos de marcas: só Amale, Cambuí Outlet e Dynamo (`assets/img/marcas/`).

Opcionais: L01 logo dela, L02+ logos das marcas, F08 foto horizontal para o preview de link, G01+ fotos extras para uma galeria, D01+ depoimentos, M01 media kit.

Arquivos originais vão em `_entrada/` (fora do git), com o código no nome: `F01.jpg`, `V01.mp4`.

Exporte em WebP, ~1600px no lado maior, < 250 KB cada.

## Pendências com a cliente
- ~~Número de WhatsApp comercial~~ (configurado: 19 98268 8104)
- Logos das demais marcas parceiras (Pé na Areia, Lelita, Ellen Marques…)
- Confirmar ano de início da parceria Amale (briefing: 2020; legenda do Instagram: 2019)
- Depoimentos de lojistas (opcional, aumenta conversão)
