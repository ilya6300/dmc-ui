import{j as e,r as z,T as N,u as W}from"./iframe-VUXb2C2J.js";import{S as V,f as a,M as _,c as F,i as L,R as M}from"./docsFragments-CXAQ7HMe.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Zl_89zWD.js";import"./index-C4Sft1B-.js";const r=[{value:"new",label:"Новый",color:"#2196f3",badge:"NEW"},{value:"in_progress",label:"В работе",color:"#f59e0b",badge:"SLA 2ч"},{value:"done",label:"Завершён",color:"#22c55e"},{value:"archived",label:"Архив",color:"#94a3b8",badge:"OLD",disabled:!0}],I=Array.from({length:14},(u,l)=>({value:`item-${l+1}`,label:`Элемент списка #${l+1}`,color:["#2196f3","#22c55e","#f59e0b","#ef4444","#8b5cf6"][l%5],badge:l%3===0?`P${l%3+1}`:void 0}));function w({children:u}){const{colors:l}=W();return e.jsx("span",{style:{fontSize:13,fontWeight:500,color:l.textSecondary},children:u})}const H={title:"Design System/Select",component:a,tags:["autodocs"],args:{size:"m",placeholder:"Выберите статус",options:r},decorators:[u=>e.jsx(_,{style:{padding:24,minHeight:280},children:e.jsx(u,{})})],parameters:{docs:{description:{component:F("Выпадающий список с одиночным выбором в едином стиле `@dmc/ui`. Поддерживает цветные маркеры (`color`) и бейджи (`badge`) у опций, controlled/uncontrolled режимы, клавиатурную навигацию, шкалу размеров `size` и темы `light` / `dark` / `gray`.",M,L("Select","Main"),"**Состав:** обязательно (для выбора) `options` (массив объектов `{ value, label, color?, badge?, disabled? }` или примитивов); опционально `value`, `defaultValue`, `onChange`, `label`, `placeholder`, `disabled`, `error`, `msg`, `emptyText`, `size` (`xs` | `s` | `m` | `l` | `xl`, по умолчанию `m`), `id`, `name`, `aria-label`, `style` (объединяется последним через `mergeStyle`), `...rest`.",`\`\`\`jsx
import { useState } from "react";
import "@dmc/ui/styles.css";
import { Main, Select } from "@dmc/ui";

const options = [
  { value: "new", label: "Новый", color: "#2196f3", badge: "NEW" },
  { value: "in_progress", label: "В работе", color: "#f59e0b", badge: "SLA 2ч" },
  { value: "done", label: "Завершён", color: "#22c55e" },
];

export function Example() {
  const [status, setStatus] = useState("in_progress");
  return (
    <Main style={{ padding: 24 }}>
      <Select
        label="Статус задачи"
        options={options}
        value={status}
        onChange={(nextValue) => setStatus(nextValue)}
      />
    </Main>
  );
}
\`\`\``)}}},argTypes:{options:{control:"object",description:"Список опций `{ value, label, color?, badge?, disabled? }` или массив примитивов."},value:{control:"text",description:"Controlled выбранное значение."},defaultValue:{control:"text",description:"Uncontrolled начальное значение."},onChange:{action:"changed",description:"Callback при выборе опции: `(nextValue, option) => void`."},label:{control:"text",description:"Подпись над триггером."},placeholder:{control:"text",description:"Текст при отсутствии выбранного значения."},disabled:{control:"boolean",description:"Блокирует триггер и открытие списка."},error:{control:"boolean",description:"Состояние ошибки (красная рамка триггера)."},msg:{control:"text",description:"Текст ошибки под триггером (отображается при `error={true}`)."},emptyText:{control:"text",description:"Текст заглушки при пустом массиве `options`."},size:{options:V,control:"select",description:"Шкала размеров поля и списка (`xs` | `s` | `m` | `l` | `xl`); по умолчанию `m`."},style:{control:!1,description:"Дополнительные inline-стили корневого узла."}}},n={name:"Основной (controlled)",render:u=>{const[l,A]=z.useState("in_progress");return e.jsx("div",{style:{maxWidth:320},children:e.jsx(a,{...u,label:"Статус обращения",value:l,onChange:P=>A(P)})})}},o={name:"Минимальный",args:{options:["Вариант 1","Вариант 2","Вариант 3"],placeholder:"Выберите вариант"},render:u=>e.jsx("div",{style:{maxWidth:260},children:e.jsx(a,{...u})})},t={name:"Цветные маркеры и бейджи",render:()=>e.jsx("div",{style:{maxWidth:340},children:e.jsx(a,{label:"Приоритет",defaultValue:"high",options:[{value:"critical",label:"Критичный",color:"#ef4444",badge:"P1"},{value:"high",label:"Высокий",color:"#f59e0b",badge:"P2"},{value:"normal",label:"Обычный",color:"#2196f3",badge:"P3"},{value:"low",label:"Низкий",color:"#22c55e"},{value:"frozen",label:"Заморожен",color:"#94a3b8",badge:"LOCK",disabled:!0}]})})},s={name:"Состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:20},children:[e.jsx(a,{label:"Ошибка валидации",options:r,placeholder:"Выберите статус",error:!0,msg:"Обязательное поле"}),e.jsx(a,{label:"Недоступно (disabled)",options:r,defaultValue:"new",disabled:!0}),e.jsx(a,{label:"Пустой список",options:[],placeholder:"Нет элементов",emptyText:"Список пуст"}),e.jsx(a,{label:"Длинный список (скролл)",options:I,defaultValue:"item-3"})]})},i={name:"Размеры",parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:320},children:V.map(u=>e.jsx(a,{size:u,label:`size=${u}`,defaultValue:"new",options:r},u))})},d={name:"Темы",parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:20},children:["light","dark","gray"].map(u=>e.jsx(N,{theme:u,children:e.jsx(_,{style:{padding:20,borderRadius:8,minHeight:240},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,maxWidth:320},children:[e.jsxs(w,{children:["Тема: ",u]}),e.jsx(a,{label:"Статус",defaultValue:"in_progress",options:r})]})})},u))})},G=["Default","Minimal","ColorfulOptions","States","SizeScale","Themes"];var c,p,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "Основной (controlled)",
  render: args => {
    const [val, setVal] = useState("in_progress");
    return <div style={{
      maxWidth: 320
    }}>\r
        <Select {...args} label="Статус обращения" value={val} onChange={nextValue => setVal(nextValue)} />\r
      </div>;
  }
}`,...(m=(p=n.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var b,g,x;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "Минимальный",
  args: {
    options: ["Вариант 1", "Вариант 2", "Вариант 3"],
    placeholder: "Выберите вариант"
  },
  render: args => <div style={{
    maxWidth: 260
  }}>\r
      <Select {...args} />\r
    </div>
}`,...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var h,f,S;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Цветные маркеры и бейджи",
  render: () => <div style={{
    maxWidth: 340
  }}>\r
      <Select label="Приоритет" defaultValue="high" options={[{
      value: "critical",
      label: "Критичный",
      color: "#ef4444",
      badge: "P1"
    }, {
      value: "high",
      label: "Высокий",
      color: "#f59e0b",
      badge: "P2"
    }, {
      value: "normal",
      label: "Обычный",
      color: "#2196f3",
      badge: "P3"
    }, {
      value: "low",
      label: "Низкий",
      color: "#22c55e"
    }, {
      value: "frozen",
      label: "Заморожен",
      color: "#94a3b8",
      badge: "LOCK",
      disabled: true
    }]} />\r
    </div>
}`,...(S=(f=t.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var v,y,T;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: "Состояния",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20
  }}>\r
      <Select label="Ошибка валидации" options={STATUS_OPTIONS} placeholder="Выберите статус" error msg="Обязательное поле" />\r
      <Select label="Недоступно (disabled)" options={STATUS_OPTIONS} defaultValue="new" disabled />\r
      <Select label="Пустой список" options={[]} placeholder="Нет элементов" emptyText="Список пуст" />\r
      <Select label="Длинный список (скролл)" options={LONG_OPTIONS} defaultValue="item-3" />\r
    </div>
}`,...(T=(y=s.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};var D,E,j;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: "Размеры",
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16,
    maxWidth: 320
  }}>\r
      {SIZE_KEYS.map(size => <Select key={size} size={size} label={\`size=\${size}\`} defaultValue="new" options={STATUS_OPTIONS} />)}\r
    </div>
}`,...(j=(E=i.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var O,C,B;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
        borderRadius: 8,
        minHeight: 240
      }}>\r
            <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxWidth: 320
        }}>\r
              <ThemedLabel>Тема: {themeName}</ThemedLabel>\r
              <Select label="Статус" defaultValue="in_progress" options={STATUS_OPTIONS} />\r
            </div>\r
          </Main>\r
        </ThemeProvider>)}\r
    </div>
}`,...(B=(C=d.parameters)==null?void 0:C.docs)==null?void 0:B.source}}};export{t as ColorfulOptions,n as Default,o as Minimal,i as SizeScale,s as States,d as Themes,G as __namedExportsOrder,H as default};
