import { test, expect } from '../fixtures/baseFixture.js';
import testData from '../utils/testData.js';
test.describe('Login Functionality', () => {

    test.beforeAll(async () => {
    console.log('BEFORE ALL: Login test suite started');
});

test.afterAll(async () => {
    console.log('AFTER ALL: Login test suite completed');
});


     test.beforeEach(async () => {
        console.log('BEFORE EACH: Starting test');
    });

    test.afterEach(async () => {
        console.log('AFTER EACH: Test completed');
    });

    test('@smoke Verify successful login', async ({ loginPage, dashboardPage }) => {


        await loginPage.navigate();

        await loginPage.login(testData.validUser.username,testData.validUser.password);

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();

        await expect(dashboardPage.welcomeMessage)
            // .toHaveText('Hello, Mahalakshmi');
                .toHaveText(testData.expectedMessages.welcomeMessage);

    });

    test('@regression Verify login with invalid credentials', async ({ loginPage }) => {

        await loginPage.navigate();
await loginPage.login(
    testData.invalidUser.username,
    testData.invalidUser.password
);

await expect(loginPage.errorMessage)
    .toHaveText(testData.expectedMessages.loginError);
    });

});