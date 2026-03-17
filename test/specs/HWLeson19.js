describe("TestCase homework", () => {

  xit("TC-GH-001 should open GitHub Pricing page successfully", async () => {
    await browser.setWindowSize(1600, 1000);
    await browser.url("https://github.com/pricing");

    const currentUrl = await browser.getUrl();
    console.log("Current URL: " + currentUrl);

    const pageText = await $("body");
    await pageText.waitForDisplayed({
      timeout: 10000
    });
  });

  xit("TC-GH-002 should display clickable Start free for 30 days CTA", async () => {
    await browser.setWindowSize(1600, 1000);
    await browser.url("https://github.com/pricing");

    const startFreeButton = await $('a[href*="enterprise.github.com/trial"], a=Start free for 30 days');
    await startFreeButton.waitForDisplayed({
      timeout: 10000
    });

    const isDisplayed = await startFreeButton.isDisplayed();
    const isClickable = await startFreeButton.isClickable();

    console.log(isDisplayed);
    console.log(isClickable);
  });

  xit("TC-GH-003 should navigate to trial page after clicking Start a free trial", async () => {
    await browser.url("https://github.com/pricing");

    const startTrialLink = await $('a=Start a free trial');

    await startTrialLink.waitForExist({ timeout: 10000 });
    await startTrialLink.scrollIntoView();
    await startTrialLink.waitForDisplayed({ timeout: 10000 });
    await startTrialLink.waitForClickable({ timeout: 10000 });

    await startTrialLink.click();

    await browser.pause(3000);

    const currentUrl = await browser.getUrl();
    console.log("Current URL after click:", currentUrl);
});

  xit("TC-GH-004 should display main trial form field labels", async () => {
    await browser.setWindowSize(1600, 1000);
    await browser.url("https://enterprise.github.com/trial");

    const body = await $("body");
    await body.waitForDisplayed({
      timeout: 10000
    });

    const pageSource = await body.getText();

    console.log("Page contains Name: " + pageSource.includes("Name"));
    console.log("Page contains Company: " + pageSource.includes("Company"));
    console.log("Page contains Work email: " + pageSource.includes("Work email"));
    console.log("Page contains Phone number: " + pageSource.includes("Phone number"));
  });

  xit("TC-GH-005 should display company email hint on trial page", async () => {
    await browser.setWindowSize(1600, 1000);
    await browser.url("https://enterprise.github.com/trial");

    const body = await $("body");
    await body.waitForDisplayed({
      timeout: 10000
    });

    const pageText = await body.getText();

    console.log("Contains company email hint: " + pageText.includes("Please use your company email address"));
    console.log("Contains example email hint: " + pageText.includes("jen@github.com"));
  });

});