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

| `data-photo` | Proporção | Sugestão |
|---|---|---|
| `hero` | 3:4 (retrato) | Retrato editorial principal |
| `sobre`, `sobre-2` | 4:5 e 1:1 | Bastidores / provador |
| `case-amale`, `case-dynamo`, `case-penaareia`, `case-lelita` | 4:5 | Foto de cada campanha |
| `reel-1` … `reel-4` | 9:16 | Capa de cada reel (link já configurado) |

Exporte em WebP, ~1600px no lado maior, < 250 KB cada.

## Pendências com a cliente
- ~~Número de WhatsApp comercial~~ (configurado: 19 98268 8104)
- Fotos, logo (se houver) e media kit
- Confirmar ano de início da parceria Amale (briefing: 2020; legenda do Instagram: 2019)
- Depoimentos de lojistas (opcional, aumenta conversão)
