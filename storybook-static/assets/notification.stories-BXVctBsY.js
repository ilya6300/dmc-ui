import{f as l,j as e,N as p}from"./iframe-BRw8iBto.js";import{n as D}from"./map-level-C1YbwwZO.js";import{B as i}from"./button-COFhTUNQ.js";import{R as C,i as k}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";const s=new Map,d=3e3;function j(t){if(typeof t!="string")return!0;const n=Date.now(),o=s.get(t);return o!=null&&n-o<d?!1:(s.set(t,n),setTimeout(()=>{s.delete(t)},d),!0)}function b(t){!t.key&&!j(t.message)||l.pushNotification(D(t),{placement:t.placement,key:t.key})}function r(t,n,o,v){b({...v,title:o?n:void 0,message:o||n,type:t})}const u={open:t=>{b(t)},error:(t,n,o)=>{r("error",t,n,o)},success:(t,n,o)=>{r("success",t,n,o)},info:(t,n,o)=>{r("info",t,n,o)},warning:(t,n,o)=>{r("warning",t,n,o)},danger:(t,n,o)=>{r("warning",t,n,o)},alert:(t,n,o)=>{r("info",t,n,o)},config:t=>{l.patchNotificationConfig(t)},destroy:t=>{l.destroyNotification(t)}};function E(){return e.jsxs("div",{style:{padding:24,display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(i,{type:"button",onClick:()=>u.success("Успех","Операция выполнена"),children:"notification.success"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.error("Ошибка","Не удалось сохранить"),children:"notification.error"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.open({message:"Снизу слева",type:"info",placement:"bottomLeft"}),children:"bottomLeft"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.open({title:"По центру сверху",message:"placement top",placement:"top",showProgress:!0}),children:"placement top"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.open({message:"По центру экрана",type:"success",placement:"center"}),children:"placement center"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>{const t="demo-key";u.open({key:t,title:"С ключом",message:"destroy(key) закроет",actions:e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.destroy(t),children:"Закрыть"})})},children:"key + actions"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>{u.config({placement:"topLeft",maxCount:2}),u.success("Config","Следующие — topLeft")},children:"notification.config"}),e.jsx(i,{type:"button",variant:"outline",onClick:()=>u.destroy(),children:"destroy all"})]})}const S={title:"Design System/Notification",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Компонент \`Notification\` — карточка toast: surface, тень, акцент слева, заголовок, \`action\`, close.

Imperative \`notification\` (как antd): \`open\`, \`success\` / \`error\` / \`info\` / \`warning\`, \`config\`, \`destroy(key?)\`.
Хост в \`ThemeProvider\` (\`FeedbackHost\`); состояние — \`feedbackStore\`.

**Позиция:** \`placement\` в payload — \`top\` | \`topLeft\` | \`topRight\` | \`bottom\` | \`bottomLeft\` | \`bottomRight\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`notification.config({ placement, top, bottom, maxCount, duration })\`. \`top\` / \`bottom\` из config — для краёв с префиксом \`top\` / \`bottom\`, не для \`center*\`.

${C}

${k("ThemeProvider","notification","Button")}
        `}}}},a={name:"Imperative API",render:()=>e.jsx(E,{})},c={name:"Компонент",render:()=>e.jsxs("div",{style:{padding:24,display:"flex",flexDirection:"column",gap:12,maxWidth:420},children:[e.jsx(p,{title:"Обновление",color:"primary",children:"Доступна новая версия приложения."}),e.jsx(p,{title:"Подтвердите действие",color:"warning",action:e.jsxs(e.Fragment,{children:[e.jsx(i,{type:"button",variant:"outline",children:"Отмена"}),e.jsx(i,{type:"button",children:"Подтвердить"})]}),children:"Изменения нельзя отменить."})]})},I=["Default","ComponentPreview"];var f,m,y;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Imperative API",
  render: () => <NotificationDemo />
}`,...(y=(m=a.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var g,x,h;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(h=(x=c.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};export{c as ComponentPreview,a as Default,I as __namedExportsOrder,S as default};
