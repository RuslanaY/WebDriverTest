import HomePage from "../pages/home.page.js";
import SalariesPage from "../pages/salaries.page.js";
import JobsPage from "../pages/jobs.page.js";
import RelocatePage from "../pages/relocate.page.js";

describe("Homework with Page Objects", () => {
    it("should verify salaries page contains word 'квартиль'", async () => {
        await HomePage.open();
        await HomePage.clickSalaries();

        const pageText = await SalariesPage.getPageText();

        console.log("Contains 'квартиль':", pageText.includes("квартиль"));
    });

    it("should open vacancy and verify quick transition text", async () => {
        await JobsPage.open();
        await JobsPage.clickFirstVacancy();

        const pageText = await JobsPage.getPageText();

        console.log("Contains 'Швидкий перехід':", pageText.includes("Швидкий перехід"));
    });

    it("should verify relocate page contains required sections", async () => {
        await RelocatePage.open();

        const pageText = await RelocatePage.getPageText();

        console.log("Contains 'Новини':", pageText.includes("Новини"));
        console.log("Contains 'Блоги':", pageText.includes("Блоги"));
        console.log("Contains 'Популярні на форумі':", pageText.includes("Популярні на форумі"));
    });
});