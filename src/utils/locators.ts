import type { Locator } from '@playwright/test'

/** Narrow a list of item cards/rows to the one whose text exactly matches the product name. */
export function itemByName(items: Locator, name: string): Locator {
  return items.filter({ has: items.page().getByText(name, { exact: true }) })
}
