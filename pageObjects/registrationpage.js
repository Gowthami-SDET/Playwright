export class registrationpage
{
constructor(page)
{
    this.page=page
    this.firstName=page.locator("//input[@id='customer.firstName']")
    this.lastName=page.locator("//input[@id='customer.lastName']")
    this.address=page.locator("//input[@id='customer.address.street']")
    this.city=page.locator("//input[@id='customer.address.city']")
    this.state=page.locator("//input[@id='customer.address.state']")
    this.zipCode=page.locator("//input[@id='customer.address.zipCode']")
    this.phoneNumber=page.locator("//input[@id='customer.phoneNumber']")
    this.SSN=page.locator("//input[@id='customer.ssn']")
    this.userName=page.locator("//input[@id='customer.username']")
    this.password=page.locator("//input[@id='customer.password']")
    this.confirmPassword=page.locator("//input[@id='repeatedPassword']")

    this.registerButton=page.locator("//input[@value='Register']")
}

async registerNewUser(firstName,lastName,address,city,state,zipCode,phoneNumber,SSN,userName,password)
{
await this.firstName.fill(firstName)
await this.lastName.fill(lastName)
await this.address.fill(address)
await this.city.fill(city)
await this.state.fill(state)
await this.zipCode.fill(zipCode)
await this.phoneNumber.fill(phoneNumber)
await this.SSN.fill(SSN)
await this.userName.fill(userName)
await this.password.fill(password)
await this.confirmPassword.fill(password)
}

async RegisterButtonClick()
{
    await this.registerButton.click()
}
}