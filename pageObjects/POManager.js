import { homepage } from './homepage'
import { registrationpage } from './registrationpage'
import{loginpage} from './loginpage'
export class POManager {
  constructor(page) {
    this.page = page
    this.homePage = new homepage(this.page)
    this.registrationPage = new registrationpage(this.page)
    this.loginPage= new loginpage(this.page)
  }

  getHomePage() {
    return this.homePage
  }

  getRegistrationPage() {
    return this.registrationPage
  }

  getLoginPage()
  {
    return this.loginPage
  }
}