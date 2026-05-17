import { test, expect } from '@playwright/test';


test('Locators', async ({ page }) => {
  
await page.goto("https://practicetestautomation.com/practice-test-login/");


await page.getByRole('textbox',{name:'username'}).fill("rumaisa");
await page.getByRole('textbox',{name:'password'}).fill("123");
await page.getByRole('button',{name:'Submit'}).click();

await expect(page.getByRole('textbox',{name:'username'})).toBeVisible();
await expect(page.getByRole('textbox',{name:'password'})).toBeVisible();
await expect(page.getByRole('button',{name:'Submit'})).toBeEnabled();


});