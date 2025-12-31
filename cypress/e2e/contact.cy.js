describe('Contacts Form', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:5500/frontend/lecture-materials/contact.html');
  });

    it('Has a title section', () => {
    cy.get('h1').should('contain', 'Contacts for Anis!');
  });

    it('Has a name section', () => {
    cy.get('form p label').should('contain', 'Name');
  });

    it('Has an age section', () => {
    cy.get('form p label').should('contain', 'Age:');
  });

    it('Has a button', () => {
    cy.get('form p label').should('contain', 'Button:');
  });

    it('Has a message section', () => {
    cy.get('form p label').should('contain', 'Message:');
  });
});