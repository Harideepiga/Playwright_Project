import { test, Page, } from '@playwright/test';
test('Take screenshot', async ({page})=>{
await page.goto("https://selenium-prd.firebaseapp.com/");
//await page.screenshot({path: 'screenshots/'+Date.now()+'specificpage.png' });
 await page.screenshot({ path: 'screenshots/'+Date.now()+'fullpage.png', fullPage: true });

})