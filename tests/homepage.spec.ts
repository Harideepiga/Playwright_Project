import { test, expect } from '../fixtures/basefixtures';
import { HomePage } from '../pages/HomePage';
import config from '../testdata/config.json';
import { existsSync, mkdirSync } from 'fs';

// Create screenshot folder by date
const today = new Date();
const dateFolder = `${today.getFullYear()}-${(today.getMonth() + 1)
  .toString()
  .padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`;
const folder = `screenshots/${dateFolder}`;
if (!existsSync(folder)) mkdirSync(folder, { recursive: true });

test.describe('Student Registration Form', () => {

  for (const student of config.students) {
    test(`Fill Student Form for ${student.name}`, async ({ page }) => {
      const homePage = new HomePage(page);

      // Go to app URL from config
      await page.goto(config.app.url);

      // Fill student form
      await homePage.fillForm(student);
      await homePage.submitForm();

      // Verify submission message
      await expect(page.locator('text=Form Submitted Successfully')).toBeVisible();
    });
  }

});

test.afterEach(async ({ page }, testInfo) => {
  const safeTestName = testInfo.title.replace(/\s+/g, '_');
  const status = testInfo.status;
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const screenshotPath = `${folder}/${safeTestName}_${status}_${timestamp}.png`;

  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`Screenshot saved at: ${screenshotPath}`);
});