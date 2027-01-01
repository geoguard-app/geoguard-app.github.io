<p align="center">
  <img src="../assets/navlock_lockup_dark_2400x720.png" alt="NavLock для Android" width="420" />
</p>

<p align="center">
  <strong>Защита навигации на Android от подмены и резких скачков GPS, плюс встроенный офлайн-навигатор (BETA).</strong>
</p>

<p align="center">
  <a href="https://github.com/navlock-app/navlock-app.github.io/releases/latest"><strong>Скачать v1.1.3</strong></a> |
  <a href="https://navlock-app.github.io/ru/">Сайт</a> |
  <a href="https://t.me/navlock_app">Telegram</a> |
  <a href="#download-and-verify">Контрольные суммы</a> |
  <a href="#guides-and-docs">Инструкции</a> |
  <a href="README.md">English version</a>
</p>

# NavLock для Android (публичный сайт и релизы)

**NavLock для Android** помогает не сбиться с маршрута при сбоях и подмене GPS. Приложение локально сверяет спутниковые координаты с датчиками движения телефона и отсеивает невозможные скачки. В выпуске `v1.1.3` нет рута, рекламы и регистрации. Проверка координат и передача отфильтрованной позиции в другой навигатор включаются раздельно. Внутри также есть встроенный офлайн-навигатор (проходит испытания, `BETA`).

> **Актуальный выпуск:** **NavLock 1.1.3** (`versionCode 8`, Android от 8.0 до 16). Обновление ставится поверх прошлых версий с сохранением настроек и карт. Для первого запуска и редкой проверки правил доступа иногда нужен интернет (до 30 дней работы без сети после проверки).
>
> **Важно:** В этом открытом репозитории лежат только файлы сайта, публичные документы и метаданные релизов. Исходный код Android-приложения закрыт и здесь не хранится. Архив «Source code» на странице выпуска GitHub создаёт автоматически именно из этого репозитория сайта. Технические идентификаторы пакетов Android (`org.geoguard.direct`, `org.geoguard`) сохранены только для совместимости обновлений. Подробнее: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md).

## Основные возможности

- **Отдельные настройки проверки и передачи:** Можно включить только отслеживание скачков GPS или отдельно передавать отфильтрованную позицию в привычный навигатор через штатный режим фиктивного местоположения Android. Часть приложений такси, доставки и банков ограничивает такой режим; NavLock не обходит их правила.
- **Проверка сигнала на телефоне:** 12 проверок целостности GNSS, слияние с датчиками движения 50 Гц и офлайн-привязка к дорогам работают локально без облака.
- **Встроенный офлайн-навигатор (BETA):** Каталог из 49 регионов Европы (`28.35 ГБ` целиком; скачивайте только нужные) и локальный поиск GeoNames (`310 197` населённых пунктов). Запускается и на старых смартфонах уровня Galaxy S5 (Canvas 2D, без OpenGL ES).
- **Без рута, фоновой геолокации и микрофона:** 12 встроенных `.opus`-оповещений (RU, UK, EN) без доступа к микрофону и облачному синтезу речи.

<a id="download-and-verify"></a>
## Скачать и проверить (v1.1.3)

На GitHub Releases публикуется только сборка **Direct APK**. Скачайте подписанный `app-direct-release.apk` из [GitHub Releases (latest)](https://github.com/navlock-app/navlock-app.github.io/releases/latest) или напрямую: [app-direct-release.apk](https://github.com/navlock-app/navlock-app.github.io/releases/latest/download/app-direct-release.apk). Анонсы публикуются в [Telegram (@navlock_app)](https://t.me/navlock_app).

Android 8.0–16 (`minSdk 26`, `targetSdk 36`, `versionCode 8`).

| Параметр | Опубликованный Direct APK (`v1.1.3`) |
|---|---|
| Идентификатор пакета Android | `org.geoguard.direct` |
| Размер | `27 188 822` байт |
| SHA-256 файла | `21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7` |
| SHA-256 сертификата подписи | `e7539e1601383ec29f548ddcdeafeb44287cd9571a7c6502fbd08dbcc9017ea2` |
| VirusTotal (`2026-12-31`) | [0 / 64 срабатываний](https://www.virustotal.com/gui/file/21000160b1a1fec56ec1af34b50547647cf918689b3e1eac61392d4b3c994ee7) |

Проверка файла перед установкой:

```bash
sha256sum app-direct-release.apk
apksigner verify --print-certs app-direct-release.apk
```

Автоматическая проверка VirusTotal не гарантирует абсолютной безопасности; всегда сверяйте обе контрольные суммы выше. Отдельная версия для Google Play (`org.geoguard`, без Firebase/Crashlytics, самообновления, окна поддержки и запроса исключения батареи) в Google Play не опубликована.

## Разрешения и приватность

Точные координаты и треки поездок остаются на телефоне. `ACCESS_BACKGROUND_LOCATION` не запрашивается.

| Разрешение | Назначение |
|---|---|
| `ACCESS_FINE_LOCATION` | Чтение сырых спутниковых измерений при активной защите |
| `FOREGROUND_SERVICE_LOCATION` | Поддержание работы активной службы во время поездки |
| `INTERNET` | Загрузка выбранных пакетов карт, видимых тайлов OSM, проверка обновлений Direct, чтение статичного `policy.json` и отключаемая диагностика Direct (Firebase Analytics/Crashlytics; `AD_ID` удалён; координаты, SSID, BSSID и MAC вырезаются) |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Только сборка Direct |
| `ACCESS_BACKGROUND_LOCATION` | Не запрашивается |

Подробнее: [Политика конфиденциальности](https://navlock-app.github.io/ru/privacy/) ([EN](https://navlock-app.github.io/privacy.html), [UK](https://navlock-app.github.io/uk/privacy/)).

## Честные ограничения

- **Ограничения фиктивных координат:** Часть сторонних приложений (такси, доставка, банки) ограничивает работу при включённом режиме фиктивного местоположения Android. NavLock не обходит эти правила.
- **Нет абсолютной гарантии точности:** При длительном отсутствии сигнала или сильных помехах расчётная точка может ошибаться. Ориентируйтесь на знаки и дорожную обстановку.
- **Офлайн-навигатор (BETA):** Нет пробок, слоёв камер/ДТП, полноценного фонового голосового ведения и онлайн-доводки геометрии.
- **Дорожный тест:** Живой заезд (`T7`) на сборке `v1.1.3` ещё не завершён.
- **Объём карт:** Все 49 регионов каталога Европы занимают `28.35 ГБ` (`26.40 ГиБ`), что превышает свободную память компактных телефонов. Скачивайте только нужные регионы.

<a id="guides-and-docs"></a>
## Инструкции, ссылки и поддержка

- Сайт: [Русский](https://navlock-app.github.io/ru/) | [Українська](https://navlock-app.github.io/uk/) | [English](https://navlock-app.github.io/)
- Почему навигатор показывает другой город: [RU](https://navlock-app.github.io/ru/why-wrong-city/) | [UK](https://navlock-app.github.io/uk/why-wrong-city/) | [EN](https://navlock-app.github.io/why-wrong-city/)
- Как проверить NavLock со своим навигатором до поездки: [RU](https://navlock-app.github.io/ru/check-with-navigator/) | [UK](https://navlock-app.github.io/uk/check-with-navigator/) | [EN](https://navlock-app.github.io/check-with-navigator/)
- Безопасность и проверка файла: [RU](https://navlock-app.github.io/ru/security/) | [UK](https://navlock-app.github.io/uk/security/) | [EN](https://navlock-app.github.io/security/)
- Telegram-канал: [https://t.me/navlock_app](https://t.me/navlock_app)
- Сообщения об ошибках: [GitHub Issues](https://github.com/navlock-app/navlock-app.github.io/issues) (укажите модель телефона и версию Android; не публикуйте точные треки и личные идентификаторы)
- Архивное описание `v1.0.0`: [RELEASE_NOTES_v1.0.0.md](RELEASE_NOTES_v1.0.0.md)
- Условия распространения: [PROPRIETARY_NOTICE.md](PROPRIETARY_NOTICE.md)

Добровольная поддержка (только USDT; актуальные условия использования указаны в `PROPRIETARY_NOTICE.md`):
- **USDT (TRC-20):** `TAiRgmVs81F7UPBJWG4jnQVvfhW934K4We`
- **USDT (TON):** `UQBSpcIbvM9U9k6c827cjP4OJl1rCzFMCyh-LLORP-5xT2bV`
