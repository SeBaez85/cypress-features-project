before(() => {
  cy.fixture("example.json").as("testData");
});

it("Read files from fixtures folder", () => {
  cy.get("@testData").then((data) => {
    cy.log(data.name);
    cy.log(data.email);
    cy.log(data.body);
  });
});

it("Read files with readFile", () => {
  cy.readFile("cypress/fixtures/example.json").then((data) => {
    cy.log(data.name);
    cy.log(data.email);
    cy.log(data.body);
  });
});

it("Write files with writeFile", () => {
  const user = {
    name: "John",
    email: "john@example.com",
    body: "Hello, this is a test message.",
  };
  cy.writeFile("cypress/fixtures/user.json", user);
});
