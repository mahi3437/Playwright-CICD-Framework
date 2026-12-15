export class DashboardPage {

    constructor(page) {
        this.page = page;

        this.dashboardHeading = page.locator('#dashboard h2');
        this.welcomeMessage = page.locator('#welcomeMessage');
        this.logoutButton = page.locator('#logoutButton');
    }

    async getDashboardHeading() {
        return await this.dashboardHeading.textContent();
    }

    async getWelcomeMessage() {
        return await this.welcomeMessage.textContent();
    }

    async logout() {
        await this.logoutButton.click();
    }

    async isDashboardVisible() {
        return await this.dashboardHeading.isVisible();
    }
}