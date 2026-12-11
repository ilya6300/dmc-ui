import{j as u,u as R}from"./iframe-BRw8iBto.js";import{A as r}from"./alert-CfhChN4Z.js";import{B as k}from"./button-COFhTUNQ.js";import{R as H,i as N}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";const m=["primary","secondary","success","warning","error"],M=["tonal","outline","filled"],J={title:"Design System/Alert",component:r,tags:["autodocs"],parameters:{docs:{description:{component:`
Блок обратной связи на странице: заголовок, текст, иконка, закрытие. Дефолт \`tonal\` — бледная заливка от семантического цвета и рамка (мягкий filled). Варианты — \`outline\`, \`filled\`. Toast — компоненты \`Message\` / \`Notification\`.

${H}

${N("Alert")}

**Состав:** \`children\` или \`title\` + \`children\` (описание, как antd \`description\`); \`color\`, \`variant\`, \`icon\`, \`showIcon\`, \`action\`, \`banner\`, \`closable\`, \`onClose\`, \`onClick\`, \`life\`, \`sticky\`, \`pauseOnHover\`, \`showProgress\`, \`style\`.
        `}}},argTypes:{title:{control:"text"},children:{control:"text"},color:{control:"select",options:m},variant:{control:"select",options:M},icon:{control:!1},closable:{control:"boolean"},life:{control:"number"},sticky:{control:"boolean"},style:{control:!1}}},t={name:"Основной",args:{title:"Обратите внимание",children:"Краткое пояснение для пользователя.",color:"primary",variant:"tonal",closable:!0},render:n=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(r,{...n,icon:u.jsx("span",{"aria-hidden":!0,children:"ℹ️"})})})},s={name:"Минимальный",args:{children:"Только текст без заголовка.",color:"secondary"},render:n=>u.jsx("div",{style:{maxWidth:360,padding:16},children:u.jsx(r,{...n})})};function V(){const{colors:n}=R(),o={padding:8,verticalAlign:"top"};return u.jsx("div",{style:{padding:16,color:n.textPrimary},children:u.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",maxWidth:900},children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{style:o}),m.map(e=>u.jsx("th",{style:{...o,fontSize:12},children:e},e))]})}),u.jsx("tbody",{children:M.map(e=>u.jsxs("tr",{children:[u.jsx("th",{style:{...o,textAlign:"left",fontSize:12},children:e}),m.map(p=>u.jsx("td",{style:o,children:u.jsx(r,{title:"Заголовок",color:p,variant:e,children:"Текст"})},p))]},e))})]})})}const a={name:"Цвета и варианты",render:()=>u.jsx(V,{})},i={name:"showIcon",render:()=>u.jsxs("div",{style:{maxWidth:420,padding:16,display:"flex",flexDirection:"column",gap:10},children:[u.jsx(r,{title:"Успех",showIcon:!0,color:"success",children:"Встроенная иконка по цвету."}),u.jsx(r,{showIcon:!0,color:"warning",children:"Без заголовка"})]})},l={name:"action",render:()=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(r,{title:"Обновление",showIcon:!0,color:"primary",closable:!0,action:u.jsx(k,{type:"button",variant:"outline",children:"Подробнее"}),children:"Доступна новая версия."})})},c={name:"Banner",render:()=>u.jsx(r,{title:"Техработы",banner:!0,showIcon:!0,color:"warning",closable:!0,children:"Сервис может быть недоступен до 18:00."})},d={name:"Прогресс авто-скрытия",render:()=>u.jsx("div",{style:{maxWidth:420,padding:16},children:u.jsx(r,{showIcon:!0,color:"primary",life:8e3,showProgress:!0,pauseOnHover:!0,closable:!0,children:"Наведите курсор, чтобы приостановить таймер."})})},K=["Default","Minimal","Matrix","WithShowIcon","WithAction","Banner","WithProgress"];var h,x,g;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(g=(x=t.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var y,E,A;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(A=(E=s.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var j,D,f;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: "Цвета и варианты",
  render: () => <ColorVariantGrid />
}`,...(f=(D=a.parameters)==null?void 0:D.docs)==null?void 0:f.source}}};var v,w,B;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(B=(w=i.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var b,F,W;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(W=(F=l.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var C,I,S;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Banner",
  render: () => <Alert title="Техработы" banner showIcon color="warning" closable>\r
      Сервис может быть недоступен до 18:00.\r
    </Alert>
}`,...(S=(I=c.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};var O,P,T;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: "Прогресс авто-скрытия",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert showIcon color="primary" life={8000} showProgress pauseOnHover closable>\r
        Наведите курсор, чтобы приостановить таймер.\r
      </Alert>\r
    </div>
}`,...(T=(P=d.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};export{c as Banner,t as Default,a as Matrix,s as Minimal,l as WithAction,d as WithProgress,i as WithShowIcon,K as __namedExportsOrder,J as default};
