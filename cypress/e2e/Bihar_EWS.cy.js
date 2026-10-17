describe('EWS_Apply', () => {
  it('EWS Form fill', () => {
    cy.visit('https://qrgo.page.link/53s2s')
    cy.get('body').then(($body) => {

        if ($body.find('h3.box-title').text().includes('Session Timed Out')) {

            cy.log('Session Timed Out detected. Reopening URL...');
            cy.visit('https://qrgo.page.link/53s2s');
        }else {
            cy.log('Session is active. Proceeding with the test...');
        }
  });
  cy.get('#67535_1').click();
  cy.get('#67489').select('4')
  cy.get('#67538').type('Test_Name ')
  cy.get('#67501').type('01/01/2001')
/*cy.get('#67501').click();  
cy.get('#ui-datepicker-div').should('be.visible');
cy.get('.ui-datepicker-year').select('2001');
cy.get('.ui-datepicker-month').select('January');
cy.get('.ui-datepicker-calendar').contains('1').click();*/
  cy.get('#67517').type('Fathers Name ')
  cy.get('#67532').type('Mothrs Name ')
  cy.get('#67491').type('TESTMAIL@yopmail.com')
  cy.get('#67563').type('130000')
  cy.get('#67502').select('10')     // State
  cy.get('#67503').select('211')     //District
  cy.get('#67504').select('17493')    //Sub-District
  cy.get('#67505').select('2681980')   //Block         
  cy.get('#67508').type('01')        //Block
  cy.get('#77725_1').click()
  cy.get('#67492')
  .should('be.visible')
  .find('option')
  .should('have.length.greaterThan', 1);
  cy.get('#67492').select('101453');
  cy.get('#67523').type('TEST')   //Village
  cy.get('#67522').type('TEST')     //P.O.
  cy.get('#68199').type('123456')      //Pincode
  cy.get('#93019_1').click()
  cy.get('#67546').select('365')
  cy.get('#67510')
  .should('be.visible')
  .find('option')
  .should('have.length.greaterThan', 1);
  cy.get('#67510').select('1257300')
  cy.get('#68140').selectFile('cypress/fixtures/test_SELF_ATTESTED.jpg')
  cy.get('#71550').click()
  cy.get('#41566_1').click()
  cy.get('#94358_5').click()
cy.window().then((win) => {
  const service = win.NotificationService;
  const sendOtp = service.resendSmsWithOTP;
  let alreadySent = false;

  service.resendSmsWithOTP = function (...args) {
    if (alreadySent) return;
    alreadySent = true;
    return sendOtp.apply(this, args);
  };
});
cy.get('#17293').invoke('val', '9876543210').trigger('change');
/*cy.get('#captchaAnswer', { timeout: 60000 })
  .should('be.visible')
  .and('have.attr', 'maxlength', '6');
  cy.get('submit_btn').click();*/



  });
});