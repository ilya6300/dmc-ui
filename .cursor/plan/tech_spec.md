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
