# Карта проекта Dashboard

Последняя сверка — 2026-12-15.

Dashboard — шаблон рабочего кабинета на Nuxt и Битрикс24 UI. Он объединяет отчёт о выручке, входящие, список клиентов и настройки команды. [Открыть демо](https://dashboard.templates.bx-shef.by/) · [Исходный шаблон Nuxt UI](https://github.com/nuxt-ui-templates/dashboard/tree/650397f9942e4fe37e9939a0991330d2f20c6e9f)

## Запуск и проверка

Используйте Node.js 24. Для локального запуска обязательных переменных окружения нет. `HOST` и `PORT` задают адрес и порт собранного сервера.

```sh
npm ci
npm run dev
```

1. На главной выберите «По неделям». Поле группировки должно показать выбранный период.
2. В разделе «Клиенты» отсортируйте столбец «Эл. почта», затем выберите строку. Значок сортировки и состояние флажка должны измениться.
3. Во «Входящих» откройте переписку и введите ответ в черновик. Проверьте, что текст появился в поле.
4. Через «Оформление» переключите тему и проверьте, что активный пункт бокового меню читается.

Повторите проверку на 390 и 1440 CSS px в обеих темах. Перед PR выполните `npm run lint`, `npm run typecheck` и `npm run build`. Собранный сервер запускается командой `node .output/server/index.mjs`. CI выполняет браузерную проверку на локальном сервере после сборки. [Тест Chromium](../tests/browser.cjs) · [CI](../.github/workflows/verify.yml)

## Структура

| Часть | Где искать |
| --- | --- |
| Отчёт, входящие, клиенты и настройки | [Страницы Nuxt](../app/pages/) |
| Компоненты и состояние | [Компоненты](../app/components/) · [Композаблы](../app/composables/) |
| Данные демо | [Серверные маршруты](../server/api/) |
| Сборка и зависимости | [Конфигурация Nuxt](../nuxt.config.ts) · [Lockfile](../package-lock.json) |

## Версии и выкладка

- `@bxshefby/b24ui-nuxt` — 2.20.0. `@bxshefby/icons-json` — 0.7.0. Обе версии сверены с lockfile.
- Демо собирает B24 UI из ревизии Dashboard, закреплённой в `docs/content/templates.yml`. Сверьте `sourceSha` на стенде с `revision` в каталоге. Поле `runId` ведёт к сборке. [Публичный манифест](https://dashboard.templates.bx-shef.by/template-build.json) · [Каталог](https://github.com/bx-shef/b24-ui/blob/main/docs/content/templates.yml) · [Порядок выкладки](https://github.com/bx-shef/b24-ui/blob/main/deploy/templates/README.md)
- Правки шаблона отправляются в `main` через PR. Для публикации изменения демо B24 UI закрепляет новую ревизию отдельным PR. [Правила Dashboard](../AGENTS.md)

## Открытые задачи

- [Адаптивность окон и нижний отступ](https://github.com/bx-shef/b24-ui-template-dashboard/issues/15).
- [Шкала графика и заголовок входящих](https://github.com/bx-shef/b24-ui-template-dashboard/issues/16).
- [Приёмка шаблонов BX-SHEF](https://github.com/bx-shef/b24-ui/issues/226).
