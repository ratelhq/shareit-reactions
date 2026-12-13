import puppeteer from 'puppeteer-core'
import { mkdirSync, writeFileSync } from 'node:fs'

const BASE = process.env.BASE || 'https://ratelhq.github.io/shareit-reactions/'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=2'],
})

async function record(name, { width, height, mobile }, script) {
  const dir = `/tmp/vid/${name}`
  mkdirSync(dir, { recursive: true })
  const p = await b.newPage()
  await p.setViewport({ width, height, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 2 })
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }])
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(BASE, { waitUntil: 'networkidle0' })
  await wait(800)

  const client = await p.target().createCDPSession()
  const frames = []
  client.on('Page.screencastFrame', async (f) => {
    frames.push({ data: f.data, ts: f.metadata.timestamp })
    try {
      await client.send('Page.screencastFrameAck', { sessionId: f.sessionId })
    } catch {}
  })
  await client.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 85,
    maxWidth: width * 2,
    maxHeight: height * 2,
    everyNthFrame: 1,
  })

  await script(p)
  await client.send('Page.stopScreencast')
  await wait(150)

  frames.forEach((f, i) => writeFileSync(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(f.data, 'base64')))
  writeFileSync(`${dir}/timing.json`, JSON.stringify({ count: frames.length, first: frames[0]?.ts, last: frames.at(-1)?.ts, ts: frames.map((f) => f.ts), errors }, null, 0))
  console.log(name, 'frames', frames.length, 'errors', errors.join('|') || 'none')
  await p.close()
}

const centreByText = async (p, text) => {
  const box = await p.evaluate((t) => {
    const el = [...document.querySelectorAll('button')].find((b) => (b.textContent || '').trim().startsWith(t))
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 }
  }, text)
  if (!box) throw new Error('no button starting with ' + text)
  return box
}

const centre = async (p, sel) => {
  const box = await (await p.$(sel)).boundingBox()
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

await record('desktop', { width: 1440, height: 900, mobile: false }, async (p) => {
  const pill = await centre(p, '[aria-label="Add a reaction"]')
  await p.mouse.move(pill.x - 120, pill.y - 60)
  await wait(900)
  await p.mouse.move(pill.x, pill.y, { steps: 18 })
  await wait(400)
  await p.mouse.click(pill.x, pill.y)
  await wait(1100)

  // sweep across the dock
  const marks = ['Like', 'Love', 'Fire', 'Boost', 'Haha', 'Bravo', 'Nope']
  const first = await centre(p, `[aria-label="React with ${marks[0]}"]`)
  const last = await centre(p, `[aria-label="React with ${marks[6]}"]`)
  await p.mouse.move(first.x - 20, first.y, { steps: 8 })
  await p.mouse.move(last.x + 20, last.y, { steps: 60 })
  await wait(250)
  await p.mouse.move(first.x - 20, first.y, { steps: 60 })
  await wait(200)
  const boost = await centre(p, '[aria-label="React with Boost"]')
  await p.mouse.move(boost.x, boost.y, { steps: 12 })
  await wait(600)
  await p.mouse.click(boost.x, boost.y)
  await wait(1400)

  const count = await centre(p, '[aria-label^="See the"]')
  await p.mouse.move(count.x, count.y, { steps: 12 })
  await wait(250)
  await p.mouse.click(count.x, count.y)
  await wait(1600)

  const love = await centre(p, '[aria-label="Filter by Love"]')
  await p.mouse.move(love.x, love.y, { steps: 10 })
  await p.mouse.click(love.x, love.y)
  await wait(1200)
  const all = await centre(p, '[aria-label="Show every reaction"]')
  await p.mouse.click(all.x, all.y)
  await wait(900)
  const x = await centre(p, '[aria-label^="Remove your"]')
  await p.mouse.move(x.x, x.y, { steps: 8 })
  await p.mouse.click(x.x, x.y)
  await wait(1100)
  await p.keyboard.press('Escape')
  await wait(900)
  const pill2 = await centre(p, '[aria-label="Add a reaction"]')
  await p.mouse.click(pill2.x, pill2.y)
  await wait(900)
  const love2 = await centre(p, '[aria-label="React with Love"]')
  await p.mouse.move(love2.x, love2.y, { steps: 10 })
  await wait(400)
  await p.mouse.click(love2.x, love2.y)
  await wait(1500)
})

await record('phone', { width: 390, height: 844, mobile: true }, async (p) => {
  await wait(600)
  const pill = await centre(p, '[aria-label="Add a reaction"]')
  await p.touchscreen.tap(pill.x, pill.y)
  await wait(1200)
  const fire = await centre(p, '[aria-label="React with Fire"]')
  await p.touchscreen.tap(fire.x, fire.y)
  await wait(1500)
  const count = await centre(p, '[aria-label^="See the"]')
  await p.touchscreen.tap(count.x, count.y)
  await wait(1700)
  // drag the sheet down to close
  await p.mouse.move(195, 300)
  await p.mouse.down()
  await p.mouse.move(195, 420, { steps: 12 })
  await p.mouse.move(195, 640, { steps: 18 })
  await p.mouse.up()
  await wait(1200)
})

await b.close()
console.log('recorded')
