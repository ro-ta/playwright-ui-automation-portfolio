
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../../test-data/users');

test.describe('Inventory functionality', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    inventoryPage = new InventoryPage(page);
  });

  test('TC_INV_001 - Verify inventory page title', async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('TC_INV_002 - Verify product count', async () => {
    const productCount = await inventoryPage.getProductCount();

    expect(productCount).toBe(6);
  });

  test('TC_INV_003 - Sort products by name A to Z', async () => {
    await inventoryPage.sortBy('az');

    const productNames = await inventoryPage.getProductNames();
    const sortedNames = [...productNames].sort((a, b) =>
      a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedNames);
  });

  test('TC_INV_004 - Sort products by price low to high', async () => {
    await inventoryPage.sortBy('lohi');

    const productPrices = await inventoryPage.getProductPrices();

    const numericPrices = productPrices.map(price =>
      Number(price.replace('$', ''))
    );

    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
  });
});
