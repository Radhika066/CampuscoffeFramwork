import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    readonly acceptCookie: Locator;
    readonly Userlogo: Locator;
    readonly closePopup: Locator;

    constructor(page: Page) {
        super(page);

        this.acceptCookie = page.locator('#onetrust-accept-btn-handler');

        this.Userlogo = page.locator('YOUR_CORRECT_SELECTOR');

        this.closePopup = page.getByRole('button', {
            name: 'No, thanks'
        });
    }

    async acceptCookies() {
        if (await this.acceptCookie.isVisible()) {
            await this.acceptCookie.click();
            console.log('Cookies accepted');
        } else {
            console.log('Cookie popup not available');
        }
    }

    async ClickOnUserLogo() {
        await this.Userlogo.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.Userlogo.click();
    }

    async closeNewsletterPopup() {
        if (await this.closePopup.isVisible()) {
            await this.closePopup.click();
        }
    }
}