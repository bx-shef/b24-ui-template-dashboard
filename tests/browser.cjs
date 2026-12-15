const assert = require('node:assert/strict')
const { icons } = require('@bxshefby/icons-json')
const brandIcons = require('../shared/icons/simple-icons.json').icons
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'

async function assertIcon(container, icon) {
  const path = icon.body.match(/\bd="([^"]+)"/)[1]
  const rendered = container.locator('.iconify').first()
  await rendered.waitFor()
  const matches = await rendered.evaluate((el, expected) => {
    if (el.tagName.toLowerCase() === 'svg') {
      return el.querySelector('path')?.getAttribute('d') === expected
    }
    return decodeURIComponent(getComputedStyle(el).maskImage).includes(expected)
  }, path)
  assert.ok(matches, 'В элементе должен отображаться исходный SVG из локальной коллекции')
}

async function verify(browser, width, colorScheme) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 900 },
    colorScheme,
    timezoneId: colorScheme === 'dark' ? 'Pacific/Honolulu' : 'Europe/Minsk',
    permissions: ['clipboard-read', 'clipboard-write']
  })
  try {
    const page = await context.newPage()
    const errors = []
    await page.route(/^https:\/\/[^/]*\.(?:iconify\.design|simplesvg\.com|unisvg\.com)\//, route => {
      errors.push('Внешняя загрузка иконки: ' + route.request().url())
      return route.abort()
    })
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    async function visit(path) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, path)
      await page.waitForFunction(() => {
        const app = document.querySelector('#__nuxt')?.__vue_app__
        return app && !app.config.globalProperties.$nuxt?.isHydrating
      })
    }
    await visit('/')
    const dateRange = page.getByRole('button', { name: /\d.* - .*\d/ })
    await dateRange.click({ trial: true })
    const cookieNotice = page.getByRole('region', { name: 'Настройки cookie' })
    const notice = await cookieNotice.boundingBox()
    const content = await page.locator('[data-dashboard-content]').boundingBox()
    assert.ok(notice && content && content.y + content.height <= notice.y + 1)
    await cookieNotice.getByRole('button', { name: 'Принять', exact: true }).click()
    await cookieNotice.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    assert.ok(await page.title())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => document.activeElement !== document.body))
    const period = page.getByRole('combobox', { name: 'Группировка отчёта' })
    for (const control of [dateRange, period]) {
      const { x, width: controlWidth } = await control.boundingBox()
      assert.ok(x >= 0 && x + controlWidth <= width, 'Панель периода должна помещаться целиком')
    }
    await dateRange.click()
    const calendar = page.getByRole('dialog').getByRole('application').first()
    await calendar.waitFor()
    const calendarBox = await calendar.boundingBox()
    assert.ok(calendarBox.x >= 0 && calendarBox.x + calendarBox.width <= width)
    await page.keyboard.press('Escape')
    await period.click()
    await page.getByRole('option', { name: 'По неделям' }).click()
    assert.match(await period.innerText(), /По неделям/i)
    const weekBounds = await period.boundingBox()
    assert.ok(weekBounds.x >= 0 && weekBounds.x + weekBounds.width <= width)
    await assertIcon(
      page.getByText('Конверсии', { exact: true }).locator('xpath=ancestor::*[@data-slot="wrapper"][1]'),
      icons.icons['outline-graphs-pie']
    )
    if (width === 1440) {
      await page.getByRole('button', { name: /Анна Коваль$/ }).click()
      const deployment = page.getByRole('menuitem', { name: 'Развернуть на Vercel' })
      await assertIcon(deployment, brandIcons.vercel)
      await assertIcon(page.getByRole('menuitem', { name: 'Сборки Docker' }), brandIcons.docker)
      await page.keyboard.press('Escape')
    }
    await visit('/customers')
    const sort = page.getByRole('button', { name: 'Эл. почта' })
    await assertIcon(sort, icons.icons['outline-change-order-2'])
    await sort.click()
    await assertIcon(sort, icons.icons['outline-letter-sort-up'])
    await sort.click()
    await assertIcon(sort, icons.icons['outline-letter-sort-down'])
    await page.getByRole('button', { name: 'Новый клиент' }).click()
    await page.getByRole('dialog').getByPlaceholder('Иван Петров').fill('Новый клиент')
    await page.keyboard.press('Escape')
    await visit('/inbox')
    await page.getByText('Поставка к открытию нового склада', { exact: true }).first().click()
    const reply = page.getByPlaceholder('Напишите ответ…').filter({ visible: true })
    await reply.fill('Согласуем поставку')
    const send = page.getByRole('button', { name: 'Отправить', exact: true }).filter({ visible: true })
    await send.scrollIntoViewIfNeeded()
    assert.ok(await send.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      const hit = document.elementFromPoint(rect.right - 3, rect.y + rect.height / 2)
      return rect.left >= 0 && rect.right <= innerWidth && element.contains(hit)
    }), 'Кнопка отправки целиком помещается в экран и доступна для нажатия')
    await send.click()
    await page.getByText('Согласуем поставку', { exact: true }).filter({ visible: true }).first().waitFor()
    assert.deepEqual(errors, [])
    console.log('PASS', width, colorScheme)
  } finally {
    await context.close()
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const missing = await browser.newPage()
    try {
      const response = await missing.goto(base + '/audit-missing-route')
      assert.equal(response.status(), 404)
      await missing.getByRole('heading', { name: 'Страница не найдена', exact: true }).waitFor()
      await missing.getByRole('link', { name: 'На главную', exact: true }).click()
      await missing.waitForURL(base + '/')
    } finally {
      await missing.close()
    }
    for (const width of [320, 390, 1440]) {
      for (const theme of ['light', 'dark']) await verify(browser, width, theme)
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
