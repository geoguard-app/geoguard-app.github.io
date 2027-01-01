<p align="center">
  <img src="../assets/navlock_lockup_dark_2400x720.png" alt="NavLock for Android" width="380" />
</p>

<p align="center">
  <strong>Android GPS jump checks against phone motion sensors, plus a separate offline navigator in beta.</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk"><strong>Download APK v1.1.3</strong></a> ·
  <a href="https://navlock-app.github.io/why-wrong-city/">Why another city</a> ·
  <a href="https://navlock-app.github.io/check-with-navigator/">Check before a trip</a> ·
  <a href="https://navlock-app.github.io/security/">Security &amp; SHA-256</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.ru.md">Русский</a>
</p>

# NavLock for Android

NavLock compares incoming GPS coordinates with your phone's motion sensors on the device and warns when coordinates jump abruptly. It also includes a separate built-in offline navigator in beta (`BETA`). Version `1.1.3` (`versionCode 8`, Android 8.0-16) requires no root and has no ads or registration.

**Download the right file:** download **`app-direct-release.apk`** (`27,188,822` bytes) from [Releases (latest)](https://github.com/navlock-app/navlock-app.github.io/releases/latest). GitHub's auto-generated **"Source code (zip / tar.gz)"** archives contain only this public website, docs, and screenshots. The Android app source code is closed and proprietary.

**Use at work:** Drivers and couriers may use the official unmodified NavLock `1.1.3` app in paid rides and deliveries, and organizations may install it internally on company-managed devices. Resale, sublicensing, public redistribution, and bundling are not permitted. Third-party components keep their own licenses. Full text: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Real screenshots (`v1.1.3`)

<table>
  <tr>
    <td align="center" width="33%">
      <img src="../assets/screens/monitor-ru.webp" alt="NavLock 1.1.3 Monitor screen (Russian UI)" width="220" /><br />
      <sub>Monitor screen (RU UI): active check, mode toggle, profiles, Reset GPS, Start point.</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/step4-navigator-ru.webp" alt="NavLock 1.1.3 step 4 mock location screen (Russian UI)" width="220" /><br />
      <sub>Step 4 (RU UI): choose Developer options forwarding or skip for alerts only.</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/map-beta-en.webp" alt="NavLock 1.1.3 BETA offline map screen (English UI)" width="220" /><br />
      <sub>BETA offline map (EN UI): manual region download, search, and profiles.</sub>
    </td>
  </tr>
</table>

## Modes and setup

1. **Alerts only:** skip Developer options on step 4. NavLock monitors motion sensors and warns with sound and notifications.
2. **With your usual navigator:** enable forwarding separately through Android Developer options (`Select mock location app` -> `NavLock`). Test while parked first: some taxi, delivery, and banking apps restrict Android mock locations.
3. **Built-in offline navigator (`BETA`):** switch the top toggle to the arrow icon and download only the needed region map over Wi-Fi. Developer options are not required. No live traffic, speed cameras, or incidents in beta.

**How to stop and restore normal GPS:** tap **Stop** in NavLock (or its notification), then open **Android Settings -> Developer options -> Select mock location app -> None**.

## Download and verify (`v1.1.3`)

| Field | Published Direct APK (`v1.1.3`) |
|---|---|
| Direct download | [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk) |
| Package ID (kept for updates) | `org.geoguard.direct` |
| Size | `27,188,822` bytes (`25.93 MiB`) |
| File SHA-256 | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` |
| Signing cert SHA-256 | `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2` |
| VirusTotal (`2026-12-31`) | [0 / 64 detections](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

Only the Direct edition APK is published here. The Google Play edition (`org.geoguard`) is not published on Google Play.

## Quick answers

<details>
<summary>Does NavLock work completely without internet?</summary>
<p>Occasional internet is needed for the first launch and periodic static access-rules verification (<code>policy.json</code>, up to 30 days offline after each check). Offline maps must be downloaded before leaving coverage.</p>
</details>

<details>
<summary>What if a banking, taxi, or delivery app refuses mock location?</summary>
<p>Tap <strong>Pause maps</strong> to keep jump alerts while pausing forwarding, or tap <strong>Stop</strong> and select <strong>None</strong> in Developer options. NavLock does not bypass third-party app rules.</p>
</details>

<details>
<summary>What leaves the device?</summary>
<p>Recorded tracks stay on the phone. <code>ACCESS_BACKGROUND_LOCATION</code> and microphone access are never requested. Direct <code>1.1.3</code> includes opt-out Firebase Analytics and Crashlytics (Settings -> System; advertising ID removed; coordinates, SSID, BSSID, and MAC stripped). See the <a href="https://navlock-app.github.io/privacy.html">Privacy Policy</a>.</p>
</details>

<details>
<summary>What are the known limits in v1.1.3?</summary>
<p>Sensor estimation drifts during long satellite outages, so always follow road signs. Live road drive check (<code>T7</code>), Huawei HMS, and microG are not tested on <code>v1.1.3</code> yet. All 49 European catalog regions total <code>28.35 GB</code>; download only needed countries.</p>
</details>

## Guides, community, and support

- Website: [English](https://navlock-app.github.io/) · [Українська](https://navlock-app.github.io/uk/) · [Русский](https://navlock-app.github.io/ru/)
- Guides: [Why another city](https://navlock-app.github.io/why-wrong-city/) · [Check with your navigator](https://navlock-app.github.io/check-with-navigator/) · [Security & verification](https://navlock-app.github.io/security/)
- Discussion: [4PDA forum thread](https://4pda.to/forum/index.php?showtopic=1133158) · [Telegram (@navlock_app)](https://t.me/navlock_app) · [GitHub Issues](https://github.com/navlock-app/navlock-app.github.io/issues) (include phone model and Android version; never post exact tracks)
- Historical `v1.0.0` notes: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- License & terms: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)

Optional voluntary support (USDT only; verify the network before sending):
- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`
