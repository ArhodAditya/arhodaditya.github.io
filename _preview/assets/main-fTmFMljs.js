import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{a as t,c as n,i as r,l as i,o as a,r as o,s,t as c}from"./rich-t_rXv-7Q.js";import{n as l,r as u,t as d}from"./react-AMYRZFjK.js";var f=e(u(),1),p=(0,f.createContext)({});function m(e){let t=(0,f.useRef)(null);return t.current===null&&(t.current=e()),t.current}var h=typeof window<`u`?f.useLayoutEffect:f.useEffect,g=(0,f.createContext)(null);function _(e,t){e.indexOf(t)===-1&&e.push(t)}function v(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var y=(e,t,n)=>n>t?t:n<e?e:n,b={},x=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),S=e=>typeof e==`object`&&!!e,C=e=>/^0[^.\s]+$/u.test(e);function w(e){let t;return()=>(t===void 0&&(t=e()),t)}var T=e=>e,E=(...e)=>e.reduce((e,t)=>n=>t(e(n))),D=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},O=class{constructor(){this.subscriptions=[]}add(e){return _(this.subscriptions,e),()=>this.remove(e)}remove(e){v(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},k=e=>e*1e3,A=e=>e/1e3,ee=(e,t)=>t?1e3/t*e:0,te=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e},ne=(e,t,n)=>e*(3*(1-e)*((1-e)*t+e*n)+e*e);function j(e,t,n,r){return e===t&&n===r?T:i=>{let a=0,o=1,s=i;for(let t=0;;t++){s>=a&&s<=o||(s=(a+o)/2);let r=ne(s,e,n)-i;if(r*r<1e-28||t===40)break;r>0?o=s:a=s,s-=r*1e-7/(ne(s+1e-7,e,n)-i-r)}return ne(s,t,r)}}var M=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,N=e=>t=>1-e(1-t),re=j(.33,1.53,.69,.99),ie=N(re),ae=M(ie),oe=e=>e>=1?1:(e*=2)<1?.5*ie(e):.5*(2-2**(-10*(e-1))),se=e=>1-Math.sin(Math.acos(e)),ce=N(se),le=M(se),ue=j(.42,0,1,1),de=j(0,0,.58,1),fe=j(.42,0,.58,1),pe=e=>Array.isArray(e)&&typeof e[0]!=`number`;function me(e,t){return pe(e)?e[te(0,e.length,t)]:e}var he=e=>Array.isArray(e)&&typeof e[0]==`number`,ge={linear:T,easeIn:ue,easeInOut:fe,easeOut:de,circIn:se,circInOut:le,circOut:ce,backIn:ie,backInOut:ae,backOut:re,anticipate:oe},_e=e=>typeof e==`string`,ve=e=>{if(he(e)){let[t,n,r,i]=e;return j(t,n,r,i)}return _e(e)?ge[e]:e},ye={delta:0,timestamp:0,isProcessing:!1},be;function xe(){be=void 0}var P={now:()=>(be===void 0&&P.set(ye.isProcessing||b.useManualTiming?ye.timestamp:performance.now()),be),set:e=>{be=e,queueMicrotask(xe)}},Se=e=>Math.round(e*1e5)/1e5,Ce=e=>t=>typeof t==`string`&&t.startsWith(e),we=Ce(`--`),Te=Ce(`var(--`),Ee=e=>Te(e)?De.test(e.split(`/*`)[0].trim()):!1,De=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Oe(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var ke={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},Ae={...ke,transform:e=>y(0,1,e)},je={...ke,default:1},Me=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Ne(e){return e==null}var Pe=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Fe=(e,t)=>n=>!!(typeof n==`string`&&Pe.test(n)&&n.startsWith(e)||t&&!Ne(n)&&Object.prototype.hasOwnProperty.call(n,t)),Ie=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(Me);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},Le=e=>y(0,255,e),Re={...ke,transform:e=>Math.round(Le(e))},ze={test:Fe(`rgb`,`red`),parse:Ie(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+Re.transform(e)+`, `+Re.transform(t)+`, `+Re.transform(n)+`, `+Se(Ae.transform(r))+`)`},Be=(e,t,n)=>{let r=e.substring(1+t*n,1+(t+1)*n);return n>1?r:r+r};function Ve(e){let t=e.length>5?2:1,n=Be(e,3,t);return{red:parseInt(Be(e,0,t),16),green:parseInt(Be(e,1,t),16),blue:parseInt(Be(e,2,t),16),alpha:n?parseInt(n,16)/255:1}}var He={test:Fe(`#`),parse:Ve,transform:ze.transform},Ue=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),We=Ue(`deg`),Ge=Ue(`%`),F=Ue(`px`),Ke=Ue(`vh`),qe=Ue(`vw`),Je={...Ge,parse:e=>Ge.parse(e)/100,transform:e=>Ge.transform(e*100)},Ye={test:Fe(`hsl`,`hue`),parse:Ie(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+Ge.transform(Se(t))+`, `+Ge.transform(Se(n))+`, `+Se(Ae.transform(r))+`)`},I={test:e=>ze.test(e)||He.test(e)||Ye.test(e),parse:e=>ze.test(e)?ze.parse(e):Ye.test(e)?Ye.parse(e):He.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?ze.transform(e):Ye.transform(e),getAnimatableNone:e=>{let t=I.parse(e);return t.alpha=0,I.transform(t)}},Xe=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,Ze=new RegExp(Me.source),Qe=new RegExp(Xe.source,`i`);function $e(e){return isNaN(e)&&typeof e==`string`&&(Ze.test(e)||Qe.test(e))}var et=`number`,tt=`color`,nt=`var`,rt=`var(`,it="${}",at=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;function ot(e){let t=e.toString();return Ze.test(t)||Qe.test(t)}function st(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(at,e=>(I.test(e)?(r.color.push(a),i.push(tt),n.push(I.parse(e))):e.startsWith(rt)?(r.var.push(a),i.push(nt),n.push(e)):(r.number.push(a),i.push(et),n.push(parseFloat(e))),++a,it)).split(it),indexes:r,types:i}}function ct(e){return st(e).values}function lt({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===et?Se(r[a]):e===tt?I.transform(r[a]):r[a]}return i}}function ut(e){return lt(st(e))}var dt=e=>typeof e==`number`?0:I.test(e)?I.getAnimatableNone(e):e,ft=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:dt(e);function pt(e){let t=st(e);return lt(t)(t.values.map((e,n)=>ft(e,t.split[n])))}var L={test:$e,parse:ct,createTransformer:ut,getAnimatableNone:pt};function mt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function ht({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=mt(s,r,e+1/3),a=mt(s,r,e),o=mt(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function gt(e,t){return n=>n>0?t:e}var _t=(e,t,n)=>e+(t-e)*n,vt=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},yt=[He,ze,Ye],bt=e=>yt.find(t=>t.test(e));function xt(e){let t=bt(e);if(!t)return!1;let n=t.parse(e);return t===Ye&&(n=ht(n)),n}var St=(e,t)=>{let n=xt(e),r=xt(t);if(!n||!r)return gt(e,t);let i={...n};return e=>(i.red=vt(n.red,r.red,e),i.green=vt(n.green,r.green,e),i.blue=vt(n.blue,r.blue,e),i.alpha=_t(n.alpha,r.alpha,e),ze.transform(i))},Ct=new Set([`none`,`hidden`]);function wt(e,t){return Ct.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Tt(e,t){return n=>_t(e,t,n)}function Et(e){return typeof e==`number`?Tt:typeof e==`string`?Ee(e)?gt:I.test(e)?St:At:Array.isArray(e)?Dt:typeof e==`object`?I.test(e)?St:Ot:gt}function Dt(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>Et(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function Ot(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=Et(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function kt(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}var At=(e,t)=>{let n=st(e),r=st(t);return n.indexes.var.length===r.indexes.var.length&&n.indexes.color.length===r.indexes.color.length&&n.indexes.number.length>=r.indexes.number.length?Ct.has(e)&&!r.values.length||Ct.has(t)&&!n.values.length?wt(e,t):E(Dt(kt(n,r),r.values),lt(r)):gt(e,t)},jt=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function Mt(e,t){let n=jt.exec(e);if(!n)return;let r=jt.exec(t);if(!r||n[2]!==r[2])return;let i=n[2],a=parseFloat(n[1]),o=parseFloat(r[1]);return e=>Se(_t(a,o,e))+i}function Nt(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return _t(e,t,n);if(typeof e==`string`&&typeof t==`string`){let n=Mt(e,t);if(n)return n}return Et(e)(e,t)}var Pt=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function Ft(e){let t=new Set,n=new Set,r=!1,i=!1,a,o=new Set,s={delta:0,timestamp:0,isProcessing:!1};function c(t){o.has(t)&&(n.add(t),e()),(a=t)(s)}let l={schedule:(e,i=!1,s=!1)=>{let c=s&&r,l=c?t:n;return i&&o.add(e),c&&e!==a&&l.delete(e),l.add(e),e},cancel:e=>{n.delete(e),o.delete(e)},process:e=>{if(s=e,r){i=!0;return}r=!0;let o=t;t=n,n=o,t.forEach(c),t.clear(),a=void 0,r=!1,i&&(i=!1,l.process(e))}};return l}var It=40;function Lt(e,t,n={delta:0,timestamp:0,isProcessing:!1}){let r=!1,i=!0,a=()=>r=!0,o=Pt.reduce((e,t)=>(e[t]=Ft(a),e),{}),{setup:s,read:c,resolveKeyframes:l,preUpdate:u,update:d,preRender:f,render:p,postRender:m}=o,h=()=>{let a=b.useManualTiming,o=a?n.timestamp:performance.now();r=!1,a||(n.delta=i?1e3/60:Math.max(Math.min(o-n.timestamp,It),1)),n.timestamp=o,n.isProcessing=!0,s.process(n),c.process(n),l.process(n),u.process(n),d.process(n),f.process(n),p.process(n),m.process(n),n.isProcessing=!1,r&&t&&(i=!1,e(h))},g=()=>{r=!0,i=!0,n.isProcessing||e(h)};return{schedule:Pt.reduce((e,t)=>{let n=o[t];return e[t]=(e,t=!1,i=!1)=>(r||g(),n.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<Pt.length;t++)o[Pt[t]].cancel(e)},state:n,steps:o}}var{schedule:R,cancel:z,steps:Rt}=Lt(typeof requestAnimationFrame<`u`?requestAnimationFrame:T,!0,ye),zt=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>R.update(t,e),stop:()=>z(t),now:()=>ye.isProcessing?ye.timestamp:P.now()}},Bt=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},Vt=2e4;function Ht(e,t=50,n=Vt,r){let i=0,a=e.next(i);for(r?.push(a.value);!a.done&&i<n;)i+=t,a=e.next(i),r?.push(a.value);return i>=n?1/0:i}function Ut(e,t=100,n){let{keyframes:r,velocity:i}=e,a=r&&r[r.length-1]-r[0],o=n({...e,velocity:i&&a?i*t/a:i,keyframes:[0,t]}),s=Math.min(Ht(o),Vt);return{type:`keyframes`,ease:e=>o.next(s*e).value/t,duration:A(s)}}var Wt=100,Gt=10,Kt=1,qt=800,Jt=.3,Yt=.3,Xt=.01,Zt=2,Qt=.005,$t=.5,en=.01,tn=10,nn=.05,rn=e=>e<0?1/Math.max(1+e,nn):Math.max(1-e,nn);function an(e,t){if(!(e>1))return 1;let n=Math.sqrt(e*e-1),r=e-n,i=e+n,a=2*n*Math.exp(-t)*(1+t);return cn(e=>i*Math.exp(-r*e)-r*Math.exp(-i*e)-a,e=>Math.exp(-i*e)-Math.exp(-r*e),t)/t}function on(e,t){return e*Math.sqrt(1-t*t)}var sn=12;function cn(e,t,n){let r=n;for(let n=1;n<sn;n++)r-=e(r)/t(r);return r}var ln=.001;function un({duration:e=qt,bounce:t=Jt}){let n,r,i=rn(t);e=y(en,tn,A(e)),i<1?(n=t=>{let n=t*i,r=n*e,a=on(t,i),o=Math.exp(-r);return ln-n/a*o},r=t=>{let r=t*i*e,a=i*i*t*t*e,o=Math.exp(-r),s=on(t*t,i);return(-n(t)+ln>0?-1:1)*-a*o/s}):(n=t=>-.001+Math.exp(-t*e)*(t*e+1),r=t=>Math.exp(-t*e)*(-t*(e*e)));let a=5/e,o=cn(n,r,a),s=o*an(i,o*e),c=s*s;return{stiffness:c,damping:i*2*Math.sqrt(c),duration:k(e)}}var dn=(e,t)=>(t?e>=0:e>0)&&e<1/0;function fn(e,t){if(dn(e,t))return e}function pn(e){let t=fn(e.stiffness),n=fn(e.damping,!0),r=fn(e.mass),i={...e,stiffness:t??Wt,damping:n??Gt,mass:r??Kt,isResolvedFromDuration:!1,isTimeDefined:(t??n??r)===void 0&&(e.duration!==void 0||e.bounce!==void 0)};if(i.isTimeDefined){if(e.visualDuration){let t=rn(e.bounce||0),n=2*Math.PI/(e.visualDuration*1.2)*an(t,2*Math.PI/1.2);i.stiffness=n*n,i.damping=2*t*Math.sqrt(i.stiffness)}else Object.assign(i,un(i)),i.isResolvedFromDuration=!0;dn(i.stiffness)&&dn(i.damping,!0)||(i.stiffness=Wt,i.damping=Gt)}return i}function mn(e=Yt,t=Jt){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},r=n.keyframes[0],i=n.keyframes[n.keyframes.length-1],a={done:!1,value:r},{stiffness:o,damping:s,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:d}=pn({...n}),f=e=>u?0:-A(e),p=s/(2*Math.sqrt(o*c)),m=A(Math.sqrt(o/c)),h=p*m,g={target:i,delta:i-r,velocity:f(n.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let e=Math.abs(g.delta)<5;g.restSpeed=n.restSpeed||(e?Xt:Zt),g.restDelta=n.restDelta||(e?Qt:$t)};_();let v,y,b;if(p<1){let e=on(m,p),t={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};b=()=>{t.A=(g.velocity+h*g.delta)/e,t.sinC=h*t.A+g.delta*e,t.cosC=h*g.delta-t.A*e};let n=n=>{n!==t.t&&(t.t=n,t.env=Math.exp(-h*n),t.sin=Math.sin(e*n),t.cos=Math.cos(e*n))};v=e=>(n(e),g.target-t.env*(t.A*t.sin+g.delta*t.cos)),y=e=>(n(e),t.env*(t.sinC*t.sin+t.cosC*t.cos))}else if(p===1){v=e=>g.target-Math.exp(-m*e)*(g.delta+(g.velocity+m*g.delta)*e);let e={C:0};b=()=>{e.C=g.velocity+m*g.delta},y=t=>Math.exp(-m*t)*(m*e.C*t-g.velocity)}else{let e=m*Math.sqrt(p*p-1),t=h-e,n=h+e,r=e<1||d?1/0:300/e,i=(e,t)=>Math.exp(t>r?(h-e)*r-h*t:-e*t),a={S:0,F:0};b=()=>{let t=(g.velocity+h*g.delta)/e;a.S=(g.delta+t)/2,a.F=(g.delta-t)/2},v=e=>g.target-a.S*i(t,e)-a.F*i(n,e),y=e=>t*a.S*i(t,e)+n*a.F*i(n,e)}b();let x=u&&l||null,S={calculatedDuration:x,retarget:(e,t)=>{g.target=e[e.length-1],g.delta=g.target-e[0],g.velocity=f(t),n.restSpeed&&n.restDelta||_(),S.calculatedDuration=x,a.done=!1,b()},velocity:e=>k(y(e)),next:e=>{let t=v(e);if(u)a.done=e>=l;else{let n=k(y(e));a.done=Math.abs(n)<=g.restSpeed&&Math.abs(g.target-t)<=g.restDelta}return a.value=a.done?g.target:t,a},toString:()=>{let e=Math.min(Ht(S),Vt),t=Bt(t=>S.next(e*t).value,e,30);return e+`ms `+t}};return S}var hn=Object.assign(mn,{applyToOptions:e=>{let t=Ut(e,100,mn);return e.ease=t.ease,e.duration=k(t.duration),e.type=`keyframes`,e}});function gn({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>e<s||e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o?o(g):g;_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>{let t=v(e);f.done=Math.abs(t)<=l,f.value=f.done?_:e?_+t:d},b,x,S=e=>{p(f.value)&&(b=e,x=hn({keyframes:[f.value,m(f.value)],velocity:-v(e)/r*1e3,damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return S(0),{calculatedDuration:null,next:e=>{let t=!1;return!x&&b===void 0&&(t=!0,y(e),S(e)),b!==void 0&&e>=b?x.next(e-b):(!t&&y(e),f)}}}function _n(e,t,n){let r=[],i=b.mix||Nt,a=e.length-1;for(let o=0;o<a;o++){let a=n?.(e[o],e[o+1])||i(e[o],e[o+1]);t&&(a=E(Array.isArray(t)?t[o]||T:t,a)),r.push(a)}return r}function vn(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=_n(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=D(e[r],e[r+1],n);return s[r](i)};return n?t=>l(y(e[0],e[a-1],t)):l}function yn(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=D(0,t,r);e.push(_t(n,1,i))}}function bn(e){let t=[0];return yn(t,e.length-1),t}function xn(e,t){return e.map(e=>e*t)}function Sn(e,t){return e.map(()=>t||fe).splice(0,e.length-1)}function Cn({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`,mixer:i}){let a=typeof t[0]==`number`?void 0:i,o=pe(r)?r.map(ve):ve(r)||fe,s={done:!1,value:t[0]},c=-1;if(!a){for(let e=1;e<t.length;e++)if(t[e]!==t[e-1]){if(c>=0){c=-2;break}c=e-1}}if(c>=0){let r=n&&n.length===t.length?n:bn(t),i=r[c]*e,a=r[c+1]*e,l=t[c],u=t[c+1],d=Array.isArray(o)?o[c]:o,f=(b.mix||Nt)(l,u),p=t.length-2;return{calculatedDuration:e,next:t=>(s.value=c&&t<i?f(0):c<p&&(t>=a||!e)?typeof u==`number`?u:f(1):f(d(t>=a||!e?1:t<=i?0:(t-i)/(a-i))),s.done=t>=e,s)}}let l=vn(xn(n&&n.length===t.length?n:bn(t),e),t,{ease:Array.isArray(o)?o:Sn(t,o),mixer:a});return{calculatedDuration:e,next:t=>(s.value=l(t),s.done=t>=e,s)}}var wn=5;function Tn(e,t,n){let r=Math.max(t-wn,0);return ee(n-e(r),t-r)}function En(e,t,n=0){return t<=0?n:e.velocity?e.velocity(t):Tn(t=>e.next(t).value,t,e.next(t).value)}function Dn(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a,o,s=0;for(let t=0;t<e.length;t++){let n=e[t];n!==null&&(s++||(a=n),o=n)}let c=i<0||t&&n!==`loop`&&t%2==1?0:s-1;return!c||r===void 0?c?o:a:r}var On={decay:gn,inertia:gn,tween:Cn,keyframes:Cn,spring:hn};function kn(e){typeof e.type==`string`&&(e.type=On[e.type])}var An=40,jn=(e,t)=>t-e>An&&!b.useManualTiming?t:e;function Mn(e,t){return{kind:e,animation:t,timestamp:P.now(),frameTimestamp:ye.timestamp,frameIsProcessing:ye.isProcessing}}function Nn(e,t,n){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...Mn(`animation-start`,e),options:n?{...t,...n}:t})}catch{}}var Pn=class{constructor(){this.isResolved=!1}get finished(){return this._finished||=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}),this._finished}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}},Fn=e=>e/100,In=e=>Math.round(e*1e4)/1e4,Ln=class extends Pn{constructor(e){super(),this.state=`idle`,this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options,t=P.now();e&&e.updatedAt!==t&&this.tick(e.updatedAt=t),this.isStopped=!0,this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause(),Nn(this,this.options)}initAnimation(){let{options:e}=this;kn(e);let{type:t=Cn,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=e,{keyframes:o}=e,s=t||Cn;this.mixKeyframes=void 0,s!==Cn&&typeof o[0]!=`number`&&(this.mixKeyframes=E(Fn,e.mixer?.(o[0],o[1])||Nt(o[0],o[1])),o=[0,100]);let c=s(o===e.keyframes?e:{...e,keyframes:o});i===`mirror`&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-a})),c.calculatedDuration===null&&(c.calculatedDuration=Ht(c));let{calculatedDuration:l}=c;this.calculatedDuration=l,this.resolvedDuration=l+r,this.totalDuration=this.resolvedDuration*(n+1)-r,this.generator=c}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}tick(e,t=!1){let{generator:n,totalDuration:r,calculatedDuration:i}=this;if(this.startTime===null)return n.next(0);let{delay:a=0,keyframes:o,type:s,onUpdate:c,finalKeyframe:l}=this.options;this.startTime===this.pendingStartTime&&(this.startTime=jn(this.startTime,e)),this.pendingStartTime=void 0,this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let u=this.currentTime-a*(this.playbackSpeed>=0?1:-1),d=this.playbackSpeed>=0?u<0:u>r;this.currentTime=Math.max(u,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=r);let f=this.generate(this.currentTime,d),{done:p}=f;d||(p=this.playbackSpeed>=0?i<1/0?this.currentTime>=r:p:this.currentTime<=0);let m=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&p);return m&&s!==gn&&(f.value=Dn(o,this.options,l,this.speed)),c&&c(f.value),m&&this.finish(),f}at(e){return this.holdTime??In((e-this.startTime)*this.playbackSpeed)}sampleAt(e,t){let{options:n,totalDuration:r}=this,i=this.at(e)-(n.delay||0);return i>=r&&n.type!==gn?Dn(n.keyframes,n,t?void 0:n.finalKeyframe):this.generate(Math.max(i,0),i<0).value}generate(e,t){let{generator:n,totalDuration:r,mixKeyframes:i,mirroredGenerator:a,resolvedDuration:o}=this,{keyframes:s,repeat:c,repeatType:l,repeatDelay:u}=this.options,d=e,f=n;if(c){let t=Math.min(e,r)/o,n=Math.floor(t),i=t%1;!i&&t>=1&&(i=1),i===1&&n--,n=Math.min(n,c+1),n%2&&(l===`reverse`?(i=1-i,u&&(i-=u/o)):l===`mirror`&&(f=a)),d=y(0,1,i)*o}let p;return t?(this.delayState.value=s[0],p=this.delayState):p=f.next(d),i&&!t&&(p.value=i(p.value)),p}get duration(){return A(this.calculatedDuration)}get iterationDuration(){return this.duration+A(this.options.delay??0)}get time(){return A(this.currentTime)}set time(e){this.state===`finished`&&this.updateFinished(),e=k(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state=`paused`,this.holdTime=e,this.tick(e))}getGeneratorVelocity(){return En(this.generator,this.currentTime,this.options.velocity)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(P.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=A(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=zt,startTime:t}=this.options;this.driver||=e(e=>this.tick(e)),this.options.onPlay?.();let n=this.driver.now();this.state===`finished`?(this.updateFinished(),this.startTime=n):this.holdTime===null?this.startTime||=t??(this.pendingStartTime=n):this.startTime=n-this.holdTime/(this.playbackSpeed||1),this.state===`finished`&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this.state=`paused`,this.updateTime(P.now()),this.holdTime=this.currentTime}complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state=`finished`,this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state=`idle`,this.driver?.stop(),this.driver=void 0,this.startTime=this.holdTime=null}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type=`keyframes`,this.options.ease=`linear`,this.initAnimation()),this.driver?.stop(),e.observe(this)}},Rn=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function zn(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(Me)||[];if(!r)return e;let i=n.replace(r,``),a=+!!Rn.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var Bn=/\b([a-z-]*)\(.*?\)/gu,Vn={...L,getAnimatableNone:e=>{let t=e.match(Bn);return t?t.map(zn).join(` `):e}},Hn={...L,getAnimatableNone:e=>{let t=L.parse(e);return L.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}},Un={...ke,transform:Math.round},Wn={rotate:We,pathRotation:We,rotateX:We,rotateY:We,rotateZ:We,scale:je,scaleX:je,scaleY:je,scaleZ:je,skew:We,skewX:We,skewY:We,distance:F,translateX:F,translateY:F,translateZ:F,x:F,y:F,z:F,perspective:F,transformPerspective:F,opacity:Ae,originX:Je,originY:Je,originZ:F},Gn={borderWidth:F,borderTopWidth:F,borderRightWidth:F,borderBottomWidth:F,borderLeftWidth:F,borderRadius:F,borderTopLeftRadius:F,borderTopRightRadius:F,borderBottomRightRadius:F,borderBottomLeftRadius:F,width:F,maxWidth:F,height:F,maxHeight:F,top:F,right:F,bottom:F,left:F,inset:F,insetBlock:F,insetBlockStart:F,insetBlockEnd:F,insetInline:F,insetInlineStart:F,insetInlineEnd:F,padding:F,paddingTop:F,paddingRight:F,paddingBottom:F,paddingLeft:F,paddingBlock:F,paddingBlockStart:F,paddingBlockEnd:F,paddingInline:F,paddingInlineStart:F,paddingInlineEnd:F,margin:F,marginTop:F,marginRight:F,marginBottom:F,marginLeft:F,marginBlock:F,marginBlockStart:F,marginBlockEnd:F,marginInline:F,marginInlineStart:F,marginInlineEnd:F,fontSize:F,backgroundPositionX:F,backgroundPositionY:F,...Wn,zIndex:Un,fillOpacity:Ae,strokeOpacity:Ae,numOctaves:Un},Kn={...Gn,color:I,backgroundColor:I,outlineColor:I,fill:I,stroke:I,borderColor:I,borderTopColor:I,borderRightColor:I,borderBottomColor:I,borderLeftColor:I,filter:Vn,WebkitFilter:Vn,mask:Hn,WebkitMask:Hn},qn=e=>Kn[e],Jn=new Set([Vn,Hn]),Yn,Xn,Zn;function Qn(e,t){if(e===Yn&&t===Xn)return Zn;let n=qn(e);return Jn.has(n)||(n=L),Zn=n.getAnimatableNone?n.getAnimatableNone(t):void 0,Yn=e,Xn=t,Zn}function $n(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var er=e=>e*180/Math.PI,tr=e=>rr(er(Math.atan2(e[1],e[0]))),nr={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:tr,rotateZ:tr,skewX:e=>er(Math.atan(e[1])),skewY:e=>er(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},rr=e=>(e%=360,e<0&&(e+=360),e),ir=tr,ar=e=>Math.hypot(e[0],e[1]),or=e=>Math.hypot(e[4],e[5]),sr={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:ar,scaleY:or,scaleZ:e=>Math.hypot(e[8],e[9],e[10]),scale:e=>(ar(e)+or(e))/2,rotateX:e=>rr(er(Math.atan2(e[6],e[5]))),rotateY:e=>rr(er(Math.atan2(-e[2],e[0]))),rotateZ:ir,rotate:ir,skewX:e=>er(Math.atan(e[4])),skewY:e=>er(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function cr(e){return+!!e.includes(`scale`)}function lr(e,t){if(!e||e===`none`)return cr(t);let n=e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!n)return cr(t);let r=(n[1]?sr:nr)[t],i=n[2].split(`,`).map(e=>parseFloat(e));return typeof r==`function`?r(i):i[r]}var ur=(e,t)=>{let{transform:n=`none`}=getComputedStyle(e);return lr(n,t)},B=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`scaleZ`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],V=new Set([...B,`pathRotation`]),dr=e=>e===ke||e===F,fr=new Set([`x`,`y`,`z`]),pr=B.filter(e=>!fr.has(e));function mr(e){let t=[];return pr.forEach(n=>{let r=e.getValue(n);if(r!==void 0){let e=r.get(),i=+!!n.startsWith(`scale`);if(e===i)return;t.push([n,e]),r.set(i)}}),t}var hr=new Set([`bottom`,`right`]);function gr(e,t,n,r,i,a){let o=parseFloat(e);if(!isNaN(o))return o;let{min:s,max:c}=t()[n],l=c-s;return a===`border-box`?l:l-parseFloat(r)-parseFloat(i)}var _r=({transform:e})=>lr(e,`x`),vr=({transform:e})=>lr(e,`y`),yr={width:({width:e,paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r},i)=>gr(e,i,`x`,t,n,r),height:({height:e,paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r},i)=>gr(e,i,`y`,t,n,r),top:({top:e})=>parseFloat(e),left:({left:e})=>parseFloat(e),bottom:({top:e},t)=>{let{y:n}=t();return parseFloat(e)+(n.max-n.min)},right:({left:e},t)=>{let{x:n}=t();return parseFloat(e)+(n.max-n.min)},x:_r,y:vr,translateX:_r,translateY:vr},br=new Set,xr=!1,Sr=!1,Cr=!1;function wr(){if(Sr){let e=[],t=new Set,n=new Set;br.forEach(r=>{r.needsMeasurement&&(e.push(r),t.add(r.element),hr.has(r.name)&&n.add(r.element))});let r=new Map;n.forEach(e=>{let t=mr(e);t.length&&(r.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=r.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}Sr=!1,xr=!1,br.forEach(e=>e.complete(Cr)),br.clear()}function Tr(){br.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Sr=!0)})}function Er(){Cr=!0,Tr(),wr(),Cr=!1}function Dr(e,t,n){if(typeof e==`string`){if(x(e)||C(e))return parseFloat(e);if(!L.test(e)&&L.test(n))return Qn(t,n)}return e??void 0}var Or=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(br.add(this),xr||(xr=!0,R.read(Tr),R.resolveKeyframes(wr))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=Dr(n.readValue(t,a),t,a);r!==void 0&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}$n(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),br.delete(this)}cancel(){this.state===`scheduled`&&(br.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},kr=e=>e.startsWith(`--`);function Ar(e,t,n){kr(t)?e.style.setProperty(t,n):e.style[t]=n}var jr={};function Mr(e,t){let n=w(e);return()=>jr[t]??n()}var Nr=Mr(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),Pr=Mr(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),Fr=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,Ir={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:Fr([0,.65,.55,1]),circOut:Fr([.55,0,1,.45]),backIn:Fr([.31,.01,.66,-.59]),backOut:Fr([.33,1.53,.69,.99])};function Lr(e,t){if(e)return typeof e==`function`?Pr()?Bt(e,t):`ease-out`:he(e)?Fr(e):Array.isArray(e)?e.map(e=>Lr(e,t)||Ir.easeOut):Ir[e]}function Rr(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeOut`,times:c}={},l=void 0){let u={[t]:n};c&&(u.offset=c);let d=Lr(s,i);Array.isArray(d)&&(u.easing=d);let f={delay:r,duration:i,easing:Array.isArray(d)?`linear`:d,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`};return l&&(f.pseudoElement=l),e.animate(u,f)}function zr(e){return typeof e==`function`&&`applyToOptions`in e}function Br({type:e,...t}){return zr(e)&&Pr()?e.applyToOptions(t):(t.duration??=300,t.ease??=`easeOut`,t)}var Vr=class extends Pn{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:n,keyframes:r,pseudoElement:i,allowFlatten:a=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=!!i,this.allowFlatten=a,this.options=e;let c=Br(e);this.animation=Rr(t,n,r,c,i),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=this.onFinish=()=>{if(this.animation.onfinish=null,this.finishedTime=this.time,!i){let e=Dn(r,this.options,o,this.speed);this.updateMotionValue?.(e),Ar(t,n,e),this.animation.cancel()}s?.(),this.notifyFinished()},Nn(this,e,c)}play(){this.isStopped||(this.manualStartTime=null,this.animation.onfinish=this.onFinish,this.animation.play(),this.state===`finished`&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.isStopped||(this.animation.onfinish=this.onFinish),this.animation.finish?.()}cancel(){this.animation.onfinish=null;try{this.animation.cancel()}catch{}}stop(){this.isStopped||(this.isStopped=!0,this.state!==`idle`&&this.finishedTime===null&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel()))}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return A(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+A(e)}get time(){return A(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=k(e),t&&(this.animation.pause(),this.updateFinished())}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime===null?this.animation.playState:`finished`}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,onAttach:t,observe:n}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:`linear`}),this.animation.onfinish=this.onFinish=null,e&&Nr()?(this.animation.timeline=e,t?.(this.animation),T):n(this)}},Hr={anticipate:oe,backInOut:ae,circInOut:le};function Ur(e){return e in Hr}function Wr(e){typeof e.ease==`string`&&Ur(e.ease)&&(e.ease=Hr[e.ease])}var Gr=class extends Vr{constructor(e){Wr(e),kn(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}elapsed(){return this.state===`running`?(P.now()-this.startTime)*this.speed:this.time*1e3}sample(e){if(!this.sampler){let{motionValue:e,onUpdate:t,onComplete:n,onPlay:r,onStop:i,element:a,...o}=this.options;this.sampler=new Ln({...o,autoplay:!1}),this.sampler.stop()}return this.sampler.sample(Math.max(0,e)).value}liveValue(){let{state:e}=this;if(e===`running`||e===`paused`)return this.sample(this.elapsed())}updateMotionValue(e){let{motionValue:t,element:n,name:r}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let{speed:i}=this,a=this.elapsed(),o=this.state===`running`&&i?y(0,10,a):0,s=this.sample(a);n&&r&&Ar(n,r,s),t.setWithVelocity(this.sample(a-o*Math.sign(i)),s,o/Math.abs(i||1))}},Kr=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(L.test(e)||e===`0`)&&!e.startsWith(`url(`));function qr(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function Jr(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=Kr(i,t),s=Kr(a,t);return!o||!s?!1:qr(e)||(n===`spring`||zr(n))&&r}function Yr(e){e.duration=0,e.type=`keyframes`}var Xr=new Set([`opacity`,`clipPath`,`filter`,`transform`]),Zr=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Qr(e){for(let t=0;t<e.length;t++)if(typeof e[t]==`string`&&Zr.test(e[t]))return!0;return!1}var $r=({mixer:e,keyframes:t})=>e&&typeof t[0]!=`number`&&t.some((n,r)=>r&&e(t[r-1],n)),ei=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),ti=()=>!b.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,`animate`);function ni(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o,keyframes:s}=e;if(!n||!(Xr.has(n)||ei.has(n)))return!1;let c=t?.owner?.current;if(!(c instanceof HTMLElement)&&!(c instanceof SVGElement))return!1;let{onUpdate:l,transformTemplate:u}=t.owner.getProps();return ti()&&(Xr.has(n)||ei.has(n)&&Qr(s))&&(n!==`transform`||!u)&&!l&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`&&!$r(e)}var ri=(e,t)=>t&&typeof e==`number`?t.transform(e):e,ii={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},ai=B.length,oi={},si=(e,t,n=ri(t,Wn[e]))=>(oi[e]||(oi[e]=(ii[e]||e)+`(`))+n+`)`,ci=(e,t)=>(typeof t==`number`?t:parseFloat(t))===+!!e.startsWith(`scale`);function li(e,t,n){let r=``;for(let i=0;i<ai;i++){let a=B[i],o=e[a];if(o===void 0)continue;let s=n&&(t[a]=ri(o,Gn[a]));ci(a,o)||(r+=si(a,o,s||void 0)+` `)}let i=e.pathRotation;return i&&(r+=si(`rotate`,i)),r=r.trim(),n?n(t,r):r||`none`}var ui=new WeakMap,di=200,fi=.001,pi=.1,mi=.001,hi=100,gi=100,_i=new Set([`linear`,`easeIn`,`easeOut`,`easeInOut`]),vi=e=>_i.has(e),yi=new WeakMap,bi=(e,t)=>{let n=yi.get(e);return n?.[0]!==t&&(n=[t,`linear(`+bn(Array(t+1)).map(t=>In(e(t))+` `+In(t*100)+`%`)+`)`],yi.set(e,n)),n[1]},xi=(e,t)=>Math.min(di,Math.max(2,Math.ceil((t-e)/10))),Si=(e,t)=>Math.abs(e-t)<=fi,Ci=(e,t)=>e-t,wi=(e,t,n)=>bn(Array(n+1)).map(n=>_t(e,t,n)),Ti=e=>e.motionValue.owner,Ei=e=>ui.get(e),Di=({state:e})=>e===`idle`||e===`finished`,Oi=(e,t)=>e.latestValues?e.latestValues[t]:e.getValue(t)?.get(),ki=({name:e,motionValue:t})=>e&&B.includes(e)&&t?.owner?.current instanceof HTMLElement&&ti()&&Pr();function Ai(e){let t=Ti(e),{onUpdate:n,transformTemplate:r}=t.getProps();return!e.isHandoff&&!n&&!e.hasOnUpdate&&!r&&e.type!==`inertia`&&(Oi(t,`transform`)||`none`)===`none`&&!Oi(t,`pathRotation`)&&!t.projection?.isProjecting()&&!$r(e)}var ji=class{constructor(e,t,n,r){this.element=e,this.update=t,this.makeDriver=n,this.animation=r}get js(){return this.driver||=this.makeDriver(this.update)}now(){return this.driver||this.makeDriver!==zt?this.js.now():ye.isProcessing?ye.timestamp:P.now()}start(e=!0){let t=Ei(this.element);!t||t.isJS?this.js.start(e):t.schedule(!1,!e)}stopJS(){this.driver?.stop()}stop(){this.stopJS();let e=Ei(this.element);e&&!e.isFinishing&&e.release(this.animation)}},Mi,Ni=class extends Ln{constructor(e){let t=Ti(e).current,{driver:n=zt}=e,r,i=Ai(e);e.driver=e=>new ji(t,e,n,r),super(e),r=this;let a=this.driver;a&&(a.animation=this),this.canAccelerate=i;let{stop:o}=this;this.stop=()=>{this.isAccelerated()&&this.sync(),o()}}offsets(){let{keyframes:e,times:t}=this.options;return t||(this.offsetsOf!==e&&(this.offsetsOf=e,this.cachedOffsets=bn(e)),this.cachedOffsets)}get group(){return Ei(Ti(this.options).current)}get js(){return this.driver?.js}stopJS(){this.driver?.stopJS()}get name(){return this.options.name}timing(){let{startTime:e,speed:t,totalDuration:n}=this,{delay:r=0,repeatType:i}=this.options;return this.holdTime===null?n===1/0?[e+r/t,this.resolvedDuration*(i===`loop`?1:2)/t||1]:[e+(r+n)/t,0]:[1/0,0]}isAccelerated(){let{group:e,state:t}=this;return e?.tracks.has(this)&&!e.isJS&&this.canAccelerate&&(t===`running`||t===`paused`)}liveValue(){return this.isAccelerated()?this.sampleAt(P.now()):void 0}tween(){let{keyframes:e,type:t,repeat:n,delay:r=0}=this.options,i=-1;if(n||t!==Cn||this.holdTime!==null)return;for(let t=1;t<e.length;t++)if(e[t]!==e[t-1]){if(i>=0)return;i=t-1}let{ease:a}=this.options;pe(a)&&(a=a[i]);let o=this.offsets(),s=e=>this.startTime+(r+o[e]*this.totalDuration)/this.speed;if(i>=0){let e=he(a)?Fr(a):vi(a)?Ir[a]:ve(a);return[s(i),s(i+1),typeof e==`string`||Si(e(0),0)&&Si(e(1),1)?e:void 0]}}boundaries(e,t){let{startTime:n,speed:r,resolvedDuration:i,options:a}=this,{delay:o=0,repeat:s=0,repeatDelay:c=0,repeatType:l,type:u}=a,d=(u||Cn)===Cn?this.offsets():[0,1],f=n+o/r,p=[];if(this.holdTime!==null||!(i>0))return p;for(let n=Math.max(0,Math.floor((e-f)*r/i));n<=s;n++){let a=f+n*i/r;if(a>t)break;for(let o of d){let s=a+(n%2&&l&&l!==`loop`?1-o:o)*(i-c)/r;s>e&&s<t&&p.push(s)}}return p}numberAt(e){return parseFloat(this.sampleAt(e,!0))}sync(){let e=P.now(),t=this.sampleAt(e,!0);this.options.motionValue.setWithVelocity(this.holdTime===null?this.sampleAt(e-10,!0):t,t,10)}play(){this.isStopped||((this.group||Ii(Ti(this.options))).tracks.add(this),super.play())}pause(){super.pause(),this.isAccelerated()&&this.group.schedule(!1)}complete(){super.complete();let{group:e}=this;e&&!e.isJS&&this.tick(P.now())}get time(){return this.isAccelerated()?A(y(0,this.totalDuration,this.at(P.now())-(this.options.delay||0))):super.time}set time(e){(Mi??=Object.getOwnPropertyDescriptor(Ln.prototype,`time`).set).call(this,e)}attachTimeline(e){return this.canAccelerate=!1,this.group?.demote(!0),super.attachTimeline(e)}},Pi,Fi=e=>{Pi||queueMicrotask(()=>{let e=Pi;Pi=void 0,e.forEach(e=>e())}),(Pi||=[]).push(e)};function Ii(e){let t=e.current,n=new Set,r=new Map,i={},a=[],o=new Map,s=[],c=!1,l=!1,u=!1,d=!1,f=-1/0,p,m=1/0,h,g=e=>{for(let t of n)if(t.name===e)return!0},_=(t,n)=>{let o={};for(let s of t===void 0?B:a){let a=r.get(s),c=t===void 0?Oi(e,s):a?a.sampleAt(n>t&&!a.timing()[1]?n:t):i[s];c!==void 0&&(o[s]=c)}return o},v=(e,t)=>{let n=``;for(let r in e){let i=e[r];t&&ci(r,i)||(n+=si(r,i)+` `)}return(t?n.trim():n)||`none`},y=(e,t)=>v(_(e,t)),b=(e=_())=>{t.style.transform=v(e,!0)},x=e=>{e.onfinish=e.oncancel=null,e.cancel()},S=(e=!0)=>{clearTimeout(p),m=1/0,h=void 0,e&&b(),s.forEach(({animation:e})=>x(e)),s=[]},C=(e,n)=>new Animation(new KeyframeEffect(t,e,n)),w=(e,t,n=1/0)=>{let r={animation:e,offset:t,end:n};e.startTime=P.now()+t,n<1/0&&(e.onfinish=()=>{r.isDone=!0,s.some(e=>e.end===1/0)&&(x(e),s=s.filter(e=>e!==r)),N.schedule(!1)}),e.oncancel=()=>s.includes(r)&&N.demote(),s.push(r)},T=(e,t,n)=>{let r=(t,n)=>Math.abs(e(n)-e(t)),i=r(t,n);for(;n-t>.01;){let e=(t+n)/2;r(t,e)>r(e,n)?n=e:t=e}return r(t,n)>i/2?[t,n]:[]},E=(e,t,n,r)=>{let i=xi(t,n);if(r.length*4>i)return;let a;for(let r of e){let e=r.numberAt(t),i=(r.numberAt((t+n)/2)-e)/(r.numberAt(n)-e);if(i===i){if(a===void 0)a=i;else if(!Si(i,a))return}}let o=wi(t,n,i).concat(r).sort(Ci),s=e=>D(t,n,e),c,l;for(let n of e){let e=n.numberAt(t),r=o.map(t=>n.numberAt(t)-e),i=r[r.length-1],a=r.some(e=>Math.abs(e)*fi>Math.abs(i))?0:i,s=r.map(e=>a?e/a:e);if(a&&!c)c=s,l=t=>(n.numberAt(t)-e)/a;else if(s.some((e,t)=>!Si(e,a&&c[t])))return}if(!c||c.every((e,t)=>Si(e,s(o[t]))))return`linear`;let u=[],d=(e,t=l(e))=>u.push(In(t)+` `+In(s(e)*100)+`%`);return c.forEach((e,t)=>{t&&Math.abs(e-c[t-1])>.2&&T(l,o[t-1],o[t]).forEach(e=>d(e)),d(o[t],e)}),`linear(`+u+`)`},O=(e,t,n,r)=>{let i=[t],a=[],o=n,s=t;for(let r of e){let e=r.tween();if(e?.[2]!==`linear`){let[i,c]=r.timing(),[l,u]=e||[t,c?n:i];o=Math.min(o,l),s=Math.max(s,u),a.push(r)}}o=Math.max(t,o),s=Math.min(n,s);let c=(e,t)=>a.every(n=>!(Math.abs(n.numberAt((e+t)/2)-(n.numberAt(e)+n.numberAt(t))/2)>(n.name.startsWith(`scale`)?mi:pi))),l=(t,n,r)=>{if(n-t<1||c(t,n))i.push(n);else if(r<4)l(t,(t+n)/2,r+1),l((t+n)/2,n,r+1);else{for(let r of e)i.push(...T(e=>r.numberAt(e),t,n));i.push(n)}},u=s>o?wi(o,s,Math.ceil((s-o)/100)):[];u.push(n);for(let e of r)u.push(e,Math.min(e+.01,n));let d=t;for(let e of u.sort(Ci))e>d&&l(d,e,0),d=e;return i.sort(Ci)},k=e=>{let t;for(let n of e){let e=n.tween();if(!e||t&&(Math.abs(e[0]-t[0])>1||Math.abs(e[1]-t[1])>1))return;t=[e[0],e[1],!t||e[2]===t[2]?e[2]:void 0]}return t},A=(e,t,n,r,i={fill:`both`},a)=>{let o=r?[]:e.flatMap(e=>e.boundaries(t,n)),s=r||E(e,t,n,o),c=s?[t,n]:O(e,t,n,o),l=c.map(e=>y(e,a)),u={transform:l};return s||(u.offset=c.map(e=>D(t,n,e))),l.every(e=>e===l[0])&&(b(_(t,a)),u=null),C(u,{...i,duration:n-t,easing:s||`linear`})},ee=e=>{let t=P.now()+e;t<m&&(clearTimeout(p),m=t,p=setTimeout(()=>{m=1/0,N.schedule(!1)},e))},te=t=>{let c=t,l=0,u=0,d=[],f=[],p=new Set;r.clear(),o=new Map;for(let e of n){r.set(e.name,e);let[n,i]=e.timing(),a=n===1/0;if(o.set(e,[e.at(t),e.speed,a]),!a){if(e.speed<0)return;if(i){if(l){let e=(n-u)/i;if(Math.abs(i-l)>1||Math.abs(e-Math.round(e))*l>1)return}else l=i,u=n;f.push(e)}else p.add(n);d.push(e),c=Math.max(c,n)}}i={},a=B.filter(t=>{if(r.has(t))return!0;let n=i[t]=Oi(e,t);return n!==void 0&&!ci(t,n)}),S(!1);let m=!l&&k(d);try{if(c>t){let e;if(m&&m[1]>t){let[n,r,i]=m;if(n-t>gi)return d.forEach(e=>e.sync()),ee(h=n-t-gi),!0;e=typeof i==`string`?i:i?bi(i,xi(n,r)):E(d,n,r,[]),e&&w(A(d,n,r,e,{fill:`both`,endDelay:c-r}),n-t,c-n)}e||w(A(d,t,c),0,c-t),p.forEach(e=>e<c-1&&w(C(null,{duration:e-t}),0,e-t))}if(l){let e=u+Math.floor((c-u)/l)*l;w(A(f,e,e+l,void 0,{iterations:1/0,iterationStart:(c-e)/l,fill:`forwards`},c),c-t)}}catch{return}return s.length||S(),!0},ne=(e,t)=>{let r,i=0;for(let t of n){let n=o.get(t);if(!n)return!1;let[a,c,l]=n,u=t.at(e),d=t.timing()[0]===1/0;if(l){if(d&&(u===a||!s.length))continue;return!1}let f=(u-a)/c,p=d?0:t.speed/c;if(r===void 0)r=f,i=p;else if(Math.abs(f-r)>1||p!==i)return!1}if(r===void 0)return!0;if(!s.length){if(h===void 0||t&&i)return!1;if(i){let e=(h-r)/i;if(e<1)return!1;ee(e)}return!0}for(let{offset:e,end:n,isDone:i}of s){let a=r-e;if(n<1/0&&(i?a<n-1:a<0&&(t||e<=0)||a>=n))return!1}for(let{animation:t,offset:n,isDone:a}of s){if(a)continue;let o=r-n;i&&t.updatePlaybackRate&&t.playState===`running`&&Math.abs(Number(t.currentTime)-o)<20?t.playbackRate!==i&&t.updatePlaybackRate(i):i?(t.playbackRate!==i&&(t.playbackRate=i),t.startTime=e-o/i):(t.startTime=null,t.currentTime=o)}return!0},j=()=>!n.size&&(u=!0,Ei(t)===N&&ui.delete(t),N.isJS||S(),!0),M=()=>{let t=P.now();if(N.isJS||(N.isFinishing=!0,n.forEach(n=>{let[r,a]=n.timing();n.state===`running`&&n.speed>0&&!a&&r<=t+1&&(n.complete(),i[n.name]=Oi(e,n.name),o.has(n)||(c=!0))}),N.isFinishing=!1),l=!1,u||(n.forEach(e=>Di(e)&&n.delete(e)),j()))return;for(let e of n)if(!e.canAccelerate)return N.demote(!0);N.isJS&&(N.isJS=!1,c=!0,n.forEach(e=>e.stopJS()));let r=c,a=d;if(c=d=!1,r||!ne(t,a)){if(a){if(t-f<hi)return N.demote();f=t}if(!te(t))return N.demote()}else if(h!==void 0&&!a)return;n.forEach(e=>e.timing()[0]===1/0&&e.sync())},N={tracks:n,isJS:!1,isFinishing:!1,schedule(e,t){u||(c||=e,d||=!!t,l||(l=!0,ye.isProcessing?R.render(M,!1,!0):Fi(M)))},release(e){Di(e)&&n.delete(e),j()||N.schedule(!0)},check(){if(!N.isJS){for(let t in i)if(Oi(e,t)!==i[t]&&!g(t))return N.schedule(!0,!0)}},demote(e){if(!(N.isJS||u))return n.forEach(t=>{t.isAccelerated()&&t.sync(),e||(t.canAccelerate=!1)}),N.isJS=!0,o=new Map,S(),n.forEach(e=>e.state===`running`&&e.js?.start()),!0}};return ui.set(t,N),N}var Li=class extends Pn{constructor(e){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=P.now();let{keyframes:t,name:n,motionValue:r,element:i}=e,a=e;a.autoplay??=!0,a.delay??=0,a.type??=`keyframes`,a.repeat??=0,a.repeatDelay??=0,a.repeatType??=`loop`;let o=i?.KeyframeResolver||Or;this.keyframeResolver=new o(t,(e,t,n)=>this.onKeyframesResolved(e,t,a,!n),n,r,i),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,n,r){this.keyframeResolver=void 0;let{name:i,type:a,velocity:o,delay:s,isHandoff:c,onUpdate:l}=n;this.resolvedAt=P.now();let u=Jr(e,i,a,o);u||((b.instantAnimations||!s)&&l?.(Dn(e,n,t)),e[0]=e[e.length-1],Yr(n),n.repeat=0);let{onComplete:d}=n;n.finalKeyframe=t,n.keyframes=e,n.onComplete=()=>{d?.(),this.notifyFinished()};let f=u&&!c&&ni(n),p=!f&&ki(n);r&&(f||p||this.resolvedAt!==this.createdAt)&&(n.startTime??=jn(this.createdAt,this.resolvedAt));let m;if(f){n.element=n.motionValue?.owner?.current;try{m=new Gr(n)}catch{m=new Ln(n)}}else m=p?new Ni(n):new Ln(n);this.pendingTimeline&&=(this.stopTimeline=m.attachTimeline(this.pendingTimeline),void 0),this._animation=m}get finished(){return this._animation?this._animation.finished:super.finished}then(e,t){return this.finished.finally(e).then(()=>{})}liveValue(){return this._animation?.liveValue?.()}get animation(){return this._animation||(this.keyframeResolver?.resume(),Er()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation?.cancel(),this.keyframeResolver?.cancel()}},Ri=class{constructor(e){this.stop=()=>{for(let e of this.animations)e.stop()},this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll(`speed`)}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return zi(this.animations,`duration`)}get iterationDuration(){return zi(this.animations,`iterationDuration`)}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function zi(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var Bi=class extends Ri{then(e,t){return this.finished.finally(e).then(()=>{})}};function Vi(e,t,n,r=0,i=1){let a=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*r;return typeof n==`function`?n(a,o):i===1?a*r:s-a*r}var Hi=30,Ui=e=>!isNaN(parseFloat(e)),Wi={current:void 0},Gi=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{let t=P.now();if(this.updatedAt!==t&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(this.dirty(),this.dependents))for(let e of this.dependents)e.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=P.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Ui(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){var n;return e===`change`?this.onChangeSubscribe(t):((n=this.events)[e]||(n[e]=new O)).add(t)}onChangeSubscribe(e){let{events:t}=this;return!t.change&&!this.changeSubscriber?this.changeSubscriber=e:(t.change||(t.change=new O,t.change.add(this.changeSubscriber),this.changeSubscriber=void 0),t.change.add(e)),()=>{this.changeSubscriber===e?this.changeSubscriber=void 0:t.change?.remove(e),this.stopIfUnobserved()}}stopIfUnobserved(){R.read(()=>{!this.changeSubscriber&&!this.events.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=P.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events.change?.notify(e)}addDependent(e){(this.dependents||=new Set).add(e)}removeDependent(e){this.dependents?.delete(e)}get(){Wi.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=P.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Hi)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Hi);return ee(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Ki(e,t){return new Gi(e,t)}function qi(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function Ji(e,t){let n=e?.[t]??e?.default??e;return n===e?n:qi(n,e)}var Yi={type:`spring`,stiffness:500,damping:25,restSpeed:10},Xi=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Zi={type:`keyframes`,duration:.8},Qi={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},$i=(e,{keyframes:t})=>t.length>2?Zi:V.has(e)?e.startsWith(`scale`)?Xi(t[1]):Yi:Qi,ea=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`,`out`,`mixer`]);function ta(e){for(let t in e)if(!ea.has(t))return!0;return!1}var na=(e,t,n,r={},i,a)=>o=>{let s=Ji(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=k(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i,hasOnUpdate:!!s.onUpdate};ta(s)||Object.assign(u,$i(e,u)),u.duration&&=k(u.duration),u.repeatDelay&&=k(u.repeatDelay),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(Yr(u),u.delay===0&&(d=!0)),(b.instantAnimations||b.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(d=!0,Yr(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,d&&!a&&t.get()!==void 0){let e=Dn(u.keyframes,s);if(e!==void 0){R.update(()=>{u.onUpdate(e),u.onComplete()});return}}return s.isSync?new Ln(u):new Li(u)},ra=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function ia(e){let t=ra.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function aa(e,t,n=1){let[r,i]=ia(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return x(e)?parseFloat(e):e}return Ee(i)?aa(i,t,n+1):i}function oa(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function sa(e,t,n,r){let i=t=>typeof t==`function`?t(n===void 0?e.custom:n,...oa(r)):t;return t=i(t),typeof t==`string`&&(t=e.variants&&e.variants[t]),i(t)}function ca(e,t,n){return sa(e.getProps(),t,n,e)}var la=(e,t)=>t===`exit`?e.presenceContext?.custom:void 0,ua=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...B]),da=e=>Array.isArray(e);function fa(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Ki(n))}function pa(e){return da(e)?e[e.length-1]||0:e}function ma(e,t){let{transitionEnd:n={},transition:r={},...i}=ca(e,t)||{};i={...i,...n};for(let t in i)fa(e,t,pa(i[t]))}var H=e=>!!(e&&e.getVelocity);function ha(e){return!!(H(e)&&e.add)}function ga(e,t){let n=e.getValue(`willChange`);if(ha(n))return n.add(t);if(!n&&b.WillChange){let n=new b.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}var _a=`data-framer-appear-id`;function va(e){return e.props[_a]}var ya=typeof window<`u`;function ba({protectedKeys:e,needsAnimating:t},n){let r=n in e&&!t[n];return t[n]=!1,r}function xa(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?qi(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f=i&&e.animationState?.getState()[i],p=a?.path;p&&(p.animateValues?p.animateValues(t=>e.getValue(t,e.latestValues[t]??0),s,a,n,d):p.animateVisualElement?.(e,s,a,n,d));for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||f&&ba(f,t))continue;let o={delay:n,...Ji(f?.out[t]||a||{},t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){R.update(()=>r.set(i));continue}let p=!1;if(ya&&window.MotionHandoffAnimation){let n=va(e);if(n){let e=window.MotionHandoffAnimation(n,t,R);e!==null&&(o.startTime=e,p=!0)}}ga(e,t);let m=l??e.shouldReduceMotion;r.run(na(t,r,i,m&&ua.has(t)?{type:!1}:o,e,p));let h=r.animation;h&&d.push(h)}if(o){let t=()=>R.update(()=>{o&&ma(e,o)});d.length?Promise.all(d).then(t):t()}return d}function Sa(e,t,n={}){let r=ca(e,t,la(e,n.type)),i=n.transitionOverride||(r?.transition??(e.getDefaultTransition()||{})),a=()=>Promise.all(r?xa(e,r,n):[]),o=(r=0)=>{let{variantChildren:a}=e,{delayChildren:o=0,staggerChildren:s,staggerDirection:c}=i,l=[];return a?.forEach(e=>{e.notify(`AnimationStart`,t),l.push(Sa(e,t,{...n,delay:r+(typeof o==`function`?0:o)+Vi(a,e,o,s,c)}).then(()=>e.notify(`AnimationComplete`,t)))}),Promise.all(l)},{when:s}=i;return s?s===`beforeChildren`?a().then(()=>o()):o().then(a):Promise.all([a(),o(n.delay)])}function Ca(e,t,n={}){return e.notify(`AnimationStart`,t),(Array.isArray(t)?Promise.all(t.map(t=>Sa(e,t,n))):typeof t==`string`?Sa(e,t,n):Promise.all(xa(e,ca(e,t,n.custom),n))).then(()=>{e.notify(`AnimationComplete`,t)})}var wa={test:e=>e===`auto`,parse:e=>e},Ta=e=>t=>t.test(e),Ea=[ke,F,Ge,We,qe,Ke,wa],Da=e=>Ea.find(Ta(e));function Oa(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||C(e)}var ka=new Set([`auto`,`none`,`0`]);function Aa(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!ka.has(t)&&ot(t)&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]!==i&&(e[r]=Qn(n,i))}var ja=class extends Or{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let t=0;t<e.length;t++)if(Oe(t?e[t]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),Ee(r))){let i=aa(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!ua.has(n)||e.length!==2)return;let[r,i]=e;if(typeof r==`number`&&typeof i==`number`)return;let a=Da(r),o=Da(i);if(Oe(r)!==Oe(i)&&yr[n])this.needsMeasurement=!0;else if(a!==o){if(dr(a)&&dr(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else yr[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||Oa(e[t]))&&n.push(t);n.length&&Aa(e,n,t)}measure(){let{element:e,name:t}=this;return yr[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}},Ma=[];function Na(e){Pa(e),Ma.unshift(e)}function Pa(e){v(Ma,e)}function Fa(e){return Ma.find(t=>t.test(e))}function Ia(e,t,n={},r){let i=[],{velocity:a,path:o}=n,s=n.reduceMotion??r?.shouldReduceMotion;o?.animateValues&&r&&(t={...t},o.animateValues(e,t,n,0,i));for(let o in t){if(o===`transition`||o===`transitionEnd`)continue;let c=t[o];if(c===void 0)continue;let l=e(o),u=l.get();u!==void 0&&!l.isAnimating()&&!Array.isArray(c)&&c===u&&!a?R.update(()=>l.set(c)):(l.run(na(o,l,c,s&&ua.has(o)?{type:!1}:n,r)),l.animation&&i.push(l.animation))}let{transitionEnd:c}=t;if(c){let t=()=>R.update(()=>{for(let t in c)e(t).set(c[t])});i.length?Promise.all(i).then(t):t()}return i}function La(e,t,n,r,i){let a,o=!1,s=Ia(r=>{let s=a?.[r]??e.get(t,r);if(!s){let c;if(!i){let i=n[r];c=Ra(i)??e.read(t,r,i)}s=Ki(c,{owner:i}),o?e(t,{[r]:s}):(a||={})[r]=s}return s},n,r,i);return o=!0,a&&e(t,a),s}function Ra(e){let t=Array.isArray(e)?e[0]:void 0;return t===null?void 0:t}function za(e){return S(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}function Ba(e){return S(e)&&`ownerSVGElement`in e}var U={};function Va(e){return U.current?.add(e),e}var Ha=e=>U.current?U.current.bind(e):e;function Ua(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=t?t.current:U.current?.root||document,i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var Wa=class{constructor(e=R.render){this.step=e,this.values=new Map,this.pending=[],this.numPending=0,this.flush=()=>{let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}}set(e,t,n,r){if(this.values.get(e)?.onRemove(),r)for(let e of this.values.values())e.value===r&&(n=e.render);let i=()=>n&&this.schedule(n);t.get()!==void 0&&i();let a=t.on(`change`,i),o=()=>{a(),n&&!r&&this.cancel(n),this.values.get(e)?.onRemove===o&&this.values.delete(e)};return this.values.set(e,{value:t,render:r?void 0:n,onRemove:o}),o}get(e){return this.values.get(e)?.value}release(){let e=new Map;return this.values.forEach((t,n)=>{e.set(n,t.value),t.onRemove()}),this.transformKeys=this.transformValues=void 0,e}schedule(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;n||this.step(this.flush),t[this.numPending++]=e}cancel(e){let{pending:t}=this;for(let n=0;n<this.numPending;n++)if(t[n]===e){t[n]=t[--this.numPending];return}}};function Ga(e,{step:t,...n}={}){let r=new WeakMap;return Object.assign((n,i)=>{let a=r.get(n)??new Wa(t);r.set(n,a);let o=[];for(let t in i){let r=e(n,a,t,i[t]);o.push(r)}return()=>{for(let e of o)e()}},n,{get:(e,t)=>r.get(e)?.get(t),flush:e=>r.get(e)?.flush(),state:e=>r.get(e)})}function Ka(e){let t=``,{transformKeys:n=[],transformValues:r={}}=e;for(let e=0;e<n.length;e++){let i=n[e],a=r[i].getCurrent();a!==void 0&&(ci(i,a)||(t+=(t&&` `)+si(i,a)))}let i=e.get(`pathRotation`)?.get();return i&&(t+=(t&&` `)+si(`rotate`,i)),t||`none`}var qa=new Set([`originX`,`originY`,`originZ`]),Ja=(e,t)=>ri(e.get(t)?.get(),Gn[t]),Ya=(e,t,n,r)=>{let i,a;if(V.has(n)){if(n!==`pathRotation`){let e=t.transformKeys??=[];(t.transformValues??={})[n]=r,e.includes(n)||(e.push(n),e.sort((e,t)=>B.indexOf(e)-B.indexOf(t)))}t.get(`transform`)||(!za(e)&&!t.get(`transformBox`)&&Ya(e,t,`transformBox`,new Gi(`fill-box`)),t.set(`transform`,new Gi(`none`),()=>{ui.get(e)?.check(),e.style.transform=Ka(t)})),a=t.get(`transform`)}else qa.has(n)?(t.get(`transformOrigin`)||t.set(`transformOrigin`,new Gi(``),()=>{let n=Ja(t,`originX`)??`50%`,r=Ja(t,`originY`)??`50%`,i=Ja(t,`originZ`)??0;e.style.transformOrigin=`${n} ${r} ${i}`}),a=t.get(`transformOrigin`)):i=kr(n)?()=>{e.style.setProperty(n,r.getCurrent())}:()=>{e.style[n]=ri(r.getCurrent(),Gn[n])};return t.set(n,r,i,a)},Xa=e=>za(e)||Ba(e),Za=(e,t)=>{if(V.has(t))return ur(e,t);let n=getComputedStyle(e),r=kr(t)?n.getPropertyValue(t):n[t];return typeof r==`string`&&r.trim()||0},Qa=Ga(Ya,{test:Xa,read:Za});function $a(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}function eo(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(V.has(e))o=!0;else if(we(e))i[e]=n;else{let t=ri(n,Gn[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=li(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}var to={offset:`stroke-dashoffset`,array:`stroke-dasharray`},no={offset:`strokeDashoffset`,array:`strokeDasharray`};function ro(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?to:no;e[a.offset]=`${-r}`,e[a.array]=`${t} ${n}`}var io=[`transform`,`opacity`,`clipPath`,`filter`,`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function ao(e,{attrX:t,attrY:n,attrScale:r,pathLength:i,pathSpacing:a=1,pathOffset:o=0,...s},c,l,u){if(eo(e,s,l),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:d,style:f}=e;for(let e of io)d[e]!==void 0&&(f[e]=d[e],delete d[e]);(f.transform||d.transformOrigin)&&(f.transformOrigin=d.transformOrigin??`50% 50%`,delete d.transformOrigin),f.transform&&(f.transformBox=u?.transformBox??`fill-box`,delete d.transformBox),t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),r!==void 0&&(d.scale=r),i!==void 0&&ro(d,i,a,o,!1)}function oo(e,t){if(!(t in e))return!1;let n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),t)||Object.getOwnPropertyDescriptor(e,t);return n&&typeof n.set==`function`}var so=(e,t,n,r,i=n)=>{let a=oo(e,i);!a&&(i.startsWith(`data`)||i.startsWith(`aria`))&&(i=$a(i));let o=Gn[n]||Gn[i],s=a?()=>{e[i]=ri(r.get(),Gn[n])}:()=>{let t=ri(r.get(),o);t==null?e.removeAttribute(i):e.setAttribute(i,String(t))};return t.set(n,r,s)};function co(e,t,n,r){return R.render(()=>e.setAttribute(`pathLength`,`1`)),n===`pathOffset`?t.set(n,r,()=>{let t=r.get();e.setAttribute(`stroke-dashoffset`,`${-t}`)}):(t.get(`stroke-dasharray`)||t.set(`stroke-dasharray`,new Gi(`1 1`),()=>{let n=t.get(`pathLength`)?.get()??1,r=t.get(`pathSpacing`)?.get();e.setAttribute(`stroke-dasharray`,`${n} ${r??1-Number(n)}`)}),t.set(n,r,void 0,t.get(`stroke-dasharray`)))}var lo=Ga((e,t,n,r)=>n.startsWith(`path`)&&!V.has(n)?co(e,t,n,r):n.startsWith(`attr`)?so(e,t,n,r,uo(n)):n===`d`?t.set(n,r,()=>{let t=r.get()?.replace(/path\(|["')]/g,``);t===void 0?e.removeAttribute(n):e.setAttribute(n,t)}):(V.has(n)||qa.has(n)||kr(n)||n in e.style?Ya:so)(e,t,n,r),{test:Ba,read:(e,t)=>V.has(t)?Gn[t]?.default||0:kr(t)||io.includes(t)?Za(e,t)||e.getAttribute($a(t))||0:(t=uo(t),e.getAttribute($a(t))??e.getAttribute(t)??void 0)});function uo(e){return e.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function fo({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function po(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function mo(e,t){return fo(po(e.getBoundingClientRect(),t))}var ho={},go=e=>Ba(e)?lo:Qa,_o=class{constructor(e,t){this.effect=e,this.current=t,this.KeyframeResolver=ja}getValue(e){return this.effect.get(this.current,e)}readValue(e,t){return this.effect.read(this.current,e,t)}render(){this.effect.flush(this.current)}measureViewportBox(){return mo(this.current)}getProps(){return ho}};function vo(e,t,n,r){if(U.current?.track(e),r)return Ia(e=>r.getValue(e,null),t,n,r);let i=go(e);return La(i,e,t,n,new _o(i,e))}var yo=Ga((e,t,n,r)=>t.set(n,r,()=>{e[n]=r.get()}),{test:e=>S(e),read:(e,t)=>{let n=e[t];return typeof n==`string`||typeof n==`number`?n:void 0}}),{schedule:bo,cancel:xo}=Lt(queueMicrotask,!1);function So(e,t,n){let r=H(e)?e:Ki(e);return r.run(na(``,r,t,n)),r.animation}var Co={};function wo(e){return H(e)?e.get():e}var To=e=>typeof e==`number`?e:parseFloat(e),Eo=()=>({min:0,max:0}),Do=()=>({x:Eo(),y:Eo()});function Oo(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var ko={current:void 0},Ao=new WeakMap;function jo(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function Mo(e){return typeof e==`string`||Array.isArray(e)}var No=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`whilePinch`,`exit`],Po=[`initial`].concat(No);function Fo(e){if(jo(e.animate))return!0;for(let t=0;t<Po.length;t++)if(Mo(e[Po[t]]))return!0;return!1}function Io(e){return!!(Fo(e)||e.variants)}function Lo(e,t,n){for(let r in t){let i=t[r],a=n[r];if(H(i))e.addValue(r,i);else if(H(a))e.addValue(r,Ki(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,Ki(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var Ro={current:null},zo={current:!1},Bo=typeof window<`u`;function Vo(){if(zo.current=!0,Bo){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>Ro.current=e.matches;e.addEventListener(`change`,t),t()}else Ro.current=!1}}var Ho=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],Uo={};function Wo(e){Uo=e}function Go(){return Uo}var Ko=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Or,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=P.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,R.render(this.render,!1,!0))};let{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=Fo(t),this.isVariantNode=Io(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];c[e]!==void 0&&H(t)&&t.set(c[e])}}mount(e){let t=this.presenceContext;if(this.hasBeenMounted&&t?.isPresent!==!1&&!t?.keepValuesOnRemount)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];if(this.current=e,Ao.set(e,this),this.projection?.instance||this.projection?.mount(e),this.isVariantNode&&!this.isControllingVariants){let e=this;do e=e.props.inherit!==!1&&e.parent;while(e&&!e.isVariantNode);if(e){let{variantChildren:t}=e;t.add(this),this.removeFromVariantTree=()=>t.delete(this)}}this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),this.reducedMotionConfig===`never`?this.shouldReduceMotion=!1:this.reducedMotionConfig===`always`?this.shouldReduceMotion=!0:(zo.current||Vo(),this.shouldReduceMotion=Ro.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection?.unmount(),z(this.notifyUpdate),z(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree?.(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),(this.enteringChildren||=new Set).add(e)}removeChild(e){this.children.delete(e),this.enteringChildren?.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.get(e)?.(),t.accelerate&&Xr.has(e)&&this.current instanceof HTMLElement){let{factory:n,keyframes:r,times:i,ease:a,duration:o}=t.accelerate,s=new Vr({element:this.current,name:e,keyframes:r,times:i,ease:a,duration:k(o)}),c=n(s);this.valueSubscriptions.set(e,()=>{c(),s.cancel()});return}let n=V.has(e);n&&this.onBindTransform&&this.onBindTransform();let r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&R.preRender(this.notifyUpdate),n&&(this.projection&&(this.projection.isTransformDirty=!0),ui.get(this.current)?.check()),this.scheduleRender()}),i;typeof window<`u`&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i?.()})}sortNodePosition(e){return!this.current||!e.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in Uo){let t=Uo[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Do()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){let{transformTemplate:n,onUpdate:r}=this.props;(e.transformTemplate||n)&&this.scheduleRender(),(e.transformTemplate&&!n||e.onUpdate&&!r)&&ui.get(this.current)?.demote(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<Ho.length;t++){let n=Ho[t];this.propEventSubscriptions[n]?.(),delete this.propEventSubscriptions[n];let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=Lo(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue?.()}getProps(){return this.props}getVariant(e){return this.props.variants?.[e]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}addValue(e,t){let n=this.values.get(e);if(t!==n){n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t);let r=t.get();r!==void 0&&(this.latestValues[e]=r)}}removeValue(e){this.values.delete(e),this.valueSubscriptions.get(e)?.(),this.valueSubscriptions.delete(e),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){let n=this.props.values?.[e];return n||(n=this.values.get(e),n===void 0&&t!==void 0&&(n=Ki(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n)}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(x(n)||C(n))?n=parseFloat(n):typeof n!=`number`&&!L.test(n)&&L.test(t)&&(n=Qn(e,t)),this.setBaseTarget(e,H(n)?n.get():n)),H(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}on(e,t){return(this.events[e]||(this.events[e]=new O)).add(t)}notify(e,...t){this.events[e]?.notify(...t)}scheduleRenderMicrotask(){bo.render(this.render)}},qo=class extends Ko{constructor(){super(...arguments),this.KeyframeResolver=ja}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;H(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}};function Jo(e,{style:t,vars:n},r,i){let a=e.style,o;for(o in t)a[o]=t[o];for(o in i?.applyProjectionStyles(a,r),n)a.setProperty(o,n[o])}function Yo(e,{layout:t,layoutId:n}){return V.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!Co[e]||e===`opacity`)}function Xo(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(H(r[t])||i&&H(i[t])||Yo(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}function Zo(e){return window.getComputedStyle(e)}var Qo=class extends qo{constructor(){super(...arguments),this.type=`html`,this.renderInstance=Jo}mount(e){super.mount(e)}readValueFromInstance(e,t){if(V.has(t))return this.projection?.isProjecting?cr(t):ur(e,t);{let n=Zo(e),r=(we(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return mo(e,t)}build(e,t,n){eo(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return Xo(e,t,n)}},$o=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1;function es(e){return{point:{x:e.pageX,y:e.pageY}}}var ts=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function ns(e){return ts.has(e.tagName)||e.isContentEditable===!0}var rs={x:!1,y:!1};function is(){return rs.x||rs.y}function as(e,t){let n=Ua(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},Va(()=>r.abort())]}function os(e){return!(e.pointerType===`touch`||is())}function ss(e,t,n={}){t=Ha(t);let[r,i,a]=as(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{e.pointerType!==`touch`&&(n?r=!0:s(e))};e.addEventListener(`pointerenter`,n=>{if(!os(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var cs=(e,t)=>t?e===t||cs(e,t.parentElement):!1,ls=new WeakSet;function us(e){return t=>{t.key===`Enter`&&e(t)}}function ds(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var fs=(e,t)=>{let n=!1,r=us(()=>{n||ls.has(e)||(n=!0,ds(e,`down`))}),i=us(()=>{n&&(n=!1,ds(e,`up`))});e.addEventListener(`keydown`,r,t),e.addEventListener(`keyup`,i,t),e.addEventListener(`blur`,()=>{e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),n&&ds(e,`cancel`)},{...t,once:!0})};function ps(e){return $o(e)&&!is()}var ms=new WeakSet,hs=100,gs=8,_s=(e,t,n)=>Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)>n,vs=e=>e.preventDefault();function ys(e,t,n={}){t=Ha(t);let[r,i,a]=as(e,n),o=new WeakMap,s=e=>{let r=e.currentTarget;if(!ps(e)||ms.has(e))return;n.stopPropagation&&ms.add(e);let{count:a=1,countTimeout:s=.3,hold:c=0,repeat:l}=n,u=P.now(),d=k(c),f=k(s),p=o.get(r);p?.expire(_s(p.event,e,hs))?p=void 0:p&&(z(p.expire),o.delete(r));let m=p?p.count+1:1,h=m>=a,g=h&&(c||l),_=!c,v=0,y;if(ls.add(r),p)y=p.handlers;else{let n=t(r,e);y=typeof n==`function`?{onComplete:n}:n||{}}h&&_&&y.onActive?.();let b=k(l),x=d||b,S=u+x,C=!0,w=()=>{if(i.signal.aborted)return z(w);let e=Math.min(1-(S-P.now())/x,1);C&&e<1&&(e=0),C=!1,y.onHold?.(e),e<1||(_?y.onRepeat?.(++v):(_=!0,y.onActive?.()),l?(C=!0,S+=x=b):z(w))},T={...i,capture:!0},E=(t,n)=>{if($o(t)){if(window.removeEventListener(`pointerup`,D,T),window.removeEventListener(`pointercancel`,O,T),window.removeEventListener(`pointermove`,A,T),r.removeEventListener(`contextmenu`,vs),z(w),ls.delete(r),is()&&(n=!1),n&&!h){let n=P.now(),a=e=>{let s=i.signal.aborted;if(s||e===!0||P.now()-n>f)return z(a),o.delete(r),s||y.onComplete?.(t,{success:!1}),!0};o.set(r,{count:m,event:e,handlers:y,expire:a}),R.update(a,!0)}else y.onComplete?.(t,{success:n&&_})}},D=e=>{E(e,r===window||r===document||n.useGlobalTarget||cs(r,e.target))},O=e=>{E(e,!1)},A=t=>{$o(t)&&((l||!_)&&_s(e,t,gs)||a>1&&is())&&O(t)};window.addEventListener(`pointerup`,D,T),window.addEventListener(`pointercancel`,O,T),(g||a>1)&&window.addEventListener(`pointermove`,A,T),g&&(R.update(w,!0),r.addEventListener(`contextmenu`,vs,{...i,passive:!1}))};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,s,i),za(e)&&(e.addEventListener(`focus`,()=>fs(e,i),i),!ns(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}function bs(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=vn(e[1+n],e[2+n],e[3+n]);return t?i(r):i}var xs=new Set,Ss=({timestamp:e})=>{xs.forEach(t=>t.tick(e))},Cs=class extends Pn{constructor(e){super(),this.state=`idle`,this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.factory=e.type,this.generator=this.factory(e);let{driver:t}=e;t&&(this.driver=t(e=>this.tick(e))),this.startTime=this.now(),this.state=`running`,this.driver?this.driver.start():(xs.size||R.update(Ss,!0),xs.add(this))}setTarget(e,t){this.nextTarget=e,this.nextVelocity=t,this.hasNextTarget=!0}retarget(e,t){let{options:n,generator:r}=this;n.keyframes=e,n.velocity=t,this.startTime=this.now(),this.currentTime=0,r.retarget?r.retarget(e,t):this.generator=this.factory(n)}tick(e){let{options:t,hasNextTarget:n}=this,{delay:r=0,onUpdate:i,onPlay:a}=t;this.started||(this.startTime=jn(this.startTime,e));let o=Math.round(e-this.startTime)-r,s=this.currentTime=Math.max(0,o),c=this.generator.next(s),l=o<0?t.keyframes[0]:c.value;if(n){this.hasNextTarget=!1;let{keyframes:e}=t;e[0]=l,e[1]=this.nextTarget,this.retarget(e,this.nextVelocity??this.getGeneratorVelocity())}(n||!this.started)&&(this.started=!0,a?.()),this.state===`running`&&(i?.(l),c.done&&o>=0&&!n&&!this.hasNextTarget&&this.state===`running`&&(this.notifyFinished(),this.teardown(),this.state=`finished`,t.onComplete?.()))}getGeneratorVelocity(){return En(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():P.now()}teardown(){this.state=`idle`,this.driver?this.driver.stop():(xs.delete(this),xs.size||z(Ss))}};function ws(e,t,n){let r=e.get(),i=null,a,o=typeof r==`string`?r.replace(/[\d.-]/g,``):void 0,s=e=>a(o?e+o:e),c=()=>e.events.animationStart?.notify(),l=()=>{i&&=(i.stop(),null),e.animation=void 0};if(e.attach((t,r)=>{a=r;let o=To(t);if(i?.state===`running`){i.setTarget(o,n.velocity);return}let u=To(e.get()),d=i?i.getGeneratorVelocity():e.getVelocity();if(l(),u===o)return;let f=i=new Cs({keyframes:[u,o],velocity:d,restDelta:.001,restSpeed:.01,...n,onUpdate:s,onPlay:c});e.animation=f,f.then(()=>{i===f&&(i=null,e.animation=void 0,e.events.animationComplete?.notify())})},l),H(t)){let r=n.skipInitialAnimation===!0,i=t=>{r?(r=!1,e.jump(Ts(t,o),!1)):e.set(Ts(t,o))},a=t.on(`change`,i),s=t.get();To(s)-To(e.get())&&i(s);let c=e.on(`destroy`,a);return()=>{a(),c(),l()}}return l}function Ts(e,t){return t?e+t:e}function Es(e,t,n){return ws(e,t,{...n,type:hn})}var Ds=class{constructor(e){this.isMounted=!1,this.node=e}update(){}},Os=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]),ks=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function As(e,t,n,r){Jo(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(Os.has(n)?n:$a(n),t.attrs[n])}function js(e,t,n){let r=Xo(e,t,n);for(let n in e)if(n!==`children`&&(H(e[n])||H(t[n]))){let t=B.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var Ms=class extends qo{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=Do}getBaseTargetFromProps(e,t){return V.has(t)?super.getBaseTargetFromProps(e,t)??cr(t):e[t]}getDefaultValue(e){return V.has(e)?this.latestValues[e]??cr(e):void 0}readValueFromInstance(e,t){if(V.has(t)){let e=qn(t);return e&&e.default||0}if(io.includes(t)){let n=getComputedStyle(e)[t];if(typeof n==`string`&&n)return n.trim()}return t=Os.has(t)?t:$a(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return js(e,t,n)}build(e,t,n){ao(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,r){As(e,t,n,r)}mount(e){this.isSVGTag=ks(e.tagName),super.mount(e)}};function Ns(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var Ps=[...No].reverse(),Fs=e=>e?.out===!0?e:e?.out;function Is(e){let t=t=>Promise.all(t.map(({animation:t,options:n})=>Ca(e,t,n))),n=Rs(),r=!0,i=!1;function a(a){let{props:o,parent:s,manuallyAnimateOnMount:c}=e,{initial:l}=o,u=r||i,d=[],f=(t=l)=>typeof t!=`boolean`&&ca(e,Array.isArray(t)?t[0]:t,e.presenceContext?.custom)||void 0,p=new Map,m={},h=1/0,g=e;do g=g.props.inherit!==!1&&g.parent;while(g&&!g.isControllingVariants);let _=u&&Fs(f(l??(g&&g.props.initial))?.transition);if(Ps.forEach((t,r)=>{let i=n[t],l=o[t],f=g&&g.props[t],v=l===void 0?Mo(f)||f===!1?f:void 0:l,y=Mo(v),b=t===a?i.isActive:null,x=y&&l===void 0&&!(u&&c);if(i.protectedKeys={...m},!i.isActive&&b===null||!v&&!i.prevProp||jo(v)||typeof v==`boolean`)return;if(b===!1&&(h=r),t===`exit`&&i.isActive&&b!==!0){m={...m,...i.prevResolvedValues};return}let S=Ls(i.prevProp,v),C=S||y&&(b&&!x||r>h),w=!1,T=Array.isArray(v)?v:[v],E={},D;if(b!==!1)for(let n of T){let{transition:r,transitionEnd:i,...a}=ca(e,n,la(e,t))||{};E={...E,...a,...i},D=Fs(r)||D}let{prevResolvedValues:O}=i;for(let t in{...O,...E}){if(t in m)continue;let n=E[t],r=O[t],a=Array.isArray(n)&&Array.isArray(r)?!Ns(n,r)||S:n!==r,o;if(a&&n==null)p.has(t)||p.set(t,i.prevOut);else if(a||n!==void 0&&p.has(t)){C=!0,o=p.get(t)||_,p.delete(t)&&(w=!0),i.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)}else i.protectedKeys[t]=!0;i.out[t]=o}if(i.prevProp=v,i.prevResolvedValues=E,i.prevOut=D,i.isActive&&(m={...m,...E}),C&&(!(x&&S)||w))for(let n of T){let r={type:t};if(typeof n==`string`&&u&&c&&s?.enteringChildren){let t=ca(s,n)?.transition?.delayChildren;r.delay=Vi(s.enteringChildren,e,t)}d.push({animation:n,options:r})}}),p.size){let t={},n=f(),r=n?.transition;p.forEach((i,a)=>{i&&(r={...r||e.getDefaultTransition(),[a]:i});let s=e.getValue(a);s&&(s.liveStyle=!0);let c=n&&!Array.isArray(l)?n[a]:void 0,u=e.getBaseTargetFromProps(o,a);t[a]=(c===void 0?u!==void 0&&!H(u)?u:e.initialValues[a]===void 0?e.baseTarget[a]:void 0:c)??null}),r&&(t.transition=r),d.push({animation:t})}let v=u&&e.blockInitialAnimation||r&&!c&&(o.initial===!1||o.initial===o.animate);return r=i=!1,!v&&d.length?t(d):Promise.resolve()}function o(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=a(t);for(let e in n)n[e].protectedKeys={};return i}return{animateChanges:a,setActive:o,setAnimateFunction:n=>{t=n(e)},getState:()=>n,reset:()=>{n=Rs(),i=!0}}}function Ls(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!Ns(t,e):!1}function Rs(){let e={};for(let t of No)e[t]={isActive:t===`animate`,protectedKeys:{},needsAnimating:{},prevResolvedValues:{},out:{}};return e}var zs=(0,f.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function Bs(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Vs(...e){return t=>{let n=!1,r=e.map(e=>{let r=Bs(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Bs(e[t],null)}}}}function Hs(...e){return f.useCallback(Vs(...e),e)}var W=d(),Us=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},Ws=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=Us(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=Us(e.offsetParent);return[t/i,n/a]},Gs=class extends f.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(za(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=za(e)&&e.offsetWidth||0,r=za(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=Ws(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function Ks({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a,popNode:o}){let s=(0,f.useId)(),c=(0,f.useRef)(null),l=(0,f.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:u}=(0,f.useContext)(zs),d=Hs(c,a===!1?void 0:e.props?.ref??e?.ref),p=()=>c.current||o?.current?.current,m=e=>{let{width:t,height:i,top:a,left:o,right:c,bottom:u,direction:d}=l.current,f=d===`rtl`,p=n===`left`?f?`right:${c}`:`left:${o}`:f?`left:${o}`:`right:${c}`,m=r===`bottom`?`bottom:${u}`:`top:${a}`;e?.insertRule(`[data-motion-pop-id="${s}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`)};return(0,f.useInsertionEffect)(()=>{let{width:e,height:n}=l.current,r=p();if(t||a===!1||!r||!e||!n)return;r.dataset.motionPopId=s;let o=r.ownerDocument,c=o.createElement(`style`);u&&(c.nonce=u);let d=i??o.head;d.appendChild(c),m(c.sheet);let f=0,h=0;return bo.setup(()=>{let[e,t]=Ws(r);f=l.current.point[0]-e,h=l.current.point[1]-t}),bo.read(()=>{let{sheet:e}=c;if(!e||!f&&!h)return;let t=l.current;t.left+=f,t.right-=f,t.top+=h,t.bottom-=h,e.deleteRule(0),m(e)}),()=>{r.removeAttribute(`data-motion-pop-id`),d.contains(c)&&d.removeChild(c)}},[t]),(0,W.jsx)(Gs,{isPresent:t,getElement:p,sizeRef:l,pop:a,children:a===!1?e:f.cloneElement(e,{ref:d})})}var qs=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{let u=m(Js),d=(0,f.useId)(),p=(0,f.useRef)(),_=(0,f.useRef)(n),v=(0,f.useRef)(r);h(()=>{_.current=n,v.current=r});let y=!0,b=(0,f.useMemo)(()=>(y=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:(e,t)=>(u.set(e,!1),t&&t.parent?.presenceContext?.id!==d&&(p.current=t),()=>{u.delete(e),!_.current&&!u.size&&v.current?.()})}),[n,u,r]);return a&&y&&(b={...b}),(0,f.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),f.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=(0,W.jsx)(Ks,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,popNode:p,children:e}),(0,W.jsx)(g.Provider,{value:b,children:e})};function Js(){return new Map}function Ys(e=!0){let t=(0,f.useContext)(g);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,f.useId)();(0,f.useEffect)(()=>{if(e)return i(a)},[e]);let o=(0,f.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var Xs=e=>e.key||``;function Zs(e){let t=[];return f.Children.forEach(e,e=>{(0,f.isValidElement)(e)&&t.push(e)}),t}var Qs=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=Ys(o),g=(0,f.useMemo)(()=>Zs(e),[e]),_=o&&!u?[]:g.map(Xs),v=(0,f.useRef)(!0),y=m(()=>new Map),b=(0,f.useRef)(new Set),[x,S]=(0,f.useState)(g),[C,w]=(0,f.useState)(g);h(()=>{o&&!u&&!C.length&&d?.()},[u,o,C.length,d]);let T=(0,f.useRef)();(0,f.useEffect)(()=>()=>{let e=T.current;T.current=void 0,e?.()},[C]),h(()=>{v.current=!1;for(let e=0;e<C.length;e++){let t=Xs(C[e]);_.includes(t)?(y.delete(t),b.current.delete(t)):y.get(t)!==!0&&y.set(t,!1)}},[C,_.length,_.join(`-`)]);let E=[];if(g!==x){let e=[...g],t=0;for(let n of C){let r=_.indexOf(Xs(n));r===-1?(e.splice(t++,0,n),E.push(n)):t=r+E.length+1}return E.every(e=>y.get(Xs(e)))?e=g:a===`wait`&&(e=E),w(Zs(e)),S(g),null}let{forceRender:D}=(0,f.useContext)(p);return(0,W.jsx)(W.Fragment,{children:C.map(e=>{let f=Xs(e),p=o&&!u?!1:g===C||_.includes(f);return(0,W.jsx)(qs,{isPresent:p,initial:!v.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:p?void 0:()=>{if(b.current.has(f))return;if(y.has(f))b.current.add(f),y.set(f,!0);else return;let e=!0;y.forEach(t=>{t||(e=!1)}),e&&(D?.(),S([]),o&&d?.(),T.current=r)},anchorX:s,anchorY:c,children:e},f)})})},$s=(0,f.createContext)({strict:!1}),ec={animation:[`variants`,...No],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},tc=!1;function nc(){if(tc)return;let e={};for(let t in ec)e[t]={isEnabled:e=>ec[t].some(t=>!!e[t])};Wo(e),tc=!0}function rc(){return nc(),Go()}function ic(e){let t=rc();for(let n in e)t[n]={...t[n],...e[n]};Wo(t)}function ac({children:e,features:t,strict:n=!1}){let[,r]=(0,f.useState)(!oc(t)),i=(0,f.useRef)(void 0);if(!oc(t)){let{renderer:e,...n}=t;i.current=e,ic(n)}return(0,f.useEffect)(()=>{oc(t)&&t().then(({renderer:e,...t})=>{ic(t),i.current=e,(0,f.startTransition)(()=>r(!0))})},[]),(0,W.jsx)($s.Provider,{value:{renderer:i.current,strict:n},children:e})}function oc(e){return typeof e==`function`}function sc({children:e,...t}){let n=(0,f.useContext)(zs);t={...n,...t},t.transition=qi(t.transition,n.transition),t.isStatic=m(()=>t.isStatic);let r=(0,f.useMemo)(()=>t,[JSON.stringify(t.transition),t.transformPagePoint,t.reducedMotion,t.skipAnimations,t.isValidProp]);return(0,W.jsx)(zs.Provider,{value:r,children:e})}var cc=(0,f.createContext)({});function lc(e,t){if(Fo(e)){let{initial:t,animate:n}=e;return{initial:t===!1||Mo(t)?t:void 0,animate:Mo(n)?n:void 0}}return e.inherit===!1?{}:t}function uc(e){let{initial:t,animate:n}=lc(e,(0,f.useContext)(cc));return(0,f.useMemo)(()=>({initial:t,animate:n}),[dc(t),dc(n)])}function dc(e){return Array.isArray(e)?e.join(` `):e}var fc=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function pc(e,t,n){for(let r in t)!H(t[r])&&!Yo(r,n)&&(e[r]=t[r])}function mc({transformTemplate:e},t){return(0,f.useMemo)(()=>{let n=fc();return eo(n,t,e),Object.assign({},n.vars,n.style)},[t])}function hc(e,t){let n=e.style||{},r={};return pc(r,n,e),Object.assign(r,mc(e,t)),r}function gc(e,t){let n={},r=hc(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}var _c=()=>({...fc(),attrs:{}});function vc(e,t,n,r){let i=(0,f.useMemo)(()=>{let n=_c();return ao(n,t,ks(r),e.transformTemplate,e.style),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};return pc(t,e.style,e),{...i,style:{...t,...i.style}}}return i}var yc=new Set(`animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch`.split(`.`));function bc(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||yc.has(e)}function xc(e,t){return e.startsWith(`on`)?!bc(e):t?.(e)??!bc(e)}function Sc(e,t,n,r){let i={};for(let a in e)a===`values`&&typeof e.values==`object`||H(e[a])||(a===`fx`?e.fx&&(i.fx=``):(xc(a,r)||n===!0&&bc(a)||!t&&!bc(a)||e.draggable&&a.startsWith(`onDrag`))&&(i[a]=e[a]));return i}var Cc=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function wc(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(Cc.indexOf(e)>-1||/[A-Z]/u.test(e))}function Tc(e,t,n,{latestValues:r},i,a=!1,o,s){let c=(o??wc(e)?vc:gc)(t,r,i,e),l=Sc(t,typeof e==`string`,a,s),u=e===f.Fragment?{}:{...l,...c,ref:n},{children:d}=t,p=(0,f.useMemo)(()=>H(d)?d.get():d,[d]);return(0,f.createElement)(e,{...u,children:p})}function Ec({scrapeMotionValuesFromProps:e,createRenderState:t},n,r,i){return{latestValues:Dc(n,r,i,e),renderState:t()}}function Dc(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=wo(a[e]);let{initial:o,animate:s}=e,c=Fo(e),l=Io(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!jo(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=sa(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var Oc=e=>(t,n)=>{let r=(0,f.useContext)(cc),i=(0,f.useContext)(g),a=()=>Ec(e,t,r,i);return n?a():m(a)},kc=Oc({scrapeMotionValuesFromProps:Xo,createRenderState:fc}),Ac=Oc({scrapeMotionValuesFromProps:js,createRenderState:_c}),jc=Symbol.for(`motionComponentSymbol`);function Mc(e,t,n){let r=(0,f.useRef)(n);(0,f.useInsertionEffect)(()=>{r.current=n});let i=(0,f.useRef)(null);return(0,f.useCallback)(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`){if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n)}else a&&(a.current=n)},[t])}var Nc=(0,f.createContext)({});function Pc(e,t,n,r,i,a){let{visualElement:o}=(0,f.useContext)(cc),s=(0,f.useContext)($s),c=(0,f.useContext)(g),l=(0,f.useContext)(zs),u=l.reducedMotion,d=l.skipAnimations,p=(0,f.useRef)(null),m=(0,f.useRef)(!1);r||=s.renderer,!p.current&&r&&(p.current=r(e,{visualState:t,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:u,skipAnimations:d,isSVG:a}),m.current&&p.current&&(p.current.manuallyAnimateOnMount=!0));let _=p.current,v=(0,f.useContext)(Nc);_&&!_.projection&&i&&(_.type===`html`||_.type===`svg`)&&i.create(_,n,v),(0,f.useInsertionEffect)(()=>{_&&_.props!==n&&_.update(n,c)});let y=n[_a],b=(0,f.useRef)(!!y&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(y)&&window.MotionHasOptimisedAnimation?.(y));return h(()=>{m.current&&_&&(_.animationState?.animateChanges(),_.enteringChildren=void 0)},[]),h(()=>{m.current=!0,_&&(window.MotionIsMounted=!0,_.updateFeatures(),_.scheduleRenderMicrotask(),b.current&&_.animationState&&_.animationState.animateChanges())}),(0,f.useEffect)(()=>{_&&(!b.current&&_.animationState&&_.animationState.animateChanges(),b.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(y)}),!1),_.enteringChildren=void 0)}),_}function Fc(e,{forwardMotionProps:t=!1,type:n}={},r,i){r&&ic(r);let a=n?n===`svg`:wc(e),o=a?Ac:kc;function s(n,s){let c,l=Ic(n);m(()=>!!ko.current?.sharedNodes.get(l)?.lead&&n.initial)&&(n={...n,initial:!1});let u={...(0,f.useContext)(zs),...n,layoutId:l},{isStatic:d,isValidProp:p}=u,h=uc(n),g=o(n,d);if(!d&&typeof window<`u`){Lc(u,r);let t=Rc(u);h.visualElement=Pc(e,g,u,i,t.ProjectionNode,a),(t.isEnabled||h.visualElement?.projection?.options.layoutId)&&(c=t.MeasureLayout)}return(0,W.jsxs)(cc.Provider,{value:h,children:[c&&h.visualElement?(0,W.jsx)(c,{visualElement:h.visualElement,...u}):null,Tc(e,n,Mc(g,h.visualElement,s),g,d,t,a,p)]})}s.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let c=(0,f.forwardRef)(s);return c[jc]=e,c}function Ic({layoutId:e}){let t=(0,f.useContext)(p).id;return t&&e!==void 0?t+`-`+e:e}function Lc(e,t){(0,f.useContext)($s).strict}function Rc(e){let{drag:t,layout:n}=rc();if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:r.MeasureLayout,isEnabled:t?.isEnabled(e)||n?.isEnabled(e),ProjectionNode:r.ProjectionNode}}function zc(e,t){if(typeof Proxy>`u`)return Fc;let n=new Map,r=(n,r)=>Fc(n,r,e,t);return new Proxy((e,t)=>r(e,t),{get:(i,a)=>a===`create`?r:(n.has(a)||n.set(a,Fc(a,void 0,e,t)),n.get(a))})}var Bc=zc(),Vc=(e,t)=>t.isSVG??wc(e)?new Ms(t):new Qo(t,{allowProjection:e!==f.Fragment}),Hc=class extends Ds{constructor(e){super(e),e.animationState||=Is(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();jo(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){this.node.getProps().animate!==this.node.prevProps?.animate&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}},Uc=0,Wc={animation:{Feature:Hc},exit:{Feature:class extends Ds{constructor(){super(...arguments),this.id=Uc++}update(){let{presenceContext:e,animationState:t}=this.node;if(!e||!t)return;let{isPresent:n,onExitComplete:r}=e;if(n===!this.exit)return;if(n){if(this.exit===!0){let{initial:e}=this.node.getProps();if(e&&!Array.isArray(e)){let{transition:t,transitionEnd:n,...r}=ca(this.node,e)||{};for(let e in r)this.node.getValue(e)?.jump(r[e])}this.node.blockInitialAnimation=!1,t.reset(),t.animateChanges()}else t.setActive(`exit`,!1);this.exit=void 0;return}let i=this.exit=t.setActive(`exit`,!0);r&&i.then(()=>{this.exit===i&&(this.exit=!0,r(this.id))})}mount(){let{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id,this.node)),this.update()}unmount(){}}}};function Gc(e,t,n,r,i){let{props:a}=e,o=`while`+n;!i&&e.animationState&&a[o]&&e.animationState.setActive(o,r===`Start`);let s=a[`on`+n+r];s&&R.postRender(()=>s(t,es(t)))}var Kc=class extends Ds{mount(){let{current:e}=this.node;e&&(this.unmount=ss(e,(e,t)=>(Gc(this.node,t,`Hover`,`Start`),e=>Gc(this.node,e,`Hover`,`End`))))}unmount(){}},qc=class extends Ds{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=E(Oo(this.node.current,`focus`,()=>this.onFocus()),Oo(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function Jc(e,t,n,r){e.current instanceof HTMLButtonElement&&e.current.disabled||Gc(e,t,`Tap`,n,r)}var Yc=class extends Ds{constructor(){super(...arguments),this.options={}}mount(){let{current:e}=this.node;e&&(this.update(),this.unmount=ys(e,(e,t)=>(Jc(this.node,t,`Start`),{onComplete:(e,{success:t})=>Jc(this.node,e,t?``:`Cancel`),onRepeat:()=>Jc(this.node,t,``,!0)}),this.options))}update(){let{options:e,node:t}=this,{globalTapTarget:n,propagate:r,tap:i}=t.props;for(let t in e)delete e[t];Object.assign(e,i,{useGlobalTarget:n,stopPropagation:r?.tap===!1})}unmount(){}},Xc=new WeakMap,Zc=new WeakMap,Qc=e=>{let t=Xc.get(e.target);t&&t(e)},$c=e=>{e.forEach(Qc)};function el({root:e,...t}){let n=e||document;Zc.has(n)||Zc.set(n,{});let r=Zc.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver($c,{root:e,...t})),r[i]}function tl(e,t,n){let r=el(t);return Xc.set(e,n),r.observe(e),()=>{Xc.delete(e),r.unobserve(e)}}var nl={some:0,all:1},rl=class extends Ds{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:nl[r]},o=e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)};this.stopObserver=tl(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(il(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function il({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var al=Object.assign({renderer:Vc},Wc,{inView:{Feature:rl},tap:{Feature:Yc},focus:{Feature:qc},hover:{Feature:Kc}});function G(e){let t=m(()=>Ki(e)),{isStatic:n}=(0,f.useContext)(zs);if(n){let[,n]=(0,f.useState)(e);(0,f.useEffect)(()=>t.on(`change`,n),[])}return t}function ol(e,t){let n=G(t()),r=()=>n.set(t());return r(),h(()=>{let t=()=>R.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return r(),()=>{n.forEach(e=>e()),z(r)}}),n}function sl(e,...t){let n=e.length;function r(){let r=``;for(let i=0;i<n;i++){r+=e[i];let n=t[i];n&&(r+=H(n)?n.get():n)}return r}return ol(t.filter(H),r)}function cl(e){Wi.current=[],e();let t=ol(Wi.current,e);return Wi.current=void 0,t}function ll(e,t,n){let{isStatic:r}=(0,f.useContext)(zs),i=()=>H(e)?e.get():e;if(r)return cl(i);let a=G(i());return(0,f.useInsertionEffect)(()=>n(a,e,t),[a,JSON.stringify(t)]),a}function K(e,t={}){return ll(e,t,Es)}function q(e,t,n,r){if(typeof e==`function`)return cl(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return dl(e,t,n,r);let i=typeof t==`function`?t:bs(t,n,r),a=Array.isArray(e)?ul(e,i):ul([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;if(o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&!r?.mixer){let e=r?.ease;a.accelerate={...o,times:[0,...t,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...e?{ease:Array.isArray(e)?[e[0],...e]:e}:{}}}return a}function ul(e,t){let n=m(()=>[]);return ol(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function dl(e,t,n,r){let i=m(()=>Object.keys(n)),a=m(()=>({}));for(let o of i)a[o]=q(e,t,n[o],r);return a}function fl(){!zo.current&&Vo();let[e]=(0,f.useState)(Ro.current);return e}function pl(e){return typeof e==`object`&&!Array.isArray(e)}function ml(e,t,n,r){return e==null?[]:typeof e==`string`&&pl(t)?Ua(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function hl(e,t,n){return e*(t+1)+n*t}function gl(e,t){if(t.has(e))return t.get(e);let[,n,r]=e.match(/^(.+?)([+-][\d.]+)$/)||[];return t.has(n)?Math.max(0,t.get(n)+parseFloat(r)):void 0}function _l(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):gl(t,r)??e}function vl(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(v(e,i),r--)}}function yl(e,t,n,r,i,a){vl(e,i,a);for(let o=0;o<t.length;o++)e.push({value:t[o],at:_t(i,a,r[o]),easing:me(n,o)})}function bl(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function xl(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var Sl=`easeInOut`,Cl=20;function wl(e,{defaultTransition:t={},...n}={},r,i,a){let o=t.duration||.3,s=new Map,c=new Map,l={},u=new Map,d=0,f=0,p=0,m=(e,n)=>{let a=n,s=e=>typeof e==`number`?n+e:_l(f,e,d,u);for(let n=0;n<e.length;n++){let h=e[n];if(typeof h==`string`){u.set(h,f);continue}if(!Array.isArray(h)){let e=h.at===void 0?f:s(h.at);`sequence`in h?(d=f=e,f=m(h.sequence,e),d=e,a=Math.max(a,f)):u.set(h.name,e);continue}let[g,_,v={}]=h;v.at!==void 0&&(f=s(v.at));let y=0,b=(e,n,r,a=0,s=0)=>{let c=Dl(e),{delay:l=0,times:u=bn(c),type:d=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:g=0,..._}=n,{ease:v=t.ease||`easeOut`,duration:b}=n;r.mixer||=n.mixer;let x=typeof l==`function`?l(a,s):l,S=c.length,C=zr(d)?d:i?.[d||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&Al(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,..._};b!==void 0&&(n.duration=k(b));let r=Ut(n,e,C);v=r.ease,b=r.duration}b??=o;let w=f+x;u.length===1&&u[0]===0&&(u[1]=1);let T=u.length-c.length;if(T>0&&yn(u,T),c.length===1&&c.unshift(null),m&&m<Cl){let e=b>0?g/b:0;b=hl(b,m,g);let t=[...c],n=[...u];v=Array.isArray(v)?[...v]:[v];let r=[...v],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?N(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),v.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),v.push(e===0?`linear`:me(f,e-1))}bl(u,m,e)}let E=w+b;yl(r,c,v,u,w,E),y=Math.max(x+b,y),p=Math.max(E,p)};if(H(g)){let e=Tl(g,c);b(_,v,El(`default`,e))}else{let e=ml(g,_,r,l),t=e.length;for(let n=0;n<t;n++){_=_,v=v;let r=Tl(e[n],c);for(let e in _)b(_[e],Ol(v,e),El(e,r),n,t)}}d=f,f+=y,a=Math.max(a,f)}return a};m(e,0),a&&(a.duration=p,a.labels=u);let{type:h,...g}=t;return c.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(xl);let o=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];o.push(n),c.push(D(0,p,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),o.unshift(o[0]),l.unshift(Sl)),c[c.length-1]!==1&&(c.push(1),o.push(null)),s.has(r)||s.set(r,{keyframes:{},transition:{}});let u=s.get(r);u.keyframes[i]=o,u.transition[i]={...g,duration:p,ease:l,times:c,mixer:a.mixer||t.mixer,...n}}}),s}function Tl(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function El(e,t){return t[e]||(t[e]=[]),t[e]}function Dl(e){return Array.isArray(e)?e:[e]}function Ol(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var kl=e=>typeof e==`number`,Al=e=>e.every(kl);function jl(e,t){return H(e)||typeof e==`number`||typeof e==`string`&&!pl(t)}function Ml(e,t,n,r){let i=[];if(jl(e,t))i.push(So(e,pl(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return i;let a=ml(e,t,r),o=a.length;for(let e=0;e<o;e++){let r=a[e],s={...n};`delay`in s&&typeof s.delay==`function`&&(s.delay=s.delay(e,o)),r instanceof Element?i.push(...vo(r,t,s,Ao.get(r))):i.push(...La(Fa(r)??yo,r,t,s))}}return i}function Nl(e,t,n,r){let i=[],a=wl(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=Ki(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:hn},r),o=t?.reduceMotion??t?.defaultTransition?.reduceMotion;return a.forEach(({keyframes:e,transition:t},n)=>{i.push(...Ml(n,e,{...t,reduceMotion:o}))}),i}var Pl=0;function Fl({repeat:e=0,repeatDelay:t=0,repeatType:n=`loop`,delay:r=0},i,a,o){let s=i+t,c=o===void 0;if(c){let t=Math.max(0,a-r);o=s&&t>0?Math.min(e,Math.ceil(t/s-1e-9)-1):0,a=Math.min(t-o*s,i)}return n!==`loop`&&o%2&&(a=i-a),[o,c?a:r+o*s+a]}function Il(e,t){let n=[...e],r=typeof n[0]==`function`?Math.max(1,n.length-1):2;return n[r]={...n[r],at:t},n}var Ll=(e,t)=>t===void 0?e:{name:e,at:t};function Rl(e){e.pause(),e.time=0,e.stop()}var zl=class e{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=U.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(e=>this.add(e)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new Bi(n),this.watch()):(this.invalidate(),this.flush())}add(t,n){return t instanceof e&&t.adopt(this),this.push({item:t,at:n})}call(e,t){return this.push({item:e,at:t,marker:{name:`_m`+Pl++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:`_m`+Pl++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(t){return t instanceof e&&(t.parent=void 0),this.entries=this.entries.filter(e=>e.item!==t),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,r=this.time,[i]=Fl(this.options,n,r),a=Fl(this.options,n,t,i)[1],o=Math.abs(this.speed);return this.speed=a<r?-o:o,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??`idle`}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&=(Rl(this.group),void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,Rl(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:i,onUpdate:a,onRepeat:o,onReverseComplete:s,autoplay:c,scope:l,...u}=this.options,d={};l?.reduceMotion!==void 0&&(d.reduceMotion=l.reduceMotion),l?.skipAnimations!==void 0&&(d.skipAnimations=l.skipAnimations),Object.assign(d,u);let f=new Map,p={},m=U.current;U.current=this.motionScope;let h;try{h=Nl(this.toSequence(f),{defaultTransition:r,...d},l,p)}finally{U.current=m}let g=p.labels,_=d.duration??p.duration,v=p.duration?_/p.duration:1;if(g.forEach((e,t)=>g.set(t,e*v)),this.markers=[],f.forEach((e,t)=>{e.time=g.get(t),g.delete(t),_=Math.max(_,e.time),this.markers.push(e)}),this.markers.sort((e,t)=>e.time-t.time),this.labels=g,this.totalDuration=_,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||a||o){let e=this.clock=Ki(0);e.on(`change`,t=>e===this.clock&&this.onClock(t)),h.unshift(this.clockAnimation=So(e,[0,_],{...d,duration:_,ease:`linear`}))}let y=this.group=new Bi(h),{delay:b=0,repeat:x=0,repeatDelay:S=0}=this.options,[C,w]=Fl(this.options,e,n);n>b&&(n=Fl(this.options,_,Math.min(w,_),C)[1]),this.isDone&&n<b+(x+1)*(_+S)-S&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),n&&(y.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(t){return this.entries.map(({item:n,at:r,marker:i})=>i?(t.set(i.name,i),Ll(i.name,r)):n instanceof e?{sequence:n.toSequence(t),at:r}:typeof n==`string`?Ll(n,r):r===void 0?n:Array.isArray(n)?Il(n,r):{...n,at:r})}resolve(e){return this.flush(),typeof e==`number`?e:gl(e,this.labels)??this.time}currentRepeat(){return Fl(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:r,repeatType:i=`loop`}=this.options;n?.(e);let a=this.currentRepeat(),o=a>this.repeatIndex?1:-1;for(;a!==this.repeatIndex;){let e=this.speed>0==(i===`loop`||!(this.repeatIndex%2)),n=e?this.totalDuration:0;if(this.cross(t,n))return;this.repeatIndex+=o,r?.(),t=i===`loop`?e?-1:1/0:n}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,r=r=>n?r>e&&r<=t:r<e&&r>=t,i=n?this.markers:[...this.markers].reverse();for(let e of i)if(r(e.time)&&(e.callback?.(n?1:-1),e.pause))return this.pauseAt(e.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Fl(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,r=this.speed<0&&n||t,i=this.resolveFinished;r?.(),i()})}newFinished(){this.isDone=!1,this.finished=new Promise(e=>{this.resolveFinished=e});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&v(e.animations,this)})}};function Bl(e){return Array.isArray(e)&&e.some(e=>Array.isArray(e)||e?.sequence)}function Vl(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;function i(e,i,a){let o=U.current?.transition,s={};n!==void 0&&(s.reduceMotion=n),r!==void 0&&(s.skipAnimations=r);let c;if(Bl(e)){let r={...s,...i,scope:t};o&&(r.defaultTransition={...o,...r.defaultTransition}),r.reduceMotion=i?.reduceMotion??r.defaultTransition?.reduceMotion??n,c=new zl(e,r)}else{let{onComplete:n,...r}=a||{},l={...s,...o,...r},{onUpdate:u}=r;c=new zl([typeof e==`number`||typeof e==`string`&&(typeof i==`string`||Array.isArray(i))?[u||(()=>{}),Array.isArray(i)?i:[e,i],{...l,onUpdate:void 0}]:[e,i,l]],{...s,onComplete:n,scope:t},Ml(e,i,l,t))}return c}return i}var Hl=Object.assign(Vl(),{addEffect:Na,removeEffect:Pa}),Ul=l(),J=Bc,Wl={name:`arrow-down-right`,size:24,node:[[`path`,{d:`m7 7 10 10`,key:`1fmybs`}],[`path`,{d:`M17 7v10H7`,key:`6fjiku`}]]};Wl.node;var Gl=i(Wl),Kl={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};Kl.node;var Y=i(Kl),ql={name:`award`,size:24,node:[[`path`,{d:`m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`,key:`1yiouv`}],[`circle`,{cx:`12`,cy:`8`,r:`6`,key:`1vp47v`}]]};ql.node;var Jl=i(ql),Yl={name:`cpu`,size:24,node:[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]};Yl.node;var Xl=i(Yl),Zl={name:`database`,size:24,node:[[`ellipse`,{cx:`12`,cy:`5`,rx:`9`,ry:`3`,key:`msslwz`}],[`path`,{d:`M3 5V19A9 3 0 0 0 21 19V5`,key:`1wlel7`}],[`path`,{d:`M3 12A9 3 0 0 0 21 12`,key:`mv7ke4`}]]};Zl.node;var Ql=i(Zl),$l={name:`layout-panel-left`,size:24,node:[[`rect`,{width:`7`,height:`18`,x:`3`,y:`3`,rx:`1`,key:`2obqm`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}]]};$l.node;var eu=i($l),tu={name:`megaphone`,size:24,node:[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]};tu.node;var nu=i(tu),ru=(0,f.createContext)(r);function iu({value:e,children:t}){return(0,W.jsx)(ru.Provider,{value:e,children:t})}var X=()=>(0,f.useContext)(ru);function au(e){try{let t=new Intl.DateTimeFormat(`en-GB`,{timeZone:e,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`});return e=>t.format(e)}catch{return null}}function ou({className:e}){let{timeZone:t}=X().profile,n=(0,f.useMemo)(()=>au(t),[t]),[r,i]=(0,f.useState)(()=>n?.(new Date)??`--:--:--`);return(0,f.useEffect)(()=>{if(!n)return;let e=window.setInterval(()=>i(n(new Date)),1e3);return()=>window.clearInterval(e)},[n]),(0,W.jsx)(`span`,{className:o(`tabular-nums`,e),children:r})}var su=[.16,1,.3,1],cu=(e,t)=>({initial:{opacity:0,y:t},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:`0px 0px -10% 0px`},transition:{duration:.9,ease:su,delay:e}});function Z({delay:e=0,distance:t=28,...n}){return(0,W.jsx)(J.div,{...cu(e,t),...n})}function lu({delay:e=0,distance:t=28,...n}){return(0,W.jsx)(J.li,{...cu(e,t),...n})}var uu=({children:e})=>(0,W.jsx)(`span`,{className:`text-vermilion`,children:e});function du({index:e,id:t,title:n,readout:r,tone:i=`ink`,className:a}){let s=i===`paper`;return(0,W.jsxs)(`header`,{className:o(`mb-14 md:mb-20`,a),children:[(0,W.jsxs)(Z,{distance:12,"aria-hidden":!0,className:o(`flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase`,s?`text-paper/60`:`text-ash`),children:[(0,W.jsxs)(`span`,{className:`text-vermilion`,children:[e,` /`]}),(0,W.jsx)(`span`,{className:o(`h-px flex-1`,s?`bg-paper/20`:`bg-rule`)}),r&&(0,W.jsx)(`span`,{children:r})]}),(0,W.jsxs)(J.h2,{id:t,initial:`hidden`,whileInView:`shown`,viewport:{once:!0,margin:`0px 0px -8% 0px`},className:`mt-6 overflow-hidden font-display text-[clamp(3rem,10.4vw,9.25rem)] leading-[0.84] font-black tracking-[-0.025em] uppercase md:mt-8`,children:[(0,W.jsxs)(`span`,{className:`sr-only`,children:[e,` / `]}),(0,W.jsx)(J.span,{className:`block`,variants:{hidden:{y:`105%`},shown:{y:`0%`}},transition:{duration:1.05,ease:su},children:n})]})]})}var fu={right:{Icon:s,out:`group-hover/ink:translate-x-[160%] group-focus-visible/ink:translate-x-[160%]`,in:`-translate-x-[160%] group-hover/ink:translate-x-0 group-focus-visible/ink:translate-x-0`},"up-right":{Icon:Y,out:`group-hover/ink:translate-x-[160%] group-hover/ink:-translate-y-[160%] group-focus-visible/ink:translate-x-[160%] group-focus-visible/ink:-translate-y-[160%]`,in:`-translate-x-[160%] translate-y-[160%] group-hover/ink:translate-x-0 group-hover/ink:translate-y-0 group-focus-visible/ink:translate-x-0 group-focus-visible/ink:translate-y-0`},down:{Icon:n,out:`group-hover/ink:translate-y-[160%] group-focus-visible/ink:translate-y-[160%]`,in:`-translate-y-[160%] group-hover/ink:translate-y-0 group-focus-visible/ink:translate-y-0`}},pu={ink:{pill:`border-ink/40 text-ink hover:border-ink hover:text-paper-hi focus-visible:border-ink focus-visible:text-paper-hi`,flood:`bg-ink`},paper:{pill:`border-paper/35 text-paper hover:border-paper hover:text-ink focus-visible:border-paper focus-visible:text-ink`,flood:`bg-paper`}};function mu({children:e,arrow:t=`right`,tone:n=`ink`,size:r=`md`,external:i=!1,className:a,...s}){let{Icon:c,out:l,in:u}=fu[t],d=`absolute size-[42%] transition-transform duration-500 ease-ink motion-reduce:transition-none`;return(0,W.jsxs)(`a`,{...i?{target:`_blank`,rel:`noreferrer`}:{},...s,className:o(`group/ink relative isolate inline-flex items-center overflow-hidden rounded-full border font-semibold whitespace-nowrap uppercase transition-[color,border-color] duration-400 ease-ink`,r===`md`?`h-12 gap-3.5 pr-[5px] pl-5 text-[12.5px] tracking-[0.08em]`:`h-14 gap-4 pr-[6px] pl-6 text-[13.5px] tracking-[0.08em]`,pu[n].pill,a),children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:o(`absolute top-1/2 -z-10 -translate-y-1/2 scale-0 rounded-full transition-transform duration-650 ease-ink group-hover/ink:scale-[16] group-focus-visible/ink:scale-[16] motion-reduce:transition-none`,r===`md`?`right-[5px] size-9`:`right-[6px] size-11`,pu[n].flood)}),(0,W.jsx)(`span`,{children:e}),(0,W.jsxs)(`span`,{"aria-hidden":!0,className:o(`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi transition-transform duration-400 ease-ink group-hover/ink:scale-106`,r===`md`?`size-9`:`size-11`),children:[(0,W.jsx)(c,{className:o(d,l),strokeWidth:2}),(0,W.jsx)(c,{className:o(d,u),strokeWidth:2})]}),i&&(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})}var hu=new Map;function gu(e){hu.clear();for(let[t,n]of Object.entries(e))hu.set(t,n)}function _u(e){return e?hu.get(e)||(/^(https?:|data:|blob:|mailto:|#)/.test(e)?e:`${`./`.replace(/\/$/,``)}/${e.replace(/^\//,``)}`):``}var vu=e=>String(e).padStart(2,`0`),yu={layout:eu,database:Ql,megaphone:nu,cpu:Xl};function bu({id:e,index:t,title:n,readout:r}){return(0,W.jsxs)(Z,{className:`mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-ink pb-5 md:mb-10`,children:[(0,W.jsxs)(`h3`,{id:e,className:`font-display text-[clamp(1.875rem,4.4vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase`,children:[(0,W.jsx)(`span`,{className:`text-vermilion`,children:t}),` `,n]}),(0,W.jsx)(`p`,{className:`font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:r})]})}function xu(){let{about:e,hero:t,profile:n}=X(),r=e.glance.map(e=>[e.term,e.detail===`{clock}`?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(ou,{}),` `,n.timeZoneLabel]}):(0,W.jsx)(c,{text:e.detail})]);return(0,W.jsxs)(`div`,{className:`relative -rotate-[1.2deg] rounded-[4px] bg-paper-hi px-6 pt-6 pb-4 shadow-[0_26px_50px_-26px_rgb(23_20_18/0.5)] sm:px-8 sm:pt-7`,children:[(0,W.jsx)(`p`,{className:`font-mono text-[11px] tracking-[0.24em] text-ash uppercase`,children:`At a glance`}),(0,W.jsx)(`p`,{className:`absolute top-4 right-4 grid size-[78px] rotate-12 place-items-center rounded-full border-2 border-vermilion text-center text-[10px] leading-tight font-bold tracking-[0.14em] text-vermilion uppercase`,children:(0,W.jsx)(`span`,{children:t.status.label})}),(0,W.jsx)(`dl`,{className:`mt-10 font-mono text-[13px] sm:text-[14px]`,children:r.map(([e,t],n)=>(0,W.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4 border-b border-dashed border-ink/15 py-3 last:border-b-0`,children:[(0,W.jsx)(`dt`,{className:`shrink-0 text-ash`,children:e}),(0,W.jsx)(`dd`,{className:`text-right text-ink`,children:t})]},`${e}-${n}`))})]})}function Su({index:e}){let{about:t}=X(),n=t.skills,r=n.reduce((e,t)=>e+t.items.length,0);return n.length===0?null:(0,W.jsxs)(`div`,{id:`skills`,className:`mt-28 md:mt-36`,children:[(0,W.jsx)(bu,{id:`skills-title`,index:e,title:t.skillsTitle,readout:`${n.length} areas · ${r} skills`}),(0,W.jsx)(`div`,{className:`grid sm:grid-cols-2 xl:grid-cols-4`,children:n.map((e,t)=>{let r=yu[e.icon]??Xl;return(0,W.jsxs)(Z,{delay:t*.08,className:o(`border-b border-rule pt-6 pb-10 sm:px-6 sm:pt-2 xl:border-b-0 xl:px-7`,t%2==1&&`sm:border-l`,t>0&&`xl:border-l`,t%2==0&&`sm:pl-0`,t===0&&`xl:pl-0`,t===n.length-1&&`xl:pr-0`),children:[(0,W.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,W.jsx)(r,{"aria-hidden":!0,className:`size-6 text-vermilion`,strokeWidth:1.6}),(0,W.jsx)(`span`,{"aria-hidden":!0,className:`font-mono text-[11px] tracking-[0.2em] text-ash`,children:vu(e.items.length)})]}),(0,W.jsx)(`h4`,{className:`mt-6 font-display text-[1.375rem] leading-none font-black tracking-[-0.01em] uppercase lg:text-2xl`,children:e.title}),(0,W.jsx)(`ul`,{className:`mt-5 border-t border-rule`,children:e.items.map(e=>(0,W.jsx)(`li`,{className:`border-b border-rule py-2.5 text-[15px] text-ink`,children:e},e))})]},`${e.title}-${t}`)})})]})}function Cu({index:e}){let{education:t}=X(),n=t.certifications.length>0;return(0,W.jsxs)(`div`,{id:`education`,className:`mt-28 md:mt-36`,children:[(0,W.jsx)(bu,{id:`education-title`,index:e,title:t.title,readout:`${t.degree.split(` in `)[0]} · ${t.status}`}),(0,W.jsxs)(`div`,{className:`grid gap-14 lg:grid-cols-12 lg:gap-x-14`,children:[(0,W.jsxs)(Z,{className:n?`lg:col-span-8`:`lg:col-span-12`,children:[(0,W.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-5 gap-y-3`,children:[(0,W.jsxs)(`p`,{className:`flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase`,children:[(0,W.jsx)(`span`,{className:`sr-only`,children:`Credit transfer from ${t.path.from} to ${t.path.to}`}),(0,W.jsx)(`span`,{"aria-hidden":!0,className:`text-ash`,children:`Path`}),(0,W.jsx)(`span`,{"aria-hidden":!0,className:`rounded-full border border-ink/25 px-2.5 py-1 text-ash`,children:t.path.from}),(0,W.jsx)(s,{"aria-hidden":!0,className:`size-4 text-vermilion`,strokeWidth:2}),(0,W.jsx)(`span`,{"aria-hidden":!0,className:`rounded-full bg-ink px-2.5 py-1 text-paper-hi`,children:t.path.to})]}),(0,W.jsxs)(`p`,{className:`inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-ink uppercase`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`live-dot`}),t.status]})]}),(0,W.jsx)(`h4`,{className:`mt-8 font-display text-[clamp(1.875rem,4vw,3.25rem)] leading-[0.94] font-black tracking-[-0.02em] text-balance uppercase`,children:t.degree}),(0,W.jsx)(`p`,{className:`mt-5 text-lg font-medium text-ink`,children:t.school}),(0,W.jsx)(`p`,{className:`mt-2 max-w-2xl text-[15px]/relaxed text-ash`,children:t.note}),(0,W.jsx)(`h5`,{className:`mt-9 font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:`Focus areas`}),(0,W.jsx)(`ul`,{className:`mt-3 flex flex-wrap gap-2`,children:t.focus.map(e=>(0,W.jsx)(`li`,{className:`rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium text-ink`,children:e},e))})]}),n&&(0,W.jsxs)(Z,{delay:.1,className:`lg:col-span-4`,children:[(0,W.jsx)(`h4`,{className:`font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:`Certifications`}),(0,W.jsx)(`ul`,{className:`mt-3 border-t border-rule`,children:t.certifications.map(e=>(0,W.jsxs)(`li`,{className:`flex items-center gap-4 border-b border-rule py-5`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`grid size-11 shrink-0 place-items-center rounded-full bg-sheet text-vermilion`,children:(0,W.jsx)(Jl,{className:`size-5`,strokeWidth:1.7})}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`span`,{className:`block text-[17px] font-semibold text-ink`,children:e.name}),(0,W.jsx)(`span`,{className:`mt-0.5 block font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:e.meta})]})]},e.name))})]})]})]})}function wu({index:e}){let{about:t,profile:n}=X();return(0,W.jsx)(`section`,{id:`about`,"aria-labelledby":`about-title`,className:`border-t border-rule`,children:(0,W.jsxs)(`div`,{className:`page-wrap py-24 md:py-32`,children:[(0,W.jsx)(du,{index:e,id:`about-title`,title:(0,W.jsxs)(W.Fragment,{children:[t.title,` `,(0,W.jsx)(uu,{children:t.accent})]}),readout:t.readout}),(0,W.jsxs)(`div`,{className:`grid gap-16 lg:grid-cols-12 lg:gap-x-14`,children:[(0,W.jsxs)(Z,{className:`lg:col-span-7`,children:[(0,W.jsxs)(`p`,{className:`inline-flex items-start gap-3 rounded-[18px] border border-ink/20 px-4 py-2 text-[13px] leading-snug font-medium text-ink`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`live-dot mt-[5px] shrink-0`}),n.availability]}),(0,W.jsx)(`p`,{className:`rich-text mt-8 text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.4] font-light text-pretty text-ink`,children:(0,W.jsx)(c,{text:t.bio})}),(0,W.jsx)(`ul`,{"aria-label":`Roles`,className:`mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] font-medium tracking-[0.16em] text-ink uppercase`,children:n.roles.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[t>0&&(0,W.jsx)(`li`,{"aria-hidden":!0,className:`text-vermilion`,children:`/`}),(0,W.jsx)(`li`,{children:e})]},e))}),(0,W.jsxs)(`div`,{className:`mt-10 flex flex-wrap gap-3`,children:[(0,W.jsx)(mu,{href:`#contact`,children:`Start a project`}),n.resume&&(0,W.jsx)(mu,{href:_u(n.resume),download:!0,arrow:`down`,children:`Download CV`})]})]}),(0,W.jsx)(Z,{delay:.12,className:`lg:col-span-5 lg:pt-2`,children:(0,W.jsx)(xu,{})})]}),(0,W.jsx)(Su,{index:`${e}.1`}),(0,W.jsx)(Cu,{index:`${e}.2`})]})})}var Tu={github:(0,W.jsx)(`path`,{d:`M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`}),linkedin:(0,W.jsx)(`path`,{d:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z`}),x:(0,W.jsx)(`path`,{d:`M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z`}),facebook:(0,W.jsx)(`path`,{d:`M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z`}),instagram:(0,W.jsx)(`path`,{fillRule:`evenodd`,d:`M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.5-4.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z`})};function Eu({id:e,className:t}){return(0,W.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,focusable:`false`,className:o(`size-5`,t),children:Tu[e]})}function Du({index:e}){let{contact:t,profile:n}=X(),r=n,i=n.socials,a=`mailto:${n.email}${t.emailSubject?`?subject=${encodeURIComponent(t.emailSubject)}`:``}`;return(0,W.jsx)(`section`,{id:`contact`,"aria-labelledby":`contact-title`,className:`bg-ink text-paper`,children:(0,W.jsxs)(`div`,{className:`page-wrap pt-24 pb-16 md:pt-32 md:pb-20`,children:[(0,W.jsx)(du,{index:e,id:`contact-title`,tone:`paper`,readout:`Contact & Socials`,className:`mb-10 md:mb-12`,title:(0,W.jsxs)(W.Fragment,{children:[t.titleLead,` `,(0,W.jsx)(uu,{children:t.titleAccent})]})}),(0,W.jsx)(`p`,{className:`max-w-3xl text-xl/relaxed text-paper/70 md:text-2xl/relaxed [&_strong]:font-semibold [&_strong]:text-paper`,children:(0,W.jsx)(c,{text:t.sub})}),(0,W.jsxs)(`div`,{className:`mt-10 flex flex-wrap items-center gap-x-8 gap-y-5`,children:[(0,W.jsx)(mu,{href:a,tone:`paper`,size:`lg`,arrow:`up-right`,children:t.cta}),(0,W.jsx)(`a`,{href:a,className:`text-lg break-all text-paper underline decoration-vermilion decoration-2 underline-offset-[6px] transition-colors hover:text-vermilion md:text-xl`,children:r.email})]}),(0,W.jsxs)(`p`,{className:`mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-paper/60`,children:[t.note&&(0,W.jsx)(`span`,{children:t.note}),n.resume&&(0,W.jsx)(`a`,{href:_u(n.resume),download:!0,className:`font-semibold text-paper underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion`,children:`Download CV (PDF)`})]}),(0,W.jsx)(Z,{className:`mt-16 lg:mt-20`,children:(0,W.jsx)(`ul`,{"aria-label":`Social links`,style:{"--cols":i.length},className:`grid grid-cols-2 gap-px border border-paper/15 bg-paper/15 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]`,children:i.map(e=>(0,W.jsx)(`li`,{className:o(`bg-ink lg:col-span-1`,i.length%2==1&&`last:col-span-2 lg:last:col-span-1`),children:(0,W.jsxs)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,className:`group/tile relative isolate flex h-full min-h-[136px] flex-col justify-between gap-8 overflow-hidden p-5 text-paper transition-colors duration-500 ease-ink hover:text-ink focus-visible:text-ink focus-visible:outline-offset-[-4px] md:min-h-[168px] md:p-6`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-ink group-hover/tile:scale-y-100 group-focus-visible/tile:scale-y-100 motion-reduce:transition-none`}),(0,W.jsxs)(`span`,{className:`flex items-start justify-between`,children:[(0,W.jsx)(Eu,{id:e.id,className:`size-6`}),(0,W.jsx)(Y,{"aria-hidden":!0,strokeWidth:1.8,className:`size-5 text-vermilion transition-transform duration-500 ease-ink group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5`})]}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`span`,{className:`block text-lg font-semibold`,children:e.label}),(0,W.jsx)(`span`,{className:`mt-1 block font-mono text-[12px] break-all text-paper/60 transition-colors duration-500 group-hover/tile:text-ink/60 group-focus-visible/tile:text-ink/60`,children:e.handle})]}),(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})},`${e.id}-${e.href}`))})}),(0,W.jsxs)(`p`,{className:`mt-12 flex flex-wrap gap-x-10 gap-y-3 font-mono text-[11px] tracking-[0.2em] text-paper/60 uppercase`,children:[(0,W.jsxs)(`span`,{children:[`Base · `,(0,W.jsx)(`span`,{className:`text-paper`,children:r.location})]}),(0,W.jsxs)(`span`,{children:[`Local time ·`,` `,(0,W.jsxs)(`span`,{className:`text-paper`,children:[(0,W.jsx)(ou,{}),` `,r.timeZoneLabel]})]})]})]})})}function Ou({index:e}){let{experience:t}=X();return t.items.length===0?null:(0,W.jsx)(`section`,{id:`experience`,"aria-labelledby":`experience-title`,className:`border-t border-rule`,children:(0,W.jsxs)(`div`,{className:`page-wrap py-24 md:py-32`,children:[(0,W.jsx)(du,{index:e,id:`experience-title`,title:(0,W.jsxs)(W.Fragment,{children:[t.title,` `,t.accent&&(0,W.jsx)(uu,{children:t.accent})]}),readout:t.readout}),(0,W.jsx)(`ol`,{className:`border-t border-ink`,children:t.items.map((e,t)=>(0,W.jsxs)(lu,{delay:t*.05,className:`grid gap-x-10 gap-y-5 border-b border-rule py-9 md:grid-cols-12 md:py-11`,children:[(0,W.jsxs)(`div`,{className:`md:col-span-3`,children:[e.period&&(0,W.jsx)(`p`,{className:`font-mono text-[12px] tracking-[0.16em] text-ink uppercase`,children:e.period}),e.type&&(0,W.jsx)(`p`,{className:`mt-2 font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:e.type})]}),(0,W.jsxs)(`div`,{className:`md:col-span-4`,children:[(0,W.jsx)(`h3`,{className:`font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[0.92] font-black tracking-[-0.02em] uppercase`,children:e.url?(0,W.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`group/org inline-flex items-start gap-2 decoration-vermilion decoration-[3px] underline-offset-[6px] hover:underline`,children:[e.org,(0,W.jsx)(Y,{"aria-hidden":!0,className:`mt-1 size-5 shrink-0 text-vermilion transition-transform group-hover/org:translate-x-0.5 group-hover/org:-translate-y-0.5`,strokeWidth:2.2}),(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]}):e.org}),(0,W.jsx)(`p`,{className:`mt-3 text-lg font-semibold text-ink`,children:e.role}),e.orgNote&&(0,W.jsx)(`p`,{className:`mt-1 text-[15px] text-ash`,children:e.orgNote})]}),(0,W.jsxs)(`div`,{className:`md:col-span-5`,children:[e.points.length>0&&(0,W.jsx)(`ul`,{className:`space-y-3`,children:e.points.map((e,t)=>(0,W.jsxs)(`li`,{className:`rich-text flex gap-3 text-[16px]/relaxed text-ink`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`mt-[11px] h-px w-4 shrink-0 bg-vermilion`}),(0,W.jsx)(`span`,{children:(0,W.jsx)(c,{text:e})})]},t))}),e.tags.length>0&&(0,W.jsx)(`ul`,{"aria-label":`Skills used`,className:`mt-5 flex flex-wrap gap-2`,children:e.tags.map(e=>(0,W.jsx)(`li`,{className:`rounded-full border border-ink/20 px-3 py-1 text-[12.5px] font-medium text-ink`,children:e},e))})]})]},`${e.org}-${t}`))})]})})}var ku=e=>String(e).padStart(2,`0`);function Au({index:e}){let{services:t}=X();return t.items.length===0?null:(0,W.jsx)(`section`,{id:`services`,"aria-labelledby":`services-title`,children:(0,W.jsxs)(`div`,{className:`page-wrap py-24 md:py-32`,children:[(0,W.jsx)(du,{index:e,id:`services-title`,title:(0,W.jsxs)(W.Fragment,{children:[t.title,` `,(0,W.jsx)(uu,{children:t.accent})]}),readout:t.readout}),t.intro&&(0,W.jsx)(Z,{children:(0,W.jsx)(`p`,{className:`max-w-3xl text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.35] font-light text-pretty text-ink`,children:t.intro})}),(0,W.jsx)(`ol`,{className:o(`mt-14 grid border-t border-ink md:mt-20`,t.items.length>=3?`lg:grid-cols-3`:`lg:grid-cols-2`),children:t.items.map((e,n)=>(0,W.jsxs)(lu,{delay:n*.08,className:o(`flex flex-col border-b border-rule py-9 lg:border-b-0 lg:px-8 lg:py-10 xl:px-10`,n>0&&`lg:border-l`,n===0&&`lg:pl-0 xl:pl-0`,n===t.items.length-1&&`lg:pr-0 xl:pr-0`),children:[(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`font-mono text-[11px] tracking-[0.2em] text-vermilion`,children:[`S.`,ku(n+1)]}),(0,W.jsx)(`h3`,{className:`mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[0.95] font-black tracking-[-0.02em] text-balance uppercase`,children:e.title}),(0,W.jsx)(`p`,{className:`rich-text mt-5 text-[16px]/relaxed text-ash`,children:(0,W.jsx)(c,{text:e.body})}),e.points.length>0&&(0,W.jsx)(`ul`,{className:`mt-6 border-t border-rule`,children:e.points.map(e=>(0,W.jsxs)(`li`,{className:`flex items-start gap-3 border-b border-rule py-2.5 text-[15px] text-ink`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`mt-[9px] size-1.5 shrink-0 rounded-full bg-vermilion`}),e]},e))}),e.proof.length>0&&(0,W.jsxs)(`p`,{className:`mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-8 font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:[(0,W.jsx)(`span`,{children:`Proof`}),e.proof.map(e=>(0,W.jsxs)(`a`,{href:e.href,className:`group/proof inline-flex items-center gap-1 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion`,children:[e.label,(0,W.jsx)(Gl,{"aria-hidden":!0,className:`size-3.5 text-vermilion transition-transform group-hover/proof:translate-x-0.5 group-hover/proof:translate-y-0.5`,strokeWidth:2.2})]},e.label))]})]},`${e.title}-${n}`))})]})})}var ju=new Date().getFullYear();function Mu(){let{profile:e}=X();return(0,W.jsx)(`footer`,{className:`bg-ink text-paper`,children:(0,W.jsx)(`div`,{className:`page-wrap`,children:(0,W.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-paper/15 py-8 text-sm text-paper/60`,children:[(0,W.jsxs)(`p`,{children:[`© `,ju,` `,e.name,` · `,e.location]}),(0,W.jsxs)(`a`,{href:`#top`,className:`group/top inline-flex items-center gap-2 font-medium text-paper transition-colors hover:text-vermilion`,children:[`Back to top`,(0,W.jsx)(a,{"aria-hidden":!0,className:`size-4 transition-transform duration-500 ease-ink group-hover/top:-translate-y-0.5`,strokeWidth:2})]})]})})})}function Nu(){let e=X().ticker;return e.length===0?null:(0,W.jsx)(`div`,{className:`overflow-hidden border-y border-ink bg-paper py-4 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] md:py-5`,children:(0,W.jsx)(`div`,{className:`flex w-max animate-ticker hover:[animation-play-state:paused] motion-reduce:animate-none`,children:[0,1].map(t=>(0,W.jsx)(`ul`,{"aria-label":t===0?`What I work with`:void 0,"aria-hidden":t===1||void 0,className:`flex shrink-0 items-center`,children:e.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[(0,W.jsx)(`li`,{className:`px-5 font-display text-[clamp(1.375rem,2.5vw,2.125rem)] leading-none font-black tracking-[-0.015em] whitespace-nowrap text-ink uppercase md:px-7`,children:e}),(0,W.jsx)(`li`,{"aria-hidden":!0,className:`font-display text-[clamp(1.375rem,2.5vw,2.125rem)] leading-none font-black text-vermilion`,children:`/`})]},`${e}-${t}`))},t))})})}var Pu=(...e)=>e.filter(Boolean).join(` `),Fu=[.16,1,.3,1],Iu={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:`Click`}},Lu={drawAt:.1,drawDuration:.75,floodAt:.7,floodDuration:.65,openAt:1.4,openDuration:.85,fontTimeout:1.2},Ru={finePointer:`(hover: hover) and (pointer: fine)`,composition:`(min-width: 1024px) and (min-aspect-ratio: 5/4)`,reducedMotion:`(prefers-reduced-motion: reduce)`},zu={eyebrow:``,greeting:``,stamp:``,postmark:``,seal:``,sealing:``,messages:[],counter:``},Bu=(0,f.createContext)(null),Q=()=>{let e=(0,f.useContext)(Bu);if(!e)throw Error(`Elias parts must render inside <Elias>`);return e},Vu=()=>{let{REDUCED:e}=Q(),t=fl();return e??t},Hu=(0,f.createContext)(!0),Uu=()=>(0,f.useContext)(Hu),Wu=(0,f.createContext)(!0),Gu=()=>(0,f.useContext)(Wu),Ku=e=>{let t=(0,f.useCallback)(t=>{let n=window.matchMedia(e);return n.addEventListener(`change`,t),()=>n.removeEventListener(`change`,t)},[e]);return(0,f.useSyncExternalStore)(t,()=>window.matchMedia(e).matches,()=>!1)},$=(e,t,n=1)=>e?{duration:0}:{delay:t,duration:n,ease:Fu},qu=e=>(0,W.jsxs)(`svg`,{width:`0`,height:`0`,"aria-hidden":!0,focusable:`false`,className:`absolute`,...e,children:[(0,W.jsxs)(`filter`,{id:`ea-ink-duotone`,colorInterpolationFilters:`sRGB`,children:[(0,W.jsx)(`feColorMatrix`,{type:`matrix`,values:`0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0`}),(0,W.jsxs)(`feComponentTransfer`,{children:[(0,W.jsx)(`feFuncR`,{type:`table`,tableValues:`0.090 0.25 1 0.965`}),(0,W.jsx)(`feFuncG`,{type:`table`,tableValues:`0.078 0.215 0.282 0.957`}),(0,W.jsx)(`feFuncB`,{type:`table`,tableValues:`0.071 0.195 0.161 0.941`})]})]}),(0,W.jsxs)(`filter`,{id:`ea-ink-outline`,children:[(0,W.jsx)(`feMorphology`,{in:`SourceAlpha`,operator:`erode`,radius:`2`,result:`inside`}),(0,W.jsx)(`feComposite`,{in:`SourceGraphic`,in2:`inside`,operator:`out`})]})]}),Ju=e=>{let t=Array.from({length:20},(e,t)=>({x:20+t%5*15,y:84+Math.floor(t/5)*11,marked:t===12}));return(0,W.jsxs)(`svg`,{viewBox:`0 0 100 139`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,...e,children:[(0,W.jsx)(`rect`,{width:`100`,height:`139`,fill:`#d3e6f1`}),t.map(e=>(0,W.jsx)(`circle`,{cx:e.x,cy:e.y,r:e.marked?5:3.4,fill:e.marked?`#ff9f80`:`#a3c8de`},`${e.x}-${e.y}`))]})},Yu=e=>(0,W.jsxs)(`svg`,{viewBox:`0 0 100 139`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,...e,children:[(0,W.jsx)(`rect`,{width:`100`,height:`139`,fill:`#d3e3d2`}),(0,W.jsx)(`circle`,{cx:`70`,cy:`86`,r:`30`,fill:`#e6efdf`}),(0,W.jsx)(`circle`,{cx:`70`,cy:`86`,r:`14`,fill:`#f6efd9`}),(0,W.jsx)(`rect`,{x:`12`,y:`112`,width:`56`,height:`10`,rx:`1.5`,fill:`#8fb59a`}),(0,W.jsx)(`rect`,{x:`18`,y:`102`,width:`46`,height:`10`,rx:`1.5`,fill:`#a9c8b1`}),(0,W.jsx)(`rect`,{x:`14`,y:`92`,width:`40`,height:`10`,rx:`1.5`,fill:`#f2e9d6`}),(0,W.jsx)(`rect`,{x:`0`,y:`122`,width:`100`,height:`17`,fill:`#bcd4bd`})]}),Xu=e=>(0,W.jsxs)(`svg`,{viewBox:`0 0 100 139`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,...e,children:[(0,W.jsx)(`rect`,{width:`100`,height:`139`,fill:`#e2daf0`}),(0,W.jsx)(`circle`,{cx:`84`,cy:`30`,r:`7`,fill:`#f6f1fb`}),(0,W.jsx)(`path`,{d:`M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18`,fill:`none`,stroke:`#b4a6d8`,strokeWidth:`8`,strokeLinecap:`round`}),(0,W.jsxs)(`g`,{fill:`#f6f1fb`,children:[(0,W.jsx)(`circle`,{cx:`79`,cy:`128`,r:`1.6`}),(0,W.jsx)(`circle`,{cx:`65`,cy:`116`,r:`1.6`}),(0,W.jsx)(`circle`,{cx:`73`,cy:`100`,r:`1.6`}),(0,W.jsx)(`circle`,{cx:`60`,cy:`88`,r:`1.6`}),(0,W.jsx)(`circle`,{cx:`42`,cy:`82`,r:`1.6`})]})]}),Zu=e=>(0,W.jsxs)(`svg`,{viewBox:`0 0 100 139`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,...e,children:[(0,W.jsx)(`rect`,{width:`100`,height:`139`,fill:`#f8dccb`}),(0,W.jsx)(`circle`,{cx:`50`,cy:`96`,r:`38`,fill:`#fbe7da`}),(0,W.jsx)(`path`,{d:`M20 96a30 30 0 0 1 60 0Z`,fill:`#ff9f80`}),(0,W.jsx)(`rect`,{y:`96`,width:`100`,height:`43`,fill:`#f3c7ae`}),(0,W.jsx)(`rect`,{x:`14`,y:`104`,width:`72`,height:`2.4`,rx:`1.2`,fill:`#eab295`}),(0,W.jsx)(`rect`,{x:`24`,y:`112`,width:`52`,height:`2.4`,rx:`1.2`,fill:`#eab295`}),(0,W.jsx)(`rect`,{x:`34`,y:`120`,width:`32`,height:`2.4`,rx:`1.2`,fill:`#eab295`})]}),Qu=({label:e,icon:t=`right`,href:n,disabled:r=!1,onClick:i,className:a})=>{let o=t===`up-right`?Y:s,c=Pu(`ea-cta`,t===`up-right`&&`ea-cta-diagonal`,a),l=(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`span`,{className:`ea-cta-label`,children:e}),(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`ea-cta-mark`,children:[(0,W.jsx)(o,{className:`ea-cta-arrow ea-cta-arrow-out`,strokeWidth:2}),(0,W.jsx)(o,{className:`ea-cta-arrow ea-cta-arrow-in`,strokeWidth:2})]})]});return n?(0,W.jsx)(`a`,{href:n,className:c,children:l}):(0,W.jsx)(`button`,{type:`button`,className:c,disabled:r,onClick:i,children:l})},$u=(e,t)=>{let n=document.createElement(`canvas`).getContext(`2d`);if(!n)return[];let r=getComputedStyle(e),i=r.textTransform===`uppercase`?t.toUpperCase():t;n.font=`${r.fontWeight} 100px ${r.fontFamily}`;let a=e=>n.measureText(e).width;return[...i].map((e,t)=>{let n=i[t+1];return n?(a(e+n)-a(e)-a(n))/100:0})},ed=({text:e,delay:t,from:n,reverse:r=!1})=>{let{MOTION:i}=Q(),[a,o]=(0,f.useState)([]),s=(0,f.useRef)(null),c=Vu(),l=Uu(),u=[...e],d=n===`below`?`105%`:`-105%`;return(0,f.useEffect)(()=>{let t=!0;return document.fonts.ready.then(()=>{t&&s.current&&o($u(s.current,e))}),()=>{t=!1}},[e]),(0,W.jsx)(`span`,{ref:s,"aria-hidden":!0,className:`inline-block whitespace-nowrap`,children:u.map((e,n)=>{let o=r?u.length-1-n:n;return(0,W.jsx)(`span`,{className:`ea-letter-mask inline-block`,style:a[n]?{marginRight:`${a[n]}em`}:void 0,children:(0,W.jsx)(J.span,{className:`inline-block`,initial:{transform:`translateY(${d})`},animate:l?{transform:`translateY(0%)`}:void 0,transition:$(c,t+o*i.letterStagger,1.05),children:e})},`${e}-${n}`)})})},td={stiffness:420,damping:34,mass:.5},nd=e=>e instanceof Element?e.closest(`.ea-book-frame`)?`read`:e.closest(`a, button`)?`link`:`dot`:`dot`,rd=()=>{let[e,t]=(0,f.useState)(`dot`),n=(0,f.useRef)(null),r=(0,f.useRef)(`dot`),i=G(-100),a=G(-100),o=G(0),s=K(i,td),c=K(a,td),{MOTION:l}=Q(),{dot:u,ring:d,disc:p,readLabel:m}=l.cursor;return(0,f.useEffect)(()=>{let e=n.current?.parentElement;if(!e)return;let s=n=>{let s=e.getBoundingClientRect(),c=nd(n.target);i.set(n.clientX-s.left),a.set(n.clientY-s.top),o.set(1),c!==r.current&&(r.current=c,t(c))},c=()=>o.set(0);return e.addEventListener(`pointermove`,s,{passive:!0}),e.addEventListener(`pointerleave`,c),()=>{e.removeEventListener(`pointermove`,s),e.removeEventListener(`pointerleave`,c)}},[i,a,o]),(0,W.jsxs)(`div`,{ref:n,"aria-hidden":!0,className:`pointer-events-none absolute inset-0 z-[60] overflow-hidden`,children:[(0,W.jsxs)(J.div,{className:`absolute top-0 left-0`,style:{x:s,y:c,opacity:o},children:[(0,W.jsx)(J.div,{className:`border-ea-accent absolute rounded-full border-[1.5px]`,style:{width:d,height:d,left:-d/2,top:-d/2},initial:{transform:`scale(0.2)`,opacity:0},animate:e===`link`?{transform:`scale(1)`,opacity:1}:{transform:`scale(0.2)`,opacity:0},transition:{duration:.35,ease:Fu}}),(0,W.jsx)(J.div,{className:`bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase`,style:{width:p,height:p,left:-p/2,top:-p/2},initial:{transform:`scale(0)`,opacity:0},animate:e===`read`?{transform:`scale(1)`,opacity:1}:{transform:`scale(0)`,opacity:0},transition:{duration:.4,ease:Fu},children:m})]}),(0,W.jsx)(J.div,{className:`absolute top-0 left-0`,style:{x:i,y:a,opacity:o},children:(0,W.jsx)(J.div,{className:`bg-ea-accent ring-ea-page absolute rounded-full ring-2`,style:{width:u,height:u,left:-u/2,top:-u/2},animate:{transform:e===`dot`?`scale(1)`:e===`link`?`scale(0.5)`:`scale(0)`},transition:{duration:.3,ease:Fu}})})]})},id=[.76,0,.24,1],ad={fromRadius:70,toRadius:760},od=({onOpen:e})=>{let{INTRO:t,NAME:n,SPLASH:r}=Q(),[i,a]=(0,f.useState)(!1),[o,s]=(0,f.useState)(!1),c=(0,f.useRef)(!1),l=(0,f.useId)(),u=G(0),d=sl`radial-gradient(circle ${u}px at 50% 50%, transparent ${q(u,e=>e-1)}px, #000 ${u}px)`,p=(0,f.useId)(),m=(0,f.useCallback)(()=>{if(c.current)return;c.current=!0,e();let t=Math.hypot(window.innerWidth,window.innerHeight)/2+24;Hl(u,t,{duration:r.openDuration,ease:id}).then(()=>s(!0))},[u,e]);return(0,f.useEffect)(()=>{let e=!0,t=new Promise(e=>window.setTimeout(e,r.fontTimeout*1e3));return Promise.race([document.fonts.ready,t]).then(()=>{e&&a(!0)}),()=>{e=!1}},[]),(0,f.useEffect)(()=>{if(!i)return;let e=window.setTimeout(m,r.openAt*1e3);return()=>window.clearTimeout(e)},[i,m]),(0,f.useEffect)(()=>{if(o)return;let e=document.documentElement,t=e.style.overflow;return e.style.overflow=`hidden`,window.addEventListener(`keydown`,m),()=>{e.style.overflow=t,window.removeEventListener(`keydown`,m)}},[o,m]),o?null:(0,W.jsxs)(J.div,{"aria-hidden":!0,className:`ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col`,style:{maskImage:d,WebkitMaskImage:d},onPointerDown:m,children:[(0,W.jsx)(`div`,{className:`ea-wrap flex h-19 shrink-0 items-center`,children:(0,W.jsx)(J.p,{className:`text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase`,initial:{opacity:0},animate:i?{opacity:1}:void 0,transition:{delay:.2,duration:.8},children:t.roles.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[t>0&&(0,W.jsx)(`span`,{className:`text-ea-accent`,children:`/`}),(0,W.jsx)(`span`,{children:e})]},e))})}),(0,W.jsx)(`div`,{className:`pointer-events-none absolute inset-0 flex items-center justify-center`,children:(0,W.jsxs)(`svg`,{viewBox:`0 23 1000 414`,className:`ea-splash-name font-ea-display font-black`,children:[(0,W.jsxs)(`defs`,{children:[(0,W.jsx)(`clipPath`,{id:p,children:(0,W.jsx)(J.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:i?{scaleX:1}:void 0,transition:{delay:r.drawAt,duration:r.drawDuration,ease:Fu}})}),(0,W.jsx)(`clipPath`,{id:l,children:(0,W.jsx)(J.circle,{cx:0,cy:230,r:ad.fromRadius,initial:{x:-260,scale:1},animate:i?{x:500,scale:ad.toRadius/ad.fromRadius}:void 0,transition:{delay:r.floodAt,duration:r.floodDuration,ease:id}})})]}),(0,W.jsxs)(`g`,{clipPath:`url(#${p})`,filter:`url(#ea-ink-outline)`,textAnchor:`middle`,children:[(0,W.jsx)(`text`,{x:500,y:255,fontSize:300,letterSpacing:`0.02em`,fill:`var(--color-ea-accent)`,children:n.first.toUpperCase()}),(0,W.jsx)(`text`,{x:500,y:424,fontSize:196,letterSpacing:`0.02em`,fill:`var(--color-ea-page)`,children:n.last.toUpperCase()})]}),(0,W.jsxs)(`g`,{clipPath:`url(#${l})`,textAnchor:`middle`,children:[(0,W.jsx)(`text`,{x:500,y:255,fontSize:300,letterSpacing:`0.02em`,fill:`var(--color-ea-accent)`,children:n.first.toUpperCase()}),(0,W.jsx)(`text`,{x:500,y:424,fontSize:196,letterSpacing:`0.02em`,fill:`var(--color-ea-page)`,children:n.last.toUpperCase()})]})]})})]})},sd=({label:e,href:t,active:n=!1,step:r})=>{let{MOTION:i}=Q(),a=Vu(),o=Uu();return(0,W.jsx)(J.li,{initial:{opacity:0,transform:`translateY(8px)`},animate:o?{opacity:1,transform:`translateY(0px)`}:void 0,transition:$(a,i.delays.nav+.15+r*.08,.8),children:(0,W.jsx)(`a`,{href:t,"aria-current":n?`page`:void 0,className:Pu(`ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase`,n?`text-ea-accent`:`text-ea-ink`),children:(0,W.jsxs)(`span`,{className:`ea-roll`,children:[(0,W.jsx)(`span`,{children:e}),(0,W.jsx)(`span`,{"aria-hidden":!0,children:e})]})})})},cd=()=>{let{BRAND:e,MOTION:t,NAV_CTA:n,NAV_LINKS:r,NAV_STATUS:i}=Q(),a=Vu(),o=Uu(),{left:s,right:c}=r;return(0,W.jsx)(`header`,{className:`ea-wrap`,children:(0,W.jsxs)(`nav`,{"aria-label":`Main`,className:`ea-nav`,children:[(0,W.jsx)(`a`,{href:e.href,className:`ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase`,children:(0,W.jsx)(J.span,{className:`block`,initial:{transform:`translateY(105%)`},animate:o?{transform:`translateY(0%)`}:void 0,transition:$(a,t.delays.nav,.9),children:e.name})}),(0,W.jsxs)(J.p,{className:`ea-nav-status`,initial:{opacity:0},animate:o?{opacity:1}:void 0,transition:$(a,t.delays.nav+.5,.8),children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`ea-nav-status-dot`}),i.label,(0,W.jsx)(`span`,{"aria-hidden":!0,className:`text-ea-accent`,children:`·`}),(0,W.jsx)(`span`,{className:`text-ea-ink`,children:i.detail})]}),(0,W.jsx)(`ul`,{className:`ea-nav-left`,children:s.map((e,t)=>(0,W.jsx)(sd,{...e,step:s.length-1-t},e.label))}),(0,W.jsx)(`ul`,{className:`ea-nav-right`,children:c.map((e,t)=>(0,W.jsx)(sd,{...e,step:t},e.label))}),(0,W.jsx)(J.div,{className:`ea-nav-cta`,initial:{opacity:0,transform:`translateY(8px)`},animate:o?{opacity:1,transform:`translateY(0px)`}:void 0,transition:$(a,t.delays.nav+.15+c.length*.08,.8),children:n&&(0,W.jsx)(Qu,{label:n.label,href:n.href,icon:`up-right`})})]})})},ld={hidden:{opacity:0,transform:`translateY(0.45em)`,clipPath:`inset(0% 0% 100% 0%)`},shown:{opacity:1,transform:`translateY(0em)`,clipPath:`inset(-20% -5% -35% -5%)`}},ud=()=>{let{INTRO:e,MOTION:t}=Q(),n=Vu(),r=Uu(),i=t.delays.intro;return(0,W.jsxs)(`div`,{className:`ea-intro`,children:[(0,W.jsx)(J.p,{className:`ea-intro-roles text-ea-ink font-medium uppercase`,initial:ld.hidden,animate:r?ld.shown:void 0,transition:$(n,i,.9),children:e.roles.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[t>0&&(0,W.jsx)(`span`,{"aria-hidden":!0,className:`text-ea-accent`,children:`/`}),(0,W.jsx)(`span`,{children:e})]},e))}),(0,W.jsx)(`p`,{className:`ea-intro-headline text-ea-ink font-medium`,children:e.headline.map((e,t)=>(0,W.jsx)(J.span,{className:`block`,initial:ld.hidden,animate:r?ld.shown:void 0,transition:$(n,i+.1+t*.09,1),children:e},e))}),(0,W.jsx)(J.hr,{className:`ea-intro-rule bg-ea-accent origin-left border-0`,initial:{transform:`scaleX(0)`},animate:r?{transform:`scaleX(1)`}:void 0,transition:$(n,i+.45,.9)}),(0,W.jsx)(J.p,{className:`ea-intro-description text-ea-muted font-light`,initial:{opacity:0,transform:`translateY(10px)`},animate:r?{opacity:1,transform:`translateY(0px)`}:void 0,transition:$(n,i+.55,.9),children:e.description})]})},dd=()=>{let{MOTION:e,SOCIAL_LINKS:t}=Q(),n=Vu(),r=Uu(),i=t=>$(n,e.delays.socials+t*.07,.8);return(0,W.jsx)(`ul`,{"aria-label":`Social links`,className:`ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]`,children:t.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[t>0&&(0,W.jsx)(J.li,{"aria-hidden":!0,className:`text-ea-accent`,initial:{opacity:0},animate:r?{opacity:1}:void 0,transition:i(t*2-1),children:`/`}),(0,W.jsx)(J.li,{initial:{opacity:0,transform:`translateY(8px)`},animate:r?{opacity:1,transform:`translateY(0px)`}:void 0,transition:i(t*2),children:(0,W.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,className:`ea-link inline-flex min-h-10 items-center`,children:e.label})})]},e.label))})},fd=()=>{let e=new Date;return e.setDate(e.getDate()+1),e.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`})},pd=e=>String(e).padStart(2,`0`),md=({date:e})=>{let{LETTER:t}=Q(),n=Vu(),r=(e,t)=>n?{duration:0}:{delay:e,duration:t,ease:Fu};return(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`ea-envelope`,children:[(0,W.jsx)(J.span,{className:`ea-envelope-letter`,initial:{transform:`translateY(-78%)`},animate:{transform:`translateY(6%)`},transition:r(.2,1.05)}),(0,W.jsx)(`span`,{className:`ea-envelope-side ea-envelope-left`}),(0,W.jsx)(`span`,{className:`ea-envelope-side ea-envelope-right`}),(0,W.jsx)(`span`,{className:`ea-envelope-bottom`}),(0,W.jsx)(J.span,{className:`ea-envelope-flap`,initial:{transform:`rotateX(180deg)`,opacity:0},animate:{transform:`rotateX(0deg)`,opacity:1},transition:r(1.2,.95),children:(0,W.jsx)(`span`,{className:`ea-envelope-flap-shape`})}),(0,W.jsx)(J.span,{className:`ea-wax-seal font-ea-display`,initial:{transform:`scale(2.2)`,opacity:0},animate:{transform:`scale(1)`,opacity:1},transition:r(2.25,.55),children:t.seal}),(0,W.jsxs)(J.span,{className:`ea-postmark`,initial:{transform:`scale(1.7) rotate(-34deg)`,opacity:0},animate:{transform:`scale(1) rotate(-12deg)`,opacity:1},transition:r(2.75,.55),children:[(0,W.jsx)(`span`,{children:t.postmark}),(0,W.jsx)(`span`,{className:`ea-postmark-date`,children:e})]})]})},hd=()=>{let{LETTER:e,MOTION:t}=Q(),[n,r]=(0,f.useState)(0),[i,a]=(0,f.useState)(0),[o,s]=(0,f.useState)(`typing`),c=(0,f.useRef)({step:``,ms:0}),l=Vu(),u=Uu(),d=Gu(),p=t.letter,m=e.messages[n%Math.max(e.messages.length,1)]??``,h=l?m:m.slice(0,i),g=h.length===m.length,_=l?{duration:0}:{duration:.75,ease:Fu};return(0,f.useEffect)(()=>{if(!u||l||!d)return;let t,f;if(o===`typing`&&i<m.length){let e=m[i-1]??``;t=p.perCharacter+(/[,.]/.test(e)?p.pauseAfterPunctuation:0),f=()=>a(e=>e+1)}else o===`typing`?(t=p.beforeSeal,f=()=>s(`pressing`)):o===`pressing`?(t=p.press,f=()=>s(`sealing`)):(t=p.sealHold,f=()=>{r(t=>(t+1)%e.messages.length),a(0),s(`typing`)});let h=`${n}:${o}:${i}`,g=c.current.step===h?c.current.ms:0,_=performance.now()-g,v=window.setTimeout(f,Math.max(0,t*1e3-g));return()=>{c.current={step:h,ms:performance.now()-_},window.clearTimeout(v)}},[u,l,d,n,o,i,m,p]),(0,W.jsxs)(J.section,{"aria-label":e.eyebrow,className:`ea-pad`,initial:{clipPath:`inset(0% 0% 0% 100%)`},animate:u?{clipPath:`inset(-10% -10% 0% -10%)`}:void 0,transition:$(l,t.delays.pad,1.15),children:[(0,W.jsx)(`p`,{className:`sr-only`,children:`${e.greeting} ${e.messages[0]}`}),(0,W.jsx)(`div`,{"aria-hidden":!0,className:`ea-pad-inner`,children:(0,W.jsx)(Qs,{mode:`wait`,initial:!1,children:o===`sealing`?(0,W.jsxs)(J.div,{className:`ea-letter-envelope-view`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:`70%`,rotate:8},transition:l?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[(0,W.jsxs)(`p`,{className:`ea-letter-eyebrow`,children:[e.sealing,` · `,fd()]}),(0,W.jsx)(md,{date:fd()})]},`envelope-${n}`):(0,W.jsxs)(J.div,{className:`ea-letter-sheet`,initial:{opacity:0,transform:`translateY(28px) rotate(-1.4deg)`},animate:{opacity:1,transform:`translateY(0px) rotate(-1.4deg)`},exit:{opacity:0,transform:`translateY(40px) scale(0.94) rotate(-1.4deg)`},transition:_,children:[(0,W.jsxs)(`p`,{className:`ea-letter-eyebrow`,children:[e.eyebrow,e.themes?.[n]?(0,W.jsxs)(`span`,{className:`ea-letter-theme`,children:[` · `,e.themes[n]]}):null]}),(0,W.jsx)(`span`,{className:Pu(`ea-letter-stamp`,g&&`is-ready`,o===`pressing`&&`is-pressed`),children:e.stamp}),(0,W.jsx)(`p`,{className:`ea-letter-greeting`,children:e.greeting}),(0,W.jsxs)(`p`,{className:`ea-letter-field ea-letter-read`,children:[h,o===`typing`&&!l&&(0,W.jsx)(`span`,{className:`ea-letter-caret`})]}),(0,W.jsxs)(`p`,{className:`ea-letter-meta`,children:[e.counter,` `,pd(n+1),` / `,pd(e.messages.length)]})]},`sheet-${n}`)})})]})},gd={sunrise:Zu,lamp:Yu,path:Xu,days:Ju},_d={stiffness:160,damping:20,mass:.7},vd={stiffness:90,damping:17,mass:.9},yd={rotateY:-24,rotateX:6},bd=()=>{let{BOOK_CARD:e,BOOKS:t,MOTION:n,NAME:r}=Q(),[i,a]=(0,f.useState)(0),[o,s]=(0,f.useState)(!1),[c,l]=(0,f.useState)(!1),[u,d]=(0,f.useState)(!1),p=(0,f.useRef)(null),m=(0,f.useRef)(null),h=Vu(),g=Uu(),_=Gu(),v=Ku(Ru.finePointer),y=G(0),b=G(0),x=G(0),S=G(0),C=K(y,_d),w=K(b,_d),T=K(x,_d),E=K(S,vd),D=q([C,E],([e,t])=>(yd.rotateY+e*n.bookTilt)*(1-t)+e*3*t),O=q([w,E],([e,t])=>(yd.rotateX-e*n.bookTilt*.5)*(1-t)-e*2*t),k=q(E,e=>`${e*50}%`),A=q(E,e=>1+e*.2),ee=q(E,e=>1+e*1.1),te=q([T,E],([e,t])=>-Math.max(e*n.bookOpen,t*178)),ne=v&&!h,{delays:j}=n,M=t[i%Math.max(t.length,1)],N=gd[M.art],re={rotateY:D,rotateX:O,x:k,scale:A,"--ea-cover":M.colors.cover,"--ea-cover-type":M.colors.type,"--ea-spine":M.colors.spine},ie=()=>{s(!1),S.set(0)};return(0,f.useEffect)(()=>{if(!o)return;let e=e=>{e.key===`Escape`&&ie()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,f.useEffect)(()=>()=>{p.current&&window.clearTimeout(p.current)},[]),(0,f.useEffect)(()=>{if(!g||u||o||h||!_)return;let e=m.current?.index===i?m.current.ms:0,r=performance.now()-e,s=window.setTimeout(()=>{l(!0),a(e=>(e+1)%t.length)},Math.max(0,n.bookCycle*1e3-e));return()=>{m.current={index:i,ms:performance.now()-r},window.clearTimeout(s)}},[g,u,o,h,_,i]),(0,f.useEffect)(()=>{m.current=null},[u,o]),(0,W.jsxs)(`figure`,{className:`ea-book`,children:[(0,W.jsx)(J.button,{type:`button`,"aria-expanded":o,"aria-label":`${o?e.close:e.open} ${M.title}`,className:`ea-book-frame block w-full overflow-hidden`,initial:{clipPath:`inset(0% 0% 100% 0%)`},animate:g?{clipPath:`inset(0% 0% 0% 0%)`}:void 0,transition:$(h,j.book,1.05),onPointerEnter:()=>{d(!0),ne&&!o&&x.set(1)},onPointerMove:e=>{if(!ne)return;let t=e.currentTarget.getBoundingClientRect();y.set((e.clientX-t.left)/t.width*2-1),b.set((e.clientY-t.top)/t.height*2-1)},onPointerLeave:()=>{d(!1),y.set(0),b.set(0),x.set(0)},onClick:()=>{x.set(0),o?(ie(),h&&E.jump(0),p.current=window.setTimeout(()=>{l(!0),a(e=>(e+1)%t.length)},h?0:650)):(s(!0),h&&E.jump(1),S.set(1))},children:(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`ea-book-stage`,children:[(0,W.jsx)(J.span,{className:`ea-book-shadow`,style:{scaleX:ee}}),(0,W.jsx)(Qs,{initial:!1,children:(0,W.jsx)(J.span,{className:`ea-book-slot`,initial:{transform:`translateX(100%)`},animate:{transform:`translateX(0%)`},exit:{transform:`translateX(-100%)`},transition:h?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:(0,W.jsxs)(J.span,{className:`ea-book-3d`,style:re,initial:!c&&{y:`18%`,opacity:0},animate:g?{y:`0%`,opacity:1}:void 0,transition:$(h,j.book+.35,1.1),children:[(0,W.jsx)(`span`,{className:`ea-book-back`}),(0,W.jsx)(`span`,{className:`ea-book-edge`}),(0,W.jsx)(`span`,{className:`ea-book-spine`,children:(0,W.jsx)(`span`,{children:M.title})}),(0,W.jsxs)(`span`,{className:`ea-book-page`,children:[(0,W.jsx)(`span`,{className:`ea-book-page-text`,children:M.text}),(0,W.jsx)(`span`,{className:`ea-book-folio`,children:e.folio})]}),(0,W.jsx)(`span`,{className:`ea-book-hinge`,children:(0,W.jsxs)(J.span,{className:`ea-book-cover`,style:{rotateY:te},children:[(0,W.jsxs)(`span`,{className:`ea-book-cover-front`,children:[(0,W.jsx)(N,{className:`ea-book-art`}),(0,W.jsx)(`span`,{className:`ea-book-title font-ea-display`,children:M.coverLines.map(e=>(0,W.jsx)(`span`,{className:`block`,children:e},e))}),(0,W.jsx)(`span`,{className:`ea-book-byline`,children:(0,W.jsx)(`span`,{children:`${r.first} ${r.last}`.trim()})})]}),(0,W.jsxs)(`span`,{className:`ea-book-cover-inside`,children:[(0,W.jsx)(`span`,{className:`ea-book-page-chapter`,children:M.chapter}),(0,W.jsx)(`span`,{className:`ea-book-inside-title font-ea-display`,children:M.chapterTitle})]})]})})]})},i)})]})}),(0,W.jsx)(`p`,{className:`sr-only`,"aria-live":`polite`,children:o?`${M.title}. ${M.chapter}: ${M.chapterTitle}. ${M.text}`:``}),(0,W.jsxs)(`figcaption`,{className:`ea-book-caption flex items-center gap-3`,children:[(0,W.jsx)(J.span,{className:`ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap`,initial:{opacity:0,transform:`translateX(-12px)`},animate:g?{opacity:1,transform:`translateX(0px)`}:void 0,transition:$(h,j.book+.45,.8),children:(0,W.jsx)(J.span,{className:`block`,initial:{opacity:0,transform:`translateY(6px)`},animate:{opacity:1,transform:`translateY(0px)`},children:M.label},i)}),(0,W.jsx)(J.span,{className:`ea-book-topics text-ea-muted text-[13px] whitespace-nowrap`,initial:{opacity:0},animate:g?{opacity:1}:void 0,transition:$(h,j.book+.6,.8),children:(0,W.jsx)(J.span,{className:`block`,initial:{opacity:0,transform:`translateY(6px)`},animate:{opacity:1,transform:`translateY(0px)`},children:M.topics.map((e,t)=>(0,W.jsxs)(f.Fragment,{children:[t>0&&(0,W.jsx)(`span`,{"aria-hidden":!0,className:`text-ea-accent`,children:` / `}),e]},e))},i)}),(0,W.jsx)(J.a,{href:e.href,"aria-label":`Read about ${M.title}`,className:`ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2`,initial:{transform:`scale(0) rotate(-90deg)`},animate:g?{transform:`scale(1) rotate(0deg)`}:void 0,transition:$(h,j.book+.7,.7),children:(0,W.jsxs)(`span`,{className:`ea-cta-mark ea-cta-diagonal`,children:[(0,W.jsx)(Y,{"aria-hidden":!0,className:`ea-cta-arrow ea-cta-arrow-out`,strokeWidth:2}),(0,W.jsx)(Y,{"aria-hidden":!0,className:`ea-cta-arrow ea-cta-arrow-in`,strokeWidth:2})]})})]})]})},xd={stiffness:50,damping:18,mass:.9},Sd={stiffness:380,damping:36,mass:.6},Cd=()=>{let{BOOKS:e,IMAGES:t,LETTER:n,MOTION:r,NAME:i,REDUCED:a}=Q(),[o,s]=(0,f.useState)(!1),[c,l]=(0,f.useState)(!1),[u,d]=(0,f.useState)(!0),p=(0,f.useRef)(null),m=(0,f.useRef)(null),h=(0,f.useRef)(!1),g=Vu(),_=Ku(Ru.finePointer),v=Ku(Ru.composition),y=Ku(Ru.reducedMotion),b=a??y,x=G(0),S=G(0),C=K(x,xd),w=K(S,xd),T=q(C,e=>e*-r.depth.first),E=q(w,e=>e*-r.depth.first*.4),D=q(C,e=>e*-r.depth.last),O=q(w,e=>e*-r.depth.last*.3),k=q(C,e=>e*r.depth.portrait),A=G(0),ee=G(0),te=G(0),ne=K(A,Sd),j=K(ee,Sd),M=sl`${ne}px`,N=sl`${j}px`,re=sl`${te}px`,{delays:ie,spotlight:ae}=r,oe=_&&!g,se=oe&&v&&c,ce=o||b,le=_&&!b,ue={"--ea-spot-x":M,"--ea-spot-y":N,"--ea-spot-r":re};(0,f.useEffect)(()=>{if(!ce)return;let e=window.setTimeout(()=>l(!0),ae.readyAfter*1e3);return()=>window.clearTimeout(e)},[ce,ae.readyAfter]),(0,f.useEffect)(()=>{let e=p.current;if(!e)return;let t=!0,n=()=>d(t&&!document.hidden),r=new IntersectionObserver(([e])=>{t=e.isIntersecting,n()});return r.observe(e),document.addEventListener(`visibilitychange`,n),()=>{r.disconnect(),document.removeEventListener(`visibilitychange`,n)}},[]);let de=(0,f.useCallback)(()=>s(!0),[]);return(0,W.jsxs)(`section`,{ref:p,id:`top`,"aria-label":`${i.first} ${i.last}`,className:Pu(`ea-hero bg-ea-page text-ea-ink font-ea-sans relative`,le&&`ea-has-cursor`),onPointerMove:e=>{if(!oe||(x.set(e.clientX/window.innerWidth*2-1),S.set(e.clientY/window.innerHeight*2-1),!se||!m.current))return;let t=m.current.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;h.current||(h.current=!0,te.get()<1&&(ne.jump(n),j.jump(r)),Hl(te,ae.radius,{duration:.6,ease:Fu})),A.set(n),ee.set(r)},onPointerLeave:()=>{x.set(0),S.set(0),h.current=!1,Hl(te,0,{duration:.45,ease:Fu})},children:[(0,W.jsx)(qu,{}),le&&(0,W.jsx)(rd,{}),!b&&(0,W.jsx)(od,{onOpen:de}),(0,W.jsxs)(Hu.Provider,{value:ce,children:[(0,W.jsx)(cd,{}),(0,W.jsx)(`div`,{className:`ea-wrap ea-stage`,children:(0,W.jsxs)(J.div,{ref:m,className:`ea-canvas`,style:ue,children:[(0,W.jsxs)(`div`,{className:`ea-figure`,children:[(0,W.jsx)(`div`,{className:`ea-layer ea-layer-name ea-layer-base`,children:(0,W.jsxs)(`h1`,{className:`ea-name font-ea-display font-black uppercase`,children:[(0,W.jsx)(`span`,{className:`sr-only`,children:`${i.first} ${i.last}`}),(0,W.jsx)(J.span,{className:`ea-name-first text-ea-accent`,style:{x:T,y:E},children:(0,W.jsx)(ed,{text:i.first,delay:ie.first,from:`below`})}),(0,W.jsx)(J.span,{className:`ea-name-last text-ea-ink`,style:{x:D,y:O},children:(0,W.jsx)(ed,{text:i.last,delay:ie.last,from:`above`,reverse:!0})})]})}),se&&(0,W.jsx)(`div`,{"aria-hidden":!0,className:`ea-layer ea-layer-name ea-layer-ink`,children:(0,W.jsxs)(`div`,{className:`ea-name font-ea-display font-black uppercase`,children:[(0,W.jsx)(J.span,{className:`ea-name-first ea-ink-first`,style:{x:T,y:E},children:i.first}),(0,W.jsx)(J.span,{className:`ea-name-last ea-ink-last`,style:{x:D,y:O},children:i.last})]})}),(0,W.jsx)(`div`,{className:`ea-layer ea-layer-portrait ea-layer-base`,children:t.portrait&&(0,W.jsx)(J.img,{src:t.portrait.src,alt:t.portrait.alt,width:t.portrait.width,height:t.portrait.height,fetchPriority:`high`,decoding:`async`,className:`ea-portrait origin-bottom`,style:{x:k},initial:{clipPath:`inset(100% 0% 0% 0%)`,scale:1.06},animate:ce?{clipPath:`inset(0% 0% 0% 0%)`,scale:1}:void 0,transition:$(g,ie.portrait,1.3)})}),se&&t.portrait&&(0,W.jsx)(`div`,{"aria-hidden":!0,className:`ea-layer ea-layer-portrait ea-layer-ink`,children:(0,W.jsx)(J.img,{src:t.portrait.src,alt:``,width:t.portrait.width,height:t.portrait.height,decoding:`async`,className:`ea-portrait ea-ink-portrait`,style:{x:k}})})]}),(0,W.jsx)(ud,{}),(0,W.jsxs)(Wu.Provider,{value:u,children:[n.messages.length>0&&(0,W.jsx)(hd,{}),e.length>0&&(0,W.jsx)(bd,{})]}),(0,W.jsx)(dd,{})]})})]})]})},wd={width:`100%`},Td=`/* Theme tokens of the block (its @theme), scoped to the component */
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #ff4829;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

/* The utilities the block's @theme generated (bg-ea-page, text-ea-ink, font-ea-display, ...), defined here because the host's Tailwind does not know these tokens */
@layer utilities {
  .bg-ea-page {
    background-color: var(--color-ea-page);
  }
  .bg-ea-ink {
    background-color: var(--color-ea-ink);
  }
  .bg-ea-accent {
    background-color: var(--color-ea-accent);
  }
  .text-ea-page {
    color: var(--color-ea-page);
  }
  .text-ea-page\\/70 {
    color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  }
  .text-ea-ink {
    color: var(--color-ea-ink);
  }
  .text-ea-accent {
    color: var(--color-ea-accent);
  }
  .text-ea-muted {
    color: var(--color-ea-muted);
  }
  .border-ea-accent {
    border-color: var(--color-ea-accent);
  }
  .ring-ea-page {
    --tw-ring-color: var(--color-ea-page);
  }
  .font-ea-display {
    font-family: var(--font-ea-display);
  }
  .font-ea-sans {
    font-family: var(--font-ea-sans);
  }
  .font-ea-mono {
    font-family: var(--font-ea-mono);
  }
}

/**
 * The navbar and the composition share one centred container with a 16, 24 then 40px gutter; the hero is the
 * size container they measure it from. On the wide composition the container fills the screen's width up to
 * 1440px (--ea-w) and the design scales with it; past that nothing grows and the extra space goes to the sides.
 */
.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

/**
 * Navbar below 1024px: the logo centred on the first row with the contact button at its right end, and the four
 * links spread across the second row with equal space between them (the two link lists dissolve into the grid,
 * which spaces its four columns evenly). From 1024px it becomes a single row.
 */
.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: center;
}

.ea-nav-cta {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: end;
}

.ea-nav-left,
.ea-nav-right {
  display: contents;
  white-space: nowrap;
}

.ea-nav-left > li,
.ea-nav-right > li {
  grid-row: 2;
}

/**
 * On the narrowest phones the contact button is its arrow disc alone; its label stays for screen readers.
 * From 420px it shows its short label beside the disc, so visitors can see what it does.
 */
@media (max-width: 419px) {
  .ea-nav-cta .ea-cta {
    gap: 0;
    padding: 4px;
  }

  .ea-nav-cta .ea-cta-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* The note at the navbar's left edge: shown from 1024px, where it balances the contact button */
.ea-nav-status {
  display: none;
}

/* Rolling labels: the visible copy slides up and out as its twin slides up into place */
.ea-roll {
  position: relative;
  display: inline-block;
  overflow: hidden;
  line-height: 1.25;
}

.ea-roll > span {
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-roll > span + span {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
}

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child {
    transform: translateY(-100%);
  }

  .ea-nav-link:hover .ea-roll > span + span {
    transform: translateY(0);
  }
}

/* Menu type: medium capitals with open tracking; the current page is marked with a small orange dot */
.ea-nav-link {
  font-size: clamp(12px, 3.4vw, 13px);
  letter-spacing: 0.06em;
}

.ea-nav-link[aria-current='page']::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.ea-nav-logo {
  font-size: 28px;
}

/**
 * From 640px the navbar is one row: the wordmark in the exact centre and the four links mirroring each other
 * around it with one equal gap (--ea-nav-gap); the contact button ends on the right edge. Type and spacing
 * follow the screen only within set limits, tighter on a tablet so everything fits on the row.
 */
@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }

  .ea-nav-logo {
    grid-area: logo;
  }

  .ea-nav-left,
  .ea-nav-right {
    display: flex;
  }

  .ea-nav-left {
    grid-area: left;
    justify-self: end;
    gap: var(--ea-nav-gap);
    margin-right: var(--ea-nav-gap);
  }

  .ea-nav-right {
    grid-area: right;
    justify-self: start;
    gap: var(--ea-nav-gap);
    margin-left: var(--ea-nav-gap);
  }

  .ea-nav-cta {
    grid-area: right;
  }

  .ea-nav-link {
    font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
  }

  .ea-nav-logo {
    font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
  }
}

@media (min-width: 1024px) {
  .ea-nav {
    --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
  }
}

/* The navbar's status note needs the room a wider screen gives, so it appears from 1280px */
@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left;
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* A live dot: a soft ring breathes out from it, slowly, so it reads as present without pulling focus */
  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

/**
 * The ink button (CONTACT and the letter's actions): an outlined pill with an orange arrow disc at its end. On
 * hover or keyboard focus a circle of ink grows out of the disc until it fills the pill, the label turns to
 * the page colour, and the arrow leaves its disc as a fresh one arrives from the other side.
 */
.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(23 20 18 / 0.4);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The ink starts as a dot at the disc's centre; scaled up 14 times it covers any of these pills */
.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

/**
 * Phones and tablets: the name and portrait form one framed figure, the portrait standing on a sheet of paper;
 * the introduction, the writing pad, the book and the social links follow it
 */
.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

/* The name and portrait layers only matter on the wide composition; on smaller screens they leave no box */
.ea-layer {
  display: contents;
}

/* The ink spotlight's twins: the name as outlined type, the portrait through the ink duotone filter */
.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.8;
}

/* Set on each line, not the heading, so the em resolves against the giant size rather than 16px */
.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

/**
 * Each letter of the name is revealed inside a mask that hugs the capitals (overshoot included) rather than the
 * line box, so a letter in motion only ever shows within its own line and never crosses the other one
 */
.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

/**
 * Inter's capitals start 0.039em inside their box and MONROE's box ends 0.05em past its last stroke (its
 * trailing letter-spacing included), so the margins put the ink itself on the container edges
 */

.ea-name-first {
  font-size: 27.4cqw;
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: 22.3cqw;
  margin-right: -0.05em;
}

/* The paper the portrait stands on, where the composition's desk sits on a wide screen */
.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 260px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

/**
 * The letter to tomorrow. The area holds one view at a time: the letter sheet, the sealed envelope, the sent note,
 * the waiting envelope, or the opened letter. The sheet is the paper, tipped slightly as if just set down.
 */
.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 380px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #fbf9f5;
  box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

/* Dim while the letter is being typed, full once it is finished, and pressed flat in orange as it seals */
.ea-letter-stamp {
  opacity: 0.35;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 17px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 17px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

/* The typewriter's caret: an orange block that blinks after the last typed character */
.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% {
    opacity: 0;
  }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

/* The sealing view: its label above the envelope, both centred in the letter's space at every width */
.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

/* The label here has no stamp to clear, so it drops the sheet's right inset and stays truly centred */
.ea-letter-theme {
  color: var(--color-ea-accent);
}

.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

/**
 * The envelope from the back: paper body, two side folds and a bottom fold meeting under a top flap that is
 * hinged at the top edge. Sized in its own width (cqw) so the seal and postmark keep their proportions.
 */
.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(23 20 18 / 0.55),
    0 2px 6px -2px rgb(23 20 18 / 0.18);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

/* The letter being packed: a folded sheet with a few typed lines, slid down behind the folds */
.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(23 20 18 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40%
      no-repeat,
    #fbf9f5;
  box-shadow: 0 2px 6px rgb(23 20 18 / 0.15);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left {
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.ea-envelope-right {
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

/* The flap's soft shadow comes from a filter on its wrapper, since a clip-path would cut a box-shadow off */
.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(23 20 18 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* The wax seal, pressed where the flap's tip meets the folds: a slightly domed disc with a raised rim */
.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ff7457, var(--color-ea-accent) 55%, #c9361c);
  box-shadow:
    0 3px 6px rgb(23 20 18 / 0.3),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(246 244 240 / 0.9);
  font-size: 7.5cqw;
  font-weight: 900;
  line-height: 1;
}

/* A round postmark on the bottom fold, with cancellation bars running off to its left */
.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.6cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/**
 * Landscape screens from 1024px: the design's composition, measured on a 1280px grid in units of --ea-u, so
 * it scales with the container (1.0625px at 1440, never more). The canvas fills the hero below the navbar.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  /**
   * Never shorter than the name, the introduction and the social links need at their smallest scale, so nothing
   * can collide; only a very short window scrolls
   */
  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  /**
   * --ea-slack is the height beyond the composition's minimum. A small share opens above the name and the rest
   * lengthens the portrait and the writing pad, which both run to the bottom edge. The portrait stops at
   * 738 units (784px at 1440, never under 640px); past that the name moves down so the head stays over ELIAS.
   */
  /**
   * --ea-u follows the width, but on a wide, short window it follows the height instead (the name, introduction
   * and social links need 621 units plus 40px), so the design still fits one screen while staying anchored to
   * both edges; it never drops below 80% of the width's unit
   */
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);

    /* The portrait keeps its place against MONROE (which is set from the right edge), never nearer than 221px */
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    /* The name's two lines: ELIAS's cap top, then MONROE's, then MONROE's baseline */
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 406 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure {
    display: contents;
  }

  /**
   * Each layer covers the composition exactly, so the twins inside it land on the same pixels as the originals.
   * The originals are masked to everything outside the spotlight and the twins to the inside. The twins reach
   * 1px past the originals' soft edge, so no seam of page shows between them; at a radius of 0 the originals
   * show whole and the twins not at all.
   */
  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name {
    z-index: 0;
  }

  .ea-layer-portrait {
    z-index: 2;
  }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  /* At a line height of 1 the capitals sit 0.124em below the box top and end 0.124em above its bottom */
  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  /**
   * Placed by their cap tops (0.136em is the gap Inter leaves above a capital at a line height of 1): ELIAS
   * 220px tall and 881px wide, MONROE 164px tall and 1008px wide, with the ink on the container edges
   */
  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(302 * var(--ea-u));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(225 * var(--ea-u));
  }

  .ea-figure::after {
    display: none;
  }

  /* Fills the space under MONROE, sharing the book's right edge; the letter inside runs off the bottom edge */
  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  /**
   * The letter starts clear of the portrait's coat, which reaches the full width of the cut-out (1072 of its
   * 1336px height) and drifts up to 14px with the cursor; the inset is measured from the portrait's real size
   */
  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        120 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(9px, 10.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(22 * var(--ea-u));
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  /**
   * Stands on the bottom edge with the top of its head 55px under the top of ELIAS. Its left edge stays put as
   * it grows, never nearer than 221px, so the coat clears the social links and leaves MONROE's M readable
   */
  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(250 * var(--ea-u));
  }

  /* Spacing grows down the stack: label to heading, then heading to rule and rule to description */
  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 26 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(240 * var(--ea-u));
    font-size: max(14px, 15.5 * var(--ea-u));
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* Its image spans ELIAS's upper 200px and its caption ends just above MONROE */
  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
  }

  .ea-book-frame {
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label {
    font-size: max(12px, 14 * var(--ea-u));
  }

  .ea-book-topics {
    font-size: max(11px, 12.5 * var(--ea-u));
  }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));

    /* Near the bottom edge, or just under the introduction when the screen is too short for that */
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

/**
 * Hover feedback, only where the device can hover: a hairline drawn in from the left and wiped out to the
 * right, the contact button filling with ink from below, and the book's arrow swapping for a fresh one
 */
.ea-link {
  position: relative;
}

/**
 * The book's arrow is the CONTACT disc at a smaller size, shrinking with the composition on a smaller desktop
 * so the caption always clears the top of MONROE (--ea-u exists only there; elsewhere it stays 28px)
 */
.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

/* The splash's name fills most of the width but never grows past its 1440 size, and keeps clear of the edges */
.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

/* With reduced motion the splash never shows, even for the moment before the script decides to skip it */
@media (prefers-reduced-motion: reduce) {
  .ea-splash {
    display: none;
  }
}

/* The custom cursor stands in for the system one everywhere in the hero, links and the splash included */
.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

/**
 * The code-built hardcover, sized from its frame (cqh) so it keeps its proportion at every width. It is a box:
 * back, page edges, orange spine, the first page, and a cover hinged on its left edge so it can swing open.
 */
/**
 * Holds one book while it slides in or out, so the book's own turning and opening stay independent of the swap.
 * Each fills the card, so the leaving and arriving books share the same place as they pass.
 */
.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Left-aligned like a printed page, rather than centred like the button the book sits in */
.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span {
  position: absolute;
}

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

/* The page block's fore-edge, finely ruled like stacked leaves */
.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.4cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.8cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

/* Motion writes the cover's whole transform as it swings, so the front-face depth lives on this wrapper */
.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

/* The cover's two faces: the dark front, and the inside that faces the reader once the cover has swung over */
.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 8cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9.6cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

/* The cover's pastel illustration fills the board behind the title and byline */
.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`,Ed=({brand:e={name:``,href:`#`},navLinks:t={left:[],right:[]},navCta:n,navStatus:r={label:``,detail:``},name:i={first:``,last:``},intro:a={roles:[],headline:[],description:``},portrait:o,books:s=[],bookCard:c={href:`#`,open:`Open`,close:`Close and show the next book`,folio:`1`},letter:l,socialLinks:u=[],motion:d,splash:f,reducedMotion:p,className:m})=>{let h={BRAND:e,NAV_LINKS:t,NAV_CTA:n,NAV_STATUS:r,NAME:i,INTRO:a,IMAGES:{portrait:o},BOOKS:s,BOOK_CARD:c,LETTER:l??zu,SOCIAL_LINKS:u,MOTION:{...Iu,...d,delays:{...Iu.delays,...d?.delays},depth:{...Iu.depth,...d?.depth},letter:{...Iu.letter,...d?.letter},spotlight:{...Iu.spotlight,...d?.spotlight},cursor:{...Iu.cursor,...d?.cursor}},SPLASH:{...Lu,...f},REDUCED:p};return(0,W.jsx)(Bu.Provider,{value:h,children:(0,W.jsxs)(ac,{features:al,children:[(0,W.jsx)(`style`,{children:Td}),(0,W.jsx)(`main`,{"data-slot":`elias`,className:Pu(`bg-ea-page`,m),style:wd,children:(0,W.jsx)(Cd,{})})]})})},Dd=e=>String(e).padStart(2,`0`);function Od({url:e}){let t=e.replace(/^https?:\/\/(www\.)?github\.com\//,``).replace(/\/$/,``);return(0,W.jsxs)(`div`,{className:`grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5`,children:[(0,W.jsx)(`dt`,{className:`pt-[3px] font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:`Source`}),(0,W.jsx)(`dd`,{className:`text-[15px] font-medium text-ink`,children:(0,W.jsxs)(`a`,{className:`underline decoration-vermilion decoration-2 underline-offset-4 [overflow-wrap:anywhere] transition-colors hover:text-vermilion`,href:e,target:`_blank`,rel:`noreferrer`,children:[t,(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})})]})}function kd({project:e}){let{desktop:n,mobile:r}=e.screens;return(0,W.jsxs)(`div`,{className:`relative rounded-[14px] bg-sheet px-4 pt-4 pb-14 sm:px-8 sm:pt-8 sm:pb-20 lg:px-10 lg:pt-10 lg:pb-24`,children:[(0,W.jsxs)(`figure`,{className:`overflow-hidden rounded-[10px] border border-ink/15 bg-paper-hi shadow-[0_30px_60px_-32px_rgb(23_20_18/0.55)]`,children:[(0,W.jsxs)(`div`,{"aria-hidden":!0,className:`flex items-center gap-3 border-b border-ink/10 px-3.5 py-2.5`,children:[(0,W.jsxs)(`span`,{className:`flex gap-1.5`,children:[(0,W.jsx)(`i`,{className:`size-2.5 rounded-full border border-ink/30`}),(0,W.jsx)(`i`,{className:`size-2.5 rounded-full border border-ink/30`}),(0,W.jsx)(`i`,{className:`size-2.5 rounded-full border border-ink/30`})]}),(0,W.jsxs)(`span`,{className:`mx-auto flex min-w-0 items-center gap-1.5 rounded-full bg-sheet px-3 py-1 font-mono text-[11px] text-ash`,children:[(0,W.jsx)(t,{className:`size-3 shrink-0`,strokeWidth:2.2}),(0,W.jsx)(`span`,{className:`truncate`,children:e.domain})]}),(0,W.jsx)(`span`,{className:`hidden w-[42px] sm:block`})]}),(0,W.jsx)(`img`,{src:_u(n.src),alt:n.alt,width:1200,height:750,loading:`lazy`,decoding:`async`,className:`block h-auto w-full`})]}),(0,W.jsx)(`figure`,{className:`absolute right-4 -bottom-5 w-[27%] max-w-[200px] sm:right-8 sm:-bottom-7 lg:right-10`,children:(0,W.jsx)(`div`,{className:`overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-[0_28px_50px_-24px_rgb(23_20_18/0.6)] sm:rounded-[24px] sm:border-[6px]`,children:(0,W.jsx)(`img`,{src:_u(r.src),alt:r.alt,width:440,height:952,loading:`lazy`,decoding:`async`,className:`block h-auto w-full`})})}),e.brandMark?.src&&(0,W.jsx)(`figure`,{className:`absolute -top-5 -left-2 w-[22%] max-w-[150px] -rotate-[5deg] bg-paper-hi p-1.5 pb-6 shadow-[0_18px_36px_-18px_rgb(23_20_18/0.5)] sm:-top-7 sm:-left-5 sm:p-2 sm:pb-8`,children:(0,W.jsx)(`img`,{src:_u(e.brandMark.src),alt:e.brandMark.alt,width:300,height:296,loading:`lazy`,decoding:`async`,className:`block h-auto w-full`})})]})}function Ad({project:e,index:t,flip:n=!1}){let r=`${e.id}-title`;return(0,W.jsxs)(`article`,{id:e.id,"aria-labelledby":r,className:`scroll-mt-8 border-t border-ink pt-5 md:pt-6`,children:[(0,W.jsxs)(Z,{distance:12,className:`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-[11px] tracking-[0.18em] uppercase`,children:[(0,W.jsxs)(`p`,{className:`text-ink`,children:[(0,W.jsx)(`span`,{className:`text-vermilion`,children:Dd(t)}),` · `,e.kicker]}),(0,W.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-2`,children:[e.context&&(0,W.jsx)(`p`,{className:`rounded-full border border-ink/20 px-3 py-1 text-ash`,children:e.context}),(0,W.jsxs)(`p`,{className:`inline-flex items-center gap-2.5 text-ink`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`live-dot`}),e.status]})]})]}),(0,W.jsxs)(`div`,{className:`mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-x-14`,children:[(0,W.jsxs)(Z,{className:o(`lg:col-span-5`,n&&`lg:order-2`),children:[(0,W.jsx)(`h3`,{id:r,className:`font-display text-[clamp(2.75rem,6.6vw,6rem)] leading-[0.86] font-black tracking-[-0.025em] break-words uppercase`,children:e.name}),(0,W.jsx)(`p`,{className:`rich-text mt-6 text-lg/relaxed text-ash md:mt-8 md:text-xl/relaxed`,children:(0,W.jsx)(c,{text:e.overview})}),(0,W.jsxs)(`dl`,{className:`mt-8 border-t border-rule`,children:[e.facts.map(e=>(0,W.jsxs)(`div`,{className:`grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5`,children:[(0,W.jsx)(`dt`,{className:`pt-[3px] font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:e.term}),(0,W.jsx)(`dd`,{className:`rich-text text-[15px] font-medium text-ink`,children:(0,W.jsx)(c,{text:e.detail})})]},e.term)),e.sourceUrl&&(0,W.jsx)(Od,{url:e.sourceUrl})]}),(0,W.jsx)(`ul`,{"aria-label":`Tech stack`,className:`mt-6 flex flex-wrap gap-2`,children:e.stack.map(e=>(0,W.jsx)(`li`,{className:`rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium whitespace-nowrap text-ink`,children:e},e))})]}),(0,W.jsx)(Z,{delay:.1,className:o(`lg:col-span-7`,n&&`lg:order-1`),children:(0,W.jsx)(kd,{project:e})})]}),(0,W.jsxs)(`div`,{className:`mt-16 md:mt-24`,children:[(0,W.jsx)(`h4`,{className:`font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:e.featuresTitle}),(0,W.jsx)(`ol`,{className:`mt-5 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4`,children:e.features.map((e,t)=>(0,W.jsxs)(lu,{delay:t*.06,className:`border-t border-ink pt-5`,children:[(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`font-mono text-[11px] tracking-[0.18em] text-vermilion`,children:[`F.`,Dd(t+1)]}),(0,W.jsx)(`h5`,{className:`mt-3 text-lg leading-snug font-semibold text-balance text-ink`,children:e.title}),(0,W.jsx)(`p`,{className:`rich-text mt-3 text-[15px]/relaxed text-ash`,children:(0,W.jsx)(c,{text:e.body})})]},`${e.title}-${t}`))})]}),(0,W.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`group/launch relative isolate mt-14 flex items-center justify-between gap-6 overflow-hidden border-y border-ink px-4 py-6 text-ink transition-colors duration-500 ease-ink hover:text-paper-hi focus-visible:text-paper-hi md:mt-20 md:px-6 md:py-8`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-600 ease-ink group-hover/launch:scale-y-100 group-focus-visible/launch:scale-y-100 motion-reduce:transition-none`}),(0,W.jsxs)(`span`,{className:`min-w-0`,children:[(0,W.jsx)(`span`,{className:`block font-mono text-[11px] tracking-[0.2em] text-ash uppercase transition-colors duration-500 group-hover/launch:text-paper/70 group-focus-visible/launch:text-paper/70`,children:`Visit the live site`}),(0,W.jsx)(`span`,{className:`mt-2 block font-display text-[clamp(1.5rem,6.2vw,5.5rem)] leading-[0.95] font-black tracking-[-0.03em] [overflow-wrap:anywhere]`,children:e.domain})]}),(0,W.jsxs)(`span`,{"aria-hidden":!0,className:`relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi sm:size-16 md:size-20`,children:[(0,W.jsx)(Y,{strokeWidth:2,className:`absolute size-[40%] transition-transform duration-500 ease-ink group-hover/launch:translate-x-[160%] group-hover/launch:-translate-y-[160%] group-focus-visible/launch:translate-x-[160%] group-focus-visible/launch:-translate-y-[160%]`}),(0,W.jsx)(Y,{strokeWidth:2,className:`absolute size-[40%] -translate-x-[160%] translate-y-[160%] transition-transform duration-500 ease-ink group-hover/launch:translate-x-0 group-hover/launch:translate-y-0 group-focus-visible/launch:translate-x-0 group-focus-visible/launch:translate-y-0`})]}),(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})]})}function jd({project:e}){return(0,W.jsx)(`article`,{id:e.id,"aria-labelledby":`${e.id}-title`,className:`scroll-mt-8`,children:(0,W.jsxs)(`div`,{className:`grid gap-8 rounded-[14px] border border-ink/15 bg-paper-hi p-5 sm:p-7 md:grid-cols-12 md:gap-10 lg:p-9`,children:[(0,W.jsx)(`div`,{className:`md:col-span-5`,children:(0,W.jsx)(`div`,{className:`overflow-hidden rounded-[10px] border border-ink/10 bg-sheet`,children:(0,W.jsx)(`img`,{src:_u(e.screens.desktop.src),alt:e.screens.desktop.alt,width:1200,height:750,loading:`lazy`,decoding:`async`,className:`block h-auto w-full`})})}),(0,W.jsxs)(`div`,{className:`flex flex-col md:col-span-7`,children:[(0,W.jsxs)(`p`,{className:`flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-ash uppercase`,children:[(0,W.jsx)(`span`,{className:`text-ink`,children:e.kicker}),e.context&&(0,W.jsx)(`span`,{children:e.context}),(0,W.jsxs)(`span`,{className:`inline-flex items-center gap-2 text-ink`,children:[(0,W.jsx)(`span`,{"aria-hidden":!0,className:`live-dot`}),e.status]})]}),(0,W.jsx)(`h3`,{id:`${e.id}-title`,className:`mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase`,children:e.name}),(0,W.jsx)(`p`,{className:`rich-text mt-4 text-[16px]/relaxed text-ash`,children:(0,W.jsx)(c,{text:e.overview})}),e.features.length>0&&(0,W.jsx)(`ul`,{className:`mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2`,children:e.features.map((e,t)=>(0,W.jsxs)(`li`,{className:`border-t border-rule pt-3`,children:[(0,W.jsx)(`span`,{className:`block text-[15px] font-semibold text-ink`,children:e.title}),(0,W.jsx)(`span`,{className:`rich-text mt-1 block text-[14px]/relaxed text-ash`,children:(0,W.jsx)(c,{text:e.body})})]},`${e.title}-${t}`))}),(0,W.jsx)(`ul`,{"aria-label":`Tech stack`,className:`mt-6 flex flex-wrap gap-2`,children:e.stack.map(e=>(0,W.jsx)(`li`,{className:`rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium text-ink`,children:e},e))}),(0,W.jsxs)(`p`,{className:`mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7 text-[15px] font-semibold`,children:[e.url&&(0,W.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion`,children:[e.domain||`Live site`,(0,W.jsx)(Y,{"aria-hidden":!0,className:`size-4 text-vermilion`,strokeWidth:2.2}),(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]}),e.sourceUrl&&(0,W.jsxs)(`a`,{href:e.sourceUrl,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion`,children:[`Source code`,(0,W.jsx)(Y,{"aria-hidden":!0,className:`size-4 text-vermilion`,strokeWidth:2.2}),(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})]})]})]})})}function Md({index:e}){let{work:t}=X(),n=t.projects.filter(e=>e.featured),r=t.projects.filter(e=>!e.featured),i=t.projects.filter(e=>/live/i.test(e.status)).length;return(0,W.jsx)(`section`,{id:`work`,"aria-labelledby":`work-title`,className:`border-t border-rule`,children:(0,W.jsxs)(`div`,{className:`page-wrap py-24 md:py-32`,children:[(0,W.jsx)(du,{index:e,id:`work-title`,title:(0,W.jsxs)(W.Fragment,{children:[t.title,` `,(0,W.jsx)(uu,{children:t.accent})]}),readout:`${t.projects.length} projects · ${i===t.projects.length?`all live`:`${i} live`}`}),(0,W.jsx)(`div`,{className:`space-y-28 md:space-y-40`,children:n.map((e,t)=>(0,W.jsx)(Ad,{project:e,index:t+1,flip:t%2==1},e.id))}),r.length>0&&(0,W.jsxs)(`div`,{className:`mt-28 md:mt-40`,children:[(0,W.jsxs)(Z,{className:`mb-8 flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-ash uppercase md:mb-10`,children:[(0,W.jsx)(`span`,{className:`text-ink`,children:t.moreTitle}),(0,W.jsx)(`span`,{className:`h-px flex-1 bg-rule`})]}),(0,W.jsx)(`div`,{className:`space-y-8`,children:r.map(e=>(0,W.jsx)(Z,{children:(0,W.jsx)(jd,{project:e})},e.id))})]})]})})}function Nd(){return(0,W.jsxs)(`svg`,{viewBox:`0 0 400 260`,"aria-hidden":`true`,focusable:`false`,className:`h-auto w-full`,children:[(0,W.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,className:`text-ink/25`,children:[(0,W.jsx)(`rect`,{x:`12`,y:`12`,width:`376`,height:`236`,rx:`6`}),(0,W.jsx)(`line`,{x1:`200`,y1:`12`,x2:`200`,y2:`248`}),(0,W.jsx)(`circle`,{cx:`200`,cy:`130`,r:`34`}),(0,W.jsx)(`rect`,{x:`12`,y:`72`,width:`58`,height:`116`}),(0,W.jsx)(`rect`,{x:`12`,y:`106`,width:`22`,height:`48`}),(0,W.jsx)(`path`,{d:`M70 109A28 28 0 0 1 70 151`}),(0,W.jsx)(`rect`,{x:`330`,y:`72`,width:`58`,height:`116`}),(0,W.jsx)(`rect`,{x:`366`,y:`106`,width:`22`,height:`48`}),(0,W.jsx)(`path`,{d:`M330 109A28 28 0 0 0 330 151`})]}),(0,W.jsxs)(`g`,{fill:`none`,stroke:`var(--color-vermilion)`,strokeWidth:`2.5`,strokeLinecap:`round`,className:`[stroke-dasharray:7_8] group-hover/article:animate-[march_0.9s_linear_infinite] motion-reduce:animate-none`,children:[(0,W.jsx)(`path`,{d:`M96 182 Q150 140 214 156 T300 112`}),(0,W.jsx)(`path`,{d:`M120 70 Q190 40 262 64`})]}),(0,W.jsxs)(`g`,{fill:`var(--color-vermilion)`,children:[(0,W.jsx)(`path`,{d:`M300 112l-12 1 7 9z`}),(0,W.jsx)(`path`,{d:`M262 64l-11-4 2 10z`})]}),(0,W.jsxs)(`g`,{fill:`var(--color-paper-hi)`,stroke:`var(--color-ink)`,strokeWidth:`2`,children:[(0,W.jsx)(`circle`,{cx:`96`,cy:`182`,r:`7`}),(0,W.jsx)(`circle`,{cx:`120`,cy:`70`,r:`7`}),(0,W.jsx)(`circle`,{cx:`160`,cy:`130`,r:`7`}),(0,W.jsx)(`circle`,{cx:`62`,cy:`130`,r:`7`})]}),(0,W.jsx)(`path`,{d:`M282 172l10 10M292 172l-10 10M318 90l10 10M328 90l-10 10M342 140l10 10M352 140l-10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,className:`text-ink/55`})]})}function Pd(e){let t=new Date(`${e}T00:00:00`);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}function Fd({article:e}){return(0,W.jsx)(Z,{children:(0,W.jsxs)(`article`,{className:`group/article relative grid overflow-hidden rounded-[14px] border border-ink/15 bg-paper-hi transition-shadow duration-500 ease-ink hover:shadow-[0_30px_60px_-34px_rgb(23_20_18/0.45)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-vermilion lg:grid-cols-12`,children:[(0,W.jsxs)(`div`,{className:`flex flex-col p-6 sm:p-10 lg:col-span-7 lg:p-14`,children:[(0,W.jsxs)(`p`,{className:`font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:[e.kicker,` `,e.source&&(0,W.jsxs)(`span`,{className:`tracking-normal normal-case`,children:[`(`,e.source,`)`]})]}),(0,W.jsx)(`h3`,{className:`mt-6 font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.92] font-black tracking-[-0.02em] text-balance uppercase`,children:(0,W.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`decoration-vermilion decoration-[3px] underline-offset-[6px] group-hover/article:underline after:absolute after:inset-0 focus-visible:outline-none`,children:[e.title,(0,W.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})}),(0,W.jsx)(`p`,{className:`mt-6 max-w-xl text-lg/relaxed text-ash`,children:e.description}),(0,W.jsxs)(`p`,{"aria-hidden":!0,className:`mt-10 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-ink uppercase lg:mt-auto lg:pt-12`,children:[`Read article`,(0,W.jsxs)(`span`,{className:`relative grid size-9 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi`,children:[(0,W.jsx)(Y,{strokeWidth:2,className:`absolute size-[42%] transition-transform duration-500 ease-ink group-hover/article:translate-x-[160%] group-hover/article:-translate-y-[160%]`}),(0,W.jsx)(Y,{strokeWidth:2,className:`absolute size-[42%] -translate-x-[160%] translate-y-[160%] transition-transform duration-500 ease-ink group-hover/article:translate-x-0 group-hover/article:translate-y-0`})]})]})]}),(0,W.jsxs)(`div`,{"aria-hidden":!0,className:`relative flex flex-col justify-center gap-4 bg-sheet p-6 sm:p-10 lg:col-span-5`,children:[(0,W.jsx)(Nd,{}),(0,W.jsx)(`span`,{className:`font-mono text-[11px] tracking-[0.2em] text-ash uppercase`,children:e.boardLabel})]})]})})}function Id({index:e}){let{writing:t}=X();if(t.articles.length===0)return null;let n=t.articles[0]?.published;return(0,W.jsx)(`section`,{id:`writing`,"aria-labelledby":`writing-title`,className:`border-t border-rule`,children:(0,W.jsxs)(`div`,{className:`page-wrap py-24 md:py-32`,children:[(0,W.jsx)(du,{index:e,id:`writing-title`,title:(0,W.jsxs)(W.Fragment,{children:[t.title,` `,(0,W.jsx)(uu,{children:t.accent})]}),readout:n?`Latest · ${Pd(n)}`:`${t.articles.length} articles`}),(0,W.jsx)(`div`,{className:`space-y-8`,children:t.articles.map((e,t)=>(0,W.jsx)(Fd,{article:e},`${e.url}-${t}`))})]})})}function Ld(e){let{profile:t,hero:n,work:r}=e,i=r.projects.filter(e=>e.inHero);return{brand:{name:t.firstName,href:`#top`},navLinks:{left:[{label:`Work`,href:`#work`},{label:`Experience`,href:`#experience`}],right:[{label:`About`,href:`#about`},{label:`Contact`,href:`#contact`}]},navCta:n.cta,navStatus:n.status,name:{first:t.firstName,last:t.lastName.replace(/ /g,`\xA0`)},intro:{roles:n.roles,headline:n.headline,description:n.description},portrait:{...n.portrait,src:_u(n.portrait.src)},books:i.map((e,t)=>({label:e.name,title:e.name,coverLines:e.book.coverLines,topics:e.stack.slice(0,2),art:e.book.art,colors:{cover:e.book.cover,type:e.book.type,spine:e.book.spine},chapter:`${String(t+1).padStart(2,`0`)} · ${e.kicker}`,chapterTitle:e.book.chapterTitle,text:e.summary})),bookCard:{href:`#work`,open:`Open`,close:`Close and show the next project`,folio:`1`},letter:{eyebrow:n.letter.eyebrow,greeting:n.letter.greeting,stamp:n.letter.stamp,postmark:`Tomorrow`,seal:t.firstName.charAt(0).toUpperCase(),sealing:n.letter.sealing,messages:n.letter.notes.map(e=>e.text),themes:n.letter.notes.map(e=>e.theme),counter:`Note`},socialLinks:t.socials.filter(e=>e.inHero).map(e=>({label:e.short,href:e.href}))}}var Rd=e=>String(e).padStart(2,`0`);function zd(){let e=X(),t=(0,f.useMemo)(()=>Ld(e),[e]),n=[e.services.items.length>0&&`services`,`work`,e.experience.items.length>0&&`experience`,`about`,e.writing.articles.length>0&&`writing`,`contact`].filter(Boolean),r=e=>Rd(n.indexOf(e)+1);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`a`,{href:`#work`,className:`sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper-hi`,children:`Skip to selected work`}),(0,W.jsx)(Ed,{...t}),(0,W.jsx)(sc,{reducedMotion:`user`,children:(0,W.jsxs)(ac,{features:al,children:[(0,W.jsx)(Nu,{}),(0,W.jsx)(Au,{index:r(`services`)}),(0,W.jsx)(Md,{index:r(`work`)}),(0,W.jsx)(Ou,{index:r(`experience`)}),(0,W.jsx)(wu,{index:r(`about`)}),(0,W.jsx)(Id,{index:r(`writing`)}),(0,W.jsx)(Du,{index:r(`contact`)}),(0,W.jsx)(Mu,{})]})})]})}var Bd=new URLSearchParams(window.location.search).has(`preview`)&&window.parent!==window;function Vd(){let[e,t]=(0,f.useState)(r);return(0,f.useEffect)(()=>{if(!Bd)return;let e=e=>{if(e.origin!==window.location.origin||e.source!==window.parent)return;let n=e.data;n?.type===`portfolio:content`&&n.content&&(gu(n.assets??{}),t(n.content)),n?.type===`portfolio:scroll`&&n.anchor&&document.getElementById(n.anchor)?.scrollIntoView({behavior:`smooth`,block:`start`})};return window.addEventListener(`message`,e),window.parent.postMessage({type:`portfolio:ready`},window.location.origin),()=>window.removeEventListener(`message`,e)},[]),(0,W.jsx)(iu,{value:e,children:(0,W.jsx)(zd,{})})}(0,Ul.createRoot)(document.getElementById(`root`)).render((0,W.jsx)(f.StrictMode,{children:(0,W.jsx)(Vd,{})}));