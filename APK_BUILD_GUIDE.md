# Tulip Promises — Android APK Build Guide

This project is pre-configured as both an **installable PWA** and a **Capacitor-ready Web App** (`capacitor.config.json` pointing to `dist`).

## Method 1: Fastest APK (PWABuilder — No Android Studio needed)
1. Publish/host this app (so it has a live HTTPS URL).
2. Open **https://www.pwabuilder.com/** and paste your live app URL.
3. Click **Package For Stores → Android → Download Package**.
4. Inside the zip you will get a ready-to-install `.apk` (and `.aab`) built directly from the PWA manifest and icons!

## Method 2: Build APK Locally with Capacitor + Android Studio
Run these commands inside the downloaded project folder:

```bash
npm install
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```

Then in **Android Studio**:
- Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)** (or run `./gradlew assembleDebug` inside `android/`).
- Your APK will be created at `android/app/build/outputs/apk/debug/app-debug.apk`.
