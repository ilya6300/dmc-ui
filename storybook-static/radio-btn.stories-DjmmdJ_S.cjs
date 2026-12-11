"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const t=require("react/jsx-runtime"),g=require("react");require("./alert-DoICUwQ_.cjs");require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const p=require("./toggle-B0QtwM4o.cjs"),q=require("./main-iQPjQiHr.cjs");require("./iframe-Ccff-vFe.cjs");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const r=require("./docsFragments-DUSjBI43.cjs");function x({size:e}){const[n,i]=g.useState("more"),v=[{name:"Меньше",active:n==="less",action:()=>i("less")},{name:"Равно",active:n==="equal",action:()=>i("equal")},{name:"Больше",active:n==="more",action:()=>i("more")}];return t.jsx(p.RadioBtn,{items:v,size:e})}const B={title:"Design System/RadioBtn",component:p.RadioBtn,tags:["autodocs"],decorators:[e=>t.jsx(q.Main,{style:{padding:24},children:t.jsx(e,{})})],parameters:{docs:{description:{component:`
Горизонтальная группа chip-кнопок (кастомные «радио»). Состояние \`active\` и обработчик \`action\` задаются в каждом элементе \`items\`; взаимоисключение — на стороне родителя.

${r.ROOT_NOTE}

${r.importBlock("RadioBtn","Main")}

\`\`\`jsx
const [value, setValue] = useState("more");

<RadioBtn
  items={[
    { name: "Меньше", active: value === "less", action: () => setValue("less") },
    { name: "Равно", active: value === "equal", action: () => setValue("equal") },
    { name: "Больше", active: value === "more", action: () => setValue("more") },
  ]}
/>
\`\`\`

**Состав:** обязательно \`items\` (\`name\`, \`active\`, \`action\`); опционально \`size\` (\`xs\` | \`s\` | \`m\` | \`l\` | \`xl\`, по умолчанию \`m\`) и \`style\` на обёртке группы.
        `}}},argTypes:{items:{description:"Массив вариантов: name (подпись), active (выбран), action (клик).",control:!1},style:{description:"Стили корневой обёртки.",control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."}}},a={name:"Сравнение (Меньше / Равно / Больше)",args:{size:"m",items:[]},render:e=>t.jsx(x,{size:e.size})},s={name:"Минимальный",args:{items:[{name:"A",active:!0,action:()=>{}},{name:"B",active:!1,action:()=>{}}]}},C=["Comparison","Minimal"];var o,u,c;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: "Сравнение (Меньше / Равно / Больше)",
  args: {
    size: "m",
    items: []
  },
  render: args => <ComparisonDemo size={args.size} />
}`,...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var m,l,d;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    items: [{
      name: "A",
      active: true,
      action: () => {}
    }, {
      name: "B",
      active: false,
      action: () => {}
    }]
  }
}`,...(d=(l=s.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};exports.Comparison=a;exports.Minimal=s;exports.__namedExportsOrder=C;exports.default=B;
