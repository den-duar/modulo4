#language: pt

@mobile-web
Funcionalidade: Experiência Mobile Web no Saucedemo
    Como um usuário acessando pelo celular
    Eu quero fazer login e navegar no Saucedemo
    Para garantir que o layout responsivo funcione corretamente
    
    @responsivo
    Esquema do Cenário: Login bem-sucedido e layout em coluna única no Iphone
        Dado que acesso o Saucedemo em um dispositivo "<device>"
        Quando realizo login mobile com o usuário "standard_user" e senha "secret_sauce"
        Então devo ser redirecionado para a vitrine de produtos mobile

    Exemplos:
        | device         |
        | iphone-xr      |
        | samsung-s10    |
        | [360, 740]     |

    Cenário: Realizar logout da conta mobile
        Dado que estou logado no Saucedemo em um dispositivo "iphone-xr"
        Quando realizo logout da conta
        Então devo ser redirecionado para a página de login mobile