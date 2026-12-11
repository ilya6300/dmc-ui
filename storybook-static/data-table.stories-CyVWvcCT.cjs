"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),b=require("react"),K=require("./docsFragments-DUSjBI43.cjs"),g=require("./button-BMYOaCV4.cjs"),a=require("./data-table-rTSLS4e4.cjs"),ua=require("./main-iQPjQiHr.cjs"),q=require("./iframe-Ccff-vFe.cjs"),s=[{region:"Европа",category:"Электроника",status:"active",name:"Телефон A",amount:120},{region:"Европа",category:"Электроника",status:"draft",name:"Планшет X",amount:210},{region:"Европа",category:"Одежда",status:"archived",name:"Шарф",amount:12},{region:"Азия",category:"Электроника",status:"active",name:"Ноутбук Pro",amount:890},{region:"Азия",category:"Мебель",status:"active",name:"Стул",amount:65},{region:"Америка",category:"Одежда",status:"draft",name:"Футболка",amount:25}],_=[{department:"Разработка",employee:"Иванов А.",role:"Team Lead",salary:185e3},{department:"Разработка",employee:"Петров Б.",role:"Middle",salary:145e3},{department:"Маркетинг",employee:"Новикова Е.",role:"Head",salary:156e3},{department:"Продажи",employee:"Морозов К.",role:"Manager",salary:112e3}],oa=[{warehouse:"Склад A",zone:"Z-1",product:"Ноутбук Pro",sku:"NB-PRO",qty:12,items:[{product:"RAM 16GB",sku:"RAM-16",qty:12},{product:"SSD 512GB",sku:"SSD-512",qty:12}]},{warehouse:"Склад A",zone:"Z-2",product:"Клавиатура",sku:"KB-01",qty:24,items:[]},{warehouse:"Склад B",zone:"Z-1",product:"Стул офисный",sku:"CHR-01",qty:15,items:[{product:"Подлокотники",sku:"ARM-01",qty:15}]}],c=[{id:1,name:"Анна К.",role:"Менеджер"},{id:2,name:"Борис Л.",role:"Разработчик"},{id:3,name:"Вера М.",role:"Аналитик"}],aa=[{name:"Болт M8",qty:120},{name:"Гайка M8",qty:340},{name:"Шайба 8",qty:500}],D=[{position:6,mass:12.011,symbol:"C",name:"Carbon",group:[{position:8,mass:15.999,symbol:"O",name:"Oxygen"},{position:7,mass:14.007,symbol:"N",name:"Nitrogen"}]},{position:7,mass:14.007,symbol:"N",name:"Nitrogen",group:[{position:6,mass:12.011,symbol:"C",name:"Carbon"}]},{position:39,mass:88.906,symbol:"Y",name:"Yttrium"}];function i({title:u,description:t,children:o}){const{colors:r}=q.useTheme();return e.jsxs("section",{style:{width:"100%",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,color:r.textPrimary},children:u}),t?e.jsx("p",{style:{margin:"4px 0 0",color:r.textSecondary},children:t}):null]}),o]})}function U({children:u}){return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:32,width:"100%"},children:u})}function ra({status:u}){const{colors:t}=q.useTheme(),o=u==="active"?t.success:u==="draft"?t.warning:t.textMuted;return e.jsx("span",{style:{color:o},children:u})}function ta(u,t,o,r,n){const d=t.field??"";return e.jsx("div",{onKeyDown:l=>{l.key==="Enter"&&r()},children:e.jsx(a.Input,{"aria-label":String(t.header??d),type:n?"number":"text",defaultValue:String(u[d]??""),onChange:l=>o(n?Number(l.target.value):l.target.value)})})}function O(u,t,o,r){return ta(u,t,o,r,t.field==="position"||t.field==="mass")}function L(u,t,o,r){return ta(u,t,o,r,t.field==="qty")}function la({node:u,actions:t,beginEdit:o,editingRow:r,saveEdit:n}){const{colors:d}=q.useTheme();return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[e.jsxs("span",{style:{color:d.textSecondary},children:["#",u.data.id]}),t.map(l=>r&&l.edit?e.jsx(g.Button,{type:"button",variant:"text",onClick:m=>{m.stopPropagation(),n==null||n()},children:"Сохранить"},"save"):e.jsx(g.Button,{type:"button",variant:"text",onClick:m=>{var N;if(m.stopPropagation(),l.edit){o==null||o(u);return}(N=l.onClick)==null||N.call(l,u.data,u)},children:l.label},l.id)),r&&!t.some(l=>l.edit)?e.jsx(g.Button,{type:"button",variant:"text",onClick:l=>{l.stopPropagation(),n==null||n()},children:"Сохранить"}):null]})}function W(u,t,o){return e.jsx("input",{"aria-label":`edit-${t.field}`,value:String(u[t.field]??""),onChange:r=>o(r.target.value)})}function H(){const[u,t]=b.useState(c),o=b.useMemo(()=>[{id:"edit",label:"Изменить",edit:!0},{id:"delete",label:"Удалить",onClick:(r,n)=>{t(d=>d.filter((l,m)=>m!==Number(n.index)))}}],[]);return{rows:u,rowActions:o}}const na={title:"Design System/DataTable",component:a.DataTable,tags:["autodocs"],decorators:[u=>e.jsx(ua.Main,{style:{padding:24},children:e.jsx(u,{})})],argTypes:{data:{description:"Строки или функция загрузки страницы.",control:!1},children:{description:"Колонки DataTable.Column.",control:!1},noDataText:{description:"Текст пустого состояния."},loading:{description:"Показать строку загрузки."},error:{description:"Сообщение об ошибке вместо строк.",control:!1},limit:{description:"Начальный размер страницы."},limits:{description:"Варианты размера страницы."},page:{description:"Номер страницы с 1."},storage:{description:"Ключ localStorage. Состояния колонок, фильтров, сортировки, ширин и выбора пишутся с префиксом ключа."},breakpoint:{description:"Порог карточек: xs, s, m, l, xl или CSS-длина. Ниже порога таблица становится карточками."},selectable:{description:"Колонка выбора: start или end.",options:["start","end"],control:"radio"},groupKeys:{description:"Ключи группировки строк. Если не задан, берутся колонки с grouped."},groupLayout:{description:"Legacy-раскладка. Канон: только grouped — та же таблица; group — вложенная таблица; group+grouped — группировка + вложенная таблица."},groupAt:{description:"Кнопка раскрытия группы в ячейке колонки уровня: start или end.",options:["start","end"],control:"radio"},editMode:{description:"Редактирование ячейки или строки; вход по двойному клику.",options:["cell","row"],control:"radio"},multiSort:{description:"Клик по заголовкам добавляет поле в цепочку сортировки (без Shift)."},onRow:{description:"События строки: onClick, onDoubleClick, onMouseEnter, onMouseLeave, onContextMenu.",control:!1},rowActions:{description:"Действия строки (редактирование, удаление и т.п.).",control:!1},rowActionsPanel:{description:"Свой блок вместо кнопок действий.",control:!1},rowActionsOnHover:{description:"Панель при наведении, если нет колонки actions. По умолчанию true при rowActions без actions-колонки."},rowActionsAt:{description:"Сторона hover-слота или выравнивания actions-колонки (fallback для actionsAt).",options:["start","end"],control:"radio"},withExcelExport:{description:"Кнопка скачивания CSV."},markup:{control:!1,description:"Оформление MarkupTable: size, striped, hover, dense, borders, rowBorder, colBorder, border, showTitle, layout, stickyHeader."}},parameters:{docs:{description:{component:`
Таблица данных: колонки через \`DataTable.Column\`, сортировка, фильтр, страницы, выбор строк, группы заголовков, группировка строк, действия строки и карточки по \`breakpoint\`.

**group / grouped:** только \`grouped\` — та же таблица, смещение в колонке уровня; только \`group\` — вложенная таблица из \`field\` с колонками родителя; \`group\`+\`grouped\` — группировка + вложенная таблица.

${K.ROOT_NOTE}

${K.importBlock("DataTable","Main")}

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
        `}}}},p={name:"Базовая таблица",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows.slice(0, 5)} storage="storybook.table.basic" withPagination={false}>
  <DataTable.Column field="name" header="Название" sortable resizable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`}}},render:()=>e.jsxs(a.DataTable,{data:s.slice(0,5),storage:"storybook.table.basic",withPagination:!1,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0,resizable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})},h={name:"Минимальный",args:{data:[{name:"Альфа"}]},parameters:{docs:{source:{code:`<DataTable data={[{ name: "Альфа" }]}>
  <DataTable.Column field="name" header="Название" />
</DataTable>`}}},render:()=>e.jsx(a.DataTable,{data:[{name:"Альфа"}],children:e.jsx(a.DataTable.Column,{field:"name",header:"Название"})})},T={name:"Группировка колонок",args:{data:D},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.group-columns" limit={50}>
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
</DataTable>`}}},render:()=>e.jsx(i,{title:"Группировка колонок",children:e.jsxs(a.DataTable,{data:D,storage:"storybook.table.group-columns",limit:50,children:[e.jsxs(a.DataTable.Column,{field:".groupMeta",header:"Group",align:"center",draggable:!0,children:[e.jsx(a.DataTable.Column,{group:!0,field:"group"}),e.jsx(a.DataTable.Column,{draggable:!0,field:"position",header:"Element position"}),e.jsx(a.DataTable.Column,{draggable:!0,field:"name",header:"Element name"})]}),e.jsxs(a.DataTable.Column,{field:".symbolMeta",header:"Symbol",align:"center",draggable:!0,children:[e.jsx(a.DataTable.Column,{field:".symbol1",header:"Symbol 1",align:"center"}),e.jsx(a.DataTable.Column,{field:".symbol2",header:"Symbol 2",align:"center"})]}),e.jsx(a.DataTable.Column,{draggable:!0,field:"mass",header:"Atomic mass"})]})})},C={name:"Группа строк",args:{data:D},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.group-rows" limit={50}>
  <DataTable.Column group field="group" />
  <DataTable.Column resizable draggable field="position" header="Element position" />
  <DataTable.Column draggable resizable field="name" header="Element name" />
  <DataTable.Column draggable resizable toggleable field="symbol" header="Symbol" />
  <DataTable.Column draggable resizable toggleable field="mass" header="Atomic mass" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Группа",description:"Только group: данные из ячейки field, раскрытие — вложенная таблица с колонками родителя.",children:e.jsxs(a.DataTable,{data:D,storage:"storybook.table.group-rows",limit:50,children:[e.jsx(a.DataTable.Column,{group:!0,field:"group"}),e.jsx(a.DataTable.Column,{resizable:!0,draggable:!0,field:"position",header:"Element position"}),e.jsx(a.DataTable.Column,{draggable:!0,resizable:!0,field:"name",header:"Element name"}),e.jsx(a.DataTable.Column,{draggable:!0,resizable:!0,toggleable:!0,field:"symbol",header:"Symbol"}),e.jsx(a.DataTable.Column,{draggable:!0,resizable:!0,toggleable:!0,field:"mass",header:"Atomic mass"})]})})},f={name:"Мульти-группировка",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.multi-group" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"3 уровня: region, category, status",description:"Только grouped: та же таблица; матрица отступов по колонкам (level1: 1 0 0…, level2: 2 1 0…).",children:e.jsxs(a.DataTable,{data:s,storage:"storybook.table.multi-group",limit:50,children:[e.jsx(a.DataTable.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.DataTable.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.DataTable.Column,{field:"status",grouped:!0,header:"Статус"}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})}),e.jsx(i,{title:'3 уровня с groupAt="end"',children:e.jsxs(a.DataTable,{data:s,storage:"storybook.table.multi-group-end",limit:50,groupAt:"end",children:[e.jsx(a.DataTable.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.DataTable.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.DataTable.Column,{field:"status",grouped:!0,header:"Статус"}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})})]})},y={name:"group + grouped",args:{data:_},parameters:{docs:{source:{code:`<DataTable data={rows} groupAt="start" storage="storybook.table.group-grouped-unified" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"group + grouped — одна колонка",description:"grouped формирует узлы; group задаёт presentation — вложенная таблица с колонками родителя.",children:e.jsxs(a.DataTable,{data:_,groupAt:"start",storage:"storybook.table.group-grouped-unified",limit:50,children:[e.jsx(a.DataTable.Column,{field:"department",group:!0,grouped:!0,header:"Отдел"}),e.jsx(a.DataTable.Column,{field:"employee",header:"Сотрудник",sortable:!0}),e.jsx(a.DataTable.Column,{field:"role",header:"Должность"}),e.jsx(a.DataTable.Column,{field:"salary",header:"Зарплата",sortable:!0,align:"right"})]})}),e.jsx(i,{title:"group и grouped — разные колонки",description:"Независимо: warehouse/zone — inline grouped; items — вложенная таблица из ячейки.",children:e.jsxs(a.DataTable,{data:oa,groupAt:"start",storage:"storybook.table.group-grouped-combined",limit:50,children:[e.jsx(a.DataTable.Column,{field:"items",group:!0,header:"Комплектация"}),e.jsx(a.DataTable.Column,{field:"warehouse",grouped:!0,header:"Склад"}),e.jsx(a.DataTable.Column,{field:"zone",grouped:!0,header:"Зона"}),e.jsx(a.DataTable.Column,{field:"product",header:"Товар",sortable:!0}),e.jsx(a.DataTable.Column,{field:"sku",header:"SKU"}),e.jsx(a.DataTable.Column,{field:"qty",header:"Кол-во",sortable:!0,align:"right"})]})})]})},w={name:"Мульти-сортировка",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} multiSort storage="storybook.table.multi-sort" limit={50}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="category" header="Категория" sortable />
  <DataTable.Column field="status" header="Статус" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" sortable align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Мульти-сортировка",description:"Клик по заголовкам по очереди добавляет поля в цепочку сортировки.",children:e.jsxs(a.DataTable,{data:s,multiSort:!0,storage:"storybook.table.multi-sort",limit:50,children:[e.jsx(a.DataTable.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.DataTable.Column,{field:"category",header:"Категория",sortable:!0}),e.jsx(a.DataTable.Column,{field:"status",header:"Статус",sortable:!0}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",sortable:!0,align:"right"})]})})};function ia(){const[u,t]=b.useState(D);return e.jsxs(a.DataTable,{data:u,editMode:"row",breakpoint:"s",groupAt:"start",storage:"storybook.table.edit",onRowEditComplete:(o,r)=>t(n=>n.map((d,l)=>l===r?o:d)),children:[e.jsx(a.DataTable.Column,{field:"group",group:!0,header:""}),e.jsx(a.DataTable.Column,{resizable:!0,editor:O,sortable:!0,field:"position",header:"Element position"}),e.jsx(a.DataTable.Column,{resizable:!0,editor:O,sortable:!0,field:"name",header:"Element name"}),e.jsx(a.DataTable.Column,{resizable:!0,editor:O,field:"symbol",header:"Symbol"}),e.jsx(a.DataTable.Column,{resizable:!0,editor:O,field:"mass",header:"Atomic mass"})]})}const A={name:"Редактирование строк",args:{data:D},parameters:{docs:{source:{code:`<DataTable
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
</DataTable>`}}},render:()=>e.jsx(i,{title:"Редактирование строк и вложенная группа",description:"Двойной клик по строке открывает редактор; «Сохранить» в панели действий при наведении (или заменяет «Изменить»).",children:e.jsx(ia,{})})};function sa(){const{rows:u,rowActions:t}=H();return e.jsxs(a.DataTable,{data:u,rowActions:t,rowActionsPanel:la,rowActionsAt:"end",selectable:"start",storage:"storybook.table.row-actions-hover",limit:50,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"})]})}function da(){const{rows:u,rowActions:t}=H();return e.jsxs(a.DataTable,{data:u,rowActions:t,rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-column",limit:50,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"}),e.jsx(a.DataTable.Column,{field:"_actions",actions:!0,actionsAt:"end",header:"",width:160})]})}function ma(){const[u,t]=b.useState(c),o=b.useMemo(()=>[{id:"edit",label:"Изменить",edit:!0},{id:"delete",label:"Удалить",onClick:(r,n)=>{t(d=>d.filter((l,m)=>m!==Number(n.index)))}}],[]);return e.jsxs(a.DataTable,{data:u,rowActions:o,editMode:"row",rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-edit",limit:50,onRowEditComplete:(r,n)=>t(d=>d.map((l,m)=>m===n?r:l)),children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя",sortable:!0,editor:W}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль",editor:W}),e.jsx(a.DataTable.Column,{field:"_actions",actions:!0,actionsAt:"end",header:"",width:160})]})}function ba(){const{rows:u,rowActions:t}=H();return e.jsxs(a.DataTable,{data:u,rowActions:t,rowActionsOnHover:!1,selectable:"start",storage:"storybook.table.row-actions-menu",limit:50,children:[e.jsx(a.DataTable.Column,{field:"_actions",align:"left",actions:!0,actionsMenu:!0,actionsAt:"start",header:"",width:48}),e.jsx(a.DataTable.Column,{field:"name",header:"Имя",sortable:!0}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"})]})}const x={name:"Действия со строкой",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} rowActions={rowActions} rowActionsPanel={ActionsPanel} rowActionsAt="end" selectable="start" storage="storybook.table.row-actions-hover" limit={50}>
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
</DataTable>`}}},render:()=>e.jsxs(U,{children:[e.jsx(i,{title:"Панель при наведении",description:"Наведите на строку — справа появится блок действий.",children:e.jsx(sa,{})}),e.jsx(i,{title:"Колонка действий",children:e.jsx(da,{})}),e.jsx(i,{title:"Колонка с меню",children:e.jsx(ba,{})}),e.jsx(i,{title:"Изменить через rowActions",description:'Действие с edit: true и editMode="row" открывает редакторы колонок. Без editMode или editor кнопка неактивна.',children:e.jsx(ma,{})})]})},E={name:"Кастомный body",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.custom-body" limit={20}>
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="status" header="Статус" body={(item) => <StatusText status={item.status} />} />
  <DataTable.Column field="amount" header="Сумма" align="right" body={(item) => <span>{item.amount} ₽</span>} />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Кастомный body",description:"Подпись статуса и сумма через body колонки.",children:e.jsx(ca,{})})};function ca(){const{colors:u}=q.useTheme();return e.jsxs(a.DataTable,{data:s.slice(0,6),storage:"storybook.table.custom-body",limit:20,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"status",header:"Статус",body:t=>e.jsx(ra,{status:t.status})}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",align:"right",body:t=>e.jsxs("span",{style:{color:u.textPrimary,fontWeight:600},children:[t.amount.toLocaleString("ru-RU")," ₽"]})})]})}const S={name:"Колонки: resize, drag, toggle",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} storage="storybook.table.columns" limit={15}>
  <DataTable.Column field="region" header="Регион" sortable resizable draggable toggleable />
  <DataTable.Column field="category" header="Категория" sortable resizable draggable toggleable />
  <DataTable.Column field="name" header="Название" sortable resizable draggable />
  <DataTable.Column field="amount" header="Сумма" sortable resizable draggable toggleable align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Колонки: resize, drag, toggle",children:e.jsxs(a.DataTable,{data:s,storage:"storybook.table.columns",limit:15,children:[e.jsx(a.DataTable.Column,{field:"region",header:"Регион",sortable:!0,resizable:!0,draggable:!0,toggleable:!0}),e.jsx(a.DataTable.Column,{field:"category",header:"Категория",sortable:!0,resizable:!0,draggable:!0,toggleable:!0}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0,resizable:!0,draggable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",sortable:!0,resizable:!0,draggable:!0,toggleable:!0,align:"right"})]})})};function ga(){const{colors:u}=q.useTheme(),[t,o]=b.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,width:"100%"},children:[e.jsxs("p",{style:{margin:0,color:u.textSecondary},children:["Выбрано: ",t.length?t.join(", "):"—"]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(g.Button,{type:"button",variant:"outline",onClick:()=>o([]),children:"Сбросить"}),e.jsx(g.Button,{type:"button",variant:"outline",onClick:()=>o(c.map((r,n)=>n)),children:"Выбрать все"})]}),e.jsxs(a.DataTable,{data:c,selectable:"start",selectedRows:t,onSelectedRowsChange:o,storage:"storybook.table.controlled-select",limit:20,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя"}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"})]})]})}const j={name:"Controlled selection",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} selectable="start" selectedRows={selected} onSelectedRowsChange={setSelected} storage="storybook.table.controlled-select" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Управляемый выбор",children:e.jsx(ga,{})})},k={name:"Выделение справа",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} selectable="end" storage="storybook.table.select-end" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:'selectable="end"',children:e.jsxs(a.DataTable,{data:c,selectable:"end",storage:"storybook.table.select-end",limit:20,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя"}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"})]})})};function Da(){const[u,t]=b.useState(aa);return e.jsxs(a.DataTable,{data:u,editMode:"cell",storage:"storybook.table.cell-edit",onRowEditComplete:(o,r)=>t(n=>n.map((d,l)=>l===r?o:d)),children:[e.jsx(a.DataTable.Column,{field:"name",header:"Наименование",editor:L}),e.jsx(a.DataTable.Column,{field:"qty",header:"Кол-во",align:"right",editor:L})]})}const B={name:"editMode: cell",args:{data:aa},parameters:{docs:{source:{code:`<DataTable
  data={rows}
  editMode="cell"
  storage="storybook.table.cell-edit"
  onRowEditComplete={(item, index) => setRows((current) => current.map((row, i) => (i === index ? item : row)))}
>
  <DataTable.Column field="name" header="Наименование" editor={editor} />
  <DataTable.Column field="qty" header="Кол-во" align="right" editor={editor} />
</DataTable>`}}},render:()=>e.jsx(i,{title:"editMode: cell",description:"Двойной клик по ячейке с editor открывает поле. Enter сохраняет значение.",children:e.jsx(Da,{})})},R={name:"Локальная пагинация",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} limit={5} limits={[5, 10, 20]} storage="storybook.table.pagination">
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Локальная пагинация",children:e.jsxs(a.DataTable,{data:s,limit:5,limits:[5,10,20],storage:"storybook.table.pagination",children:[e.jsx(a.DataTable.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",align:"right",sortable:!0})]})})},F={name:"groupAt: end",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={rows} groupAt="end" storage="storybook.table.group-at-end" limit={20}>
  <DataTable.Column field="region" grouped header="Регион" />
  <DataTable.Column field="category" grouped header="Категория" />
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"groupAt: end",children:e.jsxs(a.DataTable,{data:s.slice(0,5),groupAt:"end",storage:"storybook.table.group-at-end",limit:20,children:[e.jsx(a.DataTable.Column,{field:"region",grouped:!0,header:"Регион"}),e.jsx(a.DataTable.Column,{field:"category",grouped:!0,header:"Категория"}),e.jsx(a.DataTable.Column,{field:"name",header:"Название"}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",align:"right"})]})})};function pa(){const{rows:u,rowActions:t}=H();return e.jsxs(a.DataTable,{data:u,rowActions:t,rowActionsAt:"start",storage:"storybook.table.hover-start",limit:20,children:[e.jsx(a.DataTable.Column,{field:"name",header:"Имя"}),e.jsx(a.DataTable.Column,{field:"role",header:"Роль"})]})}const M={name:"Действия слева",args:{data:c},parameters:{docs:{source:{code:`<DataTable data={rows} rowActions={rowActions} rowActionsAt="start" storage="storybook.table.hover-start" limit={20}>
  <DataTable.Column field="name" header="Имя" />
  <DataTable.Column field="role" header="Роль" />
</DataTable>`}}},render:()=>e.jsx(i,{title:'rowActionsAt="start"',children:e.jsx(pa,{})})};function ha(){const[u,t]=b.useState("empty");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,width:"100%"},children:[e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(g.Button,{type:"button",variant:u==="empty"?"filled":"outline",onClick:()=>t("empty"),children:"empty"}),e.jsx(g.Button,{type:"button",variant:u==="loading"?"filled":"outline",onClick:()=>t("loading"),children:"loading"}),e.jsx(g.Button,{type:"button",variant:u==="error"?"filled":"outline",onClick:()=>t("error"),children:"error"})]}),e.jsxs(a.DataTable,{data:[],loading:u==="loading",error:u==="error"?"Не удалось загрузить данные":void 0,noDataText:"Нет записей для отображения",withPagination:!1,storage:"storybook.table.states",children:[e.jsx(a.DataTable.Column,{field:"name",header:"Название"}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма"})]})]})}const G={name:"Состояния: empty, loading, error",args:{data:[]},parameters:{docs:{source:{code:`<DataTable
  data={[]}
  loading={state === "loading"}
  error={state === "error" ? "Не удалось загрузить данные" : undefined}
  noDataText="Нет записей для отображения"
  withPagination={false}
  storage="storybook.table.states"
>
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Состояния",children:e.jsx(ha,{})})},z={name:"Карточки",args:{data:_},parameters:{docs:{source:{code:`<DataTable data={rows} breakpoint="m" storage="storybook.table.breakpoint" limit={20}>
  <DataTable.Column field="department" header="Отдел" />
  <DataTable.Column field="employee" header="Сотрудник" />
  <DataTable.Column field="salary" header="Зарплата" align="right" />
</DataTable>`}}},render:()=>e.jsx(i,{title:"Карточки по breakpoint",description:"Ниже порога m таблица переключается в карточки.",children:e.jsxs(a.DataTable,{data:_,breakpoint:"m",storage:"storybook.table.breakpoint",limit:20,children:[e.jsx(a.DataTable.Column,{field:"department",header:"Отдел"}),e.jsx(a.DataTable.Column,{field:"employee",header:"Сотрудник"}),e.jsx(a.DataTable.Column,{field:"salary",header:"Зарплата",align:"right"})]})})},v={name:"Загрузка",args:{data:[]},parameters:{docs:{source:{code:`<DataTable data={[]} loading withPagination={false} storage="storybook.table.loading">
  <DataTable.Column field="name" header="Название" />
  <DataTable.Column field="amount" header="Сумма" />
</DataTable>`}}},render:()=>e.jsxs(a.DataTable,{data:[],loading:!0,withPagination:!1,storage:"storybook.table.loading",children:[e.jsx(a.DataTable.Column,{field:"name",header:"Название"}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма"})]})};function Ta(){const u=b.useMemo(()=>async({limit:t,page:o})=>{await new Promise(n=>setTimeout(n,200));const r=(o-1)*t;return{data:s.slice(r,r+t),next:r+t<s.length?o+1:"",total:s.length}},[]);return e.jsx(i,{title:"Загрузка страницы",children:e.jsxs(a.DataTable,{data:u,storage:"storybook.table.fetch",limit:5,limits:[5,10],children:[e.jsx(a.DataTable.Column,{field:"region",header:"Регион",sortable:!0}),e.jsx(a.DataTable.Column,{field:"name",header:"Название",sortable:!0}),e.jsx(a.DataTable.Column,{field:"amount",header:"Сумма",align:"right",sortable:!0})]})})}const P={name:"Async fetch",args:{data:s},parameters:{docs:{source:{code:`<DataTable data={fetcher} storage="storybook.table.fetch" limit={5} limits={[5, 10]}>
  <DataTable.Column field="region" header="Регион" sortable />
  <DataTable.Column field="name" header="Название" sortable />
  <DataTable.Column field="amount" header="Сумма" align="right" sortable />
</DataTable>`}}},render:()=>e.jsx(Ta,{})},Ca=["Basic","Minimal","GroupColumns","GroupRows","MultiGrouped","GroupAndGrouped","MultiSort","RowEdit","RowActions","CustomBody","ColumnFeatures","ControlledSelection","SelectableEnd","CellEdit","WithPagination","GroupAtEnd","RowActionsAtStart","States","Breakpoint","Loading","AsyncFetch"];var Z,$,I;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(I=($=p.parameters)==null?void 0:$.docs)==null?void 0:I.source}}};var V,Y,X;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(X=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:X.source}}};var J,Q,ee;T.parameters={...T.parameters,docs:{...(J=T.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(ee=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var ae,te,ue;C.parameters={...C.parameters,docs:{...(ae=C.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(ue=(te=C.parameters)==null?void 0:te.docs)==null?void 0:ue.source}}};var oe,re,le;f.parameters={...f.parameters,docs:{...(oe=f.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(le=(re=f.parameters)==null?void 0:re.docs)==null?void 0:le.source}}};var ne,ie,se;y.parameters={...y.parameters,docs:{...(ne=y.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(se=(ie=y.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var de,me,be;w.parameters={...w.parameters,docs:{...(de=w.parameters)==null?void 0:de.docs,source:{originalSource:`{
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
}`,...(be=(me=w.parameters)==null?void 0:me.docs)==null?void 0:be.source}}};var ce,ge,De;A.parameters={...A.parameters,docs:{...(ce=A.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(De=(ge=A.parameters)==null?void 0:ge.docs)==null?void 0:De.source}}};var pe,he,Te;x.parameters={...x.parameters,docs:{...(pe=x.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(Te=(he=x.parameters)==null?void 0:he.docs)==null?void 0:Te.source}}};var Ce,fe,ye;E.parameters={...E.parameters,docs:{...(Ce=E.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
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
}`,...(ye=(fe=E.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var we,Ae,xe;S.parameters={...S.parameters,docs:{...(we=S.parameters)==null?void 0:we.docs,source:{originalSource:`{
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
}`,...(xe=(Ae=S.parameters)==null?void 0:Ae.docs)==null?void 0:xe.source}}};var Ee,Se,je;j.parameters={...j.parameters,docs:{...(Ee=j.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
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
}`,...(je=(Se=j.parameters)==null?void 0:Se.docs)==null?void 0:je.source}}};var ke,Be,Re;k.parameters={...k.parameters,docs:{...(ke=k.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(Re=(Be=k.parameters)==null?void 0:Be.docs)==null?void 0:Re.source}}};var Fe,Me,Ge;B.parameters={...B.parameters,docs:{...(Fe=B.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(Ge=(Me=B.parameters)==null?void 0:Me.docs)==null?void 0:Ge.source}}};var ze,ve,Pe;R.parameters={...R.parameters,docs:{...(ze=R.parameters)==null?void 0:ze.docs,source:{originalSource:`{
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
}`,...(Pe=(ve=R.parameters)==null?void 0:ve.docs)==null?void 0:Pe.source}}};var qe,Oe,_e;F.parameters={...F.parameters,docs:{...(qe=F.parameters)==null?void 0:qe.docs,source:{originalSource:`{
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
}`,...(_e=(Oe=F.parameters)==null?void 0:Oe.docs)==null?void 0:_e.source}}};var He,Ue,Ne;M.parameters={...M.parameters,docs:{...(He=M.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Ne=(Ue=M.parameters)==null?void 0:Ue.docs)==null?void 0:Ne.source}}};var Ke,Le,We;G.parameters={...G.parameters,docs:{...(Ke=G.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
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
}`,...(We=(Le=G.parameters)==null?void 0:Le.docs)==null?void 0:We.source}}};var Ze,$e,Ie;z.parameters={...z.parameters,docs:{...(Ze=z.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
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
}`,...(Ie=($e=z.parameters)==null?void 0:$e.docs)==null?void 0:Ie.source}}};var Ve,Ye,Xe;v.parameters={...v.parameters,docs:{...(Ve=v.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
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
}`,...(Xe=(Ye=v.parameters)==null?void 0:Ye.docs)==null?void 0:Xe.source}}};var Je,Qe,ea;P.parameters={...P.parameters,docs:{...(Je=P.parameters)==null?void 0:Je.docs,source:{originalSource:`{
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
}`,...(ea=(Qe=P.parameters)==null?void 0:Qe.docs)==null?void 0:ea.source}}};exports.AsyncFetch=P;exports.Basic=p;exports.Breakpoint=z;exports.CellEdit=B;exports.ColumnFeatures=S;exports.ControlledSelection=j;exports.CustomBody=E;exports.GroupAndGrouped=y;exports.GroupAtEnd=F;exports.GroupColumns=T;exports.GroupRows=C;exports.Loading=v;exports.Minimal=h;exports.MultiGrouped=f;exports.MultiSort=w;exports.RowActions=x;exports.RowActionsAtStart=M;exports.RowEdit=A;exports.SelectableEnd=k;exports.States=G;exports.WithPagination=R;exports.__namedExportsOrder=Ca;exports.default=na;
