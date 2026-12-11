"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const n=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const x=require("./toggle-B0QtwM4o.cjs"),b=require("./main-iQPjQiHr.cjs");require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const o=require("./docsFragments-DUSjBI43.cjs"),{useArgs:T}=__STORYBOOK_MODULE_PREVIEW_API__;function v(e){const[,O]=T(),{variant:h="switch"}=e;return n.jsx(x.Toggle,{...e,onChange:h==="text"?e.onChange:E=>O({active:E})})}const y={title:"Design System/Toggle",component:x.Toggle,tags:["autodocs"],render:v,decorators:[e=>n.jsx(b.Main,{style:{padding:24},children:n.jsx(e,{})})],parameters:{docs:{description:{component:`
Переключатель. Размер и состояния — классы \`dmc-toggle\` и шкала \`size\`. \`variant="text"\` — только подпись.

${o.ROOT_NOTE}

${o.importBlock("Toggle","Main")}

\`\`\`jsx
<Toggle active={on} label="Мои" onChange={setOn} />
\`\`\`
        `}}},argTypes:{active:{control:"boolean"},label:{description:"Подпись."},variant:{options:["switch","text"],control:"radio"},style:{description:"Стили на кнопке-обёртке.",control:!1},disabled:{control:"boolean"},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."},onChange:{control:!1}}},r={name:"С подписью",args:{active:!0,label:"Мои"}},t={name:"Только switch",args:{active:!1}},a={name:"Только текст",args:{variant:"text",label:"Подпись без переключателя"}},q=["WithLabel","SwitchOnly","TextOnly"];var s,u,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: "С подписью",
  args: {
    active: true,
    label: "Мои"
  }
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var i,l,g;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "Только switch",
  args: {
    active: false
  }
}`,...(g=(l=t.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var d,m,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: "Только текст",
  args: {
    variant: "text",
    label: "Подпись без переключателя"
  }
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};exports.SwitchOnly=t;exports.TextOnly=a;exports.WithLabel=r;exports.__namedExportsOrder=q;exports.default=y;
