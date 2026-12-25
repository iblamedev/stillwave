#!/bin/bash
set -e

echo "🎵 Aura Beats - Building Android APK..."

# Ensure web assets are built and synced
npm run build
npx cap sync android

cd android
chmod +x gradlew

if [ -z "$ANDROID_HOME" ] && [ -d "$HOME/Android/Sdk" ]; then
  export ANDROID_HOME="$HOME/Android/Sdk"
fi

./gradlew assembleDebug

echo "✅ APK Generated successfully at: android/app/build/outputs/apk/debug/app-debug.apk"

