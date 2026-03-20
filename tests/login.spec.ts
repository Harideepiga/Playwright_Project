import { test, expect } from '../fixtures/basefixtures';
import { BASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD } from '../config/env';
import { existsSync, mkdirSync } from 'fs';

const today = new Date();
const dateFolder = `${today.getFullYear()}-${(today.getMonth()+1).toString().padStart(2,'0')}-${today.getDate().toString().padStart(2,'0')}`;
const folder = `screenshots/${dateFolder}`;
if (!existsSync(folder)) mkdirSync(folder, { recursive: true });

test.describe('Login Tests - Screenshot', () => {

  test('Valid Login', async ({ loginPage, page }) => {
    await loginPage.gotoLoginPage();
    // Debug prints to verify env variables
    console.log('ADMIN_EMAIL:', ADMIN_EMAIL);
    console.log('ADMIN_PASSWORD:', ADMIN_PASSWORD);

    await loginPage.login(ADMIN_EMAIL, ADMIN_PASSWORD);
    
    await loginPage.assertLoginSuccess();
  });

  test('Invalid Login', async ({ loginPage, page }) => {
     await loginPage.gotoLoginPage();

  // alert dialog and verify message
  page.once('dialog', async dialog => {
    expect(dialog.message()).toContain('There is no user record corresponding to this identifier');
    await dialog.dismiss();  // or dialog.accept();
  });

  await loginPage.login('admin12@gmail.com', 'wrongpassword');
});

});

test.afterEach(async ({ page }, testInfo) => {
  const safeTestName = testInfo.title.replace(/\s+/g,'_');
  const status = testInfo.status;
  const timestamp = new Date().toISOString().replace(/[:.]/g,'-');
  const screenshotPath = `${folder}/${safeTestName}_${status}_${timestamp}.png`;

  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`Screenshot saved at: ${screenshotPath}`);
});