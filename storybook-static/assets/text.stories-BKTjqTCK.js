import{j as t,u as y}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{b as r}from"./toggle-nG4SNKIR.js";import{M as z}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as g,i as j}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const $={title:"Design System/Text",component:r,tags:["autodocs"],decorators:[i=>t.jsx(z,{style:{padding:24},children:t.jsx(i,{})})],parameters:{docs:{description:{component:`
Типографика: подзаголовок, заголовок, абзац, пункт списка, inline-текст. Цвет по умолчанию — основной текст темы.

${g}

${j("Text","Main")}

**Состав:** обязательно \`children\`; опционально \`variant\` (\`subt\` | \`title\` | \`p\` | \`li\` | \`span\`, по умолчанию \`span\`), \`c\` / \`color\` (синонимы, цвет через Unstyled), \`fz\` / \`size\` (синонимы, \`font-size\`), \`style\`. Без \`c\`/\`color\` — \`var(--dmc-color-text-primary)\`.

\`\`\`jsx
<Text variant="title">Заголовок</Text>
<Text variant="p" c="primary">Абзац текста.</Text>
<Text size={12}>Мелкий inline</Text>
\`\`\`
        `}}},argTypes:{children:{control:"text",description:"Содержимое."},variant:{options:["subt","title","p","li","span"],control:"select",description:"Стиль и семантический тег; по умолчанию span."},color:{control:"text",description:"Синоним c: primary | secondary | … или CSS-цвет."},c:{control:"text",description:"Цвет текста (Unstyled)."},size:{control:"text",description:"Синоним fz: font-size (число → px)."},fz:{control:"text",description:"font-size (Unstyled)."},style:{control:!1,description:"Дополнительные inline-стили."}}};function v({c:i,color:x,fz:f,size:h}){const{colors:o}=y(),e=i??x,n=f??h;return t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[t.jsx(r,{variant:"title",c:e,fz:n,children:"Заголовок (title)"}),t.jsx(r,{variant:"subt",c:e,fz:n,children:"Подзаголовок (subt)"}),t.jsx(r,{variant:"p",c:e,fz:n,children:"Абзац (p) — основной текст блока."}),t.jsxs("ul",{style:{margin:0,paddingLeft:20,color:o.textPrimary},children:[t.jsx(r,{variant:"li",c:e,fz:n,children:"Пункт списка (li)"}),t.jsx(r,{variant:"li",c:e,fz:n,children:"Второй пункт"})]}),t.jsx(r,{variant:"span",c:e,fz:n,children:"Inline (span) внутри "}),t.jsx(r,{variant:"span",c:e??o.mastBlue,fz:n,children:"акцентного фрагмента"})]})}const s={name:"Варианты",args:{children:"Текст"},render:i=>t.jsx(v,{...i})},a={name:"Минимальный",args:{children:"Текст по умолчанию (span)"}},k=["Variants","Minimal"];var c,l,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "Варианты",
  args: {
    children: "Текст"
  },
  render: args => <AllVariantsDemo {...args} />
}`,...(p=(l=s.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};var u,m,d;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "Текст по умолчанию (span)"
  }
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{a as Minimal,s as Variants,k as __namedExportsOrder,$ as default};
