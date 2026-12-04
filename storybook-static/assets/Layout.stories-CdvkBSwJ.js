import{j as e}from"./iframe-VUXb2C2J.js";import{R as h,L as n,M as p,B as x,H as g,i as D}from"./docsFragments-CXAQ7HMe.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Zl_89zWD.js";import"./index-C4Sft1B-.js";const j={title:"Design System/Layout",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Колонка контента: flex-колонка, отступы \`0 2% 4%\`, при монтировании — сдвиг справа (0.6s), как legacy \`animation_move_list\`.

${h}

${D("Layout","Main","Box")}

**Состав:** \`children\` — обязательно; опционально \`animate\` (по умолчанию \`false\`), \`style\`.

\`\`\`jsx
<Main style={{ minHeight: "100vh" }}>
  <Layout>
    <Box title="Раздел">…</Box>
  </Layout>
</Main>
\`\`\`
        `}}},argTypes:{children:{control:!1},animate:{description:"Входная анимация; при `false` — только базовый layout.",control:"boolean"},style:{control:!1}}},u={name:"С анимацией",render:()=>e.jsx(p,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n,{animate:!0,children:e.jsx(x,{title:"Список",children:"Контент внутри Layout"})})})},t={name:"Минимальный",render:()=>e.jsx(p,{style:{minHeight:200,background:"#e2e8f0"},children:e.jsx(n,{children:e.jsx("p",{style:{margin:0,fontSize:14},children:"Только Layout без анимации"})})})},a={name:"С Header и Outlet",render:()=>e.jsx(n,{header:e.jsx(g,{title:"DMC",subtitle:"личный кабинет",items:[{key:"home",label:"Главная",active:!0},{key:"settings",label:"Настройки"}]}),outlet:e.jsx(x,{title:"Outlet",children:"Основное содержимое страницы"})})},H=["Default","Minimal","WithHeaderAndOutlet"];var r,o,s;u.parameters={...u.parameters,docs:{...(r=u.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: "С анимацией",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate>\r
        <Box title="Список">Контент внутри Layout</Box>\r
      </Layout>\r
    </Main>
}`,...(s=(o=u.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var i,l,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "Минимальный",
  render: () => <Main style={{
    minHeight: 200,
    background: "#e2e8f0"
  }}>\r
      <Layout>\r
        <p style={{
        margin: 0,
        fontSize: 14
      }}>Только Layout без анимации</p>\r
      </Layout>\r
    </Main>
}`,...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var c,d,y;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "С Header и Outlet",
  render: () => <Layout header={<Header title="DMC" subtitle="личный кабинет" items={[{
    key: "home",
    label: "Главная",
    active: true
  }, {
    key: "settings",
    label: "Настройки"
  }]} />} outlet={<Box title="Outlet">Основное содержимое страницы</Box>} />
}`,...(y=(d=a.parameters)==null?void 0:d.docs)==null?void 0:y.source}}};export{u as Default,t as Minimal,a as WithHeaderAndOutlet,H as __namedExportsOrder,j as default};
