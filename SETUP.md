# Development Environment Setup

This guide provides instructions for setting up the development environment for the Offline AI Chat application.

## Prerequisites

- **Node.js:** v18 or higher
- **npm** or **yarn**
- **Expo CLI:** `npm install -g expo-cli`
- **Git**

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd offline-ai-chat
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

## Running the Application

1. **Start the development server:**
   ```bash
   npx expo start
   ```

2. **Run on a device or simulator:**
   - **iOS:** Press `i` in the terminal to open the app in the iOS simulator.
   - **Android:** Press `a` in the terminal to open the app in the Android emulator/device.
   - **Web:** Press `w` in the terminal to open the app in a web browser.

## Building the Application

This project uses Expo Application Services (EAS) to build the application for production.

1. **Install the EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Log in to your Expo account:**
   ```bash
   eas login
   ```

3. **Configure the build:**
   - Create an `eas.json` file at the root of your project if it doesn't exist.

4. **Start the build:**
   - **Android:** `eas build -p android --profile preview`
   - **iOS:** `eas build -p ios --profile preview`
