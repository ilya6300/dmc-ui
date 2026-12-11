import{j as e,u as A}from"./iframe-BRw8iBto.js";import{R as O,i as D}from"./docsFragments-DAyb0K_R.js";import{B as j}from"./button-COFhTUNQ.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";const T=["filled","outline","tonal","text","plain","link"],c=["primary","secondary","success","error","warning"];function v({size:r,shape:k,disabled:B,loading:C,flat:S,block:z}){const{colors:o}=A(),i={padding:"12px 16px",border:`1px solid ${o.border}`,textAlign:"center",verticalAlign:"middle"},l={...i,color:o.textSecondary,fontSize:12,fontWeight:600};return e.jsxs("table",{style:{borderCollapse:"collapse",color:o.textPrimary},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{...l,textAlign:"left"},children:"Вариант"}),c.map(t=>e.jsx("th",{style:l,children:t},t))]})}),e.jsx("tbody",{children:T.map(t=>e.jsxs("tr",{children:[e.jsx("th",{style:{...l,textAlign:"left"},children:t}),c.map(d=>e.jsx("td",{style:i,children:e.jsx(j,{variant:t,color:d,size:r,shape:k,disabled:B,loading:C,flat:S,block:z,children:"Кнопка"})},d))]},t))})]})}const q={title:"Design System/Button",component:j,tags:["autodocs"],parameters:{docs:{description:{component:`
Кнопка действия. Внешний вид (заливка, контур, тон, текст, ссылка, форма) задаётся в компоненте.

${O}

${D("Button")}

**Состав:** \`children\` — подпись. Опционально \`variant\` (\`filled\` по умолчанию, \`outline\`, \`tonal\`, \`text\`, \`plain\`, \`link\`), \`color\` (\`primary\`, \`error\`, \`warning\`), \`size\` (\`s\`, \`m\`, \`l\`), \`shape\` (\`default\`, \`round\`, \`rounded\`, \`square\`), \`block\`, \`flat\`, \`loading\`, \`disabled\`, \`active\`, \`leftSection\`, \`rightSection\`, \`style\`.

Цвета берутся из переменных темы \`--dmc-color-*\`. \`loading\` и \`disabled\` не вызывают \`onClick\`.

\`\`\`jsx
<Button variant="filled">Сохранить</Button>
<Button variant="outline" color="error">Удалить</Button>
\`\`\`
        `}}},argTypes:{children:{description:"Подпись или содержимое кнопки."},variant:{description:"filled — заливка; outline — контур; tonal — лёгкий фон; text и plain — без заливки; link — ссылка без верхнего регистра."},color:{description:"primary — основной синий темы; error; warning."},size:{description:"s, m (по умолчанию) или l."},shape:{description:"default — скругление 4px; round — круг; rounded — капсула; square — без скругления."},block:{description:"Растянуть на всю ширину родителя."},flat:{description:"Без тени у filled и outline."},loading:{description:"Блокирует нажатие и снижает непрозрачность."},disabled:{description:"Неактивная кнопка."},active:{description:"Нажатый вид без клика."},leftSection:{control:!1,description:"Узел слева от подписи."},rightSection:{control:!1,description:"Узел справа от подписи."},style:{control:!1},onClick:{control:!1}}},a={name:"Заливка",args:{children:"Сохранить"}},n={name:"Минимальный",args:{children:"OK"}},s={name:"Цвета и варианты",args:{size:"m",shape:"default",disabled:!1,loading:!1,flat:!1,block:!1},render:r=>e.jsx(v,{size:r.size,shape:r.shape,disabled:r.disabled,loading:r.loading,flat:r.flat,block:r.block})},K=["Default","Minimal","ColorsAndVariants"];var u,p,m;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "Заливка",
  args: {
    children: "Сохранить"
  }
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var f,g,h;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "OK"
  }
}`,...(h=(g=n.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var x,b,y;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Цвета и варианты",
  args: {
    size: "m",
    shape: "default",
    disabled: false,
    loading: false,
    flat: false,
    block: false
  },
  render: args => <ColorVariantTable size={args.size} shape={args.shape} disabled={args.disabled} loading={args.loading} flat={args.flat} block={args.block} />
}`,...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};export{s as ColorsAndVariants,a as Default,n as Minimal,K as __namedExportsOrder,q as default};
