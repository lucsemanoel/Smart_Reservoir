# Smart Reservoir

Aplicativo feito com React Native (Expo) para gerenciar e monitorar reservatórios de água, com leituras em tempo real de um sensor IoT via MQTT e CRUD completo de reservatórios, usuários e agendamentos de monitoramento.

Trabalho de conclusão do curso de Tecnologia em Sistemas para Internet do IFRN, com nota 100 e validado com 61 casos de teste.

O app é estruturado com navegação em Drawer + Bottom Tabs (React Navigation), e utiliza um `ReservoirContext` compartilhado que propaga o nível de água em tempo real (lido via broker MQTT) para qualquer tela que precise dele (por exemplo, o dashboard da Home).

---

## Funcionalidades

| Funcionalidade               | Descrição                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| Login e Cadastro             | Telas com opção de exibir/ocultar senha (só a interface)                                                  |
| Dashboard (Início)           | Indicador do nível de água em tempo real e gráfico de barras de consumo (dados de exemplo)                |
| Monitoramento em Tempo Real  | Nível e altura da água via MQTT (Paho), com gráfico de linha das últimas leituras (Victory)               |
| Gestão de Reservatórios      | Cadastrar, listar, editar (inline) e excluir reservatórios, com dimensões (altura, largura, profundidade) |
| Agendamento de Monitoramento | Configurar intervalo de leitura por reservatório (período + unidade: dias, horas, minutos, segundos)      |
| Gestão de Usuários           | Cadastrar, listar, editar (inline) e excluir usuários do sistema                                          |
| Alertas                      | Lista de mudanças de nível com status lido/não lido (dados de exemplo)                                    |
| Perfil                       | Dados pessoais e avatar (dados de exemplo)                                                                |
| Sobre & Suporte              | Telas informativas estáticas com visão geral do app e canais de contato (WhatsApp, telefone, e-mail)      |

---

## Endpoints do Backend

O app conversa com um backend REST em `http://localhost:3000` e com um broker MQTT para os dados em tempo real. O backend não faz parte deste repositório.

**Reservatórios**

| Método | Endpoint                | Descrição                     |
| ------ | ----------------------- | ----------------------------- |
| POST   | `/reservatorios/signup` | Cadastra um novo reservatório |
| POST   | `/reservatorios/list`   | Lista todos os reservatórios  |
| POST   | `/reservatorios/update` | Atualiza um reservatório      |
| POST   | `/reservatorios/rem`    | Remove um reservatório        |

**Usuários**

| Método | Endpoint           | Descrição                |
| ------ | ------------------ | ------------------------ |
| POST   | `/usuarios/signup` | Cadastra um novo usuário |
| POST   | `/usuarios/list`   | Lista todos os usuários  |
| POST   | `/usuarios/update` | Atualiza um usuário      |
| POST   | `/usuarios/rem`    | Remove um usuário        |

**Monitoramento**

| Método | Endpoint                | Descrição                                |
| ------ | ----------------------- | ---------------------------------------- |
| POST   | `/monitoramento/signup` | Cadastra um agendamento de monitoramento |
| POST   | `/monitoramento/list`   | Lista todos os agendamentos              |
| POST   | `/monitoramento/update` | Atualiza um agendamento                  |
| POST   | `/monitoramento/rem`    | Remove um agendamento                    |

**MQTT (tempo real)**

| Broker                | Tópico                  | Descrição                                       |
| --------------------- | ----------------------- | ----------------------------------------------- |
| `broker.emqx.io:8083` | `caixa_dagua/nivel`     | Nível de água atual (%)                         |
| `broker.emqx.io:8083` | `caixa_dagua/altura_cm` | Altura de água atual (cm)                       |
| `broker.emqx.io:8083` | `caixa_dagua/dimensoes` | Envia as dimensões do tanque para o dispositivo |

---

## Screenshots

| Login | Início | Alertas |
| --- | --- | --- |
| ![Login](docs/screenshots/login.jpg) | ![Início](docs/screenshots/home.jpg) | ![Alertas](docs/screenshots/alerts.jpg) |

| Perfil | Sobre | Suporte |
| --- | --- | --- |
| ![Perfil](docs/screenshots/profile.jpg) | ![Sobre](docs/screenshots/about.jpg) | ![Suporte](docs/screenshots/support.jpg) |

---

## Estrutura do Projeto

```
├── docs/
│   └── screenshots/           # Screenshots do README
├── src/
│   ├── assets/                       # Logo e avatar
│   └── screens/
│       ├── __tests__/                # Testes de cada tela
│       ├── LoadingScreen.js          # Animação de splash/loading
│       ├── LoginScreen.js
│       ├── RegisterScreen.js
│       ├── MainDrawer.js             # Navegador Drawer (raiz após login)
│       ├── MainTabs.js               # Bottom tabs (Início / Perfil)
│       ├── HomeScreen.js             # Dashboard: indicador + gráfico de consumo
│       ├── PerfilScreen.js           # Perfil do usuário
│       ├── AboutScreen.js
│       ├── SupportScreen.js
│       ├── AlertsScreen.js
│       ├── ReservoirContext.js       # Context global para nível de água em tempo real
│       ├── ReservoirListScreen.js
│       ├── ReservoirCreateScreen.js
│       ├── ReservoirDetailScreen.js  # MQTT em tempo real + gráfico histórico
│       ├── UserListScreen.js
│       ├── UserCreateScreen.js
│       ├── MonitoringListScreen.js
│       └── MonitoringCreateScreen.js
├── App.js                            # Raiz de navegação (Stack: Loading/Login/Register/Drawer)
└── package.json
```

---

## Tecnologias

**Core**

- React Native 0.81
- Expo SDK 54
- React Navigation (Native Stack, Drawer, Bottom Tabs)

**UI & Ícones**

- Expo Vector Icons / react-native-vector-icons
- @react-native-picker/picker

**Visualização de Dados**

- Victory (VictoryChart, VictoryLine, VictoryAxis) — histórico de altura da água
- react-native-svg-charts — indicador de progresso e gráfico de barras

**Tempo Real / IoT**

- Paho MQTT (`paho-mqtt`) — inscrito nos tópicos de sensores do reservatório em um broker público EMQX

**Rede**

- Axios / Fetch — comunicação com o backend REST

**Testes**

- Jest
- React Native Testing Library

---

## Como Executar

**1. Clonar o repositório**

```bash
git clone https://github.com/lucsemanoel/Smart_Reservoir.git
cd Smart_Reservoir
```

**2. Instalar as dependências**

```bash
npm install --legacy-peer-deps
```

A opção é necessária porque o `react-native-svg-charts` pede uma versão mais antiga do `react-native-svg`.

**3. Iniciar o servidor de desenvolvimento do Expo**

```bash
npx expo start
```

**4. Executar em um dispositivo ou emulador**

- Escaneie o QR code com o app Expo Go (Android/iOS), ou
- Pressione `a` para o emulador Android / `i` para o simulador iOS / `w` para o navegador

> As listas de reservatórios, usuários e monitoramento dependem do backend REST. Em um celular de verdade, `localhost` é o próprio celular: troque o endereço nos arquivos de `src/screens/` pelo IP do computador onde o backend está rodando.

---

## Testes

```bash
npm test
```

São 61 testes em 14 arquivos, que cobrem as telas: o que aparece, a validação dos formulários, a navegação e as respostas do backend, que são simuladas.

---

## Limitações Conhecidas

- **Login:** as telas de login e cadastro ainda não conferem nem gravam nada; o botão de entrar abre o app direto.
- **Dados de exemplo:** o gráfico de consumo, os alertas e o perfil mostram valores fixos.
- **MQTT:** o broker é público e sem criptografia, então qualquer pessoa pode ler ou publicar nos tópicos. Use um broker privado para reservatórios de verdade.

---

## Autores

- [Lucas Emanoel da Silva Freitas](https://www.linkedin.com/in/lucas-emanoel-38a440238/)
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

[Read in English](README.md)
