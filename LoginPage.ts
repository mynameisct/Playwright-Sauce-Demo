import { LoginLocators } from "../locators/LoginLocators";
import { Page, expect } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) { }

    async login(username: string, password: string) {
        // Wait for username field, then fill
        await this.page.waitForSelector(LoginLocators.userNameInput);
        await this.page.fill(LoginLocators.userNameInput, username);

        // Wait for password field, then fill
        await this.page.waitForSelector(LoginLocators.passwordInput);
        await this.page.fill(LoginLocators.passwordInput, password);

        // Wait for login button, then click
        await this.page.waitForSelector(LoginLocators.loginButton);
        await this.page.click(LoginLocators.loginButton);

        // Wait for redirect to inventory page
        await this.page.waitForURL(/.*inventory\.html/);

        // Verify URL with assertion
        await expect(this.page).toHaveURL(/.*inventory\.html/);
    }
}
