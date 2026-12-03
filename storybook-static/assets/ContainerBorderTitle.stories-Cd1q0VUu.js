import{j as u,T as j,u as S}from"./iframe-COItZwgH.js";import{S as D,b as r,M as C,c as z,i as v,R as M}from"./docsFragments-BEN3_J4z.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CS4ipw7s.js";import"./index-e_fPUTq6.js";function a({children:e,secondary:f=!1}){const{colors:o}=S();return u.jsx("p",{style:{margin:0,fontSize:14,color:f?o.textSecondary:o.textPrimary},children:e})}const R={title:"Design System/ContainerBorderTitle",component:r,tags:["autodocs"],args:{size:"m"},decorators:[e=>u.jsx(C,{style:{padding:24},children:u.jsx(e,{})})],parameters:{docs:{description:{component:z("Контейнер с рамкой, верхней акцентной границей и опциональным заголовком поверх границы. Фон заголовка зависит от активной темы (`light` | `dark` | `gray`), а размер шрифта заголовка масштабируется по `size`.",M,v("ContainerBorderTitle","Main"),"**Состав:** все пропсы опциональны — `title` (заголовок поверх верхней границы; при отсутствии не рендерится), `children` (содержимое, наследует `textPrimary`), `size` (`xs` | `s` | `m` | `l` | `xl`, по умолчанию `m`), `style` (объединяется последним через `mergeStyle`), `...rest` (HTML-атрибуты корневого `div`).",'```jsx\n<Main style={{ padding: 24 }}>\n  <ContainerBorderTitle title="Параметры" size="m">\n    Содержимое блока\n  </ContainerBorderTitle>\n</Main>\n```')}}},argTypes:{title:{control:"text",description:"Заголовок поверх верхней границы; без значения не рендерится."},children:{control:!1,description:"Содержимое контейнера."},size:{options:D,control:"select",description:"Размерная шкала заголовка (`xs` | `s` | `m` | `l` | `xl`); по умолчанию `m`."},style:{control:!1,description:"Дополнительные inline-стили корневого узла."}}},n={name:"С заголовком",args:{title:"Основные настройки"},render:e=>u.jsx(r,{...e,children:u.jsx(a,{children:"Содержимое контейнера с заголовком поверх верхней границы."})})},t={name:"Минимальный (без title)",render:()=>u.jsx(r,{children:u.jsx(a,{secondary:!0,children:"Контейнер без заголовка — верхняя граница сплошная."})})},s={name:"Размеры",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:20},children:D.map(e=>u.jsx(r,{size:e,title:`Размер ${e}`,children:u.jsxs(a,{children:['Контент для size="',e,'".']})},e))})},i={name:"Темы",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:20},children:["light","dark","gray"].map(e=>u.jsx(j,{theme:e,children:u.jsx(C,{style:{padding:20,borderRadius:8},children:u.jsx(r,{title:`Тема: ${e}`,children:u.jsxs(a,{children:["Фон заголовка и цвета границ адаптируются под тему ",e,"."]})})})},e))})},_=["Default","Minimal","SizeScale","Themes"];var l,d,c;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "С заголовком",
  args: {
    title: "Основные настройки"
  },
  render: args => <ContainerBorderTitle {...args}>\r
      <ThemedText>Содержимое контейнера с заголовком поверх верхней границы.</ThemedText>\r
    </ContainerBorderTitle>
}`,...(c=(d=n.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var m,p,x;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Минимальный (без title)",
  render: () => <ContainerBorderTitle>\r
      <ThemedText secondary>Контейнер без заголовка — верхняя граница сплошная.</ThemedText>\r
    </ContainerBorderTitle>
}`,...(x=(p=t.parameters)==null?void 0:p.docs)==null?void 0:x.source}}};var T,h,E;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: "Размеры",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20
  }}>\r
      {SIZE_KEYS.map(size => <ContainerBorderTitle key={size} size={size} title={\`Размер \${size}\`}>\r
          <ThemedText>Контент для size="{size}".</ThemedText>\r
        </ContainerBorderTitle>)}\r
    </div>
}`,...(E=(h=s.parameters)==null?void 0:h.docs)==null?void 0:E.source}}};var g,y,B;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: "Темы",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 20
  }}>\r
      {["light", "dark", "gray"].map(themeName => <ThemeProvider key={themeName} theme={themeName}>\r
          <Main style={{
        padding: 20,
        borderRadius: 8
      }}>\r
            <ContainerBorderTitle title={\`Тема: \${themeName}\`}>\r
              <ThemedText>\r
                Фон заголовка и цвета границ адаптируются под тему {themeName}.\r
              </ThemedText>\r
            </ContainerBorderTitle>\r
          </Main>\r
        </ThemeProvider>)}\r
    </div>
}`,...(B=(y=i.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};export{n as Default,t as Minimal,s as SizeScale,i as Themes,_ as __namedExportsOrder,R as default};
