import { test } from "@playwright/test";

test("scrollIntoView", async ({ page }) => {
  await page.goto("https://traininginomr.co.in/selenium-courses-in-chennai/");

  await page.waitForTimeout(3000);

  //to find the locator  Core java for scroll down
  const coreJavaElement = page.locator("//div[text() = ' Core Java ']");

  //to perform the scroll down action
  await coreJavaElement.scrollIntoViewIfNeeded();

  await page.waitForTimeout(3000);
});

test("basicScrollDownUp", async ({ page }) => {
  await page.goto("https://traininginomr.co.in/selenium-courses-in-chennai/");

  await page.waitForTimeout(3000);
  //scroll down action
  await page.evaluate(() => {
    window.scrollBy(0, 1500);
  });
  await page.waitForTimeout(2000);

  //scroll up
  await page.evaluate(() => {
    window.scrollBy(0, -1500);
  });
  await page.waitForTimeout(2000);

  //Complete Scroll Down
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(2000);

  //Complete Scroll Up 
  await page.evaluate(()=>{
    window.scrollTo(0 , 0)
  })
  await page.waitForTimeout(2000);
});
