import{j as e,r as x,T as C}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import{B as S}from"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{T as n}from"./toggle-nG4SNKIR.js";import{M as g}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as B,i as v}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const $={title:"Design System/ThemeSelect",component:n,tags:["autodocs"],parameters:{docs:{description:{component:`
Выбор темы: системная, светлая, тёмная и серая. Uncontrolled — через \`ThemeProvider\`; controlled: \`theme\` и \`onThemeChange\`.

${B}

${v("ThemeProvider","ThemeSelect","Main","Box")}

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
</Main>`}}},render:()=>e.jsxs(g,{style:{padding:24},children:[e.jsx(n,{}),e.jsx(S,{title:"Карточка",style:{marginTop:16},children:"Контент меняет оформление при смене темы в toolbar или списке."})]})},o={name:"Минимальный",parameters:{docs:{source:{code:"<ThemeSelect />"}}},render:()=>e.jsx(n,{label:""})};function y(){const[m,s]=x.useState("light");return e.jsx(C,{theme:m,onThemeChange:s,children:e.jsxs(g,{style:{padding:24},children:[e.jsx(n,{theme:m,onThemeChange:s}),e.jsxs("p",{style:{marginTop:12},children:["Тема: ",m]})]})})}const t={parameters:{docs:{source:{code:`const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>`}}},render:()=>e.jsx(y,{})},k=["WithPreview","Minimal","Controlled"];var a,u,i;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(u=r.parameters)==null?void 0:u.docs)==null?void 0:i.source}}};var h,l,c;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: "<ThemeSelect />"
      }
    }
  },
  render: () => <ThemeSelect label="" />
}`,...(c=(l=o.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var d,p,T;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(T=(p=t.parameters)==null?void 0:p.docs)==null?void 0:T.source}}};export{t as Controlled,o as Minimal,r as WithPreview,k as __namedExportsOrder,$ as default};
