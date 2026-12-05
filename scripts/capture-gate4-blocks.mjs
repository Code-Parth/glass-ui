/**
 * Capture representative composed block previews for Gate 4.
 */
import fs from "fs"
import path from "path"
import { createRequire } from "module"
import { fileURLToPath } from "url"

const require = createRequire(import.meta.url)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const puppeteer = require(
  path.join(
    ROOT,
    "node_modules/.pnpm/puppeteer-core@23.11.1_bare-buffer@3.7.3/node_modules/puppeteer-core/lib/cjs/puppeteer/puppeteer-core.js"
  )
)

const BASE = process.env.GLASS_BASE_URL || "http://localhost:4000"
const OUT = path.join(ROOT, "examples/component-showcase/_gate4/screenshots")
fs.mkdirSync(OUT, { recursive: true })

const BLOCKS = [
  "login-01",
  "login-04",
  "signup-01",
  "dashboard-01",
  "sidebar-01",
  "sidebar-07",
  "preview",
]

async function theme(page, mode) {
  await page.evaluate((m) => {
    document.querySelector("[data-tailwind-indicator]")?.remove()
    const on = m === "dark"
    document.documentElement.classList.toggle("dark", on)
    document.body.classList.toggle("dark", on)
  }, mode)
  await new Promise((r) => setTimeout(r, 300))
}

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1440,900"],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
})
const page = await browser.newPage()

try {
  for (const name of BLOCKS) {
    const url = `${BASE}/preview/base/${name}?style=vega`
    await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 })
    await theme(page, "light")
    const light = path.join(OUT, `${name}-light-desktop.png`)
    await page.screenshot({ path: light, fullPage: true })
    console.log("wrote", path.relative(ROOT, light))
    await theme(page, "dark")
    const dark = path.join(OUT, `${name}-dark-desktop.png`)
    await page.screenshot({ path: dark, fullPage: true })
    console.log("wrote", path.relative(ROOT, dark))
  }
} finally {
  await browser.close()
}
