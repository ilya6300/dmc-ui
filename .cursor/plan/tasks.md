# tasks.md — план библиотеки @dmc/ui

Канон декомпозиции для этого репозитория. История задач другого приложения сюда не относится.

Ведёт оркестратор: `## Статус`, `## Артефакты пайплайна`, `[x]`.
Планировщик дописывает задачи с `[ ]` ниже этих блоков и не стирает статус.

## Статус
- Task-ID: DMC-003
- Задача: Новый компонент Select (стиль ДС, одиночный выбор, цветные маркеры/бейджи опций)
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

### Вызовы ролей (DMC-002)
- Планировщик (`planner`, `6d7bfad0-0335-4c74-8c02-aa79196feefe`): план в `.cursor/plan/tasks.md`
- UX/UI-дизайнер (`ui-ux-designer`, `bc20b658-af5c-44db-bb75-9cc6e8561e51`): `Verdict: UX_READY` в `.cursor/plan/design_spec.md`
- Разработчик (`developer`, `6bc1f226-6cda-4dc9-bb76-a919219c3c44`): Evidence Gate (`DMC-002.1`)
- Ревьюер (`reviewer`, `7608ea81-5a2b-4c36-b8d0-79ec0dbe318e`): `Verdict: APPROVED` (`DMC-002.1`)
- Тестировщик (`tester`, `94223676-6730-4709-8632-b3f7113da0f9`): `Verdict: PASS` (`DMC-002.1`)

### Вызовы ролей (DMC-003)
- Планировщик (`planner`, `f7c8d7e6-7912-4c6f-b32d-840c2b9e293c`): план в `.cursor/plan/tasks.md`
- UX/UI-дизайнер (`ui-ux-designer`, `a5516747-965f-4e60-b2ca-3dcb54e0911d`): `Verdict: UX_READY` в `.cursor/plan/design_spec.md`
- Архитектор (`software-architect`, `de542cc9-77ef-4584-8565-4949b12d7b66`): `Verdict: READY_FOR_REVIEW` в `.cursor/plan/tech_spec.md`
- Разработчик (`developer`, `fa882642-f9a4-4648-8749-112ffec332df`): Evidence Gate (`DMC-003.1`)
- Ревьюер (`reviewer`, `a22425ce-9c2d-428f-b75a-cee84062a885`): `Verdict: APPROVED` (`DMC-003.1`)
- Тестировщик (`tester`, `d8a370e5-d448-4776-a345-c1e1cbeef18b`): `Verdict: PASS` (`DMC-003.1`)

### Попытка DMC-003 / DMC-003.1
- Baseline: HEAD=5111118ad2077ddbc4e794f49541a7365dc4c5b0; `src/lib/components/Select.jsx` (ABSENT); `src/lib/components/index.js` (HEAD/INDEX=f44d70d07ab82cfd6d57e0376b0a71a2a2a7614d, WORKTREE_SHA256=55396EF88253DE976AAD906672D460E6774A285F4365B0BD735035A625BC90FB); `src/styles/ds/select.css` (ABSENT); `src/styles/dmc-ui.css` (HEAD/INDEX=d37248ffc053c2e9663b5c1ede2364d898cb9127, WORKTREE_SHA256=5A5AC18F09244B14BE414DA7A8B5C7E2D215A2F46FF67E0179CD961AE601BB57); `src/stories/Select.stories.jsx` (ABSENT); `src/stories/Introduction.mdx` (HEAD/INDEX=83ad4a6a4e21232e1e544af59fb238e01f51a1d2, WORKTREE_SHA256=8481B3D5AE9EDB88A4704144E940A2106F3F74FFE1A866959298E02AC054ACA0)
- Diff: `6f99615cdbdb2a5c95cb931391df796d4e8321c17f23cddbdabdec719461ca5a`

#### Evidence
- Файлы: `src/lib/components/Select.jsx` (новый), `src/lib/components/index.js`, `src/styles/ds/select.css` (новый), `src/styles/dmc-ui.css`, `src/stories/Select.stories.jsx` (новый), `src/stories/Introduction.mdx` (+ `dist/index.js`, `dist/index.cjs` от `npm run build`).
- Критерии: `design_spec.md` (`UX_READY`) и `tech_spec.md` (`READY_FOR_REVIEW`) соблюдены; `Select` с controlled/uncontrolled, `options` (`color`, `badge`, `disabled`), клавиатурой и ARIA `combobox`/`listbox`/`option`, `useTheme()`, `resolveSize(size)`, `data-dmc-size`, `mergeStyle`; CSS `.dmc-ui-select*` подключён в `dmc-ui.css`; `Select.stories.jsx` и `Introduction.mdx` добавлены; `npm run build` и `npm test` — exit 0.
#### Review
- Verdict: APPROVED
- Проверены все 6 целевых файлов diff `6f99615cdbdb2a5c95cb931391df796d4e8321c17f23cddbdabdec719461ca5a` для `DMC-003.1`: соответствие `design_spec.md`, `tech_spec.md`, `Design_System.mdc`, scope, именованию, теме, шкале размеров, доступности и Storybook Docs подтверждено, замечаний нет.
#### Test
- Verdict: PASS
- Ручные сценарии: 7 из 7 пройдены в `jsdom` (controlled/uncontrolled выбор, цветные маркеры `color` и бейджи `badge`, клавиатура `Space`/`Enter`/`ArrowDown`/`ArrowUp`/`Escape`, клик вне компонента, `disabled`, `error` + `msg`, `emptyText`, `size` `xs..xl`, темы `light|dark|gray`, `mergeStyle`).
- Автотесты и команды: `npm test` (`vitest run --project unit`, exit 0 — 10 файлов, 33 теста; отдельного `Select.test.*` в репозитории нет), `npm run build-storybook` (exit 0).
#### Build
- Команда: `npm run build`
- Exit code: 0 (без ошибок; `dist/index.js` 40.25 kB, `dist/index.cjs` 26.93 kB)
- Attempt-ID: `DMC-003.1`
- Diff: `6f99615cdbdb2a5c95cb931391df796d4e8321c17f23cddbdabdec719461ca5a`
- Дата: 2026-12-03

### Попытка DMC-002 / DMC-002.1
- Baseline: `src/lib/components/SideDrawer.jsx` (HEAD/INDEX=599c385bebd4bcd26ec96c6c4d6543c26e2d285c, WORKTREE_SHA256=D18B0EF8168997C82B411D93EB9EB595B0D5FD2AD31270351BD2FBF36B331984)
- Diff: `e644a7ad2016dfb3c2256423a610f0b2c30f3d5774aea9ed4e1b350f0a1d06b9`

#### Evidence
- Файлы: `src/lib/components/SideDrawer.jsx`
- Критерии: удалены `handleBackdropClick`, `onClick` на `.dmc-ui-drawer` и `onClick={(e) => e.stopPropagation()}` на `.dmc-ui-drawer-layout`; `closeOnBackdrop` сохранён в сигнатуре; закрытие по `Escape` и `SideDrawerCloseButton` сохранено; `npm run build` и `npm test` — exit 0.
#### Review
- Verdict: APPROVED
- Проверен `src/lib/components/SideDrawer.jsx` (diff `e644a7ad2016dfb3c2256423a610f0b2c30f3d5774aea9ed4e1b350f0a1d06b9`) на соответствие `DMC-002`, `design_spec.md` и `Design_System.mdc`; замечаний нет.
#### Test
- Verdict: PASS
- Ручные сценарии: 4 из 4 пройдены в `jsdom` (клик по `.dmc-ui-drawer` и `.dmc-ui-drawer-layout` не вызывает `onClose`, клик по `SideDrawerCloseButton` и нажатие `Escape` вызывают `onClose`, scroll lock работает).
- Автотесты: `npm test` (`vitest run --project unit`, exit 0 — 10 файлов, 33 теста; отдельного `SideDrawer.test.*` в репозитории нет).
#### Build
- Команда: `npm run build`
- Exit code: 0 (без ошибок; `dist/index.js` 31.13 kB, `dist/index.cjs` 22.13 kB)
- Attempt-ID: `DMC-002.1`
- Diff: `e644a7ad2016dfb3c2256423a610f0b2c30f3d5774aea9ed4e1b350f0a1d06b9`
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

## Задача: DMC-002 Исправить закрытие SideDrawer при клике по рамке/отступам панели
**Источник:** запрос пользователя → «при нажатие на рамку модалки она закрывается»; уточнение через AskQuestion: «Это баг SideDrawer: клик по рамке/отступам панели НЕ должен её закрывать (fix_drawer_padding_bug)».
**Тип:** bugfix
**Агент:** developer
**Жёсткие требования пользователя:**
- Клик по рамке/отступам панели `SideDrawer` (`.dmc-ui-drawer`, включая `padding: 20px 24px`) НЕ должен закрывать `SideDrawer`.
- Сохранить закрытие `SideDrawer` по клавише `Escape` и по кнопке закрытия `SideDrawerCloseButton`.
**Разрешённый diff:**
- `src/lib/components/SideDrawer.jsx` — убрать закрытие `SideDrawer` при клике по корневому контейнеру `.dmc-ui-drawer` (`onClick={handleBackdropClick}` / обработчик клика по рамке/отступам панели).
**Запрещено менять:**
- Другие компоненты в `src/lib/components/` и barrel-экспорт `src/lib/components/index.js`.
- Публичную сигнатуру пропсов `SideDrawer` (включая сохранение пропа `closeOnBackdrop` в сигнатуре) и `SideDrawerCloseButton`.
- Стили в `src/styles/ds/sidedrawer.css` и другие CSS-файлы.
- Stories в `src/stories/SideDrawer.stories.jsx` и `src/stories/Introduction.mdx`.
**Критерии приёмки:**
- [x] В `src/lib/components/SideDrawer.jsx` клик по корневому узлу `.dmc-ui-drawer` (внешним отступам `padding` / рамке панели) не вызывает `onClose` и не закрывает `SideDrawer`.
- [x] Закрытие `SideDrawer` по нажатию клавиши `Escape` сохранено (при `open` и переданном `onClose` нажатие `Escape` вызывает `onClose`).
- [x] Закрытие `SideDrawer` по клику на `SideDrawerCloseButton` сохранено (кнопка остаётся кликабельной и вызывает переданный `onClick` / `onClose`).
- [x] Команды `npm run build` и `npm test` выполняются с кодом выхода 0.
**Файлы (ожидаемые):**
- `src/lib/components/SideDrawer.jsx`
**Зависимости:** нет
**Статус выполнения:** - [x] Выполнена

## Задача: DMC-003 Новый компонент Select
**Источник:** запрос пользователя → «разработать select в dmc-ui по стилю остальных компонентов, касочные крутые списки»; уточнения через AskQuestion: одиночный выбор (`value`, `defaultValue`, `onChange`), цветные маркеры/точки или бейджи у опций (`color` / `badge` в option).
**Тип:** feature
**Агент:** ux-ui+architect+developer
**Жёсткие требования пользователя:**
- Имя компонента: `Select` (чистое имя без версионных и брендовых приставок).
- Стиль: по стилю остальных компонентов `@dmc/ui` (CSS-волна `dmc-*`, шкала размеров `size`: `xs | s | m | l | xl` через `resolveSize` и `data-dmc-size`, темы `light | dark | gray` через `useTheme()` и `--dmc-color-*`).
- Режим выбора: одиночный выбор (`value`, `defaultValue`, `onChange`).
- «Красочные крутые списки»: цветные маркеры/точки и/или бейджи у опций (`color` / `badge` в объекте опции).
**Разрешённый diff:**
- Создание `src/lib/components/Select.jsx`, `src/styles/ds/select.css`, `src/stories/Select.stories.jsx`.
- Подключение стиля в `src/styles/dmc-ui.css`, экспорта в `src/lib/components/index.js`, строки в таблице `src/stories/Introduction.mdx`.
**Запрещено менять:**
- Существующие компоненты в `src/lib/components/` (кроме barrel-экспорта в `src/lib/components/index.js`), включая `Input.jsx`, `RadioBtn.jsx`, `ThemeSelect.jsx`.
- Существующие CSS-файлы в `src/styles/ds/` и `style.css` (если иное не утверждено в `tech_spec.md`).
- Другие stories в `src/stories/` (кроме `src/stories/Introduction.mdx`).
**Критерии приёмки:**
- [x] В `design_spec.md` блок `DMC-003` с `Verdict: UX_READY`; реализация соответствует wireframe компонента (состав, состояния, тема, размеры, отображение `color`/`badge`).
- [x] В `tech_spec.md` блок `DMC-003` с `Verdict: READY_FOR_REVIEW`; реализация соответствует контракту (формат `options`, props, controlled/uncontrolled, доступность, публичный API).
- [x] Создан `src/lib/components/Select.jsx` с именованным экспортом `Select` (JSX, одиночный выбор: `value`, `defaultValue`, `onChange`, `options` с поддержкой `color` и `badge`, `size` через `resolveSize` и `data-dmc-size`, `style` через `mergeStyle`, `useTheme()`).
- [x] `Select` экспортируется из `src/lib/components/index.js`.
- [x] Создан `src/styles/ds/select.css` с классами `dmc-*` (триггер, выпадающий список, опции с цветным маркером и бейджем, состояния open/selected/focus/disabled/error по стилю ДС) и подключён в `src/styles/dmc-ui.css`.
- [x] Внешний вид `Select` (фон, рамка, текст, фокус, выпадающий список) адаптируется к активной теме (`ThemeProvider`: `light`, `dark`, `gray` через `--dmc-color-*` и `useTheme().colors`) и масштабируется по `size` (`xs | s | m | l | xl`, по умолчанию `m`).
- [x] Опции в списке и выбранное значение поддерживают отображение цветного маркера (`color`) и/или бейджа (`badge`); при выборе опции в controlled и uncontrolled режимах обновляется значение и вызывается `onChange`.
- [x] Создана story `src/stories/Select.stories.jsx` (`tags: ["autodocs"]`, импорт из `"@dmc/ui"` в Docs, `argTypes` с `description`, основная и минимальная stories, демонстрация опций с `color`/`badge`, размеров и тем).
- [x] В `src/stories/Introduction.mdx` в таблицу «Компоненты» добавлена строка `Select` со ссылкой на Docs.
- [x] Команды `npm run build` и `npm test` выполняются с кодом выхода 0.
**Файлы (ожидаемые):**
- `src/lib/components/Select.jsx` (НОВЫЙ: публичный компонент `Select` в одном файле по контракту ДС)
- `src/lib/components/index.js`
- `src/styles/ds/select.css` (НОВЫЙ: стили компонента CSS-волны `dmc-*`)
- `src/styles/dmc-ui.css`
- `src/stories/Select.stories.jsx` (НОВЫЙ: Storybook Docs и stories для `Select`)
- `src/stories/Introduction.mdx`
**Зависимости:** нет
**Статус выполнения:** - [x] Выполнена
