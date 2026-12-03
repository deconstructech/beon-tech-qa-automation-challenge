import type { Booking } from '../types/booking'

export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Ana',
    lastname: `Gomez-${Date.now()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  }
}
