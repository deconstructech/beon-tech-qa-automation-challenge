const password = process.env.SAUCE_PASSWORD ?? 'secret_sauce'

export const users = {
  standard: { username: 'standard_user', password },
  problem: { username: 'problem_user', password },
} as const

export type User = (typeof users)[keyof typeof users]

export const customer = { firstName: 'Ana', lastName: 'Gomez', postalCode: '110111' }
