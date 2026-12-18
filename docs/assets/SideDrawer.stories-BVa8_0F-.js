import{j as e,r as x}from"./iframe-r1BZ0RGm.js";import{R as Z,g as m,M as g,t as L,i as ee,h as re}from"./docsFragments-BVjrujer.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D1C5kMBb.js";import"./index-X_rHwyxM.js";const D={flex:1,minHeight:0},Q={color:L.textMuted,fontSize:14,margin:0},ae={padding:"8px 16px",borderRadius:6,border:"none",background:L.mainBlue1,color:"#fff",cursor:"pointer"},de={title:"Design System/SideDrawer",component:m,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Боковая панель — стили только в компоненте.

### Анимация фона

Проп \`animation_background\` управляет появлением затемнённого фона модального окна. При отсутствии значения используется вариант \`2\`.

| Значение | Эффект |
| --- | --- |
| \`0\` | Без анимации |
| \`1\` | Fade — плавное появление прозрачности |
| \`2\` | Blur + Fade — появление с размытием фона (**по умолчанию**) |
| \`3\` | Radial Reveal — раскрытие круглой маски |
| \`4\` | Gradient — проявление градиентного затемнения |
| \`5\` | Spotlight — раскрытие круглой маски от верхней правой части |

Например: \`<SideDrawer animation_background={1} ... />\`. При системной настройке \`prefers-reduced-motion: reduce\` анимация отключается независимо от выбранного варианта.

**Состав:** обязательные — контент (\`children\`); опциональные — \`open\`, \`onClose\`, \`animation_background\`, \`title\`, \`titleId\`, \`toolbar\` / \`headerActions\`, \`footer\`, \`w\` (ширина панели, CSS-строка), \`usePortal\`, \`closeOnBackdrop\`, \`style\`, \`layoutStyle\`, \`rootStyle\`.

${Z}

${ee("SideDrawer","SideDrawerCloseButton","Main")}
        `}}},argTypes:{open:{control:"boolean"},onClose:{action:"closed"},animation_background:{control:"select",options:[0,1,2,3,4,5],description:"Эффект появления затемнения: 0 — без анимации; 1 — Fade; 2 — Blur + Fade (по умолчанию); 3 — Radial Reveal; 4 — Gradient; 5 — Spotlight. Отключается при prefers-reduced-motion: reduce.",table:{defaultValue:{summary:"2"}}},title:{},titleId:{},toolbar:{control:!1},children:{control:!1},usePortal:{control:"boolean"},w:{control:"text",description:"Ширина панели (CSS, например 400px или 40%). Без значения — по контенту."}}};function r({usePortal:U=!1,animation_background:X=2}){const Y=x.useId(),[S,p]=x.useState(!0);return e.jsxs(g,{style:{padding:24,minHeight:400},children:[S?null:e.jsx("button",{type:"button",style:ae,onClick:()=>p(!0),children:"Открыть drawer"}),e.jsx(m,{open:S,onClose:()=>p(!1),animation_background:X,title:"Комментарии по лицензиям",titleId:Y,usePortal:U,toolbar:e.jsx(re,{onClick:()=>p(!1)}),children:e.jsx("div",{style:D,children:e.jsx("p",{style:Q,children:"Контент боковой панели."})})})]})}const a={render:()=>e.jsx(r,{})},n={name:"С portal в body",render:()=>e.jsx(r,{usePortal:!0})},o={name:"Минимальный (без title)",render:()=>e.jsx(g,{style:{padding:24,minHeight:200},children:e.jsx(m,{open:!0,usePortal:!1,children:e.jsx("div",{style:D,children:"Только тело панели"})})})},t={name:"Ширина (w)",render:()=>e.jsx(g,{style:{padding:24,minHeight:200},children:e.jsx(m,{open:!0,usePortal:!1,w:"360px",title:"Узкая панель",children:e.jsx("div",{style:D,children:e.jsx("p",{style:Q,children:'Ширина задана через w="360px".'})})})})},u={name:"Фон 0 — без анимации",render:()=>e.jsx(r,{animation_background:0})},s={name:"Фон 1 — Fade",render:()=>e.jsx(r,{animation_background:1})},d={name:"Фон 2 — Blur + Fade",render:()=>e.jsx(r,{animation_background:2})},i={name:"Фон 3 — Radial Reveal",render:()=>e.jsx(r,{animation_background:3})},c={name:"Фон 4 — Gradient",render:()=>e.jsx(r,{animation_background:4})},l={name:"Фон 5 — Spotlight",render:()=>e.jsx(r,{animation_background:5})},ie=["Default","WithPortal","Minimal","CustomWidth","NoBackgroundAnimation","FadeBackground","BlurFadeBackground","RevealBackground","GradientBackground","SpotlightBackground"];var k,b,h;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <DrawerDemo />
}`,...(h=(b=a.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var y,B,w;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: "С portal в body",
  render: () => <DrawerDemo usePortal />
}`,...(w=(B=n.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var f,j,_;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Минимальный (без title)",
  render: () => <Main style={{
    padding: 24,
    minHeight: 200
  }}>\r
      <SideDrawer open usePortal={false}>\r
        <div style={bodyStyle}>Только тело панели</div>\r
      </SideDrawer>\r
    </Main>
}`,...(_=(j=o.parameters)==null?void 0:j.docs)==null?void 0:_.source}}};var C,F,R;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Ширина (w)",
  render: () => <Main style={{
    padding: 24,
    minHeight: 200
  }}>\r
      <SideDrawer open usePortal={false} w="360px" title="Узкая панель">\r
        <div style={bodyStyle}>\r
          <p style={muted}>Ширина задана через w=&quot;360px&quot;.</p>\r
        </div>\r
      </SideDrawer>\r
    </Main>
}`,...(R=(F=t.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var v,E,M;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: "Фон 0 — без анимации",
  render: () => <DrawerDemo animation_background={0} />
}`,...(M=(E=u.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var P,G,H;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: "Фон 1 — Fade",
  render: () => <DrawerDemo animation_background={1} />
}`,...(H=(G=s.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var O,A,I;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: "Фон 2 — Blur + Fade",
  render: () => <DrawerDemo animation_background={2} />
}`,...(I=(A=d.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var W,N,T;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: "Фон 3 — Radial Reveal",
  render: () => <DrawerDemo animation_background={3} />
}`,...(T=(N=i.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var q,$,z;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: "Фон 4 — Gradient",
  render: () => <DrawerDemo animation_background={4} />
}`,...(z=($=c.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var V,J,K;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: "Фон 5 — Spotlight",
  render: () => <DrawerDemo animation_background={5} />
}`,...(K=(J=l.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};export{d as BlurFadeBackground,t as CustomWidth,a as Default,s as FadeBackground,c as GradientBackground,o as Minimal,u as NoBackgroundAnimation,i as RevealBackground,l as SpotlightBackground,n as WithPortal,ie as __namedExportsOrder,de as default};
