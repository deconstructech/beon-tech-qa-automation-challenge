import { expect, type Locator, type Page } from '@playwright/test'
import { shuffle } from '../utils/shuffle'
import { itemByName } from '../utils/locators'
import { parsePrice } from '../utils/price'

export interface Product {
  name: string
  price: number
}

export class InventoryPage {
  private readonly title: Locator
  private readonly items: Locator
  private readonly cartBadge: Locator
  private readonly cartLink: Locator

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title')
    this.items = page.getByTestId('inventory-item')
    this.cartBadge = page.getByTestId('shopping-cart-badge')
    this.cartLink = page.getByTestId('shopping-cart-link')
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/)
    await expect(this.title).toHaveText('Products')
    await expect(this.items.first()).toBeVisible()
  }

  async addRandomDistinctProducts(count: number): Promise<Product[]> {
    const names = await this.items.getByTestId('inventory-item-name').allTextContents()
    if (names.length < count) {
      throw new Error(`Need ${count} products, found ${names.length}`)
    }

    const added: Product[] = []
    for (const name of shuffle(names).slice(0, count)) {
      added.push(await this.addToCart(name))
    }

    await expect(this.cartBadge).toHaveText(String(count))
    return added
  }

  async openCart(): Promise<void> {
    await this.cartLink.click()
  }

  private async addToCart(name: string): Promise<Product> {
    const card = itemByName(this.items, name)
    const price = parsePrice(await card.getByTestId('inventory-item-price').textContent())

    await card.getByRole('button', { name: 'Add to cart' }).click()
    await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible()

    return { name, price }
  }
}
