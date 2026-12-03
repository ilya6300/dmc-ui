# tasks.md — план библиотеки @dmc/ui

Канон декомпозиции для этого репозитория. История задач другого приложения сюда не относится.

Ведёт оркестратор: `## Статус`, `## Артефакты пайплайна`, `[x]`.
Планировщик дописывает задачи с `[ ]` ниже этих блоков и не стирает статус.

## Статус
- Task-ID: DMC-001
- Задача: Новый компонент ContainerBorderTitle
- Фаза: DONE
- UX/UI: design_spec UX_READY; референс: не нужен
- Архитектура: tech_spec READY_FOR_REVIEW
- Блокер: нет
- Последнее обновление: 2026-12-03

## Артефакты пайплайна

### Вызовы ролей (DMC-001)
- Планировщик (`planner`, `c7b26e11-d257-451e-bc2e-96fede5133a2`): план в `.cursor/plan/tasks.md`
- UX/UI-дизайнер (`ui-ux-designer`, `8c4d88ea-4621-48cc-8bde-01b2e702789d`): `Verdict: UX_READY` в `.cursor/plan/design_spec.md`
- Архитектор (`software-architect`, `bc45ecd7-015c-4804-a81c-5ef487122e57`): `Verdict: READY_FOR_REVIEW` в `.cursor/plan/tech_spec.md`
- Разработчик (`developer`, `bf309b28-21fa-400d-bb55-b03ae26b7405`): Evidence Gate (`DMC-001.1`)
- Ревьюер (`reviewer`, `f6996009-d132-419b-86f1-494156676db7`): `Verdict: APPROVED` (`DMC-001.1`)
- Тестировщик (`tester`, `5e60f6c9-e0b4-48e5-9f4f-989f6c1aa058`): `Verdict: PASS` (`DMC-001.1`)

### Попытка DMC-001 / DMC-001.1
- Baseline: HEAD=1eb4c4a55c860e7bf3f22cf0731c713cfafcc257 (clean for expected files); `src/lib/components/ContainerBorderTitle.jsx` (HEAD=ABSENT, INDEX=ABSENT, WORKTREE=ABSENT); `src/lib/components/index.js` (HEAD/INDEX=1cc272401d2b2b2fce856dca1d1a18dd00e9af7f, WORKTREE_SHA256=3860FCECE192697368C118C051AB22DE5CDC62E399F65E4A367F9F1A7EA9FC45); `src/styles/ds/container-border-title.css` (HEAD=ABSENT, INDEX=ABSENT, WORKTREE=ABSENT); `src/styles/dmc-ui.css` (HEAD/INDEX=f9b63d3e909157115e5f47d3b1e80b5232da9dbc, WORKTREE_SHA256=DBC3B2B7479FEB46EC47C32F388703E1638463F0B80A70F6D1C97131E484AF9C); `src/stories/ContainerBorderTitle.stories.jsx` (HEAD=ABSENT, INDEX=ABSENT, WORKTREE=ABSENT); `src/stories/Introduction.mdx` (HEAD/INDEX=b3ebe57bab504a0b4ca2f82055ff409baabe0606, WORKTREE_SHA256=E64F7DA35110937BAACD5EF34DC0FD13472222C82AA54F6898A6BE54D1334BB6)
- Diff: `cae438305239b133b1e0bdd0a6cdbb313b722240051192d9334aa91510f8e930`

#### Evidence
- Файлы: `src/lib/components/ContainerBorderTitle.jsx` (новый), `src/lib/components/index.js`, `src/styles/ds/container-border-title.css` (новый), `src/styles/dmc-ui.css`, `src/stories/ContainerBorderTitle.stories.jsx` (новый), `src/stories/Introduction.mdx` (+ `dist/index.js`, `dist/index.cjs` от `npm run build`).
- Критерии: `design_spec.md` (`UX_READY`) и `tech_spec.md` (`READY_FOR_REVIEW`) соблюдены; именованный экспорт `ContainerBorderTitle` с `title`, `children`, `size`, `style` через `mergeStyle`, `resolveSize`, `data-dmc-size`, `useTheme()`; CSS `dmc-*` подключён в `dmc-ui.css`; фон label через `--dmc-color-background`, `font-size` label масштабируется от `13px` через `--dmc-font-scale`; без `title` label не рендерится; story с `autodocs` и `Introduction.mdx` добавлены; `npm run build` и `npm test` — exit 0.
#### Review
- Verdict: APPROVED
- Проверены все 6 файлов из diff `cae438305239b133b1e0bdd0a6cdbb313b722240051192d9334aa91510f8e930` для `DMC-001.1`: соответствие `design_spec.md`, `tech_spec.md`, `Design_System.mdc`, scope, именованию, теме, шкале размеров и Storybook Docs подтверждено, замечаний нет.
#### Test
- Verdict: PASS
- Ручные сценарии: 7 из 7 пройдены (jsdom-рендер `ContainerBorderTitle` с `title` и без `title` / `title=""`, `data-dmc-size` для `xs|s|m|l|xl`, темы `light|dark|gray` через `ThemeProvider`, `mergeStyle`, `...rest`).
- Автотесты и команды: `npm test` (`vitest run --project unit`, exit 0 — 10 test files, 33 tests; отдельного `ContainerBorderTitle.test.*` в репозитории нет), `npm run build-storybook` (exit 0). `npm run test:storybook` недоступен в среде (отсутствует бинарник Playwright).
#### Build
- Команда: `npm run build`
- Exit code: 0 (без ошибок; `dist/index.js` 31.26 kB, `dist/index.cjs` 22.21 kB)
- Attempt-ID: `DMC-001.1`
- Diff: `cae438305239b133b1e0bdd0a6cdbb313b722240051192d9334aa91510f8e930`
- Дата: 2026-12-03

## Задача: DMC-001 Новый компонент ContainerBorderTitle
**Источник:** запрос пользователя → новый компонент `ContainerBorderTitle` с рамкой, заголовком поверх верхней границы (`title`, `children`), темозависимым `background` у заголовка и `font-size`, регулируемым размерами (`size`).
**Тип:** feature
**Агент:** ux-ui+architect+developer
**Жёсткие требования пользователя:**
- Имя компонента `ContainerBorderTitle`, пропсы `title`, `children`.
- `background` заголовка (`label`) должен зависеть от выбранной темы (`light` / `dark` / `gray` через переменные темы `@dmc/ui`).
- `font-size` заголовка должен регулироваться размерами (`size`: `xs | s | m | l | xl`, по умолчанию `m`).
- Визуальная основа из запроса: рамка `1px solid`, верхняя акцентная рамка (`1px solid`), `border-radius: 8px`, `padding: 10px 15px`, заголовок позиционирован `absolute` (`top: -10px`, `left: 15px`, `font-size: 13px` на `m`, `font-weight: 700`, `padding: 0 5px`, `text-transform: uppercase`).
**Разрешённый diff:**
- Создание `src/lib/components/ContainerBorderTitle.jsx`, `src/styles/ds/container-border-title.css`, `src/stories/ContainerBorderTitle.stories.jsx`.
- Подключение стиля в `src/styles/dmc-ui.css`, экспорта в `src/lib/components/index.js`, строки в таблице `src/stories/Introduction.mdx`.
**Запрещено менять:**
- Существующие компоненты в `src/lib/components/` (кроме barrel-экспорта в `src/lib/components/index.js`).
- Существующие CSS-файлы в `src/styles/ds/` и `style.css` (если иное не утверждено в `tech_spec.md`).
- Другие stories в `src/stories/` (кроме `src/stories/Introduction.mdx`).
**Критерии приёмки:**
- [x] В `design_spec.md` блок `DMC-001` с `Verdict: UX_READY`; реализация соответствует wireframe компонента (состав, состояния, тема, размеры).
- [x] В `tech_spec.md` блок `DMC-001` с `Verdict: READY_FOR_REVIEW`; реализация соответствует контракту (props, токены темы и шкалы, публичный API).
- [x] Создан `src/lib/components/ContainerBorderTitle.jsx` с именованным экспортом `ContainerBorderTitle` (JSX, пропсы `title`, `children`, `size`, `style` через `mergeStyle`, `resolveSize`, `data-dmc-size`, `useTheme()`).
- [x] `ContainerBorderTitle` экспортируется из `src/lib/components/index.js`.
- [x] Создан `src/styles/ds/container-border-title.css` с классами `dmc-*` и подключён в `src/styles/dmc-ui.css`.
- [x] Фон заголовка зависит от активной темы (`ThemeProvider`: `light`, `dark`, `gray` через `--dmc-color-*`), а `font-size` заголовка масштабируется по `size` (`xs | s | m | l | xl`, эталон `m` = `13px`) через `data-dmc-size` / `--dmc-font-scale`.
- [x] При отсутствии `title` элемент заголовка не рендерится.
- [x] Создана story `src/stories/ContainerBorderTitle.stories.jsx` (`tags: ["autodocs"]`, импорт из `"@dmc/ui"` в Docs, `argTypes` с `description`, основная и минимальная stories, демонстрация размеров и тем).
- [x] В `src/stories/Introduction.mdx` в таблицу «Компоненты» добавлена строка `ContainerBorderTitle` со ссылкой на Docs.
- [x] Команды `npm run build` и `npm test` выполняются с кодом выхода 0.
**Файлы (ожидаемые):**
- `src/lib/components/ContainerBorderTitle.jsx` (НОВЫЙ: публичный компонент `ContainerBorderTitle` в одном файле по контракту ДС)
- `src/lib/components/index.js`
- `src/styles/ds/container-border-title.css` (НОВЫЙ: стили компонента CSS-волны `dmc-*`)
- `src/styles/dmc-ui.css`
- `src/stories/ContainerBorderTitle.stories.jsx` (НОВЫЙ: Storybook Docs и stories для `ContainerBorderTitle`)
- `src/stories/Introduction.mdx`
**Зависимости:** нет
**Статус выполнения:** - [x] Выполнена
