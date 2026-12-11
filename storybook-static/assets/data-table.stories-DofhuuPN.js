import{j as e,r as b,u as D}from"./iframe-BRw8iBto.js";import{R as ua,i as ta}from"./docsFragments-DAyb0K_R.js";import{B as g}from"./button-COFhTUNQ.js";import{D as a,I as oa}from"./data-table-CsLh5P6z.js";import{M as ra}from"./main-DaFXR8IA.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./markup-table-pCK4rhJw.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const s=[{region:"Европа",category:"Электроника",status:"active",name:"Телефон A",amount:120},{region:"Европа",category:"Электроника",status:"draft",name:"Планшет X",amount:210},{region:"Европа",category:"Одежда",status:"archived",name:"Шарф",amount:12},{region:"Азия",category:"Электроника",status:"active",name:"Ноутбук Pro",amount:890},{region:"Азия",category:"Мебель",status:"active",name:"Стул",amount:65},{region:"Америка",category:"Одежда",status:"draft",name:"Футболка",amount:25}],H=[{department:"Разработка",employee:"Иванов А.",role:"Team Lead",salary:185e3},{department:"Разработка",employee:"Петров Б.",role:"Middle",salary:145e3},{department:"Маркетинг",employee:"Новикова Е.",role:"Head",salary:156e3},{department:"Продажи",employee:"Морозов К.",role:"Manager",salary:112e3}],la=[{warehouse:"Склад A",zone:"Z-1",product:"Ноутбук Pro",sku:"NB-PRO",qty:12,items:[{product:"RAM 16GB",sku:"RAM-16",qty:12},{product:"SSD 512GB",sku:"SSD-512",qty:12}]},{warehouse:"Склад A",zone:"Z-2",product:"Клавиатура",sku:"KB-01",qty:24,items:[]},{warehouse:"Склад B",zone:"Z-1",product:"Стул офисный",sku:"CHR-01",qty:15,items:[{product:"Подлокотники",sku:"ARM-01",qty:15}]}],c=[{id:1,name:"Анна К.",role:"Менеджер"},{id:2,name:"Борис Л.",role:"Разработчик"},{id:3,name:"Вера М.",role:"Аналитик"}],ea=[{name:"Болт M8",qty:120},{name:"Гайка M8",qty:340},{name:"Шайба 8",qty:500}],p=[{position:6,mass:12.011,symbol:"C",name:"Carbon",group:[{position:8,mass:15.999,symbol:"O",name:"Oxygen"},{position:7,mass:14.007,symbol:"N",name:"Nitrogen"}]},{position:7,mass:14.007,symbol:"N",name:"Nitrogen",group:[{position:6,mass:12.011,symbol:"C",name:"Carbon"}]},{position:39,mass:88.906,symbol:"Y",name:"Yttrium"}];function i({title:t,description:u,children:o}){const{colors:r}=D();return e.jsxs("section",{style:{width:"100%",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,color:r.textPrimary},children:t}),u?e.jsx("p",{style:{margin:"4px 0 0",color:r.textSecondary},children:u}):null]}),o]})}function U({children:t}){return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:32,width:"100%"},children:t})}function na({status:t}){const{colors:u}=D(),o=t==="active"?u.success:t==="draft"?u.warning:u.textMuted;return e.jsx("span",{style:{color:o},children:t})}function aa(t,u,o,r,n){const d=u.field??"";return e.jsx("div",{onKeyDown:l=>{l.key==="Enter"&&r()},children:e.jsx(oa,{"aria-label":String(u.header??d),type:n?"number":"text",defaultValue:String(t[d]??""),onChange:l=>o(n?Number(l.target.value):l.target.value)})})}function h(t,u,o,r){return aa(t,u,o,r,u.field==="position"||u.field==="mass")}function K(t,u,o,r){return aa(t,u,o,r,u.field==="qty")}function ia({node:t,actions:u,beginEdit:o,editingRow:r,saveEdit:n}){const{colors:d}=D();return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[e.jsxs("span",{style:{color:d.textSecondary},children:["#",t.data.id]}),u.map(l=>r&&l.edit?e.jsx(g,{type:"button",variant:"text",onClick:m=>{m.stopPropagation(),n==null||n()},children:"Сохранить"},"save"):e.jsx(g,{type:"button",variant:"text",onClick:m=>{var N;if(m.stopPropagation(),l.edit){o==null||o(t);return}(N=l.onClick)==null||N.call(l,t.data,t)},children:l.label},l.id)),r&&!u.some(l=>l.edit)?e.jsx(g,{type:"button",variant:"text",onClick:l=>{l.stopPropagation(),n==null||n()},children:"Сохранить"}):null]})}function L(t,u,o){return e.jsx("input",{"aria-label":`edit-${u.field}`,value:String(t[u.field]??""),onChange:r=>o(r.target.value)})}function _(){const[t,u]=b.useState(c),o=b.useMemo(()=>[{id:"edit",label:"Изменить",edit:!0},{id:"delete",label:"Удалить",onClick:(r,n)=>{u(d=>d.filter((l,m)=>m!==Number(n.index)))}}],[]);return{rows:t,rowActions:o}}const Ra={title:"Design System/DataTable",component:a,tags:["autodocs"],decorators:[t=>e.jsx(ra,{style:{padding:24},children:e.jsx(t,{})})],argTypes:{data:{description:"Строки или функция загрузки страницы.",control:!1},children:{description:"Колонки DataTable.Column.",control:!1},noDataText:{description:"Текст пустого состояния."},loading:{description:"Показать строку загрузки."},error:{description:"Сообщение об ошибке вместо строк.",control:!1},limit:{description:"Начальный размер страницы."},limits:{description:"Варианты размера страницы."},page:{description:"Номер страницы с 1."},storage:{description:"Ключ localStorage. Состояния колонок, фильтров, сортировки, ширин и выбора пишутся с префиксом ключа."},breakpoint:{description:"Порог карточек: xs, s, m, l, xl или CSS-длина. Ниже порога таблица становится карточками."},selectable:{description:"Колонка выбора: start или end.",options:["start","end"],control:"radio"},groupKeys:{description:"Ключи группировки строк. Если не задан, берутся колонки с grouped."},groupLayout:{description:"Legacy-раскладка. Канон: только grouped — та же таблица; group — вложенная таблица; group+grouped — группировка + вложенная таблица."},groupAt:{description:"Кнопка раскрытия группы в ячейке колонки уровня: start или end.",options:["start","end"],control:"radio"},editMode:{description:"Редактирование ячейки или строки; вход по двойному клику.",options:["cell","row"],control:"radio"},multiSort:{description:"Клик по заголовкам добавляет поле в цепочку сортировки (без Shift)."},onRow:{description:"События строки: onClick, onDoubleClick, onMouseEnter, onMouseLeave, onContextMenu.",control:!1},rowActions:{description:"Действия строки (редактирование, удаление и т.п.).",control:!1},rowActionsPanel:{description:"Свой блок вместо кнопок действий.",control:!1},rowActionsOnHover:{description:"Панель при наведении, если нет колонки actions. По умолчанию true при rowActions без actions-колонки."},rowActionsAt:{description:"Сторона hover-слота или выравнивания actions-колонки (fallback для actionsAt).",options:["start","end"],control:"radio"},withExcelExport:{description:"Кнопка скачивания CSV."},markup:{control:!1,description:"Оформление MarkupTable: size, striped, hover, dense, borders, rowBorder, colBorder, border, showTitle, layout, stickyHeader."}},parameters:{docs:{description:{component:`
Таблица данных: колонки через \`DataTable.Column\`, сортировка, фильтр, страницы, выбор строк, группы заголовков, группировка строк, действия строки и карточки по \`breakpoint\`.

**group / grouped:** только \`grouped\` — та же таблица, смещение в колонке уровня; только \`group\` — вложенная таблица из \`field\` с колонками родителя; \`group\`+\`grouped\` — группировка + вложенная таблица.

${ua}

${ta("DataTable","Main")}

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
        `}}}},C={name:"Базовая таблица",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows.slice(0, 5)} storage="storybook.table.basic" withPagination={false}>
  <DataTable.Column field="name" header="Название" sortable resizable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`}}},render:()=>e.jsxs(a,{data:s.slice(0,5),storage:"storybook.table.basic",withPagination:!1,children:[e.jsx(a.Column,{field:"name",header:"Название",sortable:!0,resizable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})},f={name:"Минимальный",args:{data:[{name:"Альфа"}]},parameters:{docs:{source:{code:`<DataTable data={[{ name: "Альфа" }]}>
  <DataTable.Column field="name" header="Название" />
</DataTable>`}}},render:()=>e.jsx(a,{data:[{name:"Альфа"}],children:e.jsx(a.Column,{field:"name",header:"Название"})})},T={name:"Группировка колонок",args:{data:p},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.group-columns" limit={50}>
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
</DataTable>`}}},render:()=>e.jsx(i,{title:"Группировка колонок",children:e.jsxs(a,{data:p,storage:"storybook.table.group-columns",limit:50,children:[e.jsxs(a.Column,{field:".groupMeta",header:"Group",align:"center",draggable:!0,children:[e.jsx(a.Column,{group:!0,field:"group"}),e.jsx(a.Column,{draggable:!0,field:"position",header:"Element position"}),e.jsx(a.Column,{draggable:!0,field:"name",header:"Element name"})]}),e.jsxs(a.Column,{field:".symbolMeta",header:"Symbol",align:"center",draggable:!0,children:[e.jsx(a.Column,{field:".symbol1",header:"Symbol 1",align:"center"}),e.jsx(a.Column,{field:".symbol2",header:"Symbol 2",align:"center"})]}),e.jsx(a.Column,{draggable:!0,field:"mass",header:"Atomic mass"})]})})},y={name:"Группа строк",args:{data:p},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.group-rows" limit={50}>
  <DataTable.Column group field="group" />
  <DataTable.Column resizable draggable field="position" header="Element position" />
  <DataTable.Column draggable resizable field="name" header="Element name" />
  <DataTable.Column draggable resizable toggleable field="symbol" header="Symbol" />
  <DataTable.Column draggable resizable toggleable field="mass" header="Atomic mass" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Группа",description:"Только group: данные из ячейки field, раскрытие — вложенная таблица с колонками родителя.",children:e.jsxs(a,{data:p,storage:"storybook.table.group-rows",limit:50,children:[e.jsx(a.Column,{group:!0,field:"group"}),e.jsx(a.Column,{resizable:!0,draggable:!0,field:"position",header:"Element position"}),e.jsx(a.Column,{draggable:!0,resizable:!0,field:"name",header:"Element name"}),e.jsx(a.Column,{draggable:!0,resizable:!0,toggleable:!0,field:"symbol",header:"Symbol"}),e.jsx(a.Column,{draggable:!0,resizable:!0,toggleable:!0,field:"mass",header:"Atomic mass"})]})})},w={name:"Мульти-группировка",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.multi-group" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"3 уровня: region, category, status",description:"Только grouped: та же таблица; матрица отступов по колонкам (level1: 1 0 0…, level2: 2 1 0…).",children:e.jsxs(a,{data:s,storage:"storybook.table.multi-group",limit:50,children:[e.jsx(a.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.Column,{field:"status",grouped:!0,header:"Статус"}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})}),e.jsx(i,{title:'3 уровня с groupAt="end"',children:e.jsxs(a,{data:s,storage:"storybook.table.multi-group-end",limit:50,groupAt:"end",children:[e.jsx(a.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.Column,{field:"status",grouped:!0,header:"Статус"}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})})]})},A={name:"group + grouped",args:{data:H},parameters:{docs:{source:{code:`<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-unified" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"group + grouped — одна колонка",description:"grouped формирует узлы; group задаёт presentation — вложенная таблица с колонками родителя.",children:e.jsxs(a,{data:H,groupAt:"start",storage:"storybook.table.group-grouped-unified",limit:50,children:[e.jsx(a.Column,{field:"department",group:!0,grouped:!0,header:"Отдел"}),e.jsx(a.Column,{field:"employee",header:"Сотрудник",sortable:!0}),e.jsx(a.Column,{field:"role",header:"Должность"}),e.jsx(a.Column,{field:"salary",header:"Зарплата",sortable:!0,align:"right"})]})}),e.jsx(i,{title:"group и grouped — разные колонки",description:"Независимо: warehouse/zone — inline grouped; items — вложенная таблица из ячейки.",children:e.jsxs(a,{data:la,groupAt:"start",storage:"storybook.table.group-grouped-combined",limit:50,children:[e.jsx(a.Column,{field:"items",group:!0,header:"Комплектация"}),e.jsx(a.Column,{field:"warehouse",grouped:!0,header:"Склад"}),e.jsx(a.Column,{field:"zone",grouped:!0,header:"Зона"}),e.jsx(a.Column,{field:"product",header:"Товар",sortable:!0}),e.jsx(a.Column,{field:"sku",header:"SKU"}),e.jsx(a.Column,{field:"qty",header:"Кол-во",sortable:!0,align:"right"})]})})]})},x={name:"Мульти-сортировка",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} multiSort storage="storybook.table.multi-sort" limit={50}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="category" header="Категория" sortable />
  <DataTable.Column field="status" header="Статус" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Мульти-сортировка",description:"Клик по заголовкам по очереди добавляет поля в цепочку сортировки.",children:e.jsxs(a,{data:s,multiSort:!0,storage:"storybook.table.multi-sort",limit:50,children:[e.jsx(a.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.Column,{field:"category",header:"Категория",sortable:!0}),e.jsx(a.Column,{field:"status",header:"Статус",sortable:!0}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})})};function sa(){const[t,u]=b.useState(p);return e.jsxs(a,{data:t,editMode:"row",breakpoint:"s",groupAt:"start",storage:"storybook.table.edit",onRowEditComplete:(o,r)=>u(n=>n.map((d,l)=>l===r?o:d)),children:[e.jsx(a.Column,{field:"group",group:!0,header:""}),e.jsx(a.Column,{resizable:!0,editor:h,sortable:!0,field:"position",header:"Element position"}),e.jsx(a.Column,{resizable:!0,editor:h,sortable:!0,field:"name",header:"Element name"}),e.jsx(a.Column,{resizable:!0,editor:h,field:"symbol",header:"Symbol"}),e.jsx(a.Column,{resizable:!0,editor:h,field:"mass",header:"Atomic mass"})]})}const E={name:"Редактирование строк",args:{data:p},parameters:{docs:{source:{code:`<DataTable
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
</DataTable>`}}},render:()=>e.jsx(i,{title:"Редактирование строк и вложенная группа",description:"Двойной клик по строке открывает редактор; «Сохранить» в панели действий при наведении (или заменяет «Изменить»).",children:e.jsx(sa,{})})};function da(){const{rows:t,rowActions:u}=_();return e.jsxs(a,{data:t,rowActions:u,rowActionsPanel:ia,rowActionsAt:"end",selectable:"start",storage:"storybook.table.row-actions-hover",limit:50,children:[e.jsx(a.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.Column,{field:"role",header:"Роль"})]})}function ma(){const{rows:t,rowActions:u}=_();return e.jsxs(a,{data:t,rowActions:u,rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-column",limit:50,children:[e.jsx(a.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.Column,{field:"role",header:"Роль"}),e.jsx(a.Column,{field:"_actions",actions:!0,actionsAt:"end",header:"",width:160})]})}function ba(){const[t,u]=b.useState(c),o=b.useMemo(()=>[{id:"edit",label:"Изменить",edit:!0},{id:"delete",label:"Удалить",onClick:(r,n)=>{u(d=>d.filter((l,m)=>m!==Number(n.index)))}}],[]);return e.jsxs(a,{data:t,rowActions:o,editMode:"row",rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-edit",limit:50,onRowEditComplete:(r,n)=>u(d=>d.map((l,m)=>m===n?r:l)),children:[e.jsx(a.Column,{field:"name",header:"Имя",sortable:!0,editor:L}),e.jsx(a.Column,{field:"role",header:"Роль",editor:L}),e.jsx(a.Column,{field:"_actions",actions:!0,actionsAt:"end",header:"",width:160})]})}function ca(){const{rows:t,rowActions:u}=_();return e.jsxs(a,{data:t,rowActions:u,rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-menu",limit:50,children:[e.jsx(a.Column,{field:"_actions",align:"left",actions:!0,actionsMenu:!0,actionsAt:"start",header:"",width:48}),e.jsx(a.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.Column,{field:"role",header:"Роль"})]})}const S={name:"Действия со строкой",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} rowActions={rowActions} rowActionsPanel={ActionsPanel} rowActionsAt="end" selectable="start" storage="storybook.table.row-actions-hover" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"Панель при наведении",description:"Наведите на строку — справа появится блок действий.",children:e.jsx(da,{})}),e.jsx(i,{title:"Колонка действий",children:e.jsx(ma,{})}),e.jsx(i,{title:"Колонка с меню",children:e.jsx(ca,{})}),e.jsx(i,{title:"Изменить через rowActions",description:'Действие с edit: true и editMode="row" открывает редакторы колонок. Без editMode или editor кнопка неактивна.',children:e.jsx(ba,{})})]})},j={name:"Кастомный body",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.custom-body" limit={20}>
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="status" header="Статус" body={(item) => <StatusText status={item.status} />} />
  <DataTable.Column field="amount" header="Сумма" align="right" body={(item) => <span>{item.amount} ₽</span>} />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Кастомный body",description:"Подпись статуса и сумма через body колонки.",children:e.jsx(ga,{})})};function ga(){const{colors:t}=D();return e.jsxs(a,{data:s.slice(0,6),storage:"storybook.table.custom-body",limit:20,children:[e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"status",header:"Статус",body:u=>e.jsx(na,{status:u.status})}),e.jsx(a.Column,{field:"amount",header:"Сумма",align:"right",body:u=>e.jsxs("span",{style:{color:t.textPrimary,fontWeight:600},children:[u.amount.toLocaleString("ru-RU")," ₽"]})})]})}const k={name:"Колонки: resize, drag, toggle",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.columns" limit={15}>
  <DataTable.Column field="region" header="Регион" sortable resizable draggable toggleable />
  <DataTable.Column field="category" header="Категория" sortable resizable draggable toggleable />
  <DataTable.Column field="name" header="Название" sortable resizable draggable />
  <DataTable.Column field="amount" header="Сумма" sortable resizable draggable toggleable align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Колонки: resize, drag, toggle",children:e.jsxs(a,{data:s,storage:"storybook.table.columns",limit:15,children:[e.jsx(a.Column,{field:"region",header:"Регион",sortable:!0,resizable:!0,draggable:!0,toggleable:!0}),e.jsx(a.Column,{field:"category",header:"Категория",sortable:!0,resizable:!0,draggable:!0,toggleable:!0}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0,resizable:!0,draggable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",sortable:!0,resizable:!0,draggable:!0,toggleable:!0,align:"right"})]})})};function pa(){const{colors:t}=D(),[u,o]=b.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,width:"100%"},children:[e.jsxs("p",{style:{margin:0,color:t.textSecondary},children:["Выбрано: ",u.length?u.join(", "):"—"]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(g,{type:"button",variant:"outline",onClick:()=>o([]),children:"Сбросить"}),e.jsx(g,{type:"button",variant:"outline",onClick:()=>o(c.map((r,n)=>n)),children:"Выбрать все"})]}),e.jsxs(a,{data:c,selectable:"start",selectedRows:u,onSelectedRowsChange:o,storage:"storybook.table.controlled-select",limit:20,children:[e.jsx(a.Column,{field:"name",header:"Имя"}),e.jsx(a.Column,{field:"role",header:"Роль"})]})]})}const B={name:"Controlled selection",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} selectable="start" selectedRows={selected} onSelectedRowsChange={setSelected} storage="storybook.table.controlled-select" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Управляемый выбор",children:e.jsx(pa,{})})},R={name:"Выделение справа",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} selectable="end" storage="storybook.table.select-end" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:'selectable="end"',children:e.jsxs(a,{data:c,selectable:"end",storage:"storybook.table.select-end",limit:20,children:[e.jsx(a.Column,{field:"name",header:"Имя"}),e.jsx(a.Column,{field:"role",header:"Роль"})]})})};function Da(){const[t,u]=b.useState(ea);return e.jsxs(a,{data:t,editMode:"cell",storage:"storybook.table.cell-edit",onRowEditComplete:(o,r)=>u(n=>n.map((d,l)=>l===r?o:d)),children:[e.jsx(a.Column,{field:"name",header:"Наименование",editor:K}),e.jsx(a.Column,{field:"qty",header:"Кол-во",align:"right",editor:K})]})}const F={name:"editMode: cell",args:{data:ea},parameters:{docs:{source:{code:`<DataTable
  data={rows}
  editMode="cell"
  storage="storybook.table.cell-edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="name" header="Наименование" editor={editor} />
  <DataTable.Column field="qty" header="Кол-во" align="right" editor={editor} />
</DataTable>`}}},render:()=>e.jsx(i,{title:"editMode: cell",description:"Двойной клик по ячейке с editor открывает поле. Enter сохраняет значение.",children:e.jsx(Da,{})})},M={name:"Локальная пагинация",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} limit={5} limits={[5, 10, 20]} storage="storybook.table.pagination">
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Локальная пагинация",children:e.jsxs(a,{data:s,limit:5,limits:[5,10,20],storage:"storybook.table.pagination",children:[e.jsx(a.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",align:"right",sortable:!0})]})})},G={name:"groupAt: end",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} groupAt="end" storage="storybook.table.group-at-end" limit={20}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"groupAt: end",children:e.jsxs(a,{data:s.slice(0,5),groupAt:"end",storage:"storybook.table.group-at-end",limit:20,children:[e.jsx(a.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.Column,{field:"name",header:"Название"}),e.jsx(a.Column,{field:"amount",header:"Сумма",align:"right"})]})})};function ha(){const{rows:t,rowActions:u}=_();return e.jsxs(a,{data:t,rowActions:u,rowActionsAt:"start",storage:"storybook.table.hover-start",limit:20,children:[e.jsx(a.Column,{field:"name",header:"Имя"}),e.jsx(a.Column,{field:"role",header:"Роль"})]})}const z={name:"Действия слева",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} rowActions={rowActions} rowActionsAt="start" storage="storybook.table.hover-start" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:'rowActionsAt="start"',children:e.jsx(ha,{})})};function Ca(){const[t,u]=b.useState("empty");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,width:"100%"},children:[e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(g,{type:"button",variant:t==="empty"?"filled":"outline",onClick:()=>u("empty"),children:"empty"}),e.jsx(g,{type:"button",variant:t==="loading"?"filled":"outline",onClick:()=>u("loading"),children:"loading"}),e.jsx(g,{type:"button",variant:t==="error"?"filled":"outline",onClick:()=>u("error"),children:"error"})]}),e.jsxs(a,{data:[],loading:t==="loading",error:t==="error"?"Не удалось загрузить данные":void 0,noDataText:"Нет записей для отображения",withPagination:!1,storage:"storybook.table.states",children:[e.jsx(a.Column,{field:"name",header:"Название"}),e.jsx(a.Column,{field:"amount",header:"Сумма"})]})]})}const v={name:"Состояния: empty, loading, error",args:{data:[]},parameters:{docs:{source:{code:`<DataTable
  data={[]}
  loading={state === "loading"}
  error={state === "error" ? "Не удалось загрузить данные" : undefined}
  noDataText="Нет записей для отображения"
  withPagination={false}
  storage="storybook.table.states"
>
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Состояния",children:e.jsx(Ca,{})})},P={name:"Карточки",args:{data:H},parameters:{docs:{source:{code:`<DataTable data={rows} breakpoint="m" storage="storybook.table.breakpoint" limit={20}>
  <DataTable.Column field="department" header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" />
  <DataTable.Column field="salary" header="Зарплата" align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Карточки по breakpoint",description:"Ниже порога m таблица переключается в карточки.",children:e.jsxs(a,{data:H,breakpoint:"m",storage:"storybook.table.breakpoint",limit:20,children:[e.jsx(a.Column,{field:"department",header:"Отдел"}),e.jsx(a.Column,{field:"employee",header:"Сотрудник"}),e.jsx(a.Column,{field:"salary",header:"Зарплата",align:"right"})]})})},q={name:"Загрузка",args:{data:[]},parameters:{docs:{source:{code:`<DataTable data={[]} loading withPagination={false} storage="storybook.table.loading">
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`}}},render:()=>e.jsxs(a,{data:[],loading:!0,withPagination:!1,storage:"storybook.table.loading",children:[e.jsx(a.Column,{field:"name",header:"Название"}),e.jsx(a.Column,{field:"amount",header:"Сумма"})]})};function fa(){const t=b.useMemo(()=>async({limit:u,page:o})=>{await new Promise(n=>setTimeout(n,200));const r=(o-1)*u;return{data:s.slice(r,r+u),next:r+u<s.length?o+1:"",total:s.length}},[]);return e.jsx(i,{title:"Загрузка страницы",children:e.jsxs(a,{data:t,storage:"storybook.table.fetch",limit:5,limits:[5,10],children:[e.jsx(a.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.Column,{field:"amount",header:"Сумма",align:"right",sortable:!0})]})})}const O={name:"Async fetch",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={fetcher} storage="storybook.table.fetch" limit={5} limits={[5, 10]}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`}}},render:()=>e.jsx(fa,{})},Fa=["Basic","Minimal","GroupColumns","GroupRows","MultiGrouped","GroupAndGrouped","MultiSort","RowEdit","RowActions","CustomBody","ColumnFeatures","ControlledSelection","SelectableEnd","CellEdit","WithPagination","GroupAtEnd","RowActionsAtStart","States","Breakpoint","Loading","AsyncFetch"];var I,W,Z;C.parameters={...C.parameters,docs:{...(I=C.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(Z=(W=C.parameters)==null?void 0:W.docs)==null?void 0:Z.source}}};var $,V,Y;f.parameters={...f.parameters,docs:{...($=f.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(Y=(V=f.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var X,J,Q;T.parameters={...T.parameters,docs:{...(X=T.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(Q=(J=T.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var ee,ae,ue;y.parameters={...y.parameters,docs:{...(ee=y.parameters)==null?void 0:ee.docs,source:{originalSource:`{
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
}`,...(ue=(ae=y.parameters)==null?void 0:ae.docs)==null?void 0:ue.source}}};var te,oe,re;w.parameters={...w.parameters,docs:{...(te=w.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(re=(oe=w.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var le,ne,ie;A.parameters={...A.parameters,docs:{...(le=A.parameters)==null?void 0:le.docs,source:{originalSource:`{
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
}`,...(ie=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var se,de,me;x.parameters={...x.parameters,docs:{...(se=x.parameters)==null?void 0:se.docs,source:{originalSource:`{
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
}`,...(me=(de=x.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var be,ce,ge;E.parameters={...E.parameters,docs:{...(be=E.parameters)==null?void 0:be.docs,source:{originalSource:`{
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
}`,...(ge=(ce=E.parameters)==null?void 0:ce.docs)==null?void 0:ge.source}}};var pe,De,he;S.parameters={...S.parameters,docs:{...(pe=S.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(he=(De=S.parameters)==null?void 0:De.docs)==null?void 0:he.source}}};var Ce,fe,Te;j.parameters={...j.parameters,docs:{...(Ce=j.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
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
}`,...(Te=(fe=j.parameters)==null?void 0:fe.docs)==null?void 0:Te.source}}};var ye,we,Ae;k.parameters={...k.parameters,docs:{...(ye=k.parameters)==null?void 0:ye.docs,source:{originalSource:`{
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
}`,...(Ae=(we=k.parameters)==null?void 0:we.docs)==null?void 0:Ae.source}}};var xe,Ee,Se;B.parameters={...B.parameters,docs:{...(xe=B.parameters)==null?void 0:xe.docs,source:{originalSource:`{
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
}`,...(Se=(Ee=B.parameters)==null?void 0:Ee.docs)==null?void 0:Se.source}}};var je,ke,Be;R.parameters={...R.parameters,docs:{...(je=R.parameters)==null?void 0:je.docs,source:{originalSource:`{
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
}`,...(Be=(ke=R.parameters)==null?void 0:ke.docs)==null?void 0:Be.source}}};var Re,Fe,Me;F.parameters={...F.parameters,docs:{...(Re=F.parameters)==null?void 0:Re.docs,source:{originalSource:`{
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
}`,...(Me=(Fe=F.parameters)==null?void 0:Fe.docs)==null?void 0:Me.source}}};var Ge,ze,ve;M.parameters={...M.parameters,docs:{...(Ge=M.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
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
}`,...(ve=(ze=M.parameters)==null?void 0:ze.docs)==null?void 0:ve.source}}};var Pe,qe,Oe;G.parameters={...G.parameters,docs:{...(Pe=G.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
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
}`,...(Oe=(qe=G.parameters)==null?void 0:qe.docs)==null?void 0:Oe.source}}};var He,_e,Ue;z.parameters={...z.parameters,docs:{...(He=z.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Ue=(_e=z.parameters)==null?void 0:_e.docs)==null?void 0:Ue.source}}};var Ne,Ke,Le;v.parameters={...v.parameters,docs:{...(Ne=v.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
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
}`,...(Le=(Ke=v.parameters)==null?void 0:Ke.docs)==null?void 0:Le.source}}};var Ie,We,Ze;P.parameters={...P.parameters,docs:{...(Ie=P.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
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
}`,...(Ze=(We=P.parameters)==null?void 0:We.docs)==null?void 0:Ze.source}}};var $e,Ve,Ye;q.parameters={...q.parameters,docs:{...($e=q.parameters)==null?void 0:$e.docs,source:{originalSource:`{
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
}`,...(Ye=(Ve=q.parameters)==null?void 0:Ve.docs)==null?void 0:Ye.source}}};var Xe,Je,Qe;O.parameters={...O.parameters,docs:{...(Xe=O.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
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
}`,...(Qe=(Je=O.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};export{O as AsyncFetch,C as Basic,P as Breakpoint,F as CellEdit,k as ColumnFeatures,B as ControlledSelection,j as CustomBody,A as GroupAndGrouped,G as GroupAtEnd,T as GroupColumns,y as GroupRows,q as Loading,f as Minimal,w as MultiGrouped,x as MultiSort,S as RowActions,z as RowActionsAtStart,E as RowEdit,R as SelectableEnd,v as States,M as WithPagination,Fa as __namedExportsOrder,Ra as default};
