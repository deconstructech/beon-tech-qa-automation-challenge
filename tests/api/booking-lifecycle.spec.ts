import { test, expect } from '../../src/fixtures/test'
import { buildBooking } from '../../src/data/bookingFactory'
import type { Booking } from '../../src/types/booking'

test.describe.configure({ mode: 'serial' })

test.describe('Booking lifecycle', () => {
  let token: string
  let bookingId: number
  let expected: Booking

  test('authenticates and receives a token', async ({ bookingClient }) => {
    token = await bookingClient.createToken(
      process.env.BOOKER_USER ?? 'admin',
      process.env.BOOKER_PASS ?? 'password123',
    )
    expect(token).toMatch(/^\w+$/)
  })

  test('creates a booking', async ({ bookingClient }) => {
    expected = buildBooking()

    const response = await bookingClient.create(expected)

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.bookingid).toEqual(expect.any(Number))
    expect(body.booking).toEqual(expected)
    bookingId = body.bookingid
  })

  test('reads the created booking', async ({ bookingClient }) => {
    const response = await bookingClient.get(bookingId)

    expect(response.status()).toBe(200)
    expect(await response.json()).toEqual(expected)
  })

  test('updates the checkout date', async ({ bookingClient }) => {
    const updated: Booking = {
      ...expected,
      bookingdates: { ...expected.bookingdates, checkout: '2027-01-20' },
    }

    const response = await bookingClient.update(bookingId, updated, token)

    expect(response.status()).toBe(200)
    expect(await response.json()).toEqual(updated)

    const persisted = await (await bookingClient.get(bookingId)).json()
    expect(persisted.bookingdates.checkout).toBe('2027-01-20')

    expected = updated
  })

  test('deletes the booking', async ({ bookingClient }) => {
    const response = await bookingClient.delete(bookingId, token)
    expect(response.status()).toBe(201)

    const afterDelete = await bookingClient.get(bookingId)
    expect(afterDelete.status()).toBe(404)
  })
})
