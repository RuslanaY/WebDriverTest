class BasePage {
    async open(path) {
        await browser.url(path);
    }

    async getBodyText() {
        const body = await $("body");
        await body.waitForDisplayed({ timeout: 10000 });
        return await body.getText();
    }
}

export default new BasePage();