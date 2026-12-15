
import { test, expect } from '../src/fixture/TestFixture';

import loginData from '../testData/loginCredentials.json';

test.describe('Campos Coffee Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Verify login with valid credentials',
        async ({ homepage, loginpage }) => {

            await homepage.acceptCookies();

            // Open login page
            await homepage.ClickOnUserLogo();

            // Enter login credentials
            await loginpage.login(
                loginData.validUser.email,
                loginData.validUser.password
            );

        });

});
