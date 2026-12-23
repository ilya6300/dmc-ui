# Пошаговое задание для Cursor: оптимизация ветки `drozd` (`@dmc/ui`) под эталон `master`

> **Репозиторий:** `ilya6300/dmc-ui`
> **Рабочая ветка:** `drozd`
> **Логика компонентов:** остаётся из ветки `drozd`.
> **Цвета, шрифт, корневой класс, базовые размеры и недостающие компоненты:** выравниваются под `master`.
> **Источник правды для токенов:** TypeScript-файлы → компиляция CSS на этапе сборки.

---

## 0. ЖЁСТКИЕ ПРАВИЛА (НАРУШАТЬ ЗАПРЕЩЕНО)

1. **Ветка:** работать ТОЛЬКО в ветке `drozd`. Не выполнять `git checkout master`, `git switch`, `git merge`, `git rebase`.
2. **НИКАКИХ КОММИТОВ И ПУШЕЙ:** команды `git commit`, `git push`, `git tag` **строго запрещены**.
3. **Строго по одному шагу за раз:**
   - Выполни ровно ОДИН текущий шаг (например, только Шаг 1).
   - Выполни ВСЕ команды из блока «Проверка» этого шага.
   - Выведи пользователю: список изменённых/созданных/удалённых файлов + фактический вывод проверок.
   - **ОСТАНОВИСЬ** и жди явного подтверждения пользователя перед переходом к следующему шагу.
4. **Не фантазировать:** не придумывать новые цвета, размеры, имена переменных, классы или пропсы. Брать только точные значения и пути из этого документа.
5. **Не ломать логику `drozd`:** не переписывать логику `DataTable`, `MarkupTable`, `Modal`, `Alert`, `Message`, `Notification`, `FeedbackHost`, `Progress`, `Spinner`, `Layout`, `themeStore`.
6. **Что НЕ трогаем без отдельной команды:**
   - Отдельный компонент `Header` (`HEADER_STORAGE_KEY`) из `master` **НЕ переносим**; `Layout.Header` и `Layout.Sider` в `drozd` **НЕ ломаем**.
   - Публичные legacy JS-экспорты `MAST_BLUE`, `LIGHT_GREY`, `LEGACY_M_TOKENS` в `src/shared/ui/theme-context/index.ts` **пока НЕ удаляем** (чтобы не сломать внешние импорты), но 5 внутренних файлов `drozd` переводим на семантические ключи (см. Шаг 2).
7. **Чтение файлов из `master`:** если нужно посмотреть файл из `master`, используй только `git show master:<путь>` (без переключения ветки).

---

## 1. Справочник эталонных значений (ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ)

### 1.1. Базовые бренд-константы

| JS-ключ | Значение | Назначение |
|---|---|---|
| `blueLg` | `#2196f3` | Основной синий (`primary`) |
| `blue` | `#236192` | Вторичный синий (`secondary`) |
| `yellow` | `#f0b323` | Предупреждение (`warning`) |
| `error` | `#df2727` | Ошибка (`error` — **одинаковый во всех 3 темах**) |
| `green` | `#3cab42` | Зелёный / успех (`success` — **из `master`**) |

### 1.2. Палитры тем (`light`, `dark`, `gray`)

> **Важно:** никаких старых CSS-переменных (`--main-blue-1`, `--mast-blue`, `--mast-yellow`, `--error`, `--lgt-grey-border`, `--color-*`) в сгенерированном CSS быть **не должно** — только `--dmc-*`.

| JS-ключ (`useTheme().colors`) | CSS-переменная | `light` (и `:root`) | `dark` | `gray` |
|---|---|---|---|---|
| `primary` | `--dmc-color-primary` | `#2196f3` | `#2196f3` | `#2196f3` |
| `secondary` | `--dmc-color-secondary` | `#236192` | `#236192` | `#236192` |
| `success` | `--dmc-color-success` | `#3cab42` | `#3cab42` | `#3cab42` |
| `warning` | `--dmc-color-warning` | `#f0b323` | `#f0b323` | `#f0b323` |
| `error` | `--dmc-color-error` | `#df2727` | `#df2727` | `#df2727` |
| `background` | `--dmc-color-background` | `#ffffff` | `#121212` | `#3c3c3d` |
| `surface` | `--dmc-color-surface` | `#ffffff` | `#1e1e1e` | `#94a3b8` |
| `textPrimary` | `--dmc-color-text-primary` | `#1e293b` | `rgb(233, 233, 233)` | `#f8fafc` |
| `textSecondary` | `--dmc-color-text-secondary` | `#64748b` | `rgb(233, 233, 233)` | `#e2e8f0` |
| `textSuccess` | `--dmc-color-text-success` | `#ffffff` | `#ffffff` | `#ffffff` |
| `textWarning` | `--dmc-color-text-warning` | `#ffffff` | `#ffffff` | `#ffffff` |
| `textError` | `--dmc-color-text-error` | `#ffffff` | `#ffffff` | `#ffffff` |
| `border` | `--dmc-color-border` | `#e2e8f0` | `#383838` | `#475569` |
| `toggleTrackOff` | `--dmc-color-toggle-track-off` | `#cbd5e1` | `#475569` | `#475569` |
| `knob` | `--dmc-color-knob` | `#ffffff` | `#ffffff` | `#ffffff` |
| `inputTextPrimary` | `--dmc-color-input-text-primary` | `#1e293b` | `#ffffff` | `#ffffff` |
| `inputTextMuted` | `--dmc-color-input-text-muted` | `#64748b` | `#b3b3b3` | `#cbd5e1` |
| `focusBg` | `--dmc-color-focus-bg` | `#f0f7ff` | `#1e3a5f` | `#334155` |
| `chipIdleBorder` | `--dmc-color-chip-idle-border` | `#cbd5e1` | `#475569` | `#475569` |
| `chipIdleText` | `--dmc-color-chip-idle-text` | `#1e293b` | `rgb(233, 233, 233)` | `#f8fafc` |
| `focusRing` | `--dmc-focus-ring` | `0 0 0 3px rgba(33, 150, 243, 0.15)` | `0 0 0 3px rgba(33, 150, 243, 0.25)` | `0 0 0 3px rgba(33, 150, 243, 0.22)` |
| `cardShadowColor` | `--dmc-card-shadow-color` | `rgba(0, 0, 0, 0.25)` | `rgba(0, 0, 0, 0.45)` | `rgba(0, 0, 0, 0.35)` |

### 1.3. Шрифт и корневой класс

| Параметр | Значение |
|---|---|
| CSS-переменная шрифта (`:root`) | `--dmc-font-family: "Montserrat", sans-serif;` |
| Корневой класс `ThemeProvider` | `.dmc-ui-root` |
| Атрибут темы | `data-dmc-theme="light" | "dark" | "gray"` |
| Атрибут размера | `data-dmc-size="xs" | "s" | "m" | "l" | "xl"` |

### 1.4. Шкала размеров (`xs`, `s`, `m`, `l`, `xl`)

> **Важно:** в сгенерированном CSS блок для `m` должен применяться и к `:root` (`:root, [data-dmc-size="m"]`), чтобы все `--dmc-*` имели дефолтные значения даже без атрибута `data-dmc-size`.

| JS-ключ | CSS-переменная | `xs` | `s` | `m` (и `:root`) | `l` | `xl` |
|---|---|---|---|---|---|---|
| `spacing` | `--dmc-spacing` | `8px` | `12px` | `16px` | `24px` | `32px` |
| `padding` | `--dmc-padding` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` |
| `margin` | `--dmc-margin` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` | `var(--dmc-spacing)` |
| `borderRadius` | `--dmc-border-radius` | `4px` | `6px` | `8px` | `12px` | `16px` |
| `fontSize` | `--dmc-font-size` | `14px` | `14px` | `16px` | `18px` | `20px` |
| `fontScale` | `--dmc-font-scale` | `0.85` | `0.92` | `1` | `1.08` | `1.16` |
| `controlMinHeight` | `--dmc-control-min-height` | `34px` | `37px` | `40px` | `43px` | `46px` |
| `controlPaddingY` | `--dmc-control-padding-y` | `7px` | `7px` | `8px` | `9px` | `9px` |
| `controlPaddingX` | `--dmc-control-padding-x` | `10px` | `11px` | `12px` | `13px` | `14px` |
| `controlFontSize` | `--dmc-control-font-size` | `12px` | `13px` | `14px` | `15px` | `16px` |
| `captionFontSize` | `--dmc-caption-font-size` | `10px` | `11px` | `12px` | `13px` | `14px` |
| `chipPaddingY` | `--dmc-chip-padding-y` | `7px` | `7px` | `8px` | `9px` | `9px` |
| `chipPaddingX` | `--dmc-chip-padding-x` | `12px` | `13px` | `14px` | `15px` | `16px` |
| `chipMinHeight` | `--dmc-chip-min-height` | `26px` | `28px` | `30px` | `32px` | `35px` |
| `chipFontSize` | `--dmc-chip-font-size` | `12px` | `13px` | `14px` | `15px` | `16px` |
| `gap` | `--dmc-gap` | `7px` | `7px` | `8px` | `9px` | `9px` |
| `iconSize` | `--dmc-icon-size` | `17px` | `18px` | `20px` | `22px` | `23px` |
| `toggleTrackW` | `--dmc-toggle-track-w` | `31px` | `33px` | `36px` | `39px` | `42px` |
| `toggleTrackH` | `--dmc-toggle-track-h` | `17px` | `18px` | `20px` | `22px` | `23px` |
| `toggleKnob` | `--dmc-toggle-knob` | `13px` | `14px` | `16px` | `18px` | `19px` |
| `toggleKnobTranslate` | `--dmc-toggle-knob-translate` | `14px` | `15px` | `16px` | `17px` | `19px` |
| `keypadMin` | `--dmc-keypad-min` | `31px` | `33px` | `36px` | `39px` | `42px` |

---

## 2. Пошаговый план выполнения

---

### Шаг 1. Перевести токены цветов и размеров в TS и настроить генерацию CSS на сборке

#### Цель
Сделать TypeScript-файлы единственным источником правды для цветов, тем и размеров; автоматически компилировать из них CSS; полностью удалить рантайм-парсер CSS (`parse-style-css.ts`), `__DMC_STYLE_CSS__` / `__DMC_SCALE_CSS__` и ручные файлы `style.css`, `src/styles/tokens.css`, `src/styles/ds/scale.css`.

#### Что создать
1. `src/shared/tokens/colors.ts` — `BRAND_COLORS`, `THEME_PALETTES` (`light`, `dark`, `gray`) с точными значениями из раздела 1.1–1.2, а также маппинг `COLOR_KEY_TO_CSS_VAR`.
2. `src/shared/tokens/sizes.ts` — `SIZE_KEYS`, `FONT_FAMILY = '"Montserrat", sans-serif'`, `SIZE_TOKENS` (`xs`, `s`, `m`, `l`, `xl`) с точными значениями из раздела 1.3–1.4, а также маппинг `SIZE_KEY_TO_CSS_VAR`.
3. `src/shared/tokens/to-css.ts` — чистая функция `generateTokensCss(): string`, возвращающая CSS со следующими блоками:
   - `:root` — `--dmc-font-family`, все переменные темы `light` и все переменные размера `m`;
   - `[data-dmc-theme="light"]`, `[data-dmc-theme="dark"]`, `[data-dmc-theme="gray"]`;
   - `[data-dmc-size="xs"]`, `[data-dmc-size="s"]`, `[data-dmc-size="m"]`, `[data-dmc-size="l"]`, `[data-dmc-size="xl"]`.
4. `src/shared/tokens/index.ts` — реэкспорт `colors.ts`, `sizes.ts`, `to-css.ts`.
5. `src/shared/tokens/__test__/to-css.test.ts` — unit-тест: проверяет, что `generateTokensCss()` содержит `#df2727` для всех 3 тем, `#3cab42` для `--dmc-color-success`, `Montserrat`, `:root`-фолбэк для `--dmc-control-min-height: 40px`, и **не содержит** `--main-blue-1`, `--mast-blue`, `--mast-yellow`, `--lgt-grey-border`, `--color-primary`.
6. `scripts/generate-tokens-css.ts` (или короткий Vite-плагин прямо в `vite.config.ts`), который записывает сгенерированный CSS в `src/styles/generated/tokens.css` (добавить `src/styles/generated/` в `.gitignore` или обновлять при `prebuild`/`storybook`/`test`). **Рекомендуемый самый простой вариант для Vite + Storybook + Vitest:** Vite-плагин `dmcTokensCssPlugin()` в `vite.config.ts` (который резолвит виртуальный CSS-модуль `virtual:dmc-tokens.css`, чтобы он работал в `vite build`, `storybook` и `vitest` без отдельного шага генерации файлов, **плюс** при необходимости можно оставить `scripts/generate-tokens-css.ts` для генерации файла на диск).

#### Что изменить
1. `src/shared/internal/theme/themes.ts` — убрать импорт `parseThemesFromCss` и `theme-css-modules`; брать палитры напрямую из `src/shared/tokens/colors.ts`. Сохранить экспорты `themes`, `getThemeColors`, `getCardShadow`, `MAST_BLUE`, `LIGHT_GREY`, `THEME_OPTIONS`, типы `ThemeName`, `ThemeChoice`, `ThemeColors`.
2. `src/shared/internal/theme/sizes.ts` — убрать зависимость от `metrics.ts`/`parse-style-css.ts`; брать значения напрямую из `src/shared/tokens/sizes.ts`. Сохранить экспорты `SIZE_KEYS`, `SizeName`, `LEGACY_M_TOKENS`, `FONT_SCALE`, `resolveSize`, `getFontScale`, `scalePx`.
3. `src/shared/internal/theme/metrics.ts` — убрать импорт `parseRootMetrics`/`parseScaleSizes`/`theme-css-modules`; формировать `rootMetrics` и `controlSizes` напрямую из `src/shared/tokens/sizes.ts`.
4. `src/shared/internal/theme/__test__/themes.ts` — обновить проверки под новые значения (`error === "#df2727"` во всех темах, `success === "#3cab42"`).
5. `vite.config.ts` — удалить `readFileSync`, `styleCssText`, `scaleCssText`, `define: { __DMC_STYLE_CSS__, __DMC_SCALE_CSS__ }`; подключить плагин генерации CSS токенов.
6. `src/vite-env.d.ts` — удалить `declare const __DMC_STYLE_CSS__` и `declare const __DMC_SCALE_CSS__`; при использовании `virtual:dmc-tokens.css` добавить `declare module "virtual:dmc-tokens.css";`.
7. `.storybook/main.ts` — в `viteFinal` убрать передачу `define: viteConfig.define` (если `define` удалён) и подключить плагин генерации CSS токенов, если он нужен для `virtual:dmc-tokens.css`.
8. `src/styles/dmc-ui.css` — заменить `@import "../../style.css";`, `@import "./ds/scale.css";`, `@import "./tokens.css";` на подключение сгенерированного CSS токенов.

#### Что удалить
- `src/shared/internal/theme/parse-style-css.ts`
- `src/shared/internal/theme/theme-css-modules.ts`
- `src/shared/internal/theme/__test__/parseStyleCss.ts`
- `src/shared/internal/theme/__test__/themeCssSync.ts`
- `style.css` (в корне репозитория)
- `src/styles/tokens.css`
- `src/styles/ds/scale.css`

#### Запрещено на этом шаге
- Не менять `.dmc-root` (это Шаг 2).
- Не переносить `Select`, `ContainerBorderTitle`, `SideDrawer` (это Шаги 4–5).
- Не трогать `package.json` `exports` и не делать `git commit`.

#### Проверка (выполнить обязательно)
```bash
npm run typecheck
npm test
npm run build
rg "__DMC_STYLE_CSS__|__DMC_SCALE_CSS__|parseThemesFromCss|parseRootMetrics|parseScaleSizes" src vite.config.ts .storybook
```
- `typecheck`, `test`, `build` — **0 ошибок**.
- `rg` — **0 совпадений**.
- **СТОП. Показать результат пользователю и ждать подтверждения.**

---

### Шаг 2. Выровнять корневой класс (`.dmc-ui-root`), шрифт (`Montserrat`) и убрать legacy-алиасы внутри компонентов

#### Цель
Привести корневой класс и шрифт к `master`, убедиться в полном отсутствии legacy CSS-переменных и перевести 5 внутренних файлов `drozd` со старых JS-алиасов цветов на семантические ключи.

#### Что изменить
1. **Заменить `.dmc-root` → `.dmc-ui-root`** в ровно 3 файлах:
   - `src/styles/ds/theme.css`
   - `src/shared/ui/theme-context/theme-provider.tsx`
   - `src/shared/hooks/__test__/use-theme.test.tsx`
2. **Закрепить шрифт `Montserrat`**:
   - В `src/styles/ds/theme.css` добавить правило (как в `master`, но через переменную):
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
   - В `src/shared/ui/theme-select/theme-select.css` заменить `font-family: Montserrat, sans-serif;` на `font-family: var(--dmc-font-family);`.
3. **Заменить legacy JS-алиасы на семантические ключи** в 5 файлах:
   - `src/shared/ui/layout/layout-parts.tsx`: `colors.bgCard` → `colors.surface`
   - `src/shared/ui/layout/layout-sider.tsx`: `colors.bgCard` → `colors.surface`, `colors.borderInput` → `colors.border`
   - `src/shared/ui/modal/modal.tsx`: `colors.bgCard` → `colors.surface`
   - `src/shared/ui/side-drawer/side-drawer.tsx`: `colors.borderInput` → `colors.border`, `colors.bgCard` → `colors.surface`, `colors.textMuted` → `colors.textSecondary`, `colors.mainBlue1` → `colors.primary`
   - `src/shared/ui/side-drawer/site-modal-header.tsx`: `colors.mastBlue` → `colors.secondary`

#### Запрещено на этом шаге
- Не удалять экспорты `MAST_BLUE`, `LIGHT_GREY`, `LEGACY_M_TOKENS` из `src/shared/ui/theme-context/index.ts`.
- Не менять `package.json` `exports` и не делать `git commit`.

#### Проверка (выполнить обязательно)
```bash
npm run typecheck
npm test
rg "\bdmc-root\b" src
rg -- "--main-blue-1|--mast-blue|--mast-yellow|--lgt-grey-border|--color-(primary|secondary|success|warning|error)" src
rg "\b(bgCard|borderInput|textMuted|mainBlue1|mastBlue)\b" src/shared/ui
```
- `typecheck` и `test` — **0 ошибок**.
- Все три команды `rg` — **0 совпадений** (кроме возможных алиасов внутри `src/shared/internal/theme/themes.ts`, если они оставлены для обратной совместимости).
- **СТОП. Показать результат пользователю и ждать подтверждения.**

---

### Шаг 3. Собрать единый `dist/styles.css` и починить `exports` в `package.json`

#### Цель
Устранить рассинхрон CSS в `drozd` (где 14 компонентов импортируют CSS из `.tsx`, 4 компонента — только из `src/styles/dmc-ui.css`, а `exports["./styles.css"]` отдаёт сырой `src/styles/dmc-ui.css`). После этого шага потребителю достаточно одного `import "@dmc/ui/styles.css"`.

#### Что изменить
1. **Добавить импорт CSS в 4 компонента**, где его не хватает:
   - `src/shared/ui/toggle/toggle.tsx` → `import "./toggle.css";`
   - `src/shared/ui/radio-btn/radio-btn.tsx` → `import "./radio-btn.css";`
   - `src/shared/ui/icon/icon.tsx` → `import "./icon.css";`
   - `src/shared/ui/text/text.tsx` → `import "./text.css";`
2. **Подключить базовые стили из входной точки `src/index.ts`** (в самом верху файла, до реэкспортов компонентов):
   - импорт сгенерированных токенов (`virtual:dmc-tokens.css` или `./styles/generated/tokens.css`)
   - `import "./styles/ds/theme.css";`
3. **Настроить Vite (`vite.config.ts`)** на сборку единого `dist/styles.css`:
   - `build.cssCodeSplit: false`
   - в `build.rollupOptions.output`: `assetFileNames: (assetInfo) => (assetInfo.names?.[0]?.endsWith(".css") || assetInfo.name?.endsWith(".css") ? "styles.css" : "assets/[name][extname]")`
4. **Обновить `package.json`**:
   - В `exports`:
     ```json
     "exports": {
       ".": {
         "import": "./dist/index.js",
         "require": "./dist/index.cjs"
       },
       "./styles.css": "./dist/styles.css"
     }
     ```
   - Удалить `"./style.css": "./style.css"` из `exports` и убрать `"style.css"` из `files` (оставить `"dist"` и при необходимости `"src/styles"`, если нужно — но для потребителя достаточно `"dist"`).
5. **Обновить `.storybook/preview.tsx`**:
   - Импортировать базовые токены + `../src/styles/ds/theme.css` (компонентные CSS подтянутся автоматически через импорты самих компонентов).
   - Убедиться, что `src/styles/dmc-ui.css` больше не дублирует часть компонентов — либо удалить `src/styles/dmc-ui.css`, если он нигде не импортируется.

#### Запрещено на этом шаге
- Не переносить новые компоненты и не делать `git commit`.

#### Проверка (выполнить обязательно)
```bash
npm run build
ls -la dist/
npm run typecheck
npm test
rg "dmc-ui-toggle|dmc-ui-radio|dmc-ui-icon|dmc-ui-text|--dmc-color-primary|--dmc-control-min-height" dist/styles.css
```
- В `dist/` существует файл `dist/styles.css` (непустой).
- `rg` по `dist/styles.css` находит токены (`--dmc-color-primary`, `--dmc-control-min-height`) и классы компонентов.
- `typecheck` и `test` — **0 ошибок**.
- **СТОП. Показать результат пользователю и ждать подтверждения.**

---

### Шаг 4. Перенести `Select` и `ContainerBorderTitle` из `master` в `drozd` (на TypeScript)

#### Цель
Добавить в `drozd` два компонента из `master`, которых сейчас нет в `drozd`, оформив их по структуре `src/shared/ui/<name>/` на TypeScript.

#### Исходники в `master` (читать ТОЛЬКО через `git show`, без переключения ветки)
```bash
git show master:src/lib/components/Select.jsx
git show master:src/styles/ds/select.css
git show master:src/stories/Select.stories.jsx
git show master:src/lib/components/ContainerBorderTitle.jsx
git show master:src/styles/ds/container-border-title.css
git show master:src/stories/ContainerBorderTitle.stories.jsx
```

#### Что создать
1. **`src/shared/ui/select/`**:
   - `select.tsx` — перевести `Select.jsx` на строгий TypeScript (`strict: true`), импортировать `./select.css`, использовать `useTheme` из `../theme-context`, `resolveSize` из `../theme-context`, `mergeStyle` из `../../lib`. Сохранить ВСЕ пропсы: `options`, `value`, `defaultValue`, `onChange`, `label`, `placeholder`, `disabled`, `error`, `msg`, `emptyText`, `size`, `id`, `name`, `aria-label`, `style`, `...rest`.
   - `select.css` — перенести из `master:src/styles/ds/select.css`; если внутри есть ссылки на старые переменные (`--dmc-blue`, `--dmc-blue-lg`, `--dmc-error`, `--dmc-green`), заменить их на семантические `--dmc-color-secondary`, `--dmc-color-primary`, `--dmc-color-error`, `--dmc-color-success`.
   - `select.stories.tsx` — перенести стори на TS.
   - `select.test.tsx` — базовые unit-тесты (рендер с `placeholder`, открытие списка, выбор опции и вызов `onChange`, `disabled`, `error` + `msg`).
   - `index.ts` — экспорт `Select` и его типов (`SelectProps`, `SelectOption`).
2. **`src/shared/ui/container-border-title/`**:
   - `container-border-title.tsx` — перевести `ContainerBorderTitle.jsx` на строгий TypeScript, импортировать `./container-border-title.css`, сохранить пропсы `title`, `children`, `size`, `style`, `...rest`.
   - `container-border-title.css` — перенести из `master:src/styles/ds/container-border-title.css`; при наличии `--dmc-blue` / `--dmc-blue-lg` заменить на `--dmc-color-secondary` / `--dmc-color-primary`.
   - `container-border-title.stories.tsx` — перенести стори на TS.
   - `container-border-title.test.tsx` — unit-тесты (рендер с `title`, без `title` не рендерит `.dmc-ui-container-border-title-label`, пробрасывает `data-dmc-size`).
   - `index.ts` — экспорт `ContainerBorderTitle` и `ContainerBorderTitleProps`.

#### Что изменить
- `src/shared/ui/index.ts` — добавить:
  ```ts
  export * from "./container-border-title";
  export * from "./select";
  ```

#### Запрещено на этом шаге
- Не переключать git-ветку на `master`.
- Не трогать `Header` / `Layout`, не трогать `SideDrawer` (это Шаг 5), не делать `git commit`.

#### Проверка (выполнить обязательно)
```bash
npm run typecheck
npm test
npm run build
```
- Все проверки — **0 ошибок**.
- Новые тесты `select.test.tsx` и `container-border-title.test.tsx` запущены и прошли.
- **СТОП. Показать результат пользователю и ждать подтверждения.**

---

### Шаг 5. Выровнять `SideDrawer` и `SiteModalHeader` по стилям `master`

#### Цель
Перенести CSS-классы и `min-width: 30vw` из `master` в `SideDrawer` / `SiteModalHeader` ветки `drozd`, убрав дублирующие инлайн-стили, при этом сохранив TS-типы и все 5 анимаций backdrop.

#### Исходники в `master` (читать ТОЛЬКО через `git show`)
```bash
git show master:src/lib/components/SideDrawer.jsx
git show master:src/lib/components/SiteModalHeader.jsx
git show master:src/styles/ds/sidedrawer.css
```

#### Что изменить
1. `src/shared/ui/side-drawer/side-drawer.css`:
   - Добавить отсутствующие правила из `master:src/styles/ds/sidedrawer.css`:
     - `.dmc-ui-drawer` (включая `min-width: 30vw;`, `background-color: var(--dmc-color-surface);`, `color: var(--dmc-color-text-primary);`, `transition: transform 0.6s ease, opacity 0.6s ease;`)
     - `.dmc-ui-drawer[data-entered="false"]` и `.dmc-ui-drawer[data-entered="true"]`
     - `.dmc-ui-drawer-layout`, `.dmc-ui-drawer-body`, `.dmc-ui-drawer-footer`, `.dmc-ui-drawer-close` (+ `:hover`, `:focus-visible`)
     - `.dmc-ui-modal-header`, `.dmc-ui-modal-header-title` (**заменить `var(--dmc-blue)` на `var(--dmc-color-secondary)`**), `.dmc-ui-modal-header-toolbar`
     - `@media (max-width: 768px)`
   - Сохранить существующие правила `.dmc-ui-modal-background` и 5 анимаций `[data-animation-background="1".."5"]` (с `z-index: 2`).
2. `src/shared/ui/side-drawer/side-drawer.tsx`:
   - Заменить инлайн-стили кнопки закрытия (`CLOSE_BTN_BASE`, `hover`/`focused` стейты), панели, layout, body и footer на классы `.dmc-ui-drawer-close`, `.dmc-ui-drawer`, `.dmc-ui-drawer-layout`, `.dmc-ui-drawer-body`, `.dmc-ui-drawer-footer` и атрибут `data-entered={String(entered)}`.
   - Сохранить TS-типы, пропсы (`open`, `onClose`, `animation_background`, `title`, `titleId`, `toolbar`, `headerActions`, `children`, `footer`, `w`, `style`, `layoutStyle`, `rootStyle`, `usePortal`, `closeOnBackdrop`) и поведение (portal, Escape, блокировка скролла `body`).
3. `src/shared/ui/side-drawer/site-modal-header.tsx`:
   - Использовать классы `.dmc-ui-modal-header`, `.dmc-ui-modal-header-title`, `.dmc-ui-modal-header-toolbar` вместо инлайн-стилей.

#### Запрещено на этом шаге
- Не менять `Modal` (`src/shared/ui/modal/`).
- Не делать `git commit`.

#### Проверка (выполнить обязательно)
```bash
npm run typecheck
npm test
npm run build
rg "min-width: 30vw" src/shared/ui/side-drawer/side-drawer.css dist/styles.css
rg "var\(--dmc-blue\)" src/shared/ui/side-drawer
```
- `typecheck`, `test`, `build` — **0 ошибок**.
- `min-width: 30vw` присутствует и в исходнике, и в `dist/styles.css`.
- `var(--dmc-blue)` — **0 совпадений**.
- **СТОП. Показать результат пользователю и ждать подтверждения.**

---

### Шаг 6. Гигиена репозитория и генерация `.d.ts`

#### Цель
Убрать мусорные/дублирующие файлы, зафиксировать воспроизводимые версии зависимостей и добавить генерацию TypeScript-деклараций в `dist/`.

#### Что удалить
- `debug-storybook.log`
- `vitest.config.js` (дубль `vitest.config.ts`, ссылается на удалённый `vite.config.js`)

#### Что изменить
1. `.gitignore`: добавить `debug-storybook.log`.
2. `package.json`:
   - Заменить `"latest"` на конкретные установленные версии (из `package-lock.json`) для:
     - `@chromatic-com/storybook`
     - `@vitest/browser-playwright`
     - `@vitest/coverage-v8`
     - `playwright`
     - `vitest`
   - Вернуть скрипт `"test:storybook": "vitest run --project storybook"`.
   - Настроить генерацию `.d.ts` в `dist/` (создать `tsconfig.build.json` с `"extends": "./tsconfig.json"`, `"noEmit": false`, `"declaration": true`, `"emitDeclarationOnly": true`, `"outDir": "dist"`, исключив `*.test.*`, `*.stories.*`, `__test__`, и обновить `"build": "vite build && tsc -p tsconfig.build.json"` — либо подключить `vite-plugin-dts`).
   - В `package.json` добавить `"types": "./dist/index.d.ts"` на верхний уровень и внутрь `exports["."]`:
     ```json
     "exports": {
       ".": {
         "types": "./dist/index.d.ts",
         "import": "./dist/index.js",
         "require": "./dist/index.cjs"
       },
       "./styles.css": "./dist/styles.css"
     }
     ```

#### Запрещено на этом шаге
- Не обновлять мажорные версии зависимостей.
- Не делать `git commit` и `git push`.

#### Проверка (выполнить обязательно)
```bash
npm run typecheck
npm test
npm run build
ls -la dist/
rg '"latest"' package.json
```
- `typecheck`, `test`, `build` — **0 ошибок**.
- В `dist/` присутствуют `index.js`, `index.cjs`, `index.d.ts`, `styles.css`.
- `rg '"latest"' package.json` — **0 совпадений**.
- Файлы `debug-storybook.log` и `vitest.config.js` отсутствуют.
- **ГОТОВО. Показать итоговый отчёт пользователю (без git commit).**
