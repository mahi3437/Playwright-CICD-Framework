import { test, expect } from '../fixtures/baseFixture.js';

test.describe('Dashboard Functionality', () => {

    test('Verify successful logout', async ({ page, loginPage, dashboardPage }) => {

        await loginPage.navigate();

        await loginPage.login('admin', 'Admin@123');

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();

        await dashboardPage.logout();

        await expect(loginPage.loginButton)
            .toBeVisible();

        await expect(dashboardPage.dashboardHeading)
            .not.toBeVisible();

    });

});