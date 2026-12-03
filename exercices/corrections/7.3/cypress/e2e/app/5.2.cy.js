describe("Testing Homepage", () => {
  beforeEach(() => {
    cy.visit("/"); // Arrange
  });

  it("Should have h1 equals exercice 5.2", () => {
    // Act et Assert
    cy.get("h1").should("contain.text", "Exercice 5.2");
  });

  it("Should click to /users and follow the link", () => {
    cy.get('a[href="/users"]').click();
    cy.get("h1").should("contain.text", "Liste utilisateurs");
  });

  it("Should have 30 h2", () => {
    cy.get('a[href="/users"]').click();
    cy.get("h2").should("have.length", 30);
  });

  it("Should have 30 images", () => {
    cy.get('a[href="/users"]').click();
    cy.get("img").should("have.length", 30);
  });
});
