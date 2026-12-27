<p align="center">
  <img src="../assets/geoguard_lockup_dark_2400x720.png" alt="GeoGuard for Android" width="420" />
</p>

<p align="center">
  <strong>GPS spoofing and jamming protection for any Android navigation app, plus a built-in offline navigator (BETA).</strong>
</p>

<p align="center">
  <a href="https://github.com/geoguard-app/geoguard-app.github.io/releases/latest"><strong>Download v1.0.0</strong></a> |
  <a href="https://geoguard-app.github.io/">Website</a> |
  <a href="https://t.me/geoguard_app">Telegram</a> |
  <a href="#download-and-verify-v100">Checksums</a> |
  <a href="#direct-vs-play-builds">Direct vs Play</a> |
  <a href="README.ru.md">Русская версия</a>
</p>

# GeoGuard for Android (Public Releases)

**GeoGuard for Android** protects any Android navigation app from GPS spoofing and jamming without root, ads, or accounts. It validates raw GNSS readings locally on your phone, filters out impossible location jumps, and feeds a stabilized road position to your navigator while also offering a built-in offline navigator (BETA) for trips without mobile internet.

> **Note:** GeoGuard for Android (`org.geoguard` / `org.geoguard.direct`) is proprietary, closed-source software. This repository hosts only the official website, signed release binaries, SHA-256 checksums, release notes, and issue tracking (see [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)). It is not affiliated with any iOS apps sharing the name "GeoGuard".

## Why Drivers Use GeoGuard

- **Works with any Android navigator:** Keeps your existing maps and routes intact without forcing you to switch apps.
- **Built-in offline navigator (BETA):** Navigate across 49 European regions and 310,197 populated places with zero mobile data and no Google services. Runs smoothly even on older phones like the Galaxy S5 (Canvas 2D, no OpenGL ES required).
- **Local signal protection, zero cloud dependency:** 12 real-time GNSS integrity checks, 50 Hz motion-sensor fusion, and offline road matching run directly on the device.
- **No root, no background location, no microphone:** Built-in `.opus` voice alerts warn you about spoofing, jamming, and signal recovery without requesting microphone access or cloud TTS.

## Download and Verify (v1.0.0)

Download the signed Direct APK from [GitHub Releases (v1.0.0)](https://github.com/geoguard-app/geoguard-app.github.io/releases/latest) or directly via [app-direct-release.apk](https://github.com/geoguard-app/geoguard-app.github.io/releases/latest/download/app-direct-release.apk). Announcements are also posted on [Telegram (@geoguard_app)](https://t.me/geoguard_app). Only the **Direct** edition is published on GitHub Releases; the Play edition is reserved for Google Play.

Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `versionCode 1`, commit `9c07980`).

**Signing certificate SHA-256:**
```text
e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2
```

| Build | Package ID | Size (bytes) | SHA-256 Checksum | VirusTotal |
|---|---|---|---|---|
| Direct APK | `org.geoguard.direct` | `26,702,819` | `a1a98790b4274f2240ef416bcc3964595068a3c07d413665f731c2deb598aac5` | [0 / 64](https://www.virustotal.com/gui/file/a1a98790b4274f2240ef416bcc3964595068a3c07d413665f731c2deb598aac5) |
| Play APK (Google Play only, not on GitHub Releases) | `org.geoguard` | `25,816,974` | `849cfb0c9a48bdb5018f59e29f718d52272ba99cf39353f06ee83210531a462d` | [0 / 61](https://www.virustotal.com/gui/file/849cfb0c9a48bdb5018f59e29f718d52272ba99cf39353f06ee83210531a462d) |
| Play AAB (store bundle) | `org.geoguard` | `29,684,705` | `c4f56c4ee1b412a7e2e4347f8d2deb23b049a24b5de6a5c090461bc73dbeef30` | Store upload only |

Verify the downloaded binary before installing:

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

**VirusTotal status:** Both v1.0.0 APKs were scanned on `2026-12-27` with zero detections (`0 / 64` for Direct at `21:59 UTC`; `0 / 61` for Play at `22:02 UTC`). The earlier pre-navigator December build (`GeoGuard-release.apk`, `4,252,292` bytes, SHA-256 `08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a`) separately scored `0 / 68` on `2026-12-25` ([historical report](https://www.virustotal.com/gui/file/08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a)).

## Direct vs Play Builds

| Feature | Direct (`org.geoguard.direct`) | Play (`org.geoguard`) |
|---|---|---|
| GPS spoofing & jamming protection | Included | Included |
| Built-in offline navigator (BETA) | Included | Included |
| Ads & user accounts | None | None |
| Telemetry (Firebase / Crashlytics) | Opt-out (`telemetryEnabled = true` by default; `AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped by `TelemetryPrivacyFilter`) | None |
| Voluntary support | USDT (TRC-20 / TON) | None |
| Manual update check | Included | Managed by store |
| Battery optimization exemption | `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Not requested |

## What's Inside

- **GPS Integrity Engine:** 12 real-time GNSS checks (`I1-I12`, including `RaimFdeSolver` and tunnel detection), 3-model `IMM-EKF` filter fused with 50 Hz IMU sensors, automatic car-mount calibration, offline HMM road matching, encrypted BlackBox incident log, and Android mock location bridge.
- **Built-in Offline Navigator (BETA):** Mapsforge `0.25.0` rendering (Canvas 2D, runs on Adreno 330 / Galaxy S5), BRouter `v1.7.11` routing (`car`, `bicycle`, `pedestrian`), local GeoNames FTS4 search (`310,197` populated places, CC BY 4.0), and a 49-region Europe catalog (`28.35 GB` total) with resumable HTTP Range downloads and atomic file replacement.
- **Voice Alerts & Interface:** 12 embedded `.opus` voice clips (EN, RU, UK; zero microphone or TTS permissions; ducks media via `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`; 180s default repeat or off / 60-900s; 45s cooldown). Single-row mode toggle with `BETA` badge, 5 settings tabs, pure OLED `#000000`, High-Contrast, One UI, and Material You themes, plus fast cold-start splash on Android 8-15.

## Permissions

Exact coordinates and trip tracks stay on your device. `ACCESS_BACKGROUND_LOCATION` is never requested.

| Permission | Purpose |
|---|---|
| `ACCESS_FINE_LOCATION` | Reads raw GNSS satellite data while protection is active |
| `FOREGROUND_SERVICE_LOCATION` | Keeps the active protection filter running during a trip |
| `INTERNET` | Downloads offline map/road packs, loads visible OSM map tiles, checks Direct updates, and sends opt-out Direct telemetry (zero background Overpass requests) |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Direct build only (absent in Play) |
| `ACCESS_BACKGROUND_LOCATION` | Not requested |

## Honest Limitations

- **Mock location restrictions:** Some third-party apps (such as taxi, delivery, or banking apps) restrict or flag Android's standard mock location setting. GeoGuard uses the official Android mock location API and does not bypass their rules; you can toggle it off manually in seconds whenever needed.
- **BETA offline navigator:** Does not include live traffic, speed cameras/incidents, full background turn-by-turn TTS, or online geometry snapping.
- **Field road check `T7`:** A live vehicle drive on the new dual-flavor v1.0.0 build is still pending.
- **Full Europe pack storage:** All 49 regions combined (`28.35 GB` / `26.40 GiB`) exceed free `/data` space on older compact phones (for example, around `3.0 GB` remains on a Galaxy S5 after installing Ukraine + Moldova). Download only the regions you need.
- **Tested hardware:** Dual-flavor v1.0.0 builds were verified on a physical Galaxy S5 and Android 11/15 emulators. Huawei HMS and microG are currently untested.

## Voluntary Support

GeoGuard is free to use with no ads or subscriptions. Voluntary support (USDT only):

- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`

## Documentation & Support

- Website: [https://geoguard-app.github.io/](https://geoguard-app.github.io/)
- Telegram channel: [https://t.me/geoguard_app](https://t.me/geoguard_app)
- Russian documentation: [README.ru.md](README.ru.md)
- Detailed changelog: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Distribution terms: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)
- Bug reports: open an issue in this repository (include phone model and Android version; never post exact tracks or private identifiers).
