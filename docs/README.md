<p align="center">
  <img src="../assets/navlock_lockup_dark_2400x720.png" alt="NavLock for Android" width="420" />
</p>

<p align="center">
  <strong>Android GPS spoofing checks that compare satellite jumps against phone motion, plus a built-in offline navigator (BETA).</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest"><strong>Download v1.1.3</strong></a> |
  <a href="https://navlock-app.github.io/">Website</a> |
  <a href="https://t.me/navlock_app">Telegram</a> |
  <a href="#download-and-verify">Checksums</a> |
  <a href="#guides-and-docs">Guides</a> |
  <a href="README.ru.md">Русская версия</a>
</p>

# NavLock for Android (Public Site and Releases)

**NavLock for Android** helps protect your navigation from GPS spoofing and sudden coordinate jumps. It checks satellite readings against your phone's motion sensors locally on the device, with no root, ads, or registration in `v1.1.3`. Checking coordinates and sending a filtered position to another navigation app are separate settings. A built-in offline navigator is in testing (`BETA`) for trips without mobile internet.

> **Current release:** **NavLock 1.1.3** (`versionCode 8`, Android 8.0 to 16). Updates install cleanly over previous builds while keeping settings and offline maps. Occasional internet is needed for first launch and periodic access-rules verification (up to 30 days offline after each check).
>
> **Important:** This public repository hosts only the website, documentation, and release metadata. Android source code is closed and not stored here. GitHub automatically attaches a snapshot of this website repository as "Source code" on each Release page. Technical Android package IDs (`org.geoguard.direct`, `org.geoguard`) are preserved solely for update compatibility. See [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Key Features

- **Separate checking and forwarding:** You can monitor suspicious GPS jumps only, or separately pass a filtered position to another map app through Android's standard mock location API. Some taxi, delivery, and banking apps restrict mock locations; NavLock does not bypass their rules.
- **On-device signal checks:** 12 GNSS integrity checks, 50 Hz motion-sensor fusion, and offline road matching run directly on the phone without cloud processing.
- **Built-in offline navigator (BETA):** Downloadable map and routing packs (49 European regions catalog, `28.35 GB` total; download only what you need) plus local GeoNames place search (`310,197` populated places). Works on older phones like the Galaxy S5 (Canvas 2D, no OpenGL ES required).
- **No root, no background location, no microphone:** 12 embedded `.opus` voice alerts (EN, RU, UK) report signal anomalies without microphone access or cloud TTS.

<a id="download-and-verify"></a>
## Download and Verify (v1.1.3)

Only the **Direct** edition APK is published on GitHub Releases. Download the signed `app-direct-release.apk` from [GitHub Releases (latest)](https://github.com/navlock-app/navlock-app.github.io/releases/latest) or directly via [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk). Announcements are posted in [Telegram (@navlock_app)](https://t.me/navlock_app).

Android 8.0 through 16 (`minSdk 26`, `targetSdk 36`, `versionCode 8`).

| Field | Published Direct APK (`v1.1.3`) |
|---|---|
| Android package ID | `org.geoguard.direct` |
| Size | `27,188,822` bytes |
| File SHA-256 | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` |
| Signing certificate SHA-256 | `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2` |
| VirusTotal (`2026-12-31`) | [0 / 64 detections](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |

Verify the downloaded file before installing:

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

Automated VirusTotal scans do not guarantee absolute safety; always match both SHA-256 digests above. A separate Google Play edition (`org.geoguard`, without Firebase/Crashlytics, self-update, donation UI, or battery-optimization exemption request) is not yet published on Google Play.

## Permissions and Privacy

Exact coordinates and trip tracks stay on your device. `ACCESS_BACKGROUND_LOCATION` is never requested.

| Permission | Purpose |
|---|---|
| `ACCESS_FINE_LOCATION` | Reads raw GNSS satellite measurements while protection is active |
| `FOREGROUND_SERVICE_LOCATION` | Keeps the active service running during a trip |
| `INTERNET` | Downloads selected map packs, visible OSM map tiles, Direct update checks, static `policy.json`, and opt-out Direct diagnostics (Firebase Analytics/Crashlytics; `AD_ID` removed; coordinates, SSID, BSSID, and MAC stripped) |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Direct build only |
| `ACCESS_BACKGROUND_LOCATION` | Not requested |

Full details: [Privacy Policy](https://navlock-app.github.io/privacy.html) (also in [Russian](https://navlock-app.github.io/ru/privacy/) and [Ukrainian](https://navlock-app.github.io/uk/privacy/)).

## Honest Limitations

- **Mock location restrictions:** Some third-party apps (taxi, delivery, banking) restrict or flag Android's standard mock location mode. NavLock does not bypass those policies.
- **No unconditional accuracy guarantee:** A filtered position can still be wrong during long signal loss or heavy interference. Always follow road signs and traffic conditions.
- **Offline navigator in testing (BETA):** No live traffic, speed cameras/incidents, full background turn-by-turn TTS, or online geometry snapping.
- **Field road check:** A full live drive check (`T7`) on `v1.1.3` is still pending.
- **Coverage gaps and storage:** Download only needed regions; all 49 European catalog regions total `28.35 GB` (`26.40 GiB`), which exceeds free space on compact phones.

<a id="guides-and-docs"></a>
## Guides, Links, and Support

- Website: [English](https://navlock-app.github.io/) | [Українська](https://navlock-app.github.io/uk/) | [Русский](https://navlock-app.github.io/ru/)
- Why your navigator shows another city: [EN](https://navlock-app.github.io/why-wrong-city/) | [UK](https://navlock-app.github.io/uk/why-wrong-city/) | [RU](https://navlock-app.github.io/ru/why-wrong-city/)
- How to test NavLock with your navigator before a trip: [EN](https://navlock-app.github.io/check-with-navigator/) | [UK](https://navlock-app.github.io/uk/check-with-navigator/) | [RU](https://navlock-app.github.io/ru/check-with-navigator/)
- Security and verification: [EN](https://navlock-app.github.io/security/) | [UK](https://navlock-app.github.io/uk/security/) | [RU](https://navlock-app.github.io/ru/security/)
- Telegram channel: [https://t.me/navlock_app](https://t.me/navlock_app)
- Bug reports: [GitHub Issues](https://github.com/navlock-app/navlock-app.github.io/issues) (include phone model and Android version; never post exact tracks or private identifiers)
- Historical `v1.0.0` archive notes: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Distribution terms: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)

Optional voluntary support (USDT only; see `PROPRIETARY_NOTICE.md` for current license terms):
- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`
