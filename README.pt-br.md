# Smart Reservoir

O Smart Reservoir é um aplicativo mobile pensado para tornar o monitoramento e a gestão de reservatórios inteligentes mais simples, visual e prático. O projeto foi desenvolvido com React Native e Expo para oferecer uma experiência intuitiva a quem precisa acompanhar informações de reservatórios, alertas e atividades de monitoramento de forma clara.

Este projeto foi criado como uma iniciativa pessoal, com foco em usabilidade, organização e uma interface moderna para aplicações mobile.

Para uma apresentação mais clara e acolhedora, este projeto também pode ser compartilhado com pessoas como Clara Avelino, Damaris Tavares e Júlia Galvão, que desejam entender melhor a estrutura, o objetivo e o fluxo de execução da aplicação.

---

## Funcionalidades

| Funcionalidade          | Descrição                                                         |
| ----------------------- | ----------------------------------------------------------------- |
| Autenticação            | Telas de login e cadastro para controle de acesso                 |
| Gestão de Reservatórios | Criação, listagem e visualização de informações dos reservatórios |
| Monitoramento           | Cadastro e acompanhamento de atividades de monitoramento          |
| Alertas                 | Fluxo visual para telas relacionadas a alertas e status           |
| Suporte                 | Tela dedicada para assistência ao usuário                         |
| Interface responsiva    | Interface moderna pensada para telas mobile                       |

---

## Estrutura do Projeto

```
Smart_Reservoir/
├── App.js                  # Entrada principal da aplicação
├── app.json                # Configuração do projeto Expo
├── index.js                # Inicialização do app
├── package.json            # Dependências e scripts do projeto
├── requirements.txt        # Lista de dependências do projeto
├── src/
│   ├── assets/             # Imagens e arquivos estáticos
│   └── screens/            # Telas e providers de contexto
```

---

## Tecnologias

- React Native
- Expo
- React Navigation
- Axios
- MQTT (Paho)
- Victory Charts
- React Native SVG
- Jest + React Native Testing Library

---

## Como Executar

1. Instale as dependências

```bash
npm install
```

2. Inicie o aplicativo

```bash
npm start
```

3. Abra no dispositivo ou emulador

- Android: `npm run android`
- iOS: `npm run ios`
- Web: `npm run web`

---

## Testes

Execute a suíte completa com:

```bash
npm test -- --runInBand --verbose
```

A suíte atual está passando com sucesso: 14 suites e 61 testes aprovados.

Os testes cobrem fluxos principais como:

- autenticação e cadastro de usuário
- listagem e criação de reservatórios
- criação e listagem de monitoramentos
- navegação entre telas principais
- renderização de telas de perfil, alertas e carregamento

---

## Capturas de Tela

As telas abaixo são boas opções para ilustrar o projeto no README ou no GitHub:

- Tela de login
- Tela inicial com gráfico e seleção de reservatório
- Lista de reservatórios
- Cadastro de reservatório
- Lista de monitoramentos
- Cadastro de monitoramento

> Recomendo salvar as imagens em uma pasta como `docs/screenshots/` e incluir links para elas no README.

---

## Observações

Este projeto utiliza Expo e React Navigation para oferecer uma experiência completa de monitoramento de reservatórios. Ele representa um bom exemplo de como uma interface simples pode apoiar tarefas técnicas de gestão com clareza e eficiência.

---

## Colaboradores

Este projeto foi desenvolvido com a colaboração de:

- Lucas Emanoel da Silva Freitas ([LinkedIn](https://www.linkedin.com/in/lucas-emanoel-38a440238/))
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

## Equipe do Projeto

Este projeto reflete um esforço colaborativo voltado para aprendizado, planejamento e construção de uma solução mobile prática.
