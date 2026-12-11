import{j as e,u as D}from"./iframe-BRw8iBto.js";import{R as M,i as R}from"./docsFragments-DAyb0K_R.js";import{M as O}from"./main-DaFXR8IA.js";import{P as T,a,b as l}from"./progress-Dgwuku7y.js";import"./preload-helper-Dp1pzeXC.js";function r({elem:s,code:t}){const{colors:c}=D(),g={display:"flex",flexDirection:"column",gap:8,padding:"12px 0",borderBottom:`1px solid ${c.border}`,color:c.textPrimary},i={margin:0,padding:"8px 12px",borderRadius:6,background:c.focusBg,fontSize:13,fontFamily:"source-code-pro, Menlo, Monaco, Consolas, monospace"};return e.jsxs("div",{style:g,children:[s,e.jsx("pre",{style:i,children:t})]})}function w({value:s=33,color:t="primary",thickness:c=8,size:g=96,border:i=!1,reverse:x=!1}){const{colors:S}=D(),o={value:s,color:t,thickness:c,border:i,reverse:x},n={value:s,color:t,thickness:c,size:g,border:i,reverse:x};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24,maxWidth:720,color:S.textPrimary},children:[e.jsxs("section",{children:[e.jsx("h3",{style:{margin:"0 0 8px"},children:"ProgressBar"}),e.jsx(r,{elem:e.jsx(a,{...o}),code:"<ProgressBar />"}),e.jsx(r,{elem:e.jsx(a,{...o,buffer:66}),code:"<ProgressBar buffer={66} />"}),e.jsx(r,{elem:e.jsx(a,{...o,indeterminate:!0}),code:"<ProgressBar indeterminate />"}),e.jsx(r,{elem:e.jsx(a,{...o,stripe:!0}),code:"<ProgressBar stripe />"}),e.jsx(r,{elem:e.jsx(a,{...o,stripe:!0,animation:!0}),code:"<ProgressBar stripe animation />"}),e.jsx(r,{elem:e.jsx(a,{...o,label:!0}),code:"<ProgressBar label />"}),e.jsx(r,{elem:e.jsx(a,{...o,children:"label"}),code:"<ProgressBar>label</ProgressBar>"}),e.jsx(r,{elem:e.jsx(a,{...o,border:!0}),code:"<ProgressBar border />"})]}),e.jsxs("section",{children:[e.jsx("h3",{style:{margin:"0 0 8px"},children:"ProgressCircle"}),e.jsx(r,{elem:e.jsx(l,{...n}),code:"<ProgressCircle />"}),e.jsx(r,{elem:e.jsx(l,{...n,buffer:66}),code:"<ProgressCircle buffer={66} />"}),e.jsx(r,{elem:e.jsx(l,{...n,indeterminate:!0}),code:"<ProgressCircle indeterminate />"}),e.jsx(r,{elem:e.jsx(l,{...n,color:"gradient",indeterminate:!0}),code:'<ProgressCircle color="gradient" indeterminate />'}),e.jsx(r,{elem:e.jsx(l,{...n,label:!0}),code:"<ProgressCircle label />"}),e.jsx(r,{elem:e.jsx(l,{...n,children:"label"}),code:"<ProgressCircle>label</ProgressCircle>"}),e.jsx(r,{elem:e.jsx(l,{...n,border:!0}),code:"<ProgressCircle border />"})]})]})}const q={title:"Design System/Progress",component:T,tags:["autodocs"],decorators:[s=>e.jsx(O,{style:{padding:24},children:e.jsx(s,{})})],parameters:{docs:{description:{component:`
Индикатор прогресса: линейный (\`ProgressBar\`) и круговой (\`ProgressCircle\`). Facade \`Progress\` переключает \`type\`.

${M}

${R("Progress","ProgressBar","ProgressCircle")}

**Состав:** \`value\`, \`buffer\`, \`thickness\`, \`size\` (circle), \`color\`, \`label\`, \`stripe\`, \`animation\`, \`indeterminate\`, \`reverse\`, \`border\` (рамка: прямоугольная у bar, круглая у circle), \`children\`.

\`\`\`jsx
<Progress type="bar" value={40} color="primary" />
<ProgressCircle size={96} value={60} label />
\`\`\`
        `}}},argTypes:{type:{options:["bar","circle"],control:"radio"},value:{control:{type:"range",min:0,max:100}},buffer:{control:{type:"range",min:0,max:100}},thickness:{control:"number"},size:{control:"number"},color:{options:["primary","secondary","success","error","warning","gradient"],control:"select"},label:{control:"boolean"},stripe:{control:"boolean"},animation:{control:"boolean"},indeterminate:{control:"boolean"},reverse:{control:"boolean"},border:{control:"boolean",description:"Рамка вокруг: прямоугольная (bar) или круглая (circle)"}}},m={name:"Bar",args:{type:"bar",value:33,thickness:8,color:"primary"}},d={name:"Circle",args:{type:"circle",value:33,size:96,thickness:5,color:"primary",label:!0}},p={name:"Примеры",args:{type:"bar",value:33,thickness:8,size:96,color:"primary",border:!1,reverse:!1},render:s=>e.jsx(w,{...s})},u={name:"Минимальный",args:{type:"bar",value:25,thickness:6}},A=["Default","Circle","Examples","Minimal"];var b,j,y;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "Bar",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    color: "primary"
  }
}`,...(y=(j=m.parameters)==null?void 0:j.docs)==null?void 0:y.source}}};var P,f,h;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: "Circle",
  args: {
    type: "circle",
    value: 33,
    size: 96,
    thickness: 5,
    color: "primary",
    label: true
  }
}`,...(h=(f=d.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var C,B,v;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(v=(B=p.parameters)==null?void 0:B.docs)==null?void 0:v.source}}};var k,z,E;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    type: "bar",
    value: 25,
    thickness: 6
  }
}`,...(E=(z=u.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};export{d as Circle,m as Default,p as Examples,u as Minimal,A as __namedExportsOrder,q as default};
