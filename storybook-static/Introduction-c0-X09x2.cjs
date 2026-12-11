"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),c=require("./blocks-CUM4_JGH.cjs");function d(n){const s={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",...c.useMDXComponents(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(c.Meta,{title:"Design System/Введение"}),`
`,e.jsx(s.h1,{id:"дизайн-система-dmc",children:"Дизайн-система DMC"}),`
`,e.jsxs(s.p,{children:["Библиотека ",e.jsx(s.code,{children:"@dmc/ui"}),". В entry приложения один раз подключите стили, затем импортируйте компоненты."]}),`
`,e.jsx(s.h2,{id:"быстрый-старт",children:"Быстрый старт"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`npm install github:ilya6300/dmc-ui
`})}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-jsx",children:`import "@dmc/ui/styles.css";
import { Main, Box, ThemeProvider, ThemeSelect } from "@dmc/ui";

export function Page() {
  return (
    <ThemeProvider>
      <Main style={{ minHeight: "100vh", padding: 24 }}>
        <ThemeSelect />
        <Box title="Раздел">…</Box>
      </Main>
    </ThemeProvider>
  );
}
`})}),`
`,e.jsx(s.h2,{id:"тема",children:"Тема"}),`
`,e.jsxs(s.p,{children:["Обёрните приложение в ",e.jsx(s.code,{children:"ThemeProvider"}),". На корне: ",e.jsx(s.code,{children:"data-dmc-theme"})," (палитра из ",e.jsx(s.code,{children:"style.css"}),"). Отступы и метрики — ",e.jsx(s.strong,{children:"фиксированные"})," CSS-токены (",e.jsx(s.code,{children:"--dmc-spacing"}),", ",e.jsx(s.code,{children:"--dmc-padding"}),", …), значения меняются только через ",e.jsx(s.code,{children:"data-dmc-size"})," (не из JS). Override цветов: проп ",e.jsx(s.code,{children:"colors"}),"."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-jsx",children:`import { useTheme, themes } from "@dmc/ui";

const { theme, setTheme, colors, spacing, sizes } = useTheme();
// colors — палитра; spacing / sizes — read-only снимок из CSS
`})}),`
`,e.jsxs(s.p,{children:["Статический импорт ",e.jsx(s.code,{children:"tokens"})," — только снимок ",e.jsx(s.strong,{children:"светлой"})," палитры; для другой темы — ",e.jsx(s.code,{children:"useTheme().colors"})," или ",e.jsx(s.code,{children:"themes[theme]"}),"."]}),`
`,e.jsx(s.p,{children:"Выбор темы и кастомизация цвета:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-jsx",children:`const [theme, setTheme] = useState("light");
<ThemeProvider
  theme={theme}
  onThemeChange={setTheme}
  colors={{ primary: "#0ea5e9" }}
>
  <ThemeSelect />
</ThemeProvider>
`})}),`
`,e.jsx(s.h2,{id:"компоненты",children:"Компоненты"}),`
`,e.jsxs(s.p,{children:[`| Компонент | Назначение |
|-----------|------------|
| `,e.jsx(s.a,{href:"?path=/docs/design-system-main--docs",children:"Main"}),` | Обёртка страницы |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-layout--docs",children:"Layout"}),` | Колонка контента с входной анимацией |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-alert--docs",children:"Alert"}),` | Блок уведомления (title, текст, семантический цвет) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-notification--docs",children:"Notification"})," | Компонент ",e.jsx(s.code,{children:"Notification"})," + imperative ",e.jsx(s.code,{children:"notification.*"}),` (toast) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-message--docs",children:"Message"})," | Компонент ",e.jsx(s.code,{children:"Message"})," + imperative ",e.jsx(s.code,{children:"message.*"})," / ",e.jsx(s.code,{children:"useMessage()"}),` |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-box--docs",children:"Box"}),` | Карточка контента |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-container--docs",children:"Container"}),` | Flex-группировка (колонка / строка) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-button--docs",children:"Button"}),` | Кнопка |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-toggle--docs",children:"Toggle"}),` | Переключатель |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-theme-select--docs",children:"ThemeSelect"}),` | Выбор системной, светлой, тёмной и серой темы |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-icon--docs",children:"Icon"}),` | Иконка (img или SVG-компонент, light/dark) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-side-drawer--docs",children:"SideDrawer"}),` | Боковая панель |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-input--docs",children:"Input"}),` | Поле ввода (text / number / key) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-markuptable--docs",children:"MarkupTable"}),` | Семантическая разметка таблицы (без данных) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-spinner--docs",children:"Spinner"}),` | Индикатор загрузки (несколько вариантов) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-progress--docs",children:"Progress"}),` | Прогресс bar / circle |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-text--docs",children:"Text"}),` | Типографика (subt, title, p, li, span) |
| `,e.jsx(s.a,{href:"?path=/docs/design-system-radio-btn--docs",children:"RadioBtn"})," | Группа chip-кнопок (выбор варианта) |"]}),`
`,e.jsxs(s.p,{children:["Палитры: ",e.jsx(s.code,{children:"themes"}),", ",e.jsx(s.code,{children:"getThemeColors"}),"; legacy-снимок: ",e.jsx(s.code,{children:"tokens"})," (только light)."]})]})}function i(n={}){const{wrapper:s}={...c.useMDXComponents(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(d,{...n})}):d(n)}exports.default=i;
