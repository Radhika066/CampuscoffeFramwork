
import { test as base, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';

type TestFixture = {

    homepage: HomePage;

    loginpage: LoginPage;

    myaccountpage: MyAccountPage;

};

export const test = base.extend<TestFixture>({

    homepage: async ({ page }, use) => {

        await use(new HomePage(page));

    },

    loginpage: async ({ page }, use) => {

        await use(new LoginPage(page));

    },

    myaccountpage: async ({ page }, use) => {

        await use(new MyAccountPage(page));

    }

});

export { expect };
