import { test } from "@playwright/test";

test("screenShot", async ({ page }) => {
  await page.goto("https://www.facebook.com");

  //to take the screenshot of the current page
  //await page.screenshot({path: "C:/Users/Kaleeswaran/Documents/Screenshot/facebook.png"})

  //to take the screenshot of the full page
  //await page.screenshot({path: "C:/Users/Kaleeswaran/Documents/Screenshot/facebookFullPage.png" , fullPage:true})

  //to take the screenshot of particular element
  const txtUserEmail = page.locator("//input[@name = 'email']");
  await txtUserEmail.screenshot({
    path: "C:/Users/Kaleeswaran/Documents/Screenshot/facebookEmail.png",
  });
});

test("basicFrame", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  //to access the fun frame
  const javaFrame = page.frameLocator("#java-content");

  //to find the locator for have fun text inside the java frame
  const haveFunText = javaFrame.locator(".why-learnROw");
  console.log(await haveFunText.textContent());
});

test('nestedFrames', async({page})=>{
    await page.goto("https://www.omrbranch.com/javatraininginchennaiomr")

    //to find the locator for Automation frame 
    const automationFrame = page.frameLocator("//iframe[@src = 'https://www.omrbranch.com/public/html/automation.html']")

    //to find the locator for Core Java which inside the automation frame 
    const coreJavaFrame = automationFrame.frameLocator("#core-java")

    //to find the locator for OOPS frame which inside the core java frame
    const oopsFrame = coreJavaFrame.frameLocator("#oops")

    //to find the locator for inheritance text which inside the oops frame 
    const inheritanceText = oopsFrame.locator("//li[text() = 'Inheritance']")
    console.log(await inheritanceText.textContent())

})


