# ТЗ для Cursor: исправление шрифтов и простые оптимизации в ветке drozdv-tailwind

Репозиторий: https://github.com/ilya6300/dmc-ui.git
Ветка: drozdv-tailwind
Базовый коммит: dea87c8 («Перевести тему на React Context и убрать зависание Storybook при смене темы», 25.12.2026 09:32 МСК)
Эталон для сравнения шрифтов: ветка drozd, коммит 0be0c4f

---

## 0. Жёсткие правила (прочитать до начала работы)

1. Работать **только** в ветке drozdv-tailwind. Перед началом проверить, что HEAD = dea87c8 (см. Шаг 0).
2. **Не делать** git commit, git push, git merge, git rebase, git stash, git reset, git checkout других веток. Ничего не отправлять на GitHub.
3. Выполнять шаги **строго по порядку**: Шаг 0 → Шаг 1 → Шаг 2 → Шаг 3 → Шаг 4.
4. После **каждого** шага выполнить проверки этого шага и **остановиться**. Если проверка не прошла — **не переходить** к следующему шагу, не «чинить» другими способами, а остановиться и описать, что именно не совпало.
5. Не менять публичный API библиотеки (экспорты из src/index.ts и src/shared/ui/**/index.ts), имена классов dmc-*, атрибуты data-dmc-theme и data-dmc-size, логику компонентов.
6. Не придумывать значения. Все значения шрифтов брать **только** из этого ТЗ; они сверены с drozd (0be0c4f) один в один.
7. Менять только те строки, которые указаны в шаге. Соседние строки, отступы и порядок остальных правил не трогать.

### Что делать ЗАПРЕЩЕНО (вне объёма работы)

- **НЕ трогать** tsconfig.build.json (в том числе не исключать src/stories).
- **НЕ включать** минификацию ESM dist/index.js (не добавлять build.minify и подобные настройки в vite.config.ts).
- **НЕ удалять** публичные экспорты токенов и метрик: LEGACY_M_TOKENS, FONT_SCALE, getFontScale, scalePx, controlSizes, rootMetrics, MAST_BLUE, LIGHT_GREY, getCardShadow, tokens и любые другие экспорты.
- **НЕ трогать** themeStore, ThemeProvider, useTheme (файлы src/shared/context/theme.ts, src/shared/ui/theme-context/theme-provider.tsx, src/shared/hooks/use-theme.ts) и .storybook/preview.tsx.
- **НЕ трогать** src/shared/internal/unstyled.tsx. Там есть строки text-[var(--dmc-button-color-...)] — это **цвета текста кнопки**, а не размер шрифта. Их менять нельзя.
- **НЕ редактировать** файлы в .plans/, *.md, *.mdx.
- **НЕ удалять** вручную файлы из dist/. Файлы dist/index.js и dist/index.cjs отслеживаются git, хотя dist/ есть в .gitignore. После npm run build они могут стать «изменёнными» — это нормально, их не коммитить и не откатывать.
- Не исправлять «заодно» другие неиспользуемые места, которых нет в этом ТЗ (например src/shared/ui/data-table/types.ts:22 и src/shared/ui/layout/layout.test.tsx:3).

---

## 1. Справка: точное текущее состояние (проверено на dea87c8)

### 1.1. Регрессия шрифтов после перехода на Tailwind 4

Tailwind 4 понимает font-[var(--x)] как **font-weight**, а text-[var(--x)] как **color**. Поэтому:

- font-[var(--dmc-font-family)] в сборке превратился в font-weight:var(--dmc-font-family). Montserrat (он записан в переменной --dmc-font-family) **нигде не применяется**.
- text-[var(--dmc-...-font-size...)] в сборке **пропал**: своего font-size нет у Select, Toggle, RadioBtn и MarkupTable.

В текущем dist/styles.css (после npm run build):

| Проверка | Сейчас |
|---|---|
| font-weight:var(--dmc-font-family) | 8 вхождений (должно стать 0) |
| font-family:var(--dmc-font-family) | 0 вхождений (должно стать 4) |
| font-size:var(--dmc-font-size) | 0 (должно стать 1) |
| font-size:var(--dmc-caption-font-size,12px) | 0 (должно стать 4) |
| font-size:var(--dmc-control-font-size,14px) | 2 (должно стать 7) |
| font-size:var(--dmc-chip-font-size,14px) | 0 (должно стать 1) |

Все места с font-[var( и text-[var( в репозитории (поиск по всем файлам, кроме node_modules и .git):

| Файл:строка | Что там | Что делать |
|---|---|---|
| src/styles/ds/theme.css:9 | font-[var(--dmc-font-family)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:4 | font-[var(--dmc-font-family)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:8 | text-[var(--dmc-caption-font-size,12px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:16 | font-[var(--dmc-font-family)] и text-[var(--dmc-control-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:64 | text-[var(--dmc-control-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:86 | text-[var(--dmc-caption-font-size,12px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:96 | text-[var(--dmc-caption-font-size,12px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:100 | text-[var(--dmc-control-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/select/select.css:104 | text-[var(--dmc-caption-font-size,12px)] | исправить (Шаг 1) |
| src/shared/ui/theme-select/theme-select.css:12 | font-[var(--dmc-font-family)] | исправить (Шаг 1) |
| src/shared/ui/toggle/toggle.css:4 | text-[var(--dmc-control-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/toggle/toggle.css:13 | text-[var(--dmc-control-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/radio-btn/radio-btn.css:8 | text-[var(--dmc-chip-font-size,14px)] | исправить (Шаг 1) |
| src/shared/ui/markup-table/markup-table.css:4 | text-[var(--dmc-font-size)] | исправить (Шаг 1) |
| src/shared/internal/unstyled.tsx:338–343 | text-[var(--dmc-button-color-...)] — это **цвет** | **НЕ трогать** |
| .plans/dmc-ui-drozdv-tailwind-tasks.md:507 | текст старого задания | **НЕ трогать** |

Сверка с drozd (0be0c4f): все значения ниже взяты из CSS ветки drozd без изменений.

| Правило | Как было на drozd |
|---|---|
| [data-dmc-theme] ... .dmc-ui-root * | font-family: var(--dmc-font-family); |
| .dmc-ui-select | font-family: var(--dmc-font-family); |
| .dmc-ui-select-caption | font-size: var(--dmc-caption-font-size, 12px); |
| .dmc-ui-select-trigger | font-family: var(--dmc-font-family); font-size: var(--dmc-control-font-size, 14px); |
| .dmc-ui-select-option | font-size: var(--dmc-control-font-size, 14px); |
| .dmc-ui-select-badge | font-size: var(--dmc-caption-font-size, 12px); |
| .dmc-ui-select-check | font-size: var(--dmc-caption-font-size, 12px); |
| .dmc-ui-select-empty | font-size: var(--dmc-control-font-size, 14px); |
| .dmc-ui-select-error | font-size: var(--dmc-caption-font-size, 12px); |
| .dmc-theme-select-control | font-family: var(--dmc-font-family); |
| .dmc-toggle | font-size: var(--dmc-control-font-size, 14px); |
| .dmc-toggle__label | font-size: var(--dmc-control-font-size, 14px); |
| .dmc-radio-btn__chip | font-size: var(--dmc-chip-font-size, 14px); |
| .dmc-markup-table | font-size: var(--dmc-font-size); |

### 1.2. Лишние глобальные классы в dist/styles.css

Tailwind сканирует весь проект, включая стори, тесты и Markdown. Из-за обычных слов в этих файлах в dist/styles.css попадают глобальные классы, которые не использует ни один компонент: .collapse, .absolute, .container (плюс 5 медиазапросов @media(min-width:40rem) … 96rem), .grid, .inline-block, .shrink, .uppercase, .shadow-\[var\(--dmc-focus-ring\)\], .transition-all. Глобальный .container особенно опасен: он может изменить вид класса .container в приложении, которое подключит библиотеку.

Сейчас src/styles/tailwind.css:

~~~css
@import "tailwindcss";
@import "virtual:dmc-theme.css";
~~~

Размер dist/styles.css сейчас: 93 197 байт (gzip 13 757).

**Важная деталь (проверено сборкой Storybook):** стори сами используют несколько классов Tailwind в className: bg-dmc-focus-bg, text-dmc-text-secondary, border-b, border-b-dmc-border (файлы button.stories.tsx, input.stories.tsx, progress.stories.tsx, spinner.stories.tsx, select.stories.tsx, modal.stories.tsx, box.stories.tsx, data-table.stories.tsx, container-border-title.stories.tsx). Если просто исключить стори из сканирования, эти классы пропадут **и из CSS Storybook**, и оформление этих стори сломается. Поэтому в Шаге 2 эти 4 класса явно сохраняются через @source inline(...).

### 1.3. Лишний useTheme() в DataTable и неиспользуемый код

Проверено чтением кода и командой npx tsc --noEmit --noUnusedLocals --noUnusedParameters.

| Файл:строка | Что там | Почему можно убрать |
|---|---|---|
| src/shared/ui/data-table/data-table.tsx:10 | import { useTheme } from "../theme-context"; | useTheme используется только в строке 187 |
| src/shared/ui/data-table/data-table.tsx:187 | const { colors } = useTheme(); | colors только передаётся в строке 460 |
| src/shared/ui/data-table/data-table.tsx:460 | colors={colors} | в view/screen.tsx colors не используется |
| src/shared/ui/data-table/view/screen.tsx:21 | colors: { textPrimary: string; surface: string; border: string }; | поле модели нужно только для неиспользуемого colors |
| src/shared/ui/data-table/view/screen.tsx:127 | colors, | разбирается из model, дальше в файле слова colors нет |
| src/shared/ui/data-table/view/screen.tsx:2 | import { cls, mergeStyle } from "../../../lib"; | mergeStyle в файле больше нигде не встречается; cls используется — его оставить |
| src/shared/ui/data-table/view/screen.tsx:139 | rowActionsOnHover, | разбирается, но в файле больше не используется (показ слота решают hoverSlotStart / hoverSlotEnd) |
| src/shared/ui/data-table/view/screen.tsx:140 | showHoverSlot, | разбирается, но в файле больше не используется |
| src/shared/ui/data-table/view/screen.tsx:33 и :35 | rowActionsOnHover: boolean; showHoverSlot: boolean; | поля модели, после удаления из разбора станут не нужны |
| src/shared/ui/data-table/data-table.tsx:472 и :474 | rowActionsOnHover={resolvedRowActionsOnHover} showHoverSlot={showHoverSlot} | передача этих двух полей в view |
| src/shared/ui/message/message.tsx:54 | const { visible, dismiss, progressRatio, handlePause, handleResume, showProgressBar } = | dismiss в файле больше нигде не встречается |
| src/shared/ui/data-table/columns/segments.ts:1 | import type { DataTableColumnNode, DataTableColumnProps, DataTableLeaf, DataTableSegment } from "../types"; | DataTableColumnProps в файле больше не встречается |
| src/shared/ui/alert/alert.stories.tsx:4 | import { useTheme } from "../theme-context"; | useTheme больше нигде в файле нет |
| src/shared/ui/input/input.stories.tsx:5 | import { useTheme } from "../theme-context"; | useTheme больше нигде в файле нет |
| src/shared/ui/layout/layout.stories.tsx:5 | import { useTheme } from "../theme-context"; | useTheme больше нигде в файле нет (слово theme там есть только как проп theme="dark" у Sider — это не useTheme) |
| src/shared/ui/spinner/spinner.stories.tsx:4 | import { useTheme } from "../theme-context"; | useTheme больше нигде в файле нет |
| src/shared/ui/data-table/data-table.stories.tsx:4, :99, :744 | import { useTheme } ... и два const { colors } = useTheme(); | colors в этих функциях не используется |
| src/shared/ui/modal/modal.stories.tsx:3, :74, :90, :105, :127, :148, :164, :184, :212 | useTheme в импорте и 8 строк const { colors } = useTheme(); | colors не используется |
| src/shared/ui/text/text.stories.tsx:2, :69 | useTheme в импорте и const { colors } = useTheme(); | colors не используется |

Важно: **публичный проп** rowActionsOnHover у компонента DataTable (data-table.tsx:109, :178, :278) **остаётся**. Удаляется только его передача во view, где он не читается. Переменные resolvedRowActionsOnHover, showHoverSlot, editHoverSlot, hoverSlotStart, hoverSlotEnd в data-table.tsx **остаются**, потому что они используются для вычисления hoverSlotStart / hoverSlotEnd.

---

## 2. Подтверждённые решения

1. Починить регрессию шрифтов (Montserrat и font-size): заменить font-[var(...)] и text-[var(...)] обычными CSS-объявлениями font-family и font-size со значениями как на drozd.
2. Исключить стори, тесты и *.md из сканирования Tailwind через @source not в src/styles/tailwind.css. Чтобы Storybook не потерял классы, которые используются только в стори, добавить одну строку @source inline(...) с этими 4 классами.
3. Убрать лишний useTheme() в DataTable и перечисленные выше неиспользуемые импорты и переменные.
4. ESM не минифицировать. Публичные экспорты токенов не удалять.
5. Коммит не делать.

---

## Шаг 0. Базовая проверка

1. Выполнить:

~~~bash
git branch --show-current
git rev-parse --short HEAD
git status --short
~~~

   Ожидается: ветка drozdv-tailwind, HEAD = dea87c8. Если ветка или коммит другие — **остановиться** и сообщить.
   Если git status --short показывает изменённые файлы исходников (src/, .storybook/) — **остановиться** и сообщить. Изменённые dist/index.js и dist/index.cjs допустимы.

2. Выполнить:

~~~bash
npm ci --ignore-scripts
npx tsc --noEmit
npm test
npm run build
~~~

   Ожидается: tsc без ошибок; тесты — 33 файла, 178 тестов, все прошли; сборка успешна.
   Если node_modules уже установлены и npm ci не нужен, можно пропустить npm ci.

3. Записать базовые размеры:

~~~bash
wc -c dist/styles.css dist/index.js dist/index.cjs
gzip -c dist/styles.css | wc -c
~~~

   Ожидается примерно: dist/styles.css 93 197 байт (gzip около 13 757).

4. Записать базовое состояние шрифтов в сборке:

~~~bash
grep -o 'font-weight:var(--dmc-font-family)' dist/styles.css | wc -l
grep -o 'font-family:var(--dmc-font-family)' dist/styles.css | wc -l
~~~

   Ожидается: 8 и 0.

5. Посмотреть все места с font-[var( и text-[var(:

~~~bash
rg -n --hidden -g '!node_modules' -g '!.git' 'font-\[var\(|text-\[var\(' .
~~~

   Ожидается список из таблицы 1.1. Если найдено место, которого нет в таблице 1.1, — **остановиться** и сообщить.

**СТОП.** Записать результаты. Переходить к Шагу 1 только если всё совпало.

---

## Шаг 1. Исправить регрессию шрифтов (font-family и font-size)

Общее правило для каждой правки:
- убрать из строки @apply только класс font-[var(...)] или text-[var(...)], который задаёт шрифт или размер шрифта;
- добавить обычное CSS-объявление **отдельной строкой внутри того же правила**, сразу после строки @apply (или после уже существующего обычного объявления этого правила);
- остальные классы в @apply оставить как есть, в том же порядке.

### 1.1. src/styles/ds/theme.css, строка 9

Было:

~~~css
  @apply font-[var(--dmc-font-family)];
~~~

Стало:

~~~css
  font-family: var(--dmc-font-family);
~~~

Строку @reference "../tailwind.css"; в начале файла **оставить** (она нужна другим правилам файла).

### 1.2. src/shared/ui/select/select.css

**(а) строка 4, правило .dmc-ui-select**

Было:

~~~css
  @apply flex flex-col gap-[4px] min-w-[160px] relative font-[var(--dmc-font-family)] text-dmc-input-text-primary;
~~~

Стало:

~~~css
  @apply flex flex-col gap-[4px] min-w-[160px] relative text-dmc-input-text-primary;
  font-family: var(--dmc-font-family);
~~~

**(б) строка 8, правило .dmc-ui-select-caption**

Было:

~~~css
  @apply text-[var(--dmc-caption-font-size,12px)] text-dmc-input-text-muted;
~~~

Стало:

~~~css
  @apply text-dmc-input-text-muted;
  font-size: var(--dmc-caption-font-size, 12px);
~~~

**(в) строка 16, правило .dmc-ui-select-trigger**

Было:

~~~css
  @apply box-border w-full flex items-center justify-between gap-[var(--dmc-gap,8px)] min-h-[var(--dmc-control-min-height,40px)] py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] border border-solid border-dmc-border rounded-[6px] bg-dmc-surface text-dmc-input-text-primary font-[var(--dmc-font-family)] text-[var(--dmc-control-font-size,14px)] leading-[1.35] text-left cursor-pointer outline-none shadow-none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
~~~

Стало:

~~~css
  @apply box-border w-full flex items-center justify-between gap-[var(--dmc-gap,8px)] min-h-[var(--dmc-control-min-height,40px)] py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] border border-solid border-dmc-border rounded-[6px] bg-dmc-surface text-dmc-input-text-primary leading-[1.35] text-left cursor-pointer outline-none shadow-none;
  font-family: var(--dmc-font-family);
  font-size: var(--dmc-control-font-size, 14px);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
~~~

**(г) строка 64, правило .dmc-ui-select-option**

Было:

~~~css
  @apply flex items-center gap-[8px] py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] rounded-[4px] text-[var(--dmc-control-font-size,14px)] leading-[1.35] cursor-pointer text-dmc-input-text-primary;
~~~

Стало:

~~~css
  @apply flex items-center gap-[8px] py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] rounded-[4px] leading-[1.35] cursor-pointer text-dmc-input-text-primary;
  font-size: var(--dmc-control-font-size, 14px);
~~~

**(д) строка 86, правило .dmc-ui-select-badge**

Было:

~~~css
  @apply shrink-0 py-[1px] px-[7px] rounded-[999px] text-[var(--dmc-caption-font-size,12px)] leading-[1.4] font-medium border border-solid border-dmc-border bg-dmc-focus-bg text-dmc-input-text-primary;
~~~

Стало:

~~~css
  @apply shrink-0 py-[1px] px-[7px] rounded-[999px] leading-[1.4] font-medium border border-solid border-dmc-border bg-dmc-focus-bg text-dmc-input-text-primary;
  font-size: var(--dmc-caption-font-size, 12px);
~~~

**(е) строка 96, правило .dmc-ui-select-check**

Было:

~~~css
  @apply shrink-0 text-[var(--dmc-caption-font-size,12px)] text-dmc-primary;
~~~

Стало:

~~~css
  @apply shrink-0 text-dmc-primary;
  font-size: var(--dmc-caption-font-size, 12px);
~~~

**(ж) строка 100, правило .dmc-ui-select-empty**

Было:

~~~css
  @apply py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] text-center text-[var(--dmc-control-font-size,14px)] text-dmc-input-text-muted;
~~~

Стало:

~~~css
  @apply py-[var(--dmc-control-padding-y,8px)] px-[var(--dmc-control-padding-x,12px)] text-center text-dmc-input-text-muted;
  font-size: var(--dmc-control-font-size, 14px);
~~~

**(з) строка 104, правило .dmc-ui-select-error**

Было:

~~~css
  @apply text-[var(--dmc-caption-font-size,12px)] leading-[1.35] text-dmc-error;
~~~

Стало:

~~~css
  @apply leading-[1.35] text-dmc-error;
  font-size: var(--dmc-caption-font-size, 12px);
~~~

### 1.3. src/shared/ui/theme-select/theme-select.css, строки 12–13, правило .dmc-theme-select-control

Было:

~~~css
  @apply font-[var(--dmc-font-family)] text-[13px] leading-[1.35] min-h-[37px] rounded-[6px] border border-solid border-dmc-border text-dmc-text-primary bg-dmc-surface cursor-pointer max-w-full;
  padding: 7px 28px 7px 11px;
~~~

Стало:

~~~css
  @apply text-[13px] leading-[1.35] min-h-[37px] rounded-[6px] border border-solid border-dmc-border text-dmc-text-primary bg-dmc-surface cursor-pointer max-w-full;
  padding: 7px 28px 7px 11px;
  font-family: var(--dmc-font-family);
~~~

text-[13px] **не трогать**: это обычное число, оно собирается правильно в font-size:13px.

### 1.4. src/shared/ui/toggle/toggle.css

**(а) строки 4–5, правило .dmc-toggle**

Было:

~~~css
  @apply flex items-center gap-[var(--dmc-gap,8px)] cursor-pointer text-[var(--dmc-control-font-size,14px)] m-0 p-0 border-none outline-none bg-transparent text-inherit text-left;
  font-family: inherit;
~~~

Стало:

~~~css
  @apply flex items-center gap-[var(--dmc-gap,8px)] cursor-pointer m-0 p-0 border-none outline-none bg-transparent text-inherit text-left;
  font-family: inherit;
  font-size: var(--dmc-control-font-size, 14px);
~~~

**(б) строка 13, правило .dmc-toggle__label**

Было:

~~~css
  @apply text-dmc-text-primary font-normal text-[var(--dmc-control-font-size,14px)];
~~~

Стало:

~~~css
  @apply text-dmc-text-primary font-normal;
  font-size: var(--dmc-control-font-size, 14px);
~~~

### 1.5. src/shared/ui/radio-btn/radio-btn.css, строки 8–9, правило .dmc-radio-btn__chip

Было:

~~~css
  @apply inline-flex items-center justify-center py-[var(--dmc-chip-padding-y,8px)] px-[var(--dmc-chip-padding-x,14px)] min-h-[var(--dmc-chip-min-height,30px)] text-[var(--dmc-chip-font-size,14px)] font-medium rounded-[6px] border border-solid border-dmc-chip-idle-border text-dmc-chip-idle-text bg-transparent cursor-pointer m-0 box-border;
  font-family: inherit;
~~~

Стало:

~~~css
  @apply inline-flex items-center justify-center py-[var(--dmc-chip-padding-y,8px)] px-[var(--dmc-chip-padding-x,14px)] min-h-[var(--dmc-chip-min-height,30px)] font-medium rounded-[6px] border border-solid border-dmc-chip-idle-border text-dmc-chip-idle-text bg-transparent cursor-pointer m-0 box-border;
  font-family: inherit;
  font-size: var(--dmc-chip-font-size, 14px);
~~~

### 1.6. src/shared/ui/markup-table/markup-table.css, строка 4, правило .dmc-markup-table

Было:

~~~css
  @apply text-dmc-text-primary text-[var(--dmc-font-size)];
~~~

Стало:

~~~css
  @apply text-dmc-text-primary;
  font-size: var(--dmc-font-size);
~~~

text-[0.85em] в строке 48 этого файла **не трогать**.

### 1.7. Проверка Шага 1

1. В исходниках не должно остаться шрифтовых font-[var( и text-[var(, кроме цветов кнопки в unstyled.tsx:

~~~bash
rg -n 'font-\[var\(|text-\[var\(' src
~~~

   Ожидается **только** 6 строк src/shared/internal/unstyled.tsx:338–343 с text-[var(--dmc-button-color-...)]. Если есть что-то ещё — исправить по этому шагу или остановиться.

2. Сверить каждое правило с drozd (0be0c4f):

~~~bash
for f in src/styles/ds/theme.css src/shared/ui/select/select.css src/shared/ui/theme-select/theme-select.css src/shared/ui/toggle/toggle.css src/shared/ui/radio-btn/radio-btn.css src/shared/ui/markup-table/markup-table.css; do echo "=== drozd $f"; git show 0be0c4f:$f | grep -n 'font-family\|font-size'; echo "=== now $f"; grep -n 'font-family\|font-size' $f; done
~~~

   Ожидается: каждое объявление font-family / font-size из drozd есть в текущем файле с тем же именем переменной и тем же запасным значением (см. таблицу в 1.1). Если чего-то нет или значение отличается — **остановиться**.

3. Собрать и проверить dist/styles.css:

~~~bash
npm run build
grep -o 'font-weight:var(--dmc-font-family)' dist/styles.css | wc -l
grep -o 'font-family:var(--dmc-font-family)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-font-size)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-caption-font-size,12px)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-control-font-size,14px)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-chip-font-size,14px)' dist/styles.css | wc -l
~~~

   Ожидается по порядку: **0**, **4**, **1**, **4**, **7**, **1**.
   Пояснение к 7: 2 из них были и раньше (это input), плюс 5 новых — .dmc-toggle, .dmc-toggle__label, .dmc-ui-select-trigger, .dmc-ui-select-option, .dmc-ui-select-empty.
   Если числа другие — **остановиться** и сообщить.

4. Проверить типы и тесты:

~~~bash
npx tsc --noEmit
npm test
~~~

   Ожидается: без ошибок, 178 тестов прошли.

5. Посмотреть изменения:

~~~bash
git diff --stat
~~~

   Ожидается: изменены только 6 CSS-файлов из этого шага (плюс, возможно, dist/index.js и dist/index.cjs из-за сборки).

**СТОП.** Не коммитить. Переходить к Шагу 2 только если все проверки прошли.

---

## Шаг 2. Исключить стори, тесты и *.md из сканирования Tailwind

### 2.1. Изменить src/styles/tailwind.css

Было:

~~~css
@import "tailwindcss";
@import "virtual:dmc-theme.css";
~~~

Стало (весь файл целиком):

~~~css
@import "tailwindcss";
@import "virtual:dmc-theme.css";

/* Не сканировать стори, тесты и документацию: их слова попадали в dist/styles.css как лишние глобальные классы. */
@source not "../**/*.stories.tsx";
@source not "../**/*.test.ts";
@source not "../**/*.test.tsx";
@source not "../**/__test__/**";
@source not "../stories/**";
@source not "../**/*.md";
@source not "../../.plans/**";

/* Классы, которые используются только в className стори. Без этой строки они пропадут из CSS Storybook. */
@source inline("bg-dmc-focus-bg text-dmc-text-secondary border-b border-b-dmc-border");
~~~

Пояснения:
- Пути в @source not считаются от папки src/styles, поэтому ../ — это src/, а ../../ — корень репозитория.
- ../stories/** закрывает src/stories, включая *.mdx.
- ../../.plans/** закрывает Markdown-файлы заданий в .plans.
- @source inline(...) возвращает ровно 4 класса, которые стори ставят через className и которые иначе пропали бы из Storybook. Другие классы туда не добавлять.

Другие файлы в этом шаге не менять. .storybook/main.ts и .storybook/preview.tsx не трогать.

### 2.2. Проверка Шага 2: библиотека

1. Собрать:

~~~bash
npm run build
wc -c dist/styles.css
gzip -c dist/styles.css | wc -c
~~~

   Ожидается: размер dist/styles.css стал меньше, чем после Шага 1. Для ориентира: на dea87c8 такая правка без Шага 1 давала 92 184 байт (gzip 13 587) вместо 93 197 (gzip 13 757).

2. Лишние классы должны пропасть:

~~~bash
for c in '.container{' '.collapse{' '.absolute{' '.grid{' '.inline-block{' '.shrink{' '.uppercase{' '.transition-all{' '.shadow-\[var\(--dmc-focus-ring\)\]{'; do printf '%s ' "$c"; grep -oF -- "$c" dist/styles.css | wc -l; done
grep -oF '@media(min-width:40rem)' dist/styles.css | wc -l
~~~

   Ожидается: везде **0**.

3. Нужные классы и стили компонентов должны остаться:

~~~bash
for c in '.bg-dmc-focus-bg{' '.text-dmc-text-secondary{' '.border-b{' '.border-b-dmc-border{' '.bg-dmc-background{' '.text-dmc-text-primary{' '.p-\[var\(--dmc-padding\)\]{' '.size-m' '.dmc-button{' '.dmc-toggle{' '@layer base'; do printf '%s ' "$c"; grep -oF -- "$c" dist/styles.css | wc -l; done
grep -o 'font-weight:var(--dmc-font-family)' dist/styles.css | wc -l
grep -o 'font-family:var(--dmc-font-family)' dist/styles.css | wc -l
~~~

   Ожидается: в каждой строке списка классов число **больше 0**; font-weight:var(--dmc-font-family) = **0**; font-family:var(--dmc-font-family) = **4** (результат Шага 1 сохранился).

4. Убедиться, что стили компонентов не изменились, кроме блока utilities и неиспользуемых переменных темы. Если есть сомнение — сравнить глазами вывод:

~~~bash
git diff --stat
~~~

   Ожидается: изменены src/styles/tailwind.css и 6 CSS-файлов Шага 1 (плюс, возможно, dist/index.js и dist/index.cjs).

### 2.3. Проверка Шага 2: Storybook

1. Собрать Storybook:

~~~bash
npx storybook build -o storybook-static
~~~

   Ожидается: сборка завершилась успешно.

2. Проверить, что классы, которые используются в стори, есть в CSS Storybook:

~~~bash
f=$(ls storybook-static/assets/iframe-*.css); echo $f
for c in '.bg-dmc-focus-bg{' '.text-dmc-text-secondary{' '.border-b{' '.border-b-dmc-border{' '.bg-dmc-background{' '.text-dmc-text-primary{' '.bg-dmc-primary{' '.bg-dmc-surface{' '.border-dmc-border{' '@layer base'; do printf '%s ' "$c"; grep -oF -- "$c" $f | wc -l; done
~~~

   Ожидается: в каждой строке число **больше 0**. Если какого-то из классов bg-dmc-focus-bg, text-dmc-text-secondary, border-b, border-b-dmc-border нет — **остановиться** и сообщить (значит, @source inline не сработал).

3. Проверить типы и тесты:

~~~bash
npx tsc --noEmit
npm test
~~~

   Ожидается: без ошибок, 178 тестов прошли.

**СТОП.** Не коммитить. Переходить к Шагу 3 только если все проверки прошли.

---

## Шаг 3. Убрать лишний useTheme() в DataTable и неиспользуемые импорты/переменные

Перед каждой правкой открыть файл и убедиться, что строка выглядит так, как написано ниже. Если строка отличается — **остановиться** и сообщить.

### 3.1. src/shared/ui/data-table/data-table.tsx

1. Строка 10. Удалить целиком:

~~~ts
import { useTheme } from "../theme-context";
~~~

   Перед удалением проверить: rg -n "useTheme" src/shared/ui/data-table/data-table.tsx показывает только строки 10 и 187.

2. Строка 187. Удалить целиком:

~~~ts
  const { colors } = useTheme();
~~~

3. Строка 460. Удалить целиком строку:

~~~tsx
      colors={colors}
~~~

4. Строки 472 и 474. Удалить целиком две строки:

~~~tsx
      rowActionsOnHover={resolvedRowActionsOnHover}
~~~

~~~tsx
      showHoverSlot={showHoverSlot}
~~~

   Строки hasActionsColumn={hasActionsColumn}, hoverSlotStart={hoverSlotStart}, hoverSlotEnd={hoverSlotEnd} **оставить**.
   Сам проп rowActionsOnHover компонента DataTable и вычисления resolvedRowActionsOnHover, showHoverSlot, hoverSlotStart, hoverSlotEnd **оставить**.

### 3.2. src/shared/ui/data-table/view/screen.tsx

1. Строка 2.

Было:

~~~ts
import { cls, mergeStyle } from "../../../lib";
~~~

Стало:

~~~ts
import { cls } from "../../../lib";
~~~

   Перед правкой проверить: rg -n "mergeStyle" src/shared/ui/data-table/view/screen.tsx показывает только строку 2.

2. Строка 21. Удалить целиком из типа DataTableViewModel:

~~~ts
  colors: { textPrimary: string; surface: string; border: string };
~~~

3. Строка 33. Удалить целиком из типа DataTableViewModel:

~~~ts
  rowActionsOnHover: boolean;
~~~

4. Строка 35. Удалить целиком из типа DataTableViewModel:

~~~ts
  showHoverSlot: boolean;
~~~

   Поле hasActionsColumn: boolean; **оставить** (его нет в списке этого ТЗ).

5. В разборе model внутри DataTableView удалить три строки:

~~~ts
    colors,
~~~

~~~ts
    rowActionsOnHover,
~~~

~~~ts
    showHoverSlot,
~~~

   Перед удалением проверить: rg -n "colors|rowActionsOnHover|showHoverSlot" src/shared/ui/data-table/view/screen.tsx показывает только объявления в типе и эти строки разбора.

### 3.3. src/shared/ui/message/message.tsx, строка 54

Было:

~~~ts
  const { visible, dismiss, progressRatio, handlePause, handleResume, showProgressBar } =
~~~

Стало:

~~~ts
  const { visible, progressRatio, handlePause, handleResume, showProgressBar } =
~~~

Перед правкой проверить: rg -n "dismiss" src/shared/ui/message/message.tsx. Там есть handleDismiss и onDismiss — их **не трогать**. Удаляется только слово dismiss из списка разбора.

### 3.4. src/shared/ui/data-table/columns/segments.ts, строка 1

Было:

~~~ts
import type { DataTableColumnNode, DataTableColumnProps, DataTableLeaf, DataTableSegment } from "../types";
~~~

Стало:

~~~ts
import type { DataTableColumnNode, DataTableLeaf, DataTableSegment } from "../types";
~~~

### 3.5. Стори: неиспользуемый useTheme

1. src/shared/ui/alert/alert.stories.tsx, строка 4 — удалить целиком:

~~~ts
import { useTheme } from "../theme-context";
~~~

2. src/shared/ui/input/input.stories.tsx, строка 5 — удалить целиком:

~~~ts
import { useTheme } from "../theme-context";
~~~

3. src/shared/ui/layout/layout.stories.tsx, строка 5 — удалить целиком:

~~~ts
import { useTheme } from "../theme-context";
~~~

4. src/shared/ui/spinner/spinner.stories.tsx, строка 4 — удалить целиком:

~~~ts
import { useTheme } from "../theme-context";
~~~

5. src/shared/ui/data-table/data-table.stories.tsx:
   - строка 4 — удалить целиком import { useTheme } from "../theme-context";
   - строка 99 — удалить целиком строку const { colors } = useTheme(); (внутри функции StorySection);
   - строка 744 — удалить целиком строку const { colors } = useTheme(); (внутри функции AmountTable).

6. src/shared/ui/modal/modal.stories.tsx:
   - строка 3. Было:

~~~ts
import { Button, Main, Modal, modal, useTheme } from "../../../index";
~~~

     Стало:

~~~ts
import { Button, Main, Modal, modal } from "../../../index";
~~~

   - удалить целиком 8 строк const { colors } = useTheme(); (строки 74, 90, 105, 127, 148, 164, 184, 212 до правок). Удалять снизу вверх, чтобы номера строк не сбивали.

7. src/shared/ui/text/text.stories.tsx:
   - строка 2. Было:

~~~ts
import { Main, Text, useTheme, type TextProps } from "../../../index";
~~~

     Стало:

~~~ts
import { Main, Text, type TextProps } from "../../../index";
~~~

   - строка 69 — удалить целиком const { colors } = useTheme(); (внутри функции AllVariantsDemo).

Перед удалением в каждом файле стори проверить, что colors и useTheme больше нигде в этом файле не используются:

~~~bash
rg -n "useTheme|colors" src/shared/ui/alert/alert.stories.tsx src/shared/ui/input/input.stories.tsx src/shared/ui/layout/layout.stories.tsx src/shared/ui/spinner/spinner.stories.tsx src/shared/ui/data-table/data-table.stories.tsx src/shared/ui/modal/modal.stories.tsx src/shared/ui/text/text.stories.tsx
~~~

### 3.6. Проверка Шага 3

1. Неиспользуемых мест из списка больше нет:

~~~bash
npx tsc --noEmit --noUnusedLocals --noUnusedParameters
~~~

   Допустимы **только** две ошибки, которые не входят в это ТЗ:
   - src/shared/ui/data-table/types.ts(22,29): 'T' is declared but never used.
   - src/shared/ui/layout/layout.test.tsx(3,48): 'afterEach' is declared but its value is never read.

   Если есть другие ошибки — **остановиться** и сообщить.

2. Обычная проверка типов и тесты:

~~~bash
npx tsc --noEmit
npm test
~~~

   Ожидается: без ошибок, 178 тестов прошли.

3. Сборка:

~~~bash
npm run build
~~~

   Ожидается: успешно. Проверки шрифтов и @source not из Шагов 1 и 2 по-прежнему дают ожидаемые числа.

4. Убедиться, что публичный проп rowActionsOnHover остался:

~~~bash
rg -n "rowActionsOnHover" src/shared/ui/data-table/data-table.tsx
~~~

   Ожидается: строки с rowActionsOnHover?: boolean, разбором пропа и resolvedRowActionsOnHover на месте.

**СТОП.** Не коммитить. Переходить к Шагу 4 только если все проверки прошли.

---

## Шаг 4. Итоговая проверка

1. Выполнить всё подряд:

~~~bash
npx tsc --noEmit
npm test
npm run build
npx storybook build -o storybook-static
~~~

   Ожидается: всё успешно, 178 тестов прошли.

2. Повторить проверки шрифтов:

~~~bash
grep -o 'font-weight:var(--dmc-font-family)' dist/styles.css | wc -l
grep -o 'font-family:var(--dmc-font-family)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-font-size)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-caption-font-size,12px)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-control-font-size,14px)' dist/styles.css | wc -l
grep -oF 'font-size:var(--dmc-chip-font-size,14px)' dist/styles.css | wc -l
~~~

   Ожидается: 0, 4, 1, 4, 7, 1.

3. Повторить проверку лишних классов:

~~~bash
grep -oF '.container{' dist/styles.css | wc -l
grep -oF '.transition-all{' dist/styles.css | wc -l
~~~

   Ожидается: 0 и 0.

4. Посмотреть итог изменений:

~~~bash
git status --short
git diff --stat
git diff -- src .storybook
~~~

   Ожидается, что изменены только:
   - src/styles/ds/theme.css
   - src/shared/ui/select/select.css
   - src/shared/ui/theme-select/theme-select.css
   - src/shared/ui/toggle/toggle.css
   - src/shared/ui/radio-btn/radio-btn.css
   - src/shared/ui/markup-table/markup-table.css
   - src/styles/tailwind.css
   - src/shared/ui/data-table/data-table.tsx
   - src/shared/ui/data-table/view/screen.tsx
   - src/shared/ui/data-table/columns/segments.ts
   - src/shared/ui/message/message.tsx
   - стори: alert.stories.tsx, input.stories.tsx, layout.stories.tsx, spinner.stories.tsx, data-table.stories.tsx, modal.stories.tsx, text.stories.tsx
   - возможно dist/index.js и dist/index.cjs (результат сборки).

   Если изменён любой другой файл (например tsconfig.build.json, vite.config.ts, theme.ts, theme-provider.tsx, use-theme.ts, unstyled.tsx, .storybook/*) — сообщить об этом.

5. **Не делать** git commit, git push, git merge, git rebase.

6. В отчёте указать:
   - результаты tsc, тестов, сборки библиотеки и сборки Storybook;
   - числа проверок шрифтов и лишних классов;
   - размеры dist/styles.css, dist/index.js, dist/index.cjs (байты и gzip);
   - список изменённых файлов;
   - подтверждение, что коммит не создавался.

**СТОП. Конец работы.**
