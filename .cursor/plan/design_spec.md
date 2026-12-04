# design_spec — спецификации компонентов @dmc/ui

Ведёт только UX/UI-дизайнер.

- Один append-only блок на `Task-ID`.
- Состав, состояния и доступность компонента библиотеки. Без экранов приложения-потребителя.
- Готовая спецификация заканчивается строкой `Verdict: UX_READY`.

Файлы `plan.md` и `draft.md` в `.cursor/plan/` — личные заметки пользователя. Агенты не используют их в пайплайне.

## Task-ID: DMC-001 — спецификация компонента

**Компонент:** `ContainerBorderTitle`
**Задача:** Пользователь компонента группирует произвольный контент (`children`) в рамку с опциональным заголовком (`title`), наложенным на верхнюю акцентную границу, чтобы визуально выделить логический блок интерфейса в соответствии с активной темой и выбранным размером.

**Сценарий:**
1. Пользователь компонента передаёт `title` и `children` → отображается контейнер с рамкой, верхней акцентной границей и заголовком в разрыве верхней границы; текст внутри `children` наследует цвет основного текста текущей темы.
2. Пользователь компонента не передаёт `title` (или передаёт пустое значение) → элемент заголовка не рендерится, отображается только рамка вокруг `children`.
3. Пользователь компонента меняет `size` (`xs` | `s` | `m` | `l` | `xl`) → `font-size` заголовка масштабируется по шкале размеров ДС (`m` = `13px`).
4. Приложение переключает тему в `ThemeProvider` (`light` | `dark` | `gray`) → фон под заголовком (маскирующий верхнюю границу), цвет границ и наследуемый цвет текста автоматически обновляются по переменным темы.

**Состав:**
- Обязательно: нет (или `children` для отображения содержимого).
- Можно не передавать: `title` (`string | ReactNode`, по умолчанию не задан), `children` (`ReactNode`), `size` (`"xs" | "s" | "m" | "l" | "xl"`, по умолчанию `"m"`).
- Слоты и style: `children` (основное содержимое), `style` (инлайн-стили корневого узла, объединяются последним через `mergeStyle`), `...rest` (прочие HTML-атрибуты корневого `div`). Публичный проп `className` не добавляется.

**Markdown-визуализация:**
```text
┌─ ЗАГОЛОВОК ─────────────────────────────────────────┐
│                                                     │
│  [children: контент блока, наследует textPrimary]   │
│                                                     │
└─────────────────────────────────────────────────────┘

Состояние без title:
┌─────────────────────────────────────────────────────┐
│  [children: контент блока]                          │
└─────────────────────────────────────────────────────┘
```

**Визуальные параметры и токены:**
- Корневой контейнер (`.dmc-ui-container-border-title`):
  - `position: relative`, `box-sizing: border-box`, `border-radius: 8px`, `padding: 10px 15px`.
  - Рамка: `border: 1px solid var(--dmc-color-chip-idle-border)`, верхняя акцентная граница: `border-top: 1px solid var(--dmc-color-primary)`.
  - Наследование цвета текста: `color: var(--dmc-color-text-primary)` (и `colors.textPrimary` через `useTheme()`).
- Заголовок (`.dmc-ui-container-border-title-label`):
  - `position: absolute`, `top: -10px` (или эквивалентное смещение по центру верхней границы), `left: 15px`, `padding: 0 5px`.
  - Типографика: `font-weight: 700`, `text-transform: uppercase`, `font-size: calc(13px * var(--dmc-font-scale, 1))` (эталон на `m` = `13px`).
  - Цвет текста заголовка: `var(--dmc-color-primary)` (`#2196f3`).
  - Фон заголовка (перекрывает верхнюю границу): `var(--dmc-color-background)` (в светлой теме `#ffffff`, в тёмной `#121212`, в серой `#3c3c3d`).

**Состояния:**
- `default` (с `title` и `children`): отображаются рамка, верхняя акцентная граница, заголовок поверх границы и содержимое.
- `без title`: элемент заголовка отсутствует в DOM, верхняя акцентная граница сплошная.
- `пустые children`: отображается рамка с внутренними отступами `10px 15px` (и заголовком, если он передан).
- Состояния `disabled`, `selected`, `open` не применимы (компонент — статический контейнер группировки).

**Тема и размер:**
- Темы: `light`, `dark`, `gray` через `ThemeProvider` (`data-dmc-theme` и `useTheme().colors`). Фон заголовка привязан к `--dmc-color-background`, границы — к `--dmc-color-chip-idle-border` и `--dmc-color-primary`, текст — к `--dmc-color-text-primary`.
- Размеры: `xs | s | m | l | xl` через `resolveSize(size)` и атрибут `data-dmc-size` на корневом элементе; по умолчанию `m`. Шкала `--dmc-font-scale` из `src/styles/ds/scale.css`: `xs` = `0.85` (~11px), `s` = `0.92` (~12px), `m` = `1` (`13px`), `l` = `1.08` (~14px), `xl` = `1.16` (~15px).

**Доступность:**
- Неинтерактивный группирующий контейнер (`<div>`), не участвует в навигации по `Tab`.
- Элемент заголовка рендерится как `<span>` (а не `<label>` без связанного контрола), чтобы не создавать висячих `<label>` в дереве доступности.
- Цветовой контраст: акцентный заголовок `--dmc-color-primary` на фоне `--dmc-color-background`, основной контент наследует `--dmc-color-text-primary`.

**Story:**
- Основная story (пример с `title` и `children`), минимальная story (только `children` без `title`), демонстрация шкалы размеров `xs`–`xl` и тем `light` / `dark` / `gray` через `ThemeProvider`, `tags: ["autodocs"]`, `argTypes` с `description`, импорт в Docs только `from "@dmc/ui"`.

**Не менять:**
- Существующие компоненты в `src/lib/components/`, `style.css`, `src/styles/ds/scale.css`, `src/styles/ds/box.css` и другие existing CSS-файлы.

Verdict: UX_READY

## Task-ID: DMC-002 — спецификация компонента

**Компонент:** `SideDrawer` (и `SideDrawerCloseButton`)
**Задача:** Пользователь компонента открывает выдвижную боковую панель справа для просмотра или редактирования контента, взаимодействует с содержимым и отступами панели без случайного закрытия, а закрывает её явным действием — кнопкой закрытия `SideDrawerCloseButton` или клавишей `Escape`.

**Сценарий:**
1. Пользователь компонента передаёт `open={true}` и `onClose` → панель `SideDrawer` выезжает справа (`data-entered="true"`), блокирует прокрутку `document.body` и отображает заголовок (если передан `title`), содержимое (`children`) и опциональный `footer`.
2. Пользователь кликает по любой области самой панели `SideDrawer`, включая её рамку и внутренние отступы `.dmc-ui-drawer` (`padding: 20px 24px`) → панель **не закрывается** (`onClose` не вызывается).
3. Пользователь нажимает кнопку `SideDrawerCloseButton` в заголовке или клавишу `Escape` → вызывается `onClose`, панель закрывается (`open={false}` → не рендерится в DOM), прокрутка `document.body` восстанавливается.

**Состав:**
- Обязательно: `children` (контент боковой панели).
- Можно не передавать: `open` (по умолчанию `true`), `onClose`, `title`, `titleId`, `toolbar` / `headerActions` (слот для `SideDrawerCloseButton` и дополнительных действий заголовка), `footer`, `w` (ширина CSS-строкой), `usePortal` (по умолчанию `true` — рендер в `document.body`), `closeOnBackdrop` (сохраняется в публичной сигнатуре для обратной совместимости, но клик по `.dmc-ui-drawer` не закрывает панель), `style`, `layoutStyle`, `rootStyle`.
- Слоты и style: `children`, `toolbar` / `headerActions`, `footer`; `rootStyle` (на `.dmc-ui-drawer` через `mergeStyle`), `layoutStyle` (на `.dmc-ui-drawer-layout`), `style` (на `.dmc-ui-drawer-body`).

**Markdown-визуализация:**
```text
┌─ .dmc-ui-drawer (fixed справа, padding: 20px 24px) ───────────────┐
│  [зона отступа/рамки — клик НЕ закрывает панель]                  │
│  ┌─ .dmc-ui-drawer-layout ──────────────────────────────────────┐ │
│  │ ┌─ .dmc-ui-drawer-body ────────────────────────────────────┐ │ │
│  │ │  Заголовок (title)              [SideDrawerCloseButton ×]│ │ │
│  │ │                                                          │ │ │
│  │ │  [children: основное содержимое панели]                  │ │ │
│  │ │                                                          │ │ │
│  │ └──────────────────────────────────────────────────────────┘ │ │
│  │ ┌─ .dmc-ui-drawer-footer (опционально) ────────────────────┐ │ │
│  │ │                                    [кнопки / действия]   │ │ │
│  │ └──────────────────────────────────────────────────────────┘ │ │
│  └──────────────────────────────────────────────────────────────┘ │
│  [зона отступа/рамки — клик НЕ закрывает панель]                  │
└───────────────────────────────────────────────────────────────────┘
```

**Состояния:**
- `open` (`open={true}`): панель смонтирована в DOM (через `createPortal` в `document.body` при `usePortal={true}` или на месте при `usePortal={false}`), сдвиг справа `data-entered="false"` → `"true"` (`translateX(100%)` → `translateX(0)` за `0.6s ease`), `document.body.style.overflow = "hidden"`. Клик по рамке/отступам `.dmc-ui-drawer` не вызывает `onClose`.
- `closed` (`open={false}`): компонент возвращает `null` (панель отсутствует в DOM), исходный `document.body.style.overflow` восстановлен.
- `SideDrawerCloseButton` (`default` / `hover` / `focus-visible`): кнопка `36×36px` с рамкой `var(--dmc-color-border)`; при наведении и фокусе с клавиатуры граница и иконка подсвечиваются `var(--dmc-color-primary)`, фон — `var(--dmc-color-focus-bg)`.

**Тема и размер:**
- Темы: `light`, `dark`, `gray` через `ThemeProvider` и атрибут `data-dmc-theme={theme}` на корневом `.dmc-ui-drawer`. Фон панели — `var(--dmc-color-surface)`, основной текст — `var(--dmc-color-text-primary)`, кнопка закрытия использует `var(--dmc-color-border)`, `var(--dmc-color-surface)`, `var(--dmc-color-text-secondary)`, `var(--dmc-color-primary)` и `var(--dmc-color-focus-bg)`.
- Шкала размеров `size` у `SideDrawer` не используется; ширина задаётся опциональным пропом `w` (по умолчанию по содержимому), `min-height: 500px`, `height: 100%`, `padding: 20px 24px`.

**Scroll lock, анимация и доступность (a11y):**
- **Overlay:** отдельного элемента-подложки (backdrop) вне панели нет; `.dmc-ui-drawer` является самой фиксированной панелью справа, поэтому клик по её отступам и рамке не является кликом «мимо модального окна».
- **Scroll lock:** при `open={true}` устанавливается `document.body.style.overflow = "hidden"`, при закрытии или размонтировании восстанавливается предыдущее значение `overflow`.
- **Закрытие и клавиатура:** закрытие выполняется по нажатию `Escape` (глобальный `keydown` на `window` при `open && onClose`) и по клику/активации `SideDrawerCloseButton` (`Enter` / `Space` на нативной `<button type="button">`).
- **Семантика и фокус:** корневой узел панели имеет `role="dialog"`, `aria-modal="true"` и `aria-labelledby={titleId}` (дублируется на `.dmc-ui-drawer-body`); заголовок рендерится как `<h2>` с `id={titleId}` внутри `<header>`. `SideDrawerCloseButton` имеет `type="button"`, `title` и `aria-label` (по умолчанию `"Закрыть"`), видимый индикатор `:focus-visible` и `aria-hidden="true"` на декоративной SVG-иконке. Автофокус/focus-trap не добавляются в рамках этого багфикса.
- **Motion:** входная анимация реализована через `transition: transform 0.6s ease, opacity 0.6s ease` по `data-entered`; отдельных правил `prefers-reduced-motion` в `sidedrawer.css` нет.

**Story:**
- Используется существующая `src/stories/SideDrawer.stories.jsx` (`Default`, `WithPortal`, `Minimal`, `CustomWidth`); изменения stories в рамках багфикса не требуются.

**Не менять:**
- `src/styles/ds/sidedrawer.css` и другие CSS-файлы;
- публичную сигнатуру пропсов `SideDrawer` (включая `closeOnBackdrop`) и `SideDrawerCloseButton`;
- `src/stories/SideDrawer.stories.jsx`, `src/stories/Introduction.mdx`, `src/lib/components/index.js` и соседние компоненты.

Verdict: UX_READY

## Task-ID: DMC-003 — спецификация компонента

**Компонент:** `Select`
**Задача:** Пользователь компонента выбирает одно значение из выпадающего списка с визуальными ориентирами (цветной маркер/точка и/или бейдж у каждой опции), чтобы быстро различать статусы, категории или типы элементов в едином стиле `@dmc/ui`.

**Сценарий:**
1. Пользователь компонента передаёт массив `options` (каждая опция может содержать `value`, `label`, а также опциональные `color`, `badge`, `disabled`) и управляет выбором через `value`/`onChange` (controlled) или `defaultValue` (uncontrolled) → отображается триггер в стиле `Input` с выбранным значением (включая его цветной маркер и бейдж) или с `placeholder`.
2. Пользователь кликает по триггеру или нажимает `Enter` / `Space` / `ArrowDown` → открывается выпадающий список (`role="listbox"`) под триггером с цветными маркерами, подписями и бейджами опций.
3. Пользователь выбирает опцию кликом или клавишами `ArrowUp` / `ArrowDown` + `Enter` / `Space` → значение обновляется, вызывается `onChange`, список закрывается, а фокус возвращается на триггер.
4. Пользователь нажимает `Escape` или кликает вне компонента → список закрывается без изменения выбранного значения.

**Состав:**
- Обязательно: `options` (`Array<{ value: string | number, label: string, color?: string, badge?: string | number, disabled?: boolean }>`, по умолчанию `[]`).
- Можно не передавать:
  - `value` (`string | number` — controlled значение),
  - `defaultValue` (`string | number` — uncontrolled начальное значение),
  - `onChange` (`(nextValue, option) => void`),
  - `label` (`string` — подпись над триггером),
  - `placeholder` (`string` — текст при отсутствии выбранного значения),
  - `disabled` (`boolean`, по умолчанию `false`),
  - `error` (`boolean`, по умолчанию `false`),
  - `msg` (`string` — текст ошибки под триггером при `error={true}`),
  - `emptyText` (`string` — текст заглушки при пустом `options`, по умолчанию `"Нет вариантов"`),
  - `size` (`"xs" | "s" | "m" | "l" | "xl"`, по умолчанию `"m"`),
  - `id`, `name`, `aria-label`.
- Слоты и style:
  - `style` (инлайн-стили корневого узла, объединяются последним через `mergeStyle`), `...rest` на корневом контейнере.
  - Публичный проп `className` не добавляется.

**Markdown-визуализация:**
```text
Закрытое состояние (с выбранным значением, label и badge):
Подпись (label)
┌──────────────────────────────────────────────────────┐
│  ●  В работе                          [SLA 2ч]    ▾  │
└──────────────────────────────────────────────────────┘

Закрытое состояние (placeholder, ошибка и сообщение msg):
Подпись (label)
┌──────────────────────────────────────────────────────┐
│  Выберите статус                                  ▾  │  ← border: --dmc-color-error
└──────────────────────────────────────────────────────┘
Обязательное поле                                         ← color: --dmc-color-error

Открытое состояние (триггер + выпадающий список):
┌──────────────────────────────────────────────────────┐
│  ●  В работе                          [SLA 2ч]    ▴  │  ← border: --dmc-color-primary + focus-ring
└──────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────┐
│  ●  Новый                              [NEW]         │  ← hover / active highlight (--dmc-color-focus-bg)
│  ●  В работе                          [SLA 2ч]    ✓  │  ← selected (--dmc-color-focus-bg + --dmc-color-primary)
│  ●  Завершён                                         │
│  ○  Архив (недоступно)                [OLD]          │  ← option.disabled (приглушён, не выбирается)
└──────────────────────────────────────────────────────┘

Пустой список (options = []):
┌──────────────────────────────────────────────────────┐
│                  Нет вариантов                       │  ← некликабельно, --dmc-color-input-text-muted
└──────────────────────────────────────────────────────┘
```

**Визуальные параметры и визуализация опций:**
- Триггер повторяет геометрию `Input`: `border-radius: 6px`, `border: 1px solid var(--dmc-color-border)`, `background-color: var(--dmc-color-surface)`, `min-height: var(--dmc-control-min-height, 40px)`, `padding: var(--dmc-control-padding-y, 8px) var(--dmc-control-padding-x, 12px)`, `font-size: var(--dmc-control-font-size, 14px)`.
- Цветной маркер (`option.color`): круглый индикатор (`8px × 8px`, `border-radius: 50%`, `flex-shrink: 0`) перед текстом опции в списке и в триггере при выбранном значении; цвет заливки задаётся значением `option.color`. Если `color` не передан, маркер не рендерится.
- Бейдж (`option.badge`): компактный pill-элемент справа от текста (до галочки `✓` в списке и до шеврона в триггере) с аккуратным отступом, скруглённой рамкой/подложкой в палитре темы (`font-size: var(--dmc-caption-font-size, 12px)`). Если `badge` не передан, элемент не рендерится.
- Выпадающий список: `position: absolute`, ширина равна триггеру (`width: 100%`), `border-radius: 6px`, `border: 1px solid var(--dmc-color-border)`, `background-color: var(--dmc-color-surface)`, тень `0 8px 20px var(--dmc-card-shadow-color)`.

**Состояния:**
- `default` (закрыт): рамка `var(--dmc-color-border)`, отображается выбранная опция (маркер + текст + бейдж) или `placeholder` цветом `var(--dmc-color-input-text-muted)`.
- `open` / `closed`: при `open` список отображается под триггером, шеврон развёрнут вверх (`▴`), триггер имеет активный вид (`border-color: var(--dmc-color-primary)`, `box-shadow: var(--dmc-focus-ring)`).
- `hover` / `focus`: триггер при фокусе получает `border-color: var(--dmc-color-primary)` и `var(--dmc-focus-ring)`; опция при наведении или клавиатурном выделении подсвечивается фоном `var(--dmc-color-focus-bg)`.
- `selected`: выбранная опция в списке отмечена фоном `var(--dmc-color-focus-bg)`, цветом текста `var(--dmc-color-primary)` и индикатором выбора (`✓`).
- `disabled`: при `disabled={true}` триггер имеет `opacity: 0.55`, `cursor: not-allowed`, список не открывается; при `option.disabled={true}` конкретная опция приглушена (`opacity: 0.5`), не выбирается кликом и пропускается при навигации.
- `error`: при `error={true}` рамка триггера окрашивается в `var(--dmc-color-error)` (без синего focus-ring); при наличии `msg` под триггером отображается текст ошибки размером `var(--dmc-caption-font-size, 12px)` и цветом `var(--dmc-color-error)`.
- `empty options`: при пустом массиве `options` открытый список показывает некликабельный текст `emptyText` цветом `var(--dmc-color-input-text-muted)`.
- `long list / scroll`: выпадающий список ограничен по высоте (`max-height: 240px`, `overflow-y: auto`), длинный перечень прокручивается внутри выпадающего меню.

**Тема и размер:**
- Темы: `light`, `dark`, `gray` через `ThemeProvider` (`data-dmc-theme`) и `useTheme().colors`.
  - В рендере компонент вызывает `useTheme()` и задаёт цвет основного текста на корневом узле через `colors.textPrimary` (совместимо с `--dmc-color-input-text-primary`).
  - Фон триггера и выпадающего списка — `var(--dmc-color-surface)`, рамки — `var(--dmc-color-border)`, тень списка — `var(--dmc-card-shadow-color)`, hover/selected — `var(--dmc-color-focus-bg)` и `var(--dmc-color-primary)`, вторичный текст (`label`, `placeholder`, `emptyText`) — `var(--dmc-color-input-text-muted)`, ошибка — `var(--dmc-color-error)`.
- Размеры: `xs | s | m | l | xl` через `resolveSize(size)` и `data-dmc-size` на корневом элементе; эталон по умолчанию — `m` (геометрия, отступы, `min-height` и типографика полностью согласованы с `Input` через `src/styles/ds/scale.css`).

**Доступность:**
- Триггер — нативная кнопка `<button type="button">` с `role="combobox"` (или `aria-haspopup="listbox"`), `aria-expanded={open}`, `aria-controls={listboxId}`, `aria-activedescendant` при открытом списке, `aria-invalid={error || undefined}`, `aria-describedby` (при наличии `msg`).
- Доступное имя: связь с `<label>` (по `id` / `htmlFor` или `aria-labelledby`) либо `aria-label` / `placeholder`.
- Выпадающий список имеет `role="listbox"`, каждая опция — `role="option"`, `aria-selected={isSelected}`, `aria-disabled={option.disabled || undefined}`.
- Клавиатура:
  - `Enter` / `Space` — открыть закрытый список или выбрать подсвеченную доступную опцию в открытом списке;
  - `ArrowDown` / `ArrowUp` — открыть закрытый список либо переместить активную подсветку к следующей/предыдущей доступной опции (с пропуском `disabled`);
  - `Escape` — закрыть список без выбора и вернуть фокус на триггер;
  - Клик вне компонента — закрыть список.

**Story:**
- `src/stories/Select.stories.jsx` (`tags: ["autodocs"]`, импорт в Docs только `from "@dmc/ui"`, `argTypes` с `description`).
- Сценарии: основная story (опции с `color` и `badge`), минимальная story (только `options`), состояния (`error` + `msg`, `disabled`, пустой список, длинный список со скроллом), шкала размеров `xs`–`xl` и темы `light` / `dark` / `gray` через `ThemeProvider`.
- В `src/stories/Introduction.mdx` добавить строку `Select` в таблицу «Компоненты».

**Не менять:**
- Существующие компоненты (`Input.jsx`, `RadioBtn.jsx`, `ThemeSelect.jsx`, `SideDrawer.jsx` и др.), существующие CSS-файлы в `src/styles/ds/`, `style.css`, другие stories (кроме `Introduction.mdx`).

Verdict: UX_READY
