// test is for Writing the Tests and expect is for the Assertions to be used in the same.

import {test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { BASE_URL, USERNAME, PASSWORD } from '../config/envConfig';


// give test description and allow the page fixture to be directly used from the Test Body given by test function

test('Login to SauceDemo Application with Valid Credentials', async({page}) =>
{

    const loginPage = new LoginPage(page);

    // Navigate to the Application under the Test (AUT)

    await page.goto(BASE_URL);

    // Use loginPage as Object Reference call the Methods from LoginPage Page Object Directly

    await loginPage.login(USERNAME, PASSWORD);

    // Verify the New Resulted Website URL using Assertion

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

}
);