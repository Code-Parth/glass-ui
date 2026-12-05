/**
 * Capture showcase screenshots for section-5 navigation/layout glass components.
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
  "aspect-ratio",
  "breadcrumb",
  "carousel",
  "pagination",
  "resizable",
  "scroll-area",
  "sidebar",
  "tabs",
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

async function shot(page, name, file, mode, before) {
  const dir = path.join(OUT, name, "screenshots")
  fs.mkdirSync(dir, { recursive: true })
  const url = `${BASE}/preview/base/${name}-example?style=vega`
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
  for (const name of COMPONENTS) {
    await shot(page, name, "overview-light-desktop.png", "light")
    await shot(page, name, "overview-dark-desktop.png", "dark")
  }

  await shot(page, "tabs", "selected-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const triggers = Array.from(
        document.querySelectorAll('[data-slot="tabs-trigger"], [role="tab"]')
      )
      const second = triggers[1]
      second?.click()
    })
    await new Promise((r) => setTimeout(r, 350))
  })

  await shot(page, "carousel", "next-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const next =
        document.querySelector('[data-slot="carousel-next"]') ||
        Array.from(document.querySelectorAll("button")).find((b) =>
          /next/i.test(b.getAttribute("aria-label") || b.textContent || "")
        )
      next?.click()
    })
    await new Promise((r) => setTimeout(r, 450))
  })
} finally {
  await browser.close()
}
