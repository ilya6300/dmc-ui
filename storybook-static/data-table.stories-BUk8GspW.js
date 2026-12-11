import { jsx as e, jsxs as o } from "react/jsx-runtime";
import { useMemo as K, useState as D } from "react";
import { R as oa, i as ra } from "./docsFragments-DB6oRpCz.js";
import { B as g } from "./button-D9ZpMEKj.js";
import { D as a, I as la } from "./data-table-DebTP7vu.js";
import { M as na } from "./main-Cv0WK8wb.js";
import { u as h } from "./iframe-BKayGo9D.js";
const s = [{
  region: "Европа",
  category: "Электроника",
  status: "active",
  name: "Телефон A",
  amount: 120
}, {
  region: "Европа",
  category: "Электроника",
  status: "draft",
  name: "Планшет X",
  amount: 210
}, {
  region: "Европа",
  category: "Одежда",
  status: "archived",
  name: "Шарф",
  amount: 12
}, {
  region: "Азия",
  category: "Электроника",
  status: "active",
  name: "Ноутбук Pro",
  amount: 890
}, {
  region: "Азия",
  category: "Мебель",
  status: "active",
  name: "Стул",
  amount: 65
}, {
  region: "Америка",
  category: "Одежда",
  status: "draft",
  name: "Футболка",
  amount: 25
}], U = [{
  department: "Разработка",
  employee: "Иванов А.",
  role: "Team Lead",
  salary: 185e3
}, {
  department: "Разработка",
  employee: "Петров Б.",
  role: "Middle",
  salary: 145e3
}, {
  department: "Маркетинг",
  employee: "Новикова Е.",
  role: "Head",
  salary: 156e3
}, {
  department: "Продажи",
  employee: "Морозов К.",
  role: "Manager",
  salary: 112e3
}], ia = [{
  warehouse: "Склад A",
  zone: "Z-1",
  product: "Ноутбук Pro",
  sku: "NB-PRO",
  qty: 12,
  items: [{
    product: "RAM 16GB",
    sku: "RAM-16",
    qty: 12
  }, {
    product: "SSD 512GB",
    sku: "SSD-512",
    qty: 12
  }]
}, {
  warehouse: "Склад A",
  zone: "Z-2",
  product: "Клавиатура",
  sku: "KB-01",
  qty: 24,
  items: []
}, {
  warehouse: "Склад B",
  zone: "Z-1",
  product: "Стул офисный",
  sku: "CHR-01",
  qty: 15,
  items: [{
    product: "Подлокотники",
    sku: "ARM-01",
    qty: 15
  }]
}], c = [{
  id: 1,
  name: "Анна К.",
  role: "Менеджер"
}, {
  id: 2,
  name: "Борис Л.",
  role: "Разработчик"
}, {
  id: 3,
  name: "Вера М.",
  role: "Аналитик"
}], ua = [{
  name: "Болт M8",
  qty: 120
}, {
  name: "Гайка M8",
  qty: 340
}, {
  name: "Шайба 8",
  qty: 500
}], p = [{
  position: 6,
  mass: 12.011,
  symbol: "C",
  name: "Carbon",
  group: [{
    position: 8,
    mass: 15.999,
    symbol: "O",
    name: "Oxygen"
  }, {
    position: 7,
    mass: 14.007,
    symbol: "N",
    name: "Nitrogen"
  }]
}, {
  position: 7,
  mass: 14.007,
  symbol: "N",
  name: "Nitrogen",
  group: [{
    position: 6,
    mass: 12.011,
    symbol: "C",
    name: "Carbon"
  }]
}, {
  position: 39,
  mass: 88.906,
  symbol: "Y",
  name: "Yttrium"
}];
function d({
  title: t,
  description: u,
  children: r
}) {
  const {
    colors: l
  } = h();
  return /* @__PURE__ */ o("section", {
    style: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: 12
    },
    children: [/* @__PURE__ */ o("div", {
      children: [/* @__PURE__ */ e("h3", {
        style: {
          margin: 0,
          color: l.textPrimary
        },
        children: t
      }), u ? /* @__PURE__ */ e("p", {
        style: {
          margin: "4px 0 0",
          color: l.textSecondary
        },
        children: u
      }) : null]
    }), r]
  });
}
function L({
  children: t
}) {
  return /* @__PURE__ */ e("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 32,
      width: "100%"
    },
    children: t
  });
}
function da({
  status: t
}) {
  const {
    colors: u
  } = h(), r = t === "active" ? u.success : t === "draft" ? u.warning : u.textMuted;
  return /* @__PURE__ */ e("span", {
    style: {
      color: r
    },
    children: t
  });
}
function ta(t, u, r, l, i) {
  const m = u.field ?? "";
  return /* @__PURE__ */ e("div", {
    onKeyDown: (n) => {
      n.key === "Enter" && l();
    },
    children: /* @__PURE__ */ e(la, {
      "aria-label": String(u.header ?? m),
      type: i ? "number" : "text",
      defaultValue: String(t[m] ?? ""),
      onChange: (n) => r(i ? Number(n.target.value) : n.target.value)
    })
  });
}
function C(t, u, r, l) {
  return ta(t, u, r, l, u.field === "position" || u.field === "mass");
}
function I(t, u, r, l) {
  return ta(t, u, r, l, u.field === "qty");
}
function sa({
  node: t,
  actions: u,
  beginEdit: r,
  editingRow: l,
  saveEdit: i
}) {
  const {
    colors: m
  } = h();
  return /* @__PURE__ */ o("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8
    },
    children: [/* @__PURE__ */ o("span", {
      style: {
        color: m.textSecondary
      },
      children: ["#", t.data.id]
    }), u.map((n) => l && n.edit ? /* @__PURE__ */ e(g, {
      type: "button",
      variant: "text",
      onClick: (b) => {
        b.stopPropagation(), i == null || i();
      },
      children: "Сохранить"
    }, "save") : /* @__PURE__ */ e(g, {
      type: "button",
      variant: "text",
      onClick: (b) => {
        var j;
        if (b.stopPropagation(), n.edit) {
          r == null || r(t);
          return;
        }
        (j = n.onClick) == null || j.call(n, t.data, t);
      },
      children: n.label
    }, n.id)), l && !u.some((n) => n.edit) ? /* @__PURE__ */ e(g, {
      type: "button",
      variant: "text",
      onClick: (n) => {
        n.stopPropagation(), i == null || i();
      },
      children: "Сохранить"
    }) : null]
  });
}
function W(t, u, r) {
  return /* @__PURE__ */ e("input", {
    "aria-label": `edit-${u.field}`,
    value: String(t[u.field] ?? ""),
    onChange: (l) => r(l.target.value)
  });
}
function N() {
  const [t, u] = D(c), r = K(() => [{
    id: "edit",
    label: "Изменить",
    edit: !0
  }, {
    id: "delete",
    label: "Удалить",
    onClick: (l, i) => {
      u((m) => m.filter((n, b) => b !== Number(i.index)));
    }
  }], []);
  return {
    rows: t,
    rowActions: r
  };
}
const Fa = {
  title: "Design System/DataTable",
  component: a,
  tags: ["autodocs"],
  decorators: [(t) => /* @__PURE__ */ e(na, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ e(t, {})
  })],
  argTypes: {
    data: {
      description: "Строки или функция загрузки страницы.",
      control: !1
    },
    children: {
      description: "Колонки DataTable.Column.",
      control: !1
    },
    noDataText: {
      description: "Текст пустого состояния."
    },
    loading: {
      description: "Показать строку загрузки."
    },
    error: {
      description: "Сообщение об ошибке вместо строк.",
      control: !1
    },
    limit: {
      description: "Начальный размер страницы."
    },
    limits: {
      description: "Варианты размера страницы."
    },
    page: {
      description: "Номер страницы с 1."
    },
    storage: {
      description: "Ключ localStorage. Состояния колонок, фильтров, сортировки, ширин и выбора пишутся с префиксом ключа."
    },
    breakpoint: {
      description: "Порог карточек: xs, s, m, l, xl или CSS-длина. Ниже порога таблица становится карточками."
    },
    selectable: {
      description: "Колонка выбора: start или end.",
      options: ["start", "end"],
      control: "radio"
    },
    groupKeys: {
      description: "Ключи группировки строк. Если не задан, берутся колонки с grouped."
    },
    groupLayout: {
      description: "Legacy-раскладка. Канон: только grouped — та же таблица; group — вложенная таблица; group+grouped — группировка + вложенная таблица."
    },
    groupAt: {
      description: "Кнопка раскрытия группы в ячейке колонки уровня: start или end.",
      options: ["start", "end"],
      control: "radio"
    },
    editMode: {
      description: "Редактирование ячейки или строки; вход по двойному клику.",
      options: ["cell", "row"],
      control: "radio"
    },
    multiSort: {
      description: "Клик по заголовкам добавляет поле в цепочку сортировки (без Shift)."
    },
    onRow: {
      description: "События строки: onClick, onDoubleClick, onMouseEnter, onMouseLeave, onContextMenu.",
      control: !1
    },
    rowActions: {
      description: "Действия строки (редактирование, удаление и т.п.).",
      control: !1
    },
    rowActionsPanel: {
      description: "Свой блок вместо кнопок действий.",
      control: !1
    },
    rowActionsOnHover: {
      description: "Панель при наведении, если нет колонки actions. По умолчанию true при rowActions без actions-колонки."
    },
    rowActionsAt: {
      description: "Сторона hover-слота или выравнивания actions-колонки (fallback для actionsAt).",
      options: ["start", "end"],
      control: "radio"
    },
    withExcelExport: {
      description: "Кнопка скачивания CSV."
    },
    markup: {
      control: !1,
      description: "Оформление MarkupTable: size, striped, hover, dense, borders, rowBorder, colBorder, border, showTitle, layout, stickyHeader."
    }
  },
  parameters: {
    docs: {
      description: {
        component: `
Таблица данных: колонки через \`DataTable.Column\`, сортировка, фильтр, страницы, выбор строк, группы заголовков, группировка строк, действия строки и карточки по \`breakpoint\`.

**group / grouped:** только \`grouped\` — та же таблица, смещение в колонке уровня; только \`group\` — вложенная таблица из \`field\` с колонками родителя; \`group\`+\`grouped\` — группировка + вложенная таблица.

${oa}

${ra("DataTable", "Main")}

**Состав:** \`data\` обязателен. Опционально \`storage\`, \`breakpoint\`, \`layout\`, \`onRow\`, \`groupKeys\`, \`groupAt\`, \`editMode\`, \`multiSort\`, \`rowActions\`, \`rowActionsPanel\`, \`selectable\`, \`withExcelExport\`, \`markup\`.

При \`multiSort\` каждый клик по sortable-заголовку добавляет поле в цепочку (⇅ → ▲ → ▼ → снять). Редактирование — двойной клик по ячейке (\`editMode="cell"\`) или по строке (\`editMode="row"\`). \`onRow\` вешается на строки таблицы и карточки; тот же объект передаётся в \`layout({ nodes, columns, onRow })\`.

Оформление таблицы — \`markup\`: размер, зебра, границы, \`dense\`, \`stickyHeader\` (свойства MarkupTable). По умолчанию зебра, hover и границы строк.

В заголовке колонки название слева; sort (⇅ / ▲ / ▼), filter, hide и drag-handle (⠿) — справа. Перетаскивание колонки только за handle.

**Действия строки:** \`rowActions\` — список кнопок. Для встроенного редактирования — \`{ edit: true }\` при \`editMode="row"\` и \`editor\` на колонках. Три режима отображения: (1) hover — без колонки \`actions\`, панель в нулевом hover-слоте при наведении; (2) колонка \`actions\` + \`rowActionsOnHover={false}\`, позиция по порядку колонок и \`actionsAt\` (или \`rowActionsAt\`); (3) \`actionsMenu\` — выпадающее меню в колонке. Слева порядок: выбор → actions/hover → данные; справа: данные → hover/actions → выбор.

\`\`\`jsx
<DataTable data={rows} limit={15} storage="orders" breakpoint="s" selectable="start">
  <DataTable.Column field="name" header="Название" sortable filterable toggleable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>
\`\`\`
        `
      }
    }
  }
}, f = {
  name: "Базовая таблица",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows.slice(0, 5)} storage="storybook.table.basic" withPagination={false}>
  <DataTable.Column field="name" header="Название" sortable resizable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ o(a, {
    data: s.slice(0, 5),
    storage: "storybook.table.basic",
    withPagination: !1,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Название",
      sortable: !0,
      resizable: !0
    }), /* @__PURE__ */ e(a.Column, {
      field: "amount",
      header: "Сумма",
      sortable: !0,
      align: "right"
    })]
  })
}, T = {
  name: "Минимальный",
  args: {
    data: [{
      name: "Альфа"
    }]
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={[{ name: "Альфа" }]}>
  <DataTable.Column field="name" header="Название" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(a, {
    data: [{
      name: "Альфа"
    }],
    children: /* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Название"
    })
  })
}, y = {
  name: "Группировка колонок",
  args: {
    data: p
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} storage="storybook.table.group-columns" limit={50}>
  <DataTable.Column field=".groupMeta" header="Group" align="center" draggable>
    <DataTable.Column group field="group" />
    <DataTable.Column draggable field="position" header="Element position" />
    <DataTable.Column draggable field="name" header="Element name" />
  </DataTable.Column>
  <DataTable.Column field=".symbolMeta" header="Symbol" align="center" draggable>
    <DataTable.Column field=".symbol1" header="Symbol 1" align="center" />
    <DataTable.Column field=".symbol2" header="Symbol 2" align="center" />
  </DataTable.Column>
  <DataTable.Column draggable field="mass" header="Atomic mass" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Группировка колонок",
    children: /* @__PURE__ */ o(a, {
      data: p,
      storage: "storybook.table.group-columns",
      limit: 50,
      children: [/* @__PURE__ */ o(a.Column, {
        field: ".groupMeta",
        header: "Group",
        align: "center",
        draggable: !0,
        children: [/* @__PURE__ */ e(a.Column, {
          group: !0,
          field: "group"
        }), /* @__PURE__ */ e(a.Column, {
          draggable: !0,
          field: "position",
          header: "Element position"
        }), /* @__PURE__ */ e(a.Column, {
          draggable: !0,
          field: "name",
          header: "Element name"
        })]
      }), /* @__PURE__ */ o(a.Column, {
        field: ".symbolMeta",
        header: "Symbol",
        align: "center",
        draggable: !0,
        children: [/* @__PURE__ */ e(a.Column, {
          field: ".symbol1",
          header: "Symbol 1",
          align: "center"
        }), /* @__PURE__ */ e(a.Column, {
          field: ".symbol2",
          header: "Symbol 2",
          align: "center"
        })]
      }), /* @__PURE__ */ e(a.Column, {
        draggable: !0,
        field: "mass",
        header: "Atomic mass"
      })]
    })
  })
}, w = {
  name: "Группа строк",
  args: {
    data: p
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} storage="storybook.table.group-rows" limit={50}>
  <DataTable.Column group field="group" />
  <DataTable.Column resizable draggable field="position" header="Element position" />
  <DataTable.Column draggable resizable field="name" header="Element name" />
  <DataTable.Column draggable resizable toggleable field="symbol" header="Symbol" />
  <DataTable.Column draggable resizable toggleable field="mass" header="Atomic mass" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Группа",
    description: "Только group: данные из ячейки field, раскрытие — вложенная таблица с колонками родителя.",
    children: /* @__PURE__ */ o(a, {
      data: p,
      storage: "storybook.table.group-rows",
      limit: 50,
      children: [/* @__PURE__ */ e(a.Column, {
        group: !0,
        field: "group"
      }), /* @__PURE__ */ e(a.Column, {
        resizable: !0,
        draggable: !0,
        field: "position",
        header: "Element position"
      }), /* @__PURE__ */ e(a.Column, {
        draggable: !0,
        resizable: !0,
        field: "name",
        header: "Element name"
      }), /* @__PURE__ */ e(a.Column, {
        draggable: !0,
        resizable: !0,
        toggleable: !0,
        field: "symbol",
        header: "Symbol"
      }), /* @__PURE__ */ e(a.Column, {
        draggable: !0,
        resizable: !0,
        toggleable: !0,
        field: "mass",
        header: "Atomic mass"
      })]
    })
  })
}, A = {
  name: "Мульти-группировка",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} storage="storybook.table.multi-group" limit={50}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="status" grouped header="Статус" />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>

<DataTable data={rows} storage="storybook.table.multi-group-end" limit={50} groupAt="end">
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="status" grouped header="Статус" />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ o(L, {
    children: [/* @__PURE__ */ e(d, {
      title: "3 уровня: region, category, status",
      description: "Только grouped: та же таблица; матрица отступов по колонкам (level1: 1 0 0…, level2: 2 1 0…).",
      children: /* @__PURE__ */ o(a, {
        data: s,
        storage: "storybook.table.multi-group",
        limit: 50,
        children: [/* @__PURE__ */ e(a.Column, {
          field: "region",
          grouped: !0,
          header: "Регион"
        }), /* @__PURE__ */ e(a.Column, {
          field: "category",
          grouped: !0,
          header: "Категория"
        }), /* @__PURE__ */ e(a.Column, {
          field: "status",
          grouped: !0,
          header: "Статус"
        }), /* @__PURE__ */ e(a.Column, {
          field: "name",
          header: "Название",
          sortable: !0
        }), /* @__PURE__ */ e(a.Column, {
          field: "amount",
          header: "Сумма",
          sortable: !0,
          align: "right"
        })]
      })
    }), /* @__PURE__ */ e(d, {
      title: '3 уровня с groupAt="end"',
      children: /* @__PURE__ */ o(a, {
        data: s,
        storage: "storybook.table.multi-group-end",
        limit: 50,
        groupAt: "end",
        children: [/* @__PURE__ */ e(a.Column, {
          field: "region",
          grouped: !0,
          header: "Регион"
        }), /* @__PURE__ */ e(a.Column, {
          field: "category",
          grouped: !0,
          header: "Категория"
        }), /* @__PURE__ */ e(a.Column, {
          field: "status",
          grouped: !0,
          header: "Статус"
        }), /* @__PURE__ */ e(a.Column, {
          field: "name",
          header: "Название",
          sortable: !0
        }), /* @__PURE__ */ e(a.Column, {
          field: "amount",
          header: "Сумма",
          sortable: !0,
          align: "right"
        })]
      })
    })]
  })
}, E = {
  name: "group + grouped",
  args: {
    data: U
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-unified" limit={50}>
  <DataTable.Column field="department" group grouped header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" sortable />
  <DataTable.Column field="role" header="Должность" />
  <DataTable.Column field="salary" header="Зарплата" sortable align="right" />
</DataTable>

<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-combined" limit={50}>
  <DataTable.Column field="items" group header="Комплектация" />
  <DataTable.Column field="warehouse" grouped header="Склад" />
  <DataTable.Column field="zone" grouped header="Зона" />
  <DataTable.Column field="product" header="Товар" sortable />
  <DataTable.Column field="sku" header="SKU" />
  <DataTable.Column field="qty" header="Кол-во" sortable align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ o(L, {
    children: [/* @__PURE__ */ e(d, {
      title: "group + grouped — одна колонка",
      description: "grouped формирует узлы; group задаёт presentation — вложенная таблица с колонками родителя.",
      children: /* @__PURE__ */ o(a, {
        data: U,
        groupAt: "start",
        storage: "storybook.table.group-grouped-unified",
        limit: 50,
        children: [/* @__PURE__ */ e(a.Column, {
          field: "department",
          group: !0,
          grouped: !0,
          header: "Отдел"
        }), /* @__PURE__ */ e(a.Column, {
          field: "employee",
          header: "Сотрудник",
          sortable: !0
        }), /* @__PURE__ */ e(a.Column, {
          field: "role",
          header: "Должность"
        }), /* @__PURE__ */ e(a.Column, {
          field: "salary",
          header: "Зарплата",
          sortable: !0,
          align: "right"
        })]
      })
    }), /* @__PURE__ */ e(d, {
      title: "group и grouped — разные колонки",
      description: "Независимо: warehouse/zone — inline grouped; items — вложенная таблица из ячейки.",
      children: /* @__PURE__ */ o(a, {
        data: ia,
        groupAt: "start",
        storage: "storybook.table.group-grouped-combined",
        limit: 50,
        children: [/* @__PURE__ */ e(a.Column, {
          field: "items",
          group: !0,
          header: "Комплектация"
        }), /* @__PURE__ */ e(a.Column, {
          field: "warehouse",
          grouped: !0,
          header: "Склад"
        }), /* @__PURE__ */ e(a.Column, {
          field: "zone",
          grouped: !0,
          header: "Зона"
        }), /* @__PURE__ */ e(a.Column, {
          field: "product",
          header: "Товар",
          sortable: !0
        }), /* @__PURE__ */ e(a.Column, {
          field: "sku",
          header: "SKU"
        }), /* @__PURE__ */ e(a.Column, {
          field: "qty",
          header: "Кол-во",
          sortable: !0,
          align: "right"
        })]
      })
    })]
  })
}, S = {
  name: "Мульти-сортировка",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} multiSort storage="storybook.table.multi-sort" limit={50}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="category" header="Категория" sortable />
  <DataTable.Column field="status" header="Статус" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Мульти-сортировка",
    description: "Клик по заголовкам по очереди добавляет поля в цепочку сортировки.",
    children: /* @__PURE__ */ o(a, {
      data: s,
      multiSort: !0,
      storage: "storybook.table.multi-sort",
      limit: 50,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "region",
        header: "Регион",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "category",
        header: "Категория",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "status",
        header: "Статус",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма",
        sortable: !0,
        align: "right"
      })]
    })
  })
};
function ma() {
  const [t, u] = D(p);
  return /* @__PURE__ */ o(a, {
    data: t,
    editMode: "row",
    breakpoint: "s",
    groupAt: "start",
    storage: "storybook.table.edit",
    onRowEditComplete: (r, l) => u((i) => i.map((m, n) => n === l ? r : m)),
    children: [/* @__PURE__ */ e(a.Column, {
      field: "group",
      group: !0,
      header: ""
    }), /* @__PURE__ */ e(a.Column, {
      resizable: !0,
      editor: C,
      sortable: !0,
      field: "position",
      header: "Element position"
    }), /* @__PURE__ */ e(a.Column, {
      resizable: !0,
      editor: C,
      sortable: !0,
      field: "name",
      header: "Element name"
    }), /* @__PURE__ */ e(a.Column, {
      resizable: !0,
      editor: C,
      field: "symbol",
      header: "Symbol"
    }), /* @__PURE__ */ e(a.Column, {
      resizable: !0,
      editor: C,
      field: "mass",
      header: "Atomic mass"
    })]
  });
}
const k = {
  name: "Редактирование строк",
  args: {
    data: p
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable
  data={rows}
  editMode="row"
  breakpoint="s"
  groupAt="start"
  storage="storybook.table.edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="group" group header="" />
  <DataTable.Column resizable editor={editor} sortable field="position" header="Element position" />
  <DataTable.Column resizable editor={editor} sortable field="name" header="Element name" />
  <DataTable.Column resizable editor={editor} field="symbol" header="Symbol" />
  <DataTable.Column resizable editor={editor} field="mass" header="Atomic mass" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Редактирование строк и вложенная группа",
    description: "Двойной клик по строке открывает редактор; «Сохранить» в панели действий при наведении (или заменяет «Изменить»).",
    children: /* @__PURE__ */ e(ma, {})
  })
};
function ba() {
  const {
    rows: t,
    rowActions: u
  } = N();
  return /* @__PURE__ */ o(a, {
    data: t,
    rowActions: u,
    rowActionsPanel: sa,
    rowActionsAt: "end",
    selectable: "start",
    storage: "storybook.table.row-actions-hover",
    limit: 50,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Имя",
      sortable: !0
    }), /* @__PURE__ */ e(a.Column, {
      field: "role",
      header: "Роль"
    })]
  });
}
function ca() {
  const {
    rows: t,
    rowActions: u
  } = N();
  return /* @__PURE__ */ o(a, {
    data: t,
    rowActions: u,
    rowActionsOnHover: !1,
    selectable: "start",
    storage: "storybook.table.row-actions-column",
    limit: 50,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Имя",
      sortable: !0
    }), /* @__PURE__ */ e(a.Column, {
      field: "role",
      header: "Роль"
    }), /* @__PURE__ */ e(a.Column, {
      field: "_actions",
      actions: !0,
      actionsAt: "end",
      header: "",
      width: 160
    })]
  });
}
function ga() {
  const [t, u] = D(c), r = K(() => [{
    id: "edit",
    label: "Изменить",
    edit: !0
  }, {
    id: "delete",
    label: "Удалить",
    onClick: (l, i) => {
      u((m) => m.filter((n, b) => b !== Number(i.index)));
    }
  }], []);
  return /* @__PURE__ */ o(a, {
    data: t,
    rowActions: r,
    editMode: "row",
    rowActionsOnHover: !1,
    selectable: "start",
    storage: "storybook.table.row-actions-edit",
    limit: 50,
    onRowEditComplete: (l, i) => u((m) => m.map((n, b) => b === i ? l : n)),
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Имя",
      sortable: !0,
      editor: W
    }), /* @__PURE__ */ e(a.Column, {
      field: "role",
      header: "Роль",
      editor: W
    }), /* @__PURE__ */ e(a.Column, {
      field: "_actions",
      actions: !0,
      actionsAt: "end",
      header: "",
      width: 160
    })]
  });
}
function pa() {
  const {
    rows: t,
    rowActions: u
  } = N();
  return /* @__PURE__ */ o(a, {
    data: t,
    rowActions: u,
    rowActionsOnHover: !1,
    selectable: "start",
    storage: "storybook.table.row-actions-menu",
    limit: 50,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "_actions",
      align: "left",
      actions: !0,
      actionsMenu: !0,
      actionsAt: "start",
      header: "",
      width: 48
    }), /* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Имя",
      sortable: !0
    }), /* @__PURE__ */ e(a.Column, {
      field: "role",
      header: "Роль"
    })]
  });
}
const B = {
  name: "Действия со строкой",
  args: {
    data: c
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} rowActions={rowActions} rowActionsPanel={ActionsPanel} rowActionsAt="end" selectable="start" storage="storybook.table.row-actions-hover" limit={50}>
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
</DataTable>

<DataTable data={rows} rowActions={rowActions} rowActionsOnHover={false} selectable="start" storage="storybook.table.row-actions-column" limit={50}>
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
  <DataTable.Column field="_actions" actions actionsAt="end" header="" width={160} />
</DataTable>

<DataTable data={rows} rowActions={rowActions} rowActionsOnHover={false} selectable="start" storage="storybook.table.row-actions-menu" limit={50}>
  <DataTable.Column field="_actions" align="left" actions actionsMenu actionsAt="start" header="" width={48} />
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ o(L, {
    children: [/* @__PURE__ */ e(d, {
      title: "Панель при наведении",
      description: "Наведите на строку — справа появится блок действий.",
      children: /* @__PURE__ */ e(ba, {})
    }), /* @__PURE__ */ e(d, {
      title: "Колонка действий",
      children: /* @__PURE__ */ e(ca, {})
    }), /* @__PURE__ */ e(d, {
      title: "Колонка с меню",
      children: /* @__PURE__ */ e(pa, {})
    }), /* @__PURE__ */ e(d, {
      title: "Изменить через rowActions",
      description: 'Действие с edit: true и editMode="row" открывает редакторы колонок. Без editMode или editor кнопка неактивна.',
      children: /* @__PURE__ */ e(ga, {})
    })]
  })
}, R = {
  name: "Кастомный body",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} storage="storybook.table.custom-body" limit={20}>
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="status" header="Статус" body={(item) => <StatusText status={item.status} />} />
  <DataTable.Column field="amount" header="Сумма" align="right" body={(item) => <span>{item.amount} ₽</span>} />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Кастомный body",
    description: "Подпись статуса и сумма через body колонки.",
    children: /* @__PURE__ */ e(Da, {})
  })
};
function Da() {
  const {
    colors: t
  } = h();
  return /* @__PURE__ */ o(a, {
    data: s.slice(0, 6),
    storage: "storybook.table.custom-body",
    limit: 20,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Название",
      sortable: !0
    }), /* @__PURE__ */ e(a.Column, {
      field: "status",
      header: "Статус",
      body: (u) => /* @__PURE__ */ e(da, {
        status: u.status
      })
    }), /* @__PURE__ */ e(a.Column, {
      field: "amount",
      header: "Сумма",
      align: "right",
      body: (u) => /* @__PURE__ */ o("span", {
        style: {
          color: t.textPrimary,
          fontWeight: 600
        },
        children: [u.amount.toLocaleString("ru-RU"), " ₽"]
      })
    })]
  });
}
const F = {
  name: "Колонки: resize, drag, toggle",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} storage="storybook.table.columns" limit={15}>
  <DataTable.Column field="region" header="Регион" sortable resizable draggable toggleable />
  <DataTable.Column field="category" header="Категория" sortable resizable draggable toggleable />
  <DataTable.Column field="name" header="Название" sortable resizable draggable />
  <DataTable.Column field="amount" header="Сумма" sortable resizable draggable toggleable align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Колонки: resize, drag, toggle",
    children: /* @__PURE__ */ o(a, {
      data: s,
      storage: "storybook.table.columns",
      limit: 15,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "region",
        header: "Регион",
        sortable: !0,
        resizable: !0,
        draggable: !0,
        toggleable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "category",
        header: "Категория",
        sortable: !0,
        resizable: !0,
        draggable: !0,
        toggleable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название",
        sortable: !0,
        resizable: !0,
        draggable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма",
        sortable: !0,
        resizable: !0,
        draggable: !0,
        toggleable: !0,
        align: "right"
      })]
    })
  })
};
function ha() {
  const {
    colors: t
  } = h(), [u, r] = D([]);
  return /* @__PURE__ */ o("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      width: "100%"
    },
    children: [/* @__PURE__ */ o("p", {
      style: {
        margin: 0,
        color: t.textSecondary
      },
      children: ["Выбрано: ", u.length ? u.join(", ") : "—"]
    }), /* @__PURE__ */ o("div", {
      style: {
        display: "flex",
        gap: 8
      },
      children: [/* @__PURE__ */ e(g, {
        type: "button",
        variant: "outline",
        onClick: () => r([]),
        children: "Сбросить"
      }), /* @__PURE__ */ e(g, {
        type: "button",
        variant: "outline",
        onClick: () => r(c.map((l, i) => i)),
        children: "Выбрать все"
      })]
    }), /* @__PURE__ */ o(a, {
      data: c,
      selectable: "start",
      selectedRows: u,
      onSelectedRowsChange: r,
      storage: "storybook.table.controlled-select",
      limit: 20,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Имя"
      }), /* @__PURE__ */ e(a.Column, {
        field: "role",
        header: "Роль"
      })]
    })]
  });
}
const M = {
  name: "Controlled selection",
  args: {
    data: c
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} selectable="start" selectedRows={selected} onSelectedRowsChange={setSelected} storage="storybook.table.controlled-select" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Управляемый выбор",
    children: /* @__PURE__ */ e(ha, {})
  })
}, G = {
  name: "Выделение справа",
  args: {
    data: c
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} selectable="end" storage="storybook.table.select-end" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: 'selectable="end"',
    children: /* @__PURE__ */ o(a, {
      data: c,
      selectable: "end",
      storage: "storybook.table.select-end",
      limit: 20,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Имя"
      }), /* @__PURE__ */ e(a.Column, {
        field: "role",
        header: "Роль"
      })]
    })
  })
};
function Ca() {
  const [t, u] = D(ua);
  return /* @__PURE__ */ o(a, {
    data: t,
    editMode: "cell",
    storage: "storybook.table.cell-edit",
    onRowEditComplete: (r, l) => u((i) => i.map((m, n) => n === l ? r : m)),
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Наименование",
      editor: I
    }), /* @__PURE__ */ e(a.Column, {
      field: "qty",
      header: "Кол-во",
      align: "right",
      editor: I
    })]
  });
}
const z = {
  name: "editMode: cell",
  args: {
    data: ua
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable
  data={rows}
  editMode="cell"
  storage="storybook.table.cell-edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="name" header="Наименование" editor={editor} />
  <DataTable.Column field="qty" header="Кол-во" align="right" editor={editor} />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "editMode: cell",
    description: "Двойной клик по ячейке с editor открывает поле. Enter сохраняет значение.",
    children: /* @__PURE__ */ e(Ca, {})
  })
}, x = {
  name: "Локальная пагинация",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} limit={5} limits={[5, 10, 20]} storage="storybook.table.pagination">
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Локальная пагинация",
    children: /* @__PURE__ */ o(a, {
      data: s,
      limit: 5,
      limits: [5, 10, 20],
      storage: "storybook.table.pagination",
      children: [/* @__PURE__ */ e(a.Column, {
        field: "region",
        header: "Регион",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма",
        align: "right",
        sortable: !0
      })]
    })
  })
}, v = {
  name: "groupAt: end",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} groupAt="end" storage="storybook.table.group-at-end" limit={20}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "groupAt: end",
    children: /* @__PURE__ */ o(a, {
      data: s.slice(0, 5),
      groupAt: "end",
      storage: "storybook.table.group-at-end",
      limit: 20,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "region",
        grouped: !0,
        header: "Регион"
      }), /* @__PURE__ */ e(a.Column, {
        field: "category",
        grouped: !0,
        header: "Категория"
      }), /* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название"
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма",
        align: "right"
      })]
    })
  })
};
function fa() {
  const {
    rows: t,
    rowActions: u
  } = N();
  return /* @__PURE__ */ o(a, {
    data: t,
    rowActions: u,
    rowActionsAt: "start",
    storage: "storybook.table.hover-start",
    limit: 20,
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Имя"
    }), /* @__PURE__ */ e(a.Column, {
      field: "role",
      header: "Роль"
    })]
  });
}
const P = {
  name: "Действия слева",
  args: {
    data: c
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} rowActions={rowActions} rowActionsAt="start" storage="storybook.table.hover-start" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: 'rowActionsAt="start"',
    children: /* @__PURE__ */ e(fa, {})
  })
};
function Ta() {
  const [t, u] = D("empty");
  return /* @__PURE__ */ o("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      width: "100%"
    },
    children: [/* @__PURE__ */ o("div", {
      style: {
        display: "flex",
        gap: 8
      },
      children: [/* @__PURE__ */ e(g, {
        type: "button",
        variant: t === "empty" ? "filled" : "outline",
        onClick: () => u("empty"),
        children: "empty"
      }), /* @__PURE__ */ e(g, {
        type: "button",
        variant: t === "loading" ? "filled" : "outline",
        onClick: () => u("loading"),
        children: "loading"
      }), /* @__PURE__ */ e(g, {
        type: "button",
        variant: t === "error" ? "filled" : "outline",
        onClick: () => u("error"),
        children: "error"
      })]
    }), /* @__PURE__ */ o(a, {
      data: [],
      loading: t === "loading",
      error: t === "error" ? "Не удалось загрузить данные" : void 0,
      noDataText: "Нет записей для отображения",
      withPagination: !1,
      storage: "storybook.table.states",
      children: [/* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название"
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма"
      })]
    })]
  });
}
const q = {
  name: "Состояния: empty, loading, error",
  args: {
    data: []
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable
  data={[]}
  loading={state === "loading"}
  error={state === "error" ? "Не удалось загрузить данные" : undefined}
  noDataText="Нет записей для отображения"
  withPagination={false}
  storage="storybook.table.states"
>
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Состояния",
    children: /* @__PURE__ */ e(Ta, {})
  })
}, O = {
  name: "Карточки",
  args: {
    data: U
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={rows} breakpoint="m" storage="storybook.table.breakpoint" limit={20}>
  <DataTable.Column field="department" header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" />
  <DataTable.Column field="salary" header="Зарплата" align="right" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(d, {
    title: "Карточки по breakpoint",
    description: "Ниже порога m таблица переключается в карточки.",
    children: /* @__PURE__ */ o(a, {
      data: U,
      breakpoint: "m",
      storage: "storybook.table.breakpoint",
      limit: 20,
      children: [/* @__PURE__ */ e(a.Column, {
        field: "department",
        header: "Отдел"
      }), /* @__PURE__ */ e(a.Column, {
        field: "employee",
        header: "Сотрудник"
      }), /* @__PURE__ */ e(a.Column, {
        field: "salary",
        header: "Зарплата",
        align: "right"
      })]
    })
  })
}, H = {
  name: "Загрузка",
  args: {
    data: []
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={[]} loading withPagination={false} storage="storybook.table.loading">
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ o(a, {
    data: [],
    loading: !0,
    withPagination: !1,
    storage: "storybook.table.loading",
    children: [/* @__PURE__ */ e(a.Column, {
      field: "name",
      header: "Название"
    }), /* @__PURE__ */ e(a.Column, {
      field: "amount",
      header: "Сумма"
    })]
  })
};
function ya() {
  const t = K(() => async ({
    limit: u,
    page: r
  }) => {
    await new Promise((i) => setTimeout(i, 200));
    const l = (r - 1) * u;
    return {
      data: s.slice(l, l + u),
      next: l + u < s.length ? r + 1 : "",
      total: s.length
    };
  }, []);
  return /* @__PURE__ */ e(d, {
    title: "Загрузка страницы",
    children: /* @__PURE__ */ o(a, {
      data: t,
      storage: "storybook.table.fetch",
      limit: 5,
      limits: [5, 10],
      children: [/* @__PURE__ */ e(a.Column, {
        field: "region",
        header: "Регион",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "name",
        header: "Название",
        sortable: !0
      }), /* @__PURE__ */ e(a.Column, {
        field: "amount",
        header: "Сумма",
        align: "right",
        sortable: !0
      })]
    })
  });
}
const _ = {
  name: "Async fetch",
  args: {
    data: s
  },
  parameters: {
    docs: {
      source: {
        code: `<DataTable data={fetcher} storage="storybook.table.fetch" limit={5} limits={[5, 10]}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(ya, {})
}, Ma = ["Basic", "Minimal", "GroupColumns", "GroupRows", "MultiGrouped", "GroupAndGrouped", "MultiSort", "RowEdit", "RowActions", "CustomBody", "ColumnFeatures", "ControlledSelection", "SelectableEnd", "CellEdit", "WithPagination", "GroupAtEnd", "RowActionsAtStart", "States", "Breakpoint", "Loading", "AsyncFetch"];
var Z, $, V;
f.parameters = {
  ...f.parameters,
  docs: {
    ...(Z = f.parameters) == null ? void 0 : Z.docs,
    source: {
      originalSource: `{
  name: "Базовая таблица",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows.slice(0, 5)} storage="storybook.table.basic" withPagination={false}>
  <DataTable.Column field="name" header="Название" sortable resizable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <DataTable data={multiGroupData.slice(0, 5)} storage="storybook.table.basic" withPagination={false}>\r
      <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable resizable />\r
      <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" sortable align="right" />\r
    </DataTable>
}`,
      ...(V = ($ = f.parameters) == null ? void 0 : $.docs) == null ? void 0 : V.source
    }
  }
};
var Y, X, J;
T.parameters = {
  ...T.parameters,
  docs: {
    ...(Y = T.parameters) == null ? void 0 : Y.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    data: [{
      name: "Альфа"
    }]
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={[{ name: "Альфа" }]}>
  <DataTable.Column field="name" header="Название" />
</DataTable>\`
      }
    }
  },
  render: () => <DataTable data={[{
    name: "Альфа"
  }]}>\r
      <DataTable.Column field="name" header="Название" />\r
    </DataTable>
}`,
      ...(J = (X = T.parameters) == null ? void 0 : X.docs) == null ? void 0 : J.source
    }
  }
};
var Q, ee, ae;
y.parameters = {
  ...y.parameters,
  docs: {
    ...(Q = y.parameters) == null ? void 0 : Q.docs,
    source: {
      originalSource: `{
  name: "Группировка колонок",
  args: {
    data: elementRows
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} storage="storybook.table.group-columns" limit={50}>
  <DataTable.Column field=".groupMeta" header="Group" align="center" draggable>
    <DataTable.Column group field="group" />
    <DataTable.Column draggable field="position" header="Element position" />
    <DataTable.Column draggable field="name" header="Element name" />
  </DataTable.Column>
  <DataTable.Column field=".symbolMeta" header="Symbol" align="center" draggable>
    <DataTable.Column field=".symbol1" header="Symbol 1" align="center" />
    <DataTable.Column field=".symbol2" header="Symbol 2" align="center" />
  </DataTable.Column>
  <DataTable.Column draggable field="mass" header="Atomic mass" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Группировка колонок">\r
      <DataTable data={elementRows} storage="storybook.table.group-columns" limit={50}>\r
        <DataTable.Column<ElementRow> field=".groupMeta" header="Group" align="center" draggable>\r
          <DataTable.Column<ElementRow> group field="group" />\r
          <DataTable.Column<ElementRow> draggable field="position" header="Element position" />\r
          <DataTable.Column<ElementRow> draggable field="name" header="Element name" />\r
        </DataTable.Column>\r
        <DataTable.Column<ElementRow> field=".symbolMeta" header="Symbol" align="center" draggable>\r
          <DataTable.Column<ElementRow> field=".symbol1" header="Symbol 1" align="center" />\r
          <DataTable.Column<ElementRow> field=".symbol2" header="Symbol 2" align="center" />\r
        </DataTable.Column>\r
        <DataTable.Column<ElementRow> draggable field="mass" header="Atomic mass" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(ae = (ee = y.parameters) == null ? void 0 : ee.docs) == null ? void 0 : ae.source
    }
  }
};
var ue, te, oe;
w.parameters = {
  ...w.parameters,
  docs: {
    ...(ue = w.parameters) == null ? void 0 : ue.docs,
    source: {
      originalSource: `{
  name: "Группа строк",
  args: {
    data: elementRows
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} storage="storybook.table.group-rows" limit={50}>
  <DataTable.Column group field="group" />
  <DataTable.Column resizable draggable field="position" header="Element position" />
  <DataTable.Column draggable resizable field="name" header="Element name" />
  <DataTable.Column draggable resizable toggleable field="symbol" header="Symbol" />
  <DataTable.Column draggable resizable toggleable field="mass" header="Atomic mass" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Группа" description="Только group: данные из ячейки field, раскрытие — вложенная таблица с колонками родителя.">\r
      <DataTable data={elementRows} storage="storybook.table.group-rows" limit={50}>\r
        <DataTable.Column<ElementRow> group field="group" />\r
        <DataTable.Column<ElementRow> resizable draggable field="position" header="Element position" />\r
        <DataTable.Column<ElementRow> draggable resizable field="name" header="Element name" />\r
        <DataTable.Column<ElementRow> draggable resizable toggleable field="symbol" header="Symbol" />\r
        <DataTable.Column<ElementRow> draggable resizable toggleable field="mass" header="Atomic mass" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(oe = (te = w.parameters) == null ? void 0 : te.docs) == null ? void 0 : oe.source
    }
  }
};
var re, le, ne;
A.parameters = {
  ...A.parameters,
  docs: {
    ...(re = A.parameters) == null ? void 0 : re.docs,
    source: {
      originalSource: `{
  name: "Мульти-группировка",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} storage="storybook.table.multi-group" limit={50}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="status" grouped header="Статус" />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>

<DataTable data={rows} storage="storybook.table.multi-group-end" limit={50} groupAt="end">
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="status" grouped header="Статус" />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <Sections>\r
      <StorySection title="3 уровня: region, category, status" description="Только grouped: та же таблица; матрица отступов по колонкам (level1: 1 0 0…, level2: 2 1 0…).">\r
        <DataTable data={multiGroupData} storage="storybook.table.multi-group" limit={50}>\r
          <DataTable.Column<MultiGroupRow> field="region" grouped header="Регион" />\r
          <DataTable.Column<MultiGroupRow> field="category" grouped header="Категория" />\r
          <DataTable.Column<MultiGroupRow> field="status" grouped header="Статус" />\r
          <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable />\r
          <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" sortable align="right" />\r
        </DataTable>\r
      </StorySection>\r
      <StorySection title='3 уровня с groupAt="end"'>\r
        <DataTable data={multiGroupData} storage="storybook.table.multi-group-end" limit={50} groupAt="end">\r
          <DataTable.Column<MultiGroupRow> field="region" grouped header="Регион" />\r
          <DataTable.Column<MultiGroupRow> field="category" grouped header="Категория" />\r
          <DataTable.Column<MultiGroupRow> field="status" grouped header="Статус" />\r
          <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable />\r
          <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" sortable align="right" />\r
        </DataTable>\r
      </StorySection>\r
    </Sections>
}`,
      ...(ne = (le = A.parameters) == null ? void 0 : le.docs) == null ? void 0 : ne.source
    }
  }
};
var ie, de, se;
E.parameters = {
  ...E.parameters,
  docs: {
    ...(ie = E.parameters) == null ? void 0 : ie.docs,
    source: {
      originalSource: `{
  name: "group + grouped",
  args: {
    data: unifiedData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-unified" limit={50}>
  <DataTable.Column field="department" group grouped header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" sortable />
  <DataTable.Column field="role" header="Должность" />
  <DataTable.Column field="salary" header="Зарплата" sortable align="right" />
</DataTable>

<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-combined" limit={50}>
  <DataTable.Column field="items" group header="Комплектация" />
  <DataTable.Column field="warehouse" grouped header="Склад" />
  <DataTable.Column field="zone" grouped header="Зона" />
  <DataTable.Column field="product" header="Товар" sortable />
  <DataTable.Column field="sku" header="SKU" />
  <DataTable.Column field="qty" header="Кол-во" sortable align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <Sections>\r
      <StorySection title="group + grouped — одна колонка" description="grouped формирует узлы; group задаёт presentation — вложенная таблица с колонками родителя.">\r
        <DataTable data={unifiedData} groupAt="start" storage="storybook.table.group-grouped-unified" limit={50}>\r
          <DataTable.Column<UnifiedRow> field="department" group grouped header="Отдел" />\r
          <DataTable.Column<UnifiedRow> field="employee" header="Сотрудник" sortable />\r
          <DataTable.Column<UnifiedRow> field="role" header="Должность" />\r
          <DataTable.Column<UnifiedRow> field="salary" header="Зарплата" sortable align="right" />\r
        </DataTable>\r
      </StorySection>\r
      <StorySection title="group и grouped — разные колонки" description="Независимо: warehouse/zone — inline grouped; items — вложенная таблица из ячейки.">\r
        <DataTable data={combinedData} groupAt="start" storage="storybook.table.group-grouped-combined" limit={50}>\r
          <DataTable.Column<CombinedRow> field="items" group header="Комплектация" />\r
          <DataTable.Column<CombinedRow> field="warehouse" grouped header="Склад" />\r
          <DataTable.Column<CombinedRow> field="zone" grouped header="Зона" />\r
          <DataTable.Column<CombinedRow> field="product" header="Товар" sortable />\r
          <DataTable.Column<CombinedRow> field="sku" header="SKU" />\r
          <DataTable.Column<CombinedRow> field="qty" header="Кол-во" sortable align="right" />\r
        </DataTable>\r
      </StorySection>\r
    </Sections>
}`,
      ...(se = (de = E.parameters) == null ? void 0 : de.docs) == null ? void 0 : se.source
    }
  }
};
var me, be, ce;
S.parameters = {
  ...S.parameters,
  docs: {
    ...(me = S.parameters) == null ? void 0 : me.docs,
    source: {
      originalSource: `{
  name: "Мульти-сортировка",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} multiSort storage="storybook.table.multi-sort" limit={50}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="category" header="Категория" sortable />
  <DataTable.Column field="status" header="Статус" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Мульти-сортировка" description="Клик по заголовкам по очереди добавляет поля в цепочку сортировки.">\r
      <DataTable data={multiGroupData} multiSort storage="storybook.table.multi-sort" limit={50}>\r
        <DataTable.Column<MultiGroupRow> field="region" header="Регион" sortable />\r
        <DataTable.Column<MultiGroupRow> field="category" header="Категория" sortable />\r
        <DataTable.Column<MultiGroupRow> field="status" header="Статус" sortable />\r
        <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable />\r
        <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" sortable align="right" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(ce = (be = S.parameters) == null ? void 0 : be.docs) == null ? void 0 : ce.source
    }
  }
};
var ge, pe, De;
k.parameters = {
  ...k.parameters,
  docs: {
    ...(ge = k.parameters) == null ? void 0 : ge.docs,
    source: {
      originalSource: `{
  name: "Редактирование строк",
  args: {
    data: elementRows
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable
  data={rows}
  editMode="row"
  breakpoint="s"
  groupAt="start"
  storage="storybook.table.edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="group" group header="" />
  <DataTable.Column resizable editor={editor} sortable field="position" header="Element position" />
  <DataTable.Column resizable editor={editor} sortable field="name" header="Element name" />
  <DataTable.Column resizable editor={editor} field="symbol" header="Symbol" />
  <DataTable.Column resizable editor={editor} field="mass" header="Atomic mass" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Редактирование строк и вложенная группа" description="Двойной клик по строке открывает редактор; «Сохранить» в панели действий при наведении (или заменяет «Изменить»).">\r
      <RowEditDemo />\r
    </StorySection>
}`,
      ...(De = (pe = k.parameters) == null ? void 0 : pe.docs) == null ? void 0 : De.source
    }
  }
};
var he, Ce, fe;
B.parameters = {
  ...B.parameters,
  docs: {
    ...(he = B.parameters) == null ? void 0 : he.docs,
    source: {
      originalSource: `{
  name: "Действия со строкой",
  args: {
    data: actionSeed
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} rowActions={rowActions} rowActionsPanel={ActionsPanel} rowActionsAt="end" selectable="start" storage="storybook.table.row-actions-hover" limit={50}>
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
</DataTable>

<DataTable data={rows} rowActions={rowActions} rowActionsOnHover={false} selectable="start" storage="storybook.table.row-actions-column" limit={50}>
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
  <DataTable.Column field="_actions" actions actionsAt="end" header="" width={160} />
</DataTable>

<DataTable data={rows} rowActions={rowActions} rowActionsOnHover={false} selectable="start" storage="storybook.table.row-actions-menu" limit={50}>
  <DataTable.Column field="_actions" align="left" actions actionsMenu actionsAt="start" header="" width={48} />
  <DataTable.Column field="name" header="Имя" sortable />
  <DataTable.Column field="role" header="Роль" />
</DataTable>\`
      }
    }
  },
  render: () => <Sections>\r
      <StorySection title="Панель при наведении" description="Наведите на строку — справа появится блок действий.">\r
        <RowActionsHoverDemo />\r
      </StorySection>\r
      <StorySection title="Колонка действий">\r
        <RowActionsColumnDemo />\r
      </StorySection>\r
      <StorySection title="Колонка с меню">\r
        <RowActionsMenuDemo />\r
      </StorySection>\r
      <StorySection title="Изменить через rowActions" description='Действие с edit: true и editMode="row" открывает редакторы колонок. Без editMode или editor кнопка неактивна.'>\r
        <RowActionsEditDemo />\r
      </StorySection>\r
    </Sections>
}`,
      ...(fe = (Ce = B.parameters) == null ? void 0 : Ce.docs) == null ? void 0 : fe.source
    }
  }
};
var Te, ye, we;
R.parameters = {
  ...R.parameters,
  docs: {
    ...(Te = R.parameters) == null ? void 0 : Te.docs,
    source: {
      originalSource: `{
  name: "Кастомный body",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} storage="storybook.table.custom-body" limit={20}>
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="status" header="Статус" body={(item) => <StatusText status={item.status} />} />
  <DataTable.Column field="amount" header="Сумма" align="right" body={(item) => <span>{item.amount} ₽</span>} />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Кастомный body" description="Подпись статуса и сумма через body колонки.">\r
      <AmountTable />\r
    </StorySection>
}`,
      ...(we = (ye = R.parameters) == null ? void 0 : ye.docs) == null ? void 0 : we.source
    }
  }
};
var Ae, Ee, Se;
F.parameters = {
  ...F.parameters,
  docs: {
    ...(Ae = F.parameters) == null ? void 0 : Ae.docs,
    source: {
      originalSource: `{
  name: "Колонки: resize, drag, toggle",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} storage="storybook.table.columns" limit={15}>
  <DataTable.Column field="region" header="Регион" sortable resizable draggable toggleable />
  <DataTable.Column field="category" header="Категория" sortable resizable draggable toggleable />
  <DataTable.Column field="name" header="Название" sortable resizable draggable />
  <DataTable.Column field="amount" header="Сумма" sortable resizable draggable toggleable align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Колонки: resize, drag, toggle">\r
      <DataTable data={multiGroupData} storage="storybook.table.columns" limit={15}>\r
        <DataTable.Column<MultiGroupRow> field="region" header="Регион" sortable resizable draggable toggleable />\r
        <DataTable.Column<MultiGroupRow> field="category" header="Категория" sortable resizable draggable toggleable />\r
        <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable resizable draggable />\r
        <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" sortable resizable draggable toggleable align="right" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(Se = (Ee = F.parameters) == null ? void 0 : Ee.docs) == null ? void 0 : Se.source
    }
  }
};
var ke, Be, Re;
M.parameters = {
  ...M.parameters,
  docs: {
    ...(ke = M.parameters) == null ? void 0 : ke.docs,
    source: {
      originalSource: `{
  name: "Controlled selection",
  args: {
    data: actionSeed
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} selectable="start" selectedRows={selected} onSelectedRowsChange={setSelected} storage="storybook.table.controlled-select" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Управляемый выбор">\r
      <ControlledSelectionDemo />\r
    </StorySection>
}`,
      ...(Re = (Be = M.parameters) == null ? void 0 : Be.docs) == null ? void 0 : Re.source
    }
  }
};
var Fe, Me, Ge;
G.parameters = {
  ...G.parameters,
  docs: {
    ...(Fe = G.parameters) == null ? void 0 : Fe.docs,
    source: {
      originalSource: `{
  name: "Выделение справа",
  args: {
    data: actionSeed
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} selectable="end" storage="storybook.table.select-end" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title='selectable="end"'>\r
      <DataTable data={actionSeed} selectable="end" storage="storybook.table.select-end" limit={20}>\r
        <DataTable.Column<ActionRow> field="name" header="Имя" />\r
        <DataTable.Column<ActionRow> field="role" header="Роль" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(Ge = (Me = G.parameters) == null ? void 0 : Me.docs) == null ? void 0 : Ge.source
    }
  }
};
var ze, xe, ve;
z.parameters = {
  ...z.parameters,
  docs: {
    ...(ze = z.parameters) == null ? void 0 : ze.docs,
    source: {
      originalSource: `{
  name: "editMode: cell",
  args: {
    data: cellEditSeed
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable
  data={rows}
  editMode="cell"
  storage="storybook.table.cell-edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="name" header="Наименование" editor={editor} />
  <DataTable.Column field="qty" header="Кол-во" align="right" editor={editor} />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="editMode: cell" description="Двойной клик по ячейке с editor открывает поле. Enter сохраняет значение.">\r
      <CellEditDemo />\r
    </StorySection>
}`,
      ...(ve = (xe = z.parameters) == null ? void 0 : xe.docs) == null ? void 0 : ve.source
    }
  }
};
var Pe, qe, Oe;
x.parameters = {
  ...x.parameters,
  docs: {
    ...(Pe = x.parameters) == null ? void 0 : Pe.docs,
    source: {
      originalSource: `{
  name: "Локальная пагинация",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} limit={5} limits={[5, 10, 20]} storage="storybook.table.pagination">
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Локальная пагинация">\r
      <DataTable data={multiGroupData} limit={5} limits={[5, 10, 20]} storage="storybook.table.pagination">\r
        <DataTable.Column<MultiGroupRow> field="region" header="Регион" sortable />\r
        <DataTable.Column<MultiGroupRow> field="name" header="Название" sortable />\r
        <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" align="right" sortable />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(Oe = (qe = x.parameters) == null ? void 0 : qe.docs) == null ? void 0 : Oe.source
    }
  }
};
var He, _e, Ue;
v.parameters = {
  ...v.parameters,
  docs: {
    ...(He = v.parameters) == null ? void 0 : He.docs,
    source: {
      originalSource: `{
  name: "groupAt: end",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} groupAt="end" storage="storybook.table.group-at-end" limit={20}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="groupAt: end">\r
      <DataTable data={multiGroupData.slice(0, 5)} groupAt="end" storage="storybook.table.group-at-end" limit={20}>\r
        <DataTable.Column<MultiGroupRow> field="region" grouped header="Регион" />\r
        <DataTable.Column<MultiGroupRow> field="category" grouped header="Категория" />\r
        <DataTable.Column<MultiGroupRow> field="name" header="Название" />\r
        <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" align="right" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(Ue = (_e = v.parameters) == null ? void 0 : _e.docs) == null ? void 0 : Ue.source
    }
  }
};
var Ne, Ke, Le;
P.parameters = {
  ...P.parameters,
  docs: {
    ...(Ne = P.parameters) == null ? void 0 : Ne.docs,
    source: {
      originalSource: `{
  name: "Действия слева",
  args: {
    data: actionSeed
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} rowActions={rowActions} rowActionsAt="start" storage="storybook.table.hover-start" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title='rowActionsAt="start"'>\r
      <RowActionsStartDemo />\r
    </StorySection>
}`,
      ...(Le = (Ke = P.parameters) == null ? void 0 : Ke.docs) == null ? void 0 : Le.source
    }
  }
};
var je, Ie, We;
q.parameters = {
  ...q.parameters,
  docs: {
    ...(je = q.parameters) == null ? void 0 : je.docs,
    source: {
      originalSource: `{
  name: "Состояния: empty, loading, error",
  args: {
    data: []
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable
  data={[]}
  loading={state === "loading"}
  error={state === "error" ? "Не удалось загрузить данные" : undefined}
  noDataText="Нет записей для отображения"
  withPagination={false}
  storage="storybook.table.states"
>
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Состояния">\r
      <StatesDemo />\r
    </StorySection>
}`,
      ...(We = (Ie = q.parameters) == null ? void 0 : Ie.docs) == null ? void 0 : We.source
    }
  }
};
var Ze, $e, Ve;
O.parameters = {
  ...O.parameters,
  docs: {
    ...(Ze = O.parameters) == null ? void 0 : Ze.docs,
    source: {
      originalSource: `{
  name: "Карточки",
  args: {
    data: unifiedData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={rows} breakpoint="m" storage="storybook.table.breakpoint" limit={20}>
  <DataTable.Column field="department" header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" />
  <DataTable.Column field="salary" header="Зарплата" align="right" />
</DataTable>\`
      }
    }
  },
  render: () => <StorySection title="Карточки по breakpoint" description="Ниже порога m таблица переключается в карточки.">\r
      <DataTable data={unifiedData} breakpoint="m" storage="storybook.table.breakpoint" limit={20}>\r
        <DataTable.Column<UnifiedRow> field="department" header="Отдел" />\r
        <DataTable.Column<UnifiedRow> field="employee" header="Сотрудник" />\r
        <DataTable.Column<UnifiedRow> field="salary" header="Зарплата" align="right" />\r
      </DataTable>\r
    </StorySection>
}`,
      ...(Ve = ($e = O.parameters) == null ? void 0 : $e.docs) == null ? void 0 : Ve.source
    }
  }
};
var Ye, Xe, Je;
H.parameters = {
  ...H.parameters,
  docs: {
    ...(Ye = H.parameters) == null ? void 0 : Ye.docs,
    source: {
      originalSource: `{
  name: "Загрузка",
  args: {
    data: []
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={[]} loading withPagination={false} storage="storybook.table.loading">
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>\`
      }
    }
  },
  render: () => <DataTable data={[]} loading withPagination={false} storage="storybook.table.loading">\r
      <DataTable.Column<MultiGroupRow> field="name" header="Название" />\r
      <DataTable.Column<MultiGroupRow> field="amount" header="Сумма" />\r
    </DataTable>
}`,
      ...(Je = (Xe = H.parameters) == null ? void 0 : Xe.docs) == null ? void 0 : Je.source
    }
  }
};
var Qe, ea, aa;
_.parameters = {
  ..._.parameters,
  docs: {
    ...(Qe = _.parameters) == null ? void 0 : Qe.docs,
    source: {
      originalSource: `{
  name: "Async fetch",
  args: {
    data: multiGroupData
  },
  parameters: {
    docs: {
      source: {
        code: \`<DataTable data={fetcher} storage="storybook.table.fetch" limit={5} limits={[5, 10]}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>\`
      }
    }
  },
  render: () => <AsyncFetchDemo />
}`,
      ...(aa = (ea = _.parameters) == null ? void 0 : ea.docs) == null ? void 0 : aa.source
    }
  }
};
export {
  _ as AsyncFetch,
  f as Basic,
  O as Breakpoint,
  z as CellEdit,
  F as ColumnFeatures,
  M as ControlledSelection,
  R as CustomBody,
  E as GroupAndGrouped,
  v as GroupAtEnd,
  y as GroupColumns,
  w as GroupRows,
  H as Loading,
  T as Minimal,
  A as MultiGrouped,
  S as MultiSort,
  B as RowActions,
  P as RowActionsAtStart,
  k as RowEdit,
  G as SelectableEnd,
  q as States,
  x as WithPagination,
  Ma as __namedExportsOrder,
  Fa as default
};
