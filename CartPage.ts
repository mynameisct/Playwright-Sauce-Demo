import { Page, expect } from '@playwright/test';
import { CartPageLocators } from '../locators/CartPageLocators';

export class CartPage {
    constructor(private page: Page) { }

    // Get total number of items in cart
    async getCartItems() {
        return await this.page.locator(CartPageLocators.cartItems).count();
    }

    // Get all product names from cart
    async getItemNames() {
        return await this.page.locator(CartPageLocators.cartItemName).allTextContents();
    }

    // Get all product prices from cart
    async getItemPrices() {
        return await this.page.locator(CartPageLocators.cartItemPrice).allTextContents();
    }

    // Get all product descriptions from cart
    async getItemDescriptions() {
        return await this.page.locator(CartPageLocators.cartItemDesc).allTextContents();
    }

    // Get all product quantities from cart
    async getItemQuantities() {
        return await this.page.locator(CartPageLocators.cartQuantity).allTextContents();
    }

    // Remove the first item from cart
    async removeFirstItem() {
        await this.page.locator(CartPageLocators.removeButton).first().click();
    }

    // Click checkout button
    async clickCheckout() {
        await this.page.click(CartPageLocators.checkoutButton);
    }

    // Click continue shopping button
    async clickContinueShopping() {
        await this.page.click(CartPageLocators.continueShoppingButton);
    }

    // Verify cart badge count matches expected
    async verifyCartBadge(expectedCount: string) {
        await expect(this.page.locator(CartPageLocators.cartBadge)).toHaveText(expectedCount);
    }
}
