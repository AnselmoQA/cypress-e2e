import LoginPage from "../pages/LoginPage";

describe("Login - Fluxo Positivo", () => {
  it("Deve realizar login com sucesso", () => {
    LoginPage.login(
      "fulano@qa.com",
      "teste"
    );

    cy.url().should("include", "/home");
    cy.contains("Bem Vindo").should("be.visible");
  });
});
