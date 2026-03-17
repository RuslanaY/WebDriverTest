class SalariesPage {
    get body() {
        return $("body");
    }

    async open() {
        await browser.url("https://jobs.dou.ua/salaries/");
    }

    async getPageText() {
        await this.body.waitForDisplayed({ timeout: 10000 });
        return await this.body.getText();
    }
}

export default new SalariesPage();