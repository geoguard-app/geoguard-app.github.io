<p align="center">
  <img src="../assets/navlock_lockup_dark_2400x720.png" alt="NavLock для Android" width="380" />
</p>

<p align="center">
  <strong>Перевірка стрибків GPS за датчиками руху на Android і окремий офлайн-навігатор у режимі бета.</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk"><strong>Завантажити APK v1.1.3</strong></a> ·
  <a href="https://navlock-app.github.io/uk/why-wrong-city/">Чому інше місто</a> ·
  <a href="https://navlock-app.github.io/uk/check-with-navigator/">Перевірка до поїздки</a> ·
  <a href="https://navlock-app.github.io/uk/security/">Безпека і SHA-256</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.md">English</a>
</p>

# NavLock для Android

NavLock звіряє вхідні координати GPS із датчиками руху телефона безпосередньо на пристрої й попереджає про різкі стрибки. Окремо вбудований офлайн-навігатор (`BETA`). Випуск `1.1.3` (`versionCode 8`, Android 8.0-16) працює без root, реклами та реєстрації.

**Який файл завантажувати:** беріть **`app-direct-release.apk`** (`27 188 822` байтів) у [Releases (latest)](https://github.com/navlock-app/navlock-app.github.io/releases/latest). Автоматичні архіви GitHub **«Source code (zip / tar.gz)»** містять лише цей публічний сайт, документи та знімки екрана. Вихідний код Android-застосунку закритий.

**Використання на роботі:** Водії та кур’єри можуть користуватися NavLock на роботі. Організації можуть встановлювати застосунок на службові телефони для внутрішнього використання. Перепродаж і вбудовування в інші продукти не дозволені. Сторонні компоненти регулюються власними ліцензіями. Повний текст: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Реальні знімки (`v1.1.3`)

<table>
  <tr>
    <td align="center" width="33%">
      <img src="../assets/screens/monitor-ru.webp" alt="Екран Монітор NavLock 1.1.3 (російський інтерфейс)" width="220" /><br />
      <sub>Монітор (рос. інтерфейс): активна перевірка, перемикач режимів, профілі, скидання GPS.</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/step4-navigator-ru.webp" alt="Крок 4 NavLock 1.1.3 (російський інтерфейс)" width="220" /><br />
      <sub>Крок 4 (рос. інтерфейс): параметри розробника або пропуск (лише попередження).</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/map-beta-en.webp" alt="Вкладка карти БЕТА NavLock 1.1.3 (англ. інтерфейс)" width="220" /><br />
      <sub>Офлайн-карта БЕТА (англ. інтерфейс): завантаження регіону, пошук і профілі руху.</sub>
    </td>
  </tr>
</table>

## Вибір режиму та налаштування

1. **Лише попередження:** пропустіть крок 4 майстра. NavLock стежить за датчиками й попереджає звуком та сповіщенням.
2. **Разом зі звичним навігатором:** передача відфільтрованої точки вмикається окремо через параметри розробника Android (`Застосунок для імітації місцеположення` -> `NavLock`). Спершу перевірте на зупинці: частина застосунків таксі, доставки та банків обмежує цей режим.
3. **Вбудований офлайн-навігатор (`BETA`):** перемкніть верхній перемикач на стрілку й заздалегідь завантажте потрібний регіон через Wi-Fi. Меню розробника не потрібне. Заторів, камер і ДТП у бета-режимі немає.

**Як зупинити та повернути звичайний GPS:** натисніть **Стоп** у NavLock (або в шторці сповіщень), потім відкрийте **Налаштування Android -> Для розробників -> Застосунок для імітації місцеположення -> Немає**.

## Завантажити та перевірити (`v1.1.3`)

| Параметр | Опублікований Direct APK (`v1.1.3`) |
|---|---|
| Пряме посилання | [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk) |
| Ідентифікатор пакета (для оновлень) | `org.geoguard.direct` |
| Розмір | `27 188 822` байтів (`25,93 МіБ`) |
| SHA-256 файлу | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` |
| SHA-256 сертифіката підпису | `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2` |
| VirusTotal (`2026-12-31`) | [0 / 64 спрацювань](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

На GitHub Releases публікується лише збірка Direct APK. Версія для Google Play (`org.geoguard`) у магазині не опублікована.

## Часті питання

<details>
<summary>Чи працює NavLock повністю без інтернету?</summary>
<p>Для першого запуску та рідкісної перевірки статичних правил доступу (<code>policy.json</code>) іноді потрібен інтернет (до 30 днів без мережі після перевірки). Офлайн-карти завантажуються заздалегідь.</p>
</details>

<details>
<summary>Що робити, якщо банк, таксі або доставка відмовляються працювати?</summary>
<p>Натисніть <strong>Пауза карт</strong>, щоб залишити попередження про стрибки, або натисніть <strong>Стоп</strong> і оберіть <strong>Немає</strong> в меню «Для розробників». NavLock не обходить перевірки інших застосунків.</p>
</details>

<details>
<summary>Які дані надсилаються з телефона?</summary>
<p>Записані треки залишаються на пристрої. Мікрофон і фонова геолокація (<code>ACCESS_BACKGROUND_LOCATION</code>) не запитуються. У Direct <code>1.1.3</code> за замовчуванням увімкнена діагностика Firebase Analytics і Crashlytics, яку можна вимкнути (Налаштування -> Система; рекламний ID видалено; координати, SSID, BSSID та MAC вилучаються). Докладніше: <a href="https://navlock-app.github.io/uk/privacy/">Політика конфіденційності</a>.</p>
</details>

<details>
<summary>Які обмеження відомі у v1.1.3?</summary>
<p>За тривалої відсутності супутникового сигналу інерціальний розрахунок накопичує похибку, завжди орієнтуйтеся на знаки. Живий дорожній заїзд (<code>T7</code>), Huawei HMS і microG на <code>v1.1.3</code> ще не перевірялись. Усі 49 регіонів Європи займають <code>28,35 ГБ</code>; завантажуйте лише потрібні країни.</p>
</details>

## Інструкції, форум і підтримка

- Сайт: [Українська](https://navlock-app.github.io/uk/) · [Русский](https://navlock-app.github.io/ru/) · [English](https://navlock-app.github.io/)
- Інструкції: [Чому інше місто](https://navlock-app.github.io/uk/why-wrong-city/) · [Перевірка зі своїм навігатором](https://navlock-app.github.io/uk/check-with-navigator/) · [Безпека і перевірка](https://navlock-app.github.io/uk/security/)
- Спільнота: [Тема на 4PDA](https://4pda.to/forum/index.php?showtopic=1133158) · [Telegram (@navlock_app)](https://t.me/navlock_app) · [GitHub Issues](https://github.com/navlock-app/navlock-app.github.io/issues) (вкажіть модель і версію Android; не публікуйте точні треки)
- Архівні примітки `v1.0.0`: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Умови розповсюдження: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)

Добровільна підтримка (лише USDT; перевірте мережу перед переказом):
- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`
