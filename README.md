<p align="center">
  <img src="screenshots/desktop.png" alt="Dashboard — рабочий стол Bitrix24 UI на Nuxt" width="100%">
</p>

<p align="center">
  <a href="https://b24-ui.bx-shef.by/"><img src="https://img.shields.io/badge/BX--SHEF-B24%20UI-4B3CD0?style=flat&amp;labelColor=121118" alt="BX-SHEF B24 UI"></a>
  <img src="https://img.shields.io/badge/Nuxt-4-4B3CD0?style=flat&amp;labelColor=121118" alt="Nuxt 4">
  <img src="https://img.shields.io/badge/Node.js-24-4B3CD0?style=flat&amp;labelColor=121118" alt="Node.js 24">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bx-shef/b24-ui-template-dashboard?style=flat&amp;labelColor=121118&amp;color=4B3CD0" alt="Лицензия MIT"></a>
</p>

# B24 UI — Dashboard (Nuxt)

Шаблон рабочего стола для приложений Битрикс24: сделки, фильтры и сортировка на локальных данных. Подходит для быстрого прототипа CRM и аналитики, в том числе с AI-агентом.

**Требования:** Node.js 24, npm. Версия B24 UI зафиксирована в [package.json](package.json) и lockfile. Для демонстрации не нужны портал, вебхук или ключ AI.

## Что умеет

- **Сделки.** Список, фильтрация по названию и периоду, сортировка суммы.
- **Навигация.** Входящие, клиенты и настройки профиля.
- **Mock-first.** Локальные данные, ошибка и повтор запроса без подключения к порталу.

[Мобильный экран](screenshots/mobile.png) · [Документация B24 UI](https://b24-ui.bx-shef.by/)

## Быстрый старт

```bash
git clone https://github.com/bx-shef/b24-ui-template-dashboard.git my-app
cd my-app
npm ci
npm run dev
```

Откройте приложение по адресу, который выведет Nuxt. Проверьте список сделок, фильтры, сортировку, ошибку и повтор.

## Для AI-агентов

Используйте этот репозиторий как основу нового проекта, а не изменяйте исходный шаблон. Начните с локальных данных и изучите существующие страницы и компоненты.

- [Документация и MCP B24 UI](https://b24-ui.bx-shef.by/docs/getting-started/ai/mcp/) — компоненты, пропсы и поиск иконок.
- [Skills B24 UI](https://b24-ui.bx-shef.by/docs/getting-started/ai/skills/) — инструкции для агента.
- [Документация и MCP JS SDK](https://b24-js-sdk.bx-shef.by/docs/getting-started/ai/mcp/) — работа с REST API, если нужна интеграция.
- [Каталог bx24 Icons](https://b24-icons.bx-shef.by/) — имена и форматы иконок.

Пример стартового промпта:

> Создай приложение для Битрикс24 на основе этого Dashboard. Изучи исходный код и документацию B24 UI, JS SDK и Icons. Сохрани mock-first, проверь совместимость установленных пакетов, не добавляй реальные ключи во frontend. Реализуй мою бизнес-задачу, проверь состояния загрузки, ошибки и пустого результата. Выполни lint, typecheck и production build.

Подключение SDK к реальному порталу — отдельный шаг после проверки прототипа и выбора схемы авторизации. Шаблон не выполняет REST-запросы сам по себе.

## Проверка и сборка

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

Production-сервер также запускается командой `node .output/server/index.mjs`.

## Источники для сверки

- [nuxt-ui-templates/dashboard @650397f](https://github.com/nuxt-ui-templates/dashboard/tree/650397f9942e4fe37e9939a0991330d2f20c6e9f)
- [bitrix24/templates-dashboard @d28230d](https://github.com/bitrix24/templates-dashboard/tree/d28230dd16bfcefaa3796aa4baf56d606db7d896)

## Лицензия

[MIT](LICENSE). Условия исходных проектов и атрибуция сохраняются.

---

## Другие проекты семейства

| Проект | Что делает |
|---|---|
| [B24 UI](https://github.com/bx-shef/b24-ui) · [сайт](https://b24-ui.bx-shef.by/) | Компоненты Vue и Nuxt |
| [B24 JS SDK](https://github.com/bx-shef/b24-js-sdk) · [сайт](https://b24-js-sdk.bx-shef.by/) | REST API Битрикс24 |
| [B24 Icons](https://github.com/bx-shef/b24-icons) · [сайт](https://b24-icons.bx-shef.by/) | Иконки bx24 |
| [Dashboard Vue](https://github.com/bx-shef/b24-ui-template-dashboard-vue) | Аналогичный шаблон на Vue и Vite |
| [shef.cowork](https://cowork.bx-shef.by/) | AI-агент для Битрикс24 |
