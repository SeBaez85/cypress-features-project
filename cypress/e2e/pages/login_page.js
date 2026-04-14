export class LoginPage {
  myUrl = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
  usernameTextBox = '[name="username"]';
  passwordTextBox = '[name="password"]';
  submitButton = ".oxd-button";

  visit() {
    cy.visit(this.myUrl);
  }

  fillUsername(username) {
    cy.get(this.usernameTextBox).type(username);
  }

  fillPassword(password) {
    cy.get(this.passwordTextBox).type(password);
  }

  submit() {
    cy.get(this.submitButton).click();
  }
}
