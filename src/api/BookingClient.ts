import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { Booking } from '../types/booking'

export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async createToken(username: string, password: string): Promise<string> {
    const response = await this.request.post('/auth', { data: { username, password } })
    if (!response.ok()) throw new Error(`Auth failed with status ${response.status()}`)
    const body = await response.json()
    if (!body.token) throw new Error(`Auth returned no token: ${JSON.stringify(body)}`)
    return body.token
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking })
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`)
  }

  update(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.authHeader(token) })
  }

  delete(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeader(token) })
  }

  private authHeader(token: string) {
    return { Cookie: `token=${token}` }
  }
}
