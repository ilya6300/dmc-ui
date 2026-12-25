# Пошаговое задание для Cursor: перевод `@dmc/ui` на Tailwind 4 (ветка `drozdv-tailwind`)

> **Репозиторий:** `ilya6300/dmc-ui`
> **Рабочая ветка:** `drozdv-tailwind` (на момент составления HEAD = `0be0c4f`, совпадает с `drozd`)
> **Цель:** переделать проект и компоненты на Tailwind 4. Тему переключать классом `light` / `dark` / `gray` на `<html>`. Логику JS-методов сохранить.
> **Источник правды для цветов и размеров:** TypeScript-токены `src/shared/tokens/*` (как сейчас).

---

## 0. ЖЁСТКИЕ ПРАВИЛА (НАРУШАТЬ ЗАПРЕЩЕНО)

1. **Ветка.** Работать ТОЛЬКО в ветке `drozdv-tailwind`. Перед началом выполни `git branch --show-current` и убедись, что вывод = `drozdv-tailwind`. Если нет — ОСТАНОВИСЬ и сообщи пользователю. Не выполняй `git checkout` / `git switch` на другие ветки.
2. **Никаких коммитов.** Запрещены `git commit`, `git push`, `git merge`, `git rebase`, `git tag`, `git reset --hard`, `git checkout -- <файл>`, `git stash drop`.
3. **Строго по одному шагу.**
   - Выполни ровно ОДИН шаг.
   - Выполни ВСЕ команды из блока «Проверка» этого шага.
   - Выведи пользователю: список созданных / изменённых / удалённых файлов и фактический вывод проверок.
   - Напиши **СТОП** и жди явного подтверждения пользователя перед следующим шагом.
4. Если шаг велит остановиться или для действия не хватает решения Сергея — остановись и сообщи, чего не хватает.
5. **Логику JS-методов не менять.** Разрешено только то, что прямо написано в шаге: добавить класс, убрать инлайн-стиль оформления. Запрещено менять: обработчики событий, состояние, вычисления, `themeStore`, `resolveSize`, порталы, таймеры feedback, drag/resize `Modal`, pipeline `DataTable`, публичные пропсы и публичные экспорты.
6. **Не фантазировать.** Не придумывать цвета, размеры, имена классов, переменных, пропсов. Брать только значения из раздела 1 и из текущего кода. Если для действия не хватает решения — остановись и спроси.
7. **Сохранить CSS-поведение, которое нельзя выразить утилитами Tailwind:** `@keyframes`, `animation`, `transition`, псевдоэлементы `::before` / `::after` / `::placeholder`, `:has()`, `@media`, `color-mix()`, `!important`. Это сохранение текущего поведения, а не новое решение. Такие правила остаются обычным CSS.
8. **Не удалять** `data-dmc-theme` и `data-dmc-size`. Они остаются вместе с новыми классами.
9. **Не переименовывать** существующие классы `dmc-*`.

---

## 1. Справочник: текущее состояние ветки (проверено по коду `0be0c4f`)

### 1.1. Конфигурация

- `package.json`:
  - scripts: `build` = `vite build && tsc -p tsconfig.build.json`, `prepare` = `npm run build`, `storybook`, `build-storybook`, `test` = `vitest run --project unit`, `test:storybook` = `vitest run --project storybook`, `typecheck` = `tsc --noEmit`.
  - exports: `"."` → `dist/index.d.ts` / `dist/index.js` / `dist/index.cjs`; `"./styles.css"` → `./dist/styles.css`.
  - peerDependencies: `react >=18`, `react-dom >=18`.
  - Tailwind в зависимостях НЕТ.
- `vite.config.ts`: `plugins: [react(), dmcTokensCssPlugin()]`; `build.cssCodeSplit: false`; library mode, entry `src/index.ts`, форматы es + cjs; `external: ["react", "react-dom", "react/jsx-runtime"]`; CSS-ассет переименовывается в `styles.css`.
- `vite.dmc-tokens-plugin.ts`: виртуальный модуль `virtual:dmc-tokens.css`, содержимое = `generateTokensCss()`.
- `.storybook/main.ts`: в `viteFinal` добавляет `dmcTokensCssPlugin()` и алиасы `@`, `#`.
- `.storybook/preview.tsx`: импортирует `"virtual:dmc-tokens.css"` и `"../src/styles/ds/theme.css"`; оборачивает story в `ThemeProvider` + `StoryCanvas`; `StoryCanvas` красит фон и текст инлайн через `useTheme().colors` (`background`, `textPrimary`).
- `src/index.ts`:
  ```ts
  import "virtual:dmc-tokens.css";
  import "./styles/ds/theme.css";
  ```
- `src/vite-env.d.ts`: `declare module "virtual:dmc-tokens.css";`
- `vitest.config.ts`: наследует `vite.config`; проекты `unit` (jsdom) и `storybook` (Playwright Chromium).

### 1.2. Токены цветов (`src/shared/tokens/colors.ts`)

Бренд: `blueLg: "#2196f3"`, `blue: "#236192"`, `yellow: "#f0b323"`, `error: "#df2727"`, `green: "#3cab42"`.

| JS-ключ | CSS-переменная | light (и `:root`) | dark | gray |
|---|---|---|---|---|
| primary | `--dmc-color-primary` | `#2196f3` | `#2196f3` | `#2196f3` |
| secondary | `--dmc-color-secondary` | `#236192` | `#236192` | `#236192` |
| success | `--dmc-color-success` | `#3cab42` | `#3cab42` | `#3cab42` |
| warning | `--dmc-color-warning` | `#f0b323` | `#f0b323` | `#f0b323` |
| error | `--dmc-color-error` | `#df2727` | `#df2727` | `#df2727` |
| background | `--dmc-color-background` | `#ffffff` | `#121212` | `#3c3c3d` |
| surface | `--dmc-color-surface` | `#ffffff` | `#1e1e1e` | `#94a3b8` |
| textPrimary | `--dmc-color-text-primary` | `#1e293b` | `rgb(233, 233, 233)` | `#f8fafc` |
| textSecondary | `--dmc-color-text-secondary` | `#64748b` | `rgb(233, 233, 233)` | `#e2e8f0` |
| textSuccess | `--dmc-color-text-success` | `#ffffff` | `#ffffff` | `#ffffff` |
| textWarning | `--dmc-color-text-warning` | `#ffffff` | `#ffffff` | `#ffffff` |
| textError | `--dmc-color-text-error` | `#ffffff` | `#ffffff` | `#ffffff` |
| border | `--dmc-color-border` | `#e2e8f0` | `#383838` | `#475569` |
| toggleTrackOff | `--dmc-color-toggle-track-off` | `#cbd5e1` | `#475569` | `#475569` |
| knob | `--dmc-color-knob` | `#ffffff` | `#ffffff` | `#ffffff` |
| inputTextPrimary | `--dmc-color-input-text-primary` | `#1e293b` | `#ffffff` | `#ffffff` |
| inputTextMuted | `--dmc-color-input-text-muted` | `#64748b` | `#b3b3b3` | `#cbd5e1` |
| focusBg | `--dmc-color-focus-bg` | `#f0f7ff` | `#1e3a5f` | `#334155` |
| chipIdleBorder | `--dmc-color-chip-idle-border` | `#cbd5e1` | `#475569` | `#475569` |
| chipIdleText | `--dmc-color-chip-idle-text` | `#1e293b` | `rgb(233, 233, 233)` | `#f8fafc` |
| focusRing | `--dmc-focus-ring` | `0 0 0 3px rgba(33, 150, 243, 0.15)` | `0 0 0 3px rgba(33, 150, 243, 0.25)` | `0 0 0 3px rgba(33, 150, 243, 0.22)` |
| cardShadowColor | `--dmc-card-shadow-color` | `rgba(0, 0, 0, 0.25)` | `rgba(0, 0, 0, 0.45)` | `rgba(0, 0, 0, 0.35)` |

### 1.3. Токены размеров (`src/shared/tokens/sizes.ts`)

`SIZE_KEYS = ["xs", "s", "m", "l", "xl"]`, `FONT_FAMILY = '"Montserrat", sans-serif'`.

| JS-ключ | CSS-переменная | xs | s | m | l | xl |
|---|---|---|---|---|---|---|
| spacing | `--dmc-spacing` | 8px | 12px | 16px | 24px | 32px |
| padding | `--dmc-padding` | var(--dmc-spacing) | то же | то же | то же | то же |
| margin | `--dmc-margin` | var(--dmc-spacing) | то же | то же | то же | то же |
| borderRadius | `--dmc-border-radius` | 4px | 6px | 8px | 12px | 16px |
| fontSize | `--dmc-font-size` | 14px | 14px | 16px | 18px | 20px |
| fontScale | `--dmc-font-scale` | 0.85 | 0.92 | 1 | 1.08 | 1.16 |
| controlMinHeight | `--dmc-control-min-height` | 34px | 37px | 40px | 43px | 46px |
| controlPaddingY | `--dmc-control-padding-y` | 7px | 7px | 8px | 9px | 9px |
| controlPaddingX | `--dmc-control-padding-x` | 10px | 11px | 12px | 13px | 14px |
| controlFontSize | `--dmc-control-font-size` | 12px | 13px | 14px | 15px | 16px |
| captionFontSize | `--dmc-caption-font-size` | 10px | 11px | 12px | 13px | 14px |
| chipPaddingY | `--dmc-chip-padding-y` | 7px | 7px | 8px | 9px | 9px |
| chipPaddingX | `--dmc-chip-padding-x` | 12px | 13px | 14px | 15px | 16px |
| chipMinHeight | `--dmc-chip-min-height` | 26px | 28px | 30px | 32px | 35px |
| chipFontSize | `--dmc-chip-font-size` | 12px | 13px | 14px | 15px | 16px |
| gap | `--dmc-gap` | 7px | 7px | 8px | 9px | 9px |
| iconSize | `--dmc-icon-size` | 17px | 18px | 20px | 22px | 23px |
| toggleTrackW | `--dmc-toggle-track-w` | 31px | 33px | 36px | 39px | 42px |
| toggleTrackH | `--dmc-toggle-track-h` | 17px | 18px | 20px | 22px | 23px |
| toggleKnob | `--dmc-toggle-knob` | 13px | 14px | 16px | 18px | 19px |
| toggleKnobTranslate | `--dmc-toggle-knob-translate` | 14px | 15px | 16px | 17px | 19px |
| keypadMin | `--dmc-keypad-min` | 31px | 33px | 36px | 39px | 42px |

### 1.4. Генератор CSS токенов (`src/shared/tokens/to-css.ts`, `generateTokensCss()`)

Сейчас выдаёт блоки:
- `:root` — `--dmc-font-family`, палитра `light`, размеры `m`;
- `[data-dmc-theme="light"]`, `[data-dmc-theme="dark"]`, `[data-dmc-theme="gray"]`;
- `:root, [data-dmc-size="m"]` — размеры `m`;
- `[data-dmc-size="xs"]`, `[data-dmc-size="s"]`, `[data-dmc-size="l"]`, `[data-dmc-size="xl"]`.

### 1.5. Тема сейчас

- `src/shared/ui/theme-context/theme-provider.tsx`: рендерит `<div className="dmc-ui-root" data-dmc-theme={theme}>`, внутри `children` и `<FeedbackHost />`. `theme` берётся из `useTheme()`. Пропсы: `theme`, `onThemeChange`, `defaultTheme = "light"`. `useLayoutEffect` вызывает `themeStore.incProvider()` / `decProvider()`.
- `src/shared/context/theme.ts`: `themeStore` на `useSyncExternalStore`; при размонтировании последнего провайдера сбрасывает тему в `light`.
- `src/shared/ui/side-drawer/side-drawer.tsx`: на `.dmc-ui-drawer` стоит `data-dmc-theme={theme}`; дровер рендерится порталом в `document.body` (если `usePortal`).
- Порталы в `document.body`: `Modal` (`modal.tsx`, строка ~594), `SideDrawer` (~155), панель фильтра `DataTable` (`view/filter-panel.tsx`, ~129).
- Селекторы по теме в CSS: `src/styles/ds/theme.css` (`[data-dmc-theme]`, `.dmc-ui-root`) и `src/shared/ui/radio-btn/radio-btn.css` (строки 42, 48, 53: `[data-dmc-theme="dark"] .dmc-radio-btn__chip...`).
- `src/styles/ds/theme.css`:
  ```css
  [data-dmc-theme],
  [data-dmc-theme] *,
  .dmc-ui-root,
  .dmc-ui-root * {
    font-family: var(--dmc-font-family);
  }
  .dmc-ui-root {
    color: var(--dmc-color-text-primary);
  }
  ```

### 1.6. Размер сейчас (`data-dmc-size` на самом компоненте)

| Файл | Где ставится |
|---|---|
| `src/shared/ui/button/button.tsx` | `data-dmc-size={size}` (size по умолчанию `"m"`, тип `"s" \| "m" \| "l"`) |
| `src/shared/ui/input/input.tsx` | `data-dmc-size={resolvedSize}` (корень ~472 и key-shell ~515) |
| `src/shared/ui/toggle/toggle.tsx` | `data-dmc-size={resolvedSize}` (вариант text ~37 и switch ~56) |
| `src/shared/ui/radio-btn/radio-btn.tsx` | `data-dmc-size={resolvedSize}` (~52) |
| `src/shared/ui/icon/icon.tsx` | `data-dmc-size={!hasExplicitSize ? resolvedSize : undefined}` (~72 и ~94) |
| `src/shared/ui/select/select.tsx` | `data-dmc-size={resolvedSize}` (~264) |
| `src/shared/ui/markup-table/markup-table.tsx` | `data-dmc-size={resolveSize(size)}` (~87) |
| `src/shared/ui/container-border-title/container-border-title.tsx` | `data-dmc-size={resolvedSize}` (~27) |

`resolvedSize = resolveSize(size)` (неизвестное значение → `"m"`).
Селекторы по размеру в CSS: только `button.css` (`.dmc-button[data-dmc-size="s"|"m"|"l"]` и комбинации с `--icon` / `--round`). Остальные компоненты читают размеры через `var(--dmc-...)`, которые переопределяются на элементе с `data-dmc-size`.

### 1.7. CSS-файлы (23)

`src/styles/ds/theme.css`, `src/shared/internal/sections.module.css`,
`src/shared/feedback/feedback-host.css`, `src/shared/feedback/internal/feedback-close.css`,
`src/shared/ui/alert/alert.css`, `button/button.css`, `container-border-title/container-border-title.css`, `data-table/data-table.css`, `icon/icon.css`, `input/input.css`, `layout/layout.css`, `markup-table/markup-table.css`, `message/message.css`, `modal/modal.css`, `notification/notification.css`, `progress/progress.css`, `radio-btn/radio-btn.css`, `select/select.css`, `side-drawer/side-drawer.css`, `spinner/spinner.css`, `text/text.css`, `theme-select/theme-select.css`, `toggle/toggle.css`.

Компоненты без своего CSS: `Box`, `Container`, `Main`, `Template`, `Layout`-части используют `layout.css`.

CSS-поведение, которое ОСТАЁТСЯ обычным CSS:
- `@keyframes`: `side-drawer.css` (5: `dmc-modal-fade-in`, `dmc-modal-blur-in`, `dmc-modal-reveal-in`, `dmc-modal-gradient-in`, `dmc-modal-spotlight-in`), `progress.css` (10), `spinner.css` (2: `dmc-spin`, `dmc-mat-dash`).
- `@media`: `data-table.css` (`max-width: 36em`), `layout.css` (`max-width: 768px`, `prefers-reduced-motion`), `modal.css` (`prefers-reduced-motion`), `side-drawer.css` (`prefers-reduced-motion`, `max-width: 768px`).
- `:has()`: `input.css` (5 правил), `data-table.css` (`.dmc-data-table__hover-overlay:has(:hover)`).
- `!important`: `data-table.css`, `layout.css`, `side-drawer.css`.
- Локальные переменные компонентов `--dmc-button-*` (`button.css`) и `--dmc-input-*` (`input.css`) — оставить как есть.

### 1.8. Инлайн-цвета из `useTheme().colors` в компонентах библиотеки

| Файл : строка | Что задано инлайн |
|---|---|
| `src/shared/ui/container-border-title/container-border-title.tsx` : 28 | `color: colors.textPrimary` |
| `src/shared/ui/select/select.tsx` : 268 | `color: colors.textPrimary` |
| `src/shared/ui/select/select.tsx` : 276 | `color: colors.textSecondary` (label) |
| `src/shared/ui/select/select.tsx` : 331 | `color: colors.textSecondary` (placeholder) |
| `src/shared/ui/select/select.tsx` : 358 | `color: colors.textSecondary` (`.dmc-ui-select-empty`) |
| `src/shared/ui/markup-table/markup-table.tsx` : 91 | `color: colors.textPrimary` |
| `src/shared/ui/layout/layout-parts.tsx` : 21–22 | `color: colors.textPrimary`, `background: colors.surface` |
| `src/shared/ui/layout/layout-parts.tsx` : 47–48 | `color: colors.textPrimary`, `background: colors.surface` |
| `src/shared/ui/layout/layout-parts.tsx` : 78 | `color: colors.textPrimary` |
| `src/shared/ui/layout/layout-sider.tsx` : 58–60 | `borderColor: colors.border`, `background: colors.surface`, `color: colors.textSecondary` |
| `src/shared/ui/layout/layout-sider.tsx` : 194 | `color: colors.textPrimary` |
| `src/shared/ui/modal/modal.tsx` : 515–516, 525–526 | `background: colors.surface`, `color: colors.textPrimary` (портал) |
| `src/shared/ui/modal/modal.tsx` : 569 | `color: colors.textPrimary` (`.dmc-modal-title`) |
| `src/shared/ui/data-table/view/filter-panel.tsx` : 56–58 | `background: colors.surface`, `color: colors.textPrimary`, `border: 1px solid colors.border` (портал) |
| `src/shared/ui/data-table/view/screen.tsx` : 357 | `.dmc-data-table__menu-list`: background, color, borderColor |
| `src/shared/ui/data-table/view/screen.tsx` : 973 | `.dmc-data-table`: `color: colors.textPrimary` |
| `src/shared/ui/data-table/view/screen.tsx` : 981 | `.dmc-data-table__columns-menu`: background, color, borderColor |

Stories и `.storybook/preview.tsx` тоже используют `colors.*` — список в 1.10.

Инлайн-стили, которые НЕ являются цветами темы и остаются (вычисляются в JS): позиции/размеры `Modal` (`left`, `top`, `width`, `height`, `zIndex`, `display`), `top`/`left` панели фильтра, `width` дровера, ширины колонок и отступы групп `DataTable`, `paddingLeft`, `width`/`height` прогресса и спиннеров, `Icon` sizeStyle, `cursor` при `onClick`, пользовательский проп `style`.

### 1.9. Система Unstyled (`src/shared/internal/unstyled.tsx`)

- Внутренняя, из пакета не экспортируется (`src/shared/ui/index.ts` её не реэкспортирует).
- Превращает короткие пропсы (`d`, `w`, `h`, `p`, `px`…, `m`…, `fz`, `lh`, `bg`, `c`, `align`, `justify`, `gap`, `bd` и др.) в **инлайн-стили**.
- Цветовые слова `primary`, `secondary`, `success`, `warning`, `error`, `surface` → `var(--dmc-color-*)`; с `prefix` → `var(--dmc-<prefix>-...)`.
- Слова размера `xs`…`xl` в отступах → `var(--dmc-padding)` / `var(--dmc-margin)`, в `bd` → `var(--dmc-border-radius)`.
- `prefix="button"` у `Button`, `prefix="input"` у `Input`.
- Адаптивные значения-объекты `{ base, xs, s, m, l, xl }` считаются в JS через `window.matchMedia` (1280 / 1024 / 768 / 640 / 384 px). В компонентах библиотеки такие объекты сейчас не используются.
- Используется в: `button.tsx`, `box.tsx`, `container.tsx`, `text.tsx`, `input.tsx`, `markup-table/parts.tsx`, `internal/sections.tsx`, stories `text.stories.tsx`.
- `Sections` (`internal/sections.tsx`) построен на `Unstyled` и задаёт инлайн `borderRadius: square ? 0 : 4`.
- Тесты проверяют именно инлайн-стили: `src/shared/internal/__test__/unstyled.tsx`, `src/shared/internal/__test__/sections.tsx` (`style.display`, `style.flexDirection`), `button.test.tsx` (`button.style.padding === "var(--dmc-button-padding)"`).

### 1.10. Инлайн-цвета из `useTheme().colors` в сторис и `StoryCanvas`

| Файл : строка | Что задано инлайн |
|---|---|
| `.storybook/preview.tsx` : 20–21 (`StoryCanvas`) | `background: colors.background`, `color: colors.textPrimary` |
| `src/shared/ui/alert/alert.stories.tsx` : 84 | `color: colors.textPrimary` |
| `src/shared/ui/button/button.stories.tsx` : 19, 28, 34 | `border = "1px solid " + colors.border` (рамка ячеек), `color: colors.textSecondary` (шапка), `color: colors.textPrimary` (таблица) |
| `src/shared/ui/container-border-title/container-border-title.stories.tsx` : 11 | `color: secondary ? colors.textSecondary : colors.textPrimary` |
| `src/shared/ui/box/box.stories.tsx` : 9 | `color: colors.textSecondary` |
| `src/shared/ui/box/box.stories.tsx` : 41–43 | пример кода внутри строки документации (markdown) — НЕ менять |
| `src/shared/ui/progress/progress.stories.tsx` : 15–16, 22, 46 | `borderBottom: "1px solid " + colors.border`, `color: colors.textPrimary`, `background: colors.focusBg` |
| `src/shared/ui/layout/layout.stories.tsx` : 114, 116, 151 | `background: colors.surface`, `background: colors.primary`, `color: colors.textPrimary` |
| `src/shared/ui/input/input.stories.tsx` : 32, 41, 48 | `border = "1px solid " + colors.border`, `color: colors.textSecondary`, `color: colors.textPrimary` |
| `src/shared/ui/modal/modal.stories.tsx` : 80, 96, 118, 139, 154, 172, 201, 233 | `color: colors.textSecondary` или `colors.textPrimary` |
| `src/shared/ui/text/text.stories.tsx` : 77, 82 | `color: colors.textPrimary`; проп `c={tone ?? colors.secondary}` у `Text` |
| `src/shared/ui/select/select.stories.tsx` : 18 | `color: colors.textSecondary` |
| `src/shared/ui/spinner/spinner.stories.tsx` : 39–40, 46–47 | `borderBottom: "1px solid " + colors.border`, `color: colors.textPrimary`, `background: colors.focusBg` |
| `src/shared/ui/data-table/data-table.stories.tsx` : 103–104, 117, 157, 755, 793 | `color: colors.textPrimary` / `colors.textSecondary`; `status === "active" ? colors.success : status === "draft" ? colors.warning : colors.textSecondary` |

Жёстко записанные цвета в сторис (`"#fff"`, `"#e2e8f0"`, `"#1e293b"`, `"#f8fafc"`, `"#334155"`) — НЕ цвета из `colors.*`, их не трогать.
`src/stories/Introduction.mdx` упоминает `colors` только в тексте документации — не трогать.

---

## 2. Принятые решения Сергея (24.12.2026)

1. Переделать проект и компоненты на Tailwind 4. Логику JS-методов сохранить.
2. При переключении темы ставится класс на `<html>` с именем темы: `light`, `dark`, `gray`.
3. Класс на `<html>` ставит сам `ThemeProvider`.
4. `data-dmc-theme` на `.dmc-ui-root` и на дровере остаётся вместе с классом на `<html>`.
5. Потребитель получает готовый `dist/styles.css`; Tailwind потребителю не нужен.
6. Классы Tailwind пишутся через `@apply` внутри CSS-файлов компонентов; имена `dmc-*` сохраняются.
7. TS-токены остаются единственным источником цветов и размеров и попадают в `@theme` Tailwind.
8. Размер тоже переводится в класс на самом компоненте: `size-xs`, `size-s`, `size-m`, `size-l`, `size-xl`.
9. `data-dmc-size` остаётся вместе с классом размера.
10. Инлайн-цвета из `useTheme().colors` и система `Unstyled` переводятся на Tailwind.
11. В `dist/styles.css` подключается Tailwind **вместе со сбросом стилей (preflight)**: `@import "tailwindcss";`.
12. `Unstyled`: значения из токенов переводятся в классы Tailwind, динамические значения остаются инлайн.
13. Имена в `@theme` — вида `--color-dmc-surface` (для `--dmc-color-surface`).
14. Когда `ThemeProvider` размонтируется, класс темы на `<html>` остаётся как есть.
15. Инлайн-цвета в сторис и в `StoryCanvas` переводятся на Tailwind.
16. В `Box` строки `c="var(--dmc-color-text-primary)"` и `bd="1px solid var(--dmc-color-border)"` тоже переводятся в классы Tailwind.

---

## Шаг 0. Подготовка и фиксация исходного состояния

**Цель:** убедиться, что ветка правильная и проект собирается и тестируется до изменений.

**Файлы:** ничего не менять.

**Действия:**
1. `git branch --show-current` — должно быть `drozdv-tailwind`.
2. `git log -1 --oneline` — записать хеш.
3. `git status --short` — записать, есть ли незакоммиченные изменения (не трогать их).
4. `npm ci`
5. `npm run typecheck`
6. `npm test`
7. `npm run build`
8. `ls dist` — записать список файлов (ожидается `index.js`, `index.cjs`, `styles.css`, `index.d.ts`).
9. Сохранить копию `dist/styles.css` вне репозитория для сравнения: `cp dist/styles.css /tmp/dmc-styles-before.css`.

**Запрещено:** любые изменения файлов, любые git-команды, меняющие состояние.

**Проверка (чек-лист):**
- [ ] Ветка `drozdv-tailwind`.
- [ ] `typecheck`, `test`, `build` завершились без ошибок (если что-то падает уже сейчас — записать и сообщить).
- [ ] `dist/styles.css` существует.

**СТОП.** Жди подтверждения.

---

## Шаг 1. Установить Tailwind 4 и подключить к сборке Vite и Storybook

**Цель:** Tailwind 4 обрабатывает CSS библиотеки; на выходе по-прежнему один `dist/styles.css`; потребителю Tailwind не нужен.

**Файлы:**
- изменить: `package.json`, `package-lock.json`;
- изменить: `vite.config.ts`;
- изменить: `.storybook/main.ts` (только если Storybook не подхватывает плагин из `vite.config.ts` — проверить сборкой Storybook);
- создать: `src/styles/tailwind.css` — единая точка входа Tailwind;
- изменить: `src/index.ts` — импорт точки входа.

**Действия:**
1. `npm install -D tailwindcss@4 @tailwindcss/vite@4`. Записать установленные точные версии.
2. В `vite.config.ts` добавить `tailwindcss()` из `@tailwindcss/vite` в `plugins` рядом с `react()` и `dmcTokensCssPlugin()`. Остальные настройки (`cssCodeSplit: false`, `assetFileNames` → `styles.css`, `external`) НЕ менять.
3. Создать `src/styles/tailwind.css` с таким содержимым (решение 11: с preflight):
   ```css
   @import "tailwindcss";
   ```
4. В `src/index.ts` добавить импорт `"@/..."` НЕ использовать; добавить `import "./styles/tailwind.css";` рядом с существующими импортами CSS. Существующие `import "virtual:dmc-tokens.css"` и `import "./styles/ds/theme.css"` не удалять.
5. В `.storybook/preview.tsx` добавить `import "../src/styles/tailwind.css";`.
6. `npm run build-storybook` — если падает из-за отсутствия Tailwind, добавить `tailwindcss()` в `viteFinal` в `.storybook/main.ts`.

**Про preflight:** `@import "tailwindcss";` включает сброс стилей Tailwind (preflight). Он попадёт в `dist/styles.css` и может изменить стили страницы потребителя и вид компонентов, которые полагались на стили браузера по умолчанию (например, отступы `button`, списков, заголовков). Сергей решил подключать preflight. Не отключать его. Если после сборки вид компонента в Storybook изменился из-за preflight — не исправлять самостоятельно, записать в отчёт, какой компонент и что изменилось.

**Запрещено:** добавлять `tailwind.config.js` старого формата v3, PostCSS-конфиг, менять имена выходных файлов, удалять `dmcTokensCssPlugin`, менять компоненты.

**Проверка:**
```
npm run typecheck
npm test
npm run build
ls dist
npm run build-storybook
```
- [ ] В `dist` ровно один CSS-файл `styles.css`.
- [ ] `dist/styles.css` содержит все прежние правила компонентов (сравнить с `/tmp/dmc-styles-before.css`: `diff <(sort /tmp/dmc-styles-before.css) <(sort dist/styles.css) | head -50` — допускаются только добавленные строки Tailwind).
- [ ] `tailwindcss` и `@tailwindcss/vite` находятся в `devDependencies`, а не в `dependencies`/`peerDependencies`.
- [ ] Storybook собирается.
- [ ] В `dist/styles.css` есть preflight (например, правило сброса `margin`/`padding` для `*`). Если визуально что-то изменилось — перечислено в отчёте.

**СТОП.** Жди подтверждения.

---

## Шаг 2. Перенести TS-токены в `@theme` Tailwind (генерацией, без ручного дублирования)

**Цель:** Tailwind знает токены `--dmc-*` через `@theme`, значения берутся из `src/shared/tokens/*`, руками не переписываются.

**Файлы:**
- изменить: `src/shared/tokens/to-css.ts` (или создать `src/shared/tokens/to-theme.ts`);
- изменить: `vite.dmc-tokens-plugin.ts` (если нужен отдельный виртуальный модуль);
- изменить: `src/styles/tailwind.css`;
- изменить/создать: тест `src/shared/tokens/__test__/to-css.test.ts` (добавить проверки, существующие не удалять).

**Действия:**
1. Написать функцию, которая генерирует блок `@theme inline { ... }` из `COLOR_KEY_TO_CSS_VAR`. В блок попадают ТОЛЬКО переменные вида `--dmc-color-<имя>` (20 штук: от `primary` до `chipIdleText` в таблице 1.2). Имя в `@theme` строится так: `--dmc-color-<имя>` → `--color-dmc-<имя>` (решение 13). Примеры:
   - `--dmc-color-surface` → `--color-dmc-surface: var(--dmc-color-surface);`
   - `--dmc-color-text-primary` → `--color-dmc-text-primary: var(--dmc-color-text-primary);`
   - `--dmc-color-toggle-track-off` → `--color-dmc-toggle-track-off: var(--dmc-color-toggle-track-off);`
   Из этих имён Tailwind сделает утилиты `bg-dmc-surface`, `text-dmc-text-primary`, `border-dmc-border` и т.п.
   `--dmc-focus-ring`, `--dmc-card-shadow-color`, `--dmc-font-family` и токены размеров (`SIZE_KEY_TO_CSS_VAR`) в `@theme` НЕ добавлять: для них имена вида `--color-dmc-*` не подходят, а другие имена Сергей не задавал. Для них в `@apply` использовать произвольные значения, например `shadow-[var(--dmc-focus-ring)]`, `p-[var(--dmc-padding)]`.
   Каждая строка ссылается на существующую переменную. Значения цветов в этот блок НЕ копировать — только ссылки `var(--dmc-*)`.
   - `@theme inline` нужен, чтобы утилиты Tailwind читали текущее значение `--dmc-*` (которое меняется темой и размером), а не зафиксированное значение.
2. Отдавать этот блок через тот же механизм виртуального CSS, что и сейчас (`virtual:dmc-tokens.css`), либо через новый виртуальный модуль. В `src/styles/tailwind.css` подключить его.
3. Других имён в `@theme` не придумывать.
4. Существующие блоки `:root`, `[data-dmc-theme=...]`, `[data-dmc-size=...]` в `generateTokensCss()` НЕ удалять и НЕ менять их значения.

**Запрещено:** менять значения токенов, добавлять новые цвета, переименовывать `--dmc-*`.

**Проверка:**
```
npm run typecheck
npm test
npm run build
grep -c -- "--dmc-color-error: #df2727" dist/styles.css
grep -c "@theme" dist/styles.css
```
- [ ] В `dist/styles.css` есть блок `@theme`.
- [ ] Значения из таблиц 1.2 и 1.3 не изменились.
- [ ] В сгенерированном блоке `@theme inline` ровно 20 строк `--color-dmc-*: var(--dmc-color-*);`.
- [ ] В `@theme` нет вручную вписанных hex-значений (только `var(--dmc-*)`).
- [ ] В `dist/styles.css` есть утилиты `bg-dmc-surface` или `text-dmc-text-primary` ИЛИ они появятся позже, когда класс будет использован (Tailwind не выводит неиспользуемые утилиты). Если их нет — проверить, что блок `@theme inline` попал в исходный CSS, и записать это в отчёт.
- [ ] Тест `to-css.test.ts` проходит.

**СТОП.** Жди подтверждения.

---

## Шаг 3. Класс темы на `<html>` от `ThemeProvider`, `data-dmc-theme` остаётся

**Цель:** `ThemeProvider` ставит на `document.documentElement` класс `light`, `dark` или `gray`. `data-dmc-theme` на `.dmc-ui-root` и на дровере остаётся.

**Файлы:**
- изменить: `src/shared/ui/theme-context/theme-provider.tsx`;
- изменить: `src/shared/tokens/to-css.ts`;
- изменить: `src/shared/hooks/__test__/use-theme.test.tsx` (добавить проверки).

**Действия:**
1. В `theme-provider.tsx` добавить `useLayoutEffect`, который:
   - если `typeof document === "undefined"` — ничего не делает (защита для SSR);
   - удаляет с `document.documentElement` классы `light`, `dark`, `gray`, КРОМЕ текущего;
   - добавляет класс текущего `theme`.
   Другие классы на `<html>` не трогать.
   Зависимость эффекта: `[theme]`.
2. `<div className="dmc-ui-root" data-dmc-theme={theme}>` оставить без изменений. `themeStore` не менять.
3. В `generateTokensCss()` добавить к селекторам тем классы на `html`, сохранив старые:
   - `html.light, [data-dmc-theme="light"]`
   - `html.dark, [data-dmc-theme="dark"]`
   - `html.gray, [data-dmc-theme="gray"]`
   Значения внутри блоков не менять.
4. При размонтировании `ThemeProvider` класс темы на `<html>` НЕ снимать (решение 14). Функцию очистки в `useLayoutEffect` не добавлять.
5. В тест `use-theme.test.tsx` добавить проверки: после рендера `ThemeProvider defaultTheme="dark"` у `document.documentElement` есть класс `dark` и нет `light`/`gray`; у `.dmc-ui-root` по-прежнему `data-dmc-theme="dark"`. После каждого теста сбрасывать классы `<html>`.

**Запрещено:** удалять `data-dmc-theme`, менять `ThemeSelect`, менять логику controlled/uncontrolled.

**Проверка:**
```
npm run typecheck
npm test
npm run build
grep -n "html.dark" dist/styles.css
grep -n 'data-dmc-theme="dark"' dist/styles.css
```
- [ ] `html.light`, `html.dark`, `html.gray` есть в `dist/styles.css`.
- [ ] `[data-dmc-theme="..."]` остались.
- [ ] `data-dmc-theme={theme}` остался в `theme-provider.tsx` и `side-drawer.tsx`.

**СТОП.** Жди подтверждения.

---

## Шаг 4. Классы размера `size-xs` … `size-xl` на компонентах, `data-dmc-size` остаётся

**Цель:** каждый компонент, который сейчас ставит `data-dmc-size`, дополнительно получает класс `size-<размер>` на том же элементе.

**Файлы (изменить):**
- `src/shared/ui/button/button.tsx`
- `src/shared/ui/input/input.tsx` (оба места)
- `src/shared/ui/toggle/toggle.tsx` (оба места)
- `src/shared/ui/radio-btn/radio-btn.tsx`
- `src/shared/ui/icon/icon.tsx` (оба места; класс добавлять только когда ставится `data-dmc-size`, т.е. при `!hasExplicitSize`)
- `src/shared/ui/select/select.tsx`
- `src/shared/ui/markup-table/markup-table.tsx`
- `src/shared/ui/container-border-title/container-border-title.tsx`
- `src/shared/tokens/to-css.ts`
- тесты этих компонентов (добавить проверки классов).

**Действия:**
1. На каждом элементе из таблицы 1.6 добавить в `className` (через существующий `cls(...)`) строку `size-${значение}`, где значение — то же, что записывается в `data-dmc-size` этого элемента.
2. `data-dmc-size` не удалять. Логику `resolveSize` не менять.
3. В `generateTokensCss()` добавить селекторы классов рядом со старыми, значения не менять:
   - `:root, [data-dmc-size="m"], .size-m`
   - `[data-dmc-size="xs"], .size-xs`
   - `[data-dmc-size="s"], .size-s`
   - `[data-dmc-size="l"], .size-l`
   - `[data-dmc-size="xl"], .size-xl`
4. **Конфликт имён (Q4):** в Tailwind 4 есть встроенная утилита `size-*` (одновременно `width` и `height`). Нужно проверить, не создаёт ли Tailwind правило `.size-m` и т.п. Если в `dist/styles.css` появится правило Tailwind для `.size-xs/.size-s/.size-m/.size-l/.size-xl`, задающее `width`/`height`, — НЕ переименовывать классы, остановиться и сообщить.
5. Селекторы `button.css` по `[data-dmc-size]` не менять (атрибут остаётся).

**Запрещено:** удалять `data-dmc-size`, менять допустимые значения размера, вешать класс размера на `html` или `.dmc-ui-root`.

**Проверка:**
```
npm run typecheck
npm test
npm run build
grep -n "data-dmc-size" -r src/shared/ui | wc -l
grep -nE "\.size-(xs|s|m|l|xl)" dist/styles.css
```
- [ ] Все элементы из таблицы 1.6 имеют и `data-dmc-size`, и класс `size-*` с тем же значением.
- [ ] В `dist/styles.css` нет правил Tailwind, которые задают `width`/`height` для `.size-xs`…`.size-xl` (иначе стоп, Q4).

**СТОП.** Жди подтверждения.

---

## Шаг 5. Переписать CSS компонентов через `@apply`, сохранив имена `dmc-*`

**Цель:** оформление компонентов записано классами Tailwind через `@apply` внутри их CSS-файлов. Имена классов `dmc-*` прежние. Вид компонентов не меняется.

**Файлы:** все CSS из списка 1.7.

**Действия (для каждого CSS-файла по очереди, в порядке списка 1.7):**
1. Открыть файл. Для каждого обычного объявления (`display: flex`, `align-items: center`, `cursor: pointer` и т.п.) заменить его на `@apply` с эквивалентной утилитой Tailwind, если такая утилита даёт ТОЧНО то же значение.
2. Если значение — цветовой токен `var(--dmc-color-<имя>)` — использовать утилиту из `@theme` (шаг 2), например `@apply bg-dmc-surface;`, `@apply text-dmc-text-primary;`, `@apply border-dmc-border;`.
   Если значение — другой токен (`var(--dmc-padding)`, `var(--dmc-focus-ring)`, `var(--dmc-button-*)` и т.п.) — использовать произвольное значение, например `@apply p-[var(--dmc-padding)];`.
3. Если точного эквивалента нет (например, особое значение `letter-spacing: 0.04em`, `text-transform: uppercase` можно; но сложные `box-shadow`, `transition` со списком свойств) — оставить объявление обычным CSS. Не подгонять значение под ближайшую утилиту.
4. Оставить обычным CSS (правило 7 раздела 0): `@keyframes`, `animation`, `transition`, `::before`/`::after`/`::placeholder`, `:has()`, `@media`, `color-mix()`, `!important`, локальные переменные `--dmc-button-*` и `--dmc-input-*`.
5. Селекторы не менять. Состояния (`:hover`, `:disabled`, `[data-active="true"]`, `[data-color=...]`, `[data-variant=...]`) оставить в селекторах как есть.
6. Если CSS-файл с `@apply` не видит Tailwind, добавить в начало файла `@reference "../.../styles/tailwind.css";` с правильным относительным путём. `sections.module.css` (CSS-модуль) — `@apply` не добавлять без необходимости, правило `.side svg { display: block; }` можно оставить.
7. После каждого файла: `npm run build` и сравнение с исходным видом в Storybook.

**Запрещено:** переименовывать классы, переносить классы Tailwind в `className` JSX (решение: `@apply` внутри CSS), удалять анимации, менять значения.

**Проверка:**
```
npm run typecheck
npm test
npm run build
ls dist
npm run build-storybook
```
- [ ] Один `dist/styles.css`.
- [ ] В `dist/styles.css` нет текста `@apply` (Tailwind его раскрыл).
- [ ] Все `@keyframes` из 1.7 на месте: `grep -c "@keyframes" dist/styles.css` — сравнить с числом до изменений.
- [ ] Все `@media` и `:has(` на месте.
- [ ] Имена `dmc-*` не изменились.

**СТОП.** Жди подтверждения.

---

## Шаг 6. Перевести инлайн-цвета из `useTheme().colors` на CSS-классы с Tailwind

**Цель:** цвета темы в компонентах из таблицы 1.8 задаются CSS (через `@apply` и `var(--dmc-*)`), а не инлайн-стилем.

**Файлы (изменить):** все файлы из таблицы 1.8 и их CSS-файлы:
- `container-border-title.tsx` + `container-border-title.css`
- `select.tsx` + `select.css`
- `markup-table.tsx` + `markup-table.css`
- `layout-parts.tsx`, `layout-sider.tsx` + `layout.css`
- `modal.tsx` + `modal.css`
- `data-table/view/filter-panel.tsx`, `data-table/view/screen.tsx` + `data-table.css`

**Действия:**
1. Для каждого места из таблицы 1.8 перенести цветовые свойства в правило CSS существующего класса этого элемента:
   - `colors.textPrimary` → `var(--dmc-color-text-primary)`
   - `colors.textSecondary` → `var(--dmc-color-text-secondary)`
   - `colors.surface` → `var(--dmc-color-surface)`
   - `colors.border` → `var(--dmc-color-border)`
   Записать через `@apply`, например `@apply text-[var(--dmc-color-text-primary)];`.
2. Убрать из `style` только цветовые свойства. Остальные инлайн-свойства (размеры, позиции, пользовательский `style`) оставить.
3. Если после удаления цветов `useTheme()` в файле больше не используется — убрать неиспользуемый вызов и импорт. Если используется (например, `theme`) — оставить.
4. Если у элемента из таблицы 1.8 нет своего класса `dmc-*` — НЕ придумывать имя класса, остановиться и спросить.
5. Порталы (`Modal`, панель фильтра `DataTable`) после переноса будут брать цвета через `--dmc-*`. Эти переменные задаются на `[data-dmc-theme]` и, после шага 3, на `html.light/dark/gray`. Проверить в Storybook, что `Modal` и фильтр `DataTable` меняют цвета при переключении темы.
6. `data-table.test.tsx` строка ~184 проверяет `openPanel?.style.backgroundColor` — если проверка перестала проходить из-за переноса цвета в CSS, заменить её на проверку класса, не меняя смысл теста.
7. Публичный `useTheme().colors` остаётся экспортированным (удалять его Сергей не решал).

**Сторис и `StoryCanvas` (решение 15):**
8. В `.storybook/preview.tsx` у `StoryCanvas` убрать из `style` свойства `background` и `color` и добавить `className="bg-dmc-background text-dmc-text-primary"`. `minHeight` и `boxSizing` оставить в `style`.
9. В сторис из таблицы 1.10 заменить инлайн-цвета из `colors.*` на классы Tailwind в `className` элемента:
   - `color: colors.textPrimary` → `text-dmc-text-primary`
   - `color: colors.textSecondary` → `text-dmc-text-secondary`
   - `background: colors.surface` → `bg-dmc-surface`
   - `background: colors.primary` → `bg-dmc-primary`
   - `background: colors.focusBg` → `bg-dmc-focus-bg`
   - `border` / `borderBottom: "1px solid " + colors.border` → `border border-solid border-dmc-border` / `border-b border-solid border-b-dmc-border`. Если после этого рамка выглядит иначе (толщина или стиль), остановиться и сообщить.
   - Условный цвет (`secondary ? ... : ...`, `status === ...`) → условный класс с теми же условиями. Условия не менять.
   - Остальные инлайн-свойства (`padding`, `margin`, `fontSize`, `display`, `gap` и т.п.) оставить в `style`.
   - Если у элемента уже есть `className`, дописать классы к нему.
10. `text.stories.tsx` : 82, `c={tone ?? colors.secondary}` — это проп компонента, а не стиль. Заменить `colors.secondary` на ключевое слово токена `"secondary"` (оно даёт `var(--dmc-color-secondary)` той же темы). Если `tone` задан, поведение не меняется.
11. Пример кода внутри строки документации `box.stories.tsx` : 41–43 и текст `Introduction.mdx` не менять.
12. Если после удаления цветов `useTheme()` в сторис больше не нужен — убрать неиспользуемый вызов и импорт.
13. Классы в сторис писать полными строками (`"text-dmc-text-primary"`), не собирать из частей (`"text-dmc-" + x`), иначе Tailwind их не найдёт. Для условного цвета писать обе полные строки.

**Запрещено:** менять логику компонентов, удалять проп `style`, менять порядок слияния `mergeStyle` для оставшихся свойств.

**Проверка:**
```
npm run typecheck
npm test
npm run build
rg -n "colors\.(textPrimary|textSecondary|surface|border|background)" src/shared/ui --glob '!*.stories.tsx'
rg -n "colors\." src/shared/ui --glob '*.stories.tsx' .storybook/preview.tsx
npm run build-storybook
```
- [ ] В компонентах библиотеки (не stories) нет инлайн-цветов из `colors.*` из таблицы 1.8.
- [ ] В сторис и `.storybook/preview.tsx` `colors.*` остался только в примере кода внутри строки документации `box.stories.tsx`.
- [ ] Вычисляемые инлайн-стили (размеры, позиции) на месте.
- [ ] `useTheme().colors` по-прежнему доступен из пакета.

**СТОП.** Жди подтверждения.

---

## Шаг 7. Перевести систему Unstyled на Tailwind

**Цель (решение 12):** в `Unstyled` значения из токенов задаются классами Tailwind, динамические значения остаются инлайн. Результат на экране не меняется.

**Что считать значением из токена.** Ключевые слова, которые функция `keywordCss` в `src/shared/internal/unstyled.tsx` сейчас превращает в `var(--dmc-...)`, и две строки из `Box` (решение 16):
- `bg` и `c` со значением `primary`, `secondary`, `success`, `warning`, `error`, `surface`;
- `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl` со значением `base`, `xs`, `s`, `m`, `l`, `xl` → `var(--dmc-padding)` (с `prefix` → `var(--dmc-<prefix>-padding)`);
- `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` с теми же значениями → `var(--dmc-margin)` (с `prefix` → `var(--dmc-<prefix>-margin)`);
- `bd` с теми же значениями → `var(--dmc-border-radius)` (с `prefix` → `var(--dmc-<prefix>-border-radius)`). Сейчас это значение записывается в свойство `border`. Сохранить именно свойство `border`.
- `c="var(--dmc-color-text-primary)"` в `src/shared/ui/box/box.tsx` : 35;
- `bd="1px solid var(--dmc-color-border)"` в `src/shared/ui/box/box.tsx` : 36.

**Что остаётся инлайн (динамические и не токенные значения):** числа (`gap={10}`, `p={24}`, `fz={16}`, `p={compact ? 0 : ...}` при `0`), CSS-строки, кроме двух строк `Box` из решения 16 (`w={w ?? "100%"}`, `bg="#fff"`, `c="red"`), строки `p={sized.p}` вида `"4px 8px"` в `Sections`, ключевые слова раскладки (`d`, `align`, `justify`, `wrap`, `dir`, `pos`, `flex`), адаптивные объекты `{ base, xs, ... }`.

**Файлы:**
- изменить: `src/shared/internal/unstyled.tsx`;
- изменить: тесты `src/shared/internal/__test__/unstyled.tsx`, `src/shared/ui/button/button.test.tsx`.

**Действия:**
1. В `unstyled.tsx` для каждого пропа из списка «значение из токена» вместо записи в инлайн-стиль добавить в `className` элемента класс-утилиту Tailwind. Класс выбирать по CSS-свойству, в которое `Unstyled` сейчас пишет значение (см. `STYLE_PROPS`):
   - `bg="<имя>"` → `bg-dmc-<имя>` (например, `bg="surface"` → `bg-dmc-surface`);
   - `c="<имя>"` → `text-dmc-<имя>` (например, `c="secondary"` → `text-dmc-secondary`);
   - `p="<размер>"` → `p-[var(--dmc-padding)]`, с `prefix="button"` → `p-[var(--dmc-button-padding)]`;
   - `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` с размером → та же схема: утилита этого свойства с произвольным значением `var(--dmc-padding)` / `var(--dmc-margin)` (с `prefix` — `var(--dmc-<prefix>-padding)` / `var(--dmc-<prefix>-margin)`). `px` и `mx` сейчас пишут `padding-inline` и `margin-inline`, `py` и `my` — `padding-block` и `margin-block`. Если утилита Tailwind пишет другое свойство, остановиться и спросить.
   - `bd="<размер>"` сейчас пишет свойство `border` со значением `var(--dmc-border-radius)`. Если нет утилиты Tailwind, которая задаёт именно свойство `border` этим значением, остановиться и спросить.
   - `c="var(--dmc-color-text-primary)"` (`Box`, строка 35) → класс `text-dmc-text-primary`. Инлайн `color` для этого значения больше не ставить.
   - `bd="1px solid var(--dmc-color-border)"` (`Box`, строка 36) → классы `border border-solid border-dmc-border`. Инлайн `border` для этого значения больше не ставить. Сейчас `Box` задаёт `borderRadius: 12` инлайн в `style`, это оставить. Если после замены рамка `Box` выглядит иначе (толщина, стиль или скругление), остановиться и сообщить.
   - Эти две строки распознавать в `unstyled.tsx` по точному совпадению строки. Сами пропсы в `box.tsx` не менять.
   - Имена классов писать в коде полными строками (таблица соответствия «проп + ключевое слово → класс»), НЕ собирать строку из частей вроде `"bg-dmc-" + value`: Tailwind находит только полные имена классов в исходниках.
2. Все остальные значения обрабатывать как сейчас, инлайн.
3. Существующий `className` элемента сохранить, классы дописать к нему. `style` по-прежнему объединять последним, чтобы пользовательский `style` перекрывал значения `Unstyled`, как сейчас. `prefix` по-прежнему не должен попадать в DOM. Логику `matchMedia`, `resolveResponsive`, выбор `StaticUnstyled` / `ResponsiveUnstyled` не менять.
4. **Каскад.** Сейчас значение стоит инлайн и поэтому сильнее правил CSS компонента. Например, `.dmc-text` задаёт `color: var(--dmc-color-text-primary)`, а `Text` с `c="primary"` перекрывает его инлайн-цветом; `.dmc-markup-table__th` задаёт свой `background`. Утилиты Tailwind лежат в `@layer utilities` и могут проиграть обычному CSS компонента. После изменения проверить в Storybook `Text` с `c="primary"`, `MarkupTable` с `bg`/`c`, `Box`, `Container`, `Button` во всех трёх темах. Если класс токена проиграл правилу компонента и вид изменился — НЕ добавлять `!important`, остановиться и сообщить, какой элемент и какое правило.
5. Тесты:
   - `unstyled.tsx`, тест «maps color keywords to theme variables»: вместо `node.style.background === "var(--dmc-color-primary)"` проверять наличие класса `bg-dmc-primary` и отсутствие `background` в `style`; аналогично для `color`.
   - «maps spacing keywords to fixed theme variables» и «inserts prefix into loaded theme variables»: проверять классы вместо инлайн-стилей, смысл проверок сохранить. Проверку `prefix` в атрибутах оставить.
   - Остальные тесты `unstyled.tsx` (числа, строки, `style`) не менять.
   - `button.test.tsx` строка ~29 `button.style.padding === "var(--dmc-button-padding)"`: заменить на проверку класса `p-[var(--dmc-button-padding)]`.
   - `sections.tsx` проверяет `display` и `flexDirection` — они остаются инлайн, тест не менять.

**Запрещено:** менять публичные пропсы компонентов, менять `Sections` metrics, переводить в классы значения из списка «остаётся инлайн», использовать `!important`.

**Проверка:**
```
npm run typecheck
npm test
npm run build
npm run build-storybook
rg -n "style" src/shared/internal/unstyled.tsx
```
- [ ] Ключевые слова токенов дают классы, динамические значения остались инлайн.
- [ ] `Box`, `Container`, `Button`, `Input`, `Text`, `MarkupTable`, `Sections` в Storybook выглядят как до шага, во всех трёх темах.
- [ ] Пользовательский `style` по-прежнему перекрывает значения `Unstyled`.
- [ ] У `Box` нет инлайн `color` от `c="var(--dmc-color-text-primary)"` и нет инлайн `border` от `bd="1px solid var(--dmc-color-border)"`; вместо них стоят классы `text-dmc-text-primary` и `border border-solid border-dmc-border`.
- [ ] Рамка и скругление `Box` выглядят как до шага.

**СТОП.** Жди подтверждения.

---

## Шаг 8. Тесты и Storybook — итоговая проверка

**Цель:** убедиться, что всё работает вместе.

**Файлы:** только тесты, если нужно добавить проверки; продакшн-код не менять без причины.

**Действия:**
1. `npm run typecheck`
2. `npm test`
3. `npm run test:storybook` (если нет браузера Playwright — записать ошибку)
4. `npm run build`
5. `npm run build-storybook`
6. `npm run storybook` — вручную проверить: переключение темы Light / Dark / Gray в тулбаре меняет класс на `<html>`; `Modal`, `SideDrawer`, фильтр `DataTable` окрашены темой; компоненты разных размеров выглядят как раньше.

**Проверка (чек-лист):**
- [ ] Все команды без ошибок.
- [ ] Один `dist/styles.css`.
- [ ] `git status --short` — список изменённых файлов выведен пользователю.
- [ ] Ничего не закоммичено и не запушено.

**СТОП.** Конец задания.
