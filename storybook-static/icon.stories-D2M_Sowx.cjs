"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const r=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const a=require("./toggle-B0QtwM4o.cjs"),k=require("./main-iQPjQiHr.cjs");require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const c=require("./docsFragments-DUSjBI43.cjs");function C({style:e}){return r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:e,"aria-hidden":"true",children:r.jsx("circle",{cx:"12",cy:"12",r:"5",fill:"currentColor"})})}function j({style:e}){return r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:e,"aria-hidden":"true",children:r.jsx("path",{d:"M14 3a7 7 0 1 0 0 14 9 9 0 0 1 0-14z",fill:"currentColor"})})}const q={title:"Design System/Icon",component:a.Icon,tags:["autodocs"],decorators:[e=>r.jsxs(k.Main,{style:{padding:24},children:[r.jsx(a.ThemeSelect,{}),r.jsx("div",{style:{marginTop:16},children:r.jsx(e,{})})]})],parameters:{docs:{description:{component:`
Иконка с поддержкой тёмной темы: \`src\` / \`darkSrc\` для img или \`component\` / \`darkComponent\` для SVG как React-компонентов.

${c.ROOT_NOTE}

${c.importBlock("Icon","ThemeProvider","ThemeSelect")}
        `}}},argTypes:{src:{description:"URL изображения (светлая тема)."},darkSrc:{description:"URL для тёмной темы; если нет — используется src."},alt:{description:"Обязателен для ветки img."},component:{control:!1},darkComponent:{control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера, если не заданы width и height. По умолчанию m."}}},n={name:"Img с darkSrc",args:{size:"m",alt:"Демо"},render:e=>r.jsx(a.Icon,{...e,src:"https://placehold.co/32x32/2196f3/ffffff?text=L",darkSrc:"https://placehold.co/32x32/2196f3/121212?text=D",alt:"Демо"})},o={name:"Img без darkSrc",args:{size:"m",alt:"Одна картинка"},render:e=>r.jsx(a.Icon,{...e,src:"https://placehold.co/32x32/2196f3/ffffff?text=1",alt:"Одна картинка"})},t={name:"React-компоненты",args:{size:"m"},render:e=>r.jsx(a.Icon,{...e,component:C,darkComponent:j,style:{color:"#2196f3",...e.style}})},s={name:"Минимальный",args:{size:"m",alt:""},render:e=>r.jsx(a.Icon,{...e,src:"https://placehold.co/24x24/000000/ffffff?text=i",alt:""})},y=["ImagePair","ImageFallback","ComponentPair","Minimal"];var u,i,l;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "Img с darkSrc",
  args: {
    size: "m",
    alt: "Демо"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=L" darkSrc="https://placehold.co/32x32/2196f3/121212?text=D" alt="Демо" />
}`,...(l=(i=n.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var m,d,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Img без darkSrc",
  args: {
    size: "m",
    alt: "Одна картинка"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=1" alt="Одна картинка" />
}`,...(p=(d=o.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var f,g,x;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "React-компоненты",
  args: {
    size: "m"
  },
  render: args => <Icon {...args} component={SunIcon} darkComponent={MoonIcon} style={{
    color: "#2196f3",
    ...args.style
  }} />
}`,...(x=(g=t.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var h,I,S;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    size: "m",
    alt: ""
  },
  render: args => <Icon {...args} src="https://placehold.co/24x24/000000/ffffff?text=i" alt="" />
}`,...(S=(I=s.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};exports.ComponentPair=t;exports.ImageFallback=o;exports.ImagePair=n;exports.Minimal=s;exports.__namedExportsOrder=y;exports.default=q;
