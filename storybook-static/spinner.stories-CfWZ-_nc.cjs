"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),w=require("./main-iQPjQiHr.cjs"),c=require("./iframe-Ccff-vFe.cjs"),u=require("./docsFragments-DUSjBI43.cjs"),n=require("./spinner-radio-3pln6oKT.cjs"),O=[{name:"SpinnerPie",View:n.SpinnerPie},{name:"SpinnerIos",View:n.SpinnerIos},{name:"SpinnerCube",View:n.SpinnerCube},{name:"SpinnerGrid",View:n.SpinnerGrid},{name:"SpinnerOval",View:n.SpinnerOval},{name:"SpinnerRadio",View:n.SpinnerRadio},{name:"SpinnerClock",View:n.SpinnerClock},{name:"SpinnerComment",View:n.SpinnerComment},{name:"SpinnerHourglass",View:n.SpinnerHourglass}];function b({size:r,color:a,thickness:p}){const{colors:t}=c.useTheme(),m={display:"flex",alignItems:"center",gap:16,padding:"8px 0",borderBottom:`1px solid ${t.border}`,color:t.textPrimary},l={margin:0,padding:"8px 12px",borderRadius:6,background:t.focusBg,color:t.textPrimary,fontSize:13,fontFamily:"source-code-pro, Menlo, Monaco, Consolas, monospace"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",maxWidth:720},children:[e.jsxs("div",{style:m,children:[e.jsx("div",{style:{width:56,display:"flex",justifyContent:"center"},children:e.jsx(c.Spinner,{size:r,color:a,thickness:p})}),e.jsx("pre",{style:l,children:`<Spinner size={${JSON.stringify(r)}} color="${a??""}" thickness={${p??""}} />`})]}),O.map(({name:d,View:k})=>e.jsxs("div",{style:m,children:[e.jsx("div",{style:{width:56,display:"flex",justifyContent:"center"},children:e.jsx(k,{size:r,color:a})}),e.jsx("pre",{style:l,children:`<${d} size={${JSON.stringify(r)}} color="${a??""}" />`})]},d))]})}const z={title:"Design System/Spinner",component:c.Spinner,tags:["autodocs"],decorators:[r=>e.jsx(w.Main,{style:{padding:24},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`
Индикаторы загрузки: базовый Material-spinner и набор SVG-вариантов.

${u.ROOT_NOTE}

${u.importBlock("Spinner","SpinnerIos","SpinnerPie")}

**Состав:** \`size\` (по умолчанию \`1em\`), \`thickness\` (у \`Spinner\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`).

Варианты: \`Spinner\`, \`SpinnerIos\`, \`SpinnerPie\`, \`SpinnerCube\`, \`SpinnerGrid\`, \`SpinnerOval\`, \`SpinnerRadio\`, \`SpinnerClock\`, \`SpinnerComment\`, \`SpinnerHourglass\`.

\`\`\`jsx
<Spinner color="primary" size={32} thickness={4} />
<SpinnerIos color="secondary" size="3em" />
\`\`\`
        `}}},argTypes:{size:{control:"text",description:"Ширина и высота SVG."},thickness:{control:"number",description:"Толщина дуги у Spinner."},color:{options:["primary","secondary","success","error","warning"],control:"select"}}},i={name:"Базовый",args:{size:"2em",thickness:5,color:"primary"}},s={name:"Варианты",args:{size:"3em",thickness:5,color:"primary"},render:r=>e.jsx(b,{...r})},o={name:"Минимальный",args:{size:"1em",thickness:5}},v=["Default","Variants","Minimal"];var S,y,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Базовый",
  args: {
    size: "2em",
    thickness: 5,
    color: "primary"
  }
}`,...(g=(y=i.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var x,h,f;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Варианты",
  args: {
    size: "3em",
    thickness: 5,
    color: "primary"
  },
  render: args => <VariantsList {...args} />
}`,...(f=(h=s.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var j,V,C;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    size: "1em",
    thickness: 5
  }
}`,...(C=(V=o.parameters)==null?void 0:V.docs)==null?void 0:C.source}}};exports.Default=i;exports.Minimal=o;exports.Variants=s;exports.__namedExportsOrder=v;exports.default=z;
