#language: pt

@qafe
Funcionalidade: Experiência Mobile Web no QAfe Campus
    Como um usuário acessando pelo celular
    Eu quero fazer login e navegar pelo site
    Para garantir que o layout responsivo funcione corretamente

    Cenario: Menu recolhido mobile
        Dado que acesso o QAfe Campus no "iphone-xr"
        Quando o menu hamburger deve estar visivel e recolhido
        Então não deve mostrar as opções


    Cenario: Menu expandido mobile
        Dado que acesso o QAfe Campus no "iphone-xr"
        Quando clicar no menu hamburger
        Então o menu deve expandir e mostrar as opções de navegação

    Cenario: Menu Projetos
        Dado que acesso o QAfe Campus no "iphone-xr"
        Quando clicar no menu hamburger
        E clicar na opção "Projetos"
        Então devo ser redirecionado para a página de "Projetos"
    
    Esquema do Cenario: Acessar menus em outras dimensoes
        Dado que acesso o QAfe Campus em um dispositivo "<device>"
        Quando clicar no menu hamburger
        E clicar na opção "Projetos"
        Então devo ser redirecionado para a página de "Projetos"
    Exemplos:
        | device         |
        | iphone-xr      |
        | samsung-s10    |
        | [360, 740]     |

    Cenario: Desktop
        Dado que acesso o QAfe Campus em um desktop
        Então o menu deve estar visivel sem ser hamburger