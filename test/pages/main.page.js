class MainPage {
    get subscribeButton() {
        return $('a=Subscribe');
    }

    get pricingLink() {
        return $('a[href="/pricing"]');
    }

    async open() {
        await browser.url("https://github.com/");
    }

    async openSignUpPage() {
        await browser.url("https://github.com/signup");
    }

    async clickSubscribe() {
        await this.subscribeButton.waitForExist({ timeout: 10000 });
        await this.subscribeButton.scrollIntoView();
        await this.subscribeButton.waitForDisplayed({ timeout: 10000 });
        await this.subscribeButton.click();
    }

    async clickPricing() {
        await this.pricingLink.waitForExist({ timeout: 10000 });
        await this.pricingLink.waitForDisplayed({ timeout: 10000 });
        await this.pricingLink.click();
    }

    async openSearchPage(text) {
        await browser.url(`https://github.com/search?q=${text}&type=repositories`);
    }
}

export default new MainPage();