"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),s=require("./iframe-Ccff-vFe.cjs"),D=require("./map-level-DSx7Pe0z.cjs"),u=require("./button-BMYOaCV4.cjs"),p=require("./docsFragments-DUSjBI43.cjs"),l=new Map,d=3e3;function k(t){if(typeof t!="string")return!0;const n=Date.now(),o=l.get(t);return o!=null&&n-o<d?!1:(l.set(t,n),setTimeout(()=>{l.delete(t)},d),!0)}function h(t){!t.key&&!k(t.message)||s.feedbackStore.pushNotification(D.notifyPayloadToNotificationInput(t),{placement:t.placement,key:t.key})}function r(t,n,o,v){h({...v,title:o?n:void 0,message:o||n,type:t})}const i={open:t=>{h(t)},error:(t,n,o)=>{r("error",t,n,o)},success:(t,n,o)=>{r("success",t,n,o)},info:(t,n,o)=>{r("info",t,n,o)},warning:(t,n,o)=>{r("warning",t,n,o)},danger:(t,n,o)=>{r("warning",t,n,o)},alert:(t,n,o)=>{r("info",t,n,o)},config:t=>{s.feedbackStore.patchNotificationConfig(t)},destroy:t=>{s.feedbackStore.destroyNotification(t)}};function C(){return e.jsxs("div",{style:{padding:24,display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(u.Button,{type:"button",onClick:()=>i.success("Успех","Операция выполнена"),children:"notification.success"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.error("Ошибка","Не удалось сохранить"),children:"notification.error"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.open({message:"Снизу слева",type:"info",placement:"bottomLeft"}),children:"bottomLeft"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.open({title:"По центру сверху",message:"placement top",placement:"top",showProgress:!0}),children:"placement top"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.open({message:"По центру экрана",type:"success",placement:"center"}),children:"placement center"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>{const t="demo-key";i.open({key:t,title:"С ключом",message:"destroy(key) закроет",actions:e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.destroy(t),children:"Закрыть"})})},children:"key + actions"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>{i.config({placement:"topLeft",maxCount:2}),i.success("Config","Следующие — topLeft")},children:"notification.config"}),e.jsx(u.Button,{type:"button",variant:"outline",onClick:()=>i.destroy(),children:"destroy all"})]})}const B={title:"Design System/Notification",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Компонент \`Notification\` — карточка toast: surface, тень, акцент слева, заголовок, \`action\`, close.

Imperative \`notification\` (как antd): \`open\`, \`success\` / \`error\` / \`info\` / \`warning\`, \`config\`, \`destroy(key?)\`.
Хост в \`ThemeProvider\` (\`FeedbackHost\`); состояние — \`feedbackStore\`.

**Позиция:** \`placement\` в payload — \`top\` | \`topLeft\` | \`topRight\` | \`bottom\` | \`bottomLeft\` | \`bottomRight\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`notification.config({ placement, top, bottom, maxCount, duration })\`. \`top\` / \`bottom\` из config — для краёв с префиксом \`top\` / \`bottom\`, не для \`center*\`.

${p.ROOT_NOTE}

${p.importBlock("ThemeProvider","notification","Button")}
        `}}}},a={name:"Imperative API",render:()=>e.jsx(C,{})},c={name:"Компонент",render:()=>e.jsxs("div",{style:{padding:24,display:"flex",flexDirection:"column",gap:12,maxWidth:420},children:[e.jsx(s.Notification,{title:"Обновление",color:"primary",children:"Доступна новая версия приложения."}),e.jsx(s.Notification,{title:"Подтвердите действие",color:"warning",action:e.jsxs(e.Fragment,{children:[e.jsx(u.Button,{type:"button",variant:"outline",children:"Отмена"}),e.jsx(u.Button,{type:"button",children:"Подтвердить"})]}),children:"Изменения нельзя отменить."})]})},j=["Default","ComponentPreview"];var f,m,y;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Imperative API",
  render: () => <NotificationDemo />
}`,...(y=(m=a.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var g,x,b;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: "Компонент",
  render: () => <div style={{
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    maxWidth: 420
  }}>\r
      <Notification title="Обновление" color="primary">\r
        Доступна новая версия приложения.\r
      </Notification>\r
      <Notification title="Подтвердите действие" color="warning" action={<>\r
            <Button type="button" variant="outline">\r
              Отмена\r
            </Button>\r
            <Button type="button">Подтвердить</Button>\r
          </>}>\r
        Изменения нельзя отменить.\r
      </Notification>\r
    </div>
}`,...(b=(x=c.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};exports.ComponentPreview=c;exports.Default=a;exports.__namedExportsOrder=j;exports.default=B;
