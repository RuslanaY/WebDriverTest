class JobsPage {
    get firstVacancyLink() {
        return $(".vacancy a, .l-vacancy a");
    }

    get body() {
        return $("body");
    }

    async open() {
        await browser.url("https://jobs.dou.ua/vacancies/");
    }

    async clickFirstVacancy() {
        await this.firstVacancyLink.waitForExist({ timeout: 10000 });
        await this.firstVacancyLink.scrollIntoView();
        await this.firstVacancyLink.waitForClickable({ timeout: 10000 });
        await this.firstVacancyLink.click();
    }

    async getPageText() {
        await this.body.waitForDisplayed({ timeout: 10000 });
        return await this.body.getText();
    }
}

export default new JobsPage();