import{j as e,u as _}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import{I as q}from"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import"./toggle-nG4SNKIR.js";import{M as $}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as P,i as G}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const J=["default","primary","secondary","success","error","warning"],y=[{key:"standard",label:"standart",props:{}},{key:"filled",label:"filled",props:{filled:!0}},{key:"outline",label:"outline",props:{outline:!0}},{key:"underlined",label:"underlined",props:{underlined:!0}}];function Q({size:r,dense:K,disabled:N,type:H}){const{colors:d}=_(),m={padding:12,border:`1px solid ${d.border}`,verticalAlign:"middle",minWidth:160},p={...m,color:d.textSecondary,fontSize:12,fontWeight:600,textAlign:"center"};return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16,color:d.textPrimary},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{...p,textAlign:"left",width:112},children:"color"}),y.map(a=>e.jsx("th",{style:p,children:a.label},a.key))]})}),e.jsx("tbody",{children:J.map(a=>e.jsxs("tr",{children:[e.jsx("th",{style:{...p,textAlign:"left"},children:a}),y.map(b=>e.jsx("td",{style:m,children:e.jsx(q,{...b.props,type:H,size:r,color:a==="default"?void 0:a,dense:K,disabled:N,label:"Label",placeholder:"Placeholder",defaultValue:""})},b.key))]},a))})]})})}const de={title:"Design System/Input",component:q,tags:["autodocs"],decorators:[r=>e.jsx($,{style:{padding:24},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`
Поле ввода с floating/stack label, секциями и вариантами оформления. Семантический \`type\`: \`text\`, \`number\`, \`key\` (поле + цифровая клавиатура).

${P}

${G("Input","Main")}

**Состав:** опционально \`label\`, \`placeholder\`, \`type\` (\`text\` | \`number\` | \`key\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`), \`size\` (\`xs\`–\`xl\`, по умолчанию \`m\`), \`value\` / \`defaultValue\`, \`onChange\`, \`disabled\`, \`readOnly\`, \`required\`, \`error\`, \`msg\`, \`hint\`, \`hideHint\`, \`hideMessage\`, \`leftSection\` / \`rightSection\`, \`before\` / \`after\`, флаги \`outline\` / \`filled\` / \`underlined\` / \`square\` / \`stackLabel\` / \`dense\`, \`style\`, \`inputStyle\`.

Для \`number\` и \`key\`: по умолчанию \`min={0}\`; \`max\` опционален; \`step\` (по умолчанию 1) задаёт шаг стрелок/колеса. \`wheel\` включает изменение значения колесом мыши в фокусе. У \`key\` скрыты native-стрелки, клавиатура появляется при фокусе поверх разметки (\`position: absolute\`); нажатие вызывает \`onChange\` (в том числе в controlled-режиме).

\`\`\`jsx
<Input label="Версия" type="key" placeholder="..." value={v} onChange={(e) => setV(e.target.value)} />
<Input label="Email" outline color="primary" hint="Рабочий адрес" />
\`\`\`
        `}}},argTypes:{type:{options:["text","number","key"],control:"radio",description:"Семантический тип поля."},color:{options:["primary","secondary","success","error","warning"],control:"select",description:"Акцент рамки и filled-фона."},label:{description:"Подпись; без stackLabel — floating."},placeholder:{description:"Подсказка в поле."},value:{control:"text"},disabled:{control:"boolean"},readOnly:{control:"boolean"},required:{control:"boolean"},error:{control:"boolean",description:"Состояние ошибки: красная рамка."},msg:{control:"text",description:"Сообщение об ошибке; видно при error."},hint:{control:"text",description:"Подсказка под полем."},outline:{control:"boolean"},filled:{control:"boolean"},underlined:{control:"boolean"},square:{control:"boolean"},stackLabel:{control:"boolean"},dense:{control:"boolean"},step:{control:"number",description:"Шаг для number/key и для wheel. По умолчанию 1."},wheel:{control:"boolean",description:"Колесо мыши меняет значение на step у number/key в фокусе."},min:{description:"Нижняя граница для number/key.",control:"number"},max:{description:"Верхняя граница для number/key.",control:"number"},leftSection:{control:!1},rightSection:{control:!1},before:{control:!1},after:{control:!1},style:{control:!1},inputStyle:{control:!1},size:{options:["xs","s","m","l","xl"],control:"select",description:"Шкала размера. По умолчанию m."}}},t={name:"Цвета и варианты",args:{type:"text",size:"m",dense:!1,disabled:!1},render:r=>e.jsx(Q,{type:r.type,size:r.size,dense:r.dense,disabled:r.disabled})},n={name:"Текст с подписью",args:{type:"text",label:"Название",placeholder:"...",defaultValue:""}},o={name:"Число",args:{type:"number",label:"Количество",placeholder:"0",defaultValue:""}},l={name:"Клавиатура (key)",args:{type:"key",label:"Версия",placeholder:"...",defaultValue:""}},u={name:"Минимальный",args:{placeholder:"..."}},s={name:"Секции",args:{label:"Поиск",leftSection:"⌕",rightSection:"↵",placeholder:"Запрос",defaultValue:""}},i={name:"Подсказка",args:{label:"Логин",hint:"Только латиница",defaultValue:""}},c={name:"С ошибкой",args:{type:"text",label:"Email",placeholder:"user@example.com",defaultValue:"not-an-email",error:!0,msg:"Введите корректный адрес электронной почты"}},pe=["VariantsMatrix","TextWithLabel","NumberField","KeyWithKeypad","Minimal","WithSections","WithHint","WithValidationError"];var h,g,f;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Цвета и варианты",
  args: {
    type: "text",
    size: "m",
    dense: false,
    disabled: false
  },
  render: args => <VariantsTable type={args.type} size={args.size} dense={args.dense} disabled={args.disabled} />
}`,...(f=(g=t.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var x,k,E;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Текст с подписью",
  args: {
    type: "text",
    label: "Название",
    placeholder: "...",
    defaultValue: ""
  }
}`,...(E=(k=n.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};var S,V,A;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Число",
  args: {
    type: "number",
    label: "Количество",
    placeholder: "0",
    defaultValue: ""
  }
}`,...(A=(V=o.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var j,B,D;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: "Клавиатура (key)",
  args: {
    type: "key",
    label: "Версия",
    placeholder: "...",
    defaultValue: ""
  }
}`,...(D=(B=l.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var W,C,z;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    placeholder: "..."
  }
}`,...(z=(C=u.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var F,T,w;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: "Секции",
  args: {
    label: "Поиск",
    leftSection: "⌕",
    rightSection: "↵",
    placeholder: "Запрос",
    defaultValue: ""
  }
}`,...(w=(T=s.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var M,O,v;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: "Подсказка",
  args: {
    label: "Логин",
    hint: "Только латиница",
    defaultValue: ""
  }
}`,...(v=(O=i.parameters)==null?void 0:O.docs)==null?void 0:v.source}}};var I,L,R;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: "С ошибкой",
  args: {
    type: "text",
    label: "Email",
    placeholder: "user@example.com",
    defaultValue: "not-an-email",
    error: true,
    msg: "Введите корректный адрес электронной почты"
  }
}`,...(R=(L=c.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};export{l as KeyWithKeypad,u as Minimal,o as NumberField,n as TextWithLabel,t as VariantsMatrix,i as WithHint,s as WithSections,c as WithValidationError,pe as __namedExportsOrder,de as default};
