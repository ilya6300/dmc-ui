"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const r=require("react/jsx-runtime"),k=require("./docsFragments-DUSjBI43.cjs"),e=require("./markup-table-CcOq4tQb.cjs"),Z=["xs","s","m","l","xl"],$=["none","rows","columns","all"];function u({caption:a,size:O,striped:R,hover:_,dense:q,borders:I,border:H,showTitle:d}){return r.jsx(e.MarkupTable,{size:O,striped:R,hover:_,dense:q,borders:I,border:H,showTitle:d,children:r.jsxs(e.MarkupTable.Table,{children:[a?r.jsx(e.MarkupTable.Caption,{children:a}):null,r.jsx(e.MarkupTable.Thead,{children:r.jsxs(e.MarkupTable.Tr,{children:[r.jsx(e.MarkupTable.Th,{children:"Имя"}),r.jsx(e.MarkupTable.Th,{children:"Город"}),r.jsx(e.MarkupTable.Th,{align:"end",children:"Сумма"})]})}),r.jsxs(e.MarkupTable.Tbody,{children:[r.jsxs(e.MarkupTable.Tr,{children:[r.jsxs(e.MarkupTable.Td,{children:[d?r.jsx(e.MarkupTable.CellTitle,{children:"Имя"}):null,"Альфа"]}),r.jsxs(e.MarkupTable.Td,{children:[d?r.jsx(e.MarkupTable.CellTitle,{children:"Город"}):null,"Москва"]}),r.jsxs(e.MarkupTable.Td,{align:"end",children:[d?r.jsx(e.MarkupTable.CellTitle,{children:"Сумма"}):null,"120"]})]}),r.jsxs(e.MarkupTable.Tr,{children:[r.jsx(e.MarkupTable.Td,{children:"Бета"}),r.jsx(e.MarkupTable.Td,{children:"Казань"}),r.jsx(e.MarkupTable.Td,{align:"end",children:"80"})]})]})]})})}const N={title:"Design System/MarkupTable",component:e.MarkupTable,tags:["autodocs"],parameters:{docs:{description:{component:`
Семантическая разметка таблицы: размер, границы, зебра, hover и цвет ячеек. Записи, сортировка и фильтры остаются в DataTable.

${k.ROOT_NOTE}

${k.importBlock("MarkupTable")}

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
        `}}},argTypes:{size:{description:"Шкала xs, s, m (по умолчанию), l, xl. Меняет padding и font через data-dmc-size.",control:"select",options:["xs","s","m","l","xl"]},striped:{description:"Зебра: чётные строки тела чуть темнее поверхности."},hover:{description:"Подсветка строки тела при наведении."},dense:{description:"Меньший вертикальный padding ячеек."},borders:{description:"Краткая форма границ, если rowBorder, colBorder и border не заданы: none, rows, columns, all.",control:"select",options:["none","rows","columns","all"]},rowBorder:{description:"Линия между строками. Если задан, перекрывает borders."},colBorder:{description:"Линия между колонками. Если задан, перекрывает borders."},border:{description:"Внешняя рамка таблицы. Если задан, перекрывает borders."},showTitle:{description:"Показывает MarkupTable.CellTitle внутри ячеек."},layout:{description:"CSS table-layout: fixed (по умолчанию) или auto.",control:"select",options:["fixed","auto"]},stickyHeader:{description:"Липкая шапка. true или { top: number } в пикселях."},style:{control:!1,description:"Inline-стиль корня, перекрывает CSS."}}},T={name:"Базовая",parameters:{docs:{source:{code:`<MarkupTable striped hover borders="rows">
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
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"Сотрудники",striped:!0,hover:!0,borders:"rows"})},l={name:"Минимальный",parameters:{docs:{source:{code:`<MarkupTable>
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Ячейка</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(e.MarkupTable,{children:r.jsx(e.MarkupTable.Table,{children:r.jsx(e.MarkupTable.Tbody,{children:r.jsx(e.MarkupTable.Tr,{children:r.jsx(e.MarkupTable.Td,{children:"Ячейка"})})})})})},p={name:"Размеры",parameters:{docs:{source:{code:`<MarkupTable size="xs" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="s" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="m" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="l" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="xl" striped hover borders="rows">{/* … */}</MarkupTable>`}}},render:()=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:24},children:Z.map(a=>r.jsx(u,{caption:a,size:a,striped:!0,hover:!0,borders:"rows"},a))})},b={name:"Границы",parameters:{docs:{source:{code:`<MarkupTable borders="none">{/* … */}</MarkupTable>
<MarkupTable borders="rows">{/* … */}</MarkupTable>
<MarkupTable borders="columns">{/* … */}</MarkupTable>
<MarkupTable borders="all">{/* … */}</MarkupTable>
<MarkupTable borders="none" border>{/* внешняя рамка */}</MarkupTable>`}}},render:()=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[$.map(a=>r.jsx(u,{caption:a,borders:a},a)),r.jsx(u,{caption:"border",borders:"none",border:!0})]})},n={name:"Плотная",parameters:{docs:{source:{code:`<MarkupTable dense striped hover borders="rows">
  <MarkupTable.Table>{/* … */}</MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"dense",dense:!0,striped:!0,hover:!0,borders:"rows"})},s={name:"Подписи ячеек",parameters:{docs:{source:{code:`<MarkupTable showTitle borders="rows">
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
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"showTitle",showTitle:!0,borders:"rows"})},o={name:"Цвет",parameters:{docs:{source:{code:`<MarkupTable borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr bg="surface" c="primary">
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td align="end" bg="primary" c="surface">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(e.MarkupTable,{borders:"rows",children:r.jsxs(e.MarkupTable.Table,{children:[r.jsx(e.MarkupTable.Caption,{children:"Цвет строки и ячейки"}),r.jsx(e.MarkupTable.Thead,{children:r.jsxs(e.MarkupTable.Tr,{children:[r.jsx(e.MarkupTable.Th,{children:"Имя"}),r.jsx(e.MarkupTable.Th,{children:"Город"}),r.jsx(e.MarkupTable.Th,{align:"end",children:"Сумма"})]})}),r.jsx(e.MarkupTable.Tbody,{children:r.jsxs(e.MarkupTable.Tr,{bg:"surface",c:"primary",children:[r.jsx(e.MarkupTable.Td,{children:"Бета"}),r.jsx(e.MarkupTable.Td,{children:"Казань"}),r.jsx(e.MarkupTable.Td,{align:"end",bg:"primary",c:"surface",children:"80"})]})})]})})},P=["Basic","Minimal","Sizes","Borders","Dense","Titles","Colors"];var M,i,c;T.parameters={...T.parameters,docs:{...(M=T.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(c=(i=T.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var t,h,m;l.parameters={...l.parameters,docs:{...(t=l.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(m=(h=l.parameters)==null?void 0:h.docs)==null?void 0:m.source}}};var x,y,j;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(j=(y=p.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var g,C,w;b.parameters={...b.parameters,docs:{...(g=b.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(w=(C=b.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var S,v,f;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(f=(v=n.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var B,D,z;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(z=(D=s.parameters)==null?void 0:D.docs)==null?void 0:z.source}}};var E,F,A;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(A=(F=o.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};exports.Basic=T;exports.Borders=b;exports.Colors=o;exports.Dense=n;exports.Minimal=l;exports.Sizes=p;exports.Titles=s;exports.__namedExportsOrder=P;exports.default=N;
