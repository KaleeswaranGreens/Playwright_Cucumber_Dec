import { test } from "@playwright/test";

test("webTable", async ({ page }) => {
  await page.goto("https://www.w3schools.com/html/html_tables.asp");

  //to find the locator for web table
  const table = page.locator("#customers");

  //to find the row count
  const tableRow = table.locator("tr");
  console.log("Table Rows Count : ", await tableRow.count());

  //to find the column count
  const tableColum = tableRow.locator("th");
  console.log("Table Column Count : ", await tableColum.count());
});

test("WebTableRow", async ({ page }) => {
  await page.goto("https://www.w3schools.com/html/html_tables.asp");

  //to find the locator for web table
  const table = page.locator("#customers");

  //to find the row count
  const tableRow = table.locator("tr");

  for (let i = 0; i < (await tableRow.count()); i++) {
    const tRow = tableRow.nth(i);
    console.log(await tRow.textContent());
  }
  console.log("=============");
  const thirdRown = tableRow.nth(3);
  console.log(await thirdRown.textContent());
});

test("WebTableData", async ({ page }) => {
  await page.goto("https://www.w3schools.com/html/html_tables.asp");

  //to find the locator for web table
  const table = page.locator("#customers");

  //to find the row count
  const tableRow = table.locator("tr");
  //to iterate the row one by one
  for (let i = 0; i < (await tableRow.count()); i++) {
    const tRow = tableRow.nth(i);

    //to find the locator for Table Data
    const tableData = tRow.locator("td");
    //to iterate the data
    for (let j = 0; j < (await tableData.count()); j++) {
      const tData = tableData.nth(j);
      console.log(await tData.textContent());
    }
  }
});

test('datas' , async({page})=>{
      await page.goto("https://www.w3schools.com/html/html_tables.asp");

  //to find the locator for web table
  const table = page.locator("#customers");

  //to find the row count
  const tableRow = table.locator("tr");

  //get the first row 
 const first =  tableRow.first()
 console.log(await first.textContent())

 //get the last row 
 const last =  tableRow.last()
 console.log(await last.textContent())

 //to get particular row 
 const filter = tableRow.filter({hasText : "UK"})
 console.log(await filter.textContent())

})