import { Page } from "playwright";

import { productPageLocators } from "../locators/ProdutPageLocators";

export class ProductPage {
    constructor(private page: Page) {

    }

    async logout() {
        await this.page.click(productPageLocators.settingIcon);
        await this.page.click(productPageLocators.logoutLink);
    }

    async openAboutPage() {
        await this.page.click(productPageLocators.settingIcon);
        await this.page.click(productPageLocators.aboutLink);
    }

    async verifyAllProductsDisplayed() {
        const names = await this.page.locator(productPageLocators.productNames).allTextContents();

        const description = await this.page.locator(productPageLocators.productDescription).allTextContents();

        const price = await this.page.locator(productPageLocators.productPrice).allTextContents();

        const AddtoCartBtnCount = await this.page.locator(productPageLocators.addToCartButton).count();

        return { names, description, price, AddtoCartBtnCount };

    }

    async addFirstProductToCart() {
        await this.page.locator(productPageLocators.addToCartButton).first().click();
    }

    async addAllProductsToCart() {

        const buttons = this.page.locator(productPageLocators.addToCartButton);

        const count = await buttons.count();

        for (let i = 0; i < count; i++) {
            await buttons.nth(i).click();
        }
    }


    async getCartCountText() {
        return await this.page.locator(productPageLocators.shoppingCartCount).innerText();
    }

    async addSpecificProductsToCart(products: string[]) {
        for (const productName of products) {
            // Locate the product card by its name text
            const productCard = this.page.locator('.inventory_item').filter({ hasText: productName });

            // Click the Add to Cart button inside that product card
            await productCard.locator(productPageLocators.addToCartButton).click();
        }
    }

    async addProductToCart(index: number) {
        await this.page.locator('.inventory_item').nth(index).locator('button').click();
    }



    async getCartItems() {
        // Step 1: Navigate to the cart page by clicking the cart icon
        await this.page.locator(productPageLocators.shoppingCartCount).click();

        // Step 2: Collect all product names displayed in the cart
        const cartItems = await this.page.locator(productPageLocators.productNames).allTextContents();

        // Step 3: Return the array of product names
        return cartItems;
    }

    async sortByNameAtoZ() {
        await this.page.locator(productPageLocators.filterDropdown)
            .selectOption({ value: 'az' });
    }

    async sortByNameZtoA() {
        await this.page.locator(productPageLocators.filterDropdown)
            .selectOption({ value: 'za' });
    }

    async sortByPriceLowToHigh() {
        await this.page.locator(productPageLocators.filterDropdown)
            .selectOption({ value: 'lohi' });
    }

    async sortByPriceHighToLow() {
        await this.page.locator(productPageLocators.filterDropdown)
            .selectOption({ value: 'hilo' });
    }

}