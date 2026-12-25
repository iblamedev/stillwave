# 🎧 Aura Beats — Offline Studio Music Player

> **Spotify + Apple Music Hybrid Experience** with extreme responsiveness, 60fps real-time visualizers, and offline fidelity.

---

## ✨ Features & Architecture

- **Spotify + Apple Music Fusion UI**:
  - Dark obsidian canvas with dynamic fluid gradient backplates.
  - Apple Music frosted glass (`backdrop-filter: blur(28px)`), rounded pills, and time-synced lyrics view.
  - Spotify-style responsive library layout, queue, track indexing, and bottom floating glass player bar.
- **Strict PC vs Mobile Ergonomics**:
  - **PC / Laptop**: Interactive hover glow VFX (`desktop-hover-glow`), 3D perspective album tilt cards (`desktop-tilt-card`), floating controls, and hardware media key controls.
  - **Mobile**: Zero hover artifacts, smooth tap highlights, bottom tab bar navigation (`MobileTabBar`), and pull-up player sheet.
- **100% Offline Capability**:
  - In-browser / native ID3 metadata & APIC album cover extractor.
  - Drag-and-drop any audio files or folders directly into the app.
  - 5-Band Studio Equalizer (60Hz, 250Hz, 1kHz, 4kHz, 12kHz) with custom sound profiles (Bass Boost, Vocal, Club, Electronic, Acoustic).
  - 64-Bin Real-Time Canvas Audio Spectrum Visualizer (Spotify green + Apple Music rose gradient).
  - Preloaded with 4 royalty-free synthesized demo tracks so it works out of the box!

---

## 📦 Installable Packages

### 1. Arch Linux / OMARCY (Ready to Run!)
The Linux build is located in `release/`:
```bash
# Run the self-contained AppImage directly on Arch Linux / OMARCY:
./release/"Aura Beats-1.0.0.AppImage"

# Or run the unpacked binary:
./release/linux-unpacked/aura-beats-player
```
To re-build Linux AppImage:
```bash
npm run build:linux
```

---

### 2. Windows (`.exe`)
The Windows executable package is generated in `release/`:
- **Direct Executable**: `release/win-unpacked/Aura Beats.exe`
- **Portable Zip**: `release/Aura-Beats-Windows-x64.zip` (extract and run `Aura Beats.exe` on any Windows PC).

To rebuild Windows targets:
```bash
npm run build:win
```

---

### 3. Android (`.apk`)
The native Android project is prepared in `android/` via Capacitor:
- **Build locally**:
  ```bash
  # If Android SDK is configured:
  ./scripts/build-apk.sh
  # Output: android/app/build/outputs/apk/debug/app-debug.apk
  ```
- **Open in Android Studio**:
  ```bash
  npx cap open android
  # Click "Build" -> "Build Bundle(s) / APK(s)" -> "Build APK(s)"
  ```
- **Automated GitHub Actions**:
  - The repository includes `.github/workflows/build-apk.yml` to automatically build and provide downloadable `.apk` artifacts upon push.

---

## 🛠️ Development & Live Preview

```bash
# Start local development server
npm run dev

# Run desktop Electron app live
npm run electron:dev
```
