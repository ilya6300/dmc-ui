import{j as s,r as v}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{R as l}from"./toggle-nG4SNKIR.js";import{M as x}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as g,i as f}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";function B({size:e}){const[o,i]=v.useState("more"),d=[{name:"Меньше",active:o==="less",action:()=>i("less")},{name:"Равно",active:o==="equal",action:()=>i("equal")},{name:"Больше",active:o==="more",action:()=>i("more")}];return s.jsx(l,{items:d,size:e})}const h={title:"Design System/RadioBtn",component:l,tags:["autodocs"],decorators:[e=>s.jsx(x,{style:{padding:24},children:s.jsx(e,{})})],parameters:{docs:{description:{component:`
Горизонтальная группа chip-кнопок (кастомные «радио»). Состояние \`active\` и обработчик \`action\` задаются в каждом элементе \`items\`; взаимоисключение — на стороне родителя.

${g}

${f("RadioBtn","Main")}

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
        `}}},argTypes:{items:{description:"Массив вариантов: name (подпись), active (выбран), action (клик).",control:!1},style:{description:"Стили корневой обёртки.",control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."}}},a={name:"Сравнение (Меньше / Равно / Больше)",args:{size:"m",items:[]},render:e=>s.jsx(B,{size:e.size})},t={name:"Минимальный",args:{items:[{name:"A",active:!0,action:()=>{}},{name:"B",active:!1,action:()=>{}}]}},A=["Comparison","Minimal"];var n,r,m;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: "Сравнение (Меньше / Равно / Больше)",
  args: {
    size: "m",
    items: []
  },
  render: args => <ComparisonDemo size={args.size} />
}`,...(m=(r=a.parameters)==null?void 0:r.docs)==null?void 0:m.source}}};var u,c,p;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};export{a as Comparison,t as Minimal,A as __namedExportsOrder,h as default};
