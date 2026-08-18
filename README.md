# Smart Reservoir

Mobile application built with React Native (Expo) for managing and monitoring water reservoirs in real time, featuring IoT integration via MQTT, level/consumption dashboards, and full CRUD management for reservoirs, users, and monitoring schedules.

The app is structured around a Drawer + Bottom Tabs navigation (React Navigation), with a shared `ReservoirContext` that propagates the live water level read from the MQTT broker to any screen that needs it (e.g. the Home dashboard).

---

## Features

| Feature              | Description                                                                                     |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| Authentication       | Login and registration screens with password visibility toggle                                  |
| Home Dashboard       | Water level progress gauge and monthly consumption bar chart                                    |
| Real-Time Monitoring | Live water level and tank height streamed via MQTT (Paho), with historical line chart (Victory) |
| Reservoir Management | Create, list, edit (inline), and delete reservoirs, with dimensions (height, width, depth)      |
| Monitoring Schedules | Configure reading intervals per reservoir (period + unit: days, hours, minutes, seconds)        |
| User Management      | Create, list, edit (inline), and delete system users                                            |
| Alerts               | List of water level change notifications with read/unread status                                |
| Profile              | View and edit personal data, with editable avatar                                               |
| About & Support      | Static informational screens with app overview and contact channels (WhatsApp, phone, e-mail)   |

---

## Backend Endpoints

The app consumes a REST backend (default `http://localhost:3000`) and an MQTT broker for real-time data.

**Reservoirs**

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| POST   | `/reservatorios/signup` | Create a new reservoir |
| POST   | `/reservatorios/list`   | List all reservoirs    |
| POST   | `/reservatorios/update` | Update a reservoir     |
| POST   | `/reservatorios/rem`    | Remove a reservoir     |

**Users**

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | `/usuarios/signup` | Create a new user |
| POST   | `/usuarios/list`   | List all users    |
| POST   | `/usuarios/update` | Update a user     |
| POST   | `/usuarios/rem`    | Remove a user     |

**Monitoring**

| Method | Endpoint                | Description                   |
| ------ | ----------------------- | ----------------------------- |
| POST   | `/monitoramento/signup` | Create a monitoring schedule  |
| POST   | `/monitoramento/list`   | List all monitoring schedules |
| POST   | `/monitoramento/update` | Update a monitoring schedule  |
| POST   | `/monitoramento/rem`    | Remove a monitoring schedule  |

**MQTT (real-time)**

| Broker                | Topic                   | Description                             |
| --------------------- | ----------------------- | --------------------------------------- |
| `broker.emqx.io:8083` | `caixa_dagua/nivel`     | Current water level (%)                 |
| `broker.emqx.io:8083` | `caixa_dagua/altura_cm` | Current water height (cm)               |
| `broker.emqx.io:8083` | `caixa_dagua/dimensoes` | Publishes tank dimensions to the device |

---

## Screenshots

**Login**
![Login](docs/screenshots/login.jpg)

**Home Dashboard**
![Home Dashboard](docs/screenshots/home.jpg)

**Alerts**
![Alerts](docs/screenshots/alerts.jpg)

**Profile**
![Profile](docs/screenshots/profile.jpg)

**About**
![About](docs/screenshots/about.jpg)

**Support**
![Support](docs/screenshots/support.jpg)

---

## Project Structure

```
├── assets/
│   ├── logo.png
│   └── avatar.png
├── docs/
│   └── screenshots/           # README screenshots
├── src/
│   └── screens/
│       ├── LoadingScreen.js          # Splash/loading animation
│       ├── LoginScreen.js
│       ├── RegisterScreen.js
│       ├── MainDrawer.js             # Drawer navigator (root after login)
│       ├── MainTabs.js               # Bottom tabs (Home / Profile)
│       ├── HomeScreen.js             # Dashboard: gauge + consumption chart
│       ├── PerfilScreen.js           # User profile
│       ├── AboutScreen.js
│       ├── SupportScreen.js
│       ├── AlertsScreen.js
│       ├── ReservoirContext.js       # Global context for live water level
│       ├── ReservoirListScreen.js
│       ├── ReservoirCreateScreen.js
│       ├── ReservoirDetailScreen.js  # MQTT real-time + historical chart
│       ├── UserListScreen.js
│       ├── UserCreateScreen.js
│       ├── MonitoringListScreen.js
│       └── MonitoringCreateScreen.js
├── App.js                            # Navigation root (Stack: Loading/Login/Register/Drawer)
└── package.json
```

---

## Technologies

**Core**

- React Native
- Expo
- React Navigation (Native Stack, Drawer, Bottom Tabs)

**UI & Icons**

- Expo Vector Icons / react-native-vector-icons
- @react-native-picker/picker

**Data Visualization**

- Victory (VictoryChart, VictoryLine, VictoryAxis) — historical water height
- react-native-svg-charts — progress gauge and bar chart

**Real-Time / IoT**

- Paho MQTT (`paho-mqtt`) — subscribes to reservoir sensor topics on a public EMQX broker

**Networking**

- Axios / Fetch — communication with the REST backend

---

## How to Run

**1. Clone the repository**

```bash
git clone <repository-url>
cd smart-reservoir
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the Expo development server**

```bash
npx expo start
```

**4. Run on a device or emulator**

- Scan the QR code with the Expo Go app (Android/iOS), or
- Press `a` for Android emulator / `i` for iOS simulator

> The app expects a REST backend running at `http://localhost:3000` (reservoirs, users, and monitoring endpoints) and connects to the public MQTT broker `broker.emqx.io` for real-time reservoir data.

---

## Authors

- [Lucas Emanoel da Silva Freitas](https://www.linkedin.com/in/lucas-emanoel-38a440238/)
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

[Leia em Português](README.pt-br.md)
