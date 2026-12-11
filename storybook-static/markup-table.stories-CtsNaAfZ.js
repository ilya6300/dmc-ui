import { jsx as e, jsxs as a } from "react/jsx-runtime";
import { R as $, i as N } from "./docsFragments-DB6oRpCz.js";
import { M as r } from "./markup-table-DX0s1nR7.js";
const q = ["xs", "s", "m", "l", "xl"], G = ["none", "rows", "columns", "all"];
function T({
  caption: u,
  size: R,
  striped: j,
  hover: I,
  dense: _,
  borders: H,
  border: Z,
  showTitle: l
}) {
  return /* @__PURE__ */ e(r, {
    size: R,
    striped: j,
    hover: I,
    dense: _,
    borders: H,
    border: Z,
    showTitle: l,
    children: /* @__PURE__ */ a(r.Table, {
      children: [u ? /* @__PURE__ */ e(r.Caption, {
        children: u
      }) : null, /* @__PURE__ */ e(r.Thead, {
        children: /* @__PURE__ */ a(r.Tr, {
          children: [/* @__PURE__ */ e(r.Th, {
            children: "Имя"
          }), /* @__PURE__ */ e(r.Th, {
            children: "Город"
          }), /* @__PURE__ */ e(r.Th, {
            align: "end",
            children: "Сумма"
          })]
        })
      }), /* @__PURE__ */ a(r.Tbody, {
        children: [/* @__PURE__ */ a(r.Tr, {
          children: [/* @__PURE__ */ a(r.Td, {
            children: [l ? /* @__PURE__ */ e(r.CellTitle, {
              children: "Имя"
            }) : null, "Альфа"]
          }), /* @__PURE__ */ a(r.Td, {
            children: [l ? /* @__PURE__ */ e(r.CellTitle, {
              children: "Город"
            }) : null, "Москва"]
          }), /* @__PURE__ */ a(r.Td, {
            align: "end",
            children: [l ? /* @__PURE__ */ e(r.CellTitle, {
              children: "Сумма"
            }) : null, "120"]
          })]
        }), /* @__PURE__ */ a(r.Tr, {
          children: [/* @__PURE__ */ e(r.Td, {
            children: "Бета"
          }), /* @__PURE__ */ e(r.Td, {
            children: "Казань"
          }), /* @__PURE__ */ e(r.Td, {
            align: "end",
            children: "80"
          })]
        })]
      })]
    })
  });
}
const P = {
  title: "Design System/MarkupTable",
  component: r,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Семантическая разметка таблицы: размер, границы, зебра, hover и цвет ячеек. Записи, сортировка и фильтры остаются в DataTable.

${$}

${N("MarkupTable")}

**Обязательно:** \`MarkupTable\`, \`MarkupTable.Table\`, строка \`Tr\` и ячейка \`Td\` или \`Th\`.

**Можно не передавать:** \`Caption\`, \`Thead\`, \`Tbody\`, \`Tfoot\`, \`Col\`, \`CellTitle\`, \`size\` (по умолчанию \`m\`), \`striped\`, \`hover\`, \`dense\`, \`borders\` / \`rowBorder\` / \`colBorder\` / \`border\`, \`showTitle\`, \`layout\`, \`stickyHeader\`, \`style\`.

**Можно добавить:** у \`Table\`, \`Tr\`, \`Th\` и \`Td\` — \`bg\` и \`c\` (токен \`surface\`, \`primary\` или CSS-цвет). \`CellTitle\` виден при \`showTitle\`.

\`\`\`jsx
<MarkupTable striped hover borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Caption>Сотрудники</MarkupTable.Caption>
    <MarkupTable.Thead>
      <MarkupTable.Tr>
        <MarkupTable.Th>Имя</MarkupTable.Th>
        <MarkupTable.Th align="end">Сумма</MarkupTable.Th>
      </MarkupTable.Tr>
    </MarkupTable.Thead>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Альфа</MarkupTable.Td>
        <MarkupTable.Td align="end">120</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    size: {
      description: "Шкала xs, s, m (по умолчанию), l, xl. Меняет padding и font через data-dmc-size.",
      control: "select",
      options: ["xs", "s", "m", "l", "xl"]
    },
    striped: {
      description: "Зебра: чётные строки тела чуть темнее поверхности."
    },
    hover: {
      description: "Подсветка строки тела при наведении."
    },
    dense: {
      description: "Меньший вертикальный padding ячеек."
    },
    borders: {
      description: "Краткая форма границ, если rowBorder, colBorder и border не заданы: none, rows, columns, all.",
      control: "select",
      options: ["none", "rows", "columns", "all"]
    },
    rowBorder: {
      description: "Линия между строками. Если задан, перекрывает borders."
    },
    colBorder: {
      description: "Линия между колонками. Если задан, перекрывает borders."
    },
    border: {
      description: "Внешняя рамка таблицы. Если задан, перекрывает borders."
    },
    showTitle: {
      description: "Показывает MarkupTable.CellTitle внутри ячеек."
    },
    layout: {
      description: "CSS table-layout: fixed (по умолчанию) или auto.",
      control: "select",
      options: ["fixed", "auto"]
    },
    stickyHeader: {
      description: "Липкая шапка. true или { top: number } в пикселях."
    },
    style: {
      control: !1,
      description: "Inline-стиль корня, перекрывает CSS."
    }
  }
}, n = {
  name: "Базовая",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable striped hover borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Caption>Сотрудники</MarkupTable.Caption>
    <MarkupTable.Thead>
      <MarkupTable.Tr>
        <MarkupTable.Th>Имя</MarkupTable.Th>
        <MarkupTable.Th>Город</MarkupTable.Th>
        <MarkupTable.Th align="end">Сумма</MarkupTable.Th>
      </MarkupTable.Tr>
    </MarkupTable.Thead>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Альфа</MarkupTable.Td>
        <MarkupTable.Td>Москва</MarkupTable.Td>
        <MarkupTable.Td align="end">120</MarkupTable.Td>
      </MarkupTable.Tr>
      <MarkupTable.Tr>
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td>Казань</MarkupTable.Td>
        <MarkupTable.Td align="end">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(T, {
    caption: "Сотрудники",
    striped: !0,
    hover: !0,
    borders: "rows"
  })
}, p = {
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable>
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Ячейка</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(r, {
    children: /* @__PURE__ */ e(r.Table, {
      children: /* @__PURE__ */ e(r.Tbody, {
        children: /* @__PURE__ */ e(r.Tr, {
          children: /* @__PURE__ */ e(r.Td, {
            children: "Ячейка"
          })
        })
      })
    })
  })
}, b = {
  name: "Размеры",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable size="xs" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="s" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="m" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="l" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="xl" striped hover borders="rows">{/* … */}</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 24
    },
    children: q.map((u) => /* @__PURE__ */ e(T, {
      caption: u,
      size: u,
      striped: !0,
      hover: !0,
      borders: "rows"
    }, u))
  })
}, o = {
  name: "Границы",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable borders="none">{/* … */}</MarkupTable>
<MarkupTable borders="rows">{/* … */}</MarkupTable>
<MarkupTable borders="columns">{/* … */}</MarkupTable>
<MarkupTable borders="all">{/* … */}</MarkupTable>
<MarkupTable borders="none" border>{/* внешняя рамка */}</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ a("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 24
    },
    children: [G.map((u) => /* @__PURE__ */ e(T, {
      caption: u,
      borders: u
    }, u)), /* @__PURE__ */ e(T, {
      caption: "border",
      borders: "none",
      border: !0
    })]
  })
}, d = {
  name: "Плотная",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable dense striped hover borders="rows">
  <MarkupTable.Table>{/* … */}</MarkupTable.Table>
</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(T, {
    caption: "dense",
    dense: !0,
    striped: !0,
    hover: !0,
    borders: "rows"
  })
}, s = {
  name: "Подписи ячеек",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable showTitle borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>
          <MarkupTable.CellTitle>Имя</MarkupTable.CellTitle>
          Альфа
        </MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(T, {
    caption: "showTitle",
    showTitle: !0,
    borders: "rows"
  })
}, k = {
  name: "Цвет",
  parameters: {
    docs: {
      source: {
        code: `<MarkupTable borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr bg="surface" c="primary">
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td align="end" bg="primary" c="surface">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(r, {
    borders: "rows",
    children: /* @__PURE__ */ a(r.Table, {
      children: [/* @__PURE__ */ e(r.Caption, {
        children: "Цвет строки и ячейки"
      }), /* @__PURE__ */ e(r.Thead, {
        children: /* @__PURE__ */ a(r.Tr, {
          children: [/* @__PURE__ */ e(r.Th, {
            children: "Имя"
          }), /* @__PURE__ */ e(r.Th, {
            children: "Город"
          }), /* @__PURE__ */ e(r.Th, {
            align: "end",
            children: "Сумма"
          })]
        })
      }), /* @__PURE__ */ e(r.Tbody, {
        children: /* @__PURE__ */ a(r.Tr, {
          bg: "surface",
          c: "primary",
          children: [/* @__PURE__ */ e(r.Td, {
            children: "Бета"
          }), /* @__PURE__ */ e(r.Td, {
            children: "Казань"
          }), /* @__PURE__ */ e(r.Td, {
            align: "end",
            bg: "primary",
            c: "surface",
            children: "80"
          })]
        })
      })]
    })
  })
}, Q = ["Basic", "Minimal", "Sizes", "Borders", "Dense", "Titles", "Colors"];
var M, i, c;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(M = n.parameters) == null ? void 0 : M.docs,
    source: {
      originalSource: `{
  name: "Базовая",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable striped hover borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Caption>Сотрудники</MarkupTable.Caption>
    <MarkupTable.Thead>
      <MarkupTable.Tr>
        <MarkupTable.Th>Имя</MarkupTable.Th>
        <MarkupTable.Th>Город</MarkupTable.Th>
        <MarkupTable.Th align="end">Сумма</MarkupTable.Th>
      </MarkupTable.Tr>
    </MarkupTable.Thead>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Альфа</MarkupTable.Td>
        <MarkupTable.Td>Москва</MarkupTable.Td>
        <MarkupTable.Td align="end">120</MarkupTable.Td>
      </MarkupTable.Tr>
      <MarkupTable.Tr>
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td>Казань</MarkupTable.Td>
        <MarkupTable.Td align="end">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>\`
      }
    }
  },
  render: () => <Sample caption="Сотрудники" striped hover borders="rows" />
}`,
      ...(c = (i = n.parameters) == null ? void 0 : i.docs) == null ? void 0 : c.source
    }
  }
};
var t, h, m;
p.parameters = {
  ...p.parameters,
  docs: {
    ...(t = p.parameters) == null ? void 0 : t.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable>
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Ячейка</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>\`
      }
    }
  },
  render: () => <MarkupTable>\r
      <MarkupTable.Table>\r
        <MarkupTable.Tbody>\r
          <MarkupTable.Tr>\r
            <MarkupTable.Td>Ячейка</MarkupTable.Td>\r
          </MarkupTable.Tr>\r
        </MarkupTable.Tbody>\r
      </MarkupTable.Table>\r
    </MarkupTable>
}`,
      ...(m = (h = p.parameters) == null ? void 0 : h.docs) == null ? void 0 : m.source
    }
  }
};
var y, C, w;
b.parameters = {
  ...b.parameters,
  docs: {
    ...(y = b.parameters) == null ? void 0 : y.docs,
    source: {
      originalSource: `{
  name: "Размеры",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable size="xs" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="s" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="m" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="l" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="xl" striped hover borders="rows">{/* … */}</MarkupTable>\`
      }
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>\r
      {SIZES.map(size => <Sample key={size} caption={size} size={size} striped hover borders="rows" />)}\r
    </div>
}`,
      ...(w = (C = b.parameters) == null ? void 0 : C.docs) == null ? void 0 : w.source
    }
  }
};
var g, v, S;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(g = o.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "Границы",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable borders="none">{/* … */}</MarkupTable>
<MarkupTable borders="rows">{/* … */}</MarkupTable>
<MarkupTable borders="columns">{/* … */}</MarkupTable>
<MarkupTable borders="all">{/* … */}</MarkupTable>
<MarkupTable borders="none" border>{/* внешняя рамка */}</MarkupTable>\`
      }
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24
  }}>\r
      {BORDERS.map(borders => <Sample key={borders} caption={borders} borders={borders} />)}\r
      <Sample caption="border" borders="none" border />\r
    </div>
}`,
      ...(S = (v = o.parameters) == null ? void 0 : v.docs) == null ? void 0 : S.source
    }
  }
};
var f, x, B;
d.parameters = {
  ...d.parameters,
  docs: {
    ...(f = d.parameters) == null ? void 0 : f.docs,
    source: {
      originalSource: `{
  name: "Плотная",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable dense striped hover borders="rows">
  <MarkupTable.Table>{/* … */}</MarkupTable.Table>
</MarkupTable>\`
      }
    }
  },
  render: () => <Sample caption="dense" dense striped hover borders="rows" />
}`,
      ...(B = (x = d.parameters) == null ? void 0 : x.docs) == null ? void 0 : B.source
    }
  }
};
var D, z, E;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(D = s.parameters) == null ? void 0 : D.docs,
    source: {
      originalSource: `{
  name: "Подписи ячеек",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable showTitle borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>
          <MarkupTable.CellTitle>Имя</MarkupTable.CellTitle>
          Альфа
        </MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>\`
      }
    }
  },
  render: () => <Sample caption="showTitle" showTitle borders="rows" />
}`,
      ...(E = (z = s.parameters) == null ? void 0 : z.docs) == null ? void 0 : E.source
    }
  }
};
var F, A, O;
k.parameters = {
  ...k.parameters,
  docs: {
    ...(F = k.parameters) == null ? void 0 : F.docs,
    source: {
      originalSource: `{
  name: "Цвет",
  parameters: {
    docs: {
      source: {
        code: \`<MarkupTable borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr bg="surface" c="primary">
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td align="end" bg="primary" c="surface">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>\`
      }
    }
  },
  render: () => <MarkupTable borders="rows">\r
      <MarkupTable.Table>\r
        <MarkupTable.Caption>Цвет строки и ячейки</MarkupTable.Caption>\r
        <MarkupTable.Thead>\r
          <MarkupTable.Tr>\r
            <MarkupTable.Th>Имя</MarkupTable.Th>\r
            <MarkupTable.Th>Город</MarkupTable.Th>\r
            <MarkupTable.Th align="end">Сумма</MarkupTable.Th>\r
          </MarkupTable.Tr>\r
        </MarkupTable.Thead>\r
        <MarkupTable.Tbody>\r
          <MarkupTable.Tr bg="surface" c="primary">\r
            <MarkupTable.Td>Бета</MarkupTable.Td>\r
            <MarkupTable.Td>Казань</MarkupTable.Td>\r
            <MarkupTable.Td align="end" bg="primary" c="surface">\r
              80\r
            </MarkupTable.Td>\r
          </MarkupTable.Tr>\r
        </MarkupTable.Tbody>\r
      </MarkupTable.Table>\r
    </MarkupTable>
}`,
      ...(O = (A = k.parameters) == null ? void 0 : A.docs) == null ? void 0 : O.source
    }
  }
};
export {
  n as Basic,
  o as Borders,
  k as Colors,
  d as Dense,
  p as Minimal,
  b as Sizes,
  s as Titles,
  Q as __namedExportsOrder,
  P as default
};
