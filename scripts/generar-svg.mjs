// Genera las imágenes animadas del README: node scripts/generar-svg.mjs
import { writeFileSync } from 'node:fs'

const SANS = "'Segoe UI', -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif"
const MONO = "ui-monospace, 'Cascadia Mono', Consolas, Menlo, 'Liberation Mono', monospace"
const C = { bg: '#030712', panel: '#0b1220', line: '#26334a', text: '#f9fafb', dim: '#a3adbd', blue: '#60a5fa', strong: '#2563eb', green: '#22c55e' }
const REDUCED = '@media (prefers-reduced-motion: reduce){*{animation:none!important}.tapa{display:none}}'

function hero() {
  const frases = ['Integro sistemas con APIs REST', 'Automatizo datos con Python y Prefect', 'Desarrollo productos full-stack']
  const CH = 15, ciclo = 15, x = 56, y = 232
  let css = '', lineas = ''
  frases.forEach((f, i) => {
    const w = f.length * CH, n = f.length
    const a = (i * 100) / 3
    const p = k => (a + (k * 100) / 3).toFixed(2)
    const on = i === 0 ? `0%{opacity:1}` : `0%,${(a - 0.01).toFixed(2)}%{opacity:0}${a.toFixed(2)}%{opacity:1}`
    const off = i === 2 ? `100%{opacity:1}` : `${(a + 33.32).toFixed(2)}%{opacity:1}${(a + 33.33).toFixed(2)}%,100%{opacity:0}`
    css += `@keyframes v${i}{${on}${off}}`
    css += `@keyframes t${i}{0%,${p(0)}%{transform:translateX(0);animation-timing-function:steps(${n})}${p(0.36)}%,${p(0.86)}%{transform:translateX(${w}px);animation-timing-function:steps(${n})}${p(0.99)}%,100%{transform:translateX(0)}}`
    css += `.f${i}{animation:v${i} ${ciclo}s step-end infinite;opacity:${i ? 0 : 1}}.f${i} .tapa{animation:t${i} ${ciclo}s infinite}`
    lineas += `<g class="f${i}"><text x="${x}" y="${y}" textLength="${w}" font-family="${MONO}" font-size="25" fill="${C.blue}">${f}</text><g class="tapa"><rect x="${x}" y="${y - 28}" width="620" height="40" fill="${C.bg}"/><rect x="${x + 3}" y="${y - 22}" width="3" height="28" fill="${C.green}"/></g></g>`
  })
  const caja = (bx, by, w, t, fuerte) => `<rect x="${bx}" y="${by - 24}" width="${w}" height="48" rx="8" fill="${fuerte ? C.strong : C.panel}" stroke="${fuerte ? C.blue : C.line}" stroke-width="1.5"/><text x="${bx + w / 2}" y="${by + 6}" text-anchor="middle" font-family="${SANS}" font-size="17" font-weight="600" fill="${C.text}">${t}</text>`
  const rutas = [
    ['M834 90 C872 90 862 180 900 180', 0, C.blue], ['M834 180 L900 180', 0.9, C.blue], ['M834 270 C872 270 862 180 900 180', 1.7, C.blue],
    ['M1004 180 C1040 180 1028 120 1062 120', 1.3, C.green], ['M1004 180 C1040 180 1028 240 1062 240', 2.2, C.green]]
  const flujo = rutas.map(([d, t, c]) => `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="2"/><path class="dato" d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" style="animation-delay:-${t}s"/>`).join('')
  css += `.dato{stroke-dasharray:10 110;stroke-dashoffset:10;animation:dato 2.6s linear infinite}@keyframes dato{from{stroke-dashoffset:10}to{stroke-dashoffset:-110}}`
  css += `.pulso{transform-box:fill-box;transform-origin:center;animation:pulso 2.6s ease-out infinite}@keyframes pulso{0%{opacity:.55;transform:scale(1)}80%,100%{opacity:0;transform:scale(1.22,1.5)}}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-label="Carlos Calderón, Ingeniero en Informática y Desarrollador de Software. Datos que fluyen desde SQL Server, PHP y APIs REST, pasan por Prefect y llegan a un panel web y a Excel."><style>${css}${REDUCED}</style><clipPath id="m"><rect width="676" height="360"/></clipPath><rect width="1200" height="360" rx="18" fill="${C.bg}"/><text x="53" y="136" font-family="${SANS}" font-size="74" font-weight="800" letter-spacing="-2" fill="${C.text}">Carlos <tspan fill="${C.blue}">Calderón</tspan></text><text x="56" y="180" font-family="${SANS}" font-size="25" fill="${C.dim}">Ingeniero en Informática, Chile</text><g clip-path="url(#m)">${lineas}</g>${flujo}<rect class="pulso" x="900" y="156" width="104" height="48" rx="8" fill="none" stroke="${C.blue}" stroke-width="2"/>${caja(704, 90, 130, 'SQL Server')}${caja(704, 180, 130, 'PHP')}${caja(704, 270, 130, 'API REST')}${caja(900, 180, 104, 'Prefect', true)}${caja(1062, 120, 104, 'Panel web')}${caja(1062, 240, 104, 'Excel')}</svg>`
}

function tarjeta({ titulo, l1, l2, stack, css, dibujo }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 220" role="img" aria-label="${titulo}: ${l1} ${l2} ${stack}"><style>${css}${REDUCED}</style><rect x="1" y="1" width="578" height="218" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/><text x="30" y="60" font-family="${SANS}" font-size="32" font-weight="700" fill="${C.text}">${titulo}</text><text font-family="${SANS}" font-size="20" fill="${C.dim}"><tspan x="30" y="100">${l1}</tspan><tspan x="30" y="128">${l2}</tspan></text><text x="30" y="186" font-family="${MONO}" font-size="16" fill="${C.blue}">${stack}</text>${dibujo}</svg>`
}

const barras = [46, 78, 58, 104, 70]
const lucas = tarjeta({
  titulo: 'Mis Lucas', l1: 'Gastos, cuotas y cuentas del hogar.', l2: 'Escanea boletas sin conexión.', stack: 'React · TypeScript · Supabase',
  css: `.b{transform-box:fill-box;transform-origin:bottom;animation:b 5s ease-in-out infinite}@keyframes b{0%,100%{transform:scaleY(.35)}45%,65%{transform:scaleY(1)}}`,
  dibujo: barras.map((h, i) => `<rect class="b" x="${410 + i * 28}" y="${164 - h}" width="18" height="${h}" rx="3" fill="${i === 3 ? C.green : C.strong}" style="animation-delay:${i * 0.15}s"/>`).join('') + `<path d="M402 170H548" stroke="${C.line}" stroke-width="2"/>`
})
const ecg = 'M392 112H430L438 100L446 112H456L464 124L476 58L488 148L496 112H510L520 96L530 112H556'
const anato = tarjeta({
  titulo: 'AnatoMed 3D', l1: 'Atlas anatómico interactivo con', l2: '9 órganos y más de 360 partes.', stack: 'Three.js · JavaScript',
  css: `.e{stroke-dasharray:30 100;animation:e 2.4s linear infinite}@keyframes e{from{stroke-dashoffset:30}to{stroke-dashoffset:-100}}`,
  dibujo: `<path d="${ecg}" fill="none" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/><path class="e" d="${ecg}" pathLength="100" fill="none" stroke="${C.green}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`
})
const ojo = cx => `<circle cx="${cx}" cy="94" r="21" fill="${C.text}"/><circle class="p" cx="${cx}" cy="94" r="10" fill="${C.bg}"/>`
const bibli = tarjeta({
  titulo: 'Bibli', l1: 'Lector de PDF y EPUB con audiolibro,', l2: 'notas y Lumi, el búho lector.', stack: 'Vue 3 · TypeScript · Capacitor',
  css: `.o{transform-box:fill-box;transform-origin:center;animation:o 4.5s infinite}@keyframes o{0%,91%,100%{transform:scaleY(1)}95%{transform:scaleY(.06)}}.p{animation:p 9s ease-in-out infinite}@keyframes p{0%,20%,100%{transform:translateX(0)}30%,45%{transform:translateX(-7px)}60%,80%{transform:translateX(7px)}}`,
  dibujo: `<path d="M428 48L452 60Q480 50 508 60L532 48V112Q532 162 480 162Q428 162 428 112Z" fill="${C.strong}"/><g class="o">${ojo(457)}${ojo(503)}</g><path d="M473 112H487L480 124Z" fill="#fbbf24"/><path d="M480 178Q452 160 420 168V142Q452 136 480 152Q508 136 540 142V168Q508 160 480 178Z" fill="${C.text}"/><path d="M480 152V178" stroke="${C.dim}" stroke-width="2"/>`
})
const carta = (k, color) => `<g class="c${k}"><rect x="446" y="56" width="72" height="104" rx="7" fill="${color}" stroke="${C.text}" stroke-width="3"/><circle cx="482" cy="108" r="17" fill="none" stroke="${C.text}" stroke-width="3"/></g>`
const tcg = tarjeta({
  titulo: 'SoloTCG', l1: 'Compara precios de cartas y', l2: 'productos TCG en tiendas de Chile.', stack: 'Python · FastAPI · scraping',
  css: `.c0,.c1,.c2{transform-origin:482px 190px}.c0{transform:rotate(-20deg);animation:c0 5s ease-in-out infinite}.c2{transform:rotate(20deg);animation:c2 5s ease-in-out infinite}@keyframes c0{0%,100%{transform:rotate(-4deg)}40%,70%{transform:rotate(-20deg)}}@keyframes c2{0%,100%{transform:rotate(4deg)}40%,70%{transform:rotate(20deg)}}`,
  dibujo: carta(0, '#1e3a8a') + carta(2, '#15803d') + carta(1, C.strong)
})

for (const [n, s] of Object.entries({ hero: hero(), 'mis-lucas': lucas, anatomed: anato, bibli, solotcg: tcg })) writeFileSync(new URL(`../assets/${n}.svg`, import.meta.url), s)
