import { test, expect } from '@playwright/test';

import { BASE_URL, USERNAME, PASSWORD } from '../config/envConfig';

import { ProductPage } from '../pages/ProductsPage';

import { LoginPage } from '../pages/LoginPage';

import { LoginLocators } from '../locators/LoginLocators';

import { productPageLocators } from '../locators/ProdutPageLocators';

import { productsToCart } from '../test-data/products';

test.describe('product page validation', () => {

    let loginPage: LoginPage;

    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);

        productPage = new ProductPage(page);

        // Navigate to the Application Under the Test

        await page.goto(BASE_URL);

        // Use loginPage as Object Reference call the Methods from LoginPage Page Object Directly

        await loginPage.login(USERNAME, PASSWORD);

        // Verify the New Resulted Website URL using Assertion

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

    )

    test('Validate Logout Functionality', async ({ page }) => {
        await productPage.logout();

        // Step 2: Assertion - Verify Login Button is Visible 

        await expect(page.locator(LoginLocators.loginButton)).toBeVisible();
    }

    )

    test('Validate About Us Page and Navigate Back', async ({ page }) => {

        await productPage.openAboutPage();

        // Step 2: Assertion - Verify the About Us heading text

        const aboutHeading = page.locator('h1');

        await expect(aboutHeading).toHaveText("The World's Only Full-Lifecycle AI-Quality Platform");

    }
    )

    test('Verify all products are displayed correctly', async () => {

        const { names, description, price, AddtoCartBtnCount } = await productPage.verifyAllProductsDisplayed();

        expect(names.length).toBeGreaterThan(0);
        expect(names.length).toBe(description.length);
        expect(names.length).toBe(price.length);
        expect(names.length).toBe(AddtoCartBtnCount);
    })

    test('Verify Only First Product is Getting Added to the Cart', async ({ page }) => {
        productPage = new ProductPage(page);

        await productPage.addFirstProductToCart();

        const cartCount = await productPage.getCartCountText();

        expect(cartCount).toBe('1');
    }

    )

    test('Verify All Products are Getting Added to the Cart', async ({ page }) => {

        productPage = new ProductPage(page);

        await productPage.addAllProductsToCart();

        const cartCount = await productPage.getCartCountText();
        const totalProducts = await page.locator(productPageLocators.addToCartButton).count();
        expect(cartCount).toBe(totalProducts.toString());

    });


    test('Verify only selected products are added to the cart', async ({ page }) => {
        productPage = new ProductPage(page);

        // Step 1: Add only the products from test-data
        await productPage.addSpecificProductsToCart(productsToCart);

        // Step 2: Get cart items
        const cartItems = await productPage.getCartItems();

        // Step 3: Assertion - Verify cart contains exactly the selected products
        expect(cartItems).toEqual(productsToCart);
    });

    test('Validate Name A to Z sorting', async ({ page }) => {
        await productPage.sortByNameAtoZ();
        const names = await page.locator('.inventory_item_name').allTextContents();

        const expected = [...names].sort((a, b) => a.localeCompare(b));
        expect(names).toEqual(expected);
    });

    test('Validate Name Z to A sorting', async ({ page }) => {
        await productPage.sortByNameZtoA();
        const names = await page.locator('.inventory_item_name').allTextContents();

        const expected = [...names].sort((a, b) => b.localeCompare(a));
        expect(names).toEqual(expected);
    });

    test('Validate Price Low to High sorting', async ({ page }) => {
        await productPage.sortByPriceLowToHigh();
        const prices = await page.locator('.inventory_item_price').allTextContents();

        const actual = prices.map(p => parseFloat(p.replace('$', '')));
        const expected = [...actual].sort((a, b) => a - b);
        expect(actual).toEqual(expected);
    });

    test('Validate Price High to Low sorting', async ({ page }) => {
        await productPage.sortByPriceHighToLow();
        const prices = await page.locator('.inventory_item_price').allTextContents();

        const actual = prices.map(p => parseFloat(p.replace('$', '')));
        const expected = [...actual].sort((a, b) => b - a);
        expect(actual).toEqual(expected);
    });

}); 