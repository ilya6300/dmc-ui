"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),x=require("react");require("./alert-DoICUwQ_.cjs");const C=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const o=require("./toggle-B0QtwM4o.cjs"),S=require("./main-iQPjQiHr.cjs"),v=require("./iframe-Ccff-vFe.cjs");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const a=require("./docsFragments-DUSjBI43.cjs"),B={title:"Design System/ThemeSelect",component:o.ThemeSelect,tags:["autodocs"],parameters:{docs:{description:{component:`
Выбор темы: системная, светлая, тёмная и серая. Uncontrolled — через \`ThemeProvider\`; controlled: \`theme\` и \`onThemeChange\`.

${a.ROOT_NOTE}

${a.importBlock("ThemeProvider","ThemeSelect","Main","Box")}

**Состав:** опционально \`label\` (по умолчанию «Тема»); controlled — \`theme\` и \`onThemeChange\`; \`options\`, \`style\`, \`disabled\`, \`id\`.

\`\`\`jsx
<ThemeProvider>
  <Main style={{ padding: 24 }}>
    <ThemeSelect />
    <Box title="Раздел">Контент</Box>
  </Main>
</ThemeProvider>
\`\`\`

Controlled (состояние темы в приложении):

\`\`\`jsx
const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>
\`\`\`

Override цветов (метрики \`--dmc-spacing\` и т.п. из JS не меняются):

\`\`\`jsx
<ThemeProvider colors={{ primary: "#0ea5e9" }}>
  <ThemeSelect />
</ThemeProvider>
\`\`\`
        `}}},argTypes:{label:{description:"Подпись над списком. Пустая строка скрывает её; доступное имя остаётся."},disabled:{control:"boolean"},theme:{control:!1},onThemeChange:{control:!1},options:{control:!1}}},r={name:"С Box",parameters:{docs:{source:{code:`<Main style={{ padding: 24 }}>
  <ThemeSelect />
  <Box title="Карточка" style={{ marginTop: 16 }}>…</Box>
</Main>`}}},render:()=>e.jsxs(S.Main,{style:{padding:24},children:[e.jsx(o.ThemeSelect,{}),e.jsx(C.Box,{title:"Карточка",style:{marginTop:16},children:"Контент меняет оформление при смене темы в toolbar или списке."})]})},t={name:"Минимальный",parameters:{docs:{source:{code:"<ThemeSelect />"}}},render:()=>e.jsx(o.ThemeSelect,{label:""})};function y(){const[s,m]=x.useState("light");return e.jsx(v.ThemeProvider,{theme:s,onThemeChange:m,children:e.jsxs(S.Main,{style:{padding:24},children:[e.jsx(o.ThemeSelect,{theme:s,onThemeChange:m}),e.jsxs("p",{style:{marginTop:12},children:["Тема: ",s]})]})})}const n={parameters:{docs:{source:{code:`const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>`}}},render:()=>e.jsx(y,{})},P=["WithPreview","Minimal","Controlled"];var u,i,c;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "С Box",
  parameters: {
    docs: {
      source: {
        code: \`<Main style={{ padding: 24 }}>
  <ThemeSelect />
  <Box title="Карточка" style={{ marginTop: 16 }}>…</Box>
</Main>\`
      }
    }
  },
  render: () => <Main style={{
    padding: 24
  }}>\r
      <ThemeSelect />\r
      <Box title="Карточка" style={{
      marginTop: 16
    }}>\r
        Контент меняет оформление при смене темы в toolbar или списке.\r
      </Box>\r
    </Main>
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,h,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: "<ThemeSelect />"
      }
    }
  },
  render: () => <ThemeSelect label="" />
}`,...(d=(h=t.parameters)==null?void 0:h.docs)==null?void 0:d.source}}};var T,p,g;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>\`
      }
    }
  },
  render: () => <ControlledDemo />
}`,...(g=(p=n.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};exports.Controlled=n;exports.Minimal=t;exports.WithPreview=r;exports.__namedExportsOrder=P;exports.default=B;
