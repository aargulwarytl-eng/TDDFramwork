import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator('input[name="user_name"]').click();
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').click();
  await page.locator('input[name="user_password"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#city').selectOption('6');
});


test('test by RU', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator('input[name="user_name"]').click();
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').click();
  await page.locator('input[name="user_password"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#city').selectOption('6');
});


test('test1 by RU', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator('input[name="user_name"]').click();
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').click();
  await page.locator('input[name="user_password"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#city').selectOption('6');
});


test('test2 by RU', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator('input[name="user_name"]').click();
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').click();
  await page.locator('input[name="user_password"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#city').selectOption('6');
});


test('test3 by RU', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator('input[name="user_name"]').click();
  await page.locator('input[name="user_name"]').fill('admin');
  await page.locator('input[name="user_password"]').click();
  await page.locator('input[name="user_password"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#city').selectOption('6');
});