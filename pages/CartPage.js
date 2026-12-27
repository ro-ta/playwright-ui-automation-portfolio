
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartItems = page.locator('.cart_item');
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async removeProduct(productName) {
    const product = this.cartItems.filter({
      hasText: productName,
    });

    await product.locator('button').click();
  }
}

module.exports = { CartPage };
