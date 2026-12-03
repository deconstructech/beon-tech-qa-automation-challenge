import { expect, type Locator, type Page } from '@playwright/test'
import { itemByName } from '../utils/locators'
import { parsePrice } from '../utils/price'
import type { Product } from './InventoryPage'

export class CheckoutOverviewPage {
  private readonly title: Locator
  private readonly items: Locator
  private readonly itemTotal: Locator
  private readonly finishButton: Locator

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title')
    this.items = page.getByTestId('inventory-item')
    this.itemTotal = page.getByTestId('subtotal-label')
    this.finishButton = page.getByTestId('finish')
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two\.html$/)
    await expect(this.title).toHaveText('Checkout: Overview')
  }

  async expectSummary(products: Product[]): Promise<void> {
    await expect(this.items).toHaveCount(products.length)
    for (const { name } of products) {
      await expect(itemByName(this.items, name)).toBeVisible()
    }
    // SauceDemo has a floating-point display bug (e.g. $57.980000000000004),
    // so we compare the parsed number instead of the raw text.
    const expectedTotal = products.reduce((sum, p) => sum + p.price, 0)
    const actualTotal = parsePrice(await this.itemTotal.textContent())
    expect(actualTotal).toBeCloseTo(expectedTotal, 2)
  }

  async finish(): Promise<void> {
    await this.finishButton.click()
  }
}
