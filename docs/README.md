<p align="center">
  <img src="../assets/geoguard_lockup_dark_2400x720.png" alt="NavLock for Android" width="420" />
</p>

<p align="center">
  <strong>Android GPS spoofing and jamming checks, plus a built-in offline navigator in testing (BETA).</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest"><strong>Download v1.1.3</strong></a> |
  <a href="https://navlock-app.github.io/">Website</a> |
  <a href="https://t.me/navlock_app">Telegram</a> |
  <a href="#download-and-verify-v112">Checksums</a> |
  <a href="#direct-vs-play-builds">Direct vs Play</a> |
  <a href="README.ru.md">Русская версия</a>
</p>

# NavLock for Android (Public Releases)

**NavLock for Android** warns you when raw GPS/GNSS readings jump suspiciously or degrade, with no root, ads, or accounts in the published `v1.1.3` release. Checking coordinates and sending a corrected position to another navigation app are separate settings (compatibility depends on the target app and Android settings). A built-in offline navigator is currently in testing (`BETA`) for trips without mobile internet.

> **Release status:** Current download is **NavLock 1.1.3** (`vc=8`). Updates install cleanly over previous builds without losing settings or offline maps. Occasional internet is needed for first launch and periodic app verification (30-day offline lease after each check).
>
> **Note:** NavLock for Android (package IDs `org.geoguard` and `org.geoguard.direct` kept for update compatibility) is proprietary, closed-source software. See [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Key Features

- **Separate checking and forwarding settings:** You can keep your usual navigation app and choose whether to only monitor GPS readings or also pass a corrected position through Android's standard mock location API. Some third-party apps reject mock locations.
- **Built-in offline navigator (in testing / BETA):** 49 downloadable European regions and 310,197 populated places (GeoNames) without mobile data or Google services. Runs on older phones like the Galaxy S5 (Canvas 2D, no OpenGL ES required).
- **Local signal checks, no cloud dependency:** 12 GNSS integrity checks, 50 Hz motion-sensor fusion, and offline road matching run directly on the device.
- **No root, no background location, no microphone:** 12 embedded `.opus` voice alerts report spoofing, jamming, and signal recovery without microphone access or cloud TTS.

## Download and Verify (v1.1.3)

Download the signed Direct APK (currently `v1.1.3`, displays NavLock on device) from [GitHub Releases (v1.1.3)](https://github.com/navlock-app/navlock-app.github.io/releases/latest) or directly via [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk). Announcements are also posted on [Telegram (@navlock_app)](https://t.me/navlock_app). Only the **Direct** edition is published on GitHub Releases; the Play edition is reserved for Google Play.

Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `versionCode 8`, built `2026-12-30`).

**Signing certificate SHA-256:**
```text
e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2
```

| Build | Package ID | Size (bytes) | SHA-256 Checksum | VirusTotal |
|---|---|---|---|---|
| Direct APK | `org.geoguard.direct` | `27,188,822` | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` | [0 / 64 (2026-12-31)](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |
| Play APK (Google Play only, not on GitHub Releases) | `org.geoguard` | `26,295,889` | `2e0e30fc6393410cc2235be16f33b37b5d878c60e81842b0968b8970f79a9829` | [0 / 61 (v1.0.0 history)](https://www.virustotal.com/gui/file/849cfb0c9a48bdb5018f59e29f718d52272ba99cf39353f06ee83210531a462d) |
| Play AAB (store bundle) | `org.geoguard` | `30,454,011` | `d750d0880e06cde32d77f608ea7f02beb0e14effc423e436c23b8d78e6a524a2` | Store upload only |

Verify the downloaded binary before installing:

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

**VirusTotal status:** Published Direct APK `v1.1.3 (vc=8)` was scanned on `2026-12-31` with `0 / 64` detections ([report](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7)). Play APK was not uploaded separately. Previous v1.0.0 APKs were scanned on `2026-12-27` (`0 / 64 (v1.0.0 history)` for Direct at `21:59 UTC`; `0 / 61 (v1.0.0 history)` for Play at `22:02 UTC`). The earlier pre-navigator December build (`GeoGuard-release.apk`, `4,252,292` bytes, SHA-256 `08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a`) separately scored `0 / 68` on `2026-12-25` ([historical report](https://www.virustotal.com/gui/file/08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a)).

## Direct vs Play Builds

| Feature | Direct (`org.geoguard.direct`) | Play (`org.geoguard`) |
|---|---|---|
| GPS spoofing & jamming checks | Included | Included |
| Built-in offline navigator (in testing / BETA) | Included | Included |
| Ads & user accounts (v1.1.3) | None | None |
| Telemetry (Firebase / Crashlytics) | Opt-out (`telemetryEnabled = true` by default; `AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped by `TelemetryPrivacyFilter`) | None |
| Voluntary support | USDT (TRC-20 / TON) | None |
| Manual update check | Included | Managed by store |
| Battery optimization exemption | `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Not requested |

## What's Inside

- **GPS Integrity Engine:** 12 real-time GNSS checks (`I1-I12`, including `RaimFdeSolver` and tunnel detection), 3-model `IMM-EKF` filter fused with 50 Hz IMU sensors, automatic car-mount calibration, offline HMM road matching, encrypted BlackBox incident log, and optional Android mock location forwarding.
- **Built-in Offline Navigator (in testing / BETA):** Mapsforge `0.25.0` rendering (Canvas 2D, runs on Adreno 330 / Galaxy S5), BRouter `v1.7.11` routing (`car`, `bicycle`, `pedestrian`), local GeoNames FTS4 search (`310,197` populated places, CC BY 4.0), and a 49-region Europe catalog (`28.35 GB` total) with resumable HTTP Range downloads and atomic file replacement.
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

- **Mock location restrictions:** Some third-party apps (such as taxi, delivery, or banking apps) restrict or flag Android's standard mock location setting. NavLock uses the official Android mock location API and does not bypass their rules; you can toggle it off manually in seconds whenever needed.
- **Offline navigator in testing (BETA):** Does not include live traffic, speed cameras/incidents, full background turn-by-turn TTS, or online geometry snapping.
- **Field road check `T7`:** A live vehicle drive on the dual-flavor `v1.1.3` build is still pending.
- **Full Europe pack storage:** All 49 regions combined (`28.35 GB` / `26.40 GiB`) exceed free `/data` space on older compact phones (for example, around `3.0 GB` remains on a Galaxy S5 after installing Ukraine + Moldova). Download only the regions you need.
- **Tested hardware:** Dual-flavor `v1.1.3` builds were verified on a physical Galaxy S5 and Android 11/15 emulators. Huawei HMS and microG are currently untested.
- **Updates:** `NavLock 1.1.3` installs in place over previous builds while preserving settings and downloaded maps.

## Voluntary Support

NavLock is currently free to use with no ads. Optional voluntary support (USDT only):

- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`

## Documentation & Support

- Website: [https://navlock-app.github.io/](https://navlock-app.github.io/)
- Telegram channel: [https://t.me/navlock_app](https://t.me/navlock_app)
- Russian documentation: [README.ru.md](README.ru.md)
- Historical v1.0.0 changelog: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Distribution terms: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)
- Bug reports: open an issue in this repository (include phone model and Android version; never post exact tracks or private identifiers).
