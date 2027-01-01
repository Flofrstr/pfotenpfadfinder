// Run from the repository root with Node and Playwright's Chromium installed.
// Use npm run generate:measurements -- --preview-only to keep the existing PDF.
import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const dir = 'public/messanleitung'
const css = await readFile('app/globals.css', 'utf8')
const colors = [
  'ink',
  'fern',
  'meadow',
  'background',
  'sunshine',
  'grass',
  'paper',
  'taupe',
  'border',
]
  .map(name => {
    const color = css.match(new RegExp('--' + name + ': (#[a-f0-9]+);'))?.[1]
    if (!color) throw new Error('Missing color ' + name)
    return '--' + name + ':' + color
  })
  .join(';')
const fields = JSON.parse(await readFile('lib/contact-form-fields.json', 'utf8')).filter(
  f => f.measurement,
)
async function embed(path, mime = 'image/png') {
  return 'data:' + mime + ';base64,' + (await readFile(path)).toString('base64')
}
const cards = await Promise.all(
  fields.map(
    async (field, index) => `
  <section>
    <h2><span>${index + 1}</span>${field.label}</h2>
    <p>${field.measurement}</p>
    <img alt="" src="${await embed(dir + '/' + field.name + '.png')}">
    <div class="answer"><i></i> cm</div>
  </section>`,
  ),
)
const wave =
  '<svg aria-hidden="true" viewBox="0 0 800 24" preserveAspectRatio="none"><path fill="currentColor" d="M0 9 Q90 -4 206 9 T411 10 T638 10 Q711 21 800 8 V24 H0Z"/></svg>'
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>So misst du richtig | Maulkorbberatung bei Pfotenpfadfinder</title>
<style>
@page{size:A4;margin:0}
@font-face{font-family:Gluten;src:url("${await embed('public/fonts/Gluten-Bold.ttf', 'font/ttf')}") format("truetype");font-weight:700}
@font-face{font-family:Montserrat;src:url("${await embed('public/fonts/montserrat.woff2', 'font/woff2')}") format("woff2");font-weight:100 900}
:root{${colors}}
*{box-sizing:border-box}
body{margin:0;width:210mm;height:296.8mm;background:var(--background);color:var(--ink);font:500 14px/1.48 Montserrat,sans-serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}
header{padding:21px 43px 18px}
.top,footer,.answer,h2{display:flex;align-items:center}
.top,footer{justify-content:space-between}
.top img{width:218px;margin-left:-10px}
.top label{font-size:13px;font-weight:650;color:var(--fern)}
.top i,.answer i{display:inline-block;width:146px;border-bottom:1px solid var(--taupe);margin-left:10px}
h1,h2,h3{font:700 40px/1 Gluten,sans-serif;margin:0}
h1{font-size:36px;margin:17px 0 6px}h1 em{color:var(--fern);font-style:normal}
p{margin:0}
header p{max-width:680px;font-size:15px}
main{position:relative;background:var(--grass);margin:14px 0 23px;padding:15px 40px 17px;display:grid;grid-template-columns:repeat(2,1fr);gap:17px}
main>svg{position:absolute;bottom:calc(100% - 1px);width:100%;height:23px;color:var(--grass)}
main>svg:last-child{top:calc(100% - 1px);transform:rotate(180deg)}
section{background:white;border-radius:17px;padding:18px 19px 15px;display:flex;flex-direction:column;height:310px}
h2{gap:12px;font-size:21px}
h2 span{border-radius:50%;background:var(--sunshine);outline:1.2px dashed var(--taupe);outline-offset:-4px;display:grid;place-items:center;padding-top:3px;width:33px;height:33px;font-size:20px}
section p{margin:9px 0 3px;min-height:60px;line-height:1.43}
section img{height:150px;min-height:0;object-fit:contain;flex:1}
.answer{gap:9px;margin-top:8px;justify-content:center;align-items:baseline;color:var(--fern);font-weight:650}
.answer i{width:106px;margin:0}
aside{padding:13px 44px 0}
h3{font-size:23px;color:var(--fern);margin-bottom:6px}
footer{margin:14px 44px 0;border-top:1px solid var(--border);padding-top:13px;font-size:13px;font-weight:650}
a{color:var(--fern);text-underline-offset:3px}
</style></head>
<body>
<header>
<div class="top"><img alt="Pfotenpfadfinder" src="${await embed('netlify/mail/pfotenpost.png')}"><label>Name deines Hundes<i></i></label></div>
<h1>Maulkorb <em>· So misst du richtig</em></h1>
<p>Du brauchst ein Lineal und ein weiches Maßband. Miss jedes Maß zweimal und trage die Werte in Zentimetern ein. Bitte rechne nichts dazu.</p>
</header>
<main>${wave}${cards.join('')}${wave}</main>
<aside><h3>Zur Anfrage gehören auch drei Fotos</h3>
<p>Fotografiere den Kopf deines Hundes bei Tageslicht <b>von vorne, von oben und von der Seite.</b> Nase und Ohren sollen gut zu sehen sein. Schick mir die vier Maße und die drei Fotos über das Kontaktformular. Den Platz zum Hecheln prüfen wir bei der Anprobe.</p></aside>
<footer><a href="https://pfotenpfadfinder-hundebetreuung.de/maulkorbberatung#masse">Zum Kontaktformular</a><a href="https://wa.me/4915772199639">Fragen per WhatsApp · 0157 72199639</a></footer>
</body></html>`
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 794, height: 1123 },
    deviceScaleFactor: 2,
  })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  const fits = await page.evaluate(
    () =>
      document.querySelector('footer').getBoundingClientRect().bottom <= 1104 &&
      [...document.querySelectorAll('section')].every(e => e.scrollHeight <= e.clientHeight),
  )
  if (!fits)
    throw new Error(
      'The measurement sheet exceeds one page: ' +
        (await page.locator('footer').evaluate(e => e.getBoundingClientRect().bottom)),
    )
  if (!process.argv.includes('--preview-only')) {
    await page.pdf({
      path: dir + '/Pfotenpfadfinder-Messanleitung-Maulkorb.pdf',
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
  }
  // The zoomable image has no clickable links. Give the drawings the freed space.
  await page.addStyleTag({
    content: '.top label,footer{display:none}section{height:328px}',
  })
  await page.screenshot({ path: dir + '/messblatt.jpeg', quality: 92 })
} finally {
  await browser.close()
}
