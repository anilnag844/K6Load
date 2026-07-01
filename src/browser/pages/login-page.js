export class LoginPage {
  constructor(page) {
    this.page          = page;
    this.usernameField = page.locator('input[name="login"]');
    this.passwordField = page.locator('input[name="password"]');
    this.submitButton  = page.locator('input[type="submit"]');
    this.welcomeMsg    = page.locator('h2');
  }

  async login(username = 'admin', password = '123') {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.submitButton.click();
  }

  async getWelcomeText() {
    return await this.welcomeMsg.textContent();
  }
}
