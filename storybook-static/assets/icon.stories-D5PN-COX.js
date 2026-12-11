import{j as e}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{I as o,T as S}from"./toggle-nG4SNKIR.js";import{M as k}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as j,i as C}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";function D({style:r}){return e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:r,"aria-hidden":"true",children:e.jsx("circle",{cx:"12",cy:"12",r:"5",fill:"currentColor"})})}function z({style:r}){return e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:r,"aria-hidden":"true",children:e.jsx("path",{d:"M14 3a7 7 0 1 0 0 14 9 9 0 0 1 0-14z",fill:"currentColor"})})}const b={title:"Design System/Icon",component:o,tags:["autodocs"],decorators:[r=>e.jsxs(k,{style:{padding:24},children:[e.jsx(S,{}),e.jsx("div",{style:{marginTop:16},children:e.jsx(r,{})})]})],parameters:{docs:{description:{component:`
Иконка с поддержкой тёмной темы: \`src\` / \`darkSrc\` для img или \`component\` / \`darkComponent\` для SVG как React-компонентов.

${j}

${C("Icon","ThemeProvider","ThemeSelect")}
        `}}},argTypes:{src:{description:"URL изображения (светлая тема)."},darkSrc:{description:"URL для тёмной темы; если нет — используется src."},alt:{description:"Обязателен для ветки img."},component:{control:!1},darkComponent:{control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера, если не заданы width и height. По умолчанию m."}}},t={name:"Img с darkSrc",args:{size:"m",alt:"Демо"},render:r=>e.jsx(o,{...r,src:"https://placehold.co/32x32/2196f3/ffffff?text=L",darkSrc:"https://placehold.co/32x32/2196f3/121212?text=D",alt:"Демо"})},a={name:"Img без darkSrc",args:{size:"m",alt:"Одна картинка"},render:r=>e.jsx(o,{...r,src:"https://placehold.co/32x32/2196f3/ffffff?text=1",alt:"Одна картинка"})},s={name:"React-компоненты",args:{size:"m"},render:r=>e.jsx(o,{...r,component:D,darkComponent:z,style:{color:"#2196f3",...r.style}})},n={name:"Минимальный",args:{size:"m",alt:""},render:r=>e.jsx(o,{...r,src:"https://placehold.co/24x24/000000/ffffff?text=i",alt:""})},U=["ImagePair","ImageFallback","ComponentPair","Minimal"];var c,m,i;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "Img с darkSrc",
  args: {
    size: "m",
    alt: "Демо"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=L" darkSrc="https://placehold.co/32x32/2196f3/121212?text=D" alt="Демо" />
}`,...(i=(m=t.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var u,p,l;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "Img без darkSrc",
  args: {
    size: "m",
    alt: "Одна картинка"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=1" alt="Одна картинка" />
}`,...(l=(p=a.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var d,f,g;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: "React-компоненты",
  args: {
    size: "m"
  },
  render: args => <Icon {...args} component={SunIcon} darkComponent={MoonIcon} style={{
    color: "#2196f3",
    ...args.style
  }} />
}`,...(g=(f=s.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var x,h,I;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    size: "m",
    alt: ""
  },
  render: args => <Icon {...args} src="https://placehold.co/24x24/000000/ffffff?text=i" alt="" />
}`,...(I=(h=n.parameters)==null?void 0:h.docs)==null?void 0:I.source}}};export{s as ComponentPair,a as ImageFallback,t as ImagePair,n as Minimal,U as __namedExportsOrder,b as default};
