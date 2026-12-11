import{j as a}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{c as d}from"./toggle-nG4SNKIR.js";import{M as O}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as v,i as b}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const{useArgs:T}=__STORYBOOK_MODULE_PREVIEW_API__;function f(e){const[,x]=T(),{variant:E="switch"}=e;return a.jsx(d,{...e,onChange:E==="text"?e.onChange:h=>x({active:h})})}const D={title:"Design System/Toggle",component:d,tags:["autodocs"],render:f,decorators:[e=>a.jsx(O,{style:{padding:24},children:a.jsx(e,{})})],parameters:{docs:{description:{component:`
Переключатель. Размер и состояния — классы \`dmc-toggle\` и шкала \`size\`. \`variant="text"\` — только подпись.

${v}

${b("Toggle","Main")}

\`\`\`jsx
<Toggle active={on} label="Мои" onChange={setOn} />
\`\`\`
        `}}},argTypes:{active:{control:"boolean"},label:{description:"Подпись."},variant:{options:["switch","text"],control:"radio"},style:{description:"Стили на кнопке-обёртке.",control:!1},disabled:{control:"boolean"},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."},onChange:{control:!1}}},t={name:"С подписью",args:{active:!0,label:"Мои"}},o={name:"Только switch",args:{active:!1}},r={name:"Только текст",args:{variant:"text",label:"Подпись без переключателя"}},I=["WithLabel","SwitchOnly","TextOnly"];var s,n,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: "С подписью",
  args: {
    active: true,
    label: "Мои"
  }
}`,...(u=(n=t.parameters)==null?void 0:n.docs)==null?void 0:u.source}}};var i,c,l;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "Только switch",
  args: {
    active: false
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var m,p,g;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Только текст",
  args: {
    variant: "text",
    label: "Подпись без переключателя"
  }
}`,...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};export{o as SwitchOnly,r as TextOnly,t as WithLabel,I as __namedExportsOrder,D as default};
