import { test as base, expect } from '@playwright/test'
import { BookingClient } from '../api/BookingClient'
import { LoginPage } from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage'
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage'
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage'

type Fixtures = {
  bookingClient: BookingClient
  loginPage: LoginPage
  inventoryPage: InventoryPage
  cartPage: CartPage
  checkoutInfoPage: CheckoutInfoPage
  checkoutOverviewPage: CheckoutOverviewPage
  checkoutCompletePage: CheckoutCompletePage
}

export const test = base.extend<Fixtures>({
  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request))
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page))
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page))
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page))
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page))
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page))
  },
})

export { expect }
