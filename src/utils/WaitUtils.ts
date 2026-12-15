
import { Locator, Page } from '@playwright/test';

export class WaitUtils {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async waitForElement(element: Locator) {

        await element.waitFor({
            state: 'visible',
            timeout: 10000
        });

    }

    async waitForPageLoad() {

        await this.page.waitForLoadState('domcontentloaded');

    }

}
