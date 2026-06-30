import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { BASE_URL, USERNAME, PASSWORD } from '../config/envConfig';

test.describe('Cart Page Validations', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        // Initialize page objects
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);

        // Step 1: Login
        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);

        // Step 2: Add two products to cart
        await productPage.addAllProductsToCart();
        await productPage.addProductToCart(1);

        // Step 3: Navigate to cart page
        await page.goto('https://www.saucedemo.com/cart.html');
    });

    test('Verify items are displayed in cart', async () => {
        // Check item count
        const itemCount = await cartPage.getCartItems();
        expect(itemCount).toBeGreaterThan(0);

        // Validate names, prices, descriptions, quantities
        const names = await cartPage.getItemNames();
        const prices = await cartPage.getItemPrices();
        const descs = await cartPage.getItemDescriptions();
        const quantities = await cartPage.getItemQuantities();

        expect(names.length).toBe(itemCount);
        expect(prices.length).toBe(itemCount);
        expect(descs.length).toBe(itemCount);
        expect(quantities.length).toBe(itemCount);
    });

    test('Verify cart badge count matches items', async () => {
        const itemCount = await cartPage.getCartItems();
        await cartPage.verifyCartBadge(itemCount.toString());
    });

    test('Remove item from cart', async () => {
        const initialCount = await cartPage.getCartItems();
        await cartPage.removeFirstItem();
        const newCount = await cartPage.getCartItems();
        expect(newCount).toBe(initialCount - 1);
    });

    test('Checkout button navigates to checkout page', async ({ page }) => {
        await cartPage.clickCheckout();
        await expect(page).toHaveURL(/.*checkout-step-one.html/);
    });

    test('Continue shopping navigates back to inventory', async ({ page }) => {
        await cartPage.clickContinueShopping();
        await expect(page).toHaveURL(/.*inventory.html/);
    });
});
