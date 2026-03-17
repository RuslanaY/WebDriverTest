class NewsletterPage {
    get emailInput() {
        return $('input[type="email"]');
    }

    get countrySelect() {
        return $("select");
    }

    get checkbox() {
        return $('input[type="checkbox"]');
    }

    get subscribeButton() {
        return $('button[type="submit"]');
    }

    get body() {
        return $("body");
    }

    async open() {
        await browser.url("https://github.com/newsletter");
    }

    async getPageText() {
        await this.body.waitForDisplayed({ timeout: 10000 });
        return await this.body.getText();
    }

    async fillEmail(email) {
        await this.emailInput.waitForDisplayed({ timeout: 10000 });
        await this.emailInput.setValue(email);
    }

    async selectCountry(country) {
        await this.countrySelect.waitForDisplayed({ timeout: 10000 });
        await this.countrySelect.selectByVisibleText(country);
    }

    async clickCheckbox() {
        await this.checkbox.waitForExist({ timeout: 10000 });
        await this.checkbox.scrollIntoView();
        await browser.execute((el) => el.click(), await this.checkbox);
    }

    async clickSubscribe() {
        await this.subscribeButton.waitForExist({ timeout: 10000 });
        await this.subscribeButton.scrollIntoView();
        await browser.execute((el) => el.click(), await this.subscribeButton);
    }
}

export default new NewsletterPage();