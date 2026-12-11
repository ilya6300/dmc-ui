"use strict";const n=require("react/jsx-runtime"),c=require("react"),j=require("./iframe-Ccff-vFe.cjs"),Ae=require("./button-BMYOaCV4.cjs"),Va=require("./sections-BVqwB_8Y.cjs"),g=require("./markup-table-CcOq4tQb.cjs"),In=require("react-dom");function sn({children:a,style:l,title:r,w:i,shadow:u=12,as:d="div",...s}){return n.jsxs(Va.Unstyled,{...s,as:d,d:"flex",dir:"column",justify:"start",gap:10,p:24,w:i??"100%",bg:"surface",c:"var(--dmc-color-text-primary)",bd:"1px solid var(--dmc-color-border)",style:j.mergeStyle({boxSizing:"border-box",borderRadius:12,boxShadow:u===0?"none":`0 4px ${u}px var(--dmc-card-shadow-color)`},l),children:[r?n.jsx(Va.Unstyled,{as:"span",fz:16,c:"secondary",style:{fontWeight:600},children:r}):null,a]})}sn.__docgenInfo={description:"Карточка контента. Раскладка через Unstyled, тема — CSS-переменные.",methods:[],displayName:"Box",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},w:{required:!1,tsType:{name:"string"},description:""},shadow:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"12",computed:!1}},as:{required:!1,tsType:{name:"ElementType"},description:"",defaultValue:{value:'"div"',computed:!1}}}};const gn={xs:"36em",s:"48em",m:"62em",l:"75em",xl:"88em"};function Hn(a){return`(max-width: ${a in gn?gn[a]:a})`}function We(a,l){return typeof a=="string"||typeof a=="number"?String(a):l}function xa(a,l){const r=a[l];return r==null?"":typeof r=="object"?JSON.stringify(r):String(r)}function ln(a){return!!a&&!a.startsWith(".")}function un(a,l){return{field:a.field,header:a.header??a.field,source:a,segmentId:l}}function $n(a){return kn(a).flatMap(l=>l.leaves)}function kn(a){const l=[];return a.forEach((r,i)=>{const u=r.nested.filter(s=>ln(s.field)),d=r.nested.filter(s=>!ln(s.field));if(u.length>0){const s=r.field??`group:${i}:${We(r.header,String(i))}`;l.push({id:s,kind:"group",header:r.header??"",source:r,leaves:u.map(p=>un(p,s)),subheaders:[]});return}if(r.field&&d.length>0){l.push({id:r.field,kind:"split",header:r.header??r.field,source:r,leaves:[un(r,r.field)],subheaders:d.map(s=>s.header??s.field??"")});return}ln(r.field)&&l.push({id:r.field,kind:"leaf",header:r.header??r.field,source:r,leaves:[un(r,r.field)],subheaders:[]})}),l}function en(a){return a.kind==="split"?Math.max(1,a.subheaders.length):Math.max(1,a.leaves.length)}function yn(a,l,r){const i=new Map(a.map(s=>[s.id,s])),u=l.filter(s=>i.has(s)),d=a.map(s=>s.id).filter(s=>!u.includes(s));return[...u,...d].map(s=>{const p=i.get(s);return p.kind!=="group"?p:{...p,leaves:Wn(p.leaves,r)}})}function zn(a,l){return a.flatMap(r=>{var u;if(r.kind==="split"){const d=(u=r.leaves[0])==null?void 0:u.field;return!d||l.includes(d)?[]:[r]}const i=r.leaves.filter(d=>!l.includes(d.field));return i.length===0?[]:[{...r,leaves:i}]})}function Wn(a,l){const r=new Map(a.map(d=>[d.field,d])),i=l.filter(d=>r.has(d)),u=a.map(d=>d.field).filter(d=>!i.includes(d));return[...i,...u].map(d=>r.get(d))}function Un(a,l){const r=a.filter(s=>s.source.actions),i=r.filter(s=>(s.source.actionsAt??l)==="start"),u=r.filter(s=>(s.source.actionsAt??l)==="end");return{dataLeaves:a.filter(s=>!s.source.actions),actionLeavesStart:i,actionLeavesEnd:u}}function qn(a){return a.flatMap(l=>{const r=l.leaves.filter(i=>!i.source.actions);return r.length===0?[]:[{...l,leaves:r}]})}function Yn(a){return qn(a).reduce((l,r)=>l+en(r),0)}const hn=80;function Gn(a,l,r,i=hn){const u=a-i,d=l-i,s=Math.max(-u,Math.min(r,d));return{width:a+s,nextWidth:l-s}}const Dn="dmc-data-table-column";function dn(a){return null}dn.displayName=Dn;function xn(a){const l=[];return c.Children.forEach(a,r=>{if(!c.isValidElement(r)||r.type.displayName!==Dn&&r.type!==dn)return;const u=r.props;l.push({...u,nested:xn(u.children)})}),l}function vn(a){return/[",\n;]/.test(a)?`"${a.replace(/"/g,'""')}"`:a}function Xn(a,l){const r=l.map(u=>vn(We(u.header,u.field))).join(","),i=a.map(u=>l.map(d=>vn(xa(u,d.field))).join(","));return[r,...i].join(`
`)}function Za(a){return a&&Nn(a)?{op:a.op,value:String(a.value)}:{op:"eq",value:""}}function Nn(a){return!a||Array.isArray(a)||typeof a!="object"||!("op"in a)?!1:a.op==="gt"||a.op==="lt"||a.op==="gte"||a.op==="lte"||a.op==="eq"}function Jn(a){return a==null?!0:typeof a=="string"?a.trim()==="":Array.isArray(a)?a.length===0:"op"in a&&"value"in a?String(a.value).trim()==="":Object.keys(a).length===0}function Zn(a,l,r,i){var d,s;if(r.onFilter)return r.onFilter(i,l);const u=((d=r.filter)==null?void 0:d.type)??"search";if(u==="search"||typeof i=="string"){const p=typeof i=="string"?i.trim():"";return(((s=r.filter)==null?void 0:s.type)==="search"?r.filter.operator??"contains":"contains")==="equals"?a===p:a.toLowerCase().includes(p.toLowerCase())}if(u==="compare"&&Nn(i)){const p=Number(a),k=Number(i.value);if(!Number.isFinite(p)||!Number.isFinite(k))return!1;switch(i.op){case"gt":return p>k;case"lt":return p<k;case"gte":return p>=k;case"lte":return p<=k;case"eq":return p===k;default:return i.op}}if(u==="select"&&Array.isArray(i)){const p=l[r.field??""];return i.some(k=>k===p||String(k)===a)}return!0}function Qn(a,l,r){const i=l.filter(u=>{if(!u.field)return!1;const d=r[u.field];return d!=null&&!Jn(d)});return i.length===0?a:a.filter(u=>i.every(d=>Zn(xa(u.row,d.field),u.row,d,r[d.field])))}function on(a,l,r=0){if(l.length===0)return a.map(s=>({data:s.row,index:s.index,isParent:!1,isChildren:r>0,nodes:[],groupLevel:r,expandKey:String(s.index)}));const[i,...u]=l,d=new Map;for(const s of a){const p=xa(s.row,i),k=d.get(p);k?k.push(s):d.set(p,[s])}return[...d.entries()].map(([s,p])=>({data:p[0].row,index:`g:${i}:${s}`,isParent:!0,isChildren:r>0,nodes:on(p,u,r+1),groupLevel:r,expandKey:`${i}:${s}`,label:s}))}function Da(a){return a.flatMap(l=>l.isParent?Da(l.nodes):[l])}function er(a,l,r="default"){if(r==="unified")return"nested-table";if(!a)return"inline";const i=l.find(u=>u.field===a);return i!=null&&i.source.group&&i.source.grouped?"nested-table":"inline"}const ar=16;function nr(a){return{level:Math.max(0,a)}}function rr(a,l){return a<=0||l<0?0:Math.max(0,a-l)}function tr(a,l){const r=rr(a,l);return r>0?8+r*ar:0}function lr(a,l,r){const i=r>0?r:a.length||1,u=Math.max(0,l-1)*i;return a.slice(u,u+i)}function ir(a,l,r,i){const u=Math.max(0,Math.floor(l/i)-2),d=Math.ceil(r/i)+4,s=a.slice(u,u+d);return{items:s,padTop:u*i,padBottom:Math.max(0,(a.length-u-s.length)*i)}}function ur(a,l){const r=Number(a),i=Number(l);return a!==""&&l!==""&&Number.isFinite(r)&&Number.isFinite(i)?r-i:a.localeCompare(l,"ru")}function or(a,l){if(l.length===0)return a;const r=[...a];return r.sort((i,u)=>{for(const d of l){const s=ur(xa(i.row,d.key),xa(u.row,d.key));if(s!==0)return d.descending?-s:s}return 0}),r}function sr(a,l,r){const i=a.findIndex(d=>d.key===l);if(i<0){const d={key:l,descending:!1};return r?[...a,d]:[d]}if(!a[i].descending){const d={key:l,descending:!0};return r?a.map((s,p)=>p===i?d:s):[d]}return r?a.filter((d,s)=>s!==i):[]}const Cn={text:"text",number:"number",key:"number"},dr={text:{minWidth:132,maxWidth:500},number:{minWidth:80,maxWidth:120},key:{minWidth:80,maxWidth:120}},mr=[["7","8","9"],["4","5","6"],["1","2","3"]];function pr(a){return Object.hasOwn(Cn,a)?a:"text"}function Tn(a){return{target:{value:a},currentTarget:{value:a}}}function fn(a,l=0){const r=typeof a=="number"?a:Number(a);return Number.isFinite(r)?r:l}function cr(a,l,r){let i=a;return l!=null&&Number.isFinite(l)&&(i=Math.max(l,i)),r!=null&&Number.isFinite(r)&&(i=Math.min(r,i)),i}function br(a,l){var i;if(!Number.isFinite(l)||l<=0)return String(a);const r=String(l).includes(".")?((i=String(l).split(".")[1])==null?void 0:i.length)??0:0;return r>0?a.toFixed(r):String(Math.round(a))}function wn({digit:a,disabled:l,onPress:r,wide:i}){const[u,d]=c.useState(!1),s=()=>d(!1);return n.jsx("button",{type:"button",className:j.cls("dmc-input__keypad-btn",i?"dmc-input__keypad-btn--wide":void 0),"data-pressed":u&&!l?"true":"false",disabled:l,"aria-label":`Цифра ${a}`,onMouseDown:p=>{l||p.preventDefault()},onPointerDown:p=>{l||(p.preventDefault(),d(!0))},onPointerUp:s,onPointerLeave:s,onPointerCancel:s,onBlur:s,onClick:p=>{l||r(a),p.currentTarget.blur()},children:a})}const gr=4,yr=180;function vr({disabled:a,onDigit:l,placement:r="bottom"}){return n.jsxs("div",{className:j.cls("dmc-input__keypad",r==="top"?"dmc-input__keypad--above":void 0),"data-placement":r,role:"group","aria-label":"Цифровая клавиатура",children:[mr.flatMap((i,u)=>i.map(d=>n.jsx(wn,{digit:d,disabled:a,onPress:l},`${u}-${d}`))),n.jsx(wn,{digit:"0",disabled:a,onPress:l,wide:!0})]})}function Tr(a){const l=a.getBoundingClientRect(),r=a.querySelector(".dmc-input__keypad"),i=r instanceof HTMLElement&&r.getBoundingClientRect().height>0?r.getBoundingClientRect().height:yr;return window.innerHeight-l.bottom>=i+gr?"bottom":"top"}function an({type:a="text",label:l,value:r,defaultValue:i,onChange:u,placeholder:d=" ",disabled:s=!1,readOnly:p=!1,required:k=!1,name:M,id:je,style:pe,inputStyle:Ue,className:x,size:Me,min:F=0,max:E,step:Q=1,wheel:ee=!1,error:ae=!1,msg:ce,hint:be,hideHint:oe=!1,hideMessage:b=!1,leftSection:I,rightSection:Se,before:H,after:ge,color:$,outline:Na=!1,filled:S=!1,underlined:ye=!1,square:V=!1,stackLabel:Ye=!1,dense:ta=!1,"aria-label":ve}){const Pe=c.useId(),ne=je??Pe,U=c.useRef(null),la=c.useRef(null),[z,Te]=c.useState(!1),[_e,Ee]=c.useState("bottom"),ia=g.resolveSize(Me),L=pr(a),Ge=Cn[L],re=dr[L],Y=r!==void 0,[Fe,v]=c.useState(i??""),te=Y?r??"":Fe,N=String(te),Le=N.length>0,P=!!l&&(Ye||z||Le),O=!!(ae&&ce),ua=!!be&&!oe&&!O,Ca=!b&&(O||!!(be&&!oe)),Xe=`${ne}-error`,K=`${ne}-hint`,fe=[ua?K:null,O?Xe:null].filter(Boolean).join(" ")||void 0,G=s||p,oa=_=>{Y||v(_.target.value),u==null||u(_)},se=_=>{Y||v(_),u==null||u(Tn(_))},Ra=_=>{G||se(`${N}${_}`)},Ke=F==null||F===""?void 0:Number(F),sa=E==null||E===""?void 0:Number(E),we=Number.isFinite(Q)&&Q>0?Q:1,da=ee&&!G&&(L==="number"||L==="key"),ma=c.useRef({enabled:da,focused:z,currentValue:te,stepValue:we,minBound:Ke,maxBound:sa,isControlled:Y,onChange:u});ma.current={enabled:da,focused:z,currentValue:te,stepValue:we,minBound:Ke,maxBound:sa,isControlled:Y,onChange:u},c.useEffect(()=>{const _=U.current;if(!_||!ee)return;const X=ke=>{var me;const R=ma.current;if(!R.enabled||!R.focused)return;ke.preventDefault();const qe=ke.deltaY<0?1:ke.deltaY>0?-1:0;if(qe===0)return;const Oe=fn(R.currentValue,fn(R.minBound??0)),ja=cr(Oe+qe*R.stepValue,R.minBound,R.maxBound),le=br(ja,R.stepValue);R.isControlled||v(le),(me=R.onChange)==null||me.call(R,Tn(le))};return _.addEventListener("wheel",X,{passive:!1}),()=>{_.removeEventListener("wheel",X)}},[ee]);const Je=Ge==="number"?{min:F,step:we,...E!=null?{max:E}:{}}:{},pa=j.cls("dmc-input",$?`dmc-input--${$}`:void 0,Na?"dmc-input--outline":void 0,S?"dmc-input--filled":void 0,ye?"dmc-input--underlined":void 0,V?"dmc-input--square":void 0,Ye?"dmc-input--stack-label":void 0,ta?"dmc-input--dense":void 0,s?"dmc-input--disabled":void 0,ae?"dmc-input--error":void 0,L==="key"?"dmc-input--key":void 0,x),Aa=n.jsxs(Va.Sections,{className:j.cls("dmc-input__field",I?"dmc-input__field--with-left":void 0,Se?"dmc-input__field--with-right":void 0),noWrap:!0,noPadding:!0,align:"center",justify:"start",bodyClass:"dmc-input__control",leftSection:I?n.jsx("span",{className:"dmc-input__section",children:I}):void 0,rightSection:Se?n.jsx("span",{className:"dmc-input__section",children:Se}):void 0,style:{padding:0,borderRadius:"inherit",maxWidth:re.maxWidth,gap:0},children:[n.jsx(Va.Unstyled,{as:"input",ref:U,id:ne,className:"dmc-input__native",type:Ge,name:M,...Je,value:te,disabled:s,readOnly:p,required:k||void 0,placeholder:d||" ","aria-label":l?void 0:ve||void 0,"aria-invalid":ae||void 0,"aria-describedby":fe,style:j.mergeStyle({minWidth:re.minWidth,maxWidth:re.maxWidth},Ue),onChange:oa,onFocus:()=>Te(!0),onBlur:()=>Te(!1)}),l?n.jsxs("label",{htmlFor:ne,className:j.cls("dmc-input__label",P?"dmc-input__label--float":void 0),children:[l,k?n.jsx("span",{className:"dmc-input__required","aria-hidden":!0,children:" *"}):null]}):null]}),de=Ca?n.jsxs("div",{className:j.cls("dmc-input__messages",O?"dmc-input__messages--error":void 0,ua?"dmc-input__messages--hint":void 0),role:O?"alert":void 0,"aria-live":"polite",children:[be&&!oe?n.jsx("span",{id:K,className:"dmc-input__hint",children:be}):null,O?n.jsx("span",{id:Xe,className:"dmc-input__error",children:ce}):null]}):null,ca=n.jsxs(n.Fragment,{children:[H?n.jsx("div",{className:"dmc-input__before",children:H}):null,Aa,ge?n.jsx("div",{className:"dmc-input__after",children:ge}):null,de]}),Ve=n.jsx(Va.Unstyled,{prefix:"input",d:"flex",wrap:"wrap",pos:"relative",className:pa,"data-dmc-size":ia,style:j.mergeStyle({maxWidth:re.maxWidth},L==="key"?void 0:pe),children:ca}),Ze=L==="key"&&z&&!G;return c.useLayoutEffect(()=>{if(!Ze){Ee("bottom");return}const _=la.current;if(!_)return;let X=0;const ke=()=>{X=0;const qe=Tr(_);Ee(Oe=>Oe===qe?Oe:qe)},R=()=>{X||(X=window.requestAnimationFrame(ke))};return R(),window.addEventListener("resize",R),window.addEventListener("scroll",R,!0),()=>{X&&window.cancelAnimationFrame(X),window.removeEventListener("resize",R),window.removeEventListener("scroll",R,!0)}},[Ze]),L==="key"?n.jsxs("div",{ref:la,className:"dmc-input--key-shell","data-dmc-size":ia,style:j.mergeStyle(pe),children:[Ve,Ze?n.jsx(vr,{disabled:G,onDigit:Ra,placement:_e}):null]}):Ve}an.__docgenInfo={description:'Поле ввода: секции, варианты оформления, floating/stack label; `type="key"` — с клавиатурой.',methods:[],displayName:"Input",props:{type:{required:!1,tsType:{name:"union",raw:"keyof typeof INPUT_NATIVE_TYPE",elements:[{name:"literal",value:"text"},{name:"literal",value:"number"},{name:"literal",value:"key"}]},description:"",defaultValue:{value:'"text"',computed:!1}},label:{required:!1,tsType:{name:"ReactNode"},description:""},value:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},defaultValue:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ChangeEvent",elements:[{name:"HTMLInputElement"}],raw:"ChangeEvent<HTMLInputElement>"},name:"event"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'" "',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},name:{required:!1,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},inputStyle:{required:!1,tsType:{name:"CSSProperties"},description:""},className:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"unknown[number]",raw:"(typeof SIZE_KEYS)[number]"},description:""},min:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:""},step:{required:!1,tsType:{name:"number"},description:"Шаг для нативного number и для колеса мыши. По умолчанию 1.",defaultValue:{value:"1",computed:!1}},wheel:{required:!1,tsType:{name:"boolean"},description:"Колесо мыши меняет значение на `step` у `number` и `key` (только в фокусе).\r\nПо умолчанию выключено.",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},msg:{required:!1,tsType:{name:"ReactNode"},description:""},hint:{required:!1,tsType:{name:"ReactNode"},description:""},hideHint:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hideMessage:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},leftSection:{required:!1,tsType:{name:"ReactNode"},description:""},rightSection:{required:!1,tsType:{name:"ReactNode"},description:""},before:{required:!1,tsType:{name:"ReactNode"},description:""},after:{required:!1,tsType:{name:"ReactNode"},description:""},color:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary" | "success" | "error" | "warning"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"success"'},{name:"literal",value:'"error"'},{name:"literal",value:'"warning"'}]},description:""},outline:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},filled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},underlined:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},square:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},stackLabel:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},dense:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};const fr=["gt","gte","eq","lte","lt"];function wr({anchor:a,column:l,value:r,onApply:i,onClear:u,onClose:d}){const{colors:s}=j.useTheme(),p=l.source.filter??{type:"search"},[k,M]=c.useState(r??(p.type==="select"?[]:p.type==="compare"?{op:"eq",value:""}:"")),[je,pe]=c.useState({top:0,left:0});c.useLayoutEffect(()=>{if(!a)return;const x=a.getBoundingClientRect();pe({top:x.bottom+4,left:x.left})},[a]);const Ue={selectedKeys:k==null?[]:[k],setSelectedKeys:x=>M(x[0]??null),confirm:()=>i(k),clearFilters:u,close:d};return In.createPortal(n.jsxs("div",{className:"dmc-data-table__filter",role:"dialog","aria-label":`Фильтр ${We(l.header,l.field)}`,style:{top:je.top,left:je.left,background:s.surface,color:s.textPrimary,border:`1px solid ${s.border}`},children:[p.type==="search"?n.jsx(an,{placeholder:p.placeholder??"Поиск",value:typeof k=="string"?k:"",onChange:x=>M(x.target.value)}):null,p.type==="compare"?n.jsxs("div",{className:"dmc-data-table__compare",children:[n.jsx("select",{"aria-label":"Оператор",value:Za(k).op,onChange:x=>M({op:x.target.value,value:Za(k).value}),children:(p.operators??fr).map(x=>n.jsx("option",{value:x,children:x},x))}),n.jsx(an,{type:p.valueType==="date"?"text":"number",value:Za(k).value,onChange:x=>M({op:Za(k).op,value:x.target.value})})]}):null,p.type==="select"?n.jsx("div",{className:"dmc-data-table__select-list",children:p.filters.map(x=>{const Me=Array.isArray(k)?k:[],F=Me.includes(x.value);return n.jsxs("label",{children:[n.jsx("input",{type:p.multiple?"checkbox":"radio",name:l.field,checked:F,onChange:()=>{if(p.multiple){M(F?Me.filter(E=>E!==x.value):[...Me,x.value]);return}M([x.value])}}),x.text]},String(x.value))})}):null,p.type==="custom"?p.filterDropdown(Ue):null,p.type==="custom"?null:n.jsxs("div",{className:"dmc-data-table__filter-actions",children:[n.jsx(Ae.Button,{type:"button",onClick:()=>i(k),children:"Ок"}),n.jsx(Ae.Button,{type:"button",variant:"text",onClick:u,children:"Сброс"})]})]}),document.body)}function Qa(a,l){return typeof a=="function"?a(l):!!a}function Rn(a){const{colors:l,style:r,noDataText:i,error:u,withPagination:d,withHeader:s,withHeaderToggling:p,withExcelExport:k,selectable:M,rowActions:je,rowActionsPanel:pe,rowActionsAt:Ue,rowActionsOnHover:x,showHoverSlot:Me,hoverSlotStart:F,hoverSlotEnd:E,actionLeavesStart:Q,actionLeavesEnd:ee,dataSegments:ae,bulkActions:ce,breakpoint:be,layout:oe,onRow:b,maxBodyHeight:I,limits:Se,groupLayout:H,groupAt:ge,editMode:$,multiSort:Na,selected:S,setSelected:ye,edit:V,draft:Ye,setDraft:ta,startEdit:ve,saveEdit:Pe,openArrays:ne,setOpenArrays:U,menuKey:la,setMenuKey:z,toggleExpand:Te,filters:_e,setFilters:Ee,openFilter:ia,setOpenFilter:L,filterAnchors:Ge,rules:re,commitRules:Y,setPage:Fe,widths:v,startResize:te,drag:N,setDrag:Le,dragOver:P,setDragOver:O,dropSegment:ua,dropField:Ca,segments:Xe,ordered:K,keys:fe,pageNodes:G,bodyNodes:oa,windowed:se,busy:Ra,colSpan:Ke,source:sa,leaves:we,columnsOpen:da,setColumnsOpen:ma,hideField:Je,hidden:pa,downloadCsv:Aa,safePage:de,isFetcher:ca,remotePages:Ve,pageCount:Ze,clientPageCount:_,pageSize:X,setLimitState:ke,setScrollTop:R,compact:qe,expanded:Oe,markup:ja}=a,le=Da(G).map(e=>e.index),me=le.length>0&&le.every(e=>S.includes(e)),Oa=c.useMemo(()=>K.filter(e=>!e.source.actions).map(e=>e.field),[K]),Ma=(e,t)=>{if(!t)return!1;const o=Oa.indexOf(e);return o>=0&&o<Oa.length-1},ba=e=>{ye(S.includes(e)?S.filter(t=>t!==e):[...S,e])},Sa=()=>{if(me){ye(S.filter(e=>!le.includes(e)));return}ye([...new Set([...S,...le])])},ga=e=>n.jsx(g.MarkupTable.Td,{className:"dmc-data-table__select",children:n.jsx("input",{type:"checkbox","aria-label":`Выбрать строку ${e}`,checked:S.includes(e),onChange:()=>ba(e)})}),Be=(e,t,o)=>{if((V==null?void 0:V.index)===o&&($==="row"||V.field===t.field)&&Ye&&t.source.editor)return t.source.editor(Ye,t.source,w=>ta(q=>q&&{...q,[t.field]:w}),Pe);if(t.source.body)return t.source.body(e,t.source);const y=e[t.field];if(t.source.group&&Array.isArray(y)){const w=`${o}:${t.field}`;return n.jsxs("button",{type:"button",className:"dmc-data-table__expand",onClick:()=>U(q=>q.includes(w)?q.filter(h=>h!==w):[...q,w]),children:[ne.includes(w)?"▾":"▸"," ",y.length]})}return xa(e,t.field)},Ba=e=>(je??[]).filter(t=>!Qa(t.hidden,e)),nn=K.some(e=>e.source.editor),Pa=e=>$==="row"&&nn&&!e.isParent,Ia=e=>{Pa(e)&&(V==null?void 0:V.index)!==e.index&&ve(e.data,e.index)},rn=(e,t)=>Qa(e.disabled,t)||!!(e.edit&&!Pa(t)),_a=(e,t,o)=>{var T;if(o==null||o.stopPropagation(),e.edit){Ia(t);return}(T=e.onClick)==null||T.call(e,t.data,t)},Ha=e=>(V==null?void 0:V.index)===e.index&&$==="row",$a=(e,t)=>{const o=Ba(e),T=Ha(e),y=o.some(D=>D.edit);if(pe)return pe({node:e,actions:o,beginEdit:Ia,editingRow:T,saveEdit:T?Pe:void 0});const w=n.jsx(Ae.Button,{type:"button",variant:"text",onClick:D=>{D.stopPropagation(),Pe()},children:"Сохранить"},"__save__"),q=T&&o.length===0?[w]:o.map(D=>T&&D.edit?w:n.jsx(Ae.Button,{type:"button",variant:"text",disabled:rn(D,e),onClick:W=>_a(D,e,W),children:D.label},D.id));if(T&&!y&&o.length>0&&q.push(w),!t)return q;const h=la===e.expandKey;return n.jsxs("div",{className:"dmc-data-table__menu",children:[n.jsx("button",{type:"button",className:"dmc-data-table__expand","aria-label":"Действия","aria-expanded":h,onClick:()=>z(h?null:e.expandKey),children:"⋯"}),h?n.jsx("div",{className:"dmc-data-table__menu-list",style:{background:l.surface,color:l.textPrimary,borderColor:l.border},children:q}):null]})},za=(H==="unified"&&fe.length>0?1:0)+(M==="start"?1:0)+Q.length+(F?1:0),Ea=(E?1:0)+ee.length+(M==="end"?1:0),ya=e=>(e.source.actionsAt??Ue)==="start"?"flex-start":"flex-end",Wa=e=>({onClick:b!=null&&b.onClick?t=>b.onClick(t,e.data,e):void 0,onDoubleClick:t=>{var o;$==="row"&&ve(e.data,e.index),(o=b==null?void 0:b.onDoubleClick)==null||o.call(b,t,e.data,e)},onMouseEnter:b!=null&&b.onMouseEnter?t=>b.onMouseEnter(t,e.data,e):void 0,onMouseLeave:b!=null&&b.onMouseLeave?t=>b.onMouseLeave(t,e.data,e):void 0,onContextMenu:b!=null&&b.onContextMenu?t=>b.onContextMenu(t,e.data,e):void 0}),Ua=e=>({onClick:b!=null&&b.onClick?t=>b.onClick(t,e.data,e):void 0,onDoubleClick:t=>{var o;$==="row"&&ve(e.data,e.index),(o=b==null?void 0:b.onDoubleClick)==null||o.call(b,t,e.data,e)},onMouseEnter:b!=null&&b.onMouseEnter?t=>b.onMouseEnter(t,e.data,e):void 0,onMouseLeave:b!=null&&b.onMouseLeave?t=>b.onMouseLeave(t,e.data,e):void 0,onContextMenu:b!=null&&b.onContextMenu?t=>b.onContextMenu(t,e.data,e):void 0}),he=(e,t,o,T,y=0)=>{const w=T?tr(T.level,y):0;return n.jsx(g.MarkupTable.Td,{className:j.cls(t.source.align?`dmc-data-table__align-${t.source.align}`:void 0,t.source.ellipsis?"dmc-data-table__ellipsis":void 0,w>0?"dmc-data-table__grouped-indent":void 0),style:w>0?{paddingLeft:`${w}px`}:void 0,onDoubleClick:()=>{$==="cell"&&t.source.editor&&ve(e.data,e.index,t.field)},children:t.source.actions?n.jsx("span",{style:{display:"flex",justifyContent:ya(t)},children:$a(e,!!t.source.actionsMenu)}):(o==null?void 0:o.field)===t.field?n.jsxs("span",{className:"dmc-data-table__group-cell",children:[ge==="end"?null:n.jsx("button",{type:"button",className:"dmc-data-table__expand","aria-expanded":o.open,onClick:()=>Te(e.expandKey),children:o.open?"▾":"▸"}),n.jsx("strong",{style:{fontWeight:o.open?700:400},children:e.label??Be(e.data,t,e.index)}),ge==="end"?n.jsx("button",{type:"button",className:"dmc-data-table__expand","aria-expanded":o.open,onClick:()=>Te(e.expandKey),children:o.open?"▾":"▸"}):null]}):Be(e.data,t,e.index)},t.field)},Fa=(e,t,o,T)=>{const y=T?0:za,w=T?0:Ea;return n.jsxs(g.MarkupTable.Tr,{className:"dmc-data-table__nest-row",children:[y>0?n.jsx(g.MarkupTable.Td,{colSpan:y,"aria-hidden":!0,className:"dmc-data-table__nest-pad"}):null,n.jsx(g.MarkupTable.Td,{colSpan:Math.max(t.length,1),className:"dmc-data-table__nest-cell",children:n.jsxs(g.MarkupTable.Table,{className:"dmc-data-table__nested",children:[n.jsx(g.MarkupTable.Thead,{children:n.jsx(g.MarkupTable.Tr,{children:t.map(q=>n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__th",children:We(q.header,q.field)},q.field))})}),n.jsx(g.MarkupTable.Tbody,{children:o})]})}),w>0?n.jsx(g.MarkupTable.Td,{colSpan:w,"aria-hidden":!0,className:"dmc-data-table__nest-pad"}):null]},e)},va=(e,t,o,T=!1,y)=>{const w=e.data,q=t.filter(h=>h.source.group&&!h.source.grouped&&ne.includes(`${e.index}:${h.field}`));return n.jsxs(c.Fragment,{children:[n.jsxs(g.MarkupTable.Tr,{className:j.cls(S.includes(e.index)?"dmc-data-table__row--selected":void 0,!T&&(F||E)?"dmc-data-table__row--actions-hover":void 0),"data-selected":S.includes(e.index)?"true":void 0,...Wa(e),children:[!T&&H==="unified"&&fe.length>0?n.jsx(g.MarkupTable.Td,{}):null,!T&&M==="start"?ga(e.index):null,!T&&t===K?Q.map(h=>he(e,h,o,y,0)):null,!T&&F?Ie(e,"start"):null,He(e,w,t,o,y),!T&&E?Ie(e,"end"):null,!T&&t===K?ee.map(h=>he(e,h,o,y,0)):null,!T&&M==="end"?ga(e.index):null]}),q.map(h=>{const D=w[h.field],W=Array.isArray(D)?D:[];return Fa(`${e.expandKey}-${h.field}-group`,t,W.map((ie,Ne)=>{const Ce=`${e.index}:${h.field}:${Ne}`;return ie&&typeof ie=="object"?va({data:ie,index:Ce,isParent:!1,isChildren:!0,nodes:[],groupLevel:0,expandKey:Ce},t,void 0,!0):n.jsx(g.MarkupTable.Tr,{children:n.jsx(g.MarkupTable.Td,{colSpan:Math.max(t.length,1),children:String(ie)})},Ce)}),T)})]},e.expandKey)},Ie=(e,t)=>{const o=Ba(e).length>0||Ha(e);return n.jsx(g.MarkupTable.Td,{className:"dmc-data-table__hover-slot",children:o?n.jsx("div",{className:"dmc-data-table__hover-overlay","data-position":t,children:$a(e,!1)}):null},`hover-${t}`)},He=(e,t,o,T,y)=>{const w=h=>{const D=o.findIndex(W=>W.field===h.field);return he(e,h,T,y,Math.max(0,D))};return o!==K?o.map(h=>w(h)):(h=>h.flatMap(D=>D.kind==="split"?n.jsx(g.MarkupTable.Td,{colSpan:en(D),className:j.cls(D.source.align?`dmc-data-table__align-${D.source.align}`:void 0,D.source.ellipsis?"dmc-data-table__ellipsis":void 0),onDoubleClick:()=>{$==="cell"&&D.source.editor&&ve(t,e.index,D.leaves[0].field)},children:Be(t,D.leaves[0],e.index)},D.id):D.leaves.map(W=>w(W))))(ae)},La=(e,t,o=!1,T=0)=>e.flatMap(y=>{const w=nr(T);if(!y.isParent)return[va(y,t,void 0,o,w)];const q=Oe.includes(y.expandKey),h=fe[y.groupLevel],W=(h?t.findIndex(Ce=>Ce.field===h):-1)>=0,ie=er(h,t,H),Ne=W?va(y,t,{field:h,open:q},o,w):n.jsxs(g.MarkupTable.Tr,{className:"dmc-data-table__group",children:[!o&&H==="unified"?n.jsx(g.MarkupTable.Td,{children:n.jsx("button",{type:"button",className:"dmc-data-table__expand","aria-expanded":q,onClick:()=>Te(y.expandKey),children:q?"▾":"▸"})}):null,n.jsx(g.MarkupTable.Td,{colSpan:Math.max(t.length+(o?0:za+Ea)-(!o&&H==="unified"?1:0),1),children:n.jsxs("span",{className:"dmc-data-table__group-cell",children:[ge==="end"?n.jsxs("span",{children:[y.label," (",Da(y.nodes).length,")"]}):null,n.jsx("button",{type:"button",className:"dmc-data-table__expand","aria-expanded":q,onClick:()=>Te(y.expandKey),children:q?"▾":"▸"}),ge==="start"?n.jsxs("span",{children:[y.label," (",Da(y.nodes).length,")"]}):null]})})]},y.expandKey);return q?ie==="nested-table"?[Ne,Fa(`${y.expandKey}-nest`,t,La(y.nodes,t,!0,0),o)]:[Ne,...La(y.nodes,t,o,T+1)]:[Ne]}),De=ae.some(e=>e.kind!=="leaf"),Ka=e=>n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__th",style:{width:v[e.field]??e.source.width},children:Qe(e)},e.field),Ya=e=>{const t=re.find(o=>o.key===e);return t?t.descending?"▼":"▲":"⇅"},Ta=e=>re.some(t=>t.key===e),$e=e=>{Y(sr(re,e,Na)),Fe(1)},fa=(e,t)=>n.jsx("span",{className:"dmc-data-table__drag-handle",role:"button",tabIndex:0,draggable:!0,"aria-label":`Перетащить ${e}`,onDragStart:t,onDragEnd:()=>{Le(null),O(null)},children:"⠿"}),Qe=(e,t)=>{const o=We(e.header,e.field),T=!!(t||e.source.sortable||e.source.filterable||e.source.toggleable);return n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"dmc-data-table__head",children:[n.jsx("span",{className:"dmc-data-table__head-title",children:e.header??o}),T?n.jsxs("span",{className:"dmc-data-table__head-actions",children:[t?fa(o,t.onDragStart):null,e.source.sortable?n.jsx("button",{type:"button",className:j.cls("dmc-data-table__sort",Ta(e.field)?"dmc-data-table__sort--on":void 0),"aria-label":`Сортировать ${o}`,onClick:()=>$e(e.field),children:Ya(e.field)}):null,e.source.filterable?n.jsx("button",{type:"button",ref:y=>{Ge.current[e.field]=y},className:j.cls("dmc-data-table__filter-btn",_e[e.field]?"dmc-data-table__filter-btn--on":void 0),"aria-label":`Фильтр ${o}`,onClick:()=>L(y=>y===e.field?null:e.field),children:"▾"}):null,e.source.toggleable?n.jsx("button",{type:"button",className:"dmc-data-table__hide","aria-label":`Скрыть ${o}`,onClick:()=>Je(e.field,!0),children:"×"}):null]}):null]}),Ma(e.field,e.source.resizable)?n.jsx("span",{className:"dmc-data-table__resizer",role:"separator","aria-orientation":"vertical","aria-label":`Ширина ${o}`,onPointerDown:y=>{const w=y.currentTarget;w.classList.add("dmc-data-table__resizer--active");const q=()=>{w.classList.remove("dmc-data-table__resizer--active")};window.addEventListener("pointerup",q,{once:!0}),window.addEventListener("pointercancel",q,{once:!0}),te(e.field,y)}}):null,ia===e.field?n.jsx(wr,{anchor:Ge.current[e.field]??null,column:e,value:_e[e.field],onApply:y=>{Ee({..._e,[e.field]:y}),L(null)},onClear:()=>{Ee({..._e,[e.field]:void 0}),L(null)},onClose:()=>L(null)}):null]})},tn=ae.map(e=>{var w,q,h;const t=en(e),o=(w=e.leaves[0])==null?void 0:w.field,T=We(e.header,o??e.id),y=!!e.source.draggable;return n.jsx(g.MarkupTable.Th,{colSpan:t>1?t:void 0,rowSpan:e.kind==="leaf"&&De?2:void 0,onDragOver:D=>{var Ne;const W=!!(e.source.draggable||(Ne=e.leaves[0])!=null&&Ne.source.draggable),ie=(N==null?void 0:N.kind)==="segment"&&N.id===e.id;!W||(N==null?void 0:N.kind)!=="segment"||ie||(D.preventDefault(),O({kind:"segment",id:e.id}))},onDragLeave:D=>{D.currentTarget.contains(D.relatedTarget)||O(null)},onDrop:()=>ua(e.id),className:j.cls("dmc-data-table__th",e.source.align?`dmc-data-table__align-${e.source.align}`:void 0,(P==null?void 0:P.kind)==="segment"&&P.id===e.id?"dmc-data-table__th--drop":void 0),style:e.kind==="group"?void 0:{width:v[((q=e.leaves[0])==null?void 0:q.field)??""]??e.source.width},children:e.kind==="group"?n.jsxs("div",{className:"dmc-data-table__head",children:[n.jsx("span",{className:"dmc-data-table__head-title",children:e.header}),y||e.source.sortable&&o?n.jsxs("span",{className:"dmc-data-table__head-actions",children:[y?fa(T,()=>Le({kind:"segment",id:e.id})):null,e.source.sortable&&o?n.jsx("button",{type:"button",className:j.cls("dmc-data-table__sort",Ta(o)?"dmc-data-table__sort--on":void 0),"aria-label":`Сортировать ${T}`,onClick:()=>$e(o),children:Ya(o)}):null]}):null]}):Qe(e.leaves[0],e.source.draggable||(h=e.leaves[0])!=null&&h.source.draggable?{onDragStart:()=>Le({kind:"segment",id:e.id})}:void 0)},e.id)}),Ga=ae.flatMap(e=>e.kind==="leaf"?[]:e.kind==="split"?e.subheaders.map((t,o)=>n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__th",children:t},`${e.id}-${o}`)):e.leaves.map(t=>n.jsx(g.MarkupTable.Th,{onDragOver:o=>{const T=(N==null?void 0:N.kind)==="field"&&N.segmentId===e.id&&N.field===t.field;!t.source.draggable||(N==null?void 0:N.kind)!=="field"||N.segmentId!==e.id||T||(o.preventDefault(),O({kind:"field",segmentId:e.id,field:t.field}))},onDragLeave:o=>{o.currentTarget.contains(o.relatedTarget)||O(null)},onDrop:o=>{o.stopPropagation(),Ca(e.id,t.field)},className:j.cls("dmc-data-table__th",t.source.align?`dmc-data-table__align-${t.source.align}`:void 0,(P==null?void 0:P.kind)==="field"&&P.segmentId===e.id&&P.field===t.field?"dmc-data-table__th--drop":void 0),style:{width:v[t.field]??t.source.width},children:Qe(t,t.source.draggable?{onDragStart:o=>{o.stopPropagation(),Le({kind:"field",segmentId:e.id,field:t.field})}}:void 0)},t.field))),wa={items:sa.filter((e,t)=>S.includes(t)),indexes:S},xe=n.jsx("div",{className:"dmc-data-table__cards",children:Da(G).map(e=>n.jsx(sn,{style:{cursor:b?"pointer":void 0},...Ua(e),children:K.map(t=>n.jsxs("div",{className:"dmc-data-table__card-row",children:[n.jsx("span",{children:We(t.header,t.field)}),n.jsx("strong",{children:Be(e.data,t,e.index)})]},t.field))},e.expandKey))}),ea=n.jsx("div",{className:"dmc-data-table__scroll",style:I?{maxHeight:I}:void 0,onScroll:e=>R(e.currentTarget.scrollTop),children:n.jsx(g.MarkupTable,{striped:!0,hover:!0,borders:"rows",layout:"fixed",...ja,children:n.jsxs(g.MarkupTable.Table,{className:"dmc-data-table__table",children:[s?n.jsxs(g.MarkupTable.Thead,{children:[n.jsxs(g.MarkupTable.Tr,{children:[H==="unified"&&fe.length>0?n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__select"}):null,M==="start"?n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__select",rowSpan:De?2:void 0,children:n.jsx("input",{type:"checkbox","aria-label":"Выбрать строки страницы",checked:me,onChange:Sa})}):null,Q.map(e=>Ka(e)),F?n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__hover-slot",rowSpan:De?2:void 0,"aria-hidden":!0}):null,tn,E?n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__hover-slot",rowSpan:De?2:void 0,"aria-hidden":!0}):null,ee.map(e=>Ka(e)),M==="end"?n.jsx(g.MarkupTable.Th,{className:"dmc-data-table__select",rowSpan:De?2:void 0,children:n.jsx("input",{type:"checkbox","aria-label":"Выбрать строки страницы",checked:me,onChange:Sa})}):null]}),De?n.jsx(g.MarkupTable.Tr,{children:Ga}):null]}):null,n.jsx(g.MarkupTable.Tbody,{children:Ra?n.jsx(g.MarkupTable.Tr,{children:n.jsx(g.MarkupTable.Td,{colSpan:Ke,className:"dmc-data-table__empty",children:"Загрузка"})}):u?n.jsx(g.MarkupTable.Tr,{children:n.jsx(g.MarkupTable.Td,{colSpan:Ke,className:"dmc-data-table__empty",children:u})}):G.length===0?n.jsx(g.MarkupTable.Tr,{children:n.jsx(g.MarkupTable.Td,{colSpan:Ke,className:"dmc-data-table__empty",children:i})}):n.jsxs(n.Fragment,{children:[se&&se.padTop>0?n.jsx(g.MarkupTable.Tr,{"aria-hidden":"true",style:{height:se.padTop}}):null,fe.length>0?La(oa,K):oa.map(e=>va(e,K)),se&&se.padBottom>0?n.jsx(g.MarkupTable.Tr,{"aria-hidden":"true",style:{height:se.padBottom}}):null]})}),Xe.some(e=>e.leaves.some(t=>t.source.footer)||e.source.footer)?n.jsx(g.MarkupTable.Tfoot,{children:n.jsx(g.MarkupTable.Tr,{children:Xe.flatMap(e=>e.kind==="split"?n.jsx(g.MarkupTable.Td,{colSpan:en(e),children:e.source.footer},e.id):e.leaves.map(t=>n.jsx(g.MarkupTable.Td,{children:t.source.footer},t.field)))})}):null]})})}),ka=!!be&&qe;return n.jsxs("div",{className:"dmc-data-table",style:j.mergeStyle({color:l.textPrimary},r),children:[n.jsxs("div",{className:"dmc-data-table__toolbar",children:[p&&we.some(e=>e.source.toggleable)?n.jsxs("div",{className:"dmc-data-table__columns",children:[n.jsx(Ae.Button,{type:"button",variant:"outline",onClick:()=>ma(e=>!e),children:"Колонки"}),da?n.jsx("div",{className:"dmc-data-table__columns-menu",style:{background:l.surface,color:l.textPrimary,borderColor:l.border},children:we.filter(e=>e.source.toggleable).map(e=>n.jsxs("label",{children:[n.jsx("input",{type:"checkbox",checked:!pa.includes(e.field),onChange:()=>Je(e.field,!pa.includes(e.field))}),We(e.header,e.field)]},e.field))}):null]}):null,k?n.jsx(Ae.Button,{type:"button",variant:"outline",onClick:Aa,children:"Скачать CSV"}):null,ce&&S.length>0?n.jsx("div",{className:"dmc-data-table__bulk",children:ce.filter(e=>!Qa(e.hidden,wa)).map(e=>n.jsx(Ae.Button,{type:"button",variant:"text",disabled:Qa(e.disabled,wa),onClick:()=>e.onClick(wa),children:e.label},e.id))}):null]}),ka?oe?oe({nodes:G,columns:K,onRow:b}):G.length===0?n.jsx("div",{className:"dmc-data-table__empty",children:i}):xe:ea,d?n.jsxs("div",{className:"dmc-data-table__pager",children:[n.jsx(Ae.Button,{type:"button",variant:"outline",disabled:de<=1,onClick:()=>Fe(de-1),children:"Назад"}),n.jsxs("span",{children:[de," / ",ca&&Ve==null?"…":Ze]}),n.jsx(Ae.Button,{type:"button",variant:"outline",disabled:ca?Ve!=null&&de>=Ve:de>=_,onClick:()=>Fe(de+1),children:"Дальше"}),n.jsxs("label",{className:"dmc-data-table__limit",children:["На странице",n.jsx("select",{"aria-label":"Размер страницы",value:X,onChange:e=>{ke(Number(e.target.value)),Fe(1)},children:Se.map(e=>n.jsx("option",{value:e,children:e},e))})]})]}):null]})}Rn.__docgenInfo={description:"",methods:[],displayName:"DataTableView",props:{colors:{required:!0,tsType:{name:"signature",type:"object",raw:"{ textPrimary: string; surface: string; border: string }",signature:{properties:[{key:"textPrimary",value:{name:"string",required:!0}},{key:"surface",value:{name:"string",required:!0}},{key:"border",value:{name:"string",required:!0}}]}},description:""},style:{required:!1,tsType:{name:"unknown"},description:""},noDataText:{required:!0,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"ReactNode"},description:""},withPagination:{required:!0,tsType:{name:"boolean"},description:""},withHeader:{required:!0,tsType:{name:"boolean"},description:""},withHeaderToggling:{required:!0,tsType:{name:"boolean"},description:""},withExcelExport:{required:!0,tsType:{name:"boolean"},description:""},selectable:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:""},rowActions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"edit",value:{name:"boolean",required:!1},description:'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.'},{key:"onClick",value:{name:"signature",type:"function",raw:"(item: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"T"},name:"item"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1},description:"Обработчик; не нужен при `edit: true`."}]}}],raw:"DataTableRowAction<T>[]"},description:""},rowActionsPanel:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: DataTableRowActionsPanelProps<T>) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  node: DataTableNode<T>;\r
  actions: DataTableRowAction<T>[];\r
  /** Запускает редактирование строки (те же правила, что у действия с \`edit: true\`). */\r
  beginEdit?: (node: DataTableNode<T>) => void;\r
  /** Строка в режиме \`editMode="row"\`. */\r
  editingRow?: boolean;\r
  /** Сохранить правку текущей строки. */\r
  saveEdit?: () => void;\r
}`,signature:{properties:[{key:"node",value:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"edit",value:{name:"boolean",required:!1},description:'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.'},{key:"onClick",value:{name:"signature",type:"function",raw:"(item: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"T"},name:"item"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0},name:"node"}],return:{name:"void"}},required:!1},description:"Обработчик; не нужен при `edit: true`."}]}}],raw:"DataTableRowAction<T>[]",required:!0}},{key:"beginEdit",value:{name:"signature",type:"function",raw:"(node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0},name:"node"}],return:{name:"void"}},required:!1},description:"Запускает редактирование строки (те же правила, что у действия с `edit: true`)."},{key:"editingRow",value:{name:"boolean",required:!1},description:'Строка в режиме `editMode="row"`.'},{key:"saveEdit",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"Сохранить правку текущей строки."}]}},name:"props"}],return:{name:"ReactNode"}}},description:""},rowActionsAt:{required:!0,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:""},rowActionsOnHover:{required:!0,tsType:{name:"boolean"},description:""},hasActionsColumn:{required:!0,tsType:{name:"boolean"},description:""},showHoverSlot:{required:!0,tsType:{name:"boolean"},description:""},hoverSlotStart:{required:!0,tsType:{name:"boolean"},description:""},hoverSlotEnd:{required:!0,tsType:{name:"boolean"},description:""},actionLeavesStart:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]"},description:""},actionLeavesEnd:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]"},description:""},dataSegments:{required:!0,tsType:{name:"Array",elements:[{name:"unknown"}],raw:'import("../types").DataTableSegment<T>[]'},description:""},bulkActions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  hidden?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  onClick: (context: DataTableBulkContext<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((context: DataTableBulkContext<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((context: DataTableBulkContext<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"(context: DataTableBulkContext<T>) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  items: T[];\r
  indexes: Array<number | string>;\r
}`,signature:{properties:[{key:"items",value:{name:"Array",elements:[{name:"T"}],raw:"T[]",required:!0}},{key:"indexes",value:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>",required:!0}}]}},name:"context"}],return:{name:"void"}},required:!0}}]}}],raw:"DataTableBulkAction<T>[]"},description:""},breakpoint:{required:!1,tsType:{name:"string"},description:""},layout:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: { nodes: DataTableNode<T>[]; columns: DataTableLeaf<T>[]; onRow?: DataTableRowEvents<T> }) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ nodes: DataTableNode<T>[]; columns: DataTableLeaf<T>[]; onRow?: DataTableRowEvents<T> }",signature:{properties:[{key:"nodes",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}}],raw:"DataTableNode<T>[]",required:!0}},{key:"columns",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]",required:!0}},{key:"onRow",value:{name:"signature",type:"object",raw:`{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"onClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onDoubleClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseEnter",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseLeave",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onContextMenu",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}}]},required:!1}}]}},name:"props"}],return:{name:"ReactNode"}}},description:""},onRow:{required:!1,tsType:{name:"signature",type:"object",raw:`{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"onClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onDoubleClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseEnter",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseLeave",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onContextMenu",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}}]}},description:""},maxBodyHeight:{required:!1,tsType:{name:"number"},description:""},limits:{required:!0,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:""},groupLayout:{required:!0,tsType:{name:"union",raw:'"default" | "group-first" | "grouped-first" | "unified"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"group-first"'},{name:"literal",value:'"grouped-first"'},{name:"literal",value:'"unified"'}]},description:""},groupAt:{required:!0,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:""},editMode:{required:!1,tsType:{name:"union",raw:'"cell" | "row"',elements:[{name:"literal",value:'"cell"'},{name:"literal",value:'"row"'}]},description:""},multiSort:{required:!0,tsType:{name:"boolean"},description:""},selected:{required:!0,tsType:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>"},description:""},setSelected:{required:!0,tsType:{name:"signature",type:"function",raw:"(next: Array<number | string>) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>"},name:"next"}],return:{name:"void"}}},description:""},edit:{required:!0,tsType:{name:"union",raw:"{ index: number | string; field?: string } | null",elements:[{name:"signature",type:"object",raw:"{ index: number | string; field?: string }",signature:{properties:[{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"field",value:{name:"string",required:!1}}]}},{name:"null"}]},description:""},draft:{required:!0,tsType:{name:"union",raw:"T | null",elements:[{name:"T"},{name:"null"}]},description:""},setDraft:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: T | null | ((current: T | null) => T | null)) => void",signature:{arguments:[{type:{name:"union",raw:"T | null | ((current: T | null) => T | null)",elements:[{name:"T"},{name:"null"},{name:"unknown"}]},name:"value"}],return:{name:"void"}}},description:""},startEdit:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: T, index: number | string, field?: string) => void",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},name:"index"},{type:{name:"string"},name:"field"}],return:{name:"void"}}},description:""},saveEdit:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},openArrays:{required:!0,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},setOpenArrays:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string[] | ((current: string[]) => string[])) => void",signature:{arguments:[{type:{name:"union",raw:"string[] | ((current: string[]) => string[])",elements:[{name:"Array",elements:[{name:"string"}],raw:"string[]"},{name:"unknown"}]},name:"value"}],return:{name:"void"}}},description:""},menuKey:{required:!0,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:""},setMenuKey:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string | null) => void",signature:{arguments:[{type:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},name:"value"}],return:{name:"void"}}},description:""},toggleExpand:{required:!0,tsType:{name:"signature",type:"function",raw:"(key: string) => void",signature:{arguments:[{type:{name:"string"},name:"key"}],return:{name:"void"}}},description:""},filters:{required:!0,tsType:{name:"Record",elements:[{name:"string"},{name:"union",raw:'import("../types").DataTableFilterValue | undefined',elements:[{name:"unknown"},{name:"undefined"}]}],raw:'Record<string, import("../types").DataTableFilterValue | undefined>'},description:""},setFilters:{required:!0,tsType:{name:"signature",type:"function",raw:'(next: Record<string, import("../types").DataTableFilterValue | undefined>) => void',signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"union",raw:'import("../types").DataTableFilterValue | undefined',elements:[{name:"unknown"},{name:"undefined"}]}],raw:'Record<string, import("../types").DataTableFilterValue | undefined>'},name:"next"}],return:{name:"void"}}},description:""},openFilter:{required:!0,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:""},setOpenFilter:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string | null | ((current: string | null) => string | null)) => void",signature:{arguments:[{type:{name:"union",raw:"string | null | ((current: string | null) => string | null)",elements:[{name:"string"},{name:"null"},{name:"unknown"}]},name:"value"}],return:{name:"void"}}},description:""},filterAnchors:{required:!0,tsType:{name:"signature",type:"object",raw:"{ current: Record<string, HTMLButtonElement | null> }",signature:{properties:[{key:"current",value:{name:"Record",elements:[{name:"string"},{name:"union",raw:"HTMLButtonElement | null",elements:[{name:"HTMLButtonElement"},{name:"null"}]}],raw:"Record<string, HTMLButtonElement | null>",required:!0}}]}},description:""},rules:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ key: string; descending: boolean }",signature:{properties:[{key:"key",value:{name:"string",required:!0}},{key:"descending",value:{name:"boolean",required:!0}}]}}],raw:"DataTableSortRule[]"},description:""},commitRules:{required:!0,tsType:{name:"signature",type:"function",raw:"(next: DataTableSortRule[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ key: string; descending: boolean }",signature:{properties:[{key:"key",value:{name:"string",required:!0}},{key:"descending",value:{name:"boolean",required:!0}}]}}],raw:"DataTableSortRule[]"},name:"next"}],return:{name:"void"}}},description:""},setPage:{required:!0,tsType:{name:"signature",type:"function",raw:"(next: number) => void",signature:{arguments:[{type:{name:"number"},name:"next"}],return:{name:"void"}}},description:""},widths:{required:!0,tsType:{name:"Record",elements:[{name:"string"},{name:"number"}],raw:"Record<string, number>"},description:""},startResize:{required:!0,tsType:{name:"signature",type:"function",raw:'(field: string, event: import("react").PointerEvent<HTMLSpanElement>) => void',signature:{arguments:[{type:{name:"string"},name:"field"},{type:{name:"unknown"},name:"event"}],return:{name:"void"}}},description:""},drag:{required:!0,tsType:{name:"union",raw:'{ kind: "segment"; id: string } | { kind: "field"; segmentId: string; field: string } | null',elements:[{name:"signature",type:"object",raw:'{ kind: "segment"; id: string }',signature:{properties:[{key:"kind",value:{name:"literal",value:'"segment"',required:!0}},{key:"id",value:{name:"string",required:!0}}]}},{name:"signature",type:"object",raw:'{ kind: "field"; segmentId: string; field: string }',signature:{properties:[{key:"kind",value:{name:"literal",value:'"field"',required:!0}},{key:"segmentId",value:{name:"string",required:!0}},{key:"field",value:{name:"string",required:!0}}]}},{name:"null"}]},description:""},setDrag:{required:!0,tsType:{name:"signature",type:"function",raw:'(value: DataTableViewModel<T>["drag"]) => void',signature:{arguments:[{type:{name:"union",raw:'DataTableViewModel<T>["drag"]'},name:"value"}],return:{name:"void"}}},description:""},dragOver:{required:!0,tsType:{name:"union",raw:'{ kind: "segment"; id: string } | { kind: "field"; segmentId: string; field: string } | null',elements:[{name:"signature",type:"object",raw:'{ kind: "segment"; id: string }',signature:{properties:[{key:"kind",value:{name:"literal",value:'"segment"',required:!0}},{key:"id",value:{name:"string",required:!0}}]}},{name:"signature",type:"object",raw:'{ kind: "field"; segmentId: string; field: string }',signature:{properties:[{key:"kind",value:{name:"literal",value:'"field"',required:!0}},{key:"segmentId",value:{name:"string",required:!0}},{key:"field",value:{name:"string",required:!0}}]}},{name:"null"}]},description:""},setDragOver:{required:!0,tsType:{name:"signature",type:"function",raw:'(value: DataTableViewModel<T>["dragOver"]) => void',signature:{arguments:[{type:{name:"union",raw:'DataTableViewModel<T>["dragOver"]'},name:"value"}],return:{name:"void"}}},description:""},dropSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(targetId: string) => void",signature:{arguments:[{type:{name:"string"},name:"targetId"}],return:{name:"void"}}},description:""},dropField:{required:!0,tsType:{name:"signature",type:"function",raw:"(segmentId: string, targetField: string) => void",signature:{arguments:[{type:{name:"string"},name:"segmentId"},{type:{name:"string"},name:"targetField"}],return:{name:"void"}}},description:""},segments:{required:!0,tsType:{name:"Array",elements:[{name:"unknown"}],raw:'import("../types").DataTableSegment<T>[]'},description:""},ordered:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]"},description:""},keys:{required:!0,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},pageNodes:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}}],raw:"DataTableNode<T>[]"},description:""},bodyNodes:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}}],raw:"DataTableNode<T>[]"},description:""},windowed:{required:!0,tsType:{name:"union",raw:"{ items: DataTableNode<T>[]; padTop: number; padBottom: number } | null",elements:[{name:"signature",type:"object",raw:"{ items: DataTableNode<T>[]; padTop: number; padBottom: number }",signature:{properties:[{key:"items",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}}],raw:"DataTableNode<T>[]",required:!0}},{key:"padTop",value:{name:"number",required:!0}},{key:"padBottom",value:{name:"number",required:!0}}]}},{name:"null"}]},description:""},busy:{required:!0,tsType:{name:"boolean"},description:""},colSpan:{required:!0,tsType:{name:"number"},description:""},source:{required:!0,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:""},leaves:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]"},description:""},columnsOpen:{required:!0,tsType:{name:"boolean"},description:""},setColumnsOpen:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: boolean | ((value: boolean) => boolean)) => void",signature:{arguments:[{type:{name:"union",raw:"boolean | ((value: boolean) => boolean)",elements:[{name:"boolean"},{name:"unknown"}]},name:"value"}],return:{name:"void"}}},description:""},hideField:{required:!0,tsType:{name:"signature",type:"function",raw:"(field: string, nextHidden: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"field"},{type:{name:"boolean"},name:"nextHidden"}],return:{name:"void"}}},description:""},hidden:{required:!0,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},downloadCsv:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},safePage:{required:!0,tsType:{name:"number"},description:""},isFetcher:{required:!0,tsType:{name:"boolean"},description:""},remotePages:{required:!1,tsType:{name:"number"},description:""},pageCount:{required:!0,tsType:{name:"number"},description:""},clientPageCount:{required:!0,tsType:{name:"number"},description:""},pageSize:{required:!0,tsType:{name:"number"},description:""},setLimitState:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},setScrollTop:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},compact:{required:!0,tsType:{name:"boolean"},description:""},expanded:{required:!0,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},markup:{required:!1,tsType:{name:"Pick",elements:[{name:"intersection",raw:`HTMLAttributes<HTMLDivElement> & {\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`,elements:[{name:"HTMLAttributes",elements:[{name:"HTMLDivElement"}],raw:"HTMLAttributes<HTMLDivElement>"},{name:"signature",type:"object",raw:`{\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`,signature:{properties:[{key:"children",value:{name:"ReactNode",required:!1}},{key:"size",value:{name:"unknown[number]",raw:"(typeof SIZE_KEYS)[number]",required:!1}},{key:"striped",value:{name:"boolean",required:!1}},{key:"hover",value:{name:"boolean",required:!1}},{key:"dense",value:{name:"boolean",required:!1}},{key:"borders",value:{name:"union",raw:'"none" | "rows" | "columns" | "all"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"rows"'},{name:"literal",value:'"columns"'},{name:"literal",value:'"all"'}],required:!1},description:"Краткая форма границ, если rowBorder / colBorder / border не заданы."},{key:"rowBorder",value:{name:"boolean",required:!1}},{key:"colBorder",value:{name:"boolean",required:!1}},{key:"border",value:{name:"boolean",required:!1}},{key:"showTitle",value:{name:"boolean",required:!1}},{key:"layout",value:{name:"union",raw:'"auto" | "fixed"',elements:[{name:"literal",value:'"auto"'},{name:"literal",value:'"fixed"'}],required:!1}},{key:"stickyHeader",value:{name:"union",raw:"boolean | { top: number }",elements:[{name:"boolean"},{name:"signature",type:"object",raw:"{ top: number }",signature:{properties:[{key:"top",value:{name:"number",required:!0}}]}}],required:!1}},{key:"style",value:{name:"CSSProperties",required:!1}}]}}]},{name:"union",raw:`| "size"\r
| "striped"\r
| "hover"\r
| "dense"\r
| "borders"\r
| "rowBorder"\r
| "colBorder"\r
| "border"\r
| "showTitle"\r
| "layout"\r
| "stickyHeader"`,elements:[{name:"literal",value:'"size"'},{name:"literal",value:'"striped"'},{name:"literal",value:'"hover"'},{name:"literal",value:'"dense"'},{name:"literal",value:'"borders"'},{name:"literal",value:'"rowBorder"'},{name:"literal",value:'"colBorder"'},{name:"literal",value:'"border"'},{name:"literal",value:'"showTitle"'},{name:"literal",value:'"layout"'},{name:"literal",value:'"stickyHeader"'}]}],raw:`Pick<\r
  MarkupTableProps,\r
  | "size"\r
  | "striped"\r
  | "hover"\r
  | "dense"\r
  | "borders"\r
  | "rowBorder"\r
  | "colBorder"\r
  | "border"\r
  | "showTitle"\r
  | "layout"\r
  | "stickyHeader"\r
>`},description:""}}};function kr(a){const l=`${a}.`;return{clear(){const r=[];for(let i=0;i<localStorage.length;i+=1){const u=localStorage.key(i);u!=null&&u.startsWith(l)&&r.push(u)}for(const i of r)localStorage.removeItem(i)},setItem(r,i){localStorage.setItem(`${l}${r}`,JSON.stringify(i))},getItem(r){const i=localStorage.getItem(`${l}${r}`);if(!i)return null;try{return JSON.parse(i)}catch{return null}},removeItem(r){localStorage.removeItem(`${l}${r}`)}}}function ha(a,l,r){if(!a)return r;const i=a.getItem(l);return i??r}const qr=40;function hr(a){const[l,r]=c.useState(!1);return c.useEffect(()=>{if(!a||typeof window.matchMedia!="function"){r(!1);return}const i=window.matchMedia(Hn(a)),u=()=>r(i.matches);return u(),i.addEventListener("change",u),()=>i.removeEventListener("change",u)},[a]),l}function mn({data:a,children:l,style:r,noDataText:i="Нет данных",loading:u=!1,error:d,limit:s=15,limits:p=[15,30,50,75,100],page:k,onPageChange:M,withPagination:je=!0,withHeader:pe=!0,withHeaderToggling:Ue=!0,withExcelExport:x=!1,excelFileName:Me="table",selectable:F,selectedRows:E,onSelectedRowsChange:Q,storage:ee,hiddenColumns:ae,onToggleColumn:ce,columnOrder:be,onColumnOrder:oe,columnWidths:b,onColumnResize:I,columnFilters:Se,onColumnFiltersChange:H,filterMode:ge,sortKey:$,sortDesc:Na=!1,sortRules:S,onSortRulesChange:ye,multiSort:V=!1,groupKeys:Ye,groupLayout:ta="default",groupAt:ve="start",editMode:Pe,onRowEditComplete:ne,rowActions:U,rowActionsPanel:la,rowActionsAt:z="end",rowActionsOnHover:Te,bulkActions:_e,breakpoint:Ee,layout:ia,onRow:L,markup:Ge,virtualizeThreshold:re,maxBodyHeight:Y}){const{colors:Fe}=j.useTheme(),v=c.useMemo(()=>ee?kr(ee):void 0,[ee]),te=c.useMemo(()=>xn(l),[l]),N=c.useMemo(()=>$n(te),[te]),Le=hr(Ee),P=typeof a=="function",O=ge??(P?"server":"client"),[ua,Ca]=c.useState(()=>ha(v,"columns.hidden",[])),[Xe,K]=c.useState(()=>ha(v,"columns.sorted",[])),[fe,G]=c.useState(()=>ha(v,"columns.segments",[])),[oa,se]=c.useState(()=>ha(v,"columns.sort",S??($?[{key:$,descending:Na}]:[]))),[Ra,Ke]=c.useState(()=>ha(v,"columns.filters",{})),[sa,we]=c.useState({}),[da,ma]=c.useState(()=>ha(v,"nodes.selected",[])),[Je,pa]=c.useState(s),[Aa,de]=c.useState(1),[ca,Ve]=c.useState(null),[Ze,_]=c.useState(!1),[X,ke]=c.useState([]),[R,qe]=c.useState([]),[Oe,ja]=c.useState(null),[le,me]=c.useState(null),[Oa,Ma]=c.useState(null),[ba,Sa]=c.useState(null),[ga,Be]=c.useState(null),[Ba,nn]=c.useState([]),[Pa,Ia]=c.useState(),[rn,_a]=c.useState(!1),[Ha,$a]=c.useState(0),za=c.useRef({}),Ea=c.useRef(!1),ya=ae??ua,Wa=be??Xe,Ua=S??oa,he=Se??Ra,Fa={...sa,...b},va=E??da,Ie=k??Aa,He=Je>0?Je:15;c.useEffect(()=>{if(!v||Ea.current)return;Ea.current=!0;const m={};for(const f of N){const C=v.getItem(`columns.${f.field}.width`);typeof C=="number"&&(m[f.field]=C)}Object.keys(m).length>0&&we(m)},[v,N]);const La=JSON.stringify(he);c.useEffect(()=>{if(typeof a!="function")return;let m=!1;return _a(!0),a({limit:He,page:Ie,filters:he}).then(f=>{m||(nn(f.data),Ia(f.pages??(f.total!=null?Math.max(1,Math.ceil(f.total/He)):void 0)),_a(!1))}).catch(()=>{m||_a(!1)}),()=>{m=!0}},[a,Ie,He,La,he]);const De=P?Ba:a,Ka=De.map((m,f)=>({row:m,index:f})),Ya=O==="client"?Qn(Ka,N.map(m=>m.source),he):Ka,Ta=or(Ya,Ua),$e=Ye??N.filter(m=>m.source.grouped).map(m=>m.field),fa=$e.length>0?on(Ta,$e):on(Ta,[]),Qe=Math.max(1,Math.ceil(fa.length/He)),tn=P?Pa??Ie:Qe,Ga=P?Ie:Math.min(Ie,Qe),Xa=P?fa:lr(fa,Ga,He),wa=c.useMemo(()=>kn(te),[te]),xe=zn(yn(wa,fe,Wa),ya),ea=xe.flatMap(m=>m.leaves),ka=ea.some(m=>m.source.actions),e=Te??(!!(U!=null&&U.length)&&!ka),t=e&&!ka&&!!(U!=null&&U.length),o=Pe==="row"&&ba!==null&&!ka&&!t,T=t&&z==="start"||o&&z==="start",y=t&&z==="end"||o&&z==="end",{actionLeavesStart:w,actionLeavesEnd:q}=Un(ea,z),h=c.useMemo(()=>qn(xe),[xe]),W=Yn(xe)+(F?1:0)+w.length+q.length+(T?1:0)+(y?1:0)+(ta==="unified"&&$e.length>0?1:0),ie=Da(Xa),Ce=$e.length===0&&re!=null&&Y!=null&&ie.length>=re&&Y!=null?ir(ie,Ha,Y,qr):null,pn=Ce?Ce.items:Xa,An=u||rn,cn=m=>{M==null||M(m),k===void 0&&de(m)},jn=m=>{Q==null||Q(m),E===void 0&&(ma(m),v==null||v.setItem("nodes.selected",m))},Mn=m=>{H==null||H(m),Se===void 0&&(Ke(m),v==null||v.setItem("columns.filters",m)),cn(1)},Sn=(m,f)=>{const C=f?[...new Set([...ya,m])]:ya.filter(B=>B!==m);ce==null||ce(m,f),ae===void 0&&(Ca(C),v==null||v.setItem("columns.hidden",C))},Pn=m=>{ye==null||ye(m),S===void 0&&(se(m),v==null||v.setItem("columns.sort",m))},_n=m=>{ke(f=>f.includes(m)?f.filter(C=>C!==m):[...f,m])},En=(m,f,C)=>{Sa({index:f,field:C}),Be({...m})},Fn=()=>{!ba||!ga||(ne==null||ne(ga,ba.index),Sa(null),Be(null))},Ln=()=>{const m=Xn(Ta.map(A=>A.row),ea),f=new Blob([m],{type:"text/csv;charset=utf-8"}),C=URL.createObjectURL(f),B=document.createElement("a");B.href=C,B.download=`${Me}.csv`,B.click(),URL.revokeObjectURL(C)},Kn=(m,f)=>{f.preventDefault(),f.stopPropagation();const C=ea.filter(Z=>!Z.source.actions).map(Z=>Z.field),B=C.indexOf(m),A=B>=0?C[B+1]:void 0;if(!A)return;const J=f.clientX,aa=Z=>{var ze;return Fa[Z]??((ze=N.find(ra=>ra.field===Z))==null?void 0:ze.source.width)??160},na=aa(m),ue=aa(A),qa=Z=>{const{width:ze,nextWidth:ra}=Gn(na,ue,Z,hn);return we(Bn=>({...Bn,[m]:ze,[A]:ra})),{width:ze,nextWidth:ra}},Ja=Z=>{qa(Z.clientX-J)},Re=Z=>{const{width:ze,nextWidth:ra}=qa(Z.clientX-J);I==null||I(m,ze),I==null||I(A,ra),v==null||v.setItem(`columns.${m}.width`,ze),v==null||v.setItem(`columns.${A}.width`,ra),window.removeEventListener("pointermove",Ja),window.removeEventListener("pointerup",Re)};window.addEventListener("pointermove",Ja),window.addEventListener("pointerup",Re)},bn=(m,f)=>{oe==null||oe(f),be===void 0&&(K(f),v==null||v.setItem("columns.sorted",f)),G(m),v==null||v.setItem("columns.segments",m)},Vn=m=>{const f=le;if(me(null),Ma(null),!f||f.kind!=="segment"||f.id===m)return;const C=xe.map(ue=>ue.id),B=C.indexOf(f.id),A=C.indexOf(m);if(B<0||A<0)return;const J=[...C],[aa]=J.splice(B,1);J.splice(A,0,aa);const na=yn(wa,J,Wa);bn(na.map(ue=>ue.id),na.flatMap(ue=>ue.leaves.map(qa=>qa.field)))},On=(m,f)=>{const C=le;if(me(null),Ma(null),!C||C.kind!=="field"||C.segmentId!==m||C.field===f)return;const B=xe.map(A=>{if(A.id!==m)return A;const J=A.leaves.map(Re=>Re.field),aa=J.indexOf(C.field),na=J.indexOf(f);if(aa<0||na<0)return A;const ue=[...J],[qa]=ue.splice(aa,1);ue.splice(na,0,qa);const Ja=new Map(A.leaves.map(Re=>[Re.field,Re]));return{...A,leaves:ue.map(Re=>Ja.get(Re))}});bn(B.map(A=>A.id),B.flatMap(A=>A.leaves.map(J=>J.field)))};return n.jsx(Rn,{colors:Fe,style:r,noDataText:i,error:d,withPagination:je,withHeader:pe,withHeaderToggling:Ue,withExcelExport:x,selectable:F,rowActions:U,rowActionsPanel:la,rowActionsAt:z,rowActionsOnHover:e,hasActionsColumn:ka,showHoverSlot:t,hoverSlotStart:T,hoverSlotEnd:y,actionLeavesStart:w,actionLeavesEnd:q,dataSegments:h,bulkActions:_e,breakpoint:Ee,layout:ia,onRow:L,maxBodyHeight:Y,limits:p,groupLayout:ta,groupAt:ve,editMode:Pe,multiSort:V,selected:va,setSelected:jn,edit:ba,draft:ga,setDraft:Be,startEdit:En,saveEdit:Fn,openArrays:R,setOpenArrays:qe,menuKey:Oe,setMenuKey:ja,toggleExpand:_n,filters:he,setFilters:Mn,openFilter:ca,setOpenFilter:Ve,filterAnchors:za,rules:Ua,commitRules:Pn,setPage:cn,widths:Fa,startResize:Kn,drag:le,setDrag:me,dragOver:Oa,setDragOver:Ma,dropSegment:Vn,dropField:On,segments:xe,ordered:ea,keys:$e,pageNodes:Xa,bodyNodes:pn,windowed:Ce,busy:An,colSpan:W,source:De,leaves:N,columnsOpen:Ze,setColumnsOpen:_,hideField:Sn,hidden:ya,downloadCsv:Ln,safePage:Ga,isFetcher:P,remotePages:Pa,pageCount:tn,clientPageCount:Qe,pageSize:He,setLimitState:pa,setScrollTop:$a,compact:Le,expanded:X,markup:Ge})}mn.Column=dn;mn.__docgenInfo={description:"",methods:[{name:"Column",docblock:null,modifiers:["static"],params:[{name:"_props",optional:!1,type:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},alias:"DataTableColumnProps"}}],returns:null}],displayName:"DataTable",props:{data:{required:!0,tsType:{name:"union",raw:"T[] | DataTableFetcher<T>",elements:[{name:"Array",elements:[{name:"T"}],raw:"T[]"},{name:"signature",type:"function",raw:`(input: {\r
  limit: number;\r
  page: number;\r
  filters?: Record<string, DataTableFilterValue | undefined>;\r
}) => Promise<DataTablePageResult<T>>`,signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  limit: number;\r
  page: number;\r
  filters?: Record<string, DataTableFilterValue | undefined>;\r
}`,signature:{properties:[{key:"limit",value:{name:"number",required:!0}},{key:"page",value:{name:"number",required:!0}},{key:"filters",value:{name:"Record",elements:[{name:"string"},{name:"union",raw:"DataTableFilterValue | undefined",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},{name:"undefined"}]}],raw:"Record<string, DataTableFilterValue | undefined>",required:!1}}]}},name:"input"}],return:{name:"Promise",elements:[{name:"signature",type:"object",raw:`{\r
  data: T[];\r
  next: number | string;\r
  total?: number;\r
  pages?: number;\r
}`,signature:{properties:[{key:"data",value:{name:"Array",elements:[{name:"T"}],raw:"T[]",required:!0}},{key:"next",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"total",value:{name:"number",required:!1}},{key:"pages",value:{name:"number",required:!1}}]}}],raw:"Promise<DataTablePageResult<T>>"}}}]},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},noDataText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Нет данных"',computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"ReactNode"},description:""},limit:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"15",computed:!1}},limits:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:"",defaultValue:{value:"[15, 30, 50, 75, 100]",computed:!1}},page:{required:!1,tsType:{name:"number"},description:""},onPageChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:""},withPagination:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},withHeader:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},withHeaderToggling:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},withExcelExport:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},excelFileName:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"table"',computed:!1}},selectable:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:""},selectedRows:{required:!1,tsType:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>"},description:""},onSelectedRowsChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(rows: Array<number | string>) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>"},name:"rows"}],return:{name:"void"}}},description:""},storage:{required:!1,tsType:{name:"string"},description:""},hiddenColumns:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},onToggleColumn:{required:!1,tsType:{name:"signature",type:"function",raw:"(field: string, hidden: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"field"},{type:{name:"boolean"},name:"hidden"}],return:{name:"void"}}},description:""},columnOrder:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},onColumnOrder:{required:!1,tsType:{name:"signature",type:"function",raw:"(order: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"order"}],return:{name:"void"}}},description:""},columnWidths:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"number"}],raw:"Record<string, number>"},description:""},onColumnResize:{required:!1,tsType:{name:"signature",type:"function",raw:"(field: string, width: number) => void",signature:{arguments:[{type:{name:"string"},name:"field"},{type:{name:"number"},name:"width"}],return:{name:"void"}}},description:""},columnFilters:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"union",raw:"DataTableFilterValue | undefined",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},{name:"undefined"}]}],raw:"Record<string, DataTableFilterValue | undefined>"},description:""},onColumnFiltersChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(filters: Record<string, DataTableFilterValue | undefined>) => void",signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"union",raw:"DataTableFilterValue | undefined",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},{name:"undefined"}]}],raw:"Record<string, DataTableFilterValue | undefined>"},name:"filters"}],return:{name:"void"}}},description:""},filterMode:{required:!1,tsType:{name:"union",raw:'"client" | "server"',elements:[{name:"literal",value:'"client"'},{name:"literal",value:'"server"'}]},description:""},sortKey:{required:!1,tsType:{name:"string"},description:""},sortDesc:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},sortRules:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ key: string; descending: boolean }",signature:{properties:[{key:"key",value:{name:"string",required:!0}},{key:"descending",value:{name:"boolean",required:!0}}]}}],raw:"DataTableSortRule[]"},description:""},onSortRulesChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(rules: DataTableSortRule[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ key: string; descending: boolean }",signature:{properties:[{key:"key",value:{name:"string",required:!0}},{key:"descending",value:{name:"boolean",required:!0}}]}}],raw:"DataTableSortRule[]"},name:"rules"}],return:{name:"void"}}},description:""},multiSort:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},groupKeys:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},groupLayout:{required:!1,tsType:{name:"union",raw:'"default" | "group-first" | "grouped-first" | "unified"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"group-first"'},{name:"literal",value:'"grouped-first"'},{name:"literal",value:'"unified"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},groupAt:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},editMode:{required:!1,tsType:{name:"union",raw:'"cell" | "row"',elements:[{name:"literal",value:'"cell"'},{name:"literal",value:'"row"'}]},description:""},onRowEditComplete:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: T, index: number | string) => void",signature:{arguments:[{type:{name:"T"},name:"item"},{type:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},name:"index"}],return:{name:"void"}}},description:""},rowActions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"edit",value:{name:"boolean",required:!1},description:'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.'},{key:"onClick",value:{name:"signature",type:"function",raw:"(item: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"T"},name:"item"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1},description:"Обработчик; не нужен при `edit: true`."}]}}],raw:"DataTableRowAction<T>[]"},description:""},rowActionsPanel:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: DataTableRowActionsPanelProps<T>) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  node: DataTableNode<T>;\r
  actions: DataTableRowAction<T>[];\r
  /** Запускает редактирование строки (те же правила, что у действия с \`edit: true\`). */\r
  beginEdit?: (node: DataTableNode<T>) => void;\r
  /** Строка в режиме \`editMode="row"\`. */\r
  editingRow?: boolean;\r
  /** Сохранить правку текущей строки. */\r
  saveEdit?: () => void;\r
}`,signature:{properties:[{key:"node",value:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((node: DataTableNode<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"edit",value:{name:"boolean",required:!1},description:'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.'},{key:"onClick",value:{name:"signature",type:"function",raw:"(item: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"T"},name:"item"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0},name:"node"}],return:{name:"void"}},required:!1},description:"Обработчик; не нужен при `edit: true`."}]}}],raw:"DataTableRowAction<T>[]",required:!0}},{key:"beginEdit",value:{name:"signature",type:"function",raw:"(node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]},required:!0},name:"node"}],return:{name:"void"}},required:!1},description:"Запускает редактирование строки (те же правила, что у действия с `edit: true`)."},{key:"editingRow",value:{name:"boolean",required:!1},description:'Строка в режиме `editMode="row"`.'},{key:"saveEdit",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"Сохранить правку текущей строки."}]}},name:"props"}],return:{name:"ReactNode"}}},description:""},rowActionsAt:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"end"',computed:!1}},rowActionsOnHover:{required:!1,tsType:{name:"boolean"},description:""},bulkActions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  hidden?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  onClick: (context: DataTableBulkContext<T>) => void;\r
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!0}},{key:"disabled",value:{name:"union",raw:"boolean | ((context: DataTableBulkContext<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"hidden",value:{name:"union",raw:"boolean | ((context: DataTableBulkContext<T>) => boolean)",elements:[{name:"boolean"},{name:"unknown"}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"(context: DataTableBulkContext<T>) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  items: T[];\r
  indexes: Array<number | string>;\r
}`,signature:{properties:[{key:"items",value:{name:"Array",elements:[{name:"T"}],raw:"T[]",required:!0}},{key:"indexes",value:{name:"Array",elements:[{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]}],raw:"Array<number | string>",required:!0}}]}},name:"context"}],return:{name:"void"}},required:!0}}]}}],raw:"DataTableBulkAction<T>[]"},description:""},breakpoint:{required:!1,tsType:{name:"string"},description:""},layout:{required:!1,tsType:{name:"signature",type:"function",raw:`(props: {\r
  nodes: DataTableNode<T>[];\r
  columns: DataTableLeaf<T>[];\r
  onRow?: DataTableRowEvents<T>;\r
}) => ReactNode`,signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  nodes: DataTableNode<T>[];\r
  columns: DataTableLeaf<T>[];\r
  onRow?: DataTableRowEvents<T>;\r
}`,signature:{properties:[{key:"nodes",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}}],raw:"DataTableNode<T>[]",required:!0}},{key:"columns",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!0}},{key:"header",value:{name:"ReactNode",required:!0}},{key:"source",value:{name:"signature",type:"object",raw:`{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`,signature:{properties:[{key:"field",value:{name:"string",required:!1}},{key:"header",value:{name:"ReactNode",required:!1}},{key:"body",value:{name:"signature",type:"function",raw:"(row: T, column: DataTableColumnProps<T>) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"}],return:{name:"ReactNode"}},required:!1}},{key:"editor",value:{name:"signature",type:"function",raw:`(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"row"},{type:{name:"DataTableColumnProps"},name:"column"},{type:{name:"signature",type:"function",raw:"(value: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},name:"onChange"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"onSave"}],return:{name:"ReactNode"}},required:!1}},{key:"footer",value:{name:"ReactNode",required:!1}},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"sortable",value:{name:"boolean",required:!1}},{key:"toggleable",value:{name:"boolean",required:!1}},{key:"filterable",value:{name:"boolean",required:!1}},{key:"filter",value:{name:"union",raw:`| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`,elements:[{name:"signature",type:"object",raw:'{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }',signature:{properties:[{key:"type",value:{name:"literal",value:'"search"',required:!0}},{key:"operator",value:{name:"union",raw:'"contains" | "equals"',elements:[{name:"literal",value:'"contains"'},{name:"literal",value:'"equals"'}],required:!1}},{key:"placeholder",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:'{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }',signature:{properties:[{key:"type",value:{name:"literal",value:'"compare"',required:!0}},{key:"operators",value:{name:"Array",elements:[{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}],raw:"DataTableCompareOp[]",required:!1}},{key:"valueType",value:{name:"union",raw:'"number" | "date"',elements:[{name:"literal",value:'"number"'},{name:"literal",value:'"date"'}],required:!1}}]}},{name:"signature",type:"object",raw:`{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`,signature:{properties:[{key:"type",value:{name:"literal",value:'"select"',required:!0}},{key:"multiple",value:{name:"boolean",required:!1}},{key:"filters",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ text: ReactNode; value: string | number | boolean }",signature:{properties:[{key:"text",value:{name:"ReactNode",required:!0}},{key:"value",value:{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}],required:!0}}]}}],raw:"Array<{ text: ReactNode; value: string | number | boolean }>",required:!0}}]}},{name:"signature",type:"object",raw:'{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }',signature:{properties:[{key:"type",value:{name:"literal",value:'"custom"',required:!0}},{key:"filterDropdown",value:{name:"signature",type:"function",raw:"(props: DataTableFilterDropdownProps) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`,signature:{properties:[{key:"selectedKeys",value:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]",required:!0}},{key:"setSelectedKeys",value:{name:"signature",type:"function",raw:"(keys: DataTableFilterValue[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]}],raw:"DataTableFilterValue[]"},name:"keys"}],return:{name:"void"}},required:!0}},{key:"confirm",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"clearFilters",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"close",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},name:"props"}],return:{name:"ReactNode"}},required:!0}}]}}],required:!1}},{key:"onFilter",value:{name:"signature",type:"function",raw:"(value: DataTableFilterValue, row: T) => boolean",signature:{arguments:[{type:{name:"union",raw:`| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`,elements:[{name:"string"},{name:"signature",type:"object",raw:"{ op: DataTableCompareOp; value: string }",signature:{properties:[{key:"op",value:{name:"union",raw:'"gt" | "lt" | "gte" | "lte" | "eq"',elements:[{name:"literal",value:'"gt"'},{name:"literal",value:'"lt"'},{name:"literal",value:'"gte"'},{name:"literal",value:'"lte"'},{name:"literal",value:'"eq"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},{name:"Array",elements:[{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Array<string | number | boolean>"},{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}]},name:"value"},{type:{name:"T"},name:"row"}],return:{name:"boolean"}},required:!1}},{key:"resizable",value:{name:"boolean",required:!1}},{key:"draggable",value:{name:"boolean",required:!1}},{key:"ellipsis",value:{name:"boolean",required:!1}},{key:"grouped",value:{name:"boolean",required:!1}},{key:"group",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"boolean",required:!1}},{key:"actionsMenu",value:{name:"boolean",required:!1}},{key:"actionsAt",value:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}],required:!1}},{key:"children",value:{name:"ReactNode",required:!1}}]},required:!0}},{key:"segmentId",value:{name:"string",required:!0}}]}}],raw:"DataTableLeaf<T>[]",required:!0}},{key:"onRow",value:{name:"signature",type:"object",raw:`{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"onClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onDoubleClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseEnter",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseLeave",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onContextMenu",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}}]},required:!1}}]}},name:"props"}],return:{name:"ReactNode"}}},description:""},onRow:{required:!1,tsType:{name:"signature",type:"object",raw:`{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`,signature:{properties:[{key:"onClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onDoubleClick",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseEnter",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onMouseLeave",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}},{key:"onContextMenu",value:{name:"signature",type:"function",raw:"(event: MouseEvent, row: T, node: DataTableNode<T>) => void",signature:{arguments:[{type:{name:"MouseEvent"},name:"event"},{type:{name:"T"},name:"row"},{type:{name:"signature",type:"object",raw:`{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`,signature:{properties:[{key:"data",value:{name:"T",required:!0}},{key:"index",value:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}],required:!0}},{key:"isParent",value:{name:"boolean",required:!0}},{key:"isChildren",value:{name:"boolean",required:!0}},{key:"nodes",value:{name:"Array",elements:[{name:"DataTableNode"}],raw:"DataTableNode<T>[]",required:!0}},{key:"groupLevel",value:{name:"number",required:!0}},{key:"expandKey",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}}]}},name:"node"}],return:{name:"void"}},required:!1}}]}},description:""},markup:{required:!1,tsType:{name:"Pick",elements:[{name:"intersection",raw:`HTMLAttributes<HTMLDivElement> & {\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`,elements:[{name:"HTMLAttributes",elements:[{name:"HTMLDivElement"}],raw:"HTMLAttributes<HTMLDivElement>"},{name:"signature",type:"object",raw:`{\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`,signature:{properties:[{key:"children",value:{name:"ReactNode",required:!1}},{key:"size",value:{name:"unknown[number]",raw:"(typeof SIZE_KEYS)[number]",required:!1}},{key:"striped",value:{name:"boolean",required:!1}},{key:"hover",value:{name:"boolean",required:!1}},{key:"dense",value:{name:"boolean",required:!1}},{key:"borders",value:{name:"union",raw:'"none" | "rows" | "columns" | "all"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"rows"'},{name:"literal",value:'"columns"'},{name:"literal",value:'"all"'}],required:!1},description:"Краткая форма границ, если rowBorder / colBorder / border не заданы."},{key:"rowBorder",value:{name:"boolean",required:!1}},{key:"colBorder",value:{name:"boolean",required:!1}},{key:"border",value:{name:"boolean",required:!1}},{key:"showTitle",value:{name:"boolean",required:!1}},{key:"layout",value:{name:"union",raw:'"auto" | "fixed"',elements:[{name:"literal",value:'"auto"'},{name:"literal",value:'"fixed"'}],required:!1}},{key:"stickyHeader",value:{name:"union",raw:"boolean | { top: number }",elements:[{name:"boolean"},{name:"signature",type:"object",raw:"{ top: number }",signature:{properties:[{key:"top",value:{name:"number",required:!0}}]}}],required:!1}},{key:"style",value:{name:"CSSProperties",required:!1}}]}}]},{name:"union",raw:`| "size"\r
| "striped"\r
| "hover"\r
| "dense"\r
| "borders"\r
| "rowBorder"\r
| "colBorder"\r
| "border"\r
| "showTitle"\r
| "layout"\r
| "stickyHeader"`,elements:[{name:"literal",value:'"size"'},{name:"literal",value:'"striped"'},{name:"literal",value:'"hover"'},{name:"literal",value:'"dense"'},{name:"literal",value:'"borders"'},{name:"literal",value:'"rowBorder"'},{name:"literal",value:'"colBorder"'},{name:"literal",value:'"border"'},{name:"literal",value:'"showTitle"'},{name:"literal",value:'"layout"'},{name:"literal",value:'"stickyHeader"'}]}],raw:`Pick<\r
  MarkupTableProps,\r
  | "size"\r
  | "striped"\r
  | "hover"\r
  | "dense"\r
  | "borders"\r
  | "rowBorder"\r
  | "colBorder"\r
  | "border"\r
  | "showTitle"\r
  | "layout"\r
  | "stickyHeader"\r
>`},description:"Оформление таблицы: размер, зебра, границы, dense, stickyHeader."},virtualizeThreshold:{required:!1,tsType:{name:"number"},description:""},maxBodyHeight:{required:!1,tsType:{name:"number"},description:""}}};exports.Box=sn;exports.DataTable=mn;exports.Input=an;
