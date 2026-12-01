"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const c=require("react/jsx-runtime"),u=require("react"),xe=require("react-dom"),be=`/* Литералы бренда и значения по умолчанию (светлая тема) на :root */

:root {
  --dmc-blue-lg: #2196f3;
  --dmc-blue: #236192;
  --dmc-yellow: #f0b323;
  --dmc-error: #df2727;
  --dmc-green: #3cab42;
  --lgt-grey-border: 1px solid #0000001f;

  --dmc-color-background: #ffffff;
  --dmc-color-surface: #ffffff;
  --dmc-color-text-primary: #1e293b;
  --dmc-color-text-secondary: #64748b;
  --dmc-color-border: #e2e8f0;
  --dmc-color-primary: var(--dmc-blue-lg);
  --dmc-color-error: var(--dmc-error);
  --dmc-color-toggle-track-off: #cbd5e1;
  --dmc-color-knob: #ffffff;
  --dmc-color-input-text-primary: #1e293b;
  --dmc-color-input-text-muted: #64748b;
  --dmc-color-focus-bg: #f0f7ff;
  --dmc-color-chip-idle-border: #cbd5e1;
  --dmc-color-chip-idle-text: #1e293b;
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);
}

/* Тема: переключаемые литералы здесь; бренд — src/styles/tokens.css (:root) */\r
\r
@import "./src/styles/tokens.css";\r
\r
[data-dmc-theme="light"] {\r
  --dmc-color-background: #ffffff;\r
  --dmc-color-surface: #ffffff;\r
  --dmc-color-text-primary: #1e293b;\r
  --dmc-color-text-secondary: #64748b;\r
  --dmc-color-border: #e2e8f0;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #cbd5e1;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #1e293b;\r
  --dmc-color-input-text-muted: #64748b;\r
  --dmc-color-focus-bg: #f0f7ff;\r
  --dmc-color-chip-idle-border: #cbd5e1;\r
  --dmc-color-chip-idle-text: #1e293b;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);\r
}\r
\r
[data-dmc-theme="dark"] {\r
  --dmc-color-background: #121212;\r
  --dmc-color-surface: #1e1e1e;\r
  --dmc-color-text-primary: rgb(233, 233, 233);\r
  --dmc-color-text-secondary: rgb(233, 233, 233);\r
  --dmc-color-border: #383838;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #b3b3b3;\r
  --dmc-color-focus-bg: #1e3a5f;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: rgb(233, 233, 233);\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.25);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.45);\r
}\r
\r
[data-dmc-theme="gray"] {\r
  --dmc-color-background: #3c3c3d;\r
  --dmc-color-surface: #94a3b8;\r
  --dmc-color-text-primary: #f8fafc;\r
  --dmc-color-text-secondary: #e2e8f0;\r
  --dmc-color-border: #475569;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #cbd5e1;\r
  --dmc-color-focus-bg: #334155;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: #f8fafc;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.22);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.35);\r
}`,ge={"--dmc-color-background":"background","--dmc-color-surface":"surface","--dmc-color-text-primary":"textPrimary","--dmc-color-text-secondary":"textSecondary","--dmc-color-border":"border","--dmc-color-primary":"primary","--dmc-color-error":"error","--dmc-color-toggle-track-off":"toggleTrackOff","--dmc-color-knob":"knob","--dmc-color-input-text-primary":"inputTextPrimary","--dmc-color-input-text-muted":"inputTextMuted","--dmc-color-focus-bg":"focusBg","--dmc-card-shadow-color":"cardShadowColor","--dmc-blue":"mastBlue","--dmc-yellow":"mastYellow"};function ve(e){const t=e.indexOf(":root");if(t===-1)return"";const o=e.indexOf("{",t);let n=0;for(let s=o;s<e.length;s++)if(e[s]==="{"&&(n+=1),e[s]==="}"&&(n-=1,n===0))return e.slice(o+1,s);return""}function ye(e,r){const t=`[data-dmc-theme="${r}"]`,o=e.indexOf(t);if(o===-1)return"";const n=e.indexOf("{",o);let s=0;for(let a=n;a<e.length;a++)if(e[a]==="{"&&(s+=1),e[a]==="}"&&(s-=1,s===0))return e.slice(n+1,a);return""}function G(e){const r={},t=/(--[\w-]+)\s*:\s*([^;]+);/g;let o;for(;(o=t.exec(e))!==null;)r[o[1]]=o[2].trim();return r}function q(e,r,t=0){if(t>8)return e;const o=/^var\(\s*(--[\w-]+)\s*\)$/.exec(e);if(!o)return e;const n=r[o[1]];return n===void 0?e:q(n,r,t+1)}function Se(e,r={}){const t=G(e),o={...r,...t},n={};for(const[s,a]of Object.entries(ge)){const d=t[s]??r[s];d!==void 0&&(n[a]=q(d,o))}return n}const je=/\[data-dmc-theme="([^"]+)"\]\s*\{/g;function Te(e){const r=[];let t;for(;(t=je.exec(e))!==null;)r.push(t[1]);return r}function ke(e){return G(ve(e))}function we(e){const r=ke(e),t={};for(const o of Te(e)){const n=ye(e,o);t[o]=Se(n,r)}return t}const Ne=4,U=we(be);function Ee(e){var t;const r=`1px solid ${e.border}`;return{...e,cardShadow:X(e,12),mainBlue1:e.primary,textMain:e.textPrimary,textMuted:e.textSecondary,bgCard:e.surface,borderLight:r,lightGrey:((t=U.light)==null?void 0:t.border)??e.border,borderInput:e.border,inputTextPrimary:e.inputTextPrimary??e.textPrimary,inputTextMuted:e.inputTextMuted??e.textSecondary}}function X(e,r=12){if(r===0)return"none";const t=e.cardShadowColor??"rgba(0, 0, 0, 0.25)";return`0 ${Ne}px ${r}px ${t}`}function Ie(){const e={};for(const[r,t]of Object.entries(U))e[r]=Ee(t);return e}const k=Ie();var H;const Me=((H=k.light)==null?void 0:H.primary)??"#2196f3";var K;const Pe=((K=k.light)==null?void 0:K.border)??"#e2e8f0",Z=[{value:"light",label:"Светлая"},{value:"dark",label:"Тёмная"},{value:"gray",label:"Серая"}];function O(e){return k[e]??k.light}const Be=k.light;function f(...e){return Object.assign({},...e.filter(Boolean))}const _e=()=>{},J=u.createContext({theme:"light",setTheme:_e,colors:O("light")});function Oe({children:e,theme:r,onThemeChange:t,defaultTheme:o="light"}){const[n,s]=u.useState(o),a=r!==void 0,d=a?r:n,i=u.useCallback(m=>{const h=typeof m=="function"?m(d):m;a||s(h),t==null||t(h)},[a,t,d]),l=u.useMemo(()=>({theme:d,setTheme:i,colors:O(d)}),[d,i]);return c.jsx(J.Provider,{value:l,children:c.jsx("div",{className:"dmc-ui-root","data-dmc-theme":d,children:e})})}function w(){return u.useContext(J)}function Ae({children:e,style:r,title:t,w:o,shadow:n=12,...s}){const{colors:a}=w();return c.jsxs("div",{className:"dmc-ui-box",style:f(o!=null?{width:o}:void 0,n!==12?{boxShadow:X(a,n)}:void 0,r),...s,children:[t?c.jsx("span",{className:"dmc-ui-box-title",children:t}):null,e]})}const De=new Set(["row","col"]),ze=new Set(["start","end","center","stretch","between","around","evenly"]);function Fe(e){return De.has(e)?e:"row"}function $(e,r){return ze.has(e)?e:r}function Ce({children:e,style:r,w:t,direction:o="row",justify:n="start",align:s="stretch",gap:a=10,...d}){return c.jsx("div",{className:"dmc-ui-container","data-direction":Fe(o),"data-justify":$(n,"start"),"data-align":$(s,"stretch"),style:f(a!==10?{gap:a}:void 0,t!=null?{width:t}:void 0,r),...d,children:e})}function Le({children:e,style:r,animate:t=!1,...o}){const[n,s]=u.useState(!t);u.useEffect(()=>{if(!t)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){s(!0);return}const i=requestAnimationFrame(()=>s(!0));return()=>cancelAnimationFrame(i)},[t]);const a=t?n?"entered":"entering":void 0;return c.jsx("div",{className:"dmc-ui-layout","data-animate":a,style:f(void 0,r),...o,children:e})}function Ve({children:e,style:r,...t}){return c.jsx("div",{className:"dmc-ui-main",style:f(void 0,r),...t,children:e})}const Q=["xs","s","m","l","xl"],We={controlMinHeight:40,controlPaddingY:8,controlPaddingX:12,controlFontSize:14,captionFontSize:12,chipPaddingY:8,chipPaddingX:14,chipMinHeight:30,groupGap:8,toggleTrackW:36,toggleTrackH:20,toggleKnob:16,toggleKnobTranslate:16,iconSize:20},ee={xs:.85,s:.92,m:1,l:1.08,xl:1.16};function S(e){return Q.includes(e)?e:"m"}function Re(e){return ee[S(e)]}function $e(e,r){return Math.round(e*ee[S(r)])}const Ye=new Set(["primary","error","outline","green"]);function He(e){return Ye.has(e)?e:"primary"}function Ke({children:e,variant:r="primary",size:t,type:o="button",disabled:n=!1,onClick:s,style:a,...d}){const i=He(r),l=S(t);return c.jsx("button",{type:o,className:"dmc-ui-button","data-dmc-variant":i,"data-dmc-size":l,"data-disabled":n?"true":"false",disabled:n,style:f(void 0,a),onClick:s,...d,children:e})}function Ge({active:e,label:r,variant:t="switch",onClick:o,onChange:n,style:s,size:a,disabled:d=!1,ariaLabel:i,trackStartIcon:l,trackEndIcon:m}){const h=S(a);if(t==="text")return r?c.jsx("span",{className:"dmc-ui-toggle","data-dmc-variant":"text","data-dmc-size":h,style:s,children:c.jsx("span",{className:"dmc-ui-toggle-label",children:r})}):null;const v=g=>{g.preventDefault(),!d&&(o==null||o(g),n==null||n(!e))};return c.jsxs("button",{type:"button",className:"dmc-ui-toggle","data-dmc-size":h,"data-active":e?"true":"false","data-disabled":d?"true":"false",style:f(void 0,s),onClick:v,"aria-pressed":!!e,"aria-label":i||(r?void 0:"Переключатель"),disabled:d,children:[c.jsxs("span",{className:"dmc-ui-toggle-track","aria-hidden":"true",children:[l||m?c.jsxs("span",{className:"dmc-ui-toggle-track-icons",children:[c.jsx("span",{className:"dmc-ui-toggle-track-icon",children:l}),c.jsx("span",{className:"dmc-ui-toggle-track-icon",children:m})]}):null,c.jsx("span",{className:"dmc-ui-toggle-knob"})]}),r?c.jsx("span",{className:"dmc-ui-toggle-label",children:r}):null]})}function qe({theme:e,onThemeChange:r,label:t="Тема",options:o=Z,disabled:n=!1,style:s,id:a}){const d=u.useId(),{theme:i,setTheme:l}=w(),m=e??i,h=e!==void 0&&r!==void 0,v=a??d,g=p=>{const x=p.target.value;if(h){r(x);return}l(x)};return c.jsxs("label",{htmlFor:v,className:"dmc-ui-theme-select",children:[t?c.jsx("span",{className:"dmc-ui-theme-select-label",children:t}):null,c.jsx("select",{id:v,value:m,onChange:g,disabled:n,"aria-label":t||"Выбор темы",className:"dmc-ui-theme-select-control",style:f(void 0,s),children:o.map(({value:p,label:x})=>c.jsx("option",{value:p,children:x},p))})]})}function re(e,{component:r,darkComponent:t}){return e==="dark"&&t?t:r||null}function te(e,{src:r,darkSrc:t}){return e==="dark"&&t||r}function Ue({src:e,darkSrc:r,component:t,darkComponent:o,alt:n="",style:s,width:a,height:d,size:i,...l}){const{theme:m}=w(),h=S(i),v=re(m,{component:t,darkComponent:o}),g=a!=null||d!=null,p=g?a!=null||d!=null?{width:a,height:d,display:"block"}:null:{width:"var(--dmc-icon-size)",height:"var(--dmc-icon-size)"};if(v){const j=v;return c.jsx(j,{className:"dmc-ui-icon","data-dmc-size":g?void 0:h,style:f(p,s),"aria-hidden":n?void 0:!0,role:n?"img":void 0,"aria-label":n||void 0,...l})}const x=te(m,{src:e,darkSrc:r});return x?c.jsx("img",{src:x,alt:n,width:a,height:d,className:"dmc-ui-icon","data-dmc-size":g?void 0:h,style:f(p??{display:"block"},s),...l}):null}function ne({title:e,titleId:r,toolbar:t,toolbarWrap:o=!0,style:n}){return c.jsxs("header",{className:"dmc-ui-modal-header",style:f(void 0,n),children:[c.jsx("h2",{id:r,className:"dmc-ui-modal-header-title",children:e}),t?o?c.jsx("div",{className:"dmc-ui-modal-header-toolbar",children:t}):t:null]})}function Xe({onClick:e,title:r="Закрыть",style:t}){return c.jsx("button",{type:"button",className:"dmc-ui-drawer-close",title:r,"aria-label":r,onClick:e,style:f(void 0,t),children:c.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:c.jsx("path",{d:"M4 4l8 8M12 4l-8 8",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})})}function Ze({open:e=!0,onClose:r,title:t,titleId:o,toolbar:n,headerActions:s,children:a,footer:d,w:i,style:l,layoutStyle:m,rootStyle:h,usePortal:v=!0,closeOnBackdrop:g=!0}){const{theme:p}=w(),[x,j]=u.useState(!1);if(u.useEffect(()=>{if(!e){j(!1);return}const b=requestAnimationFrame(()=>j(!0));return()=>cancelAnimationFrame(b)},[e]),u.useEffect(()=>{if(!e)return;const b=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=b}},[e]),u.useEffect(()=>{if(!e||!r)return;const b=N=>{N.key==="Escape"&&r()};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[e,r]),!e)return null;const E=b=>{g&&r&&b.target===b.currentTarget&&r()},I=n??s,y=c.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":o,className:"dmc-ui-drawer","data-dmc-theme":p,"data-entered":x?"true":"false",onClick:E,style:f(i!=null?{width:i}:void 0,h),children:c.jsxs("div",{className:"dmc-ui-drawer-layout",style:m,onClick:b=>b.stopPropagation(),children:[c.jsxs("section",{className:"dmc-ui-drawer-body",style:l,"aria-labelledby":o,children:[t?c.jsx(ne,{title:t,titleId:o,toolbar:I}):null,a]}),d?c.jsx("div",{className:"dmc-ui-drawer-footer",children:d}):null]})});return v?xe.createPortal(y,document.body):y}const A={text:"text",number:"number",key:"number"},Je={text:{minWidth:132,maxWidth:500},number:{minWidth:80,maxWidth:120},key:{minWidth:80,maxWidth:120}},Qe=[["7","8","9"],["4","5","6"],["1","2","3"]];function er(e){return Object.hasOwn(A,e)?e:"text"}function Y({digit:e,disabled:r,onPress:t,gridColumn:o}){const[n,s]=u.useState(!1),a=()=>s(!1);return c.jsx("button",{type:"button",className:"dmc-ui-input-keypad-button","data-wide":o?"true":void 0,"data-pressed":n&&!r?"true":"false",disabled:r,"aria-label":`Цифра ${e}`,style:o?{gridColumn:o}:void 0,onMouseDown:d=>{r||d.preventDefault()},onPointerDown:d=>{r||(d.preventDefault(),s(!0))},onPointerUp:a,onPointerLeave:a,onPointerCancel:a,onBlur:a,onClick:d=>{r||t(e),d.currentTarget.blur()},children:e})}function rr({disabled:e,onDigit:r}){return c.jsxs("div",{className:"dmc-ui-input-keypad",role:"group","aria-label":"Цифровая клавиатура",children:[Qe.flatMap((t,o)=>t.map(n=>c.jsx(Y,{digit:n,disabled:e,onPress:r},`${o}-${n}`))),c.jsx(Y,{digit:"0",disabled:e,onPress:r,gridColumn:"1 / -1"})]})}function tr({type:e="text",label:r,value:t,defaultValue:o,onChange:n,placeholder:s,disabled:a=!1,readOnly:d=!1,name:i,id:l,style:m,inputStyle:h,size:v,min:g=0,max:p,error:x=!1,msg:j,"aria-label":E}){const I=u.useId(),y=l??I,b=u.useRef(null),[N,D]=u.useState(!1),z=S(v),M=er(e),F=A[M],P=Je[M],B=t!==void 0,[ce,C]=u.useState(o??""),_=B?t??"":ce,se=s&&String(_).length===0&&!N,L=!!(x&&j),V=`${y}-error`,ae=[s&&r?`${y}-hint`:null,L?V:null].filter(Boolean).join(" ")||void 0,de={maxWidth:P.maxWidth},ie={minWidth:P.minWidth,maxWidth:P.maxWidth},W=a||d,le=T=>{B||C(T.target.value),n==null||n(T)},ue=T=>{d||a||(B||C(T),n==null||n({target:{value:T,name:i??""}}))},me=T=>{if(W)return;const pe=`${_}${T}`;ue(pe)},fe=F==="number"?{min:g,...p!=null?{max:p}:{}}:{},he=c.jsxs("div",{className:"dmc-ui-input-wrap",style:de,children:[c.jsx("input",{ref:b,id:y,className:"dmc-ui-input-field","data-focus":N&&!a?"true":"false","data-error":x?"true":"false",type:F,name:i,...fe,value:_,disabled:a,readOnly:d,placeholder:"","aria-label":r?void 0:E||s,"aria-invalid":x||void 0,"aria-describedby":ae,style:f(ie,h),onChange:le,onFocus:()=>D(!0),onBlur:()=>D(!1)}),se?c.jsx("span",{className:"dmc-ui-input-placeholder","aria-hidden":"true",children:s}):null]}),R=c.jsxs(c.Fragment,{children:[r?c.jsx("span",{className:"dmc-ui-input-caption",children:r}):null,s&&r?c.jsx("span",{id:`${y}-hint`,style:{display:"none"},children:s}):null,he,L?c.jsx("span",{id:V,className:"dmc-ui-input-error",children:j}):null]});return M==="key"?c.jsx("div",{className:"dmc-ui-input-key-shell","data-dmc-size":z,style:f(void 0,m),children:c.jsxs("div",{className:"dmc-ui-input-key-row",children:[c.jsx("label",{htmlFor:y,className:"dmc-ui-input-key-column",children:R}),c.jsx(rr,{disabled:W,onDigit:me})]})}):c.jsx("label",{htmlFor:y,className:"dmc-ui-input","data-dmc-size":z,style:f(void 0,m),children:R})}function nr({name:e,active:r,action:t}){const[o,n]=u.useState(!1),[s,a]=u.useState(!1),d=o||s,i=l=>{l.preventDefault(),t==null||t()};return c.jsx("button",{type:"button",className:"dmc-ui-radio-chip","data-active":r?"true":"false","data-highlight":d?"true":"false",onClick:i,onMouseEnter:()=>n(!0),onMouseLeave:()=>n(!1),onFocus:()=>a(!0),onBlur:()=>a(!1),children:e})}function or({items:e,style:r,size:t}){const o=S(t);return c.jsx("div",{className:"dmc-ui-radio-group","data-dmc-size":o,style:f(void 0,r),children:e==null?void 0:e.map(n=>c.jsx(nr,{name:n.name,active:n.active,action:n.action},n.name))})}const oe={subt:{tag:"span"},title:{tag:"span"},p:{tag:"p"},li:{tag:"li"},span:{tag:"span"}};function cr(e){return Object.hasOwn(oe,e)?e:"span"}function sr({children:e,variant:r="span",color:t,size:o,style:n}){const{colors:s}=w(),a=cr(r),{tag:d}=oe[a],i=d,l=S(o),m=f(t!=null?{color:t}:{color:s.textPrimary},n);return c.jsx(i,{className:"dmc-ui-text","data-dmc-variant":a,"data-dmc-size":l,style:m,children:e})}const ar=(...e)=>e.filter(Boolean).join(" ");exports.Box=Ae;exports.Button=Ke;exports.Container=Ce;exports.INPUT_NATIVE_TYPE=A;exports.Icon=Ue;exports.Input=tr;exports.LEGACY_M_TOKENS=We;exports.LIGHT_GREY=Pe;exports.Layout=Le;exports.MAST_BLUE=Me;exports.Main=Ve;exports.RadioBtn=or;exports.SIZE_KEYS=Q;exports.SideDrawer=Ze;exports.SideDrawerCloseButton=Xe;exports.SiteModalHeader=ne;exports.THEME_OPTIONS=Z;exports.Text=sr;exports.ThemeProvider=Oe;exports.ThemeSelect=qe;exports.Toggle=Ge;exports.getFontScale=Re;exports.getThemeColors=O;exports.joinClass=ar;exports.mergeStyle=f;exports.resolveIconComponent=re;exports.resolveIconSrc=te;exports.resolveSize=S;exports.scalePx=$e;exports.themes=k;exports.tokens=Be;exports.useTheme=w;
