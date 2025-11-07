import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200");
});

test.describe("Form Layouts page", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
  });

  test("input fields", async ({ page }) => {
    const usingTheGridEmailInput = page
      .locator("nb-card", { hasText: "Using the Grid" })
      .getByPlaceholder("Email");

    await usingTheGridEmailInput.fill("test@example.com");
    await usingTheGridEmailInput.clear();
    await usingTheGridEmailInput.pressSequentially("Test@example.com", {
      delay: 500,
    });

    // generic assertion
    const inputValue = await usingTheGridEmailInput.inputValue();
    expect(inputValue).toEqual("Test@example.com");

    // locator assertion
    await expect(usingTheGridEmailInput).toHaveValue("Test@example.com");
  });

  test("radio buttons", async ({ page }) => {
    const usingTheGrid = page.locator("nb-card", { hasText: "Using the Grid" });

    // await usingTheGrid.getByLabel("Option 1").click({ force: true });
    await usingTheGrid
      .getByRole("radio", { name: "Option 1" })
      .click({ force: true });

    const status = await usingTheGrid
      .getByRole("radio", { name: "Option 1" })
      .isChecked();
    expect(status).toBeTruthy();

    await usingTheGrid
      .getByRole("radio", { name: "Option 2" })
      .click({ force: true });
    expect(
      await usingTheGrid.getByRole("radio", { name: "Option 1" }).isChecked()
    ).toBeFalsy();
    await usingTheGrid.getByRole("radio", { name: "Option 2" }).isChecked();
  });
});

test("checkboxes", async ({ page }) => {
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Toastr").click();

  await page
    .getByRole("checkbox", { name: "Hide on click" })
    .uncheck({ force: true });
  await page
    .getByRole("checkbox", { name: "Prevent arising of duplicate toast" })
    .check({ force: true });

  const allBoxes = page.getByRole("checkbox");
  for (const box of await allBoxes.all()) {
    await box.check({ force: true });
    expect(await box.isChecked()).toBeTruthy();
  }
});

test("lists and dropdowns", async ({ page }) => {
  const dropDownBox = page.locator("nb-layout-header ngx-header nb-select");
  await dropDownBox.click();

  page.getByRole("list"); // when the list has a ul tag
  page.getByRole("listitem"); // when the list has li tags

  const optionList = page.locator("nb-option-list nb-option");
  await await expect(optionList).toHaveCount(4);

  await optionList.filter({ hasText: "Cosmic" }).click();

  const header = page.locator("nb-layout-header");
  await expect(header).toHaveCSS("background-color", "rgb(50, 50, 89)");
});
