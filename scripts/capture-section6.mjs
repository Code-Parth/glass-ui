/**
 * Capture showcase screenshots for section-6 data/specialized glass components.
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
const OUT = path.join(ROOT, "examples/component-showcase")

const COMPONENTS = [
  { name: "attachment", path: "attachment-example" },
  { name: "bubble", path: "bubble-example" },
  { name: "calendar", path: "calendar-example" },
  { name: "chart", path: "chart-example" },
  { name: "code-block", path: "code-block-example" },
  { name: "direction", path: "direction" },
  { name: "marker", path: "marker-example" },
  { name: "message", path: "message-example" },
  { name: "message-scroller", path: "message-scroller-example" },
  { name: "questionnaire", path: "questionnaire-example" },
  { name: "table", path: "table-example" },
  { name: "trace", path: "trace-example" },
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

async function shot(page, name, route, file, mode, before) {
  const dir = path.join(OUT, name, "screenshots")
  fs.mkdirSync(dir, { recursive: true })
  const url = `${BASE}/preview/base/${route}?style=vega`
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 })
  await theme(page, mode)
  if (before) await before(page)
  const dest = path.join(dir, file)
  await page.screenshot({ path: dest, fullPage: true })
  console.log("wrote", path.relative(ROOT, dest))
}

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1440,900"],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
})
const page = await browser.newPage()

try {
  for (const { name, path: route } of COMPONENTS) {
    await shot(page, name, route, "overview-light-desktop.png", "light")
    await shot(page, name, route, "overview-dark-desktop.png", "dark")
  }
} finally {
  await browser.close()
}
