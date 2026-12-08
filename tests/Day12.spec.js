import { expect, test } from "@playwright/test";

test("navigation", async ({ page }) => {
  await page.goto("https://www.google.com");

  await page.waitForTimeout(2000);

  await page.goto("https://www.flipkart.com");

  await page.waitForTimeout(2000);

  //to go back to ther google
  await page.goBack();

  await page.waitForTimeout(2000);

  //to go to flipkart 
  await page.goForward()

  await page.reload()

  await page.waitForTimeout(2000)
});

test('asserturlTitle' ,async({page})=>{
    await page.goto("https://www.omrbranch.com")

    //to get the title 
    const pageTitle = await page.title()
    console.log(pageTitle)

    //assert for title 
    await expect(page).toHaveTitle("Thoraipakkam  Branch")
    console.log("==Title Verified==")
})