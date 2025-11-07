import { test, expect } from "@playwright/test";
import { NavigationPage } from "../src/page-objects/navigationPage";
test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200");
});

// test("Form Layouts page", async ({ page }) => {
//   const navigateTo = new NavigationPage(page);
//   await navigateTo.formLayoutsPage();
// });
