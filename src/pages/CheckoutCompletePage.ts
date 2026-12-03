import { expect, type Locator, type Page } from '@playwright/test'

export class CheckoutCompletePage {
  private readonly header: Locator

  constructor(private readonly page: Page) {
    this.header = page.getByTestId('complete-header')
  }

  async expectOrderConfirmed(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete\.html$/)
    await expect(this.header).toHaveText('Thank you for your order!')
  }
}
