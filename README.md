# GigTask — Task Manager App for Gig Workers

A modern, cross-platform task management app built with **React Native**, **Expo**, **TypeScript**, **Redux Toolkit**, and **Firebase**. Built as part of the WhatBytes React Native Developer Intern assignment, following Clean Architecture with instant session persistence, real-time cloud sync, and Light/Dark theming.

## Screenshots

<p align="center">
  <img src="./assets/screenshots/ss1.png" width="30%" alt="Screenshot 1" />
  <img src="./assets/screenshots/ss2.png" width="30%" alt="Screenshot 2" />
  <img src="./assets/screenshots/ss3.png" width="30%" alt="Screenshot 3" />
</p>
<p align="center">
  <img src="./assets/screenshots/ss4.png" width="30%" alt="Screenshot 4" />
  <img src="./assets/screenshots/ss5.png" width="30%" alt="Screenshot 5" />
  <img src="./assets/screenshots/ss6.png" width="30%" alt="Screenshot 6" />
</p>

## Key Features

- **Firebase Authentication & Instant Session Persistence:** Email/password signup, login, and logout with clear validation/error messages and AsyncStorage caching so returning users land directly on the Home screen.
- **Full CRUD Task Management:** Create, edit, delete, and toggle completion status synced in real time with Cloud Firestore.
- **Search, Filter & Sort:**
  - Real-time search by task title or description.
  - Filter modal by **Status** (`All`, `Pending`, `Completed`) and **Priority** (`All`, `High`, `Medium`, `Low`).
  - Sort modal supporting **Due Date (Earliest → Latest)**, **Newest First**, **Oldest First**, **Title (A → Z)**, and **Title (Z → A)**.
- **Light & Dark Mode:** Smooth theme switching with zero white-flash transitions using `Pressable` and a custom `ThemeContext`.
- **Responsive UI & Polish:** Custom lightweight scaling utilities (`scale`, `ms`), Material-inspired card hierarchy, toast notifications, and a unified app icon/splash screen.
- **Optimized Android Release Build:** Configured with Hermes JS engine, single-architecture targeting (`arm64-v8a`), and R8/ProGuard resource shrinking for a compact APK.

## Architecture & State Management

The project follows **Clean Architecture** divided into `core`, `data`, `domain`, and `presentation` layers.

> **Note on State Management:** Since BLoC/Riverpod mentioned in the assignment brief are Flutter-specific libraries, I implemented **Redux Toolkit** (`authSlice` and `tasksSlice`) as the React Native equivalent for scalable, predictable state management.

```text
src/
├── core/
│   ├── firebaseConfig.ts      # Firebase Auth & Firestore setup (env-based)
│   ├── responsive.ts          # Universal device scaling utilities (scale, ms)
│   └── theme.ts               # Light/Dark color tokens, spacing, radius
├── data/
│   └── datasources/
│       ├── authDataSource.ts  # Firebase Auth operations
│       └── taskDataSource.ts  # Cloud Firestore CRUD operations
├── domain/
│   └── types.ts               # Task, Priority, Filter & Sort types
└── presentation/
    ├── components/            # HomeHeader, TaskToolbar, TaskCard, SplashScreenView
    ├── context/               # ThemeContext & ToastContext
    ├── navigation/            # AppNavigator with AsyncStorage auth caching
    ├── screens/               # LoginScreen, RegisterScreen, HomeScreen, TaskFormScreen
    └── store/                 # Redux store, authSlice, tasksSlice
```

## Setup & Running Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/Bhagyawardhan08/gig-task-manager.git
   cd gig-task-manager
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory with your Firebase project credentials:

   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Start the app**
   ```bash
   npx expo start -c
   ```

## Download APK

You can download and install the latest optimized Android APK directly from here:

- **Download GigTask APK:** [Download APK]([https://drive.google.com/file/d/1PUfoGAXEITJ8HGJ1uNIf-4eGewBgSxUG/view?usp=drive_link])