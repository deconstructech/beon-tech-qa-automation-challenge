import { test } from '../../src/fixtures/test'
import { users, customer } from '../../src/data/users'
import type { Product } from '../../src/pages/InventoryPage'

test.describe('Checkout', () => {
  test('standard user buys two distinct products', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    let products: Product[] = []

    await test.step('Login as standard_user', async () => {
      await loginPage.goto()
      await loginPage.loginAs(users.standard)
      await inventoryPage.expectLoaded()
    })

    await test.step('Add two distinct products', async () => {
      products = await inventoryPage.addRandomDistinctProducts(2)
      test.info().annotations.push({
        type: 'products',
        description: products.map((p) => p.name).join(', '),
      })
    })

    await test.step('Verify cart items and quantity', async () => {
      await inventoryPage.openCart()
      await cartPage.expectLoaded()
      await cartPage.expectProducts(products)
    })

    await test.step('Complete checkout form', async () => {
      await cartPage.proceedToCheckout()
      await checkoutInfoPage.expectLoaded()
      await checkoutInfoPage.submit(customer)
    })

    await test.step('Finish purchase and verify confirmation', async () => {
      await checkoutOverviewPage.expectLoaded()
      await checkoutOverviewPage.expectSummary(products)
      await checkoutOverviewPage.finish()
      await checkoutCompletePage.expectOrderConfirmed()
    })
  })
})
