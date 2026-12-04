import{j as r}from"./iframe-VUXb2C2J.js";import{S,a as e,c as b,i as E,R as j,M as O}from"./docsFragments-CXAQ7HMe.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Zl_89zWD.js";import"./index-C4Sft1B-.js";const{fn:_}=__STORYBOOK_MODULE_TEST__,a=_(),A={title:"Design System/Button",component:e,tags:["autodocs"],render:n=>r.jsx(e,{...n}),args:{children:"Сгенерировать",variant:"primary",onClick:a},decorators:[n=>r.jsx(O,{style:{padding:24},children:r.jsx(n,{})})],parameters:{docs:{description:{component:b("Кнопка действия. Варианты: `primary`, `error`, `outline`, `green`.","Опционально `size` (`xs` … `xl`, по умолчанию `m`) — шкала как у Input и Toggle.",j,E("Button","Main"),'```jsx\n<Button variant="primary" onClick={() => {}}>Сгенерировать</Button>\n```',"**Состав:** обязательно `children`; опционально `variant`, `size`, `type` (`button` по умолчанию), `disabled`, **`onClick`** (событие в Actions), `style`.")}}},argTypes:{children:{control:"text",description:"Подпись кнопки."},variant:{options:["primary","error","outline","green"],control:"radio",description:"Визуальный вариант."},size:{options:S,control:"select",description:"Размер по шкале ДС."},type:{control:"select",options:["button","submit","reset"]},disabled:{control:"boolean"},onClick:{action:"clicked",description:"Обработчик клика (панель Actions)."},style:{control:!1}}},t={name:"Сгенерировать",args:{children:"Сгенерировать",variant:"primary"}},i={name:"Минимальный",args:{children:"OK"}},o={name:"Варианты",parameters:{controls:{disable:!0}},render:()=>r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"},children:[r.jsx(e,{variant:"primary",onClick:a,children:"Primary"}),r.jsx(e,{variant:"error",onClick:a,children:"Error"}),r.jsx(e,{variant:"outline",onClick:a,children:"Outline"}),r.jsx(e,{variant:"green",onClick:a,children:"Green"})]})},s={name:"Размеры",parameters:{controls:{disable:!0}},render:()=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,alignItems:"flex-start"},children:S.map(n=>r.jsxs(e,{size:n,variant:"primary",onClick:a,children:["Кнопка ",n]},n))})},u={name:"Disabled",args:{children:"Недоступно",disabled:!0}},R=["Default","Minimal","Variants","SizeScale","Disabled"];var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Сгенерировать",
  args: {
    children: "Сгенерировать",
    variant: "primary"
  }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var m,p,g;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    children: "OK"
  }
}`,...(g=(p=i.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var x,y,C;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Варианты",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    alignItems: "center"
  }}>\r
      <Button variant="primary" onClick={logClick}>\r
        Primary\r
      </Button>\r
      <Button variant="error" onClick={logClick}>\r
        Error\r
      </Button>\r
      <Button variant="outline" onClick={logClick}>\r
        Outline\r
      </Button>\r
      <Button variant="green" onClick={logClick}>\r
        Green\r
      </Button>\r
    </div>
}`,...(C=(y=o.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var k,v,B;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Размеры",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 12,
    alignItems: "flex-start"
  }}>\r
      {SIZE_KEYS.map(size => <Button key={size} size={size} variant="primary" onClick={logClick}>\r
          Кнопка {size}\r
        </Button>)}\r
    </div>
}`,...(B=(v=s.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var D,f,h;u.parameters={...u.parameters,docs:{...(D=u.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    children: "Недоступно",
    disabled: true
  }
}`,...(h=(f=u.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};export{t as Default,u as Disabled,i as Minimal,s as SizeScale,o as Variants,R as __namedExportsOrder,A as default};
