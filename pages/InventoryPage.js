
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    return await this.productPrices.allTextContents();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName) {
    const product = this.productItems.filter({
      hasText: productName,
    });

    await product.locator('button').click();
  }
}

module.exports = { InventoryPage };
