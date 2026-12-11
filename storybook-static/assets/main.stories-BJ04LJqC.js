import{j as n}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import{B as p}from"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import"./toggle-nG4SNKIR.js";import{M as o}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as c,i as d}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const C={title:"Design System/Main",component:o,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Обёртка страницы — только \`style\`.

${c}

${d("Main","Box")}

\`\`\`jsx
<Main style={{ minHeight: "100vh", padding: 24 }}>
  <Box title="Раздел">…</Box>
</Main>
\`\`\`
        `}}},argTypes:{children:{control:!1},style:{description:"Inline-стили корня.",control:!1}}},r={name:"Страница со скроллом",render:()=>n.jsx(o,{style:{height:320,overflow:"auto",background:"#e2e8f0",padding:24},children:Array.from({length:8},(g,t)=>n.jsxs(p,{style:{marginBottom:10},children:["Блок ",t+1]},t))})},e={name:"Минимальный",render:()=>n.jsx(o,{style:{padding:16},children:n.jsx("p",{style:{margin:0,fontSize:12},children:"Main без вложенного Box"})})},O=["ScrollablePage","Minimal"];var a,i,u;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: "Страница со скроллом",
  render: () => <Main style={{
    height: 320,
    overflow: "auto",
    background: "#e2e8f0",
    padding: 24
  }}>\r
      {Array.from({
      length: 8
    }, (_, i) => <Box key={i} style={{
      marginBottom: 10
    }}>\r
          Блок {i + 1}\r
        </Box>)}\r
    </Main>
}`,...(u=(i=r.parameters)==null?void 0:i.docs)==null?void 0:u.source}}};var s,m,l;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Main style={{
    padding: 16
  }}>\r
      <p style={{
      margin: 0,
      fontSize: 12
    }}>Main без вложенного Box</p>\r
    </Main>
}`,...(l=(m=e.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};export{e as Minimal,r as ScrollablePage,O as __namedExportsOrder,C as default};
