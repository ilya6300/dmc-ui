import{f as o,D,r as E,j as s,M as m}from"./iframe-BRw8iBto.js";import{m as j}from"./map-level-C1YbwwZO.js";import{B as a}from"./button-COFhTUNQ.js";import{R as k,i as b}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";const w={destroy:()=>{}};function A(t){return{placement:t.placement,key:t.key}}function M(){const t=e=>{const n=j(e),u=A(e),h=o.getConfigSnapshot().message.maxCount??D;if(e.type==="loading"){const C=o.showMessage(n,u);return{destroy:()=>{o.removeMessage(C)}}}if(h===1&&!e.key){o.replaceMessage(n,u);return}const v=o.showMessage(n,u);return e.key?{destroy:()=>{o.destroyMessage(e.key)}}:{destroy:()=>{o.removeMessage(v)}}},r=e=>(n,u)=>{t({...u,content:n,type:e})};return{open:t,success:r("success"),error:r("error"),info:r("info"),warning:r("warning"),loading:(e,n)=>t({...n,content:e,type:"loading"})??w,config:e=>{o.patchMessageConfig(e)},destroy:e=>{o.destroyMessage(e)}}}const i=M();function T(){return E.useMemo(()=>M(),[])}function B(){const t=T();return s.jsxs("div",{style:{padding:24,display:"flex",flexWrap:"wrap",gap:8},children:[s.jsx(a,{type:"button",onClick:()=>i.success("Сохранено"),children:"message.success"}),s.jsx(a,{type:"button",variant:"outline",onClick:()=>t.info("Через useMessage"),children:"useMessage.info"}),s.jsx(a,{type:"button",variant:"outline",onClick:()=>{const r=t.loading("Загрузка…");window.setTimeout(()=>r.destroy(),2e3)},children:"message.loading"}),s.jsx(a,{type:"button",variant:"outline",onClick:()=>i.success("Снизу",{placement:"bottom"}),children:"placement bottom"}),s.jsx(a,{type:"button",variant:"outline",onClick:()=>i.info("Слева по центру",{placement:"centerLeft"}),children:"placement centerLeft"}),s.jsx(a,{type:"button",variant:"outline",onClick:()=>i.destroy(),children:"message.destroy all"})]})}const L={title:"Design System/Message",tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Компонент \`Message\` — компактный toast: surface, тень, акцент слева, иконка по \`color\`.

Imperative \`message\` и \`useMessage\` (как antd): \`success\` / \`error\` / \`info\` / \`warning\`, \`loading\` + \`destroy\`, \`open\`, \`config\`, \`destroy(key?)\`.
По умолчанию один toast (\`maxCount: 1\`); хост в \`ThemeProvider\`.

**Позиция:** \`placement\` — \`top\` | \`bottom\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`message.config({ placement, top, bottom, maxCount, duration })\`. Отступы \`top\` / \`bottom\` (px) — только для \`top\` и \`bottom\`, не для \`center*\`.

${k}

${b("ThemeProvider","message","useMessage","Button")}
        `}}}},c={name:"Imperative API",render:()=>s.jsx(B,{})},l={name:"Компонент",render:()=>s.jsxs("div",{style:{padding:24,display:"flex",flexDirection:"column",gap:10,maxWidth:400},children:[s.jsx(m,{color:"success",children:"Сохранено успешно"}),s.jsx(m,{color:"error",children:"Не удалось выполнить операцию"}),s.jsx(m,{color:"warning",loading:!0,children:"Загрузка…"})]})},R=["Default","ComponentPreview"];var d,p,g;c.parameters={...c.parameters,docs:{...(d=c.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: "Imperative API",
  render: () => <MessageDemo />
}`,...(g=(p=c.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var y,f,x;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(x=(f=l.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};export{l as ComponentPreview,c as Default,R as __namedExportsOrder,L as default};
