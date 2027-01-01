<p align="center">
  <img src="../assets/navlock_lockup_dark_2400x720.png" alt="NavLock для Android" width="380" />
</p>

<p align="center">
  <strong>Проверка скачков GPS по датчикам движения на Android и отдельный офлайн-навигатор в режиме бета.</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk"><strong>Скачать APK v1.1.3</strong></a> ·
  <a href="https://navlock-app.github.io/ru/why-wrong-city/">Почему другой город</a> ·
  <a href="https://navlock-app.github.io/ru/check-with-navigator/">Проверка до поездки</a> ·
  <a href="https://navlock-app.github.io/ru/security/">Безопасность и SHA-256</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.md">English</a>
</p>

# NavLock для Android

NavLock сверяет входящие координаты GPS с датчиками движения телефона прямо на устройстве и предупреждает о резких скачках. Отдельно встроен офлайн-навигатор (`BETA`). Выпуск `1.1.3` (`versionCode 8`, Android 8.0-16) работает без root, рекламы и регистрации.

**Какой файл скачивать:** берите **`app-direct-release.apk`** (`27 188 822` байт) в [Releases (latest)](https://github.com/navlock-app/navlock-app.github.io/releases/latest). Автоматические архивы GitHub **«Source code (zip / tar.gz)»** содержат только этот публичный сайт, документы и снимки экрана. Исходный код Android-приложения закрыт.

**Использование в работе:** Водители и курьеры могут пользоваться NavLock на работе. Организации могут устанавливать приложение на служебные телефоны для внутреннего использования. Перепродажа и встраивание в другие продукты не разрешены. Сторонние компоненты регулируются своими лицензиями. Полный текст: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Реальные снимки (`v1.1.3`)

<table>
  <tr>
    <td align="center" width="33%">
      <img src="../assets/screens/monitor-ru.webp" alt="Экран Монитор NavLock 1.1.3" width="220" /><br />
      <sub>Монитор: активная проверка, тумблер режимов, профили, Сброс GPS и Точка старта.</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/step4-navigator-ru.webp" alt="Шаг 4 NavLock 1.1.3: подключение к другим картам" width="220" /><br />
      <sub>Шаг 4: подключение в параметрах разработчика или пропуск (только предупреждения).</sub>
    </td>
    <td align="center" width="33%">
      <img src="../assets/screens/map-beta-en.webp" alt="Вкладка карты БЕТА NavLock 1.1.3 (EN)" width="220" /><br />
      <sub>Офлайн-карта БЕТА (англ. интерфейс): выбор региона, поиск и профили движения.</sub>
    </td>
  </tr>
</table>

## Выбор режима и настройка

1. **Только предупреждения:** пропустите шаг 4 мастера. NavLock следит за датчиками и предупреждает звуком и уведомлением.
2. **Вместе с привычным навигатором:** передача отфильтрованной точки включается отдельно через параметры разработчика Android (`Приложение для фиктивных местоположений` -> `NavLock`). Сначала проверьте на стоянке: часть приложений такси, доставки и банков ограничивает такой режим.
3. **Встроенный офлайн-навигатор (`BETA`):** переключите верхний тумблер на стрелку и заранее скачайте нужный регион по Wi-Fi. Меню разработчика не нужно. Пробок, камер и ДТП в бета-режиме нет.

**Как остановить и вернуть обычный GPS:** нажмите **Стоп** в NavLock (или в шторке уведомлений), затем откройте **Настройки Android -> Для разработчиков -> Приложение для фиктивных местоположений -> Нет**.

## Скачать и проверить (`v1.1.3`)

| Параметр | Опубликованный Direct APK (`v1.1.3`) |
|---|---|
| Прямая ссылка | [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk) |
| Идентификатор пакета (для обновлений) | `org.geoguard.direct` |
| Размер | `27 188 822` байт (`25,93 МиБ`) |
| SHA-256 файла | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` |
| SHA-256 сертификата подписи | `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2` |
| VirusTotal (`2026-12-31`) | [0 / 64 срабатываний](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

На GitHub Releases публикуется только сборка Direct APK. Версия для Google Play (`org.geoguard`) в магазине не опубликована.

## Частые вопросы

<details>
<summary>Работает ли NavLock полностью без интернета?</summary>
<p>Для первого запуска и редкой проверки статичных правил доступа (<code>policy.json</code>) иногда нужен интернет (до 30 дней без сети после проверки). Офлайн-карты скачиваются заранее.</p>
</details>

<details>
<summary>Что делать, если банк, такси или доставка отказываются работать?</summary>
<p>Нажмите <strong>Пауза карт</strong>, чтобы оставить оповещения о скачках, либо нажмите <strong>Стоп</strong> и выберите <strong>Нет</strong> в меню «Для разработчиков». NavLock не обходит проверки других приложений.</p>
</details>

<details>
<summary>Какие данные уходят с телефона?</summary>
<p>Записанные треки остаются на устройстве. Микрофон и фоновая геолокация (<code>ACCESS_BACKGROUND_LOCATION</code>) не запрашиваются. В Direct <code>1.1.3</code> по умолчанию включена отключаемая диагностика Firebase Analytics и Crashlytics (Настройки -> Система; рекламный ID удалён; координаты, SSID, BSSID и MAC вырезаются). Подробнее: <a href="https://navlock-app.github.io/ru/privacy/">Политика конфиденциальности</a>.</p>
</details>

<details>
<summary>Какие ограничения известны в v1.1.3?</summary>
<p>При долгом пропадании спутникового сигнала инерциальный расчёт накапливает ошибку, всегда ориентируйтесь на знаки. Живой дорожный заезд (<code>T7</code>), Huawei HMS и microG на <code>v1.1.3</code> ещё не проверялись. Все 49 регионов Европы занимают <code>28,35 ГБ</code>; скачивайте только нужные страны.</p>
</details>

## Инструкции, форум и поддержка

- Сайт: [Русский](https://navlock-app.github.io/ru/) · [Українська](https://navlock-app.github.io/uk/) · [English](https://navlock-app.github.io/)
- Инструкции: [Почему другой город](https://navlock-app.github.io/ru/why-wrong-city/) · [Проверка со своим навигатором](https://navlock-app.github.io/ru/check-with-navigator/) · [Безопасность и проверка](https://navlock-app.github.io/ru/security/)
- Сообщество: [Тема на 4PDA](https://4pda.to/forum/index.php?showtopic=1133158) · [Telegram (@navlock_app)](https://t.me/navlock_app) · [GitHub Issues](https://github.com/navlock-app/navlock-app.github.io/issues) (укажите модель и версию Android; не публикуйте точные треки)
- Архивные примечания `v1.0.0`: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Условия распространения: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)

Добровольная поддержка (только USDT; проверьте сеть перед переводом):
- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`
