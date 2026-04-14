it("Google Search", () => {
  cy.visit("https://www.google.com/");
  //   cy.get('input[name="q"]').type("Cypress Testing{enter}");
  //   cy.contains("Cypress: JavaScript End to End Testing Framework").should(
  //     "be.visible"
  //   );
  cy.get('[name="q"]').type("Cypress Testing{enter}");
  //cy.contains("Buscar con Google").click();
});
