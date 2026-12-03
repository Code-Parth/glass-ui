import fs from "fs"
import path from "path"
import { createRequire } from "module"
const require = createRequire(import.meta.url)
const puppeteer = require("/workspace/node_modules/.pnpm/puppeteer-core@23.11.1_bare-buffer@3.7.3/node_modules/puppeteer-core/lib/cjs/puppeteer/puppeteer-core.js")

const BASE = process.env.GLASS_BASE_URL || "http://localhost:4000"
const OUT = process.env.GLASS_OUT || "/workspace/examples/component-showcase"

async function capture(page, url, filePath, options = {}) {
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 })
  await page.evaluate(() => {
    document.querySelector("[data-tailwind-indicator]")?.remove()
  })
  if (options.theme === "dark") {
    await page.evaluate(() => {
      document.documentElement.classList.add("dark")
      document.body.classList.add("dark")
    })
    await new Promise((r) => setTimeout(r, 300))
  }
  if (options.before) {
    await options.before(page)
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  await page.screenshot({
    path: filePath,
    fullPage: Boolean(options.fullPage),
  })
  console.log("wrote", filePath)
}

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1440,900"],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
})

const page = await browser.newPage()

try {
  // Material prototype overview (light)
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-light-desktop.png"),
    { fullPage: true, theme: "light" }
  )

  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-dark-desktop.png"),
    { fullPage: true, theme: "dark" }
  )

  // Mobile viewport material
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-light-mobile.png"),
    { fullPage: true, theme: "light" }
  )

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })

  // Button example
  await capture(
    page,
    `${BASE}/preview/base/button-example?style=vega`,
    path.join(OUT, "button/screenshots/overview-light-desktop.png"),
    { fullPage: true, theme: "light" }
  )
  await capture(
    page,
    `${BASE}/preview/base/button-example?style=vega`,
    path.join(OUT, "button/screenshots/overview-dark-desktop.png"),
    { fullPage: true, theme: "dark" }
  )

  // Focus-visible state on first button
  await capture(
    page,
    `${BASE}/preview/base/button-example?style=vega`,
    path.join(OUT, "button/screenshots/focus-visible-light.png"),
    {
      theme: "light",
      before: async (p) => {
        await p.keyboard.press("Tab")
        await p.keyboard.press("Tab")
        await new Promise((r) => setTimeout(r, 200))
      },
    }
  )

  // Dialog open from material example
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "dialog/screenshots/open-light-desktop.png"),
    {
      theme: "light",
      before: async (p) => {
        await p.evaluate(() => {
          const buttons = Array.from(document.querySelectorAll("button"))
          const trigger = buttons.find((b) =>
            b.textContent?.includes("Open dialog")
          )
          trigger?.click()
        })
        await p.waitForSelector('[data-slot="dialog-content"]', {
          timeout: 5000,
        })
        await new Promise((r) => setTimeout(r, 400))
      },
    }
  )

  // Card / input from existing examples
  await capture(
    page,
    `${BASE}/preview/base/card-example?style=vega`,
    path.join(OUT, "card/screenshots/overview-light-desktop.png"),
    { fullPage: true, theme: "light" }
  )
  await capture(
    page,
    `${BASE}/preview/base/input-example?style=vega`,
    path.join(OUT, "input/screenshots/overview-light-desktop.png"),
    { fullPage: true, theme: "light" }
  )
  await capture(
    page,
    `${BASE}/preview/base/dialog-example?style=vega`,
    path.join(OUT, "dialog/screenshots/overview-light-desktop.png"),
    { fullPage: true, theme: "light" }
  )
} finally {
  await browser.close()
}
