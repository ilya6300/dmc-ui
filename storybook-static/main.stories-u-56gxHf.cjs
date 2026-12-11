"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const n=require("react/jsx-runtime");require("./alert-DoICUwQ_.cjs");const m=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");require("./toggle-B0QtwM4o.cjs");const a=require("./main-iQPjQiHr.cjs");require("./iframe-Ccff-vFe.cjs");require("react");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const o=require("./docsFragments-DUSjBI43.cjs"),g={title:"Design System/Main",component:a.Main,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Обёртка страницы — только \`style\`.

${o.ROOT_NOTE}

${o.importBlock("Main","Box")}

\`\`\`jsx
<Main style={{ minHeight: "100vh", padding: 24 }}>
  <Box title="Раздел">…</Box>
</Main>
\`\`\`
        `}}},argTypes:{children:{control:!1},style:{description:"Inline-стили корня.",control:!1}}},e={name:"Страница со скроллом",render:()=>n.jsx(a.Main,{style:{height:320,overflow:"auto",background:"#e2e8f0",padding:24},children:Array.from({length:8},(y,u)=>n.jsxs(m.Box,{style:{marginBottom:10},children:["Блок ",u+1]},u))})},r={name:"Минимальный",render:()=>n.jsx(a.Main,{style:{padding:16},children:n.jsx("p",{style:{margin:0,fontSize:12},children:"Main без вложенного Box"})})},p=["ScrollablePage","Minimal"];var i,t,s;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};var l,c,d;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Main style={{
    padding: 16
  }}>\r
      <p style={{
      margin: 0,
      fontSize: 12
    }}>Main без вложенного Box</p>\r
    </Main>
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};exports.Minimal=r;exports.ScrollablePage=e;exports.__namedExportsOrder=p;exports.default=g;
