/**
 * Capture showcase screenshots for remaining section-4 glass components.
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
  "hover-card",
  "menubar",
  "navigation-menu",
  "popover",
  "select",
  "sheet",
  "sonner",
  "toast",
  "tooltip",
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

  // Open-state captures
  await shot(page, "hover-card", "open-light-desktop.png", "light", async (p) => {
    const box = await p.evaluate(() => {
      const el =
        document.querySelector('[data-slot="hover-card-trigger"]') ||
        Array.from(document.querySelectorAll("a,button")).find((e) =>
          /@|hover|card|link/i.test(e.textContent || "")
        )
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    })
    if (box) {
      await p.mouse.move(box.x, box.y)
      await new Promise((r) => setTimeout(r, 700))
    }
  })

  await shot(page, "popover", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const btn =
        Array.from(document.querySelectorAll("button")).find((b) =>
          /open|popover|settings/i.test(b.textContent || "")
        ) || document.querySelector('[data-slot="popover-trigger"]')
      btn?.click()
    })
    await p
      .waitForSelector('[data-slot="popover-content"], [role="dialog"]', {
        timeout: 5000,
      })
      .catch(() => {})
    await new Promise((r) => setTimeout(r, 400))
  })

  await shot(page, "select", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const trigger =
        document.querySelector('[data-slot="select-trigger"]') ||
        Array.from(document.querySelectorAll("button")).find((b) =>
          /select|framework|apple/i.test(b.textContent || "")
        )
      trigger?.click()
    })
    await p
      .waitForSelector('[data-slot="select-content"], [role="listbox"]', {
        timeout: 5000,
      })
      .catch(() => {})
    await new Promise((r) => setTimeout(r, 400))
  })

  await shot(page, "sheet", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("button")).find((b) =>
        /open|sheet|right|left|top|bottom/i.test(b.textContent || "")
      )
      btn?.click()
    })
    await p
      .waitForSelector('[data-slot="sheet-content"], [role="dialog"]', {
        timeout: 5000,
      })
      .catch(() => {})
    await new Promise((r) => setTimeout(r, 500))
  })

  await shot(page, "menubar", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const trigger =
        document.querySelector('[data-slot="menubar-trigger"]') ||
        Array.from(document.querySelectorAll("button")).find((b) =>
          /file|edit|view/i.test(b.textContent || "")
        )
      trigger?.click()
    })
    await p
      .waitForSelector('[data-slot="menubar-content"], [role="menu"]', {
        timeout: 5000,
      })
      .catch(() => {})
    await new Promise((r) => setTimeout(r, 400))
  })

  await shot(
    page,
    "navigation-menu",
    "open-light-desktop.png",
    "light",
    async (p) => {
      await p.evaluate(() => {
        const trigger =
          document.querySelector('[data-slot="navigation-menu-trigger"]') ||
          Array.from(document.querySelectorAll("button")).find((b) =>
            /getting started|components|docs/i.test(b.textContent || "")
          )
        trigger?.click()
      })
      await new Promise((r) => setTimeout(r, 600))
    }
  )

  await shot(page, "tooltip", "open-light-desktop.png", "light", async (p) => {
    const box = await p.evaluate(() => {
      const el =
        document.querySelector('[data-slot="tooltip-trigger"]') ||
        Array.from(document.querySelectorAll("button")).find((b) =>
          /hover|tooltip|add/i.test(b.textContent || "")
        ) ||
        document.querySelector("button")
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    })
    if (box) {
      await p.mouse.move(box.x, box.y)
      await new Promise((r) => setTimeout(r, 700))
    }
  })

  await shot(page, "sonner", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("button")).find((b) =>
        /show|toast|success|default/i.test(b.textContent || "")
      )
      btn?.click()
    })
    await new Promise((r) => setTimeout(r, 700))
  })

  await shot(page, "toast", "open-light-desktop.png", "light", async (p) => {
    await p.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("button")).find((b) =>
        /show|toast|add/i.test(b.textContent || "")
      )
      btn?.click()
    })
    await new Promise((r) => setTimeout(r, 700))
  })
} finally {
  await browser.close()
}

console.log("done")
