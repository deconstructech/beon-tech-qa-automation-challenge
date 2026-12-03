import { expect, type Locator, type Page } from '@playwright/test'

export interface Customer {
  firstName: string
  lastName: string
  postalCode: string
}

export class CheckoutInfoPage {
  private readonly title: Locator
  private readonly firstName: Locator
  private readonly lastName: Locator
  private readonly postalCode: Locator
  private readonly continueButton: Locator

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title')
    this.firstName = page.getByTestId('firstName')
    this.lastName = page.getByTestId('lastName')
    this.postalCode = page.getByTestId('postalCode')
    this.continueButton = page.getByTestId('continue')
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one\.html$/)
    await expect(this.title).toHaveText('Checkout: Your Information')
  }

  async submit(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName)
    await this.lastName.fill(customer.lastName)
    await this.postalCode.fill(customer.postalCode)
    await this.continueButton.click()
  }
}
