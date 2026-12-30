# Smart Reservoir

App built with React Native (Expo) to manage and monitor water reservoirs, with live readings from an IoT sensor over MQTT and full CRUD for reservoirs, users and monitoring schedules.

Capstone project of the Technology Degree in Internet Systems at IFRN, graded 100 and validated with 61 test cases.

The app is structured around a Drawer + Bottom Tabs navigation (React Navigation), with a shared `ReservoirContext` that propagates the live water level read from the MQTT broker to any screen that needs it (e.g. the Home dashboard).

> The interface is in Brazilian Portuguese.

---

## Features

| Feature              | Description                                                                                     |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| Login & Registration | Screens with password visibility toggle (interface only)                                        |
| Home Dashboard       | Live water level gauge and consumption bar chart (sample data)                                  |
| Real-Time Monitoring | Live water level and height over MQTT (Paho), with a line chart of the last readings (Victory)  |
| Reservoir Management | Create, list, edit (inline), and delete reservoirs, with dimensions (height, width, depth)      |
| Monitoring Schedules | Configure reading intervals per reservoir (period + unit: days, hours, minutes, seconds)        |
| User Management      | Create, list, edit (inline), and delete system users                                            |
| Alerts               | List of water level changes with read/unread status (sample data)                               |
| Profile              | Personal data and avatar (sample data)                                                          |
| About & Support      | Static informational screens with app overview and contact channels (WhatsApp, phone, e-mail)   |

---

## Backend Endpoints

The app talks to a REST backend at `http://localhost:3000` and to an MQTT broker for real-time data. The backend is not part of this repository.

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

| Login | Home dashboard | Alerts |
| --- | --- | --- |
| ![Login](docs/screenshots/login.jpg) | ![Home dashboard](docs/screenshots/home.jpg) | ![Alerts](docs/screenshots/alerts.jpg) |

| Profile | About | Support |
| --- | --- | --- |
| ![Profile](docs/screenshots/profile.jpg) | ![About](docs/screenshots/about.jpg) | ![Support](docs/screenshots/support.jpg) |

---

## Project Structure

```
├── docs/
│   └── screenshots/           # README screenshots
├── src/
│   ├── assets/                       # Logo and avatar
│   └── screens/
│       ├── __tests__/                # Tests for each screen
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

- React Native 0.81
- Expo SDK 54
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

**Testing**

- Jest
- React Native Testing Library

---

## How to Run

**1. Clone the repository**

```bash
git clone https://github.com/lucsemanoel/Smart_Reservoir.git
cd Smart_Reservoir
```

**2. Install dependencies**

```bash
npm install --legacy-peer-deps
```

The option is needed because `react-native-svg-charts` asks for an older version of `react-native-svg`.

**3. Start the Expo development server**

```bash
npx expo start
```

**4. Run on a device or emulator**

- Scan the QR code with the Expo Go app (Android/iOS), or
- Press `a` for Android emulator / `i` for iOS simulator / `w` for the browser

> The reservoir, user and monitoring lists depend on the REST backend. On a physical phone, `localhost` is the phone itself: replace the address in the files under `src/screens/` with the IP of the computer running the backend.

---

## Tests

```bash
npm test
```

There are 61 tests in 14 files, covering the screens: what is rendered, form validation, navigation, and backend responses, which are simulated.

---

## Known Limitations

- **Login:** the login and registration screens do not check or save anything yet; the login button opens the app directly.
- **Sample data:** the consumption chart, alerts and profile show fixed values.
- **MQTT:** the broker is public and unencrypted, so anyone can read or publish to the topics. Use a private broker for real reservoirs.

---

## Authors

- [Lucas Emanoel da Silva Freitas](https://www.linkedin.com/in/lucas-emanoel-38a440238/)
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

[Leia em Português](README.pt-br.md)
