# HarnessSchool

Независимый учебный сайт об обвязках для ИИ-агентов для программирования. Проект помогает сравнивать Codex CLI, OpenCode и Mistral Vibe, изучать подтверждения, песочницу, `AGENTS.md`, MCP и безопасные рабочие сценарии.

Публичный сайт: https://folombas.github.io/CodexSchoolWeb/

## Стек

- Astro 7 — статическая генерация;
- Vue — компоненты интерфейса;
- Tailwind CSS 4 через Vite;
- Material Design 3 — токены и глобальные стили.

## Команды

```sh
npm install
npm run dev       # локальный сервер разработки
npm run build     # production-сборка в dist/
npm run preview   # Preview production-сборки
```

Минимальная проверка изменений — `npm run build`. Перед публикацией также проверяйте внутренние ссылки, якоря и доступность страниц.

## Структура

```text
src/
├── components/       # общие Astro/Vue компоненты
├── data/             # сравнение, программа, словарь, FAQ и установка
├── layouts/          # общий HTML-каркас и метаданные
├── lib/site.ts       # константы, навигация и URL с base path
├── pages/            # file-based маршруты
└── styles/           # глобальные токены и стили
```

## Публикация

GitHub Pages использует GitHub Actions. При push в `main` workflow `.github/workflows/deploy.yml` собирает сайт и публикует artifact `dist`.

Для текущего project-site URL используются:

- `site`: `https://folombas.github.io`;
- `base`: `/CodexSchoolWeb`.

Техническое имя GitHub-репозитория и base path сохранены для совместимости с уже опубликованной ссылкой. Видимый бренд проекта — **HarnessSchool**.

## Журнал разработки

Перед завершением сессии обновляйте `DEVELOPMENT_LOG.md`: записывайте выполненные изменения, результаты проверок, deployment и следующую задачу для других ИИ-агентов.
