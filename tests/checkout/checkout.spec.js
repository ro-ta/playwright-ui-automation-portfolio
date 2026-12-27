
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { users } = require('../../test-data/users');

test.describe('Checkout functionality', () => {
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await cartPage.openCart();

    await page.locator('[data-test="checkout"]').click();

    checkoutPage = new CheckoutPage(page);
  });

  test('TC_CHECKOUT_001 - Complete checkout successfully', async ({ page }) => {
    await checkoutPage.fillInformation(
      'Ross',
      'Tester',
      '6000'
    );

    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText(
      'Thank you for your order!'
    );
  });

  test('TC_CHECKOUT_002 - Verify first name is required', async () => {
    await checkoutPage.fillInformation('', 'Tester', '6000');

    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      'First Name is required'
    );
  });

  test('TC_CHECKOUT_003 - Verify last name is required', async () => {
    await checkoutPage.fillInformation('Ross', '', '6000');

    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      'Last Name is required'
    );
  });

  test('TC_CHECKOUT_004 - Verify postal code is required', async () => {
    await checkoutPage.fillInformation('Ross', 'Tester', '');

    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      'Postal Code is required'
    );
  });
});
