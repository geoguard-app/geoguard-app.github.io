# Archive: v1.0.0 Release Notes (Historical, Superseded)

> **Archive status:** This document describes the superseded historical **`v1.0.0`** build (`commit 9c07980`, released before the rename to **NavLock**). Do not download or redistribute `v1.0.0`.
> **Current published release:** [NavLock 1.1.3 (versionCode 8)](https://github.com/navlock-app/navlock-app.github.io/releases/latest) · [Official website](https://navlock-app.github.io/)

First public release of **GeoGuard for Android** (`org.geoguard.direct` and `org.geoguard`) for Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `compileSdk 36`, commit `9c07980`).

GeoGuard checks raw GPS/GNSS readings for spoofing and jamming without root or ads, can pass a filtered position to another navigation app via Android's standard mock location API (compatibility depends on the target app and Android settings), and includes a built-in offline navigator in testing (BETA) for older Android hardware.

Website: [https://navlock-app.github.io/](https://navlock-app.github.io/) | Telegram: [https://t.me/navlock_app](https://t.me/navlock_app)

> **Proprietary software:** Source code is closed and kept private. GitHub Releases publishes only the signed **Direct** APK binary (`app-direct-release.apk`) and checksums for users who prefer downloading outside Telegram. The Play edition is reserved for Google Play.

## Release Artifacts

Signing certificate SHA-256: `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2`

| Build | Package | Size (bytes) | SHA-256 | VirusTotal (`2026-12-27`) |
|---|---|---|---|---|
| Direct APK (historical `v1.0.0`) | `org.geoguard.direct` | `26,702,819` | `a1a98790b4274f2240ef416bcc3964595068a3c07d413665f731c2deb598aac5` | [0 / 64 (21:59 UTC)](https://www.virustotal.com/gui/file/a1a98790b4274f2240ef416bcc3964595068a3c07d413665f731c2deb598aac5) |

## What's New in v1.0.0

- **Local GPS Spoofing & Jamming Protection:** 12 real-time GNSS integrity checks (`I1-I12`, including `RaimFdeSolver` and tunnel detection), 3-model `IMM-EKF` filter fused with 50 Hz IMU, encrypted BlackBox incident log, and offline HMM road matching. Passing corrected positions to another navigator depends on that app and Android settings.
- **Built-in Offline Navigator (BETA):** Mapsforge `0.25.0` rendering (Canvas 2D, no OpenGL ES required), BRouter `v1.7.11` routing (MIT), local GeoNames FTS4 place search (`310,197` populated places, CC BY 4.0), and a 49-region Europe catalog (`28.35 GB` total) with resumable HTTP Range downloads.
- **Two Transparent Builds:**
  - `Direct` (`org.geoguard.direct`): manual update checks, voluntary USDT (TRC-20 / TON) support, and opt-out Firebase Analytics/Crashlytics (`AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped by `TelemetryPrivacyFilter`).
  - `Play` (`org.geoguard`): zero Firebase, Crashlytics, donations, self-update, or `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`.
- **Voice Alerts & UI:** 12 embedded `.opus` voice clips (EN, RU, UK; no microphone or TTS needed; ducks media via `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`; 180s default repeat or off / 60-900s; 45s cooldown), single-row mode switcher (`BETA` badge), 5 settings tabs, OLED `#000000`, High-Contrast, One UI, and Material You themes, and fast cold-start splash on Android 8-15.
- **Privacy Baseline:** Zero background Overpass requests, no root, and no `ACCESS_BACKGROUND_LOCATION`.

## Stabilization Fixes Included

- **Offline GeoNames asset fix (P0):** Resolved `.db` / `.db.gz` extraction in `GeoNamesWorldSearchEngine` so offline place search works reliably out of the box without `FileNotFoundException`.
- Blocked fallback coordinates from starting navigation without a live GPS fix or manual anchor (`NavigatorOriginResolver`), and added a cancel action.
- Restored `bridgeEnabled` and `autoCorrectLocation` independently when switching navigator mode (`NavigatorModeTransition`).
- Hardened the offline pack downloader (parallel-download guard, `Content-Length` and `Content-Range` verification, captive-portal HTML rejection, atomic file moves, and main-thread progress updates).
- Fixed Mapsforge camera reset on pan, atomic `.brf` writes, bottom-bar exit from navigator mode, and proportional 5-tab settings widths on `360dp` screens.

## Known Limitations

- The built-in navigator is in BETA (no live traffic, cameras/incidents, or full background turn-by-turn TTS).
- Live vehicle road check `T7` on the dual-flavor v1.0.0 build is still pending.
- The full Europe catalog (`28.35 GB`) exceeds free storage on compact phones; download only needed regions.
- Earlier December pre-navigator build `08915d44...` (`0 / 68` on `2026-12-25`) is historical only; refer to the `2026-12-27` VirusTotal links above for v1.0.0.
