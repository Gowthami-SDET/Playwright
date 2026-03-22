//import{test,expect} from '@playwright/test'
//import{homepage} from '../pageObjects/homepage'
//import{registrationpage} from '../pageObjects/registrationpage'
import{POManager} from '../pageObjects/POManager'
//import testData from '../utils/parabank.json' assert{type:'json'}
import {customtest as test,expect} from '../fixtures/testFixture'
// test('Registration',async({page})=>
// {
// const poManager=new POManager(page)
//     const HP=poManager.getHomePage()
//     const HP=new homepage(page)
//     await HP.goTo()
//     await HP.clickOnRegisterButton()

//const RP=poManager.getRegistrationPage()
//     const RP=new registrationpage(page)
//     await RP.registerNewUser('Gowtham','Krishna','New','Ongole','AP','12345','7465758574','123','Playwrightt','playwrightt','playwrightt')
//     await RP.RegisterButtonClick()

//     expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
//     await page.waitForTimeout(2000)
// })
// for(const data of testData)
//     {
// test(`Registration ${data.username}`,async({page})=>
// {
// const poManager=new POManager(page)
//     const HP=poManager.getHomePage()
//     const HP=new homepage(page)
//     await HP.goTo()
//     await HP.clickOnRegisterButton()

//const RP=poManager.getRegistrationPage()
//     const RP=new registrationpage(page)
//     await RP.registerNewUser(
//         data.firstname,
//         data.lastname,
//         data.address,
//         data.city,
//         data.zipcode,
//         data.phonenumber,
//         data.ssn,
//         data.username,
//         data.password,
//         data.confirmpassword
//     )
//     await RP.RegisterButtonClick()

//     expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
//     await page.waitForTimeout(2000)
// })

//     }
test.describe.parallel('parabank test',()=>
{
   test('@smokeRegistration',async({page,testdataForregistration})=>
{
    const poManager=new POManager(page)
    const HP=poManager.getHomePage()
    //const HP=new homepage(page)
    await HP.goTo()
    await HP.clickOnRegisterButton()

    const RP=poManager.getRegistrationPage()
    //const RP=new registrationpage(page)
    await RP.registerNewUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword
    )
    await RP.RegisterButtonClick()

    expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
    await page.waitForTimeout(2000)
})

test('@smoke@regressionlogin',async({page,testdataForregistration})=>
    {
const poManager=new POManager(page)
const HP=poManager.getHomePage()

const LP=poManager.getLoginPage()
await HP.goTo()
await LP.loginToApplication(
    testdataForregistration.username,
    testdataForregistration.password
)
// expect(page).toHaveURL('')
// await page.waitForTimeout(2000)
    } ) 
})
