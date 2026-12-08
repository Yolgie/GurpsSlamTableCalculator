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
