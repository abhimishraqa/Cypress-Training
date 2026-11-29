describe('Bihar Niwas — application form UI', () => {
  it('fills applicant and address fields with test data', () => {
    const formUrl = 'https://qrgo.page.link/8YEcD';

    cy.visit(formUrl);
    cy.get('body').then(($body) => {
      if ($body.find('h3.box-title').text().includes('Session Timed Out')) {
        cy.visit(formUrl);
      }
    });

    cy.get('#17290_1').click();
    cy.get('#78250').type('Test Applicant');
    cy.get('#78251').type('Test Father');
    cy.get('#41565').type('Test Mother');
    cy.get('#17294').type('example@example.com');

    cy.get('#17391').select('10');       // State - Bihar
    cy.get('#17297').select('211');      // District - Pashchim Champaran
    cy.get('#17296').select('17447');    // Sub-Division - Bettiah
    cy.get('#17298').select('1245019');  // Block - Bairia
    cy.get('#56887').type('01');         // Ward number

    cy.get('#75290_1').click();
    cy.get('#56886').select('98520');    // Gram Panchayat - Bairiya
    cy.get('#17299').type('TEST');       // Village
    cy.get('#17300').type('TEST');       // Post Office (P.O.)
    cy.get('#90772').type('123456')      // PIN code
      .should('have.value', '123456');

    // End the UI walkthrough here. Leave contact verification, uploads, and submission out of the demo.
  });
});
