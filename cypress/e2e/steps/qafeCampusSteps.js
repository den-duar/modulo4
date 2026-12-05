import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
//varios testes falhando por problema do sitenod

Given ("que acesso o QAfe Campus no {string}", (device) => {
    cy.viewport(device);
    cy.visit("/");
});

When ("o menu hamburger deve estar visivel e recolhido", () => {
    cy.get('button[aria-label="Abrir menu de navegação"]').should('be.visible')
});

Then ("não deve mostrar as opções", () => {
    cy.get('button[aria-label="Abrir menu de navegação"]').should('have.attr', 'aria-expanded', 'false');
})

When ("clicar no menu hamburger", () => {
    cy.get('button[aria-label="Abrir menu de navegação"]').click();
});

Then ("o menu deve expandir e mostrar as opções de navegação", () => {
    cy.get('#menu-mobile-navegacao').should('be.visible');
});

When ("clicar na opção {string}", (option) => {
    cy.get(':nth-child(1) > .block').click();
});

Then ("devo ser redirecionado para a página de {string}", (page) => {
    cy.url().should('include', page);
});


Given ("que acesso o QAfe Campus em um dispositivo {string}", (device) => {
    cy.viewport(device);
    cy.visit("/");
});

Given ("que acesso o QAfe Campus em um desktop", () => {
    cy.visit("/");
});

Then ("o menu deve estar visivel sem ser hamburger", () => {
    cy.get('.hidden').should('contain', 'Blog');
})