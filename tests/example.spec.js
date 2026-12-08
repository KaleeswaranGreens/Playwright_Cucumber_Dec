import { test } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";
import { LoginPage } from "../POM/LoginPage.js";
import { SearchPage } from "../POM/SearchPage.js";

let base;
test("LoginPageTestFun", async ({}) => {
  base = await BaseClass.browserLaunch("Chrome");
  await base.enterAppUrl("https://adactinhotelapp.com/");

  const loginPage = new LoginPage(base.browser, base.context, base.page);
  await loginPage.login("KaleeswaranKaran", "J4RDP4");
  await loginPage.clickLoginButton();

  const searchPage = new SearchPage(base.browser, base.context, base.page)
  await searchPage.searchHotelPage()
  await searchPage.searchHotelField("Sydney" , "2 - Two" , "08/10/2026" , "09/10/2026" , "2 - Two")
  await base.wait(8000)
});
