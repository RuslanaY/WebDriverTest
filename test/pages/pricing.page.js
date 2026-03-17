class PricingPage {
    get showFeaturesLink() {
        return $('*=Show features');
    }

    get body() {
        return $("body");
    }

    async clickShowFeatures() {
        await this.showFeaturesLink.waitForExist({ timeout: 10000 });
        await this.showFeaturesLink.scrollIntoView();
        await this.showFeaturesLink.waitForDisplayed({ timeout: 10000 });
        await this.showFeaturesLink.click();
    }

    async getPageText() {
        await this.body.waitForDisplayed({ timeout: 10000 });
        return await this.body.getText();
    }
}

export default new PricingPage();