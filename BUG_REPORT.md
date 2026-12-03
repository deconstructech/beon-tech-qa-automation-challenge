# Bug Report

## BUG-001: "Add to cart" button does nothing for three products (problem_user)

**Environment:** https://www.saucedemo.com · Chrome 131 · macOS · user: `problem_user`

### Description

Three products on the inventory page cannot be added to the cart.
Clicking their "Add to cart" button produces no visible effect: the button
does not toggle to "Remove", the cart badge does not update, and the items
do not appear in the cart.

Affected products:

- Sauce Labs Bolt T-Shirt
- Sauce Labs Fleece Jacket
- Test.allTheThings() T-Shirt (Red)

The remaining three products (Backpack, Bike Light, Onesie) work correctly.

### Steps to Reproduce

1. Log in as `problem_user` / `secret_sauce`.
2. On the inventory page, click "Add to cart" on **Sauce Labs Bolt T-Shirt**.
3. Observe that the button text stays as "Add to cart" and no cart badge appears.
4. Repeat for **Sauce Labs Fleece Jacket** and **Test.allTheThings() T-Shirt (Red)**.
5. Click the cart icon to open the cart.

### Expected Result

Each clicked product is added to the cart, the button toggles to "Remove",
and the cart badge shows the correct count. All three items appear in the cart.

### Actual Result

The button does not change, the cart badge does not appear or increment,
and the cart page shows no items for these products.

### Severity

**High** — users cannot purchase half of the catalog, directly impacting revenue.
