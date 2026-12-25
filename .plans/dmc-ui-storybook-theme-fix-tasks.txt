# Пошаговое задание для Cursor: исправить зависание при переключении темы в Storybook (ветка `drozdv-tailwind`)

> **Репозиторий:** `ilya6300/dmc-ui`
> **Рабочая ветка:** `drozdv-tailwind` (на момент составления HEAD = `f87d77b`, коммит от 25.12.2026 08:21 МСК)
> **Цель:** убрать бесконечный цикл рендера React, из-за которого вкладка Storybook зависает при переключении темы на страницах Docs и в стори `ThemeSelect / Controlled`.
> **Способ (решение Сергея):** `ThemeProvider` переводится на React Context. В `<html>` и в `themeStore` пишет только корневой `ThemeProvider`.

---

## 0. ЖЁСТКИЕ ПРАВИЛА (НАРУШАТЬ ЗАПРЕЩЕНО)

1. **Ветка.** Работать ТОЛЬКО в ветке `drozdv-tailwind`. Перед началом выполни `git branch --show-current`. Вывод должен быть `drozdv-tailwind`. Если вывод другой (в том числе `HEAD`, то есть detached HEAD) — ОСТАНОВИСЬ и сообщи пользователю. Не выполняй `git checkout` / `git switch`.
2. **Никаких коммитов.** Запрещены `git commit`, `git push`, `git merge`, `git rebase`, `git tag`, `git reset --hard`, `git checkout -- <файл>`, `git restore`, `git stash`. Изменения остаются в рабочей копии без коммита.
3. **Строго по одному шагу.**
   - Выполни ровно ОДИН шаг.
   - Выполни ВСЕ команды и проверки из блока «Проверка» этого шага.
   - Выведи пользователю список созданных и изменённых файлов и фактический вывод проверок.
   - Напиши **СТОП** и жди явного подтверждения пользователя перед следующим шагом.
4. **Не менять публичный API.** Сигнатуры `ThemeProviderProps` (`children`, `theme`, `onThemeChange`, `defaultTheme`), `ThemeContextValue` (`theme`, `setTheme`, `colors`), `ThemeSelectProps` и список экспортов `src/index.ts` / `src/shared/ui/theme-context/index.ts` остаются как есть. `ThemeContext` наружу НЕ экспортировать.
5. **Не менять чужую логику.** Не трогать компоненты (`Button`, `Modal`, `SideDrawer`, `DataTable`, `Icon` и т. д.), `FeedbackHost`, `feedbackStore`, стили, токены, `vite.dmc-tokens-plugin.ts`. Менять только файлы, прямо названные в шаге.
6. **Не удалять** `data-dmc-theme` на `.dmc-ui-root` и на дровере. Класс темы на `<html>` при размонтировании `ThemeProvider` НЕ снимать (ранее принятое решение).
7. **Не фантазировать.** Если в шаге чего-то не хватает или фактический код отличается от раздела 1 — остановись и спроси пользователя.
8. **Правила хуков React.** Хуки нельзя вызывать условно. В `useTheme` нельзя писать `if (ctx) return ctx;` до вызова `useSyncExternalStore`.

---

## 1. Справочник: текущее состояние (проверено по коду `f87d77b`)

### 1.1. Состояние рабочей копии

- `git log -1`: `f87d77b @ Перевести стили компонентов на Tailwind 4, сохранив темы и размеры.`
- В `/tmp/dmc-ui-debug` HEAD detached на `origin/drozdv-tailwind`, и изменены только собранные файлы `dist/index.cjs`, `dist/index.js` (эти изменения были до начала работы; не откатывать и не коммитить).
- Базовая линия: `npx vitest run --project unit` → `Test Files 32 passed (32)`, `Tests 173 passed (173)`. `npx tsc --noEmit` → без ошибок.
- React `18.3.1`, Storybook `10.6.1`.

### 1.2. `src/shared/context/theme.ts` (глобальный стор)

- Строки 22–28: модульные переменные `snapshot` (начальное `{ theme: "light" }`), `controller`, `cachedValue`, `listeners`, `uncontrolledDefaultApplied`, `providerCount`.
- Строки 30–35: `emit()` сбрасывает кэш и вызывает всех подписчиков.
- Строки 37–44: `setThemeInternal(next)`: вычисляет значение (поддерживает функцию), меняет `snapshot` и вызывает `emit()` только если `!controller.controlled` и тема изменилась; затем всегда вызывает `controller.onThemeChange?.(value)`.
- Строки 46–48: `stableSetTheme`.
- Строки 77–101: `syncController(options)`:
  - записывает `controller = { controlled: options.theme !== undefined, onThemeChange }`;
  - если controlled и `snapshot.theme !== options.theme` — перезаписывает `snapshot` и ставит `changed = true`;
  - если uncontrolled и `!uncontrolledDefaultApplied` — ставит `defaultTheme ?? "light"`;
  - если `changed` — вызывает `emit()`.
- Строки 102–114: `incProvider()`, `decProvider()`; когда `providerCount` становится 0, стор сбрасывается в `light` и вызывается `emit()`.
- Строки 116–120: `resetForTests()`.
- `themeStore` НЕ экспортируется из `src/index.ts`. Его используют только `theme-provider.tsx`, `use-theme.ts` и тесты.

### 1.3. `src/shared/ui/theme-context/theme-provider.tsx`

- Строка 7: `const HTML_THEME_CLASSES = ["light", "dark", "gray"] as const;`
- Строки 9–14: `ThemeProviderProps = { children?, theme?, onThemeChange?, defaultTheme? }`.
- Строки 22–26: **во время рендера** вызывается `themeStore.syncController({ theme: themeProp, defaultTheme, onThemeChange })`.
- Строка 28: `const { theme } = useTheme();` — провайдер подписан на глобальный стор.
- Строки 30–41: `useLayoutEffect` ставит на `document.documentElement` класс текущей темы и снимает два других. Очистки нет (класс остаётся после размонтирования).
- Строки 43–48: `useLayoutEffect` вызывает `incProvider()` и в очистке `decProvider()`.
- Строки 50–54: `<div className="dmc-ui-root" data-dmc-theme={theme}>{children}<FeedbackHost /></div>`. `FeedbackHost` рендерится внутри каждого `ThemeProvider`, включая вложенный.

### 1.4. `src/shared/hooks/use-theme.ts`

```ts
export function useTheme() {
  return useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );
}
```

### 1.5. Типы и снимок

- `src/shared/context/theme-types.ts`: `ThemeContextValue = { theme: ThemeName; setTheme: (next: ThemeUpdate) => void; colors: ThemeColors }`. Поля `tokens` в этом типе НЕТ.
- `src/shared/internal/theme/snapshot.ts`: `buildThemeSnapshot(storeSnapshot: { theme }, setTheme)` возвращает `{ theme, setTheme, colors: getThemeColors(theme) }`.
- `src/shared/internal/theme/theme-update.ts`: `ThemeUpdate = ThemeChoice | ((current: ThemeChoice) => ThemeChoice)`.
- `src/shared/internal/theme/themes.ts`: `ThemeChoice = ThemeName`.

### 1.6. `.storybook/preview.tsx`

- Строка 2: `import { useEffect, useState, type ReactNode } from "react";`
- Строки 28–38, `StoryThemeShell`:
  ```tsx
  function StoryThemeShell({ theme: globalTheme, children }: StoryThemeShellProps) {
    const [theme, setTheme] = useState<ThemeChoice>(globalTheme ?? "light");
    useEffect(() => {
      setTheme(globalTheme ?? "light");
    }, [globalTheme]);
    return (
      <ThemeProvider theme={theme} onThemeChange={setTheme}>
        <StoryCanvas>{children}</StoryCanvas>
      </ThemeProvider>
    );
  }
  ```
  Локальное состояние нужно, чтобы `<ThemeSelect />` внутри стори мог переключить тему через `onThemeChange={setTheme}`.
- Строки 57–63: глобальный декоратор оборачивает каждую стори в `StoryThemeShell theme={context.globals.theme}`.

### 1.7. `src/shared/ui/theme-select/theme-select.stories.tsx`

- Строка 2: `import { useState } from "react";`
- Строка 3: `import { Box, Main, ThemeProvider, ThemeSelect, type ThemeChoice } from "../../../index";` (`useTheme` тоже экспортируется из `../../../index`).
- Строки 57–77: стори `WithPreview`, имя `С Box`: `<ThemeSelect />` без пропсов внутри `Main`.
- Строки 87–97, `ControlledDemo`:
  ```tsx
  function ControlledDemo() {
    const [theme, setTheme] = useState<ThemeChoice>("light");
    return (
      <ThemeProvider theme={theme} onThemeChange={setTheme}>
        <Main style={{ padding: 24 }}>
          <ThemeSelect theme={theme} onThemeChange={setTheme} />
          <p style={{ marginTop: 12 }}>Тема: {theme}</p>
        </Main>
      </ThemeProvider>
    );
  }
  ```
  Этот `ThemeProvider` вложен в `ThemeProvider` из `StoryThemeShell`.

### 1.8. `src/shared/ui/theme-select/theme-select.tsx`

- Строка 30: `const { theme: storeTheme, setTheme } = useTheme();`
- Строка 31: `const theme = themeProp ?? storeTheme;`
- Строки 35–42: если переданы и `theme`, и `onThemeChange`, вызывается `onThemeChange(next)`, иначе `setTheme(next)`.
- Файл не менять.

### 1.9. Другие места с `ThemeSelect` и `useTheme`

- `src/shared/ui/icon/icon.stories.tsx`, строки 28–34: декоратор рендерит `<ThemeSelect />` над стори. Требование «`ThemeSelect` внутри стори переключает тему локально» относится и к нему.
- `useTheme()` вызывают: `Icon`, `SideDrawer`, `DataTable`, `ThemeSelect` и стори (`box`, `text`, `modal`, `data-table` и др.). Все они в Storybook находятся внутри `ThemeProvider` декоратора.
- `FeedbackHost` и `StaticModalHost` тему не читают.
- Порталы в `document.body`: `Modal` (`modal.tsx:588`, своего `data-dmc-theme` нет, цвет берёт от класса на `<html>`), `SideDrawer` (`side-drawer.tsx:155`, ставит `data-dmc-theme={theme}` из `useTheme()`), панель фильтра `DataTable` (`filter-panel.tsx:46`). React Context проходит через портал, поэтому `useTheme()` в портале видит ближайший `ThemeProvider`.
- CSS тем (`generateTokensCss` в `src/shared/tokens/to-css.ts`, строки 42–44): селекторы `html.light, [data-dmc-theme="light"]`, `html.dark, [data-dmc-theme="dark"]`, `html.gray, [data-dmc-theme="gray"]`. Поэтому вложенный `.dmc-ui-root` со своим `data-dmc-theme` окрашивается своей темой, даже если класс на `<html>` другой.

### 1.10. Существующие тесты темы

- `src/shared/context/__test__/theme.test.ts`: напрямую вызывает `syncController`, `incProvider`, `decProvider`, `resetForTests`. Проверяет: старт `light`; uncontrolled `setTheme("dark")` меняет стор; controlled `setTheme("dark")` вызывает `onThemeChange` и стор остаётся `light`.
- `src/shared/hooks/__test__/use-theme.test.tsx`:
  - «defaults to light without provider»: `useTheme()` без провайдера даёт `light`, `colors.background === "#ffffff"`;
  - «controlled provider calls onThemeChange»: `setTheme("dark")` вызывает `onThemeChange("dark")`, `themeStore.getSnapshot().theme === "light"`;
  - «sets data-dmc-theme from the store»: `defaultTheme="dark"` → у `.dmc-ui-root` `data-dmc-theme="dark"`, у `<html>` класс `dark`; после `unmount` класс `dark` на `<html>` остаётся.
- `src/shared/ui/theme-select/theme-select.test.tsx`:
  - «updates store theme when provider is uncontrolled»: выбор `gray` → `theme === "gray"` и `themeStore.getSnapshot().theme === "gray"`;
  - «calls onThemeChange when the select is controlled»: `themeStore.getSnapshot().theme === "light"`.
- Отдельного файла `theme-provider.test.tsx` в репозитории НЕТ.

### 1.11. Причина зависания (проверено воспроизведением)

1. На странице Docs Storybook каждое превью стори рендерится в свой DOM-элемент, а `@storybook/react-dom-shim` (`react-18.js`, `getReactRoot`) создаёт отдельный `ReactDOM.createRoot` на каждый элемент. Значит, на одной странице Docs в одном документе `iframe.html` одновременно смонтировано несколько `StoryThemeShell`, и у каждого свой `ThemeProvider`. Эти провайдеры — соседи, а не вложенные друг в друга.
2. При смене темы в тулбаре `StoryThemeShell` получает новый `globalTheme`, но его локальный `theme` обновляется только в `useEffect`, то есть после рендера. Первый рендер после переключения идёт со старой локальной темой.
3. Каждый `ThemeProvider` во время рендера вызывает `themeStore.syncController(...)`. Controlled-провайдер записывает в стор свой проп `theme`, а при отличии вызывает `emit()`.
4. Все `ThemeProvider` подписаны на стор через `useTheme()`. Поэтому: провайдер A записывает `dark` → `emit()` → провайдер B перерендеривается, но его проп ещё старый `light` → B записывает `light` → `emit()` → A снова записывает `dark` → и так бесконечно. Вкладка зависает. В dev-консоли: `Cannot update a component (ThemeProvider) while rendering a different component (ThemeProvider)`; в production-сборке — React error #185 «Maximum update depth exceeded».
5. В `ThemeSelect / Controlled` то же самое, но между внешним провайдером `StoryThemeShell` и вложенным провайдером `ControlledDemo`, у которого своё состояние `useState("light")`.
6. Ошибка есть и на старой ветке `drozd` (`0be0c4f`), переход на Tailwind её не создавал.

---

## 2. Подтверждённые решения Сергея

1. **Архитектура.** Перевести `ThemeProvider` на React Context. В `<html>` (класс `light` / `dark` / `gray`) и в `themeStore` пишет только корневой `ThemeProvider`. Вложенный `ThemeProvider` туда не пишет.
2. **Стори `ThemeSelect / Controlled`.** Вложенный `ThemeProvider` внутри `ControlledDemo` оставить. Работает последнее переключение: и тулбар Storybook, и внутренний `<ThemeSelect />` работают без зависания. Выбор во внутреннем селекте меняет тему вложенного демо; переключение тулбара приводит вложенное демо к новой внешней теме.
3. **`ThemeSelect` внутри стори (например, `ThemeSelect / С Box`).** Выбор темы в `<ThemeSelect />` внутри стори продолжает локально переключать тему, управление из тулбара сохраняется.

Следствия, которые нужно явно учесть (вытекают из решения 1, отдельно не обсуждались; если пользователь с ними не согласен — остановиться):

- Вложенный `ThemeProvider` красит своё поддерево через собственный `data-dmc-theme` на своём `.dmc-ui-root`. Класс на `<html>` остаётся темой корневого провайдера.
- `Modal` рендерится порталом в `document.body` без своего `data-dmc-theme`, поэтому его цвет определяется классом на `<html>`, то есть темой корневого провайдера.

---

## Шаг 0. Проверка исходного состояния

1. Выполни:
   ```bash
   git branch --show-current
   git log -1 --oneline
   git status --short
   npx vitest run --project unit
   npx tsc --noEmit
   ```
2. Ожидается: ветка `drozdv-tailwind`, HEAD `f87d77b`, 173 unit-теста проходят, `tsc` без ошибок.
3. Если ветка другая, HEAD другой или тесты падают — ОСТАНОВИСЬ и сообщи пользователю. Ничего не исправляй сам.
4. Запиши, какие файлы уже изменены до начала работы (например, `dist/*`). Их не откатывать.

**СТОП.** Жди подтверждения.

---

## Шаг 1. React Context для темы

Файл: `src/shared/hooks/use-theme.ts`.

1. Замени содержимое файла на:
   ```ts
   import { createContext, useContext, useSyncExternalStore } from "react";
   import { themeStore } from "../context/theme";
   import type { ThemeContextValue } from "../context/theme-types";

   /** Контекст темы. null означает: компонент находится вне любого ThemeProvider. */
   export const ThemeContext = createContext<ThemeContextValue | null>(null);

   /** Подписка-заглушка: используется, когда значение берётся из React Context. */
   const noopSubscribe = () => () => {};

   export function useTheme(): ThemeContextValue {
     const ctx = useContext(ThemeContext);
     // Хук вызывается всегда (правила хуков). Вне ThemeProvider подписываемся на themeStore,
     // внутри ThemeProvider подписка на themeStore не нужна.
     const storeValue = useSyncExternalStore(
       ctx === null ? themeStore.subscribe : noopSubscribe,
       themeStore.getSnapshot,
       themeStore.getServerSnapshot,
     );
     return ctx ?? storeValue;
   }
   ```
2. `src/shared/context/theme.ts` в этом шаге НЕ менять. `syncController`, `incProvider`, `decProvider`, `resetForTests` остаются, потому что их используют существующие тесты и (после шага 2) корневой `ThemeProvider`.
3. `ThemeContext` не добавлять в экспорты `src/shared/ui/theme-context/index.ts` и `src/index.ts`.

**Проверка:**
```bash
npx tsc --noEmit
npx vitest run --project unit
```
- `tsc` без ошибок.
- Все 173 теста проходят. На этом шаге `ThemeProvider` ещё не даёт контекст, поэтому `useContext(ThemeContext)` возвращает `null`, и `useTheme()` работает через `themeStore`, как раньше.

**СТОП.** Жди подтверждения.

---

## Шаг 2. `ThemeProvider` на React Context

Файл: `src/shared/ui/theme-context/theme-provider.tsx`.

1. Полностью замени содержимое файла на:
   ```tsx
   import {
     useCallback,
     useContext,
     useLayoutEffect,
     useMemo,
     useRef,
     useState,
     type ReactNode,
   } from "react";
   import { themeStore } from "../../context/theme";
   import { FeedbackHost } from "../../feedback/feedback-host";
   import { ThemeContext } from "../../hooks/use-theme";
   import { buildThemeSnapshot } from "../../internal/theme/snapshot";
   import type { ThemeChoice } from "../../internal/theme/themes";
   import type { ThemeUpdate } from "../../internal/theme/theme-update";

   const HTML_THEME_CLASSES = ["light", "dark", "gray"] as const;

   export type ThemeProviderProps = {
     children?: ReactNode;
     theme?: ThemeChoice;
     onThemeChange?: (theme: ThemeChoice) => void;
     defaultTheme?: ThemeChoice;
   };

   export function ThemeProvider({
     children,
     theme: themeProp,
     onThemeChange,
     defaultTheme = "light",
   }: ThemeProviderProps) {
     // Корневой = нет ThemeProvider выше по React-дереву.
     // На странице Docs Storybook каждое превью — отдельный React root,
     // поэтому ThemeProvider каждого превью корневой.
     const parentContext = useContext(ThemeContext);
     const isRoot = parentContext === null;

     const isControlled = themeProp !== undefined;
     const [uncontrolledTheme, setUncontrolledTheme] = useState<ThemeChoice>(defaultTheme);
     const theme: ThemeChoice = isControlled ? themeProp : uncontrolledTheme;

     const themeRef = useRef(theme);
     themeRef.current = theme;
     const isControlledRef = useRef(isControlled);
     isControlledRef.current = isControlled;
     const onThemeChangeRef = useRef(onThemeChange);
     onThemeChangeRef.current = onThemeChange;

     const setTheme = useCallback((next: ThemeUpdate) => {
       const value = typeof next === "function" ? next(themeRef.current) : next;
       if (!isControlledRef.current) {
         themeRef.current = value;
         setUncontrolledTheme(value);
       }
       onThemeChangeRef.current?.(value);
     }, []);

     const value = useMemo(
       () => buildThemeSnapshot({ theme }, setTheme),
       [theme, setTheme],
     );

     // Класс темы на <html> ставит только корневой провайдер.
     // При размонтировании класс НЕ снимается.
     useLayoutEffect(() => {
       if (!isRoot || typeof document === "undefined") {
         return;
       }
       const { classList } = document.documentElement;
       for (const name of HTML_THEME_CLASSES) {
         if (name !== theme) {
           classList.remove(name);
         }
       }
       classList.add(theme);
     }, [isRoot, theme]);

     // Зеркало в themeStore — только из корневого провайдера и только в эффекте,
     // никогда во время рендера. Передаём текущую тему, чтобы стор совпадал с ней.
     // onThemeChange = setTheme этого провайдера: если setTheme вызовут через themeStore
     // (useTheme() вне ThemeProvider), изменение дойдёт до корневого провайдера.
     useLayoutEffect(() => {
       if (!isRoot) {
         return;
       }
       themeStore.syncController({
         theme,
         onThemeChange: setTheme,
       });
     }, [isRoot, theme, setTheme]);

     // Счётчик провайдеров в сторе ведёт только корневой провайдер.
     useLayoutEffect(() => {
       if (!isRoot) {
         return;
       }
       themeStore.incProvider();
       return () => {
         themeStore.decProvider();
       };
     }, [isRoot]);

     return (
       <ThemeContext.Provider value={value}>
         <div className="dmc-ui-root" data-dmc-theme={theme}>
           {children}
           <FeedbackHost />
         </div>
       </ThemeContext.Provider>
     );
   }
   ```
2. Обязательные свойства этого кода (проверь глазами):
   - Во время рендера нет ни одного вызова `themeStore.*`.
   - `ThemeProvider` больше не вызывает `useTheme()` и не подписан на `themeStore`. Поэтому изменение `themeStore` не вызывает повторный рендер `ThemeProvider`, и цикл между соседними корневыми провайдерами на странице Docs невозможен.
   - Вложенный провайдер (`isRoot === false`) не трогает `<html>`, `themeStore`, `incProvider` / `decProvider`.
   - Controlled-режим: `themeProp !== undefined`. `setTheme` в controlled-режиме не меняет внутреннее состояние, а только вызывает `onThemeChange`. Так же вёл себя старый стор.
   - Uncontrolled-режим: `setTheme` меняет внутреннее состояние и вызывает `onThemeChange`, если он передан.
   - `setTheme` стабилен (`useCallback` с пустым списком зависимостей), актуальные значения берутся из ref.
   - `<div className="dmc-ui-root" data-dmc-theme={theme}>` и `<FeedbackHost />` внутри него остаются у каждого `ThemeProvider`, включая вложенный.
3. Другие файлы в этом шаге не менять.

**Проверка:**
```bash
npx tsc --noEmit
npx vitest run --project unit
rg -n "syncController" src/shared/ui/theme-context/theme-provider.tsx
```
- `tsc` без ошибок.
- Все 173 существующих теста проходят без правок тестов. Если какой-то тест падает — НЕ меняй тест и НЕ меняй код наугад: остановись и покажи пользователю вывод.
- `syncController` встречается только внутри `useLayoutEffect`.

**СТОП.** Жди подтверждения.

---

## Шаг 3. Storybook: `StoryThemeShell` и `ThemeSelect / Controlled`

### 3.1. `.storybook/preview.tsx`

1. В строке 2 убери `useEffect`: `import { useState, type ReactNode } from "react";`
2. Замени функцию `StoryThemeShell` на:
   ```tsx
   function StoryThemeShell({ theme: globalTheme, children }: StoryThemeShellProps) {
     const nextGlobalTheme = globalTheme ?? "light";
     const [theme, setTheme] = useState<ThemeChoice>(nextGlobalTheme);
     const [prevGlobalTheme, setPrevGlobalTheme] = useState<ThemeChoice>(nextGlobalTheme);

     // Синхронизация во время рендера (без запаздывания useEffect):
     // при смене темы в тулбаре локальная тема сразу становится темой тулбара.
     if (nextGlobalTheme !== prevGlobalTheme) {
       setPrevGlobalTheme(nextGlobalTheme);
       setTheme(nextGlobalTheme);
     }

     return (
       <ThemeProvider theme={theme} onThemeChange={setTheme}>
         <StoryCanvas>{children}</StoryCanvas>
       </ThemeProvider>
     );
   }
   ```
3. Почему это сохраняет решение 3: `<ThemeSelect />` внутри стори вызывает `setTheme` своего `ThemeProvider`, тот вызывает `onThemeChange={setTheme}` оболочки, и локальная тема меняется. `nextGlobalTheme` при этом не меняется, поэтому условие `if` ложно и локальный выбор не затирается. При следующем переключении тулбара `nextGlobalTheme` меняется, и локальная тема становится темой тулбара.
4. `StoryCanvas`, `globalTypes`, `decorators`, `parameters` не менять.

### 3.2. `src/shared/ui/theme-select/theme-select.stories.tsx`

1. Строка 3: добавь `useTheme` в импорт:
   ```tsx
   import { Box, Main, ThemeProvider, ThemeSelect, useTheme, type ThemeChoice } from "../../../index";
   ```
2. Замени функцию `ControlledDemo` на:
   ```tsx
   function ControlledDemo() {
     // Тема внешнего ThemeProvider из StoryThemeShell (тулбар или ThemeSelect снаружи).
     const { theme: outerTheme } = useTheme();
     const [theme, setTheme] = useState<ThemeChoice>(outerTheme);
     const [prevOuterTheme, setPrevOuterTheme] = useState<ThemeChoice>(outerTheme);

     // Работает последнее переключение: смена внешней темы приводит
     // вложенное демо к внешней теме; выбор во внутреннем ThemeSelect
     // меняет только локальное состояние theme.
     if (outerTheme !== prevOuterTheme) {
       setPrevOuterTheme(outerTheme);
       setTheme(outerTheme);
     }

     return (
       <ThemeProvider theme={theme} onThemeChange={setTheme}>
         <Main style={{ padding: 24 }}>
           <ThemeSelect theme={theme} onThemeChange={setTheme} />
           <p style={{ marginTop: 12 }}>Тема: {theme}</p>
         </Main>
       </ThemeProvider>
     );
   }
   ```
3. Вложенный `<ThemeProvider theme={theme} onThemeChange={setTheme}>` остаётся (решение 2).
4. Почему нет цикла: внутренний `ThemeSelect` меняет только `theme`; `outerTheme` от этого не меняется, потому что вложенный провайдер не пишет ни во внешний контекст, ни в `themeStore`. Смена `outerTheme` один раз переписывает `theme`, после чего `prevOuterTheme === outerTheme`.
5. Остальные стори и тексты документации в файле не менять.

**Проверка:**
```bash
npx tsc --noEmit
npx vitest run --project unit
rg -n "useEffect" .storybook/preview.tsx
```
- `tsc` без ошибок, все unit-тесты проходят.
- `useEffect` в `.storybook/preview.tsx` больше не встречается.

**СТОП.** Жди подтверждения.

---

## Шаг 4. Регрессионные unit-тесты

Существующие тесты из раздела 1.10 не менять. Создай новый файл `src/shared/ui/theme-context/theme-provider.test.tsx` (имя по образцу соседних `*.test.tsx`; `vitest.config.ts` включает `src/**/*.test.{ts,tsx}`).

Тесты должны проверять:

1. **Несколько соседних корневых `ThemeProvider` (модель страницы Docs).**
   - Создай два отдельных контейнера и два отдельных `createRoot` (как Storybook создаёт отдельный React root на каждое превью).
   - Отрендери в каждом `<ThemeProvider theme={...} onThemeChange={...}> с <Probe>`, который читает `useTheme().theme`.
   - Подпишись на `console.error` через `vi.spyOn(console, "error")`.
   - В одном `act` перерендери оба корня с новой темой (`dark`), затем с `gray`, затем с `light`.
   - Проверь: оба `Probe` показывают новую тему; у обоих `.dmc-ui-root` нужный `data-dmc-theme`; у `document.documentElement` есть класс новой темы и нет двух других; `console.error` не вызывался с текстом, содержащим `Cannot update a component` или `Maximum update depth`.
   - Дополнительно перерендери два корня с РАЗНЫМИ темами (первый `dark`, второй `light`) и проверь, что каждый `Probe` показывает свою тему. Это доказывает, что соседние провайдеры не перезаписывают друг друга.
2. **Вложенный `ThemeProvider` изолирован.**
   - `<ThemeProvider defaultTheme="light"><OuterProbe /><ThemeProvider theme="dark" onThemeChange={...}><InnerProbe /></ThemeProvider></ThemeProvider>`.
   - Проверь: `OuterProbe` = `light`, `InnerProbe` = `dark`; внешний `.dmc-ui-root` имеет `data-dmc-theme="light"`, вложенный — `data-dmc-theme="dark"`; у `document.documentElement` класс `light` и нет `dark`.
   - Вызови `setTheme("gray")` вложенного провайдера через `InnerProbe`. Проверь: вызван `onThemeChange("gray")` вложенного; `OuterProbe` остался `light`; класс на `<html>` остался `light`.
3. **Uncontrolled-провайдер и `themeStore`.**
   - `<ThemeProvider><ThemeSelect /></ThemeProvider>` или прямой вызов `setTheme` через `Probe`: после `setTheme("gray")` `Probe` показывает `gray`, и `themeStore.getSnapshot().theme === "gray"` (зеркало обновилось).
4. **`useTheme()` вне `ThemeProvider` читает зеркало.**
   - Смонтируй `<ThemeProvider defaultTheme="dark">` и отдельно, в другом контейнере и другом `createRoot`, `Probe` без провайдера. Проверь, что внешний `Probe` показывает `dark`.
5. **`ThemeSelect` внутри оболочки Storybook (решение 3) и `ControlledDemo` (решение 2).**
   - Файл `.storybook/preview.tsx` экспортирует `preview` по умолчанию, `StoryThemeShell` не экспортируется. Поэтому повтори в тесте оболочку той же логикой, что в шаге 3.1 (controlled `ThemeProvider theme={theme} onThemeChange={setTheme}` с синхронизацией при смене пропа во время рендера), и передавай ей проп `globalTheme`.
   - Внутри оболочки отрендери `<ThemeSelect />` без пропсов и `Probe`. Выбери в селекте `gray`: `Probe` = `gray`. Затем смени `globalTheme` на `dark`: `Probe` = `dark`. Затем снова выбери в селекте `light`: `Probe` = `light`.
   - Для решения 2 повтори в тесте `ControlledDemo` той же логикой, что в шаге 3.2, внутри такой же оболочки. Смени `globalTheme` на `dark`: текст `Тема: dark`, вложенный `.dmc-ui-root` имеет `data-dmc-theme="dark"`. Выбери во внутреннем селекте `gray`: `Тема: gray`, вложенный `data-dmc-theme="gray"`. Снова смени `globalTheme` на `light`: `Тема: light`. `console.error` без предупреждений о цикле.
   - Смену значения `select` делай как в `theme-select.test.tsx`: `select.value = value; select.dispatchEvent(new Event("change", { bubbles: true }))` внутри `act`.
6. В `beforeEach` вызывай `themeStore.resetForTests()`, в `afterEach` снимай классы `light`, `dark`, `gray` с `document.documentElement` и размонтируй все созданные корни. Образец — `src/shared/hooks/__test__/use-theme.test.tsx`.

Если повторить логику оболочки или `ControlledDemo` в тесте нельзя без изменения экспортов — остановись и спроси пользователя, не добавляй экспорты сам.

**Проверка:**
```bash
npx tsc --noEmit
npx vitest run --project unit
```
- `tsc` без ошибок.
- Все старые 173 теста и все новые тесты проходят. Выведи итоговое число тестов.

**СТОП.** Жди подтверждения.

---

## Шаг 5. Итоговая проверка в Storybook и сборка

1. Выполни:
   ```bash
   npm run typecheck
   npm run test
   npm run build
   npm run build-storybook
   ```
   Все команды должны завершиться без ошибок.
2. Запусти `npm run storybook` и проверь в браузере (если браузера нет — сообщи пользователю, что ручная проверка не выполнена, и не отмечай её как пройденную):
   1. Страница Docs `Button` (`?path=/docs/design-system-button--docs`): переключи тулбар Light → Dark → Gray → Light. Страница не зависает, все превью остаются на месте и меняют тему, в консоли нет `Cannot update a component` и `Maximum update depth exceeded`.
   2. То же на страницах Docs `Box`, `Input`, `Modal`, `Select`, `ThemeSelect`.
   3. `ThemeSelect / Controlled` в обычном режиме (`?path=/story/design-system-themeselect--controlled`):
      - тулбар → Dark: текст `Тема: dark`, демо тёмное;
      - внутренний селект → Gray: текст `Тема: gray`, демо серое;
      - тулбар → Light: текст `Тема: light`, демо светлое;
      - зависаний и предупреждений нет.
   4. `ThemeSelect / С Box`: внутренний селект переключает тему локально; затем тулбар переключает тему, и стори следует за тулбаром.
   5. `Icon`: `<ThemeSelect />` в декораторе переключает тему локально, тулбар тоже работает.
   6. `Modal`, `SideDrawer`, панель фильтра `DataTable`: при переключении тулбара окрашены текущей темой.
   7. Обычная одиночная стори `Button / Default` переключается как раньше.
3. Выполни `git status --short` и `git diff --stat`. Выведи список изменённых файлов. Ожидаются только:
   - `src/shared/hooks/use-theme.ts`
   - `src/shared/ui/theme-context/theme-provider.tsx`
   - `.storybook/preview.tsx`
   - `src/shared/ui/theme-select/theme-select.stories.tsx`
   - новый `src/shared/ui/theme-context/theme-provider.test.tsx`
   - файлы `dist/*`, если сборка их изменила.
   Если изменены другие файлы — сообщи пользователю.
4. **Коммит НЕ создавать.**

**СТОП.** Работа закончена. Выведи пользователю итог: что изменено, результаты команд, результаты ручной проверки.
