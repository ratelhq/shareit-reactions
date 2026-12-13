import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: 800, height: 500 }, recordVideo: { dir: '/tmp/vid', size: { width: 800, height: 500 } } })
const p = await ctx.newPage()
await p.goto('https://example.com', { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(1200)
await ctx.close()
await b.close()
console.log('video ok')
