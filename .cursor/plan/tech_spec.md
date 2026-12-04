# tech_spec — ТЗ библиотеки @dmc/ui

Ведёт только архитектор. Блоки append-only, каждый начинается с `Task-ID:`.

Готовое ТЗ заканчивается строкой `Verdict: READY_FOR_REVIEW`.

Предмет ТЗ: публичные props, CSS-классы `dmc-*`, токены темы, barrel-экспорт, stories. Не маршруты, не HTTP и не store приложения.

---

## Task-ID: DMC-001 — ТЗ на компонент `ContainerBorderTitle`

### 1. Границы изменения
- **Создаются:**
  - `src/lib/components/ContainerBorderTitle.jsx`
  - `src/styles/ds/container-border-title.css`
  - `src/stories/ContainerBorderTitle.stories.jsx`
- **Изменяются:**
  - `src/lib/components/index.js` (добавление именованного экспорта)
  - `src/styles/dmc-ui.css` (подключение `./ds/container-border-title.css`)
  - `src/stories/Introduction.mdx` (добавление строки в таблицу «Компоненты»)
- **Не затрагивать:**
  - Существующие компоненты в `src/lib/components/`
  - `style.css`, `src/styles/tokens.css`, `src/styles/ds/scale.css` и прочие существующие файлы в `src/styles/ds/`
  - Другие `*.stories.jsx` в `src/stories/`

### 2. Поток данных и рендеринг
1. Потребитель передаёт `title`, `children`, `size`, `style` и прочие HTML-атрибуты (`...rest`) в `ContainerBorderTitle`.
2. Компонент вызывает `useTheme()` → получает актуальный объект `colors` из `ThemeProvider` (`light` | `dark` | `gray`).
3. Компонент вызывает `resolveSize(size)` из `./sizes.js` → получает нормализованный ключ размера (`"xs" | "s" | "m" | "l" | "xl"`, по умолчанию `"m"`).
4. На корневом `div` устанавливаются:
   - `className="dmc-ui-container-border-title"`
   - `data-dmc-size={resolvedSize}`
   - `style={mergeStyle({ color: colors.textPrimary }, style)}`
   - `{...rest}`
5. Если `title` truthy (`Boolean(title)`), внутри корневого `div` первым дочерним узлом рендерится `<span className="dmc-ui-container-border-title-label">{title}</span>`. Если `title` не передан или пустой, элемент заголовка не рендерится.
6. Далее рендерятся `children`.

### 3. Контракты

#### Публичный API (`ContainerBorderTitle`)
- Именованный экспорт: `export function ContainerBorderTitle({ title, children, size, style, ...rest })`
- Файл: `src/lib/components/ContainerBorderTitle.jsx` (JSX).
- **Props:**
  - `title` (`string | ReactNode`, опциональный): текст/контент заголовка поверх верхней границы. При отсутствии/пустом значении узел заголовка не создаётся.
  - `children` (`ReactNode`, опциональный): содержимое контейнера.
  - `size` (`"xs" | "s" | "m" | "l" | "xl"`, опциональный, по умолчанию `"m"`): размерная шкала; валидируется через `resolveSize(size)`.
  - `style` (`React.CSSProperties`, опциональный): инлайн-стили корневого `div`, объединяются последним аргументом `mergeStyle`.
  - `...rest`: прочие HTML-атрибуты корневого `div`.
  - Публичный проп `className` **не добавляется** в контракт компонента.

#### Контракт стилей (CSS-волна)
- Файл: `src/styles/ds/container-border-title.css`, подключается в `src/styles/dmc-ui.css` через `@import "./ds/container-border-title.css";`.
- Классы:
  - `.dmc-ui-container-border-title`:
    - `position: relative;`
    - `box-sizing: border-box;`
    - `border: 1px solid var(--dmc-color-chip-idle-border);`
    - `border-top: 1px solid var(--dmc-color-primary);`
    - `border-radius: 8px;`
    - `padding: 10px 15px;`
    - `color: var(--dmc-color-text-primary);`
  - `.dmc-ui-container-border-title-label`:
    - `position: absolute;`
    - `top: calc(-10px * var(--dmc-font-scale, 1));` (на эталоне `m` при `--dmc-font-scale: 1` равно `-10px`, масштабируется вместе со шрифтом)
    - `left: 15px;`
    - `padding: 0 5px;`
    - `background-color: var(--dmc-color-background);`
    - `color: var(--dmc-color-primary);`
    - `font-size: calc(13px * var(--dmc-font-scale, 1));` (на эталоне `m` равно `13px`)
    - `font-weight: 700;`
    - `line-height: 1.4;`
    - `text-transform: uppercase;`

#### Токены темы и шкала размеров
- **Токены темы** (все уже определены в `style.css` и `src/styles/tokens.css`, правка `style.css` не требуется):
  - `--dmc-color-chip-idle-border` — цвет боковых и нижней границ рамки.
  - `--dmc-color-primary` (алиас `--dmc-blue-lg`) — цвет верхней акцентной границы и текста заголовка.
  - `--dmc-color-background` — фон заголовка, перекрывающий верхнюю границу (`#ffffff` в `light`, `#121212` в `dark`, `#3c3c3d` в `gray`).
  - `--dmc-color-text-primary` (и `useTheme().colors.textPrimary` в инлайн-стиле корня) — наследуемый цвет основного текста для `children`.
- **Шкала размеров** (определена в `src/styles/ds/scale.css` через `[data-dmc-size="..."]` и `src/lib/components/sizes.js`):
  - Атрибут `data-dmc-size={resolveSize(size)}` на корневом узле задаёт `--dmc-font-scale` (`xs`: `0.85`, `s`: `0.92`, `m`: `1`, `l`: `1.08`, `xl`: `1.16`).

#### Barrel-экспорт
- В `src/lib/components/index.js` добавить:
  `export { ContainerBorderTitle } from "./ContainerBorderTitle.jsx";`

### 4. ТЗ для Разработчика
1. **Создать `src/lib/components/ContainerBorderTitle.jsx`**:
   - Импортировать `React` из `"react"`, `mergeStyle` из `"./tokens"`, `useTheme` из `"./ThemeContext.jsx"`, `resolveSize` из `"./sizes.js"`.
   - Реализовать и экспортировать `ContainerBorderTitle` по контракту из раздела 3 (классы `dmc-ui-container-border-title` и `dmc-ui-container-border-title-label`, `data-dmc-size`, `mergeStyle({ color: colors.textPrimary }, style)`, условный рендер `<span>` при truthy `title`).
2. **Создать `src/styles/ds/container-border-title.css`**:
   - Описать правила для `.dmc-ui-container-border-title` и `.dmc-ui-container-border-title-label` в точном соответствии с разделом 3.
3. **Обновить `src/styles/dmc-ui.css`**:
   - Добавить `@import "./ds/container-border-title.css";` в список импортов `./ds/*.css`.
4. **Обновить `src/lib/components/index.js`**:
   - Добавить именованный экспорт `export { ContainerBorderTitle } from "./ContainerBorderTitle.jsx";`.
5. **Создать `src/stories/ContainerBorderTitle.stories.jsx`**:
   - `title: "Design System/ContainerBorderTitle"`, `component: ContainerBorderTitle`, `tags: ["autodocs"]`.
   - В `parameters.docs.description.component` использовать `importBlock("ContainerBorderTitle", "Main")` и `ROOT_NOTE` из `./docsFragments.js`, описать назначение, состав (опциональные `title`, `children`, `size`, `style`), пример JSX с чистыми именами и импортом из `"@dmc/ui"`.
   - Задать `argTypes` с `description` для `title`, `children`, `size` (`options: SIZE_KEYS`, `control: "select"`), `style` (`control: false`).
   - Добавить stories: `Default` (с `title` и `children`), `Minimal` (без `title`), `SizeScale` (перебор `SIZE_KEYS`), `Themes` (`light`, `dark`, `gray` через `ThemeProvider`, произвольный текст через `useTheme().colors`).
6. **Обновить `src/stories/Introduction.mdx`**:
   - В таблицу «Компоненты» добавить строку:
     `| [ContainerBorderTitle](?path=/docs/design-system-container-border-title--docs) | Контейнер с рамкой и заголовком поверх верхней границы |`

Verdict: READY_FOR_REVIEW

---

## Task-ID: DMC-003 — ТЗ на компонент `Select`

### 1. Границы изменения
- **Создаются:**
  - `src/lib/components/Select.jsx`
  - `src/styles/ds/select.css`
  - `src/stories/Select.stories.jsx`
- **Изменяются:**
  - `src/lib/components/index.js` (добавление именованного экспорта `Select`)
  - `src/styles/dmc-ui.css` (подключение `./ds/select.css`)
  - `src/stories/Introduction.mdx` (добавление строки `Select` в таблицу «Компоненты»)
- **Не затрагивать:**
  - Существующие компоненты в `src/lib/components/` (`Input.jsx`, `RadioBtn.jsx`, `ThemeSelect.jsx`, `SideDrawer.jsx` и др.)
  - `style.css`, `src/styles/tokens.css`, `src/styles/ds/scale.css` и прочие существующие файлы в `src/styles/ds/`
  - Другие `*.stories.jsx` в `src/stories/`

### 2. Поток данных и рендеринг
1. Потребитель передаёт `options`, `value` / `defaultValue`, `onChange`, `label`, `placeholder`, `disabled`, `error`, `msg`, `emptyText`, `size`, `id`, `name`, `aria-label`, `style`, `...rest`.
2. Компонент вызывает `useTheme()` → получает `colors` (`colors.textPrimary`, `colors.textMuted`) для текущей темы (`light` | `dark` | `gray`).
3. Компонент вызывает `resolveSize(size)` из `./sizes.js` → получает нормализованный ключ размера (`"xs" | "s" | "m" | "l" | "xl"`, по умолчанию `"m"`).
4. Нормализация `options`: каждый элемент `options` приводится к объекту `{ value, label, color, badge, disabled }` (если передан примитив `string | number`, преобразуется в `{ value: opt, label: String(opt) }`).
5. Состояние выбора:
   - `isControlled = value !== undefined`;
   - внутреннее состояние `internalValue` инициализируется `defaultValue`;
   - текущее значение `currentValue = isControlled ? value : internalValue`;
   - выбранная опция `selectedOption` ищется в нормализованном `options` по `opt.value === currentValue` (если `currentValue !== undefined && currentValue !== null`).
6. Состояние открытия `open` (`useState(false)`) и индекс подсвеченной опции `activeIndex` (`useState(-1)`):
   - при `disabled={true}` открытие блокируется;
   - при открытии `activeIndex` устанавливается на индекс `selectedOption` (если он доступен) либо на первую доступную (`!opt.disabled`) опцию;
   - при `open === true` на `document` вешается обработчик `mousedown` для закрытия списка при клике вне корневого `ref` компонента;
   - при выборе доступной опции: если `!isControlled`, обновляется `internalValue`; вызывается `onChange?.(option.value, option)`; список закрывается и фокус возвращается на кнопку-триггер (`triggerRef.current?.focus()`).
7. Разметка:
   - Корневой узел `<div ref={rootRef} className="dmc-ui-select" data-dmc-size={resolvedSize} data-open={open ? "true" : "false"} data-disabled={disabled ? "true" : "false"} data-error={error ? "true" : "false"} style={mergeStyle({ color: colors.textPrimary }, style)} {...rest}>`.
   - При наличии `label` — `<label id={labelId} htmlFor={triggerId} className="dmc-ui-select-caption" style={{ color: colors.textMuted }}>{label}</label>`.
   - Если передан `name` — `<input type="hidden" name={name} value={currentValue ?? ""} />`.
   - Контейнер управления `<div className="dmc-ui-select-control">`:
     - Триггер `<button ref={triggerRef} id={triggerId} type="button" className="dmc-ui-select-trigger" role="combobox" aria-expanded={open} aria-haspopup="listbox" aria-controls={listboxId} aria-activedescendant={open && activeOptionId ? activeOptionId : undefined} aria-labelledby={label ? labelId : undefined} aria-label={!label ? ariaLabel || placeholder || "Выбор значения" : undefined} aria-invalid={error || undefined} aria-describedby={showErrorMsg ? errorMessageId : undefined} disabled={disabled}>`:
       - левая часть `.dmc-ui-select-value`: если `selectedOption` найден — маркер `.dmc-ui-select-dot` (при наличии `selectedOption.color`), текст `.dmc-ui-select-label` (`selectedOption.label`), бейдж `.dmc-ui-select-badge` (при наличии `selectedOption.badge`); иначе `.dmc-ui-select-placeholder` (`placeholder`, цветом `colors.textMuted`);
       - правая часть `.dmc-ui-select-arrow` (встроенный декоративный SVG-шеврон `aria-hidden="true"`, поворачивается на `180deg` при `data-open="true"`).
     - Выпадающий список (рендерится при `open && !disabled`): `<ul id={listboxId} className="dmc-ui-select-dropdown" role="listbox" aria-labelledby={label ? labelId : undefined}>`:
       - при пустом `options`: `<li className="dmc-ui-select-empty" role="presentation" style={{ color: colors.textMuted }}>{emptyText}</li>`;
       - иначе для каждой опции: `<li id={`${listboxId}-option-${index}`} role="option" className="dmc-ui-select-option" aria-selected={isSelected} aria-disabled={opt.disabled || undefined} data-selected={isSelected ? "true" : "false"} data-active={index === activeIndex ? "true" : "false"} data-disabled={opt.disabled ? "true" : "false"}>`:
         - маркер `.dmc-ui-select-dot` (при наличии `opt.color`, `style={{ backgroundColor: opt.color }}`);
         - текст `.dmc-ui-select-option-label` (`opt.label`);
         - бейдж `.dmc-ui-select-badge` (при наличии `opt.badge`, при `opt.color` задаётся `--dmc-select-badge-color: opt.color` и `data-colored="true"`);
         - индикатор выбора `.dmc-ui-select-check` (`✓`, `aria-hidden="true"`, отображается при `isSelected`).
   - При `Boolean(error && msg)` под контролом рендерится `<span id={errorMessageId} className="dmc-ui-select-error">{msg}</span>`.

### 3. Контракты

#### Публичный API (`Select`)
- Именованный экспорт: `export function Select({ options = [], value, defaultValue, onChange, label, placeholder = "Выберите значение", disabled = false, error = false, msg, emptyText = "Нет вариантов", size, id: idProp, name, "aria-label": ariaLabel, style, ...rest })`
- Файл: `src/lib/components/Select.jsx` (JSX).
- **Props:**
  - `options` (`Array<{ value: string | number, label: string, color?: string, badge?: string | number, disabled?: boolean } | string | number>`, опциональный, по умолчанию `[]`): список вариантов.
  - `value` (`string | number`, опциональный): controlled выбранное значение.
  - `defaultValue` (`string | number`, опциональный): uncontrolled начальное значение.
  - `onChange` (`(nextValue, option) => void`, опциональный): callback при выборе опции.
  - `label` (`string`, опциональный): подпись над триггером.
  - `placeholder` (`string`, опциональный, по умолчанию `"Выберите значение"`): текст при отсутствии выбранной опции.
  - `disabled` (`boolean`, опциональный, по умолчанию `false`): блокирует триггер и открытие списка.
  - `error` (`boolean`, опциональный, по умолчанию `false`): состояние ошибки (красная рамка).
  - `msg` (`string`, опциональный): текст ошибки под триггером (отображается только при `Boolean(error && msg)`).
  - `emptyText` (`string`, опциональный, по умолчанию `"Нет вариантов"`): заглушка при пустом массиве `options`.
  - `size` (`"xs" | "s" | "m" | "l" | "xl"`, опциональный, по умолчанию `"m"`): шкала размеров через `resolveSize(size)`.
  - `id` (`string`, опциональный): пользовательский идентификатор триггера; по умолчанию `useId()`.
  - `name` (`string`, опциональный): имя поля для скрытого `<input type="hidden">`.
  - `aria-label` (`string`, опциональный): доступное имя триггера при отсутствии `label`.
  - `style` (`React.CSSProperties`, опциональный): инлайн-стили корневого `div`, объединяются последним через `mergeStyle`.
  - `...rest`: прочие HTML-атрибуты корневого `div`. Публичный проп `className` **не добавляется**.

#### Клавиатурная навигация (на триггере `<button role="combobox">`)
- `Enter` / `Space`:
  - если список закрыт → открывает список;
  - если список открыт и `activeIndex >= 0` на доступной опции → выбирает опцию, вызывает `onChange`, закрывает список.
- `ArrowDown`:
  - если список закрыт → открывает список и подсвечивает выбранную или первую доступную опцию;
  - если список открыт → переводит `activeIndex` на следующую доступную опцию (циклически или с остановкой на последней, пропуская `disabled`).
- `ArrowUp`:
  - если список закрыт → открывает список и подсвечивает выбранную или последнюю доступную опцию;
  - если список открыт → переводит `activeIndex` на предыдущую доступную опцию (пропуская `disabled`).
- `Home` / `End` (при открытом списке): переводят `activeIndex` на первую / последнюю доступную опцию.
- `Escape`: закрывает открытый список без изменения значения и оставляет фокус на триггере.

#### Контракт стилей (CSS-волна)
- Файл: `src/styles/ds/select.css`, подключается в `src/styles/dmc-ui.css` через `@import "./ds/select.css";`.
- Классы:
  - `.dmc-ui-select`: `display: flex; flex-direction: column; gap: 4px; min-width: 160px; position: relative; font-family: Montserrat, sans-serif; color: var(--dmc-color-input-text-primary);`
  - `.dmc-ui-select-caption`: `font-size: var(--dmc-caption-font-size, 12px); color: var(--dmc-color-input-text-muted);`
  - `.dmc-ui-select-control`: `position: relative; width: 100%;`
  - `.dmc-ui-select-trigger`: `box-sizing: border-box; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: var(--dmc-gap, 8px); min-height: var(--dmc-control-min-height, 40px); padding: var(--dmc-control-padding-y, 8px) var(--dmc-control-padding-x, 12px); border: 1px solid var(--dmc-color-border); border-radius: 6px; background-color: var(--dmc-color-surface); color: var(--dmc-color-input-text-primary); font-family: Montserrat, sans-serif; font-size: var(--dmc-control-font-size, 14px); line-height: 1.35; text-align: left; cursor: pointer; outline: none; transition: border-color 0.15s ease, box-shadow 0.15s ease;`
    - `:focus-visible`, `[data-open="true"] .dmc-ui-select-trigger`: `border-color: var(--dmc-color-primary); box-shadow: var(--dmc-focus-ring);`
    - `[data-error="true"] .dmc-ui-select-trigger` (и в фокусе/открытом состоянии): `border-color: var(--dmc-color-error); box-shadow: none;`
    - `:disabled`: `opacity: 0.55; cursor: not-allowed;`
  - `.dmc-ui-select-value`: `display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1 1 auto;`
  - `.dmc-ui-select-label`, `.dmc-ui-select-option-label`: `overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1 1 auto;`
  - `.dmc-ui-select-placeholder`: `color: var(--dmc-color-input-text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`
  - `.dmc-ui-select-arrow`: `flex-shrink: 0; display: inline-flex; color: var(--dmc-color-input-text-muted); transition: transform 0.2s ease;` (`[data-open="true"] .dmc-ui-select-arrow`: `transform: rotate(180deg); color: var(--dmc-color-primary);`)
  - `.dmc-ui-select-dropdown`: `position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 20; margin: 0; padding: 4px; list-style: none; box-sizing: border-box; max-height: 240px; overflow-y: auto; border: 1px solid var(--dmc-color-border); border-radius: 6px; background-color: var(--dmc-color-surface); box-shadow: 0 8px 20px var(--dmc-card-shadow-color);`
  - `.dmc-ui-select-option`: `display: flex; align-items: center; gap: 8px; padding: var(--dmc-control-padding-y, 8px) var(--dmc-control-padding-x, 12px); border-radius: 4px; font-size: var(--dmc-control-font-size, 14px); line-height: 1.35; cursor: pointer; color: var(--dmc-color-input-text-primary); transition: background-color 0.12s ease, color 0.12s ease;`
    - `[data-active="true"]`, `:hover:not([data-disabled="true"])`: `background-color: var(--dmc-color-focus-bg);`
    - `[data-selected="true"]`: `background-color: var(--dmc-color-focus-bg); color: var(--dmc-color-primary); font-weight: 500;`
    - `[data-disabled="true"]`: `opacity: 0.5; cursor: not-allowed;`
  - `.dmc-ui-select-dot`: `width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;`
  - `.dmc-ui-select-badge`: `flex-shrink: 0; padding: 1px 7px; border-radius: 999px; font-size: var(--dmc-caption-font-size, 12px); line-height: 1.4; font-weight: 500; border: 1px solid var(--dmc-color-border); background-color: var(--dmc-color-focus-bg); color: var(--dmc-color-input-text-primary);`
    - `[data-colored="true"]`: `border-color: color-mix(in srgb, var(--dmc-select-badge-color) 40%, transparent); background-color: color-mix(in srgb, var(--dmc-select-badge-color) 14%, transparent); color: var(--dmc-select-badge-color);`
  - `.dmc-ui-select-check`: `flex-shrink: 0; font-size: var(--dmc-caption-font-size, 12px); color: var(--dmc-color-primary);`
  - `.dmc-ui-select-empty`: `padding: var(--dmc-control-padding-y, 8px) var(--dmc-control-padding-x, 12px); text-align: center; font-size: var(--dmc-control-font-size, 14px); color: var(--dmc-color-input-text-muted);`
  - `.dmc-ui-select-error`: `font-size: var(--dmc-caption-font-size, 12px); line-height: 1.35; color: var(--dmc-color-error);`

#### Barrel-экспорт
- В `src/lib/components/index.js` добавить:
  `export { Select } from "./Select.jsx";`

### 4. ТЗ для Разработчика
1. **Создать `src/lib/components/Select.jsx`**:
   - Импортировать `React`, `{ useEffect, useId, useRef, useState }` из `"react"`, `mergeStyle` из `"./tokens"`, `useTheme` из `"./ThemeContext.jsx"`, `resolveSize` из `"./sizes.js"`.
   - Реализовать и экспортировать `Select` по контракту разделов 2 и 3 (нормализация `options`, controlled/uncontrolled выбор, клавиатурная навигация, закрытие по клику вне, `useTheme()`, `resolveSize(size)`, `mergeStyle({ color: colors.textPrimary }, style)`, ARIA-атрибуты `combobox`/`listbox`/`option`).
2. **Создать `src/styles/ds/select.css`**:
   - Описать правила для `.dmc-ui-select*` по разделу 3 с использованием переменных темы (`--dmc-color-*`, `--dmc-card-shadow-color`, `--dmc-focus-ring`) и шкалы размеров (`--dmc-control-*`, `--dmc-caption-font-size`, `--dmc-gap`).
3. **Обновить `src/styles/dmc-ui.css`**:
   - Добавить `@import "./ds/select.css";` в список импортов `./ds/*.css`.
4. **Обновить `src/lib/components/index.js`**:
   - Добавить именованный экспорт `export { Select } from "./Select.jsx";`.
5. **Создать `src/stories/Select.stories.jsx`**:
   - `title: "Design System/Select"`, `component: Select`, `tags: ["autodocs"]`, импорты из `"../index.js"` и `"./docsFragments.js"`.
   - В `parameters.docs.description.component` использовать `componentDoc(...)`, `ROOT_NOTE`, `importBlock("Select", "Main")`, описание состава и рабочий пример JSX с чистыми именами и импортом из `"@dmc/ui"`.
   - Задать `argTypes` с `description` для `options`, `value`, `defaultValue`, `onChange`, `label`, `placeholder`, `disabled`, `error`, `msg`, `emptyText`, `size` (`options: SIZE_KEYS`, `control: "select"`), `style` (`control: false`).
   - Добавить stories: `Default`, `Minimal`, `ColorfulOptions` (цветные маркеры и бейджи + `disabled` опция), `States` (ошибка с `msg`, `disabled`, пустой список, длинный список со скроллом), `SizeScale` (перебор `SIZE_KEYS`), `Themes` (`light`, `dark`, `gray` через `ThemeProvider` и `useTheme().colors`).
6. **Обновить `src/stories/Introduction.mdx`**:
   - В таблицу «Компоненты» добавить строку:
     `| [Select](?path=/docs/design-system-select--docs) | Выпадающий список (одиночный выбор, цветные маркеры и бейджи) |`

Verdict: READY_FOR_REVIEW
