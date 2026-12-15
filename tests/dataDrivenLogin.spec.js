import { test, expect } from '../fixtures/baseFixture.js';
import testData from '../utils/testData.js';

for (const scenario of testData.loginScenarios) {
test(`@regression ${scenario.name}`, async ({ loginPage, dashboardPage }) => {

        await loginPage.navigate();

        await loginPage.login(
            scenario.username,
            scenario.password
        );

        if (scenario.shouldLogin) {
            await expect(dashboardPage.welcomeMessage)
                .toHaveText(scenario.expectedMessage);
        } else {
            await expect(loginPage.errorMessage)
                .toHaveText(scenario.expectedMessage);
        }

    });

}