"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),x=require("./docsFragments-DUSjBI43.cjs"),M=require("./main-iQPjQiHr.cjs"),z=require("./iframe-Ccff-vFe.cjs"),r=require("./progress-DnHC-t2o.cjs");function s({elem:o,code:d}){const{colors:l}=z.useTheme(),g={display:"flex",flexDirection:"column",gap:8,padding:"12px 0",borderBottom:`1px solid ${l.border}`,color:l.textPrimary},u={margin:0,padding:"8px 12px",borderRadius:6,background:l.focusBg,fontSize:13,fontFamily:"source-code-pro, Menlo, Monaco, Consolas, monospace"};return e.jsxs("div",{style:g,children:[o,e.jsx("pre",{style:u,children:d})]})}function O({value:o=33,color:d="primary",thickness:l=8,size:g=96,border:u=!1,reverse:p=!1}){const{colors:D}=z.useTheme(),a={value:o,color:d,thickness:l,border:u,reverse:p},n={value:o,color:d,thickness:l,size:g,border:u,reverse:p};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24,maxWidth:720,color:D.textPrimary},children:[e.jsxs("section",{children:[e.jsx("h3",{style:{margin:"0 0 8px"},children:"ProgressBar"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a}),code:"<ProgressBar />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,buffer:66}),code:"<ProgressBar buffer={66} />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,indeterminate:!0}),code:"<ProgressBar indeterminate />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,stripe:!0}),code:"<ProgressBar stripe />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,stripe:!0,animation:!0}),code:"<ProgressBar stripe animation />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,label:!0}),code:"<ProgressBar label />"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,children:"label"}),code:"<ProgressBar>label</ProgressBar>"}),e.jsx(s,{elem:e.jsx(r.ProgressBar,{...a,border:!0}),code:"<ProgressBar border />"})]}),e.jsxs("section",{children:[e.jsx("h3",{style:{margin:"0 0 8px"},children:"ProgressCircle"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n}),code:"<ProgressCircle />"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,buffer:66}),code:"<ProgressCircle buffer={66} />"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,indeterminate:!0}),code:"<ProgressCircle indeterminate />"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,color:"gradient",indeterminate:!0}),code:'<ProgressCircle color="gradient" indeterminate />'}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,label:!0}),code:"<ProgressCircle label />"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,children:"label"}),code:"<ProgressCircle>label</ProgressCircle>"}),e.jsx(s,{elem:e.jsx(r.ProgressCircle,{...n,border:!0}),code:"<ProgressCircle border />"})]})]})}const T={title:"Design System/Progress",component:r.Progress,tags:["autodocs"],decorators:[o=>e.jsx(M.Main,{style:{padding:24},children:e.jsx(o,{})})],parameters:{docs:{description:{component:`
Индикатор прогресса: линейный (\`ProgressBar\`) и круговой (\`ProgressCircle\`). Facade \`Progress\` переключает \`type\`.

${x.ROOT_NOTE}

${x.importBlock("Progress","ProgressBar","ProgressCircle")}

**Состав:** \`value\`, \`buffer\`, \`thickness\`, \`size\` (circle), \`color\`, \`label\`, \`stripe\`, \`animation\`, \`indeterminate\`, \`reverse\`, \`border\` (рамка: прямоугольная у bar, круглая у circle), \`children\`.

\`\`\`jsx
<Progress type="bar" value={40} color="primary" />
<ProgressCircle size={96} value={60} label />
\`\`\`
        `}}},argTypes:{type:{options:["bar","circle"],control:"radio"},value:{control:{type:"range",min:0,max:100}},buffer:{control:{type:"range",min:0,max:100}},thickness:{control:"number"},size:{control:"number"},color:{options:["primary","secondary","success","error","warning","gradient"],control:"select"},label:{control:"boolean"},stripe:{control:"boolean"},animation:{control:"boolean"},indeterminate:{control:"boolean"},reverse:{control:"boolean"},border:{control:"boolean",description:"Рамка вокруг: прямоугольная (bar) или круглая (circle)"}}},c={name:"Bar",args:{type:"bar",value:33,thickness:8,color:"primary"}},i={name:"Circle",args:{type:"circle",value:33,size:96,thickness:5,color:"primary",label:!0}},t={name:"Примеры",args:{type:"bar",value:33,thickness:8,size:96,color:"primary",border:!1,reverse:!1},render:o=>e.jsx(O,{...o})},m={name:"Минимальный",args:{type:"bar",value:25,thickness:6}},q=["Default","Circle","Examples","Minimal"];var b,P,j;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "Bar",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    color: "primary"
  }
}`,...(j=(P=c.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var y,f,C;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: "Circle",
  args: {
    type: "circle",
    value: 33,
    size: 96,
    thickness: 5,
    color: "primary",
    label: true
  }
}`,...(C=(f=i.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var B,h,v;t.parameters={...t.parameters,docs:{...(B=t.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Примеры",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    size: 96,
    color: "primary",
    border: false,
    reverse: false
  },
  render: args => <ProgressExamples {...args} />
}`,...(v=(h=t.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var k,E,S;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    type: "bar",
    value: 25,
    thickness: 6
  }
}`,...(S=(E=m.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};exports.Circle=i;exports.Default=c;exports.Examples=t;exports.Minimal=m;exports.__namedExportsOrder=q;exports.default=T;
