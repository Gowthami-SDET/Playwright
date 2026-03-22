export class homepage
{
    constructor(page)
    {
            this.page=page;
            this.registerButton=page.locator("//a[normalize-space()='Register']")
    }
    async goTo()
    {
        await this.page.goto('/')
    }
  async clickOnRegisterButton()
  {
    await this.registerButton.click()
  }
}