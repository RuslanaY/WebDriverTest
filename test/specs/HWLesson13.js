describe("Home task - separate tests", () => {

    xit("should open WebdriverIO site", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");
        await browser.pause(2000);
    });

    xit("should click API link using nav selector", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const apiLink = await $('nav a[href="/docs/api"]');

        await apiLink.waitForExist({ timeout: 10000 });
        await apiLink.scrollIntoView();
        await apiLink.waitForClickable({ timeout: 10000 });
        await apiLink.click();

        await browser.pause(2000);
    });

    xit("should scroll to Blog link", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const blogLink = await $('a[href="/blog"]');

        await blogLink.waitForExist({ timeout: 10000 });
        await blogLink.scrollIntoView();

        await browser.pause(2000);
    });

    xit("should check that Blog link is displayed", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const blogLink = await $('a[href="/blog"]');

        await blogLink.waitForExist({ timeout: 10000 });
        await blogLink.scrollIntoView();

        const isDisplayed = await blogLink.isDisplayed();
        console.log("Blog link displayed: " + isDisplayed);

        await browser.pause(2000);
    });

    xit("should check that Get Started link is enabled", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const getStartedLink = await $('a=Get Started');

        await getStartedLink.waitForExist({ timeout: 10000 });
        await getStartedLink.scrollIntoView();

        const isEnabled = await getStartedLink.isEnabled();
        console.log("Get Started enabled: " + isEnabled);

        await browser.pause(2000);
    });

    xit("should check that Get Started link is clickable", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const getStartedLink = await $('a=Get Started');

        await getStartedLink.waitForExist({ timeout: 10000 });
        await getStartedLink.scrollIntoView();

        const isClickable = await getStartedLink.isClickable();
        console.log("Get Started clickable: " + isClickable);

        await browser.pause(2000);
    });

    xit("should get HTML of Get Started link", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const getStartedLink = await $('a=Get Started');

        await getStartedLink.waitForExist({ timeout: 10000 });
        await getStartedLink.scrollIntoView();

        const html = await getStartedLink.getHTML();
        console.log("Get Started HTML: " + html);

        await browser.pause(2000);
    });

    xit("should click Get Started link", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io");

        const getStartedLink = await $('a=Get Started');

        await getStartedLink.waitForExist({ timeout: 10000 });
        await getStartedLink.scrollIntoView();
        await getStartedLink.waitForClickable({ timeout: 10000 });
        await getStartedLink.click();

        await browser.pause(2000);
    });

    xit("should wait until h2 header is displayed after opening docs page", async () => {
        await browser.setWindowSize(1600, 1000);
        await browser.url("https://webdriver.io/docs/gettingstarted");

        await browser.waitUntil(
            async () => {
                const header = await $("h2");
                return await header.isDisplayed();
            },
            {
                timeout: 10000,
                timeoutMsg: "H2 header was not displayed"
            }
        );

        const header = await $("h2");
        console.log("H2 text: " + await header.getText());

        await browser.pause(2000);
    });

});