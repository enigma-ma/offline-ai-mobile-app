# Troubleshooting

This document provides solutions to common problems encountered during the development of the Offline AI Chat application.

## Common Issues

### 1. `npx expo start` fails

- **Symptom:** The Expo development server fails to start, often with an error message.
- **Solution:**
  - **Clear the cache:**
    ```bash
    npx expo start -c
    ```
  - **Delete `node_modules` and reinstall:**
    ```bash
    rm -rf node_modules
    npm install
    ```

### 2. App crashes on launch

- **Symptom:** The app opens and then immediately closes.
- **Solution:**
  - **Check for native module errors:** If you've recently added a library with native code, it might not be linked correctly. Try rebuilding the app:
    - **Android:** `eas build -p android --profile preview`
    - **iOS:** `eas build -p ios --profile preview`
  - **Check logs:** Use `adb logcat` (Android) or the Console app (iOS) to look for crash logs.

### 3. Model fails to download

- **Symptom:** The progress bar for downloading a model gets stuck or shows an error.
- **Solution:**
  - **Check network connection:** Ensure you have a stable internet connection.
  - **Verify model URL:** Make sure the URL for the model is correct and accessible.
  - **Check device storage:** Ensure you have enough free space on your device for the model.

### 4. AI chat is not responding

- **Symptom:** You send a message in the chat, but the AI does not respond.
- **Solution:**
  - **Check model selection:** Make sure a model is loaded and selected.
  - **Inspect logs:** Look for errors in the device logs related to the AI core or model loading.
