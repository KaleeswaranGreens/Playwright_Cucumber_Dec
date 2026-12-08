import { chromium, test } from "@playwright/test";

test("WHandle", async ({}) => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://www.flipkart.com");
  const searchBox = page.locator("(//input[@name= 'q'])[1]");
  await searchBox.fill("iphone");
  await page.keyboard.press("Enter");

  const btnIphone = page.locator(
    "//div[text() = 'Apple iPhone 15 (Blue, 128 GB)']",
  );
  await btnIphone.click();

  await page.waitForLoadState("networkidle");

  //to get all opened pages
  const allPages = context.pages();

  const parentWindow = allPages[0];
  const childWindow = allPages[1];

  const buyNowBtn = childWindow.locator("//div[text() = 'Buy now']");
  await buyNowBtn.click();

  const appleTextChild = childWindow.locator("//h1[text() = 'Apple iPhone 15 (Blue, 128 GB)']")
  console.log("Child window Text : ",await appleTextChild.textContent())
  
  await page.waitForTimeout(9000);
});
