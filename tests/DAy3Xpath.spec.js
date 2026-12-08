import {test} from '@playwright/test'

test('Xpath' ,async({page})=>{
   await page.goto("https://www.omrbranch.com")

   //to find the locator for the email based on xpath 
   const emailInput = page.locator("//input[@name = 'email']")

   //to find the locator for Password based on Xpath 
   const passwordInput = page.locator("//input[@name = 'pass']")

   //to find the locator for Login Button based on Xpath 
   //const btnLogin = page.locator("//button[@value= 'login']")
  const btnLogin =  page.locator("(//button[@type= 'submit'])[1]")

   //to enter the text inside the email input 
   await emailInput.fill("Karan@gmail.com")

   //to enter the text inside the password 
   await passwordInput.fill("Karan@123")

   //to click the login button 
   await btnLogin.click()

   await page.waitForTimeout(4000)
})

test('textXPath' , async({page})=>{
    await page.goto("https://www.omrbranch.com/javatraininginchennaiomr")

    //to find the xpath for the text content 
   const text =  page.locator("//h1[text() = 'For Joining Automation Course']")

   console.log(await text.textContent())

   const textWeUnderTake = page.locator("//p[contains(text() , 'We undertake ')]")
   console.log(await textWeUnderTake.textContent())
})

test('dynamicLocator' , async({page})=>{
    await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr")

   const registerText =  page.locator("//h2[contains(text() ,  'Register - ')]")
   console.log(await registerText.textContent())
})


test('check' , async({page})=>{
    await page.goto("https://www.omrbranch.com/")

    const checkBtn = page.locator("//input[contains(@id , 'remember_')]")

    await checkBtn.check()

    await page.waitForTimeout(2000)

    await checkBtn.uncheck()

    await page.waitForTimeout(2000)
})