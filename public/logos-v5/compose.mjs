// Compose logo lockups in Chrome so Manrope is shaped correctly, then trim with Pillow.
// usage: node compose.mjs <symDir> <outDir> <capPx> <suffix>
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const [symDir, outDir, capArg, suffix = ''] = process.argv.slice(2);
const CAP = +capArg;
const K = 1.3;            // symbol optical mass: sqrt(filled area) = K * cap height
const MAXH = 1.85;
// optical gap correction for symbols whose right edge slopes away (A, cart)
const NUDGE = { artha: -0.14, merks: -0.12 };        // symbol height cap, in cap heights
const B = [
  ['lp-gestao', 'LP Gestão', '', 'TECNOLOGIA &amp; NEGÓCIOS'],
  ['artha', 'Artha', '', 'GESTÃO FINANCEIRA'],
  ['squadra', 'Squadra', '', 'GESTÃO DE PESSOAS'],
  ['merks', 'Merks', '', 'GESTÃO COMERCIAL'],
  ['odos', 'Odos', ' <i>TMS</i>', 'GESTÃO DE FROTA'],
  ['pin', 'PIN', '', 'RASTREAMENTO'],
  ['promotor', 'promotor', '<i>.tec</i>', 'EQUIPES DE RUA'],
];
const meta = JSON.parse(execFileSync('python3', ['-c', `
import json,numpy as np
from PIL import Image
o={}
for n in ${JSON.stringify(B.map((b) => b[0]))}:
    im=Image.open('${symDir}/'+n+'-sym.png'); a=np.array(im)[...,3]
    o[n]=[im.width,im.height,float((a>127).sum())]
print(json.dumps(o))`]).toString());
const b = await chromium.launch({ executablePath: process.env.EXE });
const p = await b.newPage({ viewport: { width: 4000, height: 2000 }, deviceScaleFactor: 1 });
for (const full of [false, true]) {
  for (const [id, name, extra, desc] of B) {
    const [w0, h0, area] = meta[id];
    let h = h0 * (K * CAP) / Math.sqrt(area);
    h = Math.min(h, MAXH * CAP);
    const fs_ = CAP / 0.72; // Manrope cap height = 0.72 em
    const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&display=block">
<style>
html,body{margin:0;background:transparent}
.l{display:inline-flex;align-items:center;gap:${0.5 * CAP}px;padding:${CAP}px}
img{height:${h}px;width:auto;display:block;margin-right:${(NUDGE[id] || 0) * CAP}px}
.t{display:flex;flex-direction:column;gap:${0.62 * CAP}px}
.n{font:800 ${fs_}px/1 Manrope;letter-spacing:-0.03em;color:#F2F0EA;white-space:nowrap;text-box:trim-both cap alphabetic}
.n i{font-style:normal;color:#FFC400}
.d{font:700 ${0.3 * CAP}px/1 Manrope;letter-spacing:.16em;color:#A9A79F;white-space:nowrap;text-box:trim-both cap alphabetic;padding-left:.04em}
</style></head><body><div class="l"><img src="data:image/png;base64,${fs.readFileSync(`${symDir}/${id}-sym.png`).toString('base64')}">
<div class="t"><div class="n">${name}${extra}</div>${full ? `<div class="d">${desc}</div>` : ''}</div></div></body></html>`;
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const el = await p.$('.l');
    const file = `${outDir}/${id}${full ? '-full' : ''}${suffix}.png`;
    await el.screenshot({ path: file, omitBackground: true });
    execFileSync('python3', ['-c', `from PIL import Image\nim=Image.open('${file}');im.crop(im.getbbox()).save('${file}')`]);
    console.log(file);
  }
}
await b.close();
