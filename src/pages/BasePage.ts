
import { Page } from '@playwright/test';

import { CommonUtils } from '../utils/CommonUtils';
import { WaitUtils } from '../utils/WaitUtils';
import { RandomUtils } from '../utils/RandomUtils';

export abstract class BasePage {

    readonly page: Page;

    readonly commonUtils: CommonUtils;

    readonly waitUtils: WaitUtils;

    readonly randomUtils: RandomUtils;

    constructor(page: Page) {

        this.page = page;

        this.commonUtils = new CommonUtils(page);

        this.waitUtils = new WaitUtils(page);

        this.randomUtils = new RandomUtils();

    }

}
