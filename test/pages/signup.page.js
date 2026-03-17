class SignupPage {
    get heading() {
        return $("h1");
    }

    get body() {
        return $("body");
    }

    async getHeadingText() {
        await this.heading.waitForDisplayed({ timeout: 10000 });
        return await this.heading.getText();
    }

    async getPageText() {
        await this.body.waitForDisplayed({ timeout: 10000 });
        return await this.body.getText();
    }
}

export default new SignupPage();