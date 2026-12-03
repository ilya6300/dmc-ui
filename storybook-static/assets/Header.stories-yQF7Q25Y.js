import{r,j as e}from"./iframe-COItZwgH.js";import{R as l,H as c,L as y,B as d,i as m}from"./docsFragments-BEN3_J4z.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CS4ipw7s.js";import"./index-e_fPUTq6.js";const K={title:"Design System/Header",component:c,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Навигационный \`Header\` (сайдбар слева на десктопе, верхняя панель с бургером на мобильных).

- На десктопе сворачивается по клику на стрелочку и сохраняет состояние в \`localStorage\` (\`storageKey\`, по умолчанию \`dmc-ui-header-collapsed\`).
- На мобильных устройствах (\`<= 768px\`) отображается сверху в виде бургера и при клике разворачивается на весь экран.

${l}

${m("Header","Layout")}
        `}}}},u={name:"В составе Layout",render:()=>{const[t,n]=r.useState("section-1"),a=[{key:"section-1",label:"Раздел 1",active:t==="section-1",onClick:()=>n("section-1")},{key:"section-2",label:"Раздел 2",active:t==="section-2",onClick:()=>n("section-2")},{key:"section-3",label:"Раздел 3",active:t==="section-3",onClick:()=>n("section-3")}];return e.jsx(y,{header:e.jsx(c,{title:"DMC",subtitle:"личный кабинет",items:a,footer:e.jsx("div",{style:{opacity:.8},children:"Пользователь"})}),children:e.jsxs(d,{title:"Контент (Outlet)",children:["Выбранный раздел: ",e.jsx("strong",{children:t})]})})}},D=["Default"];var o,s,i;u.parameters={...u.parameters,docs:{...(o=u.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: "В составе Layout",
  render: () => {
    const [activeKey, setActiveKey] = useState("section-1");
    const items = [{
      key: "section-1",
      label: "Раздел 1",
      active: activeKey === "section-1",
      onClick: () => setActiveKey("section-1")
    }, {
      key: "section-2",
      label: "Раздел 2",
      active: activeKey === "section-2",
      onClick: () => setActiveKey("section-2")
    }, {
      key: "section-3",
      label: "Раздел 3",
      active: activeKey === "section-3",
      onClick: () => setActiveKey("section-3")
    }];
    return <Layout header={<Header title="DMC" subtitle="личный кабинет" items={items} footer={<div style={{
      opacity: 0.8
    }}>Пользователь</div>} />}>\r
        <Box title="Контент (Outlet)">\r
          Выбранный раздел: <strong>{activeKey}</strong>\r
        </Box>\r
      </Layout>;
  }
}`,...(i=(s=u.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};export{u as Default,D as __namedExportsOrder,K as default};
