describe('Login e Logout', () => {
  it('Login com credenciais válidas clicando no botão de entrar', () => {
    cy.visit("/");
    cy.get("#user-name").type("visual_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should('include', '/inventory.html');
  })
  
  it('Login com credenciais válidas pressionando Enter', () => {
    cy.visit("/");
    cy.get("#user-name").type("visual_user");
    cy.get("#password").type("secret_sauce{enter}");
    cy.url().should('include', '/inventory.html');
  })

  it('Login com credenciais inválidas clicando no botão de entrar', () => {
    cy.visit("/");
    cy.get("#user-name").type("visual");
    cy.get("#password").type("secret");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]').should('contain', 'Username and password do not match');
  })

  it('Login com credenciais inválidas pressionando Enter', () => {
    cy.visit("/");
    cy.get("#user-name").type("visual");
    cy.get("#password").type("secret{enter}");
    cy.get('[data-test="error"]').should('contain', 'Username and password do not match');
  })

  it('Logout da conta', () => {
    cy.visit("/");
    cy.get("#user-name").type("visual_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should('include', '/inventory.html');
    cy.get("#react-burger-menu-btn") .click();
    cy.get("[data-test='logout-sidebar-link']").click();
    cy.url().should("eq", "https://www.saucedemo.com/");
  })
})