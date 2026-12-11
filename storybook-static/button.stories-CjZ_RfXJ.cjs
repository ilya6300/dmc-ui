"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),c=require("./docsFragments-DUSjBI43.cjs"),z=require("./iframe-Ccff-vFe.cjs"),k=require("./button-BMYOaCV4.cjs"),D=["filled","outline","tonal","text","plain","link"],u=["primary","secondary","success","error","warning"];function T({size:r,shape:S,disabled:B,loading:C,flat:A,block:O}){const{colors:o}=z.useTheme(),i={padding:"12px 16px",border:`1px solid ${o.border}`,textAlign:"center",verticalAlign:"middle"},l={...i,color:o.textSecondary,fontSize:12,fontWeight:600};return e.jsxs("table",{style:{borderCollapse:"collapse",color:o.textPrimary},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{...l,textAlign:"left"},children:"Вариант"}),u.map(n=>e.jsx("th",{style:l,children:n},n))]})}),e.jsx("tbody",{children:D.map(n=>e.jsxs("tr",{children:[e.jsx("th",{style:{...l,textAlign:"left"},children:n}),u.map(d=>e.jsx("td",{style:i,children:e.jsx(k.Button,{variant:n,color:d,size:r,shape:S,disabled:B,loading:C,flat:A,block:O,children:"Кнопка"})},d))]},n))})]})}const q={title:"Design System/Button",component:k.Button,tags:["autodocs"],parameters:{docs:{description:{component:`
Кнопка действия. Внешний вид (заливка, контур, тон, текст, ссылка, форма) задаётся в компоненте.

${c.ROOT_NOTE}

${c.importBlock("Button")}

**Состав:** \`children\` — подпись. Опционально \`variant\` (\`filled\` по умолчанию, \`outline\`, \`tonal\`, \`text\`, \`plain\`, \`link\`), \`color\` (\`primary\`, \`error\`, \`warning\`), \`size\` (\`s\`, \`m\`, \`l\`), \`shape\` (\`default\`, \`round\`, \`rounded\`, \`square\`), \`block\`, \`flat\`, \`loading\`, \`disabled\`, \`active\`, \`leftSection\`, \`rightSection\`, \`style\`.

Цвета берутся из переменных темы \`--dmc-color-*\`. \`loading\` и \`disabled\` не вызывают \`onClick\`.

\`\`\`jsx
<Button variant="filled">Сохранить</Button>
<Button variant="outline" color="error">Удалить</Button>
\`\`\`
        `}}},argTypes:{children:{description:"Подпись или содержимое кнопки."},variant:{description:"filled — заливка; outline — контур; tonal — лёгкий фон; text и plain — без заливки; link — ссылка без верхнего регистра."},color:{description:"primary — основной синий темы; error; warning."},size:{description:"s, m (по умолчанию) или l."},shape:{description:"default — скругление 4px; round — круг; rounded — капсула; square — без скругления."},block:{description:"Растянуть на всю ширину родителя."},flat:{description:"Без тени у filled и outline."},loading:{description:"Блокирует нажатие и снижает непрозрачность."},disabled:{description:"Неактивная кнопка."},active:{description:"Нажатый вид без клика."},leftSection:{control:!1,description:"Узел слева от подписи."},rightSection:{control:!1,description:"Узел справа от подписи."},style:{control:!1},onClick:{control:!1}}},t={name:"Заливка",args:{children:"Сохранить"}},a={name:"Минимальный",args:{children:"OK"}},s={name:"Цвета и варианты",args:{size:"m",shape:"default",disabled:!1,loading:!1,flat:!1,block:!1},render:r=>e.jsx(T,{size:r.size,shape:r.shape,disabled:r.disabled,loading:r.loading,flat:r.flat,block:r.block})},v=["Default","Minimal","ColorsAndVariants"];var p,m,f;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Заливка",
  args: {
    children: "Сохранить"
  }
}`,...(f=(m=t.parameters)==null?void 0:m.docs)==null?void 0:f.source}}};var g,h,b;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "OK"
  }
}`,...(b=(h=a.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var x,y,j;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(j=(y=s.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};exports.ColorsAndVariants=s;exports.Default=t;exports.Minimal=a;exports.__namedExportsOrder=v;exports.default=q;
