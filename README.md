# Detox React Native iOS & Android Tests

Automated end-to-end (E2E) test suite for a React Native mobile app
using the Detox framework --- covering iOS and Android platforms.

Detox is a gray-box E2E testing and automation library that runs tests
directly on mobile simulators/emulators with real device interaction,
reducing flakiness and making tests more reliable.

------------------------------------------------------------------------

## 📌 Features

-   Cross-platform E2E tests for React Native (iOS + Android)
-   Uses Detox for reliable automation testing
-   Jest test runner integration
-   Sample test cases included
-   Ready-to-run configuration for simulators and emulators

------------------------------------------------------------------------

## 🚀 Prerequisites

Before installing or running tests, ensure your development environment
supports both iOS and Android builds.

### Requirements

-   Node.js (v16+ recommended)
-   React Native CLI
-   Xcode + iOS Simulator (for iOS)
-   Android Studio + Android SDK + AVD emulator (for Android)
-   Watchman (macOS)
-   Jest \>= v29

Make sure you can build and run the app normally via:

``` bash
npm run ios
npm run android
```

------------------------------------------------------------------------

## 📦 Installation

### 1. Clone the repository

``` bash
git clone https://github.com/dionisuz/detox-react-native-ios-android-tests.git
cd detox-react-native-ios-android-tests
```

### 2. Install dependencies

``` bash
npm install

### 3. Install Detox CLI (optional but recommended)

``` bash
npm install --global detox-cli
```

You can also use:

``` bash
npx detox ...
```

### 4. Install iOS dependencies (macOS only)

``` bash
cd ios
pod install
cd ..
```

------------------------------------------------------------------------

## ⚙️ Detox Configuration

The project includes a `.detoxrc.js` configuration file defining build
and binary settings for iOS and Android.

Example configuration:

``` js
apps: {
  'ios.debug': {
    type: 'ios.app',
    binaryPath: 'ios/build/Build/Products/Debug-iphonesimulator/YOUR_APP.app',
    build: 'xcodebuild ...'
  },
  'android.debug': {
    type: 'android.apk',
    binaryPath: 'android/app/build/outputs/apk/debug/app-debug.apk',
    build: 'gradlew assembleDebug assembleAndroidTest ...'
  }
}
```

Adjust paths and identifiers according to your environment if needed.

------------------------------------------------------------------------

## 🧪 Running Tests

### Start Metro Bundler

``` bash
npm start

Keep this terminal window running.

------------------------------------------------------------------------

### 🍏 Run iOS Tests

Build the app:

``` bash
npx detox build --configuration ios.sim.debug
```

Run tests:

``` bash
npx detox test --configuration ios.sim.debug
```

------------------------------------------------------------------------

### 🤖 Run Android Tests

Build the app:

``` bash
npx detox build --configuration android.emu.debug
```

Run tests:

``` bash
npx detox test --configuration android.emu.debug
```

------------------------------------------------------------------------

## 🧩 Helpful Tips

-   Ensure the Android emulator name matches the one defined in
    `.detoxrc.js`
-   Use `emulator -list-avds` to check available emulators
-   Always define `testID` attributes in React Native components for
    stable element selection
-   For CI integration, add Detox build and test commands to GitHub
    Actions or other pipelines

------------------------------------------------------------------------

## 🧠 About This Project

This repository demonstrates a complete cross-platform mobile automation
setup using Detox.\
It showcases:

-   Mobile E2E automation skills
-   Cross-platform testing strategy
-   React Native test architecture
-   Practical usage of Detox with Jest

Ideal for demonstrating Automation QA and Mobile QA expertise in a
professional portfolio.

------------------------------------------------------------------------

## Contact
- Portfolio owner: Denys Konoplov (see repo for contact links)

------------------------------------------------------------------------

⭐ If you find this project useful, feel free to star the repository.