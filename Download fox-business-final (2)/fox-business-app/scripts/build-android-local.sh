#!/bin/bash
set -e
cd "$(dirname "$0")/.."
cd fox-business-app
npm install
npm install -g expo-cli
expo prebuild -p android --no-install
cd android
./gradlew assembleRelease
echo "APK: android/app/build/outputs/apk/release/app-release.apk"
