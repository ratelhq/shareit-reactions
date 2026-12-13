import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:8902/shareit-reactions/'
const OUT = process.env.OUT || 'shots'
mkdirSync(OUT, { recursive: true })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1', '--hide-scrollbars', '--font-render-hinting=none'],
})

const errors = []

async function open(w, h, mobile, seed = '', dark = false) {
  const p = await b.newPage()
  await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 })
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }])
  p.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  p.on('console', (m) => {
    if (m.type() === 'error' && !/frame-ancestors|favicon|404/.test(m.text())) errors.push(`console: ${m.text()}`)
  })
  await p.goto(BASE + seed, { waitUntil: 'networkidle0' })
  await wait(650)
  return p
}

const click = async (p, sel) => {
  const el = await p.$(sel)
  if (!el) throw new Error('missing selector ' + sel)
  await el.click()
}

async function shoot(p, name) {
  await p.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot', name)
}

async function run(w, h, mobile, tag) {
  // 1 idle: one reaction from someone else
  let p = await open(w, h, mobile, '?seed=one')
  await shoot(p, `01-idle-${tag}`)

  // 2 dock open
  await click(p, '[aria-label="Add a reaction"]')
  await wait(750)
  await shoot(p, `02-dock-${tag}`)

  // 3 one icon hovered
  if (mobile) {
    await p.evaluate(() => {
      const el = document.querySelector('[aria-label="React with Boost"]')
      if (el) {
        el.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'touch' }))
        el.dispatchEvent(new PointerEvent('pointerenter', { bubbles: false, pointerType: 'touch' }))
      }
    })
    await wait(450)
  } else {
    await p.hover('[aria-label="React with Boost"]')
    await wait(450)
  }
  await shoot(p, `03-hover-${tag}`)

  // 4 a pick made (settled 700ms after the click)
  await click(p, '[aria-label="React with Boost"]')
  await wait(850)
  await shoot(p, `04-pick-${tag}`)
  await p.close()

  // 5 two reactions present
  p = await open(w, h, mobile, '')
  await shoot(p, `05-two-${tag}`)
  await p.close()

  // 6 empty state
  p = await open(w, h, mobile, '?seed=empty')
  await shoot(p, `06-empty-${tag}`)
  await p.close()

  // 7 who-reacted panel
  p = await open(w, h, mobile, '?seed=three')
  await click(p, '[aria-label^="See the"]')
  await wait(900)
  await shoot(p, `07-who-${tag}`)
  await p.close()
}

await run(1440, 900, false, 'desktop')
await run(390, 844, true, 'phone')

// dark mode extras
let p = await open(1440, 900, false, '', true)
await shoot(p, '08-dark-idle-desktop')
await click(p, '[aria-label="Add a reaction"]')
await wait(700)
await shoot(p, '09-dark-dock-desktop')
await p.close()
p = await open(390, 844, true, '', true)
await shoot(p, '08-dark-idle-phone')
await p.close()

await b.close()
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no page errors')
