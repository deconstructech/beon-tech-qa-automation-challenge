import { test as base, expect } from '@playwright/test'
import { BookingClient } from '../api/BookingClient'

type Fixtures = {
  bookingClient: BookingClient
}

export const test = base.extend<Fixtures>({
  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request))
  },
})

export { expect }
