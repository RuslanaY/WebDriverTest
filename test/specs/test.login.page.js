import loginPage from "./../pages/login.page.js"

describe("WebdriverIO page", () => {

xit("should show addValue command", async () => {
    await browser.url("https://the-internet.herokuapp.com/login");
    
    await loginPage.setUsernameInput("123");
    await browser.pause(2000)

    await loginPage.username.addValue("hello")
    await browser.pause(2000)

    await loginPage.setPasswordInput("superpassword!")
    await browser.pause(2000)

    await loginPage.clickLoginButton();

    await expect(loginPage.username).toHaveValue("123hello")
  })

});