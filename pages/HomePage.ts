import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly fatherNameInput: Locator;
  readonly postalAddressInput: Locator;
  readonly personalAddressInput: Locator;
  readonly maleRadio: Locator;
  readonly femaleRadio: Locator;
  readonly citySelect: Locator;
  readonly courseSelect: Locator;
  readonly districtSelect: Locator;
  readonly stateSelect: Locator;
  readonly pinCodeInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('input[placeholder="Your name.."]');
    this.fatherNameInput = page.locator('input[placeholder="father name.."]');
    this.postalAddressInput = page.locator('input[placeholder="postal address.."]');
    this.personalAddressInput = page.locator('input[placeholder="personal address.."]');
    this.maleRadio = page.locator('input[value="Male"]');
    this.femaleRadio = page.locator('input[value="Female"]');
    this.citySelect = page.locator('select:nth-of-type(1)');
    this.courseSelect = page.locator('select:nth-of-type(2)');
    this.districtSelect = page.locator('select:nth-of-type(3)');
    this.stateSelect = page.locator('select:nth-of-type(4)');
    this.pinCodeInput = page.locator('input[placeholder="pincode .."]');
    this.emailInput = page.locator('input[placeholder="Enter your Email-ID .."]');
    this.submitButton = page.locator('text=Submit');
  }

  async fillForm(data: any) {
    await this.nameInput.fill(data.name);
    await this.fatherNameInput.fill(data.fatherName);
    await this.postalAddressInput.fill(data.postalAddress);
    await this.personalAddressInput.fill(data.personalAddress);
    if (data.sex === 'Male') {
      await this.maleRadio.check();
    } else {
      await this.femaleRadio.check();
    }
    await this.citySelect.selectOption(data.city);
    await this.courseSelect.selectOption(data.course);
    await this.districtSelect.selectOption(data.district);
    await this.stateSelect.selectOption(data.state);
    await this.pinCodeInput.fill(data.pinCode);
    await this.emailInput.fill(data.email);
  }

  async submitForm() {
    await this.submitButton.click();
  }
}