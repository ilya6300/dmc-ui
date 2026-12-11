import { jsx as n, jsxs as d, Fragment as r } from "react/jsx-runtime";
import { u as i, a as t } from "./blocks-DSmH7E49.js";
function c(s) {
  const e = {
    a: "a",
    code: "code",
    h1: "h1",
    h2: "h2",
    p: "p",
    pre: "pre",
    strong: "strong",
    ...i(),
    ...s.components
  };
  return d(r, {
    children: [n(t, {
      title: "Design System/Введение"
    }), `
`, n(e.h1, {
      id: "дизайн-система-dmc",
      children: "Дизайн-система DMC"
    }), `
`, d(e.p, {
      children: ["Библиотека ", n(e.code, {
        children: "@dmc/ui"
      }), ". В entry приложения один раз подключите стили, затем импортируйте компоненты."]
    }), `
`, n(e.h2, {
      id: "быстрый-старт",
      children: "Быстрый старт"
    }), `
`, n(e.pre, {
      children: n(e.code, {
        className: "language-bash",
        children: `npm install github:ilya6300/dmc-ui
`
      })
    }), `
`, n(e.pre, {
      children: n(e.code, {
        className: "language-jsx",
        children: `import "@dmc/ui/styles.css";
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
`
      })
    }), `
`, n(e.h2, {
      id: "тема",
      children: "Тема"
    }), `
`, d(e.p, {
      children: ["Обёрните приложение в ", n(e.code, {
        children: "ThemeProvider"
      }), ". На корне: ", n(e.code, {
        children: "data-dmc-theme"
      }), " (палитра из ", n(e.code, {
        children: "style.css"
      }), "). Отступы и метрики — ", n(e.strong, {
        children: "фиксированные"
      }), " CSS-токены (", n(e.code, {
        children: "--dmc-spacing"
      }), ", ", n(e.code, {
        children: "--dmc-padding"
      }), ", …), значения меняются только через ", n(e.code, {
        children: "data-dmc-size"
      }), " (не из JS). Override цветов: проп ", n(e.code, {
        children: "colors"
      }), "."]
    }), `
`, n(e.pre, {
      children: n(e.code, {
        className: "language-jsx",
        children: `import { useTheme, themes } from "@dmc/ui";

const { theme, setTheme, colors, spacing, sizes } = useTheme();
// colors — палитра; spacing / sizes — read-only снимок из CSS
`
      })
    }), `
`, d(e.p, {
      children: ["Статический импорт ", n(e.code, {
        children: "tokens"
      }), " — только снимок ", n(e.strong, {
        children: "светлой"
      }), " палитры; для другой темы — ", n(e.code, {
        children: "useTheme().colors"
      }), " или ", n(e.code, {
        children: "themes[theme]"
      }), "."]
    }), `
`, n(e.p, {
      children: "Выбор темы и кастомизация цвета:"
    }), `
`, n(e.pre, {
      children: n(e.code, {
        className: "language-jsx",
        children: `const [theme, setTheme] = useState("light");
<ThemeProvider
  theme={theme}
  onThemeChange={setTheme}
  colors={{ primary: "#0ea5e9" }}
>
  <ThemeSelect />
</ThemeProvider>
`
      })
    }), `
`, n(e.h2, {
      id: "компоненты",
      children: "Компоненты"
    }), `
`, d(e.p, {
      children: [`| Компонент | Назначение |
|-----------|------------|
| `, n(e.a, {
        href: "?path=/docs/design-system-main--docs",
        children: "Main"
      }), ` | Обёртка страницы |
| `, n(e.a, {
        href: "?path=/docs/design-system-layout--docs",
        children: "Layout"
      }), ` | Колонка контента с входной анимацией |
| `, n(e.a, {
        href: "?path=/docs/design-system-alert--docs",
        children: "Alert"
      }), ` | Блок уведомления (title, текст, семантический цвет) |
| `, n(e.a, {
        href: "?path=/docs/design-system-notification--docs",
        children: "Notification"
      }), " | Компонент ", n(e.code, {
        children: "Notification"
      }), " + imperative ", n(e.code, {
        children: "notification.*"
      }), ` (toast) |
| `, n(e.a, {
        href: "?path=/docs/design-system-message--docs",
        children: "Message"
      }), " | Компонент ", n(e.code, {
        children: "Message"
      }), " + imperative ", n(e.code, {
        children: "message.*"
      }), " / ", n(e.code, {
        children: "useMessage()"
      }), ` |
| `, n(e.a, {
        href: "?path=/docs/design-system-box--docs",
        children: "Box"
      }), ` | Карточка контента |
| `, n(e.a, {
        href: "?path=/docs/design-system-container--docs",
        children: "Container"
      }), ` | Flex-группировка (колонка / строка) |
| `, n(e.a, {
        href: "?path=/docs/design-system-button--docs",
        children: "Button"
      }), ` | Кнопка |
| `, n(e.a, {
        href: "?path=/docs/design-system-toggle--docs",
        children: "Toggle"
      }), ` | Переключатель |
| `, n(e.a, {
        href: "?path=/docs/design-system-theme-select--docs",
        children: "ThemeSelect"
      }), ` | Выбор системной, светлой, тёмной и серой темы |
| `, n(e.a, {
        href: "?path=/docs/design-system-icon--docs",
        children: "Icon"
      }), ` | Иконка (img или SVG-компонент, light/dark) |
| `, n(e.a, {
        href: "?path=/docs/design-system-side-drawer--docs",
        children: "SideDrawer"
      }), ` | Боковая панель |
| `, n(e.a, {
        href: "?path=/docs/design-system-input--docs",
        children: "Input"
      }), ` | Поле ввода (text / number / key) |
| `, n(e.a, {
        href: "?path=/docs/design-system-markuptable--docs",
        children: "MarkupTable"
      }), ` | Семантическая разметка таблицы (без данных) |
| `, n(e.a, {
        href: "?path=/docs/design-system-spinner--docs",
        children: "Spinner"
      }), ` | Индикатор загрузки (несколько вариантов) |
| `, n(e.a, {
        href: "?path=/docs/design-system-progress--docs",
        children: "Progress"
      }), ` | Прогресс bar / circle |
| `, n(e.a, {
        href: "?path=/docs/design-system-text--docs",
        children: "Text"
      }), ` | Типографика (subt, title, p, li, span) |
| `, n(e.a, {
        href: "?path=/docs/design-system-radio-btn--docs",
        children: "RadioBtn"
      }), " | Группа chip-кнопок (выбор варианта) |"]
    }), `
`, d(e.p, {
      children: ["Палитры: ", n(e.code, {
        children: "themes"
      }), ", ", n(e.code, {
        children: "getThemeColors"
      }), "; legacy-снимок: ", n(e.code, {
        children: "tokens"
      }), " (только light)."]
    })]
  });
}
function a(s = {}) {
  const { wrapper: e } = {
    ...i(),
    ...s.components
  };
  return e ? n(e, {
    ...s,
    children: n(c, {
      ...s
    })
  }) : c(s);
}
export {
  a as default
};
