/* eslint-env node */

const fs = require('fs/promises')
const path = require('path')
const { chromium, devices } = require('playwright')

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173'
const OUTPUT_DIR = path.resolve(process.cwd(), 'screenshots')
const NAVIGATION_TIMEOUT = 30000
const ASSET_TIMEOUT = 15000
const DESKTOP_VIEWPORT = { width: 1440, height: 900 }
const MOBILE_VIEWPORT = { width: 390, height: 844 }

const SECTION_CAPTURES = [
  { selector: '#hero, #top', filename: 'hero-desktop.png', label: 'Hero' },
  { selector: '#about, #experience', filename: 'about.png', label: 'About' },
  { selector: '#menu', filename: 'menu.png', label: 'Menu' },
  { selector: '#chef', filename: 'chef.png', label: 'Chef' },
  { selector: '#gallery', filename: 'gallery.png', label: 'Gallery' },
  { selector: '#testimonials', filename: 'testimonials.png', label: 'Testimonials' },
  { selector: '#reservation, #reservations', filename: 'reservation.png', label: 'Reservation' },
  {
    selector: '#footer, body > #root > div > footer, body > footer',
    filename: 'footer.png',
    label: 'Footer',
  },
]

const LOADER_SELECTORS = [
  '[aria-busy="true"]',
  '[data-loading="true"]',
  '[data-testid="loader"]',
  '.loader',
  '.loading',
  '.spinner',
]

async function withTimeout(promise, milliseconds, description) {
  let timeoutId
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(
      () => reject(new Error(`Timed out after ${milliseconds}ms while waiting for ${description}.`)),
      milliseconds,
    )
  })

  try {
    return await Promise.race([promise, timeout])
  } finally {
    clearTimeout(timeoutId)
  }
}

async function waitForImages(page, rootSelector, includeLazy = true) {
  await withTimeout(
    page.locator(rootSelector).first().evaluate(async (root, shouldIncludeLazy) => {
      const images = Array.from(root.querySelectorAll('img')).filter(
        (image) => shouldIncludeLazy || image.loading !== 'lazy',
      )

      await Promise.all(
        images.map(async (image) => {
          if (!image.complete) {
            await new Promise((resolve) => {
              image.addEventListener('load', resolve, { once: true })
              image.addEventListener('error', resolve, { once: true })
            })
          }

          if (typeof image.decode === 'function') {
            await image.decode().catch(() => {})
          }
        }),
      )
    }, includeLazy),
    ASSET_TIMEOUT,
    `images inside ${rootSelector}`,
  )
}

async function waitForLoaders(page) {
  for (const selector of LOADER_SELECTORS) {
    const loader = page.locator(selector).first()

    if ((await loader.count()) > 0 && (await loader.isVisible())) {
      console.log(`  Waiting for loader: ${selector}`)
      await loader.waitFor({ state: 'hidden', timeout: 10000 })
    }
  }
}

async function freezeAnimations(page) {
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation: none !important;
        caret-color: transparent !important;
        scroll-behavior: auto !important;
        transition: none !important;
      }
    `,
  })
}

async function waitForPageReady(page) {
  console.log(`  Opening ${BASE_URL}`)
  await page.goto(BASE_URL, {
    waitUntil: 'domcontentloaded',
    timeout: NAVIGATION_TIMEOUT,
  })
  await page.waitForTimeout(500)
  await withTimeout(page.evaluate(() => document.fonts.ready), ASSET_TIMEOUT, 'web fonts')
  await waitForLoaders(page)
  await waitForImages(page, 'body', false)
  await freezeAnimations(page)
}

async function isolateSection(page, selector) {
  await page.locator(selector).first().evaluate((target) => {
    const stage = document.createElement('div')
    const section = target.cloneNode(true)
    const sourceControls = target.querySelectorAll('input, select, textarea')
    const clonedControls = section.querySelectorAll('input, select, textarea')

    sourceControls.forEach((control, index) => {
      const clone = clonedControls[index]
      if (!clone) return

      if (control instanceof HTMLSelectElement) clone.selectedIndex = control.selectedIndex
      else clone.value = control.value
      if ('checked' in control) clone.checked = control.checked
    })

    stage.setAttribute('data-screenshot-stage', '')
    stage.style.cssText = `
      position: fixed;
      inset: 0;
      overflow: hidden;
      background: #fbf6f2;
      z-index: 2147483647;
    `
    section.style.position = 'absolute'
    section.style.left = '50%'
    section.style.top = '50%'
    section.style.width = '100vw'
    section.style.margin = '0'
    section.style.transformOrigin = 'center center'

    stage.appendChild(section)
    document.body.appendChild(stage)

    const naturalHeight = Math.max(section.scrollHeight, section.getBoundingClientRect().height)
    const scale = Math.min(1, (window.innerHeight - 2) / naturalHeight)
    section.style.transform = `translate(-50%, -50%) scale(${scale})`
  })

  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

async function captureSections(browser) {
  const context = await browser.newContext({
    viewport: DESKTOP_VIEWPORT,
    screen: DESKTOP_VIEWPORT,
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(NAVIGATION_TIMEOUT)
  page.on('crash', () => console.error('  The desktop page crashed.'))

  try {
    for (const { selector, filename, label } of SECTION_CAPTURES) {
      console.log(`\n[Desktop] Preparing ${label}...`)
      await waitForPageReady(page)

      const section = page.locator(selector).first()
      if ((await section.count()) === 0) {
        throw new Error(`No element found for ${selector}.`)
      }

      await section.scrollIntoViewIfNeeded()
      await page.waitForTimeout(250)
      await waitForImages(page, selector)
      await isolateSection(page, selector)
      await page.screenshot({
        path: path.join(OUTPUT_DIR, filename),
        animations: 'disabled',
        fullPage: false,
        type: 'png',
      })
      console.log(`  Created screenshots/${filename} (1440x900)`)
    }
  } finally {
    await page.close().catch(() => {})
    await context.close().catch(() => {})
  }
}

async function captureMobileHome(browser) {
  console.log('\n[Mobile] Preparing iPhone 14 home...')
  const context = await browser.newContext({
    ...devices['iPhone 14'],
    viewport: MOBILE_VIEWPORT,
    screen: MOBILE_VIEWPORT,
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(NAVIGATION_TIMEOUT)
  page.on('crash', () => console.error('  The mobile page crashed.'))

  try {
    await waitForPageReady(page)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(250)
    await page.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-home.png'),
      animations: 'disabled',
      fullPage: false,
      type: 'png',
    })
    console.log('  Created screenshots/mobile-home.png (390x844)')
  } finally {
    await page.close().catch(() => {})
    await context.close().catch(() => {})
  }
}

async function launchBrowser() {
  const requestedChannel = process.env.PLAYWRIGHT_CHANNEL

  if (requestedChannel) {
    console.log(`Launching Playwright with channel "${requestedChannel}"...`)
    return chromium.launch({ headless: true, channel: requestedChannel })
  }

  try {
    console.log('Launching Playwright Chromium...')
    return await chromium.launch({ headless: true })
  } catch (error) {
    if (!error.message.includes('Executable doesn')) throw error

    console.warn('Playwright Chromium is not installed; trying local Chrome as fallback.')
    return chromium.launch({ headless: true, channel: 'chrome' })
  }
}

async function verifyServer() {
  console.log(`Checking Vite server at ${BASE_URL}...`)

  try {
    const response = await fetch(BASE_URL, { signal: AbortSignal.timeout(5000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    console.log('Vite server is active.')
  } catch (error) {
    throw new Error(`Vite server is not available at ${BASE_URL}: ${error.message}`)
  }
}

async function main() {
  console.log('Monarca screenshot generator')
  await verifyServer()
  await fs.mkdir(OUTPUT_DIR, { recursive: true })

  const browser = await launchBrowser()

  try {
    await captureSections(browser)
    await captureMobileHome(browser)
    console.log('\nAll screenshots were generated successfully.')
  } finally {
    console.log('Closing browser...')
    await browser.close().catch(() => {})
  }
}

main().catch((error) => {
  console.error('\nScreenshot generation failed.')
  console.error(error.message)
  console.error(`\nConfirm the app is running at ${BASE_URL}.`)
  console.error('If Chromium is missing, run: npx playwright install chromium')
  process.exitCode = 1
})
