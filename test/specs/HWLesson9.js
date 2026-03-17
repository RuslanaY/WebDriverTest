describe("WebdriverIO home task", () => {

  xit("should open WebdriverIO website", async () => {
    await browser.url("https://webdriver.io/");
    await browser.pause(2000);
  });

  xit("should click API link", async () => {
    await browser.setWindowSize(1400, 900);
    await browser.url("https://webdriver.io/");
    await browser.pause(2000);

    const apiLink = await $('a=API');

    await apiLink.waitForExist({
      timeout: 15000
    });
    await apiLink.scrollIntoView();
    await apiLink.waitForClickable({
      timeout: 15000
    });
    await apiLink.click();

    await browser.pause(2000);
  });

  xit("should check that URL is /docs/api", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const currentUrl = await browser.getUrl();
    console.log("Current URL is: " + currentUrl);
  });

  xit("should check that h1 title is Introduction", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const header = await $("h1");
    await header.waitForDisplayed({
      timeout: 10000
    });

    const headerText = await header.getText();

    console.log("H1 text is: " + headerText);
  });

  xit("should check that breadcrumbs are displayed", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const breadcrumbs = await $(".breadcrumbs");
    await breadcrumbs.waitForDisplayed({
      timeout: 10000
    });

    const isVisible = await breadcrumbs.isDisplayed();
    console.log("Breadcrumbs are displayed: " + isVisible);
  });

  xit("should check href attribute of WebdriverIO link in h1", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const webdriverLink = await $('a=WebDriver');
await webdriverLink.waitForExist({ timeout: 10000 });

const hrefValue = await webdriverLink.getAttribute("href");
console.log("Href value is: " + hrefValue);
  });

  xit("should open search", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const searchButton = await $('[class*="DocSearch-Button"]');
    await searchButton.waitForClickable({
      timeout: 10000
    });
    await searchButton.click();

    await browser.pause(2000);
  });

  xit("should type text into search input", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const searchButton = await $('[class*="DocSearch-Button"]');
    await searchButton.waitForClickable({
      timeout: 10000
    });
    await searchButton.click();

    const searchInput = await $("#docsearch-input");
    await searchInput.waitForDisplayed({
      timeout: 10000
    });
    await searchInput.setValue("All is done");

    await browser.pause(2000);

    const inputValue = await searchInput.getValue();
    console.log("Search input value is: " + inputValue);
  });

  xit("should clear search input by clicking X", async () => {
    await browser.url("https://webdriver.io/docs/api");
    await browser.pause(2000);

    const searchButton = await $('[class*="DocSearch-Button"]');
    await searchButton.waitForClickable({
      timeout: 10000
    });
    await searchButton.click();

    const searchInput = await $("#docsearch-input");
    await searchInput.waitForDisplayed({
      timeout: 10000
    });
    await searchInput.setValue("All is done");

    await browser.pause(2000);

    const clearButton = await $('[class*="DocSearch-Reset"]');
    await clearButton.waitForClickable({
      timeout: 10000
    });
    await clearButton.click();

    await browser.pause(2000);

    const inputValueAfterClear = await searchInput.getValue();
    console.log("Search input after clear is: " + inputValueAfterClear);
  });

});