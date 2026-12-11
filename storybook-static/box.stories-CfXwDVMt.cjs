"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");const s=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");require("./toggle-B0QtwM4o.cjs");const E=require("./main-iQPjQiHr.cjs"),f=require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const a=require("./docsFragments-DUSjBI43.cjs");function C({children:u}){const{colors:y}=f.useTheme();return e.jsx("p",{style:{margin:0,color:y.textSecondary,fontSize:14},children:u})}const j={title:"Design System/Box",component:s.Box,tags:["autodocs"],decorators:[u=>e.jsx(E.Main,{style:{padding:24,background:"#e2e8f0"},children:e.jsx(u,{})})],parameters:{docs:{description:{component:`
Карточка контента — inline-стили в компоненте.

${a.ROOT_NOTE}

${a.importBlock("Box","Main")}

**Состав:** \`children\` — содержимое; опционально \`title\` (заголовок), \`w\` (ширина CSS-строкой; без \`w\` — \`100%\`), \`shadow\` (размытие тени в px, по умолчанию \`12\`; \`0\` — без тени), \`style\`, \`as\`.

Текст в \`children\` наследует \`textPrimary\` с карточки; вторичный — \`useTheme().colors.textSecondary\`.

\`\`\`jsx
const { colors } = useTheme();
<Box title="Подписка" w="320px">
  <p style={{ margin: 0, color: colors.textSecondary, fontSize: 14 }}>…</p>
</Box>
\`\`\`
        `}}},argTypes:{title:{description:"Заголовок; без значения заголовок не показывается."},w:{description:"Ширина (`100%`, `320px`, `auto`…); по умолчанию `100%`."},shadow:{control:{type:"number",min:0,step:1},description:"Размытие тени карточки в px; по умолчанию 12; 0 — `box-shadow: none`."},children:{control:!1},style:{control:!1},as:{control:"text"}}},r={name:"С заголовком",args:{title:"Подписка"},render:u=>e.jsx(s.Box,{...u,children:e.jsx(C,{children:"Пример содержимого."})})},o={name:"Минимальный",render:()=>e.jsx(s.Box,{children:"Только текст в карточке"})},n={name:"Ширина w",render:()=>e.jsx(s.Box,{title:"Узкая карточка",w:"280px",children:e.jsx("p",{style:{margin:0,fontSize:14},children:"Ширина задаётся пропом w."})})},t={name:"Без тени",render:()=>e.jsx(s.Box,{title:"shadow={0}",shadow:0,children:e.jsx("p",{style:{margin:0,fontSize:14},children:"Тень отключена пропом shadow."})})},q=["Default","Minimal","CustomWidth","NoShadow"];var i,c,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "С заголовком",
  args: {
    title: "Подписка"
  },
  render: args => <Box {...args}>\r
      <SecondaryText>Пример содержимого.</SecondaryText>\r
    </Box>
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var l,m,p;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Box>Только текст в карточке</Box>
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var x,h,S;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Ширина w",
  render: () => <Box title="Узкая карточка" w="280px">\r
      <p style={{
      margin: 0,
      fontSize: 14
    }}>Ширина задаётся пропом w.</p>\r
    </Box>
}`,...(S=(h=n.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var B,g,w;t.parameters={...t.parameters,docs:{...(B=t.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Без тени",
  render: () => <Box title="shadow={0}" shadow={0}>\r
      <p style={{
      margin: 0,
      fontSize: 14
    }}>Тень отключена пропом shadow.</p>\r
    </Box>
}`,...(w=(g=t.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};exports.CustomWidth=n;exports.Default=r;exports.Minimal=o;exports.NoShadow=t;exports.__namedExportsOrder=q;exports.default=j;
