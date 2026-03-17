class HomePage {
    get salariesLink() {
        return $('a[href*="salaries"]');
    }

    get jobsLink() {
        return $('a[href*="vacancies"], a[href*="jobs"]');
    }

    get relocateLink() {
        return $('a[href*="relocate"]');
    }

    async open() {
        await browser.url("https://jobs.dou.ua/");
    }

    async clickSalaries() {
        await this.salariesLink.waitForClickable({ timeout: 10000 });
        await this.salariesLink.click();
    }

    async clickJobs() {
        await this.jobsLink.waitForClickable({ timeout: 10000 });
        await this.jobsLink.click();
    }

    async clickRelocate() {
        await this.relocateLink.waitForClickable({ timeout: 10000 });
        await this.relocateLink.click();
    }
}

export default new HomePage();