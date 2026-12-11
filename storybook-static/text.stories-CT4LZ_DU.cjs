"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const r=require("./toggle-B0QtwM4o.cjs"),y=require("./main-iQPjQiHr.cjs"),h=require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const c=require("./docsFragments-DUSjBI43.cjs"),z={title:"Design System/Text",component:r.Text,tags:["autodocs"],decorators:[i=>e.jsx(y.Main,{style:{padding:24},children:e.jsx(i,{})})],parameters:{docs:{description:{component:`
Типографика: подзаголовок, заголовок, абзац, пункт списка, inline-текст. Цвет по умолчанию — основной текст темы.

${c.ROOT_NOTE}

${c.importBlock("Text","Main")}

**Состав:** обязательно \`children\`; опционально \`variant\` (\`subt\` | \`title\` | \`p\` | \`li\` | \`span\`, по умолчанию \`span\`), \`c\` / \`color\` (синонимы, цвет через Unstyled), \`fz\` / \`size\` (синонимы, \`font-size\`), \`style\`. Без \`c\`/\`color\` — \`var(--dmc-color-text-primary)\`.

\`\`\`jsx
<Text variant="title">Заголовок</Text>
<Text variant="p" c="primary">Абзац текста.</Text>
<Text size={12}>Мелкий inline</Text>
\`\`\`
        `}}},argTypes:{children:{control:"text",description:"Содержимое."},variant:{options:["subt","title","p","li","span"],control:"select",description:"Стиль и семантический тег; по умолчанию span."},color:{control:"text",description:"Синоним c: primary | secondary | … или CSS-цвет."},c:{control:"text",description:"Цвет текста (Unstyled)."},size:{control:"text",description:"Синоним fz: font-size (число → px)."},fz:{control:"text",description:"font-size (Unstyled)."},style:{control:!1,description:"Дополнительные inline-стили."}}};function j({c:i,color:f,fz:T,size:g}){const{colors:o}=h.useTheme(),t=i??f,n=T??g;return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(r.Text,{variant:"title",c:t,fz:n,children:"Заголовок (title)"}),e.jsx(r.Text,{variant:"subt",c:t,fz:n,children:"Подзаголовок (subt)"}),e.jsx(r.Text,{variant:"p",c:t,fz:n,children:"Абзац (p) — основной текст блока."}),e.jsxs("ul",{style:{margin:0,paddingLeft:20,color:o.textPrimary},children:[e.jsx(r.Text,{variant:"li",c:t,fz:n,children:"Пункт списка (li)"}),e.jsx(r.Text,{variant:"li",c:t,fz:n,children:"Второй пункт"})]}),e.jsx(r.Text,{variant:"span",c:t,fz:n,children:"Inline (span) внутри "}),e.jsx(r.Text,{variant:"span",c:t??o.mastBlue,fz:n,children:"акцентного фрагмента"})]})}const s={name:"Варианты",args:{children:"Текст"},render:i=>e.jsx(j,{...i})},a={name:"Минимальный",args:{children:"Текст по умолчанию (span)"}},v=["Variants","Minimal"];var l,u,d;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Варианты",
  args: {
    children: "Текст"
  },
  render: args => <AllVariantsDemo {...args} />
}`,...(d=(u=s.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var p,x,m;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "Текст по умолчанию (span)"
  }
}`,...(m=(x=a.parameters)==null?void 0:x.docs)==null?void 0:m.source}}};exports.Minimal=a;exports.Variants=s;exports.__namedExportsOrder=v;exports.default=z;
