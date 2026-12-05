import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";

Given("que acesso o Saucedemo em um dispositivo {string}", (device) => {
    try{
        const [width, height] = JSON.parse(device);
        cy.viewport(width, height);
        
    }catch {
        cy.viewport(device);
    }
    cy.visit("/");
    cy.log(`Acessando o Saucedemo em um dispositivo ${device}`);
})

When("realizo login mobile com o usuário {string} e senha {string}", (username, password) => {
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

});

Then ("devo ser redirecionado para a vitrine de produtos mobile", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").then(($list) => {
        const posicoes = [...$list.children()].map(el => Cypress.$(el).offset());

        posicoes.forEach(({left}) =>{
            expect(left).to.be.closeTo(posicoes[0].left, 2);
        });
        posicoes.forEach(({top},i) =>{
            if (i > 0) {
                expect(top).to.be.greaterThan(posicoes[i-1].top);
            }
        });

    });
});

Given("que estou logado no Saucedemo em um dispositivo {string}", (device) => {
    cy.viewport(device);
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    });
When ("realizo logout da conta", () => {
    cy.get("#react-burger-menu-btn").click();
    cy.get("#logout_sidebar_link").click();
    });

Then ("devo ser redirecionado para a página de login mobile", () => {
    cy.url().should("include", "/");
    });

