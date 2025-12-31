describe('Home Page', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:5500/frontend/lecture-materials/index.html');
  });

  it('Has a Title', () => {
    cy.get('h1').should('contain', 'Profile Page');
  });

  it('Has navigation links to link the contact page and itself', () => {
    cy.get('nav a').should('have.length', 2);
    cy.get('nav a').first().should('have.attr', 'href', 'index.html')
    cy.get('nav a').last().should('have.attr', 'href', 'contact.html')
  });

  it('Has a Subtitle', () => {
    cy.get('h2').should('contain', 'Candidate Name: Anis Layaida');
  });
});