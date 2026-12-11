"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const s=require("react/jsx-runtime"),t=require("./iframe-Ccff-vFe.cjs"),h=require("react"),C=require("./map-level-DSx7Pe0z.cjs"),a=require("./button-BMYOaCV4.cjs"),l=require("./docsFragments-DUSjBI43.cjs"),S={destroy:()=>{}};function D(o){return{placement:o.placement,key:o.key}}function x(){const o=e=>{const n=C.messagePayloadToMessageInput(e),u=D(e),b=t.feedbackStore.getConfigSnapshot().message.maxCount??t.DEFAULT_MESSAGE_MAX_COUNT;if(e.type==="loading"){const k=t.feedbackStore.showMessage(n,u);return{destroy:()=>{t.feedbackStore.removeMessage(k)}}}if(b===1&&!e.key){t.feedbackStore.replaceMessage(n,u);return}const v=t.feedbackStore.showMessage(n,u);return e.key?{destroy:()=>{t.feedbackStore.destroyMessage(e.key)}}:{destroy:()=>{t.feedbackStore.removeMessage(v)}}},r=e=>(n,u)=>{o({...u,content:n,type:e})};return{open:o,success:r("success"),error:r("error"),info:r("info"),warning:r("warning"),loading:(e,n)=>o({...n,content:e,type:"loading"})??S,config:e=>{t.feedbackStore.patchMessageConfig(e)},destroy:e=>{t.feedbackStore.destroyMessage(e)}}}const d=x();function E(){return h.useMemo(()=>x(),[])}function j(){const o=E();return s.jsxs("div",{style:{padding:24,display:"flex",flexWrap:"wrap",gap:8},children:[s.jsx(a.Button,{type:"button",onClick:()=>d.success("Сохранено"),children:"message.success"}),s.jsx(a.Button,{type:"button",variant:"outline",onClick:()=>o.info("Через useMessage"),children:"useMessage.info"}),s.jsx(a.Button,{type:"button",variant:"outline",onClick:()=>{const r=o.loading("Загрузка…");window.setTimeout(()=>r.destroy(),2e3)},children:"message.loading"}),s.jsx(a.Button,{type:"button",variant:"outline",onClick:()=>d.success("Снизу",{placement:"bottom"}),children:"placement bottom"}),s.jsx(a.Button,{type:"button",variant:"outline",onClick:()=>d.info("Слева по центру",{placement:"centerLeft"}),children:"placement centerLeft"}),s.jsx(a.Button,{type:"button",variant:"outline",onClick:()=>d.destroy(),children:"message.destroy all"})]})}const w={title:"Design System/Message",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Компонент \`Message\` — компактный toast: surface, тень, акцент слева, иконка по \`color\`.

Imperative \`message\` и \`useMessage\` (как antd): \`success\` / \`error\` / \`info\` / \`warning\`, \`loading\` + \`destroy\`, \`open\`, \`config\`, \`destroy(key?)\`.
По умолчанию один toast (\`maxCount: 1\`); хост в \`ThemeProvider\`.

**Позиция:** \`placement\` — \`top\` | \`bottom\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`message.config({ placement, top, bottom, maxCount, duration })\`. Отступы \`top\` / \`bottom\` (px) — только для \`top\` и \`bottom\`, не для \`center*\`.

${l.ROOT_NOTE}

${l.importBlock("ThemeProvider","message","useMessage","Button")}
        `}}}},c={name:"Imperative API",render:()=>s.jsx(j,{})},i={name:"Компонент",render:()=>s.jsxs("div",{style:{padding:24,display:"flex",flexDirection:"column",gap:10,maxWidth:400},children:[s.jsx(t.Message,{color:"success",children:"Сохранено успешно"}),s.jsx(t.Message,{color:"error",children:"Не удалось выполнить операцию"}),s.jsx(t.Message,{color:"warning",loading:!0,children:"Загрузка…"})]})},B=["Default","ComponentPreview"];var m,p,g;c.parameters={...c.parameters,docs:{...(m=c.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Imperative API",
  render: () => <MessageDemo />
}`,...(g=(p=c.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var f,y,M;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Компонент",
  render: () => <div style={{
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    maxWidth: 400
  }}>\r
      <Message color="success">Сохранено успешно</Message>\r
      <Message color="error">Не удалось выполнить операцию</Message>\r
      <Message color="warning" loading>\r
        Загрузка…\r
      </Message>\r
    </div>
}`,...(M=(y=i.parameters)==null?void 0:y.docs)==null?void 0:M.source}}};exports.ComponentPreview=i;exports.Default=c;exports.__namedExportsOrder=B;exports.default=w;
