# Development log

Долговременные заметки для передачи контекста ИИ-агентам, работающим над HarnessSchool. Новые записи идут первыми. Каждая запись должна содержать изменения, результаты проверок, deployment и следующую конкретную задачу.

## 2026-12-27 — Mistral Vibe

### Исправление темы, ребрендинг и русский язык

- Заменил Vue-кнопку темы на Astro-компонент без гидратации.
- Убрал зависимость видимости контента от `data-reveal` и IntersectionObserver.
- Добавил миграцию ключа `harness-school-theme` с fallback на старый `codex-school-theme`.
- Переименовал видимый бренд и npm-пакет в **HarnessSchool**; технический GitHub-репозиторий и base path сохранены для рабочей ссылки.
- Перевёл интерфейс, метаданные и контент на русский язык; обновил README и OG-изображение.
- Удалил неиспользуемую Vue-интеграцию.

### Проверки текущей сессии

- `npm run build` — успешно, 6 страниц.
- Проверены уникальные ID, внутренние ссылки, якоря, русские категории словаря, sitemap и OG-ассет.
- VM-тесты темы: light → dark → light, сохранение в localStorage, русские подписи и системная смена темы.
- Аудит Unicode и видимого английского текста пройден; технические идентификаторы сохранены.

### Deployment текущей сессии

- Коммит `29909cf`, workflow `52189998031` — success.
- Публичный сайт: https://folombas.github.io/CodexSchoolWeb/ — все шесть страниц и OG-изображение возвращают HTTP 200.

### Следующие задачи

- При возможности выполнить визуальную проверку обеих тем в обычном браузере.
- Добавить постоянные automated checks для ссылок, доступности и свежести контента.

## 2026-12-27 — Mistral Vibe

### Completed

- Analyzed the Astro 7 static site and added the agent handoff guide in `AGENTS.md`.
- Added the public Mistral Vibe profile to the Codex CLI / OpenCode comparison.
- Created the missing primary routes:
  - `/install/` — eight safe Codex CLI installation checkpoints for Linux Mint;
  - `/school/` — six curriculum modules with homework and outcomes;
  - `/glossary/` — categorized glossary with term anchors;
  - `/faq/` — accessible FAQ accordions using native `<details>` elements.
- Added the shared `PageHero` component, installation content data, `public/sitemap.xml`, and `public/og-cover.png`.
- Configured GitHub Pages deployment through `.github/workflows/deploy.yml`.

### Verification

- `npm run build` completed successfully and generated six HTML pages.
- Internal links, anchors, sitemap, and Open Graph asset checks passed.
- Public HTTP checks returned 200 for the home page, all four new routes, the comparison page, sitemap, and OG image.

### Deployment

- Initial Pages deployment: commit `2a2670f`, workflow `52186229183` — success.
- Missing-pages deployment: commit `4a390e4`, workflow `52186800111` — success.
- Public site: https://folombas.github.io/CodexSchoolWeb/

### Next tasks

- Add repeatable automated checks for internal links, accessibility, and comparison-content freshness.
- Keep `DEVELOPMENT_LOG.md` updated at the end of every development session.
