# Cypress Training 🚀

## 📌 About This Repository

I use this repository to practice end-to-end testing with **Cypress and JavaScript**. It contains my own tests, learning exercises, and Cypress starter examples.

My featured test covers an **end-to-end e-commerce flow** on the SauceDemo sample store. It signs in, changes the product sort order, opens a product detail page, adds and removes products, and verifies the exact cart contents and final order confirmation. I also use Cypress to automate UI interactions in the Bihar EWS and Niwas forms.

## 🎯 Goals

- Automate common user journeys with Cypress.
- Write assertions for outcomes users can verify, such as cart contents and order confirmation.
- Explore fixtures, network intercepts, and custom commands through practice.

## 🛠️ Setup Instructions

1. Clone the repository and open the project folder.

   ```bash
   git clone https://github.com/abhimishraqa/Cypress-Training.git
   cd Cypress-Training
   ```

2. Install the dependencies.

   ```bash
   npm ci
   ```

3. Open Cypress to run tests interactively.

   ```bash
   npx cypress open
   ```

   To run just the featured Swag Labs test from the terminal:

   ```bash
   npx cypress run --spec "cypress/e2e/Full_Stack_Projects/Swag_Labs/Swag_Labs.cy.js"
   ```

> **Windows PowerShell note:** If PowerShell blocks npm scripts, use `npm.cmd ci` and replace `npx` with `npx.cmd` in the commands above.

## 📂 Project Structure

- **`cypress/e2e/`** → End-to-end test files
  - **`Cypress_Provided_Examples/`** → Cypress-provided sample tests for learning and reference
    - `1-getting-started/` → Cypress getting-started examples
    - `2-advanced-examples/` → Cypress advanced examples
  - **`Full_Stack_Projects/`** → My Cypress practice projects
    - [**`Swag_Labs/`**](cypress/e2e/Full_Stack_Projects/Swag_Labs/) → End-to-end e-commerce testing
    - **`Form_Automations/`** → UI automation for Bihar application forms
      - [`Bihar_EWS.cy.js`](cypress/e2e/Full_Stack_Projects/Form_Automations/Bihar_EWS.cy.js) → EWS form interactions
      - [`Bihar_Niwas.cy.js`](cypress/e2e/Full_Stack_Projects/Form_Automations/Bihar_Niwas.cy.js) → Residence certificate form interactions
  - **`StartingSteps/`** → My early Cypress exercises and test cases
- **`cypress/fixtures/`** → Test data files
- **`cypress/support/`** → Cypress support files
  - `commands.js` → Starter file for custom Cypress commands
  - `e2e.js` → Global support file
- **`cypress.config.js`** → Cypress configuration file
- **`package.json`** → Project dependencies and npm scripts

## ✅ Example Test

### End-to-End E-commerce Testing — Swag Labs

This excerpt from my Swag Labs test verifies what happens after the shopper clicks **Finish**.

```javascript
cy.get('[data-test="finish"]').click();

cy.location('pathname').should('eq', '/checkout-complete.html');
cy.get('[data-test="complete-header"]')
  .should('be.visible')
  .and('have.text', 'Thank you for your order!');
cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
```

The full test also checks the cart count and verifies that the cart contains exactly the expected products before checkout.

**Verified run:** 1 passed, 0 failed with Cypress 16.2.0 on Windows using headless Electron.

[View the full Swag Labs test](cypress/e2e/Full_Stack_Projects/Swag_Labs/Swag_Labs.cy.js)

### UI Automation — Bihar EWS & Niwas Forms

These Cypress specs fill form fields with test data, select dropdown options and radio buttons, and check that expected controls are visible. The EWS and Niwas flows end before application submission.

- [EWS form spec](cypress/e2e/Full_Stack_Projects/Form_Automations/Bihar_EWS.cy.js)
- [Niwas form spec](cypress/e2e/Full_Stack_Projects/Form_Automations/Bihar_Niwas.cy.js)

## 📖 Learning Notes

My first checkout flow clicked **Finish**. I then added checks for the confirmation page, the success message, and the cleared cart badge. These checks verify that the shopper can see that the order completed.

### Future commits will include

- Checkout validation cases, such as submitting the form with a required field empty.
- More practice with fixtures, network intercepts, and reusable commands.

## 📚 Resource

- [Cypress Documentation](https://docs.cypress.io)

👤 Author: Abhinandan Kumar Mishra
