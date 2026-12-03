import { expect, type Locator, type Page } from '@playwright/test'
import { itemByName } from '../utils/locators'
import type { Product } from './InventoryPage'

export class CartPage {
  private readonly title: Locator
  private readonly items: Locator
  private readonly checkoutButton: Locator

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title')
    this.items = page.getByTestId('inventory-item')
    this.checkoutButton = page.getByTestId('checkout')
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart\.html$/)
    await expect(this.title).toHaveText('Your Cart')
  }

  async expectProducts(products: Product[]): Promise<void> {
    await expect(this.items).toHaveCount(products.length)
    for (const { name } of products) {
      await expect(itemByName(this.items, name).getByTestId('item-quantity')).toHaveText('1')
    }
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click()
  }
}
