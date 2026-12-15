
import { Locator, Page, expect } from '@playwright/test';

export class CommonUtils {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async fillInput(element: Locator, value: string) {

        await expect(element).toBeVisible();

        await element.fill(value);
    }

    async clickElement(element: Locator) {

        await expect(element).toBeVisible();

        await element.click();
    }

    async getText(element: Locator): Promise<string> {

        await expect(element).toBeVisible();

        return await element.innerText();
    }

    async isElementVisible(element: Locator): Promise<boolean> {

        return await element.isVisible();
    }

}
