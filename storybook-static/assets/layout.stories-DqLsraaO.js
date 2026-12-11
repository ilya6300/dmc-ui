import{j as e,u as T,r as P}from"./iframe-BRw8iBto.js";import"./alert-CfhChN4Z.js";import{B as m}from"./data-table-CsLh5P6z.js";import"./button-COFhTUNQ.js";import{L as n}from"./toggle-nG4SNKIR.js";import{M as r}from"./main-DaFXR8IA.js";import"./markup-table-pCK4rhJw.js";import"./progress-Dgwuku7y.js";import"./spinner-radio-B96iKgr8.js";import{R as W,i as X}from"./docsFragments-DAyb0K_R.js";import"./preload-helper-Dp1pzeXC.js";import"./sections-aUCTRG6j.js";import"./index-CbO9bRe9.js";import"./index-Dol6ygWT.js";const{Header:R,Sider:h,Content:p,Footer:$}=n,ue={title:"Design System/Layout",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Колонка контента с отступами \`2% 4%\` и опциональной входной анимацией (сдвиг справа 0.6s).

**Два API:**
1. **Compound (как antd):** \`Layout.Header\`, \`Layout.Sider\`, \`Layout.Content\`, \`Layout.Footer\` — вложенные \`Layout\` для строки с сайдбаром.
2. **Legacy:** плоская колонка (\`children\` / \`outlet\`) или оболочка с пропом \`header\` (боковое меню, не верхняя полоса).

Проп \`animate\` на \`Layout\` задаёт анимацию для \`Layout.Content\` (compound) или для единственной колонки (legacy).

${W}

${X("Layout","Main","Box")}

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
        `}}},argTypes:{children:{control:!1},header:{control:!1,description:"Legacy: боковое меню (слева / сверху на узком экране). Не `Layout.Header`."},outlet:{control:!1,description:"Контент вместо `children`."},contentStyle:{control:!1,description:"Стили колонки контента при legacy `header`."},hasSider:{control:"boolean",description:"Горизонтальная раскладка (antd `hasSider`)."},animate:{description:"Входная анимация контентной зоны.",control:"boolean"},style:{control:!1}}},o={name:"С анимацией",render:()=>e.jsx(r,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n,{animate:!0,children:e.jsx(m,{title:"Список",children:"Контент внутри Layout"})})})},u={name:"Legacy header (боковое меню)",render:()=>e.jsx(r,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n,{animate:!0,header:e.jsx("nav",{style:{width:200,padding:16,background:"#1e293b",color:"#f8fafc",boxSizing:"border-box"},children:"Меню"}),children:e.jsx(m,{title:"Раздел",children:"Контент справа от legacy header"})})})},i={name:"Минимальный",render:()=>e.jsx(r,{style:{minHeight:200,background:"#e2e8f0"},children:e.jsx(n,{children:e.jsx("p",{style:{margin:0,fontSize:14},children:"Только Layout без анимации"})})})};function N(){const{colors:t}=T(),a={padding:"0 24px",minHeight:48,display:"flex",alignItems:"center"};return e.jsx(r,{style:{minHeight:360,background:t.bgCard},children:e.jsxs(n,{style:{minHeight:360},children:[e.jsx(R,{style:{...a,background:t.mainBlue1,color:"#fff"},children:"Шапка приложения"}),e.jsxs(n,{children:[e.jsx(h,{width:200,theme:"dark",children:"Пункты меню"}),e.jsx(p,{children:e.jsx(m,{title:"Раздел",children:"Основной контент"})})]}),e.jsx($,{style:{...a,fontSize:13},children:"Подвал"})]})})}const s={name:"Antd: базовая структура",render:()=>e.jsx(N,{})};function q(){const[t,a]=P.useState(!1),{colors:_}=T();return e.jsx(r,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n,{style:{minHeight:320},children:e.jsxs(n,{children:[e.jsx(h,{collapsible:!0,collapsed:t,onCollapse:I=>a(I),width:220,theme:"light",children:e.jsx("div",{style:{color:_.textPrimary,fontSize:14},children:"Навигация"})}),e.jsx(p,{children:e.jsxs("p",{style:{margin:0},children:["Состояние: ",t?"свёрнут":"развёрнут"]})})]})})})}const d={name:"Sider: collapse",render:()=>e.jsx(q,{})},c={name:"Sider: breakpoint",render:()=>e.jsx(r,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsx(n,{style:{minHeight:320},children:e.jsxs(n,{children:[e.jsx(h,{breakpoint:"lg",width:200,theme:"dark",children:"Сужайте окно ниже lg"}),e.jsx(p,{children:"Контент"})]})})})},l={name:"Compound с animate",render:()=>e.jsx(r,{style:{minHeight:320,background:"#e2e8f0"},children:e.jsxs(n,{animate:!0,style:{minHeight:320},children:[e.jsx(R,{style:{background:"#334155",color:"#f8fafc",minHeight:48},children:"Header"}),e.jsxs(n,{children:[e.jsx(h,{width:160,theme:"dark",children:"Side"}),e.jsx(p,{children:e.jsx(m,{title:"Анимация",children:"Только Content с translateX"})})]})]})})},ie=["Default","WithHeader","Minimal","AntdBasic","SiderCollapsible","SiderBreakpoint","CompoundAnimate"];var y,g,x;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: "С анимацией",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate>\r
        <Box title="Список">Контент внутри Layout</Box>\r
      </Layout>\r
    </Main>
}`,...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var f,j,L;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(L=(j=u.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var S,b,C;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(C=(b=i.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var H,k,D;s.parameters={...s.parameters,docs:{...(H=s.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: "Antd: базовая структура",
  render: () => <AntdBasicDemo />
}`,...(D=(k=s.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var B,E,A;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Sider: collapse",
  render: () => <SiderCollapsibleDemo />
}`,...(A=(E=d.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var M,w,F;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(F=(w=c.parameters)==null?void 0:w.docs)==null?void 0:F.source}}};var z,v,O;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(O=(v=l.parameters)==null?void 0:v.docs)==null?void 0:O.source}}};export{s as AntdBasic,l as CompoundAnimate,o as Default,i as Minimal,c as SiderBreakpoint,d as SiderCollapsible,u as WithHeader,ie as __namedExportsOrder,ue as default};
