
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CartPage } = require('../../pages/CartPage');
const { users } = require('../../test-data/users');

test.describe('Shopping cart functionality', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
  });

  test('TC_CART_001 - Add product to cart', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await expect(cartPage.cartBadge).toHaveText('1');

    await cartPage.openCart();

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('TC_CART_002 - Remove product from cart', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await cartPage.openCart();

    await cartPage.removeProduct('Sauce Labs Backpack');

    expect(await cartPage.getCartItemCount()).toBe(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
  });

  test('TC_CART_003 - Add multiple products to cart', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');

    await expect(cartPage.cartBadge).toHaveText('2');

    await cartPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
  });
});
