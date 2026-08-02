# Smart Reservoir

Smart Reservoir is a mobile application designed to make monitoring and managing smart reservoirs simpler, more visual, and more practical. The project was built with React Native and Expo to provide an intuitive experience for users who need to follow reservoir information, alerts, and monitoring activities in a clear way.

This project was created as a personal academic and practical initiative, with a focus on usability, organization, and a modern interface for mobile applications.

For a clearer and more welcoming presentation, this project can also be shared with collaborators such as Clara Avelino, Damaris Tavares, and Júlia Galvão, who may want to understand the structure, purpose, and execution flow of the app.

---

## Features

| Feature              | Description                                                  |
| -------------------- | ------------------------------------------------------------ |
| Authentication       | Login and registration screens for access control            |
| Reservoir Management | Create, list, and view reservoir information                 |
| Monitoring           | Register and follow monitoring activities for each reservoir |
| Alerts               | Visual flow for alert-related screens and monitoring status  |
| Support              | Dedicated screen for user assistance                         |
| Responsive UI        | Modern interface designed for mobile screens                 |

---

## Project Structure

```
Smart_Reservoir/
├── App.js                  # Main application entry point
├── app.json                # Expo project configuration
├── index.js                # App bootstrap
├── package.json            # Project dependencies and scripts
├── requirements.txt        # Dependency reference list
├── src/
│   ├── assets/             # Images and static assets
│   └── screens/            # App screens and context providers
```

---

## Technologies

- React Native
- Expo
- React Navigation
- Axios
- MQTT (Paho)
- Victory Charts
- React Native SVG
- Jest + React Native Testing Library

---

## How to Run

1. Install dependencies

```bash
npm install
```

2. Start the app

```bash
npm start
```

3. Open it on your device or emulator

- Android: `npm run android`
- iOS: `npm run ios`
- Web: `npm run web`

---

## Tests

Run the full test suite with:

```bash
npm test -- --runInBand --verbose
```

The current suite is passing successfully: 14 test suites and 61 tests approved.

The tests cover core flows such as:

- authentication and user registration
- reservoir listing and creation
- monitoring creation and listing
- navigation between main screens
- rendering of profile, alerts, and loading screens

---

## Screenshots

The screens below are good options to showcase the project in the README or on GitHub:

- Login screen
- Home screen with reservoir chart and selector
- Reservoir list screen
- Reservoir creation screen
- Monitoring list screen
- Monitoring creation screen

> It is recommended to save the images in a folder such as `docs/screenshots/` and link them from the README.

---

## Notes

This project uses Expo and React Navigation to provide a complete mobile experience for reservoir monitoring. It is a good example of how a simple interface can support technical management tasks with clarity and efficiency.

---

## Contributors

This project was developed with the collaboration of:

- Lucas Emanoel da Silva Freitas ([LinkedIn](https://www.linkedin.com/in/lucas-emanoel-38a440238/))
- Clara Avelino
- Damaris Tavares
- Júlia Galvão

---

## Project Team

This project reflects a collaborative effort focused on learning, planning, and building a practical mobile solution.
