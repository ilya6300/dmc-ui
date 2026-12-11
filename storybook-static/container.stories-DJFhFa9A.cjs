"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");const E=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const i=require("./toggle-B0QtwM4o.cjs"),q=require("./main-iQPjQiHr.cjs"),h=require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const a=require("./docsFragments-DUSjBI43.cjs"),c={control:"select",options:["start","end","center","stretch","between","around","evenly"]},S={title:"Design System/Container",component:i.Container,tags:["autodocs"],decorators:[s=>e.jsx(q.Main,{style:{padding:24,background:"#e2e8f0"},children:e.jsx(s,{})})],parameters:{docs:{description:{component:`
Flex-обёртка: по умолчанию строка (\`direction="row"\`), колонка — \`direction="col"\`. Выравнивание по главной и поперечной оси — ключи \`start\`, \`end\`, \`center\`, \`between\` (распределение по сторонам) и др.

${a.ROOT_NOTE}

${a.importBlock("Container","Main")}

**Состав:** \`children\` — содержимое; опционально \`direction\` (\`row\` | \`col\`, по умолчанию \`row\`), \`justify\`, \`align\`, \`gap\`, \`w\`, \`style\`.

\`\`\`jsx
<Container direction="row" justify="between" gap={12}>
  <Box w="120px">A</Box>
  <Box w="120px">B</Box>
</Container>
\`\`\`
        `}}},argTypes:{direction:{description:"Главная ось: `row` (строка, по умолчанию) или `col` (колонка).",control:"select",options:["row","col"]},justify:{description:"Выравнивание по главной оси (`justify-content`).",...c},align:{description:"Выравнивание по поперечной оси (`align-items`).",...c},gap:{description:"Расстояние между детьми (px или CSS-строка)."},w:{description:"Ширина контейнера; по умолчанию `100%`."},children:{control:!1},style:{control:!1}}},r=s=>e.jsx(E.Box,{w:"auto",style:{padding:12,minWidth:72},children:e.jsx("span",{style:{fontSize:14,color:h.tokens.textMuted},children:s})}),n={name:"Строка",render:()=>e.jsxs(i.Container,{children:[r("1"),r("2")]})},o={name:"Колонка",render:()=>e.jsxs(i.Container,{direction:"col",children:[r("1"),r("2")]})},t={name:"Строка, расход по сторонам",render:()=>e.jsxs(i.Container,{direction:"row",justify:"between",children:[r("Слева"),r("Справа")]})},u={name:"Минимальный",render:()=>e.jsx(i.Container,{children:"Только текст"})},b=["Default","Column","RowBetween","Minimal"];var d,l,m;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: "Строка",
  render: () => <Container>\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,...(m=(l=n.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,x,C;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Колонка",
  render: () => <Container direction="col">\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,...(C=(x=o.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var w,B,g;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "Строка, расход по сторонам",
  render: () => <Container direction="row" justify="between">\r
      {demoBox("Слева")}\r
      {demoBox("Справа")}\r
    </Container>
}`,...(g=(B=t.parameters)==null?void 0:B.docs)==null?void 0:g.source}}};var f,j,y;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Container>Только текст</Container>
}`,...(y=(j=u.parameters)==null?void 0:j.docs)==null?void 0:y.source}}};exports.Column=o;exports.Default=n;exports.Minimal=u;exports.RowBetween=t;exports.__namedExportsOrder=b;exports.default=S;
