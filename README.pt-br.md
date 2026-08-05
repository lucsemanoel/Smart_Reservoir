# Smart Reservoir

Aplicativo mobile construído com React Native (Expo) para gerenciamento e monitoramento de reservatórios de água em tempo real, com integração IoT via MQTT, dashboards de nível/consumo e CRUD completo para reservatórios, usuários e agendamentos de monitoramento.

O app é estruturado com navegação em Drawer + Bottom Tabs (React Navigation), e utiliza um `ReservoirContext` compartilhado que propaga o nível de água em tempo real (lido via broker MQTT) para qualquer tela que precise dele (por exemplo, o dashboard da Home).

---

## Funcionalidades

| Funcionalidade               | Descrição                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| Autenticação                 | Telas de login e cadastro com opção de exibir/ocultar senha                                               |
| Dashboard (Início)           | Indicador circular de nível de água e gráfico de barras de consumo mensal                                 |
| Monitoramento em Tempo Real  | Nível de água e altura do tanque via MQTT (Paho), com gráfico de linha histórico (Victory)                |
| Gestão de Reservatórios      | Cadastrar, listar, editar (inline) e excluir reservatórios, com dimensões (altura, largura, profundidade) |
| Agendamento de Monitoramento | Configurar intervalo de leitura por reservatório (período + unidade: dias, horas, minutos, segundos)      |
| Gestão de Usuários           | Cadastrar, listar, editar (inline) e excluir usuários do sistema                                          |
| Alertas                      | Lista de notificações de mudança de nível com status lido/não lido                                        |
| Perfil                       | Visualização e edição de dados pessoais, com avatar editável                                              |
| Sobre & Suporte              | Telas informativas estáticas com visão geral do app e canais de contato (WhatsApp, telefone, e-mail)      |

---

## Endpoints do Backend

O app consome um backend REST (padrão `http://localhost:3000`) e um broker MQTT para os dados em tempo real.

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

**Login**
![Login](docs/screenshots/login.png)

**Dashboard (Início)**
![Dashboard](docs/screenshots/home.png)

**Detalhes do Reservatório (Monitoramento em Tempo Real)**
![Detalhes do Reservatório](docs/screenshots/reservoir-detail.png)

**Lista de Reservatórios**
![Lista de Reservatórios](docs/screenshots/reservoir-list.png)

**Alertas**
![Alertas](docs/screenshots/alerts.png)

**Perfil**
![Perfil](docs/screenshots/profile.png)

---

## Estrutura do Projeto

```
├── assets/
│   ├── logo.png
│   └── avatar.png
├── src/
│   └── screens/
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

- React Native
- Expo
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

---

## Como Executar

**1. Clonar o repositório**

```bash
git clone <repository-url>
cd smart-reservoir
```

**2. Instalar as dependências**

```bash
npm install
```

**3. Iniciar o servidor de desenvolvimento do Expo**

```bash
npx expo start
```

**4. Executar em um dispositivo ou emulador**

- Escaneie o QR code com o app Expo Go (Android/iOS), ou
- Pressione `a` para o emulador Android / `i` para o simulador iOS

> O app espera um backend REST rodando em `http://localhost:3000` (endpoints de reservatórios, usuários e monitoramento) e se conecta ao broker MQTT público `broker.emqx.io` para os dados de reservatório em tempo real.

---

## Autores

- [Lucas Emanoel da Silva Freitas](https://www.linkedin.com/in/lucas-emanoel-38a440238/)
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

[Read in English](README.md)
