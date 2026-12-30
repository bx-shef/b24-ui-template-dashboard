[Карта проекта](docs/project-map.md)

# Dashboard

[![Поддерживается деплой в Битрикс24 Вайбкод](https://img.shields.io/badge/%D0%91%D0%B8%D1%82%D1%80%D0%B8%D0%BA%D1%8124-%D0%92%D0%B0%D0%B9%D0%B1%D0%BA%D0%BE%D0%B4-147D93)](docs/VIBECODE.md#github-actions)

«Лавка заказов» — шаблон на Nuxt с Bitrix24 UI для разработчиков, которые создают рабочее место команды интернет-магазина. В демо можно посмотреть выручку, разобрать письма и отфильтровать клиентов.

<p align="center">
  <a href="https://dashboard.templates.bx-shef.by/"><img src="screenshots/readme-cover.webp" width="100%" alt="Dashboard — шаблон на Bitrix24 UI. На экране приложения видны ключевые показатели, график выручки и последние оплаты."></a>
</p>

<p align="center">
  <a href="https://b24-ui.bx-shef.by/"><img src="https://img.shields.io/badge/BX--SHEF-B24%20UI-2fc6f6?style=flat&amp;labelColor=121118" width="92" alt="BX-SHEF · Bitrix24 UI"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Nuxt-4-4B3CD0?style=flat&amp;labelColor=121118" alt="Nuxt 4"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node.js-24-4B3CD0?style=flat&amp;labelColor=121118" alt="Node.js 24"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bx-shef/b24-ui-template-dashboard?style=flat&amp;labelColor=121118&amp;color=4B3CD0" alt="Лицензия MIT"></a>
</p>

Готовый шаблон приложения на Nuxt и Bitrix24 UI. На главной можно посмотреть выручку за выбранный период, во входящих — ответить на письмо, а в разделе «Клиенты» — найти контакт.

[Открыть Dashboard](https://dashboard.templates.bx-shef.by/) · [Репозиторий BX-SHEF](https://github.com/bx-shef/b24-ui-template-dashboard) · [Запустить локально](#запуск) · [Мобильный экран](screenshots/mobile.png) · [Адаптировать с MCP и Skills](AGENTS.md)

```sh
git clone --branch main https://github.com/bx-shef/b24-ui-template-dashboard.git
cd b24-ui-template-dashboard
```

## Что попробовать

Dashboard перенесён из Nuxt UI на штатные B24DashboardGroup, B24DashboardSidebar, B24DashboardPanel, B24DashboardSearch, B24Chart и B24Table. Семь маршрутов, компоновка, клавиатурная навигация и структура четырёх серверных API соответствуют исходнику.

- На главной откройте календарь, выберите диапазон и шаг графика. Четыре показателя, график выручки и последние оплаты используют демонстрационные значения.
- Во «Входящих» выберите переписку и напишите свой ответ. Черновик и ответ сохраняются в этом браузере. Архивирование убирает письмо из списка.
- В разделе «Клиенты» добавьте контакт, найдите его по электронной почте и удалите. Доступны сортировка, видимость столбцов и постраничный вывод.
- В настройках можно изменить профиль, создать участника демокоманды, переключить уведомления и сбросить локальные изменения. Письма и приглашения остаются внутри демонстрации.

## Запуск

Node.js 24, Nuxt с серверным рендерингом, компоненты Bitrix24 UI. Для демо не нужны токены, портал или персональные данные.

```sh
npm ci
npm run dev
```

Проверка перед публикацией:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Production-сервер запускается командой `node .output/server/index.mjs`.

## Предпросмотр

![Главная страница Dashboard с графиком выручки](screenshots/desktop.png)

[Мобильный экран](screenshots/mobile.png) · [Описание для поисковых ассистентов](https://dashboard.templates.bx-shef.by/llms.txt)

## Источники и другие примеры

[Оригинал Nuxt UI (ревизия переноса)](https://github.com/nuxt-ui-templates/dashboard/tree/650397f9942e4fe37e9939a0991330d2f20c6e9f) · [Шаблон Bitrix24 (ревизия для сравнения)](https://github.com/bitrix24/templates-dashboard/tree/d28230dd16bfcefaa3796aa4baf56d606db7d896)

[Классная комната](https://starter.templates.bx-shef.by/) · [Дело и слово](https://starter-vue.templates.bx-shef.by/) · [Контур мебели](https://dashboard-vue.templates.bx-shef.by/) · [Смена](https://docs.templates.bx-shef.by/) · [Форма дерева](https://landing.templates.bx-shef.by/) · [Маршрут](https://saas.templates.bx-shef.by/) · [Стол сервиса](https://chat.templates.bx-shef.by/) · [Методическая](https://chat-vue.templates.bx-shef.by/) · [Бригада](https://calendar.templates.bx-shef.by/) · [Практика](https://editor.templates.bx-shef.by/)

[UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Icons](https://b24-icons.bx-shef.by/)

## Сборка и статистика

Меню «О шаблоне» ведёт в каталог и к запуску GitHub Actions, собравшему образ. В самостоятельной копии значения берутся из `template-build.json`. В каталоге staging CI формирует этот файл перед сборкой.

Публичные идентификаторы счётчиков задаются переменными GitHub Actions `TEMPLATES_GA4_ID` и `TEMPLATES_METRIKA_ID`. В локальной копии им соответствуют поля `ga4` и `metrika` в `template-build.json`. Пустые значения отключают интеграции. Посетитель может включить сбор событий и отозвать согласие в меню «О шаблоне». Счётчики получают тип маршрута, название действия, идентификатор шаблона и SHA сборки. Поля форм, текст документов, параметры URL и идентификаторы диалогов исключены.

## Развёртывание

### Битрикс24 Вайбкод

1. [Настройте доступ к серверу](docs/VIBECODE.md#github-actions) один раз.
2. В GitHub откройте **Actions → Вайбкод → Run workflow** и выберите `main`.
3. После успешного запуска откройте приложение в кабинете Вайбкода.
