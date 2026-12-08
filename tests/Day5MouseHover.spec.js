import { test } from "@playwright/test";

test("mouseHover", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for courses element
  const courseElement = page.locator("//a[text() = 'Courses ']");

  //to perform the mouse hover action
  await courseElement.hover();

  const oracleElement = page.locator("//a[text() = 'Oracle Training']");

  await oracleElement.hover();

  const sqlElement = page.locator("//a[text() = 'SQL Certification']");

  await sqlElement.click();

  await page.waitForTimeout(4000);
});

test("clickAction", async ({ page }) => {
  await page.goto(
    "https://www.omrbranch.com/softwaretestingtraininginchennaiomr",
  );

  //const currentDateBtn = page.locator("//button[contains(text() , 'current date')]")
  //await currentDateBtn.click()

  //to perform the double click action
  //const futureDate = page.locator("//button[contains(text(), 'future date')]")
  //await futureDate.dblclick()
  //await futureDate.click({clickCount : 2})

  //to right click the button
  const pastDate = page.locator("//button[contains(text(), 'past date')]");
  await pastDate.click({ button: "right" });

  await page.waitForTimeout(3000);
});

test("keyboardAction", async ({ page }) => {
  await page.goto("https://www.instagram.com");

  await page.keyboard.type("Kaleeswaran");

  //to perform the both press and release the button
  await page.keyboard.press("Tab");

  await page.waitForTimeout(2000);

  //to press the tab button
  await page.keyboard.down("Tab");

  //to release the tab button
  await page.keyboard.up("Tab");

  //to press the enter button 
  await page.keyboard.press("Enter")

  await page.waitForTimeout(5000);
});

test('dragAndDrop' ,async({page})=>{
    await page.goto("https://www.omrbranch.com/seleniumtraininginchennaiomr")

    //to find the locator for drag element 
    const srcDrag = page.locator("#credit2")

    //to find the locator for drop element 
    const srcDrop = page.locator("#java")

    //to perform the drag and drop 
    await srcDrag.dragTo(srcDrop)

    await page.waitForTimeout(4000)
})