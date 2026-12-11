"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");const N=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");require("./toggle-B0QtwM4o.cjs");const P=require("./main-iQPjQiHr.cjs"),$=require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const y=require("./docsFragments-DUSjBI43.cjs"),G=["default","primary","secondary","success","error","warning"],h=[{key:"standard",label:"standart",props:{}},{key:"filled",label:"filled",props:{filled:!0}},{key:"outline",label:"outline",props:{outline:!0}},{key:"underlined",label:"underlined",props:{underlined:!0}}];function J({size:r,dense:_,disabled:H,type:R}){const{colors:d}=$.useTheme(),m={padding:12,border:`1px solid ${d.border}`,verticalAlign:"middle",minWidth:160},p={...m,color:d.textSecondary,fontSize:12,fontWeight:600,textAlign:"center"};return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16,color:d.textPrimary},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{...p,textAlign:"left",width:112},children:"color"}),h.map(a=>e.jsx("th",{style:p,children:a.label},a.key))]})}),e.jsx("tbody",{children:G.map(a=>e.jsxs("tr",{children:[e.jsx("th",{style:{...p,textAlign:"left"},children:a}),h.map(b=>e.jsx("td",{style:m,children:e.jsx(N.Input,{...b.props,type:R,size:r,color:a==="default"?void 0:a,dense:_,disabled:H,label:"Label",placeholder:"Placeholder",defaultValue:""})},b.key))]},a))})]})})}const Q={title:"Design System/Input",component:N.Input,tags:["autodocs"],decorators:[r=>e.jsx(P.Main,{style:{padding:24},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`
Поле ввода с floating/stack label, секциями и вариантами оформления. Семантический \`type\`: \`text\`, \`number\`, \`key\` (поле + цифровая клавиатура).

${y.ROOT_NOTE}

${y.importBlock("Input","Main")}

**Состав:** опционально \`label\`, \`placeholder\`, \`type\` (\`text\` | \`number\` | \`key\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`), \`size\` (\`xs\`–\`xl\`, по умолчанию \`m\`), \`value\` / \`defaultValue\`, \`onChange\`, \`disabled\`, \`readOnly\`, \`required\`, \`error\`, \`msg\`, \`hint\`, \`hideHint\`, \`hideMessage\`, \`leftSection\` / \`rightSection\`, \`before\` / \`after\`, флаги \`outline\` / \`filled\` / \`underlined\` / \`square\` / \`stackLabel\` / \`dense\`, \`style\`, \`inputStyle\`.

Для \`number\` и \`key\`: по умолчанию \`min={0}\`; \`max\` опционален; \`step\` (по умолчанию 1) задаёт шаг стрелок/колеса. \`wheel\` включает изменение значения колесом мыши в фокусе. У \`key\` скрыты native-стрелки, клавиатура появляется при фокусе поверх разметки (\`position: absolute\`); нажатие вызывает \`onChange\` (в том числе в controlled-режиме).

\`\`\`jsx
<Input label="Версия" type="key" placeholder="..." value={v} onChange={(e) => setV(e.target.value)} />
<Input label="Email" outline color="primary" hint="Рабочий адрес" />
\`\`\`
        `}}},argTypes:{type:{options:["text","number","key"],control:"radio",description:"Семантический тип поля."},color:{options:["primary","secondary","success","error","warning"],control:"select",description:"Акцент рамки и filled-фона."},label:{description:"Подпись; без stackLabel — floating."},placeholder:{description:"Подсказка в поле."},value:{control:"text"},disabled:{control:"boolean"},readOnly:{control:"boolean"},required:{control:"boolean"},error:{control:"boolean",description:"Состояние ошибки: красная рамка."},msg:{control:"text",description:"Сообщение об ошибке; видно при error."},hint:{control:"text",description:"Подсказка под полем."},outline:{control:"boolean"},filled:{control:"boolean"},underlined:{control:"boolean"},square:{control:"boolean"},stackLabel:{control:"boolean"},dense:{control:"boolean"},step:{control:"number",description:"Шаг для number/key и для wheel. По умолчанию 1."},wheel:{control:"boolean",description:"Колесо мыши меняет значение на step у number/key в фокусе."},min:{description:"Нижняя граница для number/key.",control:"number"},max:{description:"Верхняя граница для number/key.",control:"number"},leftSection:{control:!1},rightSection:{control:!1},before:{control:!1},after:{control:!1},style:{control:!1},inputStyle:{control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."}}},t={name:"Цвета и варианты",args:{type:"text",size:"m",dense:!1,disabled:!1},render:r=>e.jsx(J,{type:r.type,size:r.size,dense:r.dense,disabled:r.disabled})},n={name:"Текст с подписью",args:{type:"text",label:"Название",placeholder:"...",defaultValue:""}},u={name:"Число",args:{type:"number",label:"Количество",placeholder:"0",defaultValue:""}},l={name:"Клавиатура (key)",args:{type:"key",label:"Версия",placeholder:"...",defaultValue:""}},o={name:"Минимальный",args:{placeholder:"..."}},s={name:"Секции",args:{label:"Поиск",leftSection:"⌕",rightSection:"↵",placeholder:"Запрос",defaultValue:""}},i={name:"Подсказка",args:{label:"Логин",hint:"Только латиница",defaultValue:""}},c={name:"С ошибкой",args:{type:"text",label:"Email",placeholder:"user@example.com",defaultValue:"not-an-email",error:!0,msg:"Введите корректный адрес электронной почты"}},U=["VariantsMatrix","TextWithLabel","NumberField","KeyWithKeypad","Minimal","WithSections","WithHint","WithValidationError"];var g,f,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: "Цвета и варианты",
  args: {
    type: "text",
    size: "m",
    dense: false,
    disabled: false
  },
  render: args => <VariantsTable type={args.type} size={args.size} dense={args.dense} disabled={args.disabled} />
}`,...(x=(f=t.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var S,E,k;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Текст с подписью",
  args: {
    type: "text",
    label: "Название",
    placeholder: "...",
    defaultValue: ""
  }
}`,...(k=(E=n.parameters)==null?void 0:E.docs)==null?void 0:k.source}}};var V,A,j;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: "Число",
  args: {
    type: "number",
    label: "Количество",
    placeholder: "0",
    defaultValue: ""
  }
}`,...(j=(A=u.parameters)==null?void 0:A.docs)==null?void 0:j.source}}};var W,q,B;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: "Клавиатура (key)",
  args: {
    type: "key",
    label: "Версия",
    placeholder: "...",
    defaultValue: ""
  }
}`,...(B=(q=l.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var D,T,F;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    placeholder: "..."
  }
}`,...(F=(T=o.parameters)==null?void 0:T.docs)==null?void 0:F.source}}};var C,M,O;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Секции",
  args: {
    label: "Поиск",
    leftSection: "⌕",
    rightSection: "↵",
    placeholder: "Запрос",
    defaultValue: ""
  }
}`,...(O=(M=s.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var z,v,w;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: "Подсказка",
  args: {
    label: "Логин",
    hint: "Только латиница",
    defaultValue: ""
  }
}`,...(w=(v=i.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var L,I,K;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: "С ошибкой",
  args: {
    type: "text",
    label: "Email",
    placeholder: "user@example.com",
    defaultValue: "not-an-email",
    error: true,
    msg: "Введите корректный адрес электронной почты"
  }
}`,...(K=(I=c.parameters)==null?void 0:I.docs)==null?void 0:K.source}}};exports.KeyWithKeypad=l;exports.Minimal=o;exports.NumberField=u;exports.TextWithLabel=n;exports.VariantsMatrix=t;exports.WithHint=i;exports.WithSections=s;exports.WithValidationError=c;exports.__namedExportsOrder=U;exports.default=Q;
