import { test } from "@playwright/test";

test.describe("My First Test Suite", () => {
  test("first test case", async ({ page }) => {
    await page.goto("http://localhost:4200");
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
  });
});
