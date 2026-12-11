"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),W=require("react");require("./alert-DoICUwQ_.cjs");const m=require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const n=require("./toggle-B0QtwM4o.cjs"),r=require("./main-iQPjQiHr.cjs"),O=require("./iframe-Ccff-vFe.cjs");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const g=require("./docsFragments-DUSjBI43.cjs"),{Header:_,Sider:h,Content:y,Footer:I}=n.Layout,X={title:"Design System/Layout",component:n.Layout,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Колонка контента с отступами \`2% 4%\` и опциональной входной анимацией (сдвиг справа 0.6s).

**Два API:**
1. **Compound (как antd):** \`Layout.Header\`, \`Layout.Sider\`, \`Layout.Content\`, \`Layout.Footer\` — вложенные \`Layout\` для строки с сайдбаром.
2. **Legacy:** плоская колонка (\`children\` / \`outlet\`) или оболочка с пропом \`header\` (боковое меню, не верхняя полоса).

Проп \`animate\` на \`Layout\` задаёт анимацию для \`Layout.Content\` (compound) или для единственной колонки (legacy).

${g.ROOT_NOTE}

${g.importBlock("Layout","Main","Box")}

\`\`\`jsx
const { Header, Sider, Content, Footer } = Layout;

<Main style={{ minHeight: "100vh" }}>
  <Layout>
    <Header>Шапка</Header>
    <Layout>
      <Sider width={200}>Меню</Sider>
      <Content>Контент</Content>
    </Layout>
    <Footer>Подвал</Footer>
  </Layout>
</Main>
\`\`\`
        `}}},argTypes:{children:{control:!1},header:{control:!1,description:"Legacy: боковое меню (слева / сверху на узком экране). Не `Layout.Header`."},outlet:{control:!1,description:"Контент вместо `children`."},contentStyle:{control:!1,description:"Стили колонки контента при legacy `header`."},hasSider:{control:"boolean",description:"Горизонтальная раскладка (antd `hasSider`)."},animate:{description:"Входная анимация контентной зоны.",control:"boolean"},style:{control:!1}}},a={name:"С анимацией",render:()=>e.jsx(r.Main,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n.Layout,{animate:!0,children:e.jsx(m.Box,{title:"Список",children:"Контент внутри Layout"})})})},o={name:"Legacy header (боковое меню)",render:()=>e.jsx(r.Main,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n.Layout,{animate:!0,header:e.jsx("nav",{style:{width:200,padding:16,background:"#1e293b",color:"#f8fafc",boxSizing:"border-box"},children:"Меню"}),children:e.jsx(m.Box,{title:"Раздел",children:"Контент справа от legacy header"})})})},u={name:"Минимальный",render:()=>e.jsx(r.Main,{style:{minHeight:200,background:"#e2e8f0"},children:e.jsx(n.Layout,{children:e.jsx("p",{style:{margin:0,fontSize:14},children:"Только Layout без анимации"})})})};function $(){const{colors:t}=O.useTheme(),l={padding:"0 24px",minHeight:48,display:"flex",alignItems:"center"};return e.jsx(r.Main,{style:{minHeight:360,background:t.bgCard},children:e.jsxs(n.Layout,{style:{minHeight:360},children:[e.jsx(_,{style:{...l,background:t.mainBlue1,color:"#fff"},children:"Шапка приложения"}),e.jsxs(n.Layout,{children:[e.jsx(h,{width:200,theme:"dark",children:"Пункты меню"}),e.jsx(y,{children:e.jsx(m.Box,{title:"Раздел",children:"Основной контент"})})]}),e.jsx(I,{style:{...l,fontSize:13},children:"Подвал"})]})})}const i={name:"Antd: базовая структура",render:()=>e.jsx($,{})};function N(){const[t,l]=W.useState(!1),{colors:P}=O.useTheme();return e.jsx(r.Main,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n.Layout,{style:{minHeight:320},children:e.jsxs(n.Layout,{children:[e.jsx(h,{collapsible:!0,collapsed:t,onCollapse:R=>l(R),width:220,theme:"light",children:e.jsx("div",{style:{color:P.textPrimary,fontSize:14},children:"Навигация"})}),e.jsx(y,{children:e.jsxs("p",{style:{margin:0},children:["Состояние: ",t?"свёрнут":"развёрнут"]})})]})})})}const s={name:"Sider: collapse",render:()=>e.jsx(N,{})},d={name:"Sider: breakpoint",render:()=>e.jsx(r.Main,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n.Layout,{style:{minHeight:320},children:e.jsxs(n.Layout,{children:[e.jsx(h,{breakpoint:"lg",width:200,theme:"dark",children:"Сужайте окно ниже lg"}),e.jsx(y,{children:"Контент"})]})})})},c={name:"Compound с animate",render:()=>e.jsx(r.Main,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsxs(n.Layout,{animate:!0,style:{minHeight:320},children:[e.jsx(_,{style:{background:"#334155",color:"#f8fafc",minHeight:48},children:"Header"}),e.jsxs(n.Layout,{children:[e.jsx(h,{width:160,theme:"dark",children:"Side"}),e.jsx(y,{children:e.jsx(m.Box,{title:"Анимация",children:"Только Content с translateX"})})]})]})})},G=["Default","WithHeader","Minimal","AntdBasic","SiderCollapsible","SiderBreakpoint","CompoundAnimate"];var p,x,L;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "С анимацией",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate>\r
        <Box title="Список">Контент внутри Layout</Box>\r
      </Layout>\r
    </Main>
}`,...(L=(x=a.parameters)==null?void 0:x.docs)==null?void 0:L.source}}};var f,S,b;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Legacy header (боковое меню)",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate header={<nav style={{
      width: 200,
      padding: 16,
      background: "#1e293b",
      color: "#f8fafc",
      boxSizing: "border-box"
    }}>\r
            Меню\r
          </nav>}>\r
        <Box title="Раздел">Контент справа от legacy header</Box>\r
      </Layout>\r
    </Main>
}`,...(b=(S=o.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var j,C,H;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(H=(C=u.parameters)==null?void 0:C.docs)==null?void 0:H.source}}};var k,B,D;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Antd: базовая структура",
  render: () => <AntdBasicDemo />
}`,...(D=(B=i.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var M,A,E;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: "Sider: collapse",
  render: () => <SiderCollapsibleDemo />
}`,...(E=(A=s.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var q,F,w;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: "Sider: breakpoint",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout style={{
      minHeight: 320
    }}>\r
        <Layout>\r
          <Sider breakpoint="lg" width={200} theme="dark">\r
            Сужайте окно ниже lg\r
          </Sider>\r
          <Content>Контент</Content>\r
        </Layout>\r
      </Layout>\r
    </Main>
}`,...(w=(F=d.parameters)==null?void 0:F.docs)==null?void 0:w.source}}};var T,v,z;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: "Compound с animate",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate style={{
      minHeight: 320
    }}>\r
        <Header style={{
        background: "#334155",
        color: "#f8fafc",
        minHeight: 48
      }}>Header</Header>\r
        <Layout>\r
          <Sider width={160} theme="dark">\r
            Side\r
          </Sider>\r
          <Content>\r
            <Box title="Анимация">Только Content с translateX</Box>\r
          </Content>\r
        </Layout>\r
      </Layout>\r
    </Main>
}`,...(z=(v=c.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};exports.AntdBasic=i;exports.CompoundAnimate=c;exports.Default=a;exports.Minimal=u;exports.SiderBreakpoint=d;exports.SiderCollapsible=s;exports.WithHeader=o;exports.__namedExportsOrder=G;exports.default=X;
