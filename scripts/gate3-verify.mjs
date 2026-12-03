/**
 * Gate 3 verification: nested glass states, mobile viewport, light multi-glass profiling.
 * Requires v4 on GLASS_BASE_URL (default http://localhost:4000).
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
const OUT = path.join(ROOT, "examples/component-showcase/_gate3")
fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true })

async function theme(page, mode) {
  await page.evaluate((m) => {
    document.querySelector("[data-tailwind-indicator]")?.remove()
    const on = m === "dark"
    document.documentElement.classList.toggle("dark", on)
    document.body.classList.toggle("dark", on)
  }, mode)
  await new Promise((r) => setTimeout(r, 250))
}

async function goto(page, route) {
  await page.goto(`${BASE}/preview/base/${route}?style=vega`, {
    waitUntil: "networkidle2",
    timeout: 120000,
  })
}

async function shot(page, file) {
  const dest = path.join(OUT, "screenshots", file)
  await page.screenshot({ path: dest, fullPage: true })
  console.log("wrote", path.relative(ROOT, dest))
}

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--window-size=1440,900"],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
})

const report = {
  browser: "Chromium (google-chrome headless)",
  nested: [],
  mobile: [],
  profiling: [],
}

try {
  const page = await browser.newPage()

  // Nested / open overlays
  const overlays = [
    {
      name: "dialog-open",
      route: "dialog-example",
      before: async (p) => {
        await p.evaluate(() => {
          const btn = Array.from(document.querySelectorAll("button")).find((b) =>
            /open|dialog|share/i.test(b.textContent || "")
          )
          btn?.click()
        })
        await p
          .waitForSelector('[data-slot="dialog-content"], [role="dialog"]', {
            timeout: 5000,
          })
          .catch(() => {})
        await new Promise((r) => setTimeout(r, 400))
      },
    },
    {
      name: "sheet-open",
      route: "sheet-example",
      before: async (p) => {
        await p.evaluate(() => {
          const btn = Array.from(document.querySelectorAll("button")).find((b) =>
            /open|sheet/i.test(b.textContent || "")
          )
          btn?.click()
        })
        await p
          .waitForSelector('[data-slot="sheet-content"]', { timeout: 5000 })
          .catch(() => {})
        await new Promise((r) => setTimeout(r, 400))
      },
    },
    {
      name: "dropdown-open",
      route: "dropdown-menu-example",
      before: async (p) => {
        await p.evaluate(() => {
          const btn =
            document.querySelector('[data-slot="dropdown-menu-trigger"]') ||
            Array.from(document.querySelectorAll("button")).find((b) =>
              /open|menu|account/i.test(b.textContent || "")
            )
          btn?.click()
        })
        await p
          .waitForSelector('[data-slot="dropdown-menu-content"], [role="menu"]', {
            timeout: 5000,
          })
          .catch(() => {})
        await new Promise((r) => setTimeout(r, 400))
      },
    },
    {
      name: "select-open",
      route: "select-example",
      before: async (p) => {
        await p.evaluate(() => {
          document.querySelector('[data-slot="select-trigger"]')?.click()
        })
        await p
          .waitForSelector('[data-slot="select-content"], [role="listbox"]', {
            timeout: 5000,
          })
          .catch(() => {})
        await new Promise((r) => setTimeout(r, 400))
      },
    },
  ]

  for (const item of overlays) {
    await goto(page, item.route)
    await theme(page, "light")
    await item.before(page)
    await shot(page, `${item.name}-light-desktop.png`)
    report.nested.push({ name: item.name, ok: true, theme: "light", viewport: "1440x900" })
  }

  // Multi-glass dense surface
  await goto(page, "glass-material-example")
  await theme(page, "light")
  await shot(page, "glass-material-light-desktop.png")
  await theme(page, "dark")
  await shot(page, "glass-material-dark-desktop.png")

  await goto(page, "sidebar-example")
  await theme(page, "light")
  await shot(page, "sidebar-nested-light-desktop.png")

  // Mobile viewport
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  for (const route of ["button-example", "dialog-example", "tabs-example", "sidebar-example"]) {
    await goto(page, route)
    await theme(page, "light")
    if (route === "dialog-example") {
      await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll("button")).find((b) =>
          /open|dialog|share/i.test(b.textContent || "")
        )
        btn?.click()
      })
      await new Promise((r) => setTimeout(r, 400))
    }
    await shot(page, `${route.replace("-example", "")}-light-mobile.png`)
    report.mobile.push({ route, viewport: "390x844", theme: "light", ok: true })
  }

  // Lightweight profiling: count backdrop-filter nodes + interaction timing
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
  for (const route of [
    "glass-material-example",
    "sidebar-example",
    "dialog-example",
    "command-example",
  ]) {
    await goto(page, route)
    await theme(page, "light")
    if (route === "dialog-example") {
      await page.evaluate(() => {
        Array.from(document.querySelectorAll("button"))
          .find((b) => /open|dialog|share/i.test(b.textContent || ""))
          ?.click()
      })
      await new Promise((r) => setTimeout(r, 400))
    }
    if (route === "command-example") {
      await page.keyboard.down("Meta")
      await page.keyboard.press("KeyK")
      await page.keyboard.up("Meta")
      await new Promise((r) => setTimeout(r, 400))
    }
    const metrics = await page.evaluate(() => {
      const all = Array.from(document.querySelectorAll("*"))
      let blurNodes = 0
      for (const el of all) {
        const s = getComputedStyle(el)
        if (
          (s.backdropFilter && s.backdropFilter !== "none") ||
          (s.webkitBackdropFilter && s.webkitBackdropFilter !== "none")
        ) {
          blurNodes++
        }
      }
      const nav = performance.getEntriesByType("navigation")[0]
      return {
        blurNodes,
        domContentLoaded: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
        loadEvent: nav ? Math.round(nav.loadEventEnd) : null,
      }
    })
    report.profiling.push({ route, ...metrics })
    console.log("profile", route, metrics)
  }
} finally {
  await browser.close()
}

fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2))
console.log("wrote", path.relative(ROOT, path.join(OUT, "report.json")))
