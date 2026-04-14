import { LoginPage } from "./pages/login_page";

describe("All Login Tests", () => {
  it.only("Login Test 1", () => {
    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.fillUsername("Admin");
    loginPage.fillPassword("admin123");
    loginPage.submit();
    cy.get(".oxd-userdropdown-name").click();
  });

  it("Login with invalid credentials", () => {
    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.fillUsername("Admin123");
    loginPage.fillPassword("admin123");
    loginPage.submit();
    cy.get(".oxd-userdropdown-name").click();
  });
});
