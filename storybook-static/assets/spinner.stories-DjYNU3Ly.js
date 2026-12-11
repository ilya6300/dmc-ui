import{S as j,j as e,u as C}from"./iframe-BRw8iBto.js";import{M as k}from"./main-DaFXR8IA.js";import{R as w,i as z}from"./docsFragments-DAyb0K_R.js";import{S as O,a as b,b as R,c as $,d as v,e as B,f as D,g as I,h as M}from"./spinner-radio-B96iKgr8.js";import"./preload-helper-Dp1pzeXC.js";const P=[{name:"SpinnerPie",View:O},{name:"SpinnerIos",View:b},{name:"SpinnerCube",View:R},{name:"SpinnerGrid",View:$},{name:"SpinnerOval",View:v},{name:"SpinnerRadio",View:B},{name:"SpinnerClock",View:D},{name:"SpinnerComment",View:I},{name:"SpinnerHourglass",View:M}];function G({size:n,color:r,thickness:t}){const{colors:s}=C(),p={display:"flex",alignItems:"center",gap:16,padding:"8px 0",borderBottom:`1px solid ${s.border}`,color:s.textPrimary},c={margin:0,padding:"8px 12px",borderRadius:6,background:s.focusBg,color:s.textPrimary,fontSize:13,fontFamily:"source-code-pro, Menlo, Monaco, Consolas, monospace"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",maxWidth:720},children:[e.jsxs("div",{style:p,children:[e.jsx("div",{style:{width:56,display:"flex",justifyContent:"center"},children:e.jsx(j,{size:n,color:r,thickness:t})}),e.jsx("pre",{style:c,children:`<Spinner size={${JSON.stringify(n)}} color="${r??""}" thickness={${t??""}} />`})]}),P.map(({name:m,View:V})=>e.jsxs("div",{style:p,children:[e.jsx("div",{style:{width:56,display:"flex",justifyContent:"center"},children:e.jsx(V,{size:n,color:r})}),e.jsx("pre",{style:c,children:`<${m} size={${JSON.stringify(n)}} color="${r??""}" />`})]},m))]})}const A={title:"Design System/Spinner",component:j,tags:["autodocs"],decorators:[n=>e.jsx(k,{style:{padding:24},children:e.jsx(n,{})})],parameters:{docs:{description:{component:`
Индикаторы загрузки: базовый Material-spinner и набор SVG-вариантов.

${w}

${z("Spinner","SpinnerIos","SpinnerPie")}

**Состав:** \`size\` (по умолчанию \`1em\`), \`thickness\` (у \`Spinner\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`).

Варианты: \`Spinner\`, \`SpinnerIos\`, \`SpinnerPie\`, \`SpinnerCube\`, \`SpinnerGrid\`, \`SpinnerOval\`, \`SpinnerRadio\`, \`SpinnerClock\`, \`SpinnerComment\`, \`SpinnerHourglass\`.

\`\`\`jsx
<Spinner color="primary" size={32} thickness={4} />
<SpinnerIos color="secondary" size="3em" />
\`\`\`
        `}}},argTypes:{size:{control:"text",description:"Ширина и высота SVG."},thickness:{control:"number",description:"Толщина дуги у Spinner."},color:{options:["primary","secondary","success","error","warning"],control:"select"}}},i={name:"Базовый",args:{size:"2em",thickness:5,color:"primary"}},o={name:"Варианты",args:{size:"3em",thickness:5,color:"primary"},render:n=>e.jsx(G,{...n})},a={name:"Минимальный",args:{size:"1em",thickness:5}},J=["Default","Variants","Minimal"];var l,d,u;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Базовый",
  args: {
    size: "2em",
    thickness: 5,
    color: "primary"
  }
}`,...(u=(d=i.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var S,y,g;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Варианты",
  args: {
    size: "3em",
    thickness: 5,
    color: "primary"
  },
  render: args => <VariantsList {...args} />
}`,...(g=(y=o.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var x,h,f;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    size: "1em",
    thickness: 5
  }
}`,...(f=(h=a.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};export{i as Default,a as Minimal,o as Variants,J as __namedExportsOrder,A as default};
