&lt;p align=&quot;center&quot;&gt;
  &lt;img src=&quot;assets/geoguard_lockup_dark_2400x720.png&quot; alt=&quot;GeoGuard for Android&quot; width=&quot;420&quot; /&gt;
&lt;/p&gt;

&lt;p align=&quot;center&quot;&gt;
  &lt;strong&gt;Free GPS spoofing and jamming protection for any Android navigation app, plus a built-in offline navigator (BETA).&lt;/strong&gt;
&lt;/p&gt;

&lt;p align=&quot;center&quot;&gt;
  &lt;a href=&quot;https://github.com/geoguard-app/geoguard-app.github.io/releases/latest&quot;&gt;&lt;strong&gt;Download v1.0.0 (APK)&lt;/strong&gt;&lt;/a&gt; |
  &lt;a href=&quot;#download-and-verify-v100-feature-freeze&quot;&gt;Checksums&lt;/a&gt; |
  &lt;a href=&quot;#direct-vs-play-builds&quot;&gt;Direct vs Play&lt;/a&gt; |
  &lt;a href=&quot;#whats-inside&quot;&gt;What&#39;s Inside&lt;/a&gt; |
  &lt;a href=&quot;#permissions&quot;&gt;Permissions&lt;/a&gt; |
  &lt;a href=&quot;README.ru.md&quot;&gt;Русская версия&lt;/a&gt;
&lt;/p&gt;

# GeoGuard for Android (Public Releases)

**GeoGuard for Android** protects any Android navigation app from GPS spoofing and jamming without root, ads, or accounts. It validates raw GNSS readings locally on your phone, filters out impossible location jumps, and feeds a stabilized road position to your navigator while also offering a built-in offline navigator (BETA) for trips without mobile internet.

> **Note:** GeoGuard for Android (`org.geoguard` / `org.geoguard.direct`) is an independent Android navigation utility and is not affiliated with any iOS apps sharing the name "GeoGuard" on the Apple App Store.

This repository publishes signed release builds, SHA-256 checksums, release notes, and issue tracking. GeoGuard is proprietary software; the source code is kept in a private repository (see [PROPRIETARY\_NOTICE.md](https://www.google.com/search?q=PROPRIETARY_NOTICE.md)).

## Why Drivers Use GeoGuard

* **Works with any Android navigator:** Keeps your existing maps and routes intact without forcing you to switch apps.
* **Built-in offline navigator (BETA):** Navigate across 49 European regions and 310,197 populated places with zero mobile data and no Google services. Runs smoothly even on older phones like the Galaxy S5 (Canvas 2D, no OpenGL ES required).
* **Local signal protection, zero cloud dependency:** 12 real-time GNSS integrity checks, 50 Hz motion-sensor fusion, and offline road matching run directly on the device.
* **No root, no background location, no microphone:** Built-in `.opus` voice alerts warn you about spoofing, jamming, and signal recovery without requesting microphone access or cloud TTS.

## Download and Verify (v1.0.0 Feature Freeze)

Download the latest signed APK from **[GitHub Releases (v1.0.0)](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fgeoguard-app%2Fgeoguard-app.github.io%2Freleases%2Flatest)**.

Supports Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `versionCode 1`).

**Signing certificate SHA-256:**

```text
e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2
```

| Build | Package ID | Size (bytes) | SHA-256 Checksum |
| --- | --- | --- | --- |
| Direct APK | `org.geoguard.direct` | `26,702,819` | `43cd1c45cde885d81b8a4b1959e1d742e1a950581c106aa351438e3ab156053c` |
| Play APK | `org.geoguard` | `25,816,974` | `bf939d737ea39f1ca0e38d5e180dd051e1c7efadd61a0aeeb64d6f4648a37601` |
| Play AAB | `org.geoguard` | `29,683,205` | `d8dc264714a299bef2f5418b04fde64590a4f7dec02fdca446451b9f8afa62db` |

Verify the downloaded binary before installing:

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

**VirusTotal status:** The earlier pre-navigator December build (`GeoGuard-release.apk`, `4,252,292` bytes, SHA-256 `08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a`) scored `0 / 68` on VirusTotal on `2026-12-25` ([view report](https://www.virustotal.com/gui/file/08915d44e76fbf1d5d01ba77f0638c8c2dabdc3a87c9b1571485e579ac55516a)). The new `Direct` and `Play` binaries above are scanned separately before publishing to Releases.

## Direct vs Play Builds

Choose the build that fits your privacy and update preferences:

| Feature | Direct (`org.geoguard.direct`) | Play (`org.geoguard`) |
| --- | --- | --- |
| GPS spoofing & jamming protection | Included | Included |
| Built-in offline navigator (BETA) | Included | Included |
| Ads & user accounts | None | None |
| Telemetry (Firebase / Crashlytics) | Opt-out (`telemetryEnabled = true` by default; `AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped by `TelemetryPrivacyFilter`) | None |
| Voluntary support | USDT (TON / TRC-20) only | None |
| Manual update check | Included | Managed by store |
| Battery optimization exemption | `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Not requested |

## What's Inside

* **GPS Integrity Engine:** 12 real-time GNSS checks (`I1-I12`, including `RaimFdeSolver` and tunnel detection), 3-model `IMM-EKF` filter fused with 50 Hz IMU sensors, automatic car-mount calibration, offline HMM road matching, encrypted incident log/BlackBox, and Android mock location bridge.
* **Built-in Offline Navigator (BETA):** Mapsforge `0.25.0` rendering (Canvas 2D, runs on Adreno 330 / Galaxy S5), BRouter `v1.7.11` routing (`car`, `bicycle`, `pedestrian`), local GeoNames FTS4 search (`310,197` populated places, CC BY 4.0), and a 49-region Europe catalog (`28.35 GB` total) with resumable HTTP Range downloads and atomic file replacement.
* **Voice Alerts & Interface:** 12 embedded `.opus` voice clips (EN, RU, UK; zero microphone or TTS permissions; ducks media via `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`; 180s default repeat or off / 60-900s; 45s cooldown). Single-row mode toggle with `BETA` badge, 5 settings tabs, pure OLED `#000000`, High-Contrast, One UI, and Material You themes, plus fast cold-start splash on Android 8-15.

## Permissions

Exact coordinates and trip tracks stay on your device. `ACCESS_BACKGROUND_LOCATION` is never requested.

| Permission | Purpose |
| --- | --- |
| `ACCESS_FINE_LOCATION` | Reads raw GNSS satellite data while protection is active |
| `FOREGROUND_SERVICE_LOCATION` | Keeps the active protection filter running during a trip |
| `INTERNET` | Downloads offline map/road packs, loads visible OSM map tiles, checks Direct updates, and sends opt-out Direct telemetry (zero background Overpass requests) |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Direct build only (absent in Play) |
| `ACCESS_BACKGROUND_LOCATION` | Not requested |

## Honest Limitations

* **Mock location restrictions:** Some third-party apps (such as taxi, delivery, or banking apps) restrict or flag Android's standard mock location setting. GeoGuard uses the official Android mock location API and does not bypass their rules; you can toggle it off manually in seconds whenever needed.
* **BETA offline navigator:** Does not include live traffic, speed cameras/incidents, full background turn-by-turn TTS, or online geometry snapping.
* **Field road check `T7`:** A live vehicle drive on the new dual-flavor Feature Freeze build is still pending.
* **Full Europe pack storage:** All 49 regions combined (`28.35 GB` / `26.40 GiB`) exceed free `/data` space on older compact phones (for example, around `3.0 GB` remains on a Galaxy S5 after installing Ukraine + Moldova). Download only the regions you need.
* **Tested hardware:** Dual-flavor Feature Freeze builds were verified on a physical Galaxy S5 and an Android 15 emulator. The earlier pre-navigator build was also verified on a Vanzo Soldier (Android 8.0) and highway runs on a Galaxy M31. Huawei HMS and microG are currently untested.

## Documentation & Support

* Russian documentation: [README.ru.md](README.ru.md)
* Detailed changelog: [RELEASE\_NOTES\_v1.0.0.md](https://www.google.com/search?q=RELEASE_NOTES_v1.0.0.md)
* Distribution terms: [PROPRIETARY\_NOTICE.md](https://www.google.com/search?q=PROPRIETARY_NOTICE.md)
* Bug reports: open an issue in this repository (include your phone model and Android version).
