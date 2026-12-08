import {test} from '@playwright/test'

test('basicAlert' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")

     //to handle dialog 
    page.on('dialog' , async(alert)=>{
        console.log("Alert Message : ",alert.message())

        //to click the ok button in alert 
       await alert.accept()
    })

    //to find the locator for button current date 
    const currentDateBtn = page.locator("//button[contains(text() , 'current date')]")
    currentDateBtn.click()

    await page.waitForTimeout(5000)

})

test('confirmAlert' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")


    //to handle dialog 
    page.on('dialog' , async(alert)=>{
        console.log(alert.message())

        //to click the cancel button in alert 
       await alert.dismiss()
    })

   const futureDateBtn =  page.locator("//button[contains(text() , 'future date')]")
   await futureDateBtn.dblclick()

  await page.waitForTimeout(4000)
})

test('promptAlert' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")

    //to handle alert 
    page.on('dialog' , async(alert)=>{
        console.log(alert.message())

        //to enter the data inside the prompt and click okay button 
        await alert.accept("20-September-2026-Sunday")
    })
    
    await page.locator("//button[contains(text() , 'past date')]").click({button : 'right'})

    await page.waitForTimeout(4000)
})