import{j as e,t as y}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import{B as E}from"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{C as o}from"./toggle-nG4SNKIR.js";import{M as h}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as S,i as A}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const a={control:"select",options:["start","end","center","stretch","between","around","evenly"]},q={title:"Design System/Container",component:o,tags:["autodocs"],decorators:[u=>e.jsx(h,{style:{padding:24,background:"#e2e8f0"},children:e.jsx(u,{})})],parameters:{docs:{description:{component:`
Flex-обёртка: по умолчанию строка (\`direction="row"\`), колонка — \`direction="col"\`. Выравнивание по главной и поперечной оси — ключи \`start\`, \`end\`, \`center\`, \`between\` (распределение по сторонам) и др.

${S}

${A("Container","Main")}

**Состав:** \`children\` — содержимое; опционально \`direction\` (\`row\` | \`col\`, по умолчанию \`row\`), \`justify\`, \`align\`, \`gap\`, \`w\`, \`style\`.

\`\`\`jsx
<Container direction="row" justify="between" gap={12}>
  <Box w="120px">A</Box>
  <Box w="120px">B</Box>
</Container>
\`\`\`
        `}}},argTypes:{direction:{description:"Главная ось: `row` (строка, по умолчанию) или `col` (колонка).",control:"select",options:["row","col"]},justify:{description:"Выравнивание по главной оси (`justify-content`).",...a},align:{description:"Выравнивание по поперечной оси (`align-items`).",...a},gap:{description:"Расстояние между детьми (px или CSS-строка)."},w:{description:"Ширина контейнера; по умолчанию `100%`."},children:{control:!1},style:{control:!1}}},r=u=>e.jsx(E,{w:"auto",style:{padding:12,minWidth:72},children:e.jsx("span",{style:{fontSize:14,color:y.textMuted},children:u})}),n={name:"Строка",render:()=>e.jsxs(o,{children:[r("1"),r("2")]})},t={name:"Колонка",render:()=>e.jsxs(o,{direction:"col",children:[r("1"),r("2")]})},s={name:"Строка, расход по сторонам",render:()=>e.jsxs(o,{direction:"row",justify:"between",children:[r("Слева"),r("Справа")]})},i={name:"Минимальный",render:()=>e.jsx(o,{children:"Только текст"})},G=["Default","Column","RowBetween","Minimal"];var c,d,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "Строка",
  render: () => <Container>\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,l,x;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Колонка",
  render: () => <Container direction="col">\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,...(x=(l=t.parameters)==null?void 0:l.docs)==null?void 0:x.source}}};var C,w,B;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Строка, расход по сторонам",
  render: () => <Container direction="row" justify="between">\r
      {demoBox("Слева")}\r
      {demoBox("Справа")}\r
    </Container>
}`,...(B=(w=s.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var f,j,g;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Container>Только текст</Container>
}`,...(g=(j=i.parameters)==null?void 0:j.docs)==null?void 0:g.source}}};export{t as Column,n as Default,i as Minimal,s as RowBetween,G as __namedExportsOrder,q as default};
