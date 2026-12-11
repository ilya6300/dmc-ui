"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const e=require("react/jsx-runtime"),d=require("react");require("./alert-DoICUwQ_.cjs");require("./data-table-rTSLS4e4.cjs");require("./button-BMYOaCV4.cjs");const u=require("./toggle-B0QtwM4o.cjs"),s=require("./main-iQPjQiHr.cjs"),C=require("./iframe-Ccff-vFe.cjs");require("./markup-table-CcOq4tQb.cjs");require("./progress-DnHC-t2o.cjs");require("./spinner-radio-3pln6oKT.cjs");const c=require("./docsFragments-DUSjBI43.cjs"),i={flex:1,minHeight:0},q={color:C.tokens.textMuted,fontSize:14,margin:0},k={padding:"8px 16px",borderRadius:6,border:"none",background:C.tokens.mainBlue1,color:"#fff",cursor:"pointer"},v={title:"Design System/SideDrawer",component:u.SideDrawer,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
Боковая панель — стили только в компоненте.

**Состав:** обязательные — контент (\`children\`); опциональные — \`open\`, \`onClose\`, \`animation_background\` / \`animationBackground\` (0–5), \`title\`, \`titleId\`, \`toolbar\` / \`headerActions\`, \`footer\`, \`w\` (ширина панели, CSS-строка), \`usePortal\`, \`closeOnBackdrop\`, \`style\`, \`layoutStyle\`, \`rootStyle\`.

${c.ROOT_NOTE}

${c.importBlock("SideDrawer","SideDrawerCloseButton","Main")}
        `}}},argTypes:{open:{control:"boolean"},onClose:{action:"closed"},title:{},titleId:{},toolbar:{control:!1},children:{control:!1},usePortal:{control:"boolean"},w:{control:"text",description:"Ширина панели (CSS, например 400px или 40%). Без значения — по контенту."}}};function B({usePortal:M=!1}){const P=d.useId(),[l,a]=d.useState(!0);return e.jsxs(s.Main,{style:{padding:24,minHeight:400},children:[l?null:e.jsx("button",{type:"button",style:k,onClick:()=>a(!0),children:"Открыть drawer"}),e.jsx(u.SideDrawer,{open:l,onClose:()=>a(!1),title:"Комментарии по лицензиям",titleId:P,usePortal:M,toolbar:e.jsx(u.SideDrawerCloseButton,{onClick:()=>a(!1)}),children:e.jsx("div",{style:i,children:e.jsx("p",{style:q,children:"Контент боковой панели."})})})]})}const r={render:()=>e.jsx(B,{})},t={name:"С portal в body",render:()=>e.jsx(B,{usePortal:!0})},n={name:"Минимальный (без title)",render:()=>e.jsx(s.Main,{style:{padding:24,minHeight:200},children:e.jsx(u.SideDrawer,{open:!0,usePortal:!1,children:e.jsx("div",{style:i,children:"Только тело панели"})})})},o={name:"Ширина (w)",render:()=>e.jsx(s.Main,{style:{padding:24,minHeight:200},children:e.jsx(u.SideDrawer,{open:!0,usePortal:!1,w:"360px",title:"Узкая панель",children:e.jsx("div",{style:i,children:e.jsx("p",{style:q,children:'Ширина задана через w="360px".'})})})})},O=["Default","WithPortal","Minimal","CustomWidth"];var p,m,y;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <DrawerDemo />
}`,...(y=(m=r.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var S,D,g;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "С portal в body",
  render: () => <DrawerDemo usePortal />
}`,...(g=(D=t.parameters)==null?void 0:D.docs)==null?void 0:g.source}}};var x,h,w;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Минимальный (без title)",
  render: () => <Main style={{
    padding: 24,
    minHeight: 200
  }}>\r
      <SideDrawer open usePortal={false}>\r
        <div style={bodyStyle}>Только тело панели</div>\r
      </SideDrawer>\r
    </Main>
}`,...(w=(h=n.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var f,b,j;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(j=(b=o.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};exports.CustomWidth=o;exports.Default=r;exports.Minimal=n;exports.WithPortal=t;exports.__namedExportsOrder=O;exports.default=v;
