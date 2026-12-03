/**
 * Regenerates all examples/component-showcase screenshots from live previews.
 * Requires the v4 app on GLASS_BASE_URL (default http://localhost:4000).
 */
import fs from "fs"
import path from "path"
import { createRequire } from "module"
import { fileURLToPath } from "url"

const require = createRequire(import.meta.url)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const puppeteerPath = path.join(
  ROOT,
  "node_modules/.pnpm/puppeteer-core@23.11.1_bare-buffer@3.7.3/node_modules/puppeteer-core/lib/cjs/puppeteer/puppeteer-core.js"
)
const puppeteer = require(puppeteerPath)

const BASE = process.env.GLASS_BASE_URL || "http://localhost:4000"
const OUT = process.env.GLASS_OUT || path.join(ROOT, "examples/component-showcase")

const COMPONENTS = [
  "accordion",
  "alert",
  "alert-dialog",
  "avatar",
  "badge",
  "button",
  "button-group",
  "card",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "dialog",
  "drawer",
  "dropdown-menu",
  "hover-card",
  "menubar",
  "navigation-menu",
  "popover",
  "select",
  "sheet",
  "sonner",
  "toast",
  "tooltip",
  "empty",
  "field",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "native-select",
  "progress",
  "radio-group",
  "separator",
  "skeleton",
  "slider",
  "spinner",
  "switch",
  "textarea",
  "toggle",
  "toggle-group",
]

async function prepareTheme(page, theme) {
  await page.evaluate((mode) => {
    document.querySelector("[data-tailwind-indicator]")?.remove()
    const root = document.documentElement
    const body = document.body
    if (mode === "dark") {
      root.classList.add("dark")
      body.classList.add("dark")
    } else {
      root.classList.remove("dark")
      body.classList.remove("dark")
    }
  }, theme)
  await new Promise((r) => setTimeout(r, 350))
}

async function capture(page, url, filePath, options = {}) {
  const theme = options.theme || "light"
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 })
  await prepareTheme(page, theme)
  if (options.before) {
    await options.before(page)
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  await page.screenshot({
    path: filePath,
    fullPage: Boolean(options.fullPage ?? true),
  })
  console.log("wrote", path.relative(ROOT, filePath))
}

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1440,900"],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
})

const page = await browser.newPage()

try {
  // Shared material prototype
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-light-desktop.png"),
    { theme: "light" }
  )
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-dark-desktop.png"),
    { theme: "dark" }
  )
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "_glass-material/screenshots/overview-light-mobile.png"),
    { theme: "light" }
  )
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })

  for (const name of COMPONENTS) {
    const url = `${BASE}/preview/base/${name}-example?style=vega`
    await capture(
      page,
      url,
      path.join(OUT, `${name}/screenshots/overview-light-desktop.png`),
      { theme: "light" }
    )
    await capture(
      page,
      url,
      path.join(OUT, `${name}/screenshots/overview-dark-desktop.png`),
      { theme: "dark" }
    )
  }

  // Extra state captures
  await capture(
    page,
    `${BASE}/preview/base/button-example?style=vega`,
    path.join(OUT, "button/screenshots/focus-visible-light.png"),
    {
      theme: "light",
      fullPage: false,
      before: async (p) => {
        await p.keyboard.press("Tab")
        await p.keyboard.press("Tab")
        await new Promise((r) => setTimeout(r, 200))
      },
    }
  )

  await capture(
    page,
    `${BASE}/preview/base/button-group-example?style=vega`,
    path.join(OUT, "button-group/screenshots/focus-visible-light.png"),
    {
      theme: "light",
      fullPage: false,
      before: async (p) => {
        await p.keyboard.press("Tab")
        await p.keyboard.press("Tab")
        await new Promise((r) => setTimeout(r, 200))
      },
    }
  )

  await capture(
    page,
    `${BASE}/preview/base/glass-material-example?style=vega`,
    path.join(OUT, "dialog/screenshots/open-light-desktop.png"),
    {
      theme: "light",
      fullPage: false,
      before: async (p) => {
        const clicked = await p.evaluate(() => {
          const buttons = Array.from(document.querySelectorAll("button"))
          const trigger = buttons.find((b) =>
            (b.textContent || "").includes("Open dialog")
          )
          trigger?.click()
          return Boolean(trigger)
        })
        if (!clicked) throw new Error("Open dialog trigger not found")
        await p.waitForSelector('[data-slot="dialog-content"]', {
          timeout: 10000,
        })
        await new Promise((r) => setTimeout(r, 400))
      },
    }
  )

  await capture(
    page,
    `${BASE}/preview/base/alert-dialog-example?style=vega`,
    path.join(OUT, "alert-dialog/screenshots/open-light-desktop.png"),
    {
      theme: "light",
      fullPage: false,
      before: async (p) => {
        const clicked = await p.evaluate(() => {
          const buttons = Array.from(document.querySelectorAll("button"))
          const trigger =
            buttons.find((b) => /^\s*Default\s*$/i.test(b.textContent || "")) ||
            buttons[0]
          trigger?.click()
          return Boolean(trigger)
        })
        if (!clicked) throw new Error("Alert dialog Default trigger not found")
        await p.waitForSelector(
          '[data-slot="alert-dialog-content"], [role="alertdialog"]',
          { timeout: 10000 }
        )
        await new Promise((r) => setTimeout(r, 400))
      },
    }
  )

  await capture(
    page,
    `${BASE}/preview/base/accordion-example?style=vega`,
    path.join(OUT, "accordion/screenshots/open-bordered-light.png"),
    {
      theme: "light",
      fullPage: true,
      before: async (p) => {
        const clicked = await p.evaluate(() => {
          const triggers = Array.from(
            document.querySelectorAll(
              '[data-slot="accordion-trigger"], button'
            )
          )
          // Prefer the bordered-demo billing trigger (later on page).
          const matches = triggers.filter((el) =>
            (el.textContent || "").includes("How does billing work?")
          )
          const billing = matches[matches.length - 1] || matches[0]
          billing?.click()
          return Boolean(billing)
        })
        if (!clicked) throw new Error("Accordion billing trigger not found")
        await new Promise((r) => setTimeout(r, 400))
      },
    }
  )
} finally {
  await browser.close()
}

console.log("done")
