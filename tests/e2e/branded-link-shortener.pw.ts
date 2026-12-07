import { expect, test } from "@playwright/test";

test("the branded link page says what a domain costs and leads to sign-up", async ({ page }) => {
  await page.goto("/branded-link-shortener");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Branded links" }),
  ).toHaveAttribute("href", "/branded-link-shortener");
  await expect(page.getByRole("heading", { level: 1, name: "Custom URL shortener" })).toBeVisible();
  await expect(page).toHaveTitle(/Custom URL shortener/);

  const plans = page.getByRole("table");
  await expect(plans.getByRole("row", { name: /Hobby/ })).toContainText("$4 a month");
  await expect(plans.getByRole("row", { name: /Pro/ })).toContainText("5 custom domains");

  await page.getByRole("link", { name: "Sign up free" }).click();
  await expect(page).toHaveURL(/\/signup/);
});

test("the branded link page puts the hosted setup first: hostname in rdyrct, then the CNAME", async ({
  page,
}) => {
  await page.goto("/branded-link-shortener");
  const sections = page.getByRole("heading", { level: 2 });
  await expect(sections.first()).toHaveText("Set up in three steps");
  await expect(page.getByText(/Custom domains come with the paid plans/)).toBeVisible();
  const steps = page.getByRole("heading", { level: 3 });
  await expect(steps.nth(0)).toHaveText("Add the hostname in rdyrct");
  await expect(steps.nth(1)).toHaveText("Add the CNAME record");
});
