"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const u=require("react/jsx-runtime"),e=require("./alert-DoICUwQ_.cjs"),_=require("./button-BMYOaCV4.cjs"),h=require("./docsFragments-DUSjBI43.cjs"),k=require("./iframe-Ccff-vFe.cjs"),m=["primary","secondary","success","warning","error"],q=["tonal","outline","filled"],R={title:"Design System/Alert",component:e.Alert,tags:["autodocs"],parameters:{docs:{description:{component:`
Блок обратной связи на странице: заголовок, текст, иконка, закрытие. Дефолт \`tonal\` — бледная заливка от семантического цвета и рамка (мягкий filled). Варианты — \`outline\`, \`filled\`. Toast — компоненты \`Message\` / \`Notification\`.

${h.ROOT_NOTE}

${h.importBlock("Alert")}

**Состав:** \`children\` или \`title\` + \`children\` (описание, как antd \`description\`); \`color\`, \`variant\`, \`icon\`, \`showIcon\`, \`action\`, \`banner\`, \`closable\`, \`onClose\`, \`onClick\`, \`life\`, \`sticky\`, \`pauseOnHover\`, \`showProgress\`, \`style\`.
        `}}},argTypes:{title:{control:"text"},children:{control:"text"},color:{control:"select",options:m},variant:{control:"select",options:q},icon:{control:!1},closable:{control:"boolean"},life:{control:"number"},sticky:{control:"boolean"},style:{control:!1}}},t={name:"Основной",args:{title:"Обратите внимание",children:"Краткое пояснение для пользователя.",color:"primary",variant:"tonal",closable:!0},render:n=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(e.Alert,{...n,icon:u.jsx("span",{"aria-hidden":!0,children:"ℹ️"})})})},o={name:"Минимальный",args:{children:"Только текст без заголовка.",color:"secondary"},render:n=>u.jsx("div",{style:{maxWidth:360,padding:16},children:u.jsx(e.Alert,{...n})})};function H(){const{colors:n}=k.useTheme(),d={padding:8,verticalAlign:"top"};return u.jsx("div",{style:{padding:16,color:n.textPrimary},children:u.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",maxWidth:900},children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{style:d}),m.map(r=>u.jsx("th",{style:{...d,fontSize:12},children:r},r))]})}),u.jsx("tbody",{children:q.map(r=>u.jsxs("tr",{children:[u.jsx("th",{style:{...d,textAlign:"left",fontSize:12},children:r}),m.map(p=>u.jsx("td",{style:d,children:u.jsx(e.Alert,{title:"Заголовок",color:p,variant:r,children:"Текст"})},p))]},r))})]})})}const s={name:"Цвета и варианты",render:()=>u.jsx(H,{})},a={name:"showIcon",render:()=>u.jsxs("div",{style:{maxWidth:420,padding:16,display:"flex",flexDirection:"column",gap:10},children:[u.jsx(e.Alert,{title:"Успех",showIcon:!0,color:"success",children:"Встроенная иконка по цвету."}),u.jsx(e.Alert,{showIcon:!0,color:"warning",children:"Без заголовка"})]})},i={name:"action",render:()=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(e.Alert,{title:"Обновление",showIcon:!0,color:"primary",closable:!0,action:u.jsx(_.Button,{type:"button",variant:"outline",children:"Подробнее"}),children:"Доступна новая версия."})})},l={name:"Banner",render:()=>u.jsx(e.Alert,{title:"Техработы",banner:!0,showIcon:!0,color:"warning",closable:!0,children:"Сервис может быть недоступен до 18:00."})},c={name:"Прогресс авто-скрытия",render:()=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(e.Alert,{showIcon:!0,color:"primary",life:8e3,showProgress:!0,pauseOnHover:!0,closable:!0,children:"Наведите курсор, чтобы приостановить таймер."})})},N=["Default","Minimal","Matrix","WithShowIcon","WithAction","Banner","WithProgress"];var x,g,y;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Основной",
  args: {
    title: "Обратите внимание",
    children: "Краткое пояснение для пользователя.",
    color: "primary",
    variant: "tonal",
    closable: true
  },
  render: args => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert {...args} icon={<span aria-hidden>ℹ️</span>} />\r
    </div>
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var A,E,j;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "Только текст без заголовка.",
    color: "secondary"
  },
  render: args => <div style={{
    maxWidth: 360,
    padding: 16
  }}>\r
      <Alert {...args} />\r
    </div>
}`,...(j=(E=o.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var D,v,w;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: "Цвета и варианты",
  render: () => <ColorVariantGrid />
}`,...(w=(v=s.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var b,f,B;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "showIcon",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 10
  }}>\r
      <Alert title="Успех" showIcon color="success">\r
        Встроенная иконка по цвету.\r
      </Alert>\r
      <Alert showIcon color="warning">\r
        Без заголовка\r
      </Alert>\r
    </div>
}`,...(B=(f=a.parameters)==null?void 0:f.docs)==null?void 0:B.source}}};var W,F,I;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: "action",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert title="Обновление" showIcon color="primary" closable action={<Button type="button" variant="outline">\r
            Подробнее\r
          </Button>}>\r
        Доступна новая версия.\r
      </Alert>\r
    </div>
}`,...(I=(F=i.parameters)==null?void 0:F.docs)==null?void 0:I.source}}};var S,C,O;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Banner",
  render: () => <Alert title="Техработы" banner showIcon color="warning" closable>\r
      Сервис может быть недоступен до 18:00.\r
    </Alert>
}`,...(O=(C=l.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var M,P,T;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: "Прогресс авто-скрытия",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert showIcon color="primary" life={8000} showProgress pauseOnHover closable>\r
        Наведите курсор, чтобы приостановить таймер.\r
      </Alert>\r
    </div>
}`,...(T=(P=c.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};exports.Banner=l;exports.Default=t;exports.Matrix=s;exports.Minimal=o;exports.WithAction=i;exports.WithProgress=c;exports.WithShowIcon=a;exports.__namedExportsOrder=N;exports.default=R;
