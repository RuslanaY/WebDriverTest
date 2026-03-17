import MainPage from "../pages/main.page.js";
import SignupPage from "../pages/signup.page.js";
import NewsletterPage from "../pages/newsletter.page.js";
import PricingPage from "../pages/pricing.page.js";

describe("Finaly homework", () => {

    xit("should open sign up page and check heading and fields text", async () => {
    await MainPage.openSignUpPage();

    await browser.pause(2000);

    const body = await $("body");
    const pageText = await body.getText();

    console.log("Contains Email:", pageText.includes("Email"));
    console.log("Contains Password:", pageText.includes("Password"));
    console.log("Contains Username:", pageText.includes("Username"));
});

    xit("should open newsletter page from subscribe button", async () => {
        await MainPage.open();
        await MainPage.clickSubscribe();

        const pageText = await NewsletterPage.getPageText();
        console.log("Contains Subscribe:", pageText.includes("Subscribe"));
    });

    xit("should fill newsletter form and click subscribe", async () => {
    await NewsletterPage.open();

    await NewsletterPage.fillEmail("ruslana.test@example.com");
    await NewsletterPage.selectCountry("Ukraine");
    await NewsletterPage.clickCheckbox();
    await NewsletterPage.clickSubscribe();

    await browser.pause(3000);

    const pageText = await NewsletterPage.getPageText();
    console.log("Contains Thanks:", pageText.includes("Thanks"));
});

    xit("should search for react and check result", async () => {
    await MainPage.openSearchPage("react");

    await browser.pause(3000);

    const body = await $("body");
    const pageText = await body.getText();

    console.log("Contains react:", pageText.toLowerCase().includes("react"));
});
    xit("should open pricing and click show features", async () => {
    await MainPage.open();
    await MainPage.clickPricing();

    await PricingPage.clickShowFeatures();

    await browser.pause(2000);

    const pageText = await PricingPage.getPageText();
    console.log("Contains Show features:", pageText.includes("Show features"));
});

});