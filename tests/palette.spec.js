// @ts-check
// Command palette (Assignment 4): shortcut, filtering, keyboard, actions, a11y.
import { test, expect } from "./fixtures.js";
import { openPage, trackErrors } from "./helpers.js";

const palette = (page) => page.locator("#palette");
const input = (page) => page.locator("#palette").getByRole("combobox");
const options = (page) => page.locator('#palette [role="option"]');
const selected = (page) => page.locator('#palette [role="option"][aria-selected="true"]');
const shortcut = (browserName) => (browserName === "webkit" ? "Meta+k" : "Control+k");

test.describe("command palette (English)", () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, "en.html");
    // The palette lists repositories once the (mocked) feed has loaded.
    await expect(page.locator(".repo-card").first()).toBeVisible();
  });

  test("the keyboard shortcut opens it with the input focused and every group listed", async ({ page, browserName }) => {
    const errors = trackErrors(page);
    await page.keyboard.press(shortcut(browserName));
    await expect(palette(page)).toBeVisible();
    await expect(input(page)).toBeFocused();
    await expect(page.locator(".palette-group-label")).toHaveText(["Actions", "Go to", "Projects", "GitHub repositories"]);
    await expect(selected(page)).toHaveText("Switch to dark theme");
    await expect(input(page)).toHaveAttribute("aria-activedescendant", "palette-option-0");
    expect(errors).toEqual([]);
  });

  test("the Quick actions button opens it, and Escape closes it and restores focus", async ({ page }) => {
    const button = page.getByRole("button", { name: /Quick actions/ });
    await button.click();
    await expect(palette(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(palette(page)).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("fuzzy search: letters in order match (\"thm\" finds the theme action)", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("thm");
    await expect(selected(page)).toHaveText("Switch to dark theme");
  });

  test("search covers projects (by tag) and GitHub repositories", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("flutter");
    await expect(options(page)).toHaveText(["Refit: Reset Your Life"]);
    await input(page).fill("pragma");
    await expect(options(page).first()).toHaveText("pragma↗");
  });

  test("no matches shows a hint and the result count is announced", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("zzzzqq");
    await expect(options(page)).toHaveCount(0);
    await expect(page.locator("#palette-empty")).toBeVisible();
    await expect(page.locator("#palette-status")).toHaveText("0 results");
  });

  test("arrow keys move the highlight and wrap around", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("contact");
    const count = await options(page).count();
    expect(count).toBeGreaterThan(1);
    await page.keyboard.press("ArrowUp");
    await expect(input(page)).toHaveAttribute("aria-activedescendant", `palette-option-${count - 1}`);
    await page.keyboard.press("ArrowDown");
    await expect(input(page)).toHaveAttribute("aria-activedescendant", "palette-option-0");
  });

  test("Enter on the theme action switches the theme and closes the palette", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("theme");
    await page.keyboard.press("Enter");
    await expect(palette(page)).toBeHidden();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("a section result scrolls to it and moves focus there", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("about");
    await page.keyboard.press("Enter");
    await expect(page.locator("#about")).toBeFocused();
    await expect(page).toHaveURL(/#about$/);
  });

  test("a project result opens that project's notes, even when filtered out", async ({ page }) => {
    await page.getByRole("button", { name: "Games", exact: true }).click();
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("sanad");
    await options(page).first().click();
    await expect(page.locator("#sanad-details")).toHaveAttribute("open", "");
    await expect(page.locator("#sanad-details")).toBeVisible();
  });

  test("a repository result opens GitHub in a new tab", async ({ page, context }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("refit-app");
    const [popup] = await Promise.all([
      context.waitForEvent("page"),
      page.keyboard.press("Enter"),
    ]);
    await expect(popup).toHaveURL("https://github.com/0xffvirus/refit-app");
  });

  test("the language action goes to the Arabic page", async ({ page }) => {
    await page.getByRole("button", { name: /Quick actions/ }).click();
    await input(page).fill("arabic");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/index\.html/);
  });
});

test.describe("command palette (Arabic)", () => {
  test("uses Arabic labels and finds Arabic queries", async ({ page }) => {
    await openPage(page, "index.html");
    await page.getByRole("button", { name: /إجراءات سريعة/ }).click();
    await expect(page.locator(".palette-group-label").first()).toHaveText("إجراءات");
    await input(page).fill("تواصل");
    await expect(options(page).first()).toHaveText("تواصل معي");
  });
});
