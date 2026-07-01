export class HomePage {
  constructor(page) {
    this.page        = page;
    this.heroHeading = page.locator('h1.title');
    this.loginLink   = page.locator('a[href="/my_messages.php"]');
  }

  async navigate(baseUrl) {
    await this.page.goto(baseUrl);
  }

  async clickLogin() {
    await this.loginLink.click();
  }

  async getHeadingText() {
    return await this.heroHeading.textContent();
  }
}
