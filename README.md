# Odos — Sistemas de Gestão: site

Vite + React. `npm install && npm run dev`, abre `http://localhost:5173`.

- `/` — hub de uma tela só (sem scroll no desktop): as 8 soluções em volta de "Seu negócio", com beams animados.
- `/gerenciador-financeiro`, `/gestao-pessoas`, `/gestao-varejo`, `/merchandising`, `/rastreamento-veicular`, `/tms` — página de cada módulo.
  Gestão Fiscal e MDM aparecem no hub como "Em breve", sem página (igual ao site oficial).
- Código: `src/odos/` (data.js = textos e links; Hub.jsx; Module.jsx = template; previews.jsx = telas de exemplo e simulador do TMS; odos.css).
- Símbolos: `public/brand-odos/marks/*.webp`. As folhas originais e os scripts de extração/limpeza (`extract.py`, `square_mark.py`) estão em `public/brand-odos/`.
- Explorações antigas continuam em `/?v=index`.

Deploy: Cloudflare Workers (`wrangler.jsonc`). Build `npm run build`, deploy `npx wrangler deploy`. As rotas por caminho (`/tms` etc.) caem no `index.html` via `not_found_handling: single-page-application`.
Pendente: preço dos módulos além do Rastreamento (R$ 60/mês por veículo).
