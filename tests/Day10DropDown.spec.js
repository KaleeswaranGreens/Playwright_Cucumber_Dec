import { test } from "@playwright/test";

test("dropDown", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for Country drop down
  const dropDownCountry = page.locator("#country-list");

  //to select the option based on index
  //await dropDownCountry.selectOption({ index: 1 });

  //to select the option based on value
  //await dropDownCountry.selectOption({value : "4"})

  //to select the option based on visible text
  //await dropDownCountry.selectOption({ label: "India" });

  //or
  //await dropDownCountry.selectOption("Aruba")

  await dropDownCountry.selectOption("21");

  await page.waitForTimeout(3000);
});

test("basicEvalute", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const titleConsole = await page.evaluate(() => {
    const title = document.title;
    console.log(title);
    return title;
  });
  console.log(titleConsole);

  await page.waitForTimeout(9000);
});

test("allOptions", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for Country drop down
  const dropDownCountry = page.locator("#country-list");

  const allOptionsDropDown = await dropDownCountry.evaluate((select) => {
    const allOption = select.options; //html collection
    let options = Array.from(allOption);

    //declare the empty array
    let arr = [];

    for (const i of options) {
      const allText = i.label;
      arr.push(allText);
    }
    return arr;
  });
  console.log(allOptionsDropDown);

  for (const x of allOptionsDropDown) {
    console.log(x);
  }
});

test("multipleDropDown", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for Multiple option drop down skills
  const multipleDropDown = page.locator("#skills");

  //to check whether the drop down is single or multi select
  const isMultiple = await multipleDropDown.evaluate(
    (select) => select.multiple,
  );
  console.log(isMultiple);

  //to select the option based on index
  //await multipleDropDown.selectOption([{index : 2} , {index:3}, {index:4}])

  //to select the option based on text
  //await multipleDropDown.selectOption([{label : "Adobe Photoshop"} , {label: "Android"}])

  await page.waitForTimeout(3000);
});

test("selectAllOption", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for Multiple option drop down skills
  const multipleDropDown = page.locator("#skills");

  const allOptionText = await multipleDropDown.evaluate((select) => {
    const textSelect = Array.from(select.options);

    let arr = [];
    textSelect.forEach((value, index) => {
      arr.push(value.label);
    });
    return arr;
  });
  await multipleDropDown.selectOption(allOptionText);

  await page.waitForTimeout(4000);

  //to get all selected options
  const selectedOption = await multipleDropDown.evaluate((select) =>
    Array.from(select.selectedOptions).map((e) => e.label),
  );

  selectedOption.forEach((value, index) => {
    console.log(value);
  });

  //deselect
  await multipleDropDown.selectOption([]);

  await page.waitForTimeout(4000);
});
