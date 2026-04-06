# Appointment Booking App

A React Native appointment-booking application built with Expo. The app uses mock provider data and local device storage to support registration, login, appointment booking, viewing upcoming appointments, and cancellation.

## Features

- Local user registration, login, and logout using `AsyncStorage`
- Service provider listing with profile image, category, rating, and experience
- Provider detail screen with selectable dates and available time slots
- Appointment booking with duplicate slot protection
- Upcoming appointment list with cancellation support

## Tech Stack

- React Native
- Expo
- React Navigation
- AsyncStorage

## Project Structure

```text
.
|-- App.js
|-- app.json
|-- package.json
`-- src
    |-- components
    |-- constants
    |-- context
    |-- data
    |-- navigation
    `-- screens
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run start
```

3. Run on Android:

```bash
npm run android
```

## APK Build

To generate an APK, use Expo Application Services:

```bash
npx eas build -p android --profile preview
```

If you prefer a local Android build, install Android Studio and run:

```bash
npx expo run:android
```

## Assumptions

- Authentication is intentionally local-only for assignment simplicity.
- Provider data is mocked and bundled with the app.
- Appointment dates are sample options rather than a full calendar flow.
- A time slot cannot be booked twice for the same provider and date.

## Libraries Used

- `expo`
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`
- `@react-native-async-storage/async-storage`
- `react-native-safe-area-context`
- `react-native-screens`


