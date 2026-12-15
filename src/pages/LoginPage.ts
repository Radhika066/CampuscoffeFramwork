
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    readonly EmailID: Locator;
    readonly Password: Locator;
    readonly LoginButton: Locator;
    readonly ErrorMessage: Locator;

    constructor(page: Page) {

        super(page);

        this.EmailID = page.locator(
            'input[data-id="inputUsername"]'
        );

        this.Password = page.locator(
            'input[data-id="inputPassword"]'
        );

        this.LoginButton = page.getByText(
            'Login',
            { exact: true }
        );

        this.ErrorMessage = page.locator(
            '.error-message'
        );

    }

    async login(email: string, password: string) {

        await this.EmailID.fill(email);

        await this.Password.fill(password);

        await this.LoginButton.click();

    }

}
