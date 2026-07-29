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

This project uses Jest and React Native Testing Library, and the current test suite passes successfully.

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
