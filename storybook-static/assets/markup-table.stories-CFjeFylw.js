import{j as r}from"./iframe-BRw8iBto.js";import{R as Z,i as $}from"./docsFragments-DAyb0K_R.js";import{M as e}from"./markup-table-pCK4rhJw.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";const N=["xs","s","m","l","xl"],q=["none","rows","columns","all"];function u({caption:a,size:A,striped:R,hover:O,dense:I,borders:_,border:H,showTitle:T}){return r.jsx(e,{size:A,striped:R,hover:O,dense:I,borders:_,border:H,showTitle:T,children:r.jsxs(e.Table,{children:[a?r.jsx(e.Caption,{children:a}):null,r.jsx(e.Thead,{children:r.jsxs(e.Tr,{children:[r.jsx(e.Th,{children:"Имя"}),r.jsx(e.Th,{children:"Город"}),r.jsx(e.Th,{align:"end",children:"Сумма"})]})}),r.jsxs(e.Tbody,{children:[r.jsxs(e.Tr,{children:[r.jsxs(e.Td,{children:[T?r.jsx(e.CellTitle,{children:"Имя"}):null,"Альфа"]}),r.jsxs(e.Td,{children:[T?r.jsx(e.CellTitle,{children:"Город"}):null,"Москва"]}),r.jsxs(e.Td,{align:"end",children:[T?r.jsx(e.CellTitle,{children:"Сумма"}):null,"120"]})]}),r.jsxs(e.Tr,{children:[r.jsx(e.Td,{children:"Бета"}),r.jsx(e.Td,{children:"Казань"}),r.jsx(e.Td,{align:"end",children:"80"})]})]})]})})}const Q={title:"Design System/MarkupTable",component:e,tags:["autodocs"],parameters:{docs:{description:{component:`
Семантическая разметка таблицы: размер, границы, зебра, hover и цвет ячеек. Записи, сортировка и фильтры остаются в DataTable.

${Z}

${$("MarkupTable")}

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
        `}}},argTypes:{size:{description:"Шкала xs, s, m (по умолчанию), l, xl. Меняет padding и font через data-dmc-size.",control:"select",options:["xs","s","m","l","xl"]},striped:{description:"Зебра: чётные строки тела чуть темнее поверхности."},hover:{description:"Подсветка строки тела при наведении."},dense:{description:"Меньший вертикальный padding ячеек."},borders:{description:"Краткая форма границ, если rowBorder, colBorder и border не заданы: none, rows, columns, all.",control:"select",options:["none","rows","columns","all"]},rowBorder:{description:"Линия между строками. Если задан, перекрывает borders."},colBorder:{description:"Линия между колонками. Если задан, перекрывает borders."},border:{description:"Внешняя рамка таблицы. Если задан, перекрывает borders."},showTitle:{description:"Показывает MarkupTable.CellTitle внутри ячеек."},layout:{description:"CSS table-layout: fixed (по умолчанию) или auto.",control:"select",options:["fixed","auto"]},stickyHeader:{description:"Липкая шапка. true или { top: number } в пикселях."},style:{control:!1,description:"Inline-стиль корня, перекрывает CSS."}}},l={name:"Базовая",parameters:{docs:{source:{code:`<MarkupTable striped hover borders="rows">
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
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"Сотрудники",striped:!0,hover:!0,borders:"rows"})},n={name:"Минимальный",parameters:{docs:{source:{code:`<MarkupTable>
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr>
        <MarkupTable.Td>Ячейка</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(e,{children:r.jsx(e.Table,{children:r.jsx(e.Tbody,{children:r.jsx(e.Tr,{children:r.jsx(e.Td,{children:"Ячейка"})})})})})},p={name:"Размеры",parameters:{docs:{source:{code:`<MarkupTable size="xs" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="s" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="m" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="l" striped hover borders="rows">{/* … */}</MarkupTable>
<MarkupTable size="xl" striped hover borders="rows">{/* … */}</MarkupTable>`}}},render:()=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:24},children:N.map(a=>r.jsx(u,{caption:a,size:a,striped:!0,hover:!0,borders:"rows"},a))})},s={name:"Границы",parameters:{docs:{source:{code:`<MarkupTable borders="none">{/* … */}</MarkupTable>
<MarkupTable borders="rows">{/* … */}</MarkupTable>
<MarkupTable borders="columns">{/* … */}</MarkupTable>
<MarkupTable borders="all">{/* … */}</MarkupTable>
<MarkupTable borders="none" border>{/* внешняя рамка */}</MarkupTable>`}}},render:()=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[q.map(a=>r.jsx(u,{caption:a,borders:a},a)),r.jsx(u,{caption:"border",borders:"none",border:!0})]})},b={name:"Плотная",parameters:{docs:{source:{code:`<MarkupTable dense striped hover borders="rows">
  <MarkupTable.Table>{/* … */}</MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"dense",dense:!0,striped:!0,hover:!0,borders:"rows"})},o={name:"Подписи ячеек",parameters:{docs:{source:{code:`<MarkupTable showTitle borders="rows">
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
</MarkupTable>`}}},render:()=>r.jsx(u,{caption:"showTitle",showTitle:!0,borders:"rows"})},d={name:"Цвет",parameters:{docs:{source:{code:`<MarkupTable borders="rows">
  <MarkupTable.Table>
    <MarkupTable.Tbody>
      <MarkupTable.Tr bg="surface" c="primary">
        <MarkupTable.Td>Бета</MarkupTable.Td>
        <MarkupTable.Td align="end" bg="primary" c="surface">80</MarkupTable.Td>
      </MarkupTable.Tr>
    </MarkupTable.Tbody>
  </MarkupTable.Table>
</MarkupTable>`}}},render:()=>r.jsx(e,{borders:"rows",children:r.jsxs(e.Table,{children:[r.jsx(e.Caption,{children:"Цвет строки и ячейки"}),r.jsx(e.Thead,{children:r.jsxs(e.Tr,{children:[r.jsx(e.Th,{children:"Имя"}),r.jsx(e.Th,{children:"Город"}),r.jsx(e.Th,{align:"end",children:"Сумма"})]})}),r.jsx(e.Tbody,{children:r.jsxs(e.Tr,{bg:"surface",c:"primary",children:[r.jsx(e.Td,{children:"Бета"}),r.jsx(e.Td,{children:"Казань"}),r.jsx(e.Td,{align:"end",bg:"primary",c:"surface",children:"80"})]})})]})})},U=["Basic","Minimal","Sizes","Borders","Dense","Titles","Colors"];var k,M,i;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(i=(M=l.parameters)==null?void 0:M.docs)==null?void 0:i.source}}};var c,t,h;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(t=n.parameters)==null?void 0:t.docs)==null?void 0:h.source}}};var m,x,y;p.parameters={...p.parameters,docs:{...(m=p.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(y=(x=p.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var j,C,w;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(w=(C=s.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var g,v,S;b.parameters={...b.parameters,docs:{...(g=b.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(S=(v=b.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var f,B,D;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(D=(B=o.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var z,E,F;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(F=(E=d.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};export{l as Basic,s as Borders,d as Colors,b as Dense,n as Minimal,p as Sizes,o as Titles,U as __namedExportsOrder,Q as default};
