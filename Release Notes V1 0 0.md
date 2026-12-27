# GeoGuard v1.0.0 (Feature Freeze)

First public release of **GeoGuard for Android** (`org.geoguard.direct` and `org.geoguard`) for Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `compileSdk 36`).

GeoGuard protects any Android navigation app from GPS spoofing and jamming without root or ads, and introduces a built-in offline navigator (BETA) that runs even on older Android hardware.

## Release Artifacts

Signing certificate SHA-256: `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2`

| Build | Package | Size (bytes) | SHA-256 |
| --- | --- | --- | --- |
| Direct APK | `org.geoguard.direct` | `26,702,819` | `43cd1c45cde885d81b8a4b1959e1d742e1a950581c106aa351438e3ab156053c` |
| Play APK | `org.geoguard` | `25,816,974` | `bf939d737ea39f1ca0e38d5e180dd051e1c7efadd61a0aeeb64d6f4648a37601` |
| Play AAB | `org.geoguard` | `29,683,205` | `d8dc264714a299bef2f5418b04fde64590a4f7dec02fdca446451b9f8afa62db` |

## What's New in v1.0.0

* **Local GPS Spoofing & Jamming Protection:** 12 real-time GNSS integrity checks (`I1-I12`, including `RaimFdeSolver` and tunnel detection), 3-model `IMM-EKF` filter fused with 50 Hz IMU, encrypted BlackBox incident log, and offline HMM road matching for any Android navigator.
* **Built-in Offline Navigator (BETA):** Mapsforge `0.25.0` rendering (Canvas 2D, no OpenGL ES required), BRouter `v1.7.11` routing (MIT), local GeoNames FTS4 place search (`310,197` populated places, CC BY 4.0), and a 49-region Europe catalog (`28.35 GB` total) with resumable HTTP Range downloads.
* **Two Transparent Builds:**
  * `Direct` (`org.geoguard.direct`): manual update checks, voluntary USDT (TON / TRC-20) support, and opt-out Firebase Analytics/Crashlytics (`AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped by `TelemetryPrivacyFilter`).
  * `Play` (`org.geoguard`): zero Firebase, Crashlytics, donations, self-update, or `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`.
* **Voice Alerts & UI:** 12 embedded `.opus` voice clips (EN, RU, UK; no microphone or TTS needed; ducks media via `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`; 180s default repeat or off / 60-900s; 45s cooldown), single-row mode switcher (`BETA` badge), 5 settings tabs, OLED `#000000`, High-Contrast, One UI, and Material You themes, and fast cold-start splash on Android 8-15.
* **Privacy Baseline:** Zero background Overpass requests, no root, and no `ACCESS_BACKGROUND_LOCATION`.

## Stabilization Fixes Included

* Blocked fallback coordinates from starting navigation without a live GPS fix or manual anchor (`NavigatorOriginResolver`), and added a cancel action.
* Restored `bridgeEnabled` and `autoCorrectLocation` independently when switching navigator mode (`NavigatorModeTransition`).
* Hardened the offline pack downloader (parallel-download guard, `Content-Length` and `Content-Range` verification, captive-portal HTML rejection, atomic file moves, and main-thread progress updates).
* Fixed Mapsforge camera reset on pan, atomic `.brf` writes, bottom-bar exit from navigator mode, and proportional 5-tab settings widths on `360dp` screens.

## Known Limitations

* The built-in navigator is in BETA (no live traffic, cameras/incidents, or full background turn-by-turn TTS).
* Live vehicle road check `T7` on the dual-flavor Feature Freeze build is still pending.
* The full Europe catalog (`28.35 GB`) exceeds free storage on compact phones.
* Scan the new Direct and Play APKs separately on VirusTotal before uploading to Releases (the earlier `0 / 68` result applies only to the Dec 24 pre-navigator build `08915d44...`).
