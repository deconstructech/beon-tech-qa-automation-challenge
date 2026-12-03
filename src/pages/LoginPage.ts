import { expect, type Locator, type Page } from '@playwright/test'
import type { User } from '../data/users'

export class LoginPage {
  private readonly username: Locator
  private readonly password: Locator
  private readonly loginButton: Locator
  private readonly error: Locator

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username')
    this.password = page.getByTestId('password')
    this.loginButton = page.getByTestId('login-button')
    this.error = page.getByTestId('error')
  }

  async goto(): Promise<void> {
    await this.page.goto('/')
  }

  async loginAs(user: User): Promise<void> {
    await this.username.fill(user.username)
    await this.password.fill(user.password)
    await this.loginButton.click()
  }

  async expectError(message: string): Promise<void> {
    await expect(this.error).toContainText(message)
  }
}
