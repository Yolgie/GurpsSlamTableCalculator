import {expect, test} from '@playwright/test'

test('the production calculator updates its damage table when HP changes', async ({page}) => {
  const pageErrors: string[] = []
  page.on('pageerror', error => pageErrors.push(error.message))

  const response = await page.goto('./')
  expect(response?.ok()).toBe(true)

  const hp = page.getByRole('spinbutton', {name: 'HP'})
  const table = page.getByRole('table', {name: /damage/})
  const defaultRow = table.getByRole('row', {name: '1-2 1d-3', exact: true})

  await expect(page.getByRole('heading', {name: 'GURPS Slam Table Calculator'})).toBeVisible()
  await expect(hp).toHaveValue('10')
  await expect(defaultRow).toBeVisible()

  await hp.focus()
  await hp.hover()
  await page.mouse.wheel(0, -120)

  await expect(hp).toHaveValue('11')
  await expect(table.getByRole('row', {name: '10-13 1d', exact: true})).toBeVisible()
  await expect(hp).toBeFocused()

  await hp.fill('20')
  await hp.press('Tab')

  await expect(hp).toHaveValue('20')
  await expect(defaultRow).toHaveCount(0)
  await expect(table.getByRole('row', {name: '2 1d-2', exact: true})).toBeVisible()
  expect(pageErrors).toEqual([])
})

test('supports live HP editing and keyboard access at a mobile width', async ({page}) => {
  await page.setViewportSize({width: 375, height: 812})
  await page.goto('./')

  const hp = page.getByRole('spinbutton', {name: 'HP'})
  const table = page.getByRole('table', {name: /damage/})
  const updatedRow = table.getByRole('row', {name: '2 1d-2', exact: true})

  await hp.fill('20')
  await expect(updatedRow).toBeVisible()
  await expect(hp).toBeFocused()

  await hp.fill('')
  await expect(hp).toHaveValue('')
  await expect(updatedRow).toBeVisible()

  await hp.press('Tab')
  await expect(hp).toHaveValue('1')
  await expect(table.getByRole('row', {name: '1-25 1d-3', exact: true})).toBeVisible()

  const guide = page.getByRole('region', {name: 'How to use the slam table'})
  const basicSetSummary = guide.locator('summary').filter({hasText: 'Basic Set references'})
  const slamReference = guide.getByRole('heading', {name: 'B371–372 Slam and variants', exact: true})

  await expect(slamReference).toBeHidden()
  await basicSetSummary.press('Enter')
  await expect(slamReference).toBeVisible()

  const fitsViewport = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)
  expect(fitsViewport).toBe(true)
})
