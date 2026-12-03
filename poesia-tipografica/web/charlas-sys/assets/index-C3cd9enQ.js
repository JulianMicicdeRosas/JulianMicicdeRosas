(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const wo="8400x690/3175,1775,3450",Eo=new URLSearchParams(location.search).get("formato");let ie=To(Eo||wo);function To(s){const t=String(s||""),e=t.match(/(\d{3,5})\s*[x×X*]\s*(\d{3,5})(?:\s*@\s*(\d{1,5}))?/);if(!e)return null;const n=+e[1],i=+e[2],a=Math.min(+(e[3]||0),n-100);let r=null,o=0;const l=t.match(/\/\s*(\*?\d{2,5}(?:\s*,\s*\*?\d{2,5})+)/);if(l){const c=l[1].split(",").map(d=>d.trim()),u=c.map(d=>+d.replace("*","")),h=u.reduce((d,p)=>d+p,0);if(h>0){const d=c.findIndex(g=>g.startsWith("*"));o=d>=0?d:Math.floor((u.length-1)/2);let p=0;r=u.map(g=>{const _={x0:p/h,x1:(p+g)/h,px:g};return p+=g,_})}}return{w:n,h:i,skip:a,walls:r,front:o}}let Rr=[];function Wi(s){let t=[];typeof s=="string"?t=[...s.matchAll(/(\d+(?:\.\d+)?)\s*(?:-|–|a|:|\.\.)\s*(\d+(?:\.\d+)?)/g)].map(n=>({desde:+n[1],hasta:+n[2]})):Array.isArray(s)&&(t=s.map(n=>({desde:+n?.desde,hasta:+n?.hasta}))),t=t.filter(n=>Number.isFinite(n.desde)&&Number.isFinite(n.hasta)&&n.desde!==n.hasta).map(n=>({desde:Math.round(Math.max(0,Math.min(n.desde,n.hasta))),hasta:Math.round(Math.max(n.desde,n.hasta))})).sort((n,i)=>n.desde-i.desde);const e=[];for(const n of t){const i=e[e.length-1];i&&n.desde<=i.hasta?i.hasta=Math.max(i.hasta,n.hasta):e.push({...n})}return e.slice(0,12)}const bs=()=>ie?ie.w:Math.round(window.innerWidth*(window.devicePixelRatio||1));function Ao(){const s=bs(),t=ie?ie.skip:0,e=Math.max(1,s-t);return Rr.map(n=>({x0:Math.max(0,(n.desde-t)/e),x1:Math.min(1,(n.hasta-t)/e)})).filter(n=>n.x1>n.x0)}function vh(s){const t=Wi(s);JSON.stringify(t)!==JSON.stringify(Rr)&&(Rr=t,window.dispatchEvent(new Event("resize")))}function ws(){return!ie||!ie.walls?{walls:[{x0:0,x1:1}],front:0}:{walls:ie.walls,front:ie.front}}function Co(){const s=ws(),t=Ao();if(!t.length)return{walls:s.walls.map((o,l)=>({x0:o.x0,x1:o.x1,wi:l})),front:s.front};const e=.012,n=[];if(s.walls.forEach((o,l)=>{let c=o.x0;for(const u of t)u.x1<=c||u.x0>=o.x1||(u.x0-c>e&&n.push({x0:c,x1:u.x0,wi:l}),c=Math.max(c,u.x1));o.x1-c>e&&n.push({x0:c,x1:o.x1,wi:l})}),!n.length)return s;const i=o=>o.reduce((l,c)=>c.x1-c.x0>l.x1-l.x0?c:l),a=n.filter(o=>o.wi===s.front),r=n.indexOf(i(a.length?a:n));return{walls:n.map(({x0:o,x1:l,wi:c})=>({x0:o,x1:l,wi:c})),front:r}}function oc(){const{walls:s,front:t}=Co();return s[t]||s[0]}function lc(s){return Eo||s}const $o=()=>!!Eo;function cc(s){const t=To(lc(s));return t?(t.w-t.skip)/t.h:window.innerWidth/Math.max(1,window.innerHeight)}function xn(){const s=window.innerWidth,t=window.innerHeight;if(!ie)return{x:0,y:0,w:s,h:t};const e=Math.min(s/ie.w,t/ie.h),n=Math.round(ie.w*e),i=Math.round(ie.h*e),a=Math.round(ie.skip*e);return{x:Math.floor((s-n)/2)+a,y:Math.floor((t-i)/2),w:n-a,h:i}}function hc(){const s=xn(),t=document.documentElement.style,e=oc();t.setProperty("--fx",`${s.x}px`),t.setProperty("--fy",`${s.y}px`),t.setProperty("--fw",`${s.w}px`),t.setProperty("--fh",`${s.h}px`),t.setProperty("--wx",`${Math.round(s.w*e.x0)}px`),t.setProperty("--ww",`${Math.round(s.w*(e.x1-e.x0))}px`),Mh(s)}let Ti=null;const xh=new URLSearchParams(location.search).get("control")==="1";function Mh(s){const t=Ao();if(!Ti){if(!t.length||!document.body)return;Ti=document.createElement("div"),Ti.id="franjas",document.body.appendChild(Ti)}Ti.style.cssText=`position:fixed;left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;pointer-events:none;z-index:9;`,Ti.replaceChildren(...t.map(e=>{const n=document.createElement("div"),i=Math.floor(s.w*e.x0),a=Math.ceil(s.w*e.x1);return n.style.cssText=`position:absolute;top:0;height:100%;left:${i}px;width:${a-i}px;background:#000;box-sizing:border-box;${xh?"border:1px dashed #7a3b3b;":""}`,n}))}function yh(s){const t=To(lc(s));JSON.stringify(t)!==JSON.stringify(ie)&&(ie=t,window.dispatchEvent(new Event("resize")))}function Sh(){return ie?ie.walls?`${ie.w} × ${ie.h} · ${ie.walls.length} paredes (${ie.walls.map((s,t)=>t===ie.front?`frente ${s.px}`:s.px).join(" + ")})`:ie.skip?`${ie.w} × ${ie.h} (se ven ${ie.w-ie.skip} × ${ie.h}, sin los primeros ${ie.skip})`:`${ie.w} × ${ie.h}`:"pantalla completa"}window.addEventListener("resize",hc);hc();let Ca=[],Oa=!1,Pr=performance.now();const Xi={raf:0,respaldo:0};let uc=performance.now();function dc(s){s==null?Xi.respaldo++:(Xi.raf++,uc=performance.now()),Pr=performance.now();const t=Ca;Ca=[];for(const e of t)try{e(s??Pr)}catch(n){console.error("[ticker]",n)}}function qi(s){Ca.push(s),Oa||(Oa=!0,requestAnimationFrame(t=>{Oa=!1,dc(t)}))}const Ra=new Map;let bh=1,Yi=null;try{const s=`
    const t = new Map();
    setInterval(() => postMessage(0), 33);
    onmessage = (e) => {
      const { id, ms, rep, cancel } = e.data;
      if (cancel) { clearTimeout(t.get(cancel)); clearInterval(t.get(cancel)); t.delete(cancel); return; }
      t.set(id, (rep ? setInterval : setTimeout)(() => { postMessage(id); if (!rep) t.delete(id); }, ms));
    };`;Yi=new Worker(URL.createObjectURL(new Blob([s],{type:"text/javascript"}))),Yi.onmessage=t=>{if(t.data===0){const n=performance.now();Ca.length&&n-Pr>(n-uc>250?20:100)&&dc();return}const e=Ra.get(t.data);if(e){e.rep||Ra.delete(t.data);try{e.cb()}catch(n){console.error("[ticker]",n)}}}}catch{Yi=null}function fc(s,t,e){if(!Yi)return{native:e?setInterval(s,t):setTimeout(s,t),rep:e};const n=bh++;return Ra.set(n,{cb:s,rep:e}),Yi.postMessage({id:n,ms:Math.max(0,+t||0),rep:e}),n}const ii=(s,t)=>fc(s,t,!1),wh=(s,t)=>fc(s,t,!0);function an(s){if(s){if(typeof s=="object"){(s.rep?clearInterval:clearTimeout)(s.native);return}Ra.delete(s),Yi?.postMessage({cancel:s})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ro="170",Eh=0,Xo=1,Th=2,pc=1,Ah=2,Dn=3,oi=0,Ge=1,Un=2,kn=0,Ki=1,Lr=2,qo=3,jo=4,Po=5,ai=100,Ch=101,Rh=102,Ph=103,Lh=104,Dh=200,Ps=201,Ih=202,Uh=203,Dr=204,Ir=205,Nh=206,Fh=207,Oh=208,kh=209,zh=210,Bh=211,Hh=212,Gh=213,Vh=214,Ur=0,Nr=1,Fr=2,ts=3,Or=4,kr=5,zr=6,Br=7,mc=0,Wh=1,$h=2,zn=0,gc=1,_c=2,vc=3,xc=4,Xh=5,Mc=6,yc=7,Sc=300,es=301,ns=302,Hr=303,Gr=304,Ia=306,Vr=1e3,Mi=1001,Wr=1002,pn=1003,qh=1004,Gs=1005,un=1006,ka=1007,ri=1008,Vn=1009,bc=1010,wc=1011,Ls=1012,Lo=1013,wi=1014,Fn=1015,Bn=1016,Do=1017,Io=1018,is=1020,Ec=35902,Tc=1021,Ac=1022,dn=1023,Cc=1024,Rc=1025,Zi=1026,ss=1027,Pc=1028,Uo=1029,Lc=1030,No=1031,Fo=1033,ga=33776,_a=33777,va=33778,xa=33779,$r=35840,Xr=35841,qr=35842,jr=35843,Yr=36196,Kr=37492,Zr=37496,Jr=37808,Qr=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ao=37815,ro=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,Ma=36492,fo=36494,po=36495,Dc=36283,mo=36284,go=36285,_o=36286,jh=3200,Yh=3201,Kh=0,Zh=1,Nn="",Ze="srgb",ls="srgb-linear",Ua="linear",re="srgb",Ai=7680,Yo=519,Jh=512,Qh=513,tu=514,Ic=515,eu=516,nu=517,iu=518,su=519,Ko=35044,Ji=35048,Zo="300 es",On=2e3,Pa=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jo=1234567;const Cs=Math.PI/180,Ds=180/Math.PI;function hs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[s&255]+Pe[s>>8&255]+Pe[s>>16&255]+Pe[s>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function ke(s,t,e){return Math.max(t,Math.min(e,s))}function Oo(s,t){return(s%t+t)%t}function au(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ru(s,t,e){return s!==t?(e-s)/(t-s):0}function Rs(s,t,e){return(1-e)*s+e*t}function ou(s,t,e,n){return Rs(s,t,1-Math.exp(-e*n))}function lu(s,t=1){return t-Math.abs(Oo(s,t*2)-t)}function cu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function hu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function uu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function du(s,t){return s+Math.random()*(t-s)}function fu(s){return s*(.5-Math.random())}function pu(s){s!==void 0&&(Jo=s);let t=Jo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mu(s){return s*Cs}function gu(s){return s*Ds}function _u(s){return(s&s-1)===0&&s!==0}function vu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mu(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),u=r((t+n)/2),h=a((t-n)/2),d=r((t-n)/2),p=a((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ko={DEG2RAD:Cs,RAD2DEG:Ds,generateUUID:hs,clamp:ke,euclideanModulo:Oo,mapLinear:au,inverseLerp:ru,lerp:Rs,damp:ou,pingpong:lu,smoothstep:cu,smootherstep:hu,randInt:uu,randFloat:du,randFloatSpread:fu,seededRandom:pu,degToRad:mu,radToDeg:gu,isPowerOfTwo:_u,ceilPowerOfTwo:vu,floorPowerOfTwo:xu,setQuaternionFromProperEuler:Mu,normalize:Ne,denormalize:$i};class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,i,a,r,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],T=i[1],w=i[4],y=i[7],P=i[2],E=i[5],A=i[8];return a[0]=r*_+o*T+l*P,a[3]=r*m+o*w+l*E,a[6]=r*f+o*y+l*A,a[1]=c*_+u*T+h*P,a[4]=c*m+u*w+h*E,a[7]=c*f+u*y+h*A,a[2]=d*_+p*T+g*P,a[5]=d*m+p*w+g*E,a[8]=d*f+p*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*a*u+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*a,p=c*a-r*l,g=e*h+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*a-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Bt;function Uc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function La(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){const s=La("canvas");return s.style.display="block",s}const Qo={};function Es(s){s in Qo||(Qo[s]=!0,console.warn(s))}function Su(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function bu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Ua:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const tl=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],nl=[.3127,.329],il=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ls]:{primaries:tl,whitePoint:nl,transfer:Ua,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:tl,whitePoint:nl,transfer:re,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});let Ci;class Eu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=La("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=La("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Hn(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tu=0;class Nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Ba(i[r].image)):a.push(Ba(i[r]))}else a=Ba(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Au=0;class ze extends cs{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Mi,i=Mi,a=un,r=ri,o=dn,l=Vn,c=ze.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=hs(),this.name="",this.source=new Nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Sc;ze.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,y=(p+1)/2,P=(f+1)/2,E=(u+d)/4,A=(h+_)/4,C=(g+m)/4;return w>y&&w>P?w<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(w),i=E/n,a=A/n):y>P?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=E/i,a=C/i):P<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(P),n=A/a,i=C/a),this.set(n,i,a,e),this}let T=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-_)/T,this.z=(d-u)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends Cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fc extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=a[r+0],p=a[r+1],g=a[r+2],_=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*_,T=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const P=Math.sqrt(w),E=Math.atan2(P,f*T);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}const y=o*T;if(l=l*m+d*y,c=c*m+p*y,u=u*m+g*y,h=h*m+_*y,m===1-o){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=a[r],d=a[r+1],p=a[r+2],g=a[r+3];return t[e]=o*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-o*p,t[e+2]=c*g+u*p+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(a/2),d=l(n/2),p=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+i*c-a*l,this._y=i*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-i*o,this._w=r*u-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,n=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),u=2*(o*e-a*i),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-a*h,this.z=i+l*h+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new Y,al=new Us;class Ns{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,rn):rn.fromBufferAttribute(a,r),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Ws.subVectors(this.max,ps),Ri.subVectors(t.a,ps),Pi.subVectors(t.b,ps),Li.subVectors(t.c,ps),Xn.subVectors(Pi,Ri),qn.subVectors(Li,Pi),ci.subVectors(Ri,Li);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!Ga(e,Ri,Pi,Li,Ws)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Ri,Pi,Li,Ws))?!1:($s.crossVectors(Xn,qn),e=[$s.x,$s.y,$s.z],Ga(e,Ri,Pi,Li,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],rn=new Y,Vs=new Ns,Ri=new Y,Pi=new Y,Li=new Y,Xn=new Y,qn=new Y,ci=new Y,ps=new Y,Ws=new Y,$s=new Y,hi=new Y;function Ga(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){hi.fromArray(s,a);const o=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Pu=new Ns,ms=new Y,Va=new Y;class Na{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Va)),this.expandByPoint(ms.copy(t.center).sub(Va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new Y,Wa=new Y,Xs=new Y,jn=new Y,$a=new Y,qs=new Y,Xa=new Y;class Oc{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wa.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Wa);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Xs),o=jn.dot(this.direction),l=-jn.dot(Xs),c=jn.lengthSq(),u=Math.abs(1-r*r);let h,d,p,g;if(u>0)if(h=r*l-o,d=r*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Wa).addScaledVector(Xs,d),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,a){$a.subVectors(e,t),qs.subVectors(n,t),Xa.crossVectors($a,qs);let r=this.direction.dot(Xa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;jn.subVectors(this.origin,t);const l=o*this.direction.dot(qs.crossVectors(jn,qs));if(l<0)return null;const c=o*this.direction.dot($a.cross(jn));if(c<0||l+c>r)return null;const u=-o*jn.dot(Xa);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,a,r,o,l,c,u,h,d,p,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,u,h,d,p,g,_,m)}set(t,e,n,i,a,r,o,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),a=1/Di.setFromMatrixColumn(t,1).length(),r=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const d=r*u,p=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-r*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*u,e[9]=_-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,p=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+p,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,p=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=r*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lu,t,Du)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Yn.crossVectors(n,$e),Yn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Yn.crossVectors(n,$e)),Yn.normalize(),js.crossVectors($e,Yn),i[0]=Yn.x,i[4]=js.x,i[8]=$e.x,i[1]=Yn.y,i[5]=js.y,i[9]=$e.y,i[2]=Yn.z,i[6]=js.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],T=n[3],w=n[7],y=n[11],P=n[15],E=i[0],A=i[4],C=i[8],b=i[12],S=i[1],I=i[5],$=i[9],B=i[13],G=i[2],O=i[6],V=i[10],H=i[14],q=i[3],rt=i[7],st=i[11],lt=i[15];return a[0]=r*E+o*S+l*G+c*q,a[4]=r*A+o*I+l*O+c*rt,a[8]=r*C+o*$+l*V+c*st,a[12]=r*b+o*B+l*H+c*lt,a[1]=u*E+h*S+d*G+p*q,a[5]=u*A+h*I+d*O+p*rt,a[9]=u*C+h*$+d*V+p*st,a[13]=u*b+h*B+d*H+p*lt,a[2]=g*E+_*S+m*G+f*q,a[6]=g*A+_*I+m*O+f*rt,a[10]=g*C+_*$+m*V+f*st,a[14]=g*b+_*B+m*H+f*lt,a[3]=T*E+w*S+y*G+P*q,a[7]=T*A+w*I+y*O+P*rt,a[11]=T*C+w*$+y*V+P*st,a[15]=T*b+w*B+y*H+P*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+a*l*h-i*c*h-a*o*d+n*c*d+i*o*p-n*l*p)+_*(+e*l*p-e*c*d+a*r*d-i*r*p+i*c*u-a*l*u)+m*(+e*c*h-e*o*p-a*r*h+n*r*p+a*o*u-n*c*u)+f*(-i*o*u-e*l*h+e*o*d+i*r*h-n*r*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],T=h*m*c-_*d*c+_*l*p-o*m*p-h*l*f+o*d*f,w=g*d*c-u*m*c-g*l*p+r*m*p+u*l*f-r*d*f,y=u*_*c-g*h*c+g*o*p-r*_*p-u*o*f+r*h*f,P=g*h*l-u*_*l-g*o*d+r*_*d+u*o*m-r*h*m,E=e*T+n*w+i*y+a*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=T*A,t[1]=(_*d*a-h*m*a-_*i*p+n*m*p+h*i*f-n*d*f)*A,t[2]=(o*m*a-_*l*a+_*i*c-n*m*c-o*i*f+n*l*f)*A,t[3]=(h*l*a-o*d*a-h*i*c+n*d*c+o*i*p-n*l*p)*A,t[4]=w*A,t[5]=(u*m*a-g*d*a+g*i*p-e*m*p-u*i*f+e*d*f)*A,t[6]=(g*l*a-r*m*a-g*i*c+e*m*c+r*i*f-e*l*f)*A,t[7]=(r*d*a-u*l*a+u*i*c-e*d*c-r*i*p+e*l*p)*A,t[8]=y*A,t[9]=(g*h*a-u*_*a-g*n*p+e*_*p+u*n*f-e*h*f)*A,t[10]=(r*_*a-g*o*a+g*n*c-e*_*c-r*n*f+e*o*f)*A,t[11]=(u*o*a-r*h*a-u*n*c+e*h*c+r*n*p-e*o*p)*A,t[12]=P*A,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*m+e*h*m)*A,t[14]=(g*o*i-r*_*i-g*n*l+e*_*l+r*n*m-e*o*m)*A,t[15]=(r*h*i-u*o*i+u*n*l-e*h*l-r*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*r,0,c*l-i*o,u*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,h=o+o,d=a*c,p=a*u,g=a*h,_=r*u,m=r*h,f=o*h,T=l*c,w=l*u,y=l*h,P=n.x,E=n.y,A=n.z;return i[0]=(1-(_+f))*P,i[1]=(p+y)*P,i[2]=(g-w)*P,i[3]=0,i[4]=(p-y)*E,i[5]=(1-(d+f))*E,i[6]=(m+T)*E,i[7]=0,i[8]=(g+w)*A,i[9]=(m-T)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Di.set(i[0],i[1],i[2]).length();const r=Di.set(i[4],i[5],i[6]).length(),o=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/a,u=1/r,h=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=On){const l=this.elements,c=2*a/(e-t),u=2*a/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(o===On)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Pa)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=On){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(r-a),d=(e+t)*c,p=(n+i)*u;let g,_;if(o===On)g=(r+a)*h,_=-2*h;else if(o===Pa)g=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new Y,on=new pe,Lu=new Y(0,0,0),Du=new Y(1,1,1),Yn=new Y,js=new Y,$e=new Y,rl=new pe,ol=new Us;class Sn{constructor(t=0,e=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Iu=0;const ll=new Y,Ii=new Us,An=new pe,Ys=new Y,gs=new Y,Uu=new Y,Nu=new Us,cl=new Y(1,0,0),hl=new Y(0,1,0),ul=new Y(0,0,1),dl={type:"added"},Fu={type:"removed"},Ui={type:"childadded",child:null},qa={type:"childremoved",child:null};class Ve extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new Y,e=new Sn,n=new Us,i=new Y(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Bt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(cl,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cl,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(gs,Ys,this.up):An.lookAt(Ys,gs,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(An),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fu),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Nu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new Y(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new Y,Cn=new Y,ja=new Y,Rn=new Y,Ni=new Y,Fi=new Y,fl=new Y,Ya=new Y,Ka=new Y,Za=new Y,Ja=new _e,Qa=new _e,tr=new _e;class hn{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){ln.subVectors(i,e),Cn.subVectors(n,e),ja.subVectors(t,e);const r=ln.dot(ln),o=ln.dot(Cn),l=ln.dot(ja),c=Cn.dot(Cn),u=Cn.dot(ja),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(r*u-o*l)*d;return a.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Rn.x),l.addScaledVector(r,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Ja.setScalar(0),Qa.setScalar(0),tr.setScalar(0),Ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),tr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ja,a.x),r.addScaledVector(Qa,a.y),r.addScaledVector(tr,a.z),r}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Cn.subVectors(t,e),ln.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ln.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ni.subVectors(i,n),Fi.subVectors(a,n),Ya.subVectors(t,n);const l=Ni.dot(Ya),c=Fi.dot(Ya);if(l<=0&&c<=0)return e.copy(n);Ka.subVectors(t,i);const u=Ni.dot(Ka),h=Fi.dot(Ka);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(Ni,r);Za.subVectors(t,a);const p=Ni.dot(Za),g=Fi.dot(Za);if(g>=0&&p<=g)return e.copy(a);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Fi,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return fl.subVectors(a,i),o=(h-u)/(h-u+(p-g)),e.copy(i).addScaledVector(fl,o);const f=1/(m+_+d);return r=_*f,o=d*f,e.copy(n).addScaledVector(Ni,r).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function er(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Oo(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=er(r,a,t+1/3),this.g=er(r,a,t),this.b=er(r,a,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=Ze){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(ke(Le.r*255,0,255))*65536+Math.round(ke(Le.g*255,0,255))*256+Math.round(ke(Le.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,a=Le.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ze){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Ks);const n=Rs(Kn.h,Ks.h,e),i=Rs(Kn.s,Ks.s,e),a=Rs(Kn.l,Ks.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Kt;Kt.NAMES=zc;let Ou=0;class Fs extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=hs(),this.name="",this.blending=Ki,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ir,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zo extends Fs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new Y,Zs=new Zt;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array),a=Ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}}class Bc extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hc extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gn extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ku=0;const Ke=new pe,nr=new Ve,Oi=new Y,Xe=new Ns,_s=new Ns,we=new Y;class tn extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uc(t)?Hc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Bt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return nr.lookAt(t),nr.updateMatrix(),this.applyMatrix4(nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Gn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Xe.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Xe.min,_s.min),Xe.expandByPoint(we),we.addVectors(Xe.max,_s.max),Xe.expandByPoint(we)):(Xe.expandByPoint(_s.min),Xe.expandByPoint(_s.max))}Xe.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)we.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(we));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)we.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),we.add(Oi)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new Y,l[C]=new Y;const c=new Y,u=new Y,h=new Y,d=new Zt,p=new Zt,g=new Zt,_=new Y,m=new Y;function f(C,b,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),d.fromBufferAttribute(a,C),p.fromBufferAttribute(a,b),g.fromBufferAttribute(a,S),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[C].add(_),o[b].add(_),o[S].add(_),l[C].add(m),l[b].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,b=T.length;C<b;++C){const S=T[C],I=S.start,$=S.count;for(let B=I,G=I+$;B<G;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const w=new Y,y=new Y,P=new Y,E=new Y;function A(C){P.fromBufferAttribute(i,C),E.copy(P);const b=o[C];w.copy(b),w.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(E,b);const I=y.dot(l[C])<0?-1:1;r.setXYZW(C,w.x,w.y,w.z,I)}for(let C=0,b=T.length;C<b;++C){const S=T[C],I=S.start,$=S.count;for(let B=I,G=I+$;B<G;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new Y,a=new Y,r=new Y,o=new Y,l=new Y,c=new Y,u=new Y,h=new Y;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),u.subVectors(r,a),h.subVectors(i,a),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,a),h.subVectors(i,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Ee(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const a=t.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new pe,ui=new Oc,Js=new Na,ml=new Y,Qs=new Y,ta=new Y,ea=new Y,ir=new Y,na=new Y,gl=new Y,ia=new Y;class fn extends Ve{constructor(t=new tn,e=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){na.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(ir.fromBufferAttribute(h,t),r?na.addScaledVector(ir,u):na.addScaledVector(ir.sub(e),u))}e.add(na)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(a),ui.copy(t.ray).recast(t.near),!(Js.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Js,ml)===null||ui.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(a).invert(),ui.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,P=w;y<P;y+=3){const E=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);i=sa(this,f,t,n,c,u,h,E,A,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);i=sa(this,r,t,n,c,u,h,T,w,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,P=w;y<P;y+=3){const E=y,A=y+1,C=y+2;i=sa(this,f,t,n,c,u,h,E,A,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=m,w=m+1,y=m+2;i=sa(this,r,t,n,c,u,h,T,w,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function zu(s,t,e,n,i,a,r,o){let l;if(t.side===Ge?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===oi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:s}}function sa(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Qs),s.getVertexPosition(l,ta),s.getVertexPosition(c,ea);const u=zu(s,t,e,n,Qs,ta,ea,gl);if(u){const h=new Y;hn.getBarycoord(gl,Qs,ta,ea,h),i&&(u.uv=hn.getInterpolatedAttribute(i,o,l,c,h,new Zt)),a&&(u.uv1=hn.getInterpolatedAttribute(a,o,l,c,h,new Zt)),r&&(u.normal=hn.getInterpolatedAttribute(r,o,l,c,h,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Y,materialIndex:0};hn.getNormal(Qs,ta,ea,d.normal),u.face=d,u.barycoord=h}return u}class Os extends tn{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(u,3)),this.setAttribute("uv",new Gn(h,2));function g(_,m,f,T,w,y,P,E,A,C,b){const S=y/A,I=P/C,$=y/2,B=P/2,G=E/2,O=A+1,V=C+1;let H=0,q=0;const rt=new Y;for(let st=0;st<V;st++){const lt=st*I-B;for(let Ct=0;Ct<O;Ct++){const Ht=Ct*S-$;rt[_]=Ht*T,rt[m]=lt*w,rt[f]=G,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[f]=E>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Ct/A),h.push(1-st/C),H+=1}}for(let st=0;st<C;st++)for(let lt=0;lt<A;lt++){const Ct=d+lt+O*st,Ht=d+lt+O*(st+1),U=d+(lt+1)+O*(st+1),ot=d+(lt+1)+O*st;l.push(Ct,Ht,ot),l.push(Ht,U,ot),q+=6}o.addGroup(p,q,b),p+=q,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(s){const t={};for(let e=0;e<s.length;e++){const n=as(s[e]);for(const i in n)t[i]=n[i]}return t}function Bu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Is={clone:as,merge:Fe};var Hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends Fs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vc extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new Y,_l=new Zt,vl=new Zt;class Je extends Vc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,_l,vl),e.subVectors(vl,_l)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,zi=1;class Vu extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Je(ki,zi,t,e);i.layers=this.layers,this.add(i);const a=new Je(ki,zi,t,e);a.layers=this.layers,this.add(a);const r=new Je(ki,zi,t,e);r.layers=this.layers,this.add(r);const o=new Je(ki,zi,t,e);o.layers=this.layers,this.add(o);const l=new Je(ki,zi,t,e);l.layers=this.layers,this.add(l);const c=new Je(ki,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wc extends ze{constructor(t,e,n,i,a,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,i,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wu extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Os(5,5,5),a=new Te({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:kn});a.uniforms.tEquirect.value=e;const r=new fn(i,a),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=un),new Vu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const sr=new Y,$u=new Y,Xu=new Bt;class gi{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=sr.subVectors(n,e).cross($u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xu.getNormalMatrix(t),i=this.coplanarPoint(sr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Na,aa=new Y;class $c{constructor(t=new gi,e=new gi,n=new gi,i=new gi,a=new gi,r=new gi){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],T=i[13],w=i[14],y=i[15];if(n[0].setComponents(l-a,d-c,m-p,y-f).normalize(),n[1].setComponents(l+a,d+c,m+p,y+f).normalize(),n[2].setComponents(l+r,d+u,m+g,y+T).normalize(),n[3].setComponents(l-r,d-u,m-g,y-T).normalize(),n[4].setComponents(l-o,d-h,m-_,y-w).normalize(),e===On)n[5].setComponents(l+o,d+h,m+_,y+w).normalize();else if(e===Pa)n[5].setComponents(o,h,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xc(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function qu(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class ks extends tn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const T=f*d-r;for(let w=0;w<c;w++){const y=w*h-a;g.push(y,-T,0),_.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){const w=T+c*f,y=T+c*(f+1),P=T+1+c*(f+1),E=T+1+c*f;p.push(w,y,E),p.push(y,P,E)}this.setIndex(p),this.setAttribute("position",new Gn(g,3)),this.setAttribute("normal",new Gn(_,3)),this.setAttribute("uv",new Gn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.widthSegments,t.heightSegments)}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ld=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_d=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,If=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Of=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ep=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,np=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ip=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,op=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,up=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:ju,alphahash_pars_fragment:Yu,alphamap_fragment:Ku,alphamap_pars_fragment:Zu,alphatest_fragment:Ju,alphatest_pars_fragment:Qu,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:ad,bsdfs:rd,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:dd,color_fragment:fd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:_d,cube_uv_reflection_fragment:vd,defaultnormal_vertex:xd,displacementmap_pars_vertex:Md,displacementmap_vertex:yd,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:wd,colorspace_pars_fragment:Ed,envmap_fragment:Td,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Bd,envmap_vertex:Pd,fog_vertex:Ld,fog_pars_vertex:Dd,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:kd,lights_pars_begin:zd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Wd,lights_physical_fragment:$d,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:jd,lights_fragment_end:Yd,logdepthbuf_fragment:Kd,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:Qd,map_fragment:tf,map_pars_fragment:ef,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:af,metalnessmap_pars_fragment:rf,morphinstance_vertex:of,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:hf,morphtarget_vertex:uf,normal_fragment_begin:df,normal_fragment_maps:ff,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:_f,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:xf,clearcoat_pars_fragment:Mf,iridescence_pars_fragment:yf,opaque_fragment:Sf,packing:bf,premultiplied_alpha_fragment:wf,project_vertex:Ef,dithering_fragment:Tf,dithering_pars_fragment:Af,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Rf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:If,skinbase_vertex:Uf,skinning_pars_vertex:Nf,skinning_vertex:Ff,skinnormal_vertex:Of,specularmap_fragment:kf,specularmap_pars_fragment:zf,tonemapping_fragment:Bf,tonemapping_pars_fragment:Hf,transmission_fragment:Gf,transmission_pars_fragment:Vf,uv_pars_fragment:Wf,uv_pars_vertex:$f,uv_vertex:Xf,worldpos_vertex:qf,background_vert:jf,background_frag:Yf,backgroundCube_vert:Kf,backgroundCube_frag:Zf,cube_vert:Jf,cube_frag:Qf,depth_vert:tp,depth_frag:ep,distanceRGBA_vert:np,distanceRGBA_frag:ip,equirect_vert:sp,equirect_frag:ap,linedashed_vert:rp,linedashed_frag:op,meshbasic_vert:lp,meshbasic_frag:cp,meshlambert_vert:hp,meshlambert_frag:up,meshmatcap_vert:dp,meshmatcap_frag:fp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:_p,meshphysical_vert:vp,meshphysical_frag:xp,meshtoon_vert:Mp,meshtoon_frag:yp,points_vert:Sp,points_frag:bp,shadow_vert:wp,shadow_frag:Ep,sprite_vert:Tp,sprite_frag:Ap},vt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Mn={basic:{uniforms:Fe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Fe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Fe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Fe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Fe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Fe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Fe([vt.points,vt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Fe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Fe([vt.common,vt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Fe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Fe([vt.sprite,vt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Fe([vt.common,vt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Fe([vt.lights,vt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mn.physical={uniforms:Fe([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const ra={r:0,b:0,g:0},fi=new Sn,Cp=new pe;function Rp(s,t,e,n,i,a,r){const o=new Kt(0);let l=a===!0?0:1,c,u,h=null,d=0,p=null;function g(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?e:t).get(w)),w}function _(T){let w=!1;const y=g(T);y===null?f(o,l):y&&y.isColor&&(f(y,1),w=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,w){const y=g(w);y&&(y.isCubeTexture||y.mapping===Ia)?(u===void 0&&(u=new fn(new Os(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:as(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),fi.copy(w.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(fi)),u.material.toneMapped=ne.getTransfer(y.colorSpace)!==re,(h!==y||d!==y.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,p=s.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new fn(new ks(2,2),new Te({name:"BackgroundMaterial",uniforms:as(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ne.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,w){T.getRGB(ra,Gc(s)),n.buffers.color.setClear(ra.r,ra.g,ra.b,w,r)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:_,addToRenderList:m}}function Pp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(S,I,$,B,G){let O=!1;const V=h(B,$,I);a!==V&&(a=V,c(a.object)),O=p(S,B,$,G),O&&g(S,B,$,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,y(S,I,$,B),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,I,$){const B=$.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let O=G[I.id];O===void 0&&(O={},G[I.id]=O);let V=O[B];return V===void 0&&(V=d(l()),O[B]=V),V}function d(S){const I=[],$=[],B=[];for(let G=0;G<e;G++)I[G]=0,$[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:$,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,I,$,B){const G=a.attributes,O=I.attributes;let V=0;const H=$.getAttributes();for(const q in H)if(H[q].location>=0){const st=G[q];let lt=O[q];if(lt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;V++}return a.attributesNum!==V||a.index!==B}function g(S,I,$,B){const G={},O=I.attributes;let V=0;const H=$.getAttributes();for(const q in H)if(H[q].location>=0){let st=O[q];st===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));const lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),G[q]=lt,V++}a.attributes=G,a.attributesNum=V,a.index=B}function _(){const S=a.newAttributes;for(let I=0,$=S.length;I<$;I++)S[I]=0}function m(S){f(S,0)}function f(S,I){const $=a.newAttributes,B=a.enabledAttributes,G=a.attributeDivisors;$[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),G[S]!==I&&(s.vertexAttribDivisor(S,I),G[S]=I)}function T(){const S=a.newAttributes,I=a.enabledAttributes;for(let $=0,B=I.length;$<B;$++)I[$]!==S[$]&&(s.disableVertexAttribArray($),I[$]=0)}function w(S,I,$,B,G,O,V){V===!0?s.vertexAttribIPointer(S,I,$,G,O):s.vertexAttribPointer(S,I,$,B,G,O)}function y(S,I,$,B){_();const G=B.attributes,O=$.getAttributes(),V=I.defaultAttributeValues;for(const H in O){const q=O[H];if(q.location>=0){let rt=G[H];if(rt===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const st=rt.normalized,lt=rt.itemSize,Ct=t.get(rt);if(Ct===void 0)continue;const Ht=Ct.buffer,U=Ct.type,ot=Ct.bytesPerElement,Mt=U===s.INT||U===s.UNSIGNED_INT||rt.gpuType===Lo;if(rt.isInterleavedBufferAttribute){const dt=rt.data,Lt=dt.stride,Dt=rt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)f(q.location+Ot,dt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let Ot=0;Ot<q.locationSize;Ot++)w(q.location+Ot,lt/q.locationSize,U,st,Lt*ot,(Dt+lt/q.locationSize*Ot)*ot,Mt)}else{if(rt.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)f(q.location+dt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let dt=0;dt<q.locationSize;dt++)m(q.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let dt=0;dt<q.locationSize;dt++)w(q.location+dt,lt/q.locationSize,U,st,lt*ot,lt/q.locationSize*dt*ot,Mt)}}else if(V!==void 0){const st=V[H];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(q.location,st);break;case 3:s.vertexAttrib3fv(q.location,st);break;case 4:s.vertexAttrib4fv(q.location,st);break;default:s.vertexAttrib1fv(q.location,st)}}}}T()}function P(){C();for(const S in n){const I=n[S];for(const $ in I){const B=I[$];for(const G in B)u(B[G].object),delete B[G];delete I[$]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const $ in I){const B=I[$];for(const G in B)u(B[G].object),delete B[G];delete I[$]}delete n[S.id]}function A(S){for(const I in n){const $=n[I];if($[S.id]===void 0)continue;const B=$[S.id];for(const G in B)u(B[G].object),delete B[G];delete $[S.id]}}function C(){b(),r=!0,a!==i&&(a=i,c(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Lp(s,t,e){let n;function i(c){n=c}function a(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dp(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==dn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function Ip(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new gi,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||a&&!m)a?u(null):c();else{const T=a?0:n,w=T*4;let y=f.clippingState||null;l.value=y,y=u(g,d,w,p);for(let P=0;P!==w;++P)y[P]=e[P];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,y=p;w!==_;++w,y+=4)r.copy(h[w]).applyMatrix4(T,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Up(s){let t=new WeakMap;function e(r,o){return o===Hr?r.mapping=es:o===Gr&&(r.mapping=ns),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Hr||o===Gr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Wu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class qc extends Vc{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ji=4,xl=[.125,.215,.35,.446,.526,.582],vi=20,ar=new qc,Ml=new Kt;let rr=null,or=0,lr=0,cr=!1;const _i=(1+Math.sqrt(5))/2,Bi=1/_i,yl=[new Y(-_i,Bi,0),new Y(_i,Bi,0),new Y(-Bi,0,_i),new Y(Bi,0,_i),new Y(0,_i,-Bi),new Y(0,_i,Bi),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class Sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){rr=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),lr=this._renderer.getActiveMipmapLevel(),cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rr,or,lr),this._renderer.xr.enabled=cr,t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rr=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),lr=this._renderer.getActiveMipmapLevel(),cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Bn,format:dn,colorSpace:ls,depthBuffer:!1},i=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(a)),this._blurMaterial=Fp(a,t,e)}return i}_compileMaterial(t){const e=new fn(this._lodPlanes[0],t);this._renderer.compile(e,ar)}_sceneToCubeUV(t,e,n,i){const o=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Ml),u.toneMapping=zn,u.autoClear=!1;const p=new zo({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new fn(new Os,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Ml),_=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):T===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const w=this._cubeSize;oa(i,T*w,f>2?w:0,w,w),u.setRenderTarget(i),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new fn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ar)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=yl[(i-a-1)%yl.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new fn(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*vi-1),_=a/g,m=isFinite(a)?1+Math.floor(u*_):vi;m>vi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const f=[];let T=0;for(let A=0;A<vi;++A){const C=A/_,b=Math.exp(-C*C/2);f.push(b),A===0?T+=b:A<m&&(T+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const y=this._sizeLods[i],P=3*y*(i>w-ji?i-w+ji:0),E=4*(this._cubeSize-y);oa(e,P,E,3*y,2*y),l.setRenderTarget(e),l.render(h,ar)}}function Np(s){const t=[],e=[],n=[];let i=s;const a=s-ji+1+xl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-ji?l=xl[r-s+ji-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,T=new Float32Array(_*g*p),w=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,C=E>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];T.set(b,_*g*E),w.set(d,m*g*E);const S=[E,E,E,E,E,E];y.set(S,f*g*E)}const P=new tn;P.setAttribute("position",new Ee(T,_)),P.setAttribute("uv",new Ee(w,m)),P.setAttribute("faceIndex",new Ee(y,f)),t.push(P),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(s,t,e){const n=new mn(s,t,e);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Fp(s,t,e){const n=new Float32Array(vi),i=new Y(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function wl(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function El(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Bo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Op(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Hr||l===Gr,u=l===es||l===ns;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Sl(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new Sl(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function kp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zp(s,t,e,n){const i={},a=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",r),delete i[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],s.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const T=p.array;_=p.version;for(let w=0,y=T.length;w<y;w+=3){const P=T[w+0],E=T[w+1],A=T[w+2];d.push(P,E,E,A,A,P)}}else if(g!==void 0){const T=g.array;_=g.version;for(let w=0,y=T.length/3-1;w<y;w+=3){const P=w+0,E=w+1,A=w+2;d.push(P,E,E,A,A,P)}}else return;const m=new(Uc(d)?Hc:Bc)(d,1);m.version=_;const f=a.get(h);f&&t.remove(f),a.set(h,m)}function u(h){const d=a.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Bp(s,t,e){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,p){s.drawElements(n,p,a,d*r),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,a,d*r,g),e.update(p,n,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function h(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,_,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*_[T];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gp(s,t,e){const n=new WeakMap,i=new _e;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let P=o.attributes.position.count*y,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*E*4*h),C=new Fc(A,P,E,h);C.type=Fn,C.needsUpdate=!0;const b=y*4;for(let I=0;I<h;I++){const $=f[I],B=T[I],G=w[I],O=P*E*4*I;for(let V=0;V<$.count;V++){const H=V*b;g===!0&&(i.fromBufferAttribute($,V),A[O+H+0]=i.x,A[O+H+1]=i.y,A[O+H+2]=i.z,A[O+H+3]=0),_===!0&&(i.fromBufferAttribute(B,V),A[O+H+4]=i.x,A[O+H+5]=i.y,A[O+H+6]=i.z,A[O+H+7]=0),m===!0&&(i.fromBufferAttribute(G,V),A[O+H+8]=i.x,A[O+H+9]=i.y,A[O+H+10]=i.z,A[O+H+11]=G.itemSize===4?i.w:1)}}d={count:h,texture:C,size:new Zt(P,E)},n.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Vp(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class jc extends ze{constructor(t,e,n,i,a,r,o,l,c,u=Zi){if(u!==Zi&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zi&&(n=wi),n===void 0&&u===ss&&(n=is),super(null,i,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Yc=new ze,Tl=new jc(1,1),Kc=new Fc,Zc=new Ru,Jc=new Wc,Al=[],Cl=[],Rl=new Float32Array(16),Pl=new Float32Array(9),Ll=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Al[i];if(a===void 0&&(a=new Float32Array(i),Al[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fa(s,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function jp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Ll.set(n),s.uniformMatrix2fv(this.addr,!1,Ll),ye(e,n)}}function Yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Pl.set(n),s.uniformMatrix3fv(this.addr,!1,Pl),ye(e,n)}}function Kp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Rl.set(n),s.uniformMatrix4fv(this.addr,!1,Rl),ye(e,n)}}function Zp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function am(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Tl.compareFunction=Ic,a=Tl):a=Yc,e.setTexture2D(t||a,i)}function rm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Zc,i)}function om(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Jc,i)}function lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kc,i)}function cm(s){switch(s){case 5126:return Wp;case 35664:return $p;case 35665:return Xp;case 35666:return qp;case 35674:return jp;case 35675:return Yp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Qp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}function hm(s,t){s.uniform1fv(this.addr,t)}function um(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function dm(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function fm(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function pm(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mm(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gm(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _m(s,t){s.uniform1iv(this.addr,t)}function vm(s,t){s.uniform2iv(this.addr,t)}function xm(s,t){s.uniform3iv(this.addr,t)}function Mm(s,t){s.uniform4iv(this.addr,t)}function ym(s,t){s.uniform1uiv(this.addr,t)}function Sm(s,t){s.uniform2uiv(this.addr,t)}function bm(s,t){s.uniform3uiv(this.addr,t)}function wm(s,t){s.uniform4uiv(this.addr,t)}function Em(s,t,e){const n=this.cache,i=t.length,a=Fa(e,i);Me(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Yc,a[r])}function Tm(s,t,e){const n=this.cache,i=t.length,a=Fa(e,i);Me(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Zc,a[r])}function Am(s,t,e){const n=this.cache,i=t.length,a=Fa(e,i);Me(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Jc,a[r])}function Cm(s,t,e){const n=this.cache,i=t.length,a=Fa(e,i);Me(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Kc,a[r])}function Rm(s){switch(s){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return Mm;case 5125:return ym;case 36294:return Sm;case 36295:return bm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cm(e.type)}}class Lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rm(e.type)}}class Dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const hr=/(\w+)(\])?(\[|\.)?/g;function Dl(s,t){s.seq.push(t),s.map[t.id]=t}function Im(s,t,e){const n=s.name,i=n.length;for(hr.lastIndex=0;;){const a=hr.exec(n),r=hr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Dl(e,c===void 0?new Pm(o,s,t):new Lm(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Dm(o),Dl(e,h)),e=h}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);Im(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Il(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Um=37297;let Nm=0;function Fm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Ul=new Bt;function Om(s){ne._getMatrix(Ul,ne.workingColorSpace,s);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Ua:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Fm(s.getShaderSource(t),r)}else return i}function km(s,t){const e=Om(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(s,t){let e;switch(t){case gc:e="Linear";break;case _c:e="Reinhard";break;case vc:e="Cineon";break;case xc:e="ACESFilmic";break;case Mc:e="AgX";break;case yc:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new Y;function Bm(){ne.getLuminanceCoefficients(la);const s=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function Gm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Ts(s){return s!==""}function Fl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ol(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(s){return s.replace(Wm,Xm)}const $m=new Map;function Xm(s,t){let e=Xt[t];if(e===void 0){const n=$m.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vo(e)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(s){return s.replace(qm,jm)}function jm(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function zl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ym(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function Jm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case mc:t="ENVMAP_BLENDING_MULTIPLY";break;case Wh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function Qm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function t0(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Ym(e),c=Km(e),u=Zm(e),h=Jm(e),d=Qm(e),p=Hm(e),g=Gm(a),_=i.createProgram();let m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),f.length>0&&(f+=`
`)):(m=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),f=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==zn?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),r=vo(r),r=Fl(r,e),r=Ol(r,e),o=vo(o),o=Fl(o,e),o=Ol(o,e),r=kl(r),o=kl(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=T+m+r,y=T+f+o,P=Il(i,i.VERTEX_SHADER,w),E=Il(i,i.FRAGMENT_SHADER,y);i.attachShader(_,P),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(I){if(s.debug.checkShaderErrors){const $=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(E).trim();let O=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,P,E);else{const H=Nl(i,P,"vertex"),q=Nl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+H+`
`+q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||G==="")&&(V=!1);V&&(I.diagnostics={runnable:O,programLog:$,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:f}})}i.deleteShader(P),i.deleteShader(E),C=new ya(i,_),b=Vm(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Um)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=E,this}let e0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new i0(t),e.set(t,n)),n}}class i0{constructor(t){this.id=e0++,this.code=t,this.usedTimes=0}}function s0(s,t,e,n,i,a,r){const o=new kc,l=new n0,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,$,B){const G=$.fog,O=B.geometry,V=b.isMeshStandardMaterial?$.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),q=H&&H.mapping===Ia?H.image.height:null,rt=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const st=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=st!==void 0?st.length:0;let Ct=0;O.morphAttributes.position!==void 0&&(Ct=1),O.morphAttributes.normal!==void 0&&(Ct=2),O.morphAttributes.color!==void 0&&(Ct=3);let Ht,U,ot,Mt;if(rt){const Wt=Mn[rt];Ht=Wt.vertexShader,U=Wt.fragmentShader}else Ht=b.vertexShader,U=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);const dt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,Ot=B.isBatchedMesh===!0,Jt=!!b.map,qt=!!b.matcap,L=!!H,N=!!b.aoMap,Vt=!!b.lightMap,Ft=!!b.bumpMap,zt=!!b.normalMap,bt=!!b.displacementMap,Qt=!!b.emissiveMap,wt=!!b.metalnessMap,D=!!b.roughnessMap,x=b.anisotropy>0,X=b.clearcoat>0,tt=b.dispersion>0,at=b.iridescence>0,Q=b.sheen>0,Tt=b.transmission>0,gt=x&&!!b.anisotropyMap,yt=X&&!!b.clearcoatMap,Et=X&&!!b.clearcoatNormalMap,K=X&&!!b.clearcoatRoughnessMap,Z=at&&!!b.iridescenceMap,ut=at&&!!b.iridescenceThicknessMap,Rt=Q&&!!b.sheenColorMap,ft=Q&&!!b.sheenRoughnessMap,It=!!b.specularMap,Pt=!!b.specularColorMap,te=!!b.specularIntensityMap,k=Tt&&!!b.transmissionMap,ct=Tt&&!!b.thicknessMap,J=!!b.gradientMap,it=!!b.alphaMap,_t=b.alphaTest>0,pt=!!b.alphaHash,Ut=!!b.extensions;let se=zn;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(se=s.toneMapping);const de={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:U,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ls,alphaToCoverage:!!b.alphaToCoverage,map:Jt,matcap:qt,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Vt,bumpMap:Ft,normalMap:zt,displacementMap:d&&bt,emissiveMap:Qt,normalMapObjectSpace:zt&&b.normalMapType===Zh,normalMapTangentSpace:zt&&b.normalMapType===Kh,metalnessMap:wt,roughnessMap:D,anisotropy:x,anisotropyMap:gt,clearcoat:X,clearcoatMap:yt,clearcoatNormalMap:Et,clearcoatRoughnessMap:K,dispersion:tt,iridescence:at,iridescenceMap:Z,iridescenceThicknessMap:ut,sheen:Q,sheenColorMap:Rt,sheenRoughnessMap:ft,specularMap:It,specularColorMap:Pt,specularIntensityMap:te,transmission:Tt,transmissionMap:k,thicknessMap:ct,gradientMap:J,opaque:b.transparent===!1&&b.blending===Ki&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:pt,combine:b.combine,mapUv:Jt&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:Vt&&_(b.lightMap.channel),bumpMapUv:Ft&&_(b.bumpMap.channel),normalMapUv:zt&&_(b.normalMap.channel),displacementMapUv:bt&&_(b.displacementMap.channel),emissiveMapUv:Qt&&_(b.emissiveMap.channel),metalnessMapUv:wt&&_(b.metalnessMap.channel),roughnessMapUv:D&&_(b.roughnessMap.channel),anisotropyMapUv:gt&&_(b.anisotropyMap.channel),clearcoatMapUv:yt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(b.sheenRoughnessMap.channel),specularMapUv:It&&_(b.specularMap.channel),specularColorMapUv:Pt&&_(b.specularColorMap.channel),specularIntensityMapUv:te&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:ct&&_(b.thicknessMap.channel),alphaMapUv:it&&_(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(zt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Jt||it),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Lt,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Jt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:Qt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Un,flipSided:b.side===Ge,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(T(S,b),w(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function w(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const S=g[b.type];let I;if(S){const $=Mn[S];I=Is.clone($.uniforms)}else I=b.uniforms;return I}function P(b,S){let I;for(let $=0,B=u.length;$<B;$++){const G=u[$];if(G.cacheKey===S){I=G,++I.usedTimes;break}}return I===void 0&&(I=new t0(s,S,b,a),u.push(I)),I}function E(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function a0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function r0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Bl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hl(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h,d,p,g,_,m){let f=s[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),t++,f}function o(h,d,p,g,_,m){const f=r(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(h,d,p,g,_,m){const f=r(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||r0),n.length>1&&n.sort(d||Bl),i.length>1&&i.sort(d||Bl)}function u(){for(let h=t,d=s.length;h<d;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:u,sort:c}}function o0(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Hl,s.set(n,[r])):i>=a.length?(r=new Hl,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function l0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function c0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let h0=0;function u0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function d0(s){const t=new l0,e=c0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);const i=new Y,a=new pe,r=new pe;function o(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,T=0,w=0,y=0,P=0,E=0,A=0;c.sort(u0);for(let b=0,S=c.length;b<S;b++){const I=c[b],$=I.color,B=I.intensity,G=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=$.r*B,h+=$.g*B,d+=$.b*B;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],B);A++}else if(I.isDirectionalLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,q=e.get(I);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=V,p++}else if(I.isSpotLight){const V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy($).multiplyScalar(B),V.distance=G,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;const H=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,H.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=H.matrix,I.castShadow){const q=e.get(I);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=O,y++}_++}else if(I.isRectAreaLight){const V=t.get(I);V.color.copy($).multiplyScalar(B),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const H=I.shadow,q=e.get(I);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=V,g++}else if(I.isHemisphereLight){const V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(B),V.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=V,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=A,n.version=h0++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const w=c[f];if(w.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(w.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(w.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(w.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Gl(s){const t=new d0(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function a(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function f0(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Gl(s),t.set(i,[o])):a>=r.length?(o=new Gl(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class p0 extends Fs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class m0 extends Fs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function v0(s,t,e){let n=new $c;const i=new Zt,a=new Zt,r=new _e,o=new p0({depthPacking:Yh}),l=new m0,c={},u=e.maxTextureSize,h={[oi]:Ge,[Ge]:oi,[Un]:Un},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let f=this.type;this.render=function(E,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),$=s.state;$.setBlending(kn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const B=f!==Dn&&this.type===Dn,G=f===Dn&&this.type!==Dn;for(let O=0,V=E.length;O<V;O++){const H=E[O],q=H.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const rt=q.getFrameExtents();if(i.multiply(rt),a.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/rt.x),i.x=a.x*rt.x,q.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/rt.y),i.y=a.y*rt.y,q.mapSize.y=a.y)),q.map===null||B===!0||G===!0){const lt=this.type!==Dn?{minFilter:pn,magFilter:pn}:{};q.map!==null&&q.map.dispose(),q.map=new mn(i.x,i.y,lt),q.map.texture.name=H.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const st=q.getViewportCount();for(let lt=0;lt<st;lt++){const Ct=q.getViewport(lt);r.set(a.x*Ct.x,a.y*Ct.y,a.x*Ct.z,a.y*Ct.w),$.viewport(r),q.updateMatrices(H,lt),n=q.getFrustum(),y(A,C,q.camera,H,this.type)}q.isPointLightShadow!==!0&&this.type===Dn&&T(q,C),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,I)};function T(E,A){const C=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,C,p,_,null)}function w(E,A,C,b){let S=null;const I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const $=S.uuid,B=A.uuid;let G=c[$];G===void 0&&(G={},c[$]=G);let O=G[B];O===void 0&&(O=S.clone(),G[B]=O,A.addEventListener("dispose",P)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,b===Dn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const $=s.properties.get(S);$.light=C}return S}function y(E,A,C,b,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Dn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const B=t.update(E),G=E.material;if(Array.isArray(G)){const O=B.groups;for(let V=0,H=O.length;V<H;V++){const q=O[V],rt=G[q.materialIndex];if(rt&&rt.visible){const st=w(E,rt,b,S);E.onBeforeShadow(s,E,A,C,B,st,q),s.renderBufferDirect(C,null,B,st,E,q),E.onAfterShadow(s,E,A,C,B,st,q)}}}else if(G.visible){const O=w(E,G,b,S);E.onBeforeShadow(s,E,A,C,B,O,null),s.renderBufferDirect(C,null,B,O,E,null),E.onAfterShadow(s,E,A,C,B,O,null)}}const $=E.children;for(let B=0,G=$.length;B<G;B++)y($[B],A,C,b,S)}function P(E){E.target.removeEventListener("dispose",P);for(const C in c){const b=c[C],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const x0={[Ur]:Nr,[Fr]:zr,[Or]:Br,[ts]:kr,[Nr]:Ur,[zr]:Fr,[Br]:Or,[kr]:ts};function M0(s,t){function e(){let k=!1;const ct=new _e;let J=null;const it=new _e(0,0,0,0);return{setMask:function(_t){J!==_t&&!k&&(s.colorMask(_t,_t,_t,_t),J=_t)},setLocked:function(_t){k=_t},setClear:function(_t,pt,Ut,se,de){de===!0&&(_t*=se,pt*=se,Ut*=se),ct.set(_t,pt,Ut,se),it.equals(ct)===!1&&(s.clearColor(_t,pt,Ut,se),it.copy(ct))},reset:function(){k=!1,J=null,it.set(-1,0,0,0)}}}function n(){let k=!1,ct=!1,J=null,it=null,_t=null;return{setReversed:function(pt){if(ct!==pt){const Ut=t.get("EXT_clip_control");ct?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const se=_t;_t=null,this.setClear(se)}ct=pt},getReversed:function(){return ct},setTest:function(pt){pt?dt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(pt){J!==pt&&!k&&(s.depthMask(pt),J=pt)},setFunc:function(pt){if(ct&&(pt=x0[pt]),it!==pt){switch(pt){case Ur:s.depthFunc(s.NEVER);break;case Nr:s.depthFunc(s.ALWAYS);break;case Fr:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case Or:s.depthFunc(s.EQUAL);break;case kr:s.depthFunc(s.GEQUAL);break;case zr:s.depthFunc(s.GREATER);break;case Br:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=pt}},setLocked:function(pt){k=pt},setClear:function(pt){_t!==pt&&(ct&&(pt=1-pt),s.clearDepth(pt),_t=pt)},reset:function(){k=!1,J=null,it=null,_t=null,ct=!1}}}function i(){let k=!1,ct=null,J=null,it=null,_t=null,pt=null,Ut=null,se=null,de=null;return{setTest:function(Wt){k||(Wt?dt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(Wt){ct!==Wt&&!k&&(s.stencilMask(Wt),ct=Wt)},setFunc:function(Wt,me,Se){(J!==Wt||it!==me||_t!==Se)&&(s.stencilFunc(Wt,me,Se),J=Wt,it=me,_t=Se)},setOp:function(Wt,me,Se){(pt!==Wt||Ut!==me||se!==Se)&&(s.stencilOp(Wt,me,Se),pt=Wt,Ut=me,se=Se)},setLocked:function(Wt){k=Wt},setClear:function(Wt){de!==Wt&&(s.clearStencil(Wt),de=Wt)},reset:function(){k=!1,ct=null,J=null,it=null,_t=null,pt=null,Ut=null,se=null,de=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,w=null,y=null,P=null,E=null,A=new Kt(0,0,0),C=0,b=!1,S=null,I=null,$=null,B=null,G=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,H=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=H>=1):q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=H>=2);let rt=null,st={};const lt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Ht=new _e().fromArray(lt),U=new _e().fromArray(Ct);function ot(k,ct,J,it){const _t=new Uint8Array(4),pt=s.createTexture();s.bindTexture(k,pt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<J;Ut++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(ct+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return pt}const Mt={};Mt[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),r.setFunc(ts),Ft(!1),zt(Xo),dt(s.CULL_FACE),N(kn);function dt(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function Lt(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function Dt(k,ct){return h[k]!==ct?(s.bindFramebuffer(k,ct),h[k]=ct,k===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ct),k===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ot(k,ct){let J=p,it=!1;if(k){J=d.get(ct),J===void 0&&(J=[],d.set(ct,J));const _t=k.textures;if(J.length!==_t.length||J[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ut=_t.length;pt<Ut;pt++)J[pt]=s.COLOR_ATTACHMENT0+pt;J.length=_t.length,it=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,it=!0);it&&s.drawBuffers(J)}function Jt(k){return g!==k?(s.useProgram(k),g=k,!0):!1}const qt={[ai]:s.FUNC_ADD,[Ch]:s.FUNC_SUBTRACT,[Rh]:s.FUNC_REVERSE_SUBTRACT};qt[Ph]=s.MIN,qt[Lh]=s.MAX;const L={[Dh]:s.ZERO,[Ps]:s.ONE,[Ih]:s.SRC_COLOR,[Dr]:s.SRC_ALPHA,[zh]:s.SRC_ALPHA_SATURATE,[Oh]:s.DST_COLOR,[Nh]:s.DST_ALPHA,[Uh]:s.ONE_MINUS_SRC_COLOR,[Ir]:s.ONE_MINUS_SRC_ALPHA,[kh]:s.ONE_MINUS_DST_COLOR,[Fh]:s.ONE_MINUS_DST_ALPHA,[Bh]:s.CONSTANT_COLOR,[Hh]:s.ONE_MINUS_CONSTANT_COLOR,[Gh]:s.CONSTANT_ALPHA,[Vh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(k,ct,J,it,_t,pt,Ut,se,de,Wt){if(k===kn){_===!0&&(Lt(s.BLEND),_=!1);return}if(_===!1&&(dt(s.BLEND),_=!0),k!==Po){if(k!==m||Wt!==b){if((f!==ai||y!==ai)&&(s.blendEquation(s.FUNC_ADD),f=ai,y=ai),Wt)switch(k){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lr:s.blendFunc(s.ONE,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,w=null,P=null,E=null,A.set(0,0,0),C=0,m=k,b=Wt}return}_t=_t||ct,pt=pt||J,Ut=Ut||it,(ct!==f||_t!==y)&&(s.blendEquationSeparate(qt[ct],qt[_t]),f=ct,y=_t),(J!==T||it!==w||pt!==P||Ut!==E)&&(s.blendFuncSeparate(L[J],L[it],L[pt],L[Ut]),T=J,w=it,P=pt,E=Ut),(se.equals(A)===!1||de!==C)&&(s.blendColor(se.r,se.g,se.b,de),A.copy(se),C=de),m=k,b=!1}function Vt(k,ct){k.side===Un?Lt(s.CULL_FACE):dt(s.CULL_FACE);let J=k.side===Ge;ct&&(J=!J),Ft(J),k.blending===Ki&&k.transparent===!1?N(kn):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const it=k.stencilWrite;o.setTest(it),it&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(k){S!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),S=k)}function zt(k){k!==Eh?(dt(s.CULL_FACE),k!==I&&(k===Xo?s.cullFace(s.BACK):k===Th?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),I=k}function bt(k){k!==$&&(V&&s.lineWidth(k),$=k)}function Qt(k,ct,J){k?(dt(s.POLYGON_OFFSET_FILL),(B!==ct||G!==J)&&(s.polygonOffset(ct,J),B=ct,G=J)):Lt(s.POLYGON_OFFSET_FILL)}function wt(k){k?dt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function D(k){k===void 0&&(k=s.TEXTURE0+O-1),rt!==k&&(s.activeTexture(k),rt=k)}function x(k,ct,J){J===void 0&&(rt===null?J=s.TEXTURE0+O-1:J=rt);let it=st[J];it===void 0&&(it={type:void 0,texture:void 0},st[J]=it),(it.type!==k||it.texture!==ct)&&(rt!==J&&(s.activeTexture(J),rt=J),s.bindTexture(k,ct||Mt[k]),it.type=k,it.texture=ct)}function X(){const k=st[rt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(k){Ht.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ht.copy(k))}function ft(k){U.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),U.copy(k))}function It(k,ct){let J=c.get(ct);J===void 0&&(J=new WeakMap,c.set(ct,J));let it=J.get(k);it===void 0&&(it=s.getUniformBlockIndex(ct,k.name),J.set(k,it))}function Pt(k,ct){const it=c.get(ct).get(k);l.get(ct)!==it&&(s.uniformBlockBinding(ct,it,k.__bindingPointIndex),l.set(ct,it))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,st={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,w=null,y=null,P=null,E=null,A=new Kt(0,0,0),C=0,b=!1,S=null,I=null,$=null,B=null,G=null,Ht.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:dt,disable:Lt,bindFramebuffer:Dt,drawBuffers:Ot,useProgram:Jt,setBlending:N,setMaterial:Vt,setFlipSided:Ft,setCullFace:zt,setLineWidth:bt,setPolygonOffset:Qt,setScissorTest:wt,activeTexture:D,bindTexture:x,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:at,texImage2D:Z,texImage3D:ut,updateUBOMapping:It,uniformBlockBinding:Pt,texStorage2D:Et,texStorage3D:K,texSubImage2D:Q,texSubImage3D:Tt,compressedTexSubImage2D:gt,compressedTexSubImage3D:yt,scissor:Rt,viewport:ft,reset:te}}function Vl(s,t,e,n){const i=y0(n);switch(e){case Tc:return s*t;case Cc:return s*t;case Rc:return s*t*2;case Pc:return s*t/i.components*i.byteLength;case Uo:return s*t/i.components*i.byteLength;case Lc:return s*t*2/i.components*i.byteLength;case No:return s*t*2/i.components*i.byteLength;case Ac:return s*t*3/i.components*i.byteLength;case dn:return s*t*4/i.components*i.byteLength;case Fo:return s*t*4/i.components*i.byteLength;case ga:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xr:case jr:return Math.max(s,16)*Math.max(t,8)/4;case $r:case qr:return Math.max(s,8)*Math.max(t,8)/2;case Yr:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ma:case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dc:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case _o:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(s){switch(s){case Vn:case bc:return{byteLength:1,components:1};case Ls:case wc:case Bn:return{byteLength:2,components:1};case Do:case Io:return{byteLength:2,components:4};case wi:case Lo:case Fn:return{byteLength:4,components:1};case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function S0(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,x){return p?new OffscreenCanvas(D,x):La("canvas")}function _(D,x,X){let tt=1;const at=wt(D);if((at.width>X||at.height>X)&&(tt=X/Math.max(at.width,at.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(tt*at.width),Tt=Math.floor(tt*at.height);h===void 0&&(h=g(Q,Tt));const gt=x?g(Q,Tt):h;return gt.width=Q,gt.height=Tt,gt.getContext("2d").drawImage(D,0,0,Q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Tt+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,x,X,tt,at=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=x;if(x===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8)),x===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),x===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8)),x===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),x===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),x===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),x===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),x===s.RGBA){const Tt=at?Ua:ne.getTransfer(tt);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=Tt===re?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,x){let X;return D?x===null||x===wi||x===is?X=s.DEPTH24_STENCIL8:x===Fn?X=s.DEPTH32F_STENCIL8:x===Ls&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===wi||x===is?X=s.DEPTH_COMPONENT24:x===Fn?X=s.DEPTH_COMPONENT32F:x===Ls&&(X=s.DEPTH_COMPONENT16),X}function P(D,x){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==pn&&D.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function E(D){const x=D.target;x.removeEventListener("dispose",E),C(x),x.isVideoTexture&&u.delete(x)}function A(D){const x=D.target;x.removeEventListener("dispose",A),S(x)}function C(D){const x=n.get(D);if(x.__webglInit===void 0)return;const X=D.source,tt=d.get(X);if(tt){const at=tt[x.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(D),Object.keys(tt).length===0&&d.delete(X)}n.remove(D)}function b(D){const x=n.get(D);s.deleteTexture(x.__webglTexture);const X=D.source,tt=d.get(X);delete tt[x.__cacheKey],r.memory.textures--}function S(D){const x=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let at=0;at<x.__webglFramebuffer[tt].length;at++)s.deleteFramebuffer(x.__webglFramebuffer[tt][at]);else s.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)s.deleteFramebuffer(x.__webglFramebuffer[tt]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const X=D.textures;for(let tt=0,at=X.length;tt<at;tt++){const Q=n.get(X[tt]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(X[tt])}n.remove(D)}let I=0;function $(){I=0}function B(){const D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function G(D){const x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function O(D,x){const X=n.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(X,D,x);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+x)}function V(D,x){const X=n.get(D);if(D.version>0&&X.__version!==D.version){U(X,D,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+x)}function H(D,x){const X=n.get(D);if(D.version>0&&X.__version!==D.version){U(X,D,x);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+x)}function q(D,x){const X=n.get(D);if(D.version>0&&X.__version!==D.version){ot(X,D,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+x)}const rt={[Vr]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[Wr]:s.MIRRORED_REPEAT},st={[pn]:s.NEAREST,[qh]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},lt={[Jh]:s.NEVER,[su]:s.ALWAYS,[Qh]:s.LESS,[Ic]:s.LEQUAL,[tu]:s.EQUAL,[iu]:s.GEQUAL,[eu]:s.GREATER,[nu]:s.NOTEQUAL};function Ct(D,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===ka||x.magFilter===Gs||x.magFilter===ri||x.minFilter===un||x.minFilter===ka||x.minFilter===Gs||x.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,rt[x.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,rt[x.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,rt[x.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,st[x.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,st[x.minFilter]),x.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pn||x.minFilter!==Gs&&x.minFilter!==ri||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(D,x){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",E));const tt=x.source;let at=d.get(tt);at===void 0&&(at={},d.set(tt,at));const Q=G(x);if(Q!==D.__cacheKey){at[Q]===void 0&&(at[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,X=!0),at[Q].usedTimes++;const Tt=at[D.__cacheKey];Tt!==void 0&&(at[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(x)),D.__cacheKey=Q,D.__webglTexture=at[Q].texture}return X}function U(D,x,X){let tt=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=s.TEXTURE_3D);const at=Ht(D,x),Q=x.source;e.bindTexture(tt,D.__webglTexture,s.TEXTURE0+X);const Tt=n.get(Q);if(Q.version!==Tt.__version||at===!0){e.activeTexture(s.TEXTURE0+X);const gt=ne.getPrimaries(ne.workingColorSpace),yt=x.colorSpace===Nn?null:ne.getPrimaries(x.colorSpace),Et=x.colorSpace===Nn||gt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let K=_(x.image,!1,i.maxTextureSize);K=Qt(x,K);const Z=a.convert(x.format,x.colorSpace),ut=a.convert(x.type);let Rt=w(x.internalFormat,Z,ut,x.colorSpace,x.isVideoTexture);Ct(tt,x);let ft;const It=x.mipmaps,Pt=x.isVideoTexture!==!0,te=Tt.__version===void 0||at===!0,k=Q.dataReady,ct=P(x,K);if(x.isDepthTexture)Rt=y(x.format===ss,x.type),te&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,Rt,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Rt,K.width,K.height,0,Z,ut,null));else if(x.isDataTexture)if(It.length>0){Pt&&te&&e.texStorage2D(s.TEXTURE_2D,ct,Rt,It[0].width,It[0].height);for(let J=0,it=It.length;J<it;J++)ft=It[J],Pt?k&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ft.width,ft.height,Z,ut,ft.data):e.texImage2D(s.TEXTURE_2D,J,Rt,ft.width,ft.height,0,Z,ut,ft.data);x.generateMipmaps=!1}else Pt?(te&&e.texStorage2D(s.TEXTURE_2D,ct,Rt,K.width,K.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,Z,ut,K.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,K.width,K.height,0,Z,ut,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pt&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Rt,It[0].width,It[0].height,K.depth);for(let J=0,it=It.length;J<it;J++)if(ft=It[J],x.format!==dn)if(Z!==null)if(Pt){if(k)if(x.layerUpdates.size>0){const _t=Vl(ft.width,ft.height,x.format,x.type);for(const pt of x.layerUpdates){const Ut=ft.data.subarray(pt*_t/ft.data.BYTES_PER_ELEMENT,(pt+1)*_t/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,pt,ft.width,ft.height,1,Z,Ut)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ft.width,ft.height,K.depth,Z,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Rt,ft.width,ft.height,K.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ft.width,ft.height,K.depth,Z,ut,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Rt,ft.width,ft.height,K.depth,0,Z,ut,ft.data)}else{Pt&&te&&e.texStorage2D(s.TEXTURE_2D,ct,Rt,It[0].width,It[0].height);for(let J=0,it=It.length;J<it;J++)ft=It[J],x.format!==dn?Z!==null?Pt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ft.width,ft.height,Z,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?k&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ft.width,ft.height,Z,ut,ft.data):e.texImage2D(s.TEXTURE_2D,J,Rt,ft.width,ft.height,0,Z,ut,ft.data)}else if(x.isDataArrayTexture)if(Pt){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Rt,K.width,K.height,K.depth),k)if(x.layerUpdates.size>0){const J=Vl(K.width,K.height,x.format,x.type);for(const it of x.layerUpdates){const _t=K.data.subarray(it*J/K.data.BYTES_PER_ELEMENT,(it+1)*J/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,K.width,K.height,1,Z,ut,_t)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Z,ut,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,K.width,K.height,K.depth,0,Z,ut,K.data);else if(x.isData3DTexture)Pt?(te&&e.texStorage3D(s.TEXTURE_3D,ct,Rt,K.width,K.height,K.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Z,ut,K.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,K.width,K.height,K.depth,0,Z,ut,K.data);else if(x.isFramebufferTexture){if(te)if(Pt)e.texStorage2D(s.TEXTURE_2D,ct,Rt,K.width,K.height);else{let J=K.width,it=K.height;for(let _t=0;_t<ct;_t++)e.texImage2D(s.TEXTURE_2D,_t,Rt,J,it,0,Z,ut,null),J>>=1,it>>=1}}else if(It.length>0){if(Pt&&te){const J=wt(It[0]);e.texStorage2D(s.TEXTURE_2D,ct,Rt,J.width,J.height)}for(let J=0,it=It.length;J<it;J++)ft=It[J],Pt?k&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Z,ut,ft):e.texImage2D(s.TEXTURE_2D,J,Rt,Z,ut,ft);x.generateMipmaps=!1}else if(Pt){if(te){const J=wt(K);e.texStorage2D(s.TEXTURE_2D,ct,Rt,J.width,J.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Z,ut,K)}else e.texImage2D(s.TEXTURE_2D,0,Rt,Z,ut,K);m(x)&&f(tt),Tt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function ot(D,x,X){if(x.image.length!==6)return;const tt=Ht(D,x),at=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+X);const Q=n.get(at);if(at.version!==Q.__version||tt===!0){e.activeTexture(s.TEXTURE0+X);const Tt=ne.getPrimaries(ne.workingColorSpace),gt=x.colorSpace===Nn?null:ne.getPrimaries(x.colorSpace),yt=x.colorSpace===Nn||Tt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Et=x.isCompressedTexture||x.image[0].isCompressedTexture,K=x.image[0]&&x.image[0].isDataTexture,Z=[];for(let it=0;it<6;it++)!Et&&!K?Z[it]=_(x.image[it],!0,i.maxCubemapSize):Z[it]=K?x.image[it].image:x.image[it],Z[it]=Qt(x,Z[it]);const ut=Z[0],Rt=a.convert(x.format,x.colorSpace),ft=a.convert(x.type),It=w(x.internalFormat,Rt,ft,x.colorSpace),Pt=x.isVideoTexture!==!0,te=Q.__version===void 0||tt===!0,k=at.dataReady;let ct=P(x,ut);Ct(s.TEXTURE_CUBE_MAP,x);let J;if(Et){Pt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,It,ut.width,ut.height);for(let it=0;it<6;it++){J=Z[it].mipmaps;for(let _t=0;_t<J.length;_t++){const pt=J[_t];x.format!==dn?Rt!==null?Pt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,pt.width,pt.height,Rt,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,pt.width,pt.height,Rt,ft,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,It,pt.width,pt.height,0,Rt,ft,pt.data)}}}else{if(J=x.mipmaps,Pt&&te){J.length>0&&ct++;const it=wt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,It,it.width,it.height)}for(let it=0;it<6;it++)if(K){Pt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Z[it].width,Z[it].height,Rt,ft,Z[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,Z[it].width,Z[it].height,0,Rt,ft,Z[it].data);for(let _t=0;_t<J.length;_t++){const Ut=J[_t].image[it].image;Pt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Ut.width,Ut.height,Rt,ft,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,It,Ut.width,Ut.height,0,Rt,ft,Ut.data)}}else{Pt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt,ft,Z[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,Rt,ft,Z[it]);for(let _t=0;_t<J.length;_t++){const pt=J[_t];Pt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Rt,ft,pt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,It,Rt,ft,pt.image[it])}}}m(x)&&f(s.TEXTURE_CUBE_MAP),Q.__version=at.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function Mt(D,x,X,tt,at,Q){const Tt=a.convert(X.format,X.colorSpace),gt=a.convert(X.type),yt=w(X.internalFormat,Tt,gt,X.colorSpace),Et=n.get(x),K=n.get(X);if(K.__renderTarget=x,!Et.__hasExternalTextures){const Z=Math.max(1,x.width>>Q),ut=Math.max(1,x.height>>Q);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,yt,Z,ut,x.depth,0,Tt,gt,null):e.texImage2D(at,Q,yt,Z,ut,0,Tt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,at,K.__webglTexture,0,Ft(x)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,at,K.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(D,x,X){if(s.bindRenderbuffer(s.RENDERBUFFER,D),x.depthBuffer){const tt=x.depthTexture,at=tt&&tt.isDepthTexture?tt.type:null,Q=y(x.stencilBuffer,at),Tt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=Ft(x);zt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Q,x.width,x.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,D)}else{const tt=x.textures;for(let at=0;at<tt.length;at++){const Q=tt[at],Tt=a.convert(Q.format,Q.colorSpace),gt=a.convert(Q.type),yt=w(Q.internalFormat,Tt,gt,Q.colorSpace),Et=Ft(x);X&&zt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,yt,x.width,x.height):zt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,yt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,yt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(D,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(x.depthTexture);tt.__renderTarget=x,(!tt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);const at=tt.__webglTexture,Q=Ft(x);if(x.depthTexture.format===Zi)zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(x.depthTexture.format===ss)zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Dt(D){const x=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){const at=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",at)};tt.addEventListener("dispose",at),x.__depthDisposeCallback=at}x.__boundDepthTexture=tt}if(D.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Lt(x.__webglFramebuffer,D)}else if(X){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=s.createRenderbuffer(),dt(x.__webglDepthbuffer[tt],D,!1);else{const at=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),dt(x.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(D,x,X){const tt=n.get(D);x!==void 0&&Mt(tt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Dt(D)}function Jt(D){const x=D.texture,X=n.get(D),tt=n.get(x);D.addEventListener("dispose",A);const at=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=x.version,r.memory.textures++),Q){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let yt=0;yt<x.mipmaps.length;yt++)X.__webglFramebuffer[gt][yt]=s.createFramebuffer()}else X.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<x.mipmaps.length;gt++)X.__webglFramebuffer[gt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let gt=0,yt=at.length;gt<yt;gt++){const Et=n.get(at[gt]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&zt(D)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const yt=at[gt];X.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);const Et=a.convert(yt.format,yt.colorSpace),K=a.convert(yt.type),Z=w(yt.internalFormat,Et,K,yt.colorSpace,D.isXRRenderTarget===!0),ut=Ft(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Z,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,x);for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)Mt(X.__webglFramebuffer[gt][yt],D,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else Mt(X.__webglFramebuffer[gt],D,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(x)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let gt=0,yt=at.length;gt<yt;gt++){const Et=at[gt],K=n.get(Et);e.bindTexture(s.TEXTURE_2D,K.__webglTexture),Ct(s.TEXTURE_2D,Et),Mt(X.__webglFramebuffer,D,Et,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),m(Et)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,tt.__webglTexture),Ct(gt,x),x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)Mt(X.__webglFramebuffer[yt],D,x,s.COLOR_ATTACHMENT0,gt,yt);else Mt(X.__webglFramebuffer,D,x,s.COLOR_ATTACHMENT0,gt,0);m(x)&&f(gt),e.unbindTexture()}D.depthBuffer&&Dt(D)}function qt(D){const x=D.textures;for(let X=0,tt=x.length;X<tt;X++){const at=x[X];if(m(at)){const Q=T(D),Tt=n.get(at).__webglTexture;e.bindTexture(Q,Tt),f(Q),e.unbindTexture()}}}const L=[],N=[];function Vt(D){if(D.samples>0){if(zt(D)===!1){const x=D.textures,X=D.width,tt=D.height;let at=s.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(D),gt=x.length>1;if(gt)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);const Et=n.get(x[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,X,tt,0,0,X,tt,at,s.NEAREST),l===!0&&(L.length=0,N.length=0,L.push(s.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(L.push(Q),N.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);const Et=n.get(x[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const x=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ft(D){return Math.min(i.maxSamples,D.samples)}function zt(D){const x=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(D){const x=r.render.frame;u.get(D)!==x&&(u.set(D,x),D.update())}function Qt(D,x){const X=D.colorSpace,tt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==ls&&X!==Nn&&(ne.getTransfer(X)===re?(tt!==dn||at!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=q,this.rebindTextures=Ot,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=zt}function b0(s,t){function e(n,i=Nn){let a;const r=ne.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===Do)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return s.BYTE;if(n===wc)return s.SHORT;if(n===Ls)return s.UNSIGNED_SHORT;if(n===Lo)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===Bn)return s.HALF_FLOAT;if(n===Tc)return s.ALPHA;if(n===Ac)return s.RGB;if(n===dn)return s.RGBA;if(n===Cc)return s.LUMINANCE;if(n===Rc)return s.LUMINANCE_ALPHA;if(n===Zi)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Pc)return s.RED;if(n===Uo)return s.RED_INTEGER;if(n===Lc)return s.RG;if(n===No)return s.RG_INTEGER;if(n===Fo)return s.RGBA_INTEGER;if(n===ga||n===_a||n===va||n===xa)if(r===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ga)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ga)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Xr||n===qr||n===jr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===$r)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Kr||n===Zr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Yr||n===Kr)return r===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Zr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jr||n===Qr||n===to||n===eo||n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Jr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===fo||n===po)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ma)return r===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===mo||n===go||n===_o)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ma)return a.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class w0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class As extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E0={type:"move"};class ur{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new As;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class C0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:T0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R0 extends cs{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=new C0,m=e.getContextAttributes();let f=null,T=null;const w=[],y=[],P=new Zt;let E=null;const A=new Je;A.viewport=new _e;const C=new Je;C.viewport=new _e;const b=[A,C],S=new w0;let I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ot=w[U];return ot===void 0&&(ot=new ur,w[U]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(U){let ot=w[U];return ot===void 0&&(ot=new ur,w[U]=ot),ot.getGripSpace()},this.getHand=function(U){let ot=w[U];return ot===void 0&&(ot=new ur,w[U]=ot),ot.getHandSpace()};function B(U){const ot=y.indexOf(U.inputSource);if(ot===-1)return;const Mt=w[ot];Mt!==void 0&&(Mt.update(U.inputSource,U.frame,c||r),Mt.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",O);for(let U=0;U<w.length;U++){const ot=y[U];ot!==null&&(y[U]=null,w[U].disconnect(ot))}I=null,$=null,_.reset(),t.setRenderTarget(f),p=null,d=null,h=null,i=null,T=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",G),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new mn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Mt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?ss:Zi,Mt=m.stencil?is:wi);const Lt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new mn(d.textureWidth,d.textureHeight,{format:dn,type:Vn,depthTexture:new jc(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(U){for(let ot=0;ot<U.removed.length;ot++){const Mt=U.removed[ot],dt=y.indexOf(Mt);dt>=0&&(y[dt]=null,w[dt].disconnect(Mt))}for(let ot=0;ot<U.added.length;ot++){const Mt=U.added[ot];let dt=y.indexOf(Mt);if(dt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=y.length){y.push(Mt),dt=Dt;break}else if(y[Dt]===null){y[Dt]=Mt,dt=Dt;break}if(dt===-1)break}const Lt=w[dt];Lt&&Lt.connect(Mt)}}const V=new Y,H=new Y;function q(U,ot,Mt){V.setFromMatrixPosition(ot.matrixWorld),H.setFromMatrixPosition(Mt.matrixWorld);const dt=V.distanceTo(H),Lt=ot.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Ot=Lt[14]/(Lt[10]-1),Jt=Lt[14]/(Lt[10]+1),qt=(Lt[9]+1)/Lt[5],L=(Lt[9]-1)/Lt[5],N=(Lt[8]-1)/Lt[0],Vt=(Dt[8]+1)/Dt[0],Ft=Ot*N,zt=Ot*Vt,bt=dt/(-N+Vt),Qt=bt*-N;if(ot.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Qt),U.translateZ(bt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Lt[10]===-1)U.projectionMatrix.copy(ot.projectionMatrix),U.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const wt=Ot+bt,D=Jt+bt,x=Ft-Qt,X=zt+(dt-Qt),tt=qt*Jt/D*wt,at=L*Jt/D*wt;U.projectionMatrix.makePerspective(x,X,tt,at,wt,D),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function rt(U,ot){ot===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ot.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let ot=U.near,Mt=U.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),S.near=C.near=A.near=ot,S.far=C.far=A.far=Mt,(I!==S.near||$!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,$=S.far),A.layers.mask=U.layers.mask|2,C.layers.mask=U.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const dt=U.parent,Lt=S.cameras;rt(S,dt);for(let Dt=0;Dt<Lt.length;Dt++)rt(Lt[Dt],dt);Lt.length===2?q(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),st(U,S,dt)};function st(U,ot,Mt){Mt===null?U.matrix.copy(ot.matrixWorld):(U.matrix.copy(Mt.matrixWorld),U.matrix.invert(),U.matrix.multiply(ot.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ot.projectionMatrix),U.projectionMatrixInverse.copy(ot.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ds*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let lt=null;function Ct(U,ot){if(u=ot.getViewerPose(c||r),g=ot,u!==null){const Mt=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let dt=!1;Mt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let Dt=0;Dt<Mt.length;Dt++){const Ot=Mt[Dt];let Jt=null;if(p!==null)Jt=p.getViewport(Ot);else{const L=h.getViewSubImage(d,Ot);Jt=L.viewport,Dt===0&&(t.setRenderTargetTextures(T,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(T))}let qt=b[Dt];qt===void 0&&(qt=new Je,qt.layers.enable(Dt),qt.viewport=new _e,b[Dt]=qt),qt.matrix.fromArray(Ot.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Ot.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Dt===0&&(S.matrix.copy(qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(qt)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Dt=h.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let Mt=0;Mt<w.length;Mt++){const dt=y[Mt],Lt=w[Mt];dt!==null&&Lt!==void 0&&Lt.update(dt,ot,c||r)}lt&&lt(U,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Ht=new Xc;Ht.setAnimationLoop(Ct),this.setAnimationLoop=function(U){lt=U},this.dispose=function(){}}}const pi=new Sn,P0=new pe;function L0(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Gc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,T,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),h(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),_(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ge&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ge&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=t.get(f),w=T.envMap,y=T.envMapRotation;w&&(m.envMap.value=w,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(pi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function D0(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,w){const y=w.program;n.uniformBlockBinding(T,y)}function c(T,w){let y=i[T.id];y===void 0&&(g(T),y=u(T),i[T.id]=y,T.addEventListener("dispose",m));const P=w.program;n.updateUBOMapping(T,P);const E=t.render.frame;a[T.id]!==E&&(d(T),a[T.id]=E)}function u(T){const w=h();T.__bindingPointIndex=w;const y=s.createBuffer(),P=T.__size,E=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function h(){for(let T=0;T<o;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const w=i[T.id],y=T.uniforms,P=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,A=y.length;E<A;E++){const C=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,S=C.length;b<S;b++){const I=C[b];if(p(I,E,b,P)===!0){const $=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let O=0;O<B.length;O++){const V=B[O],H=_(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,$+G,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,G),G+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,w,y,P){const E=T.value,A=w+"_"+y;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(T){const w=T.uniforms;let y=0;const P=16;for(let A=0,C=w.length;A<C;A++){const b=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,I=b.length;S<I;S++){const $=b[S],B=Array.isArray($.value)?$.value:[$.value];for(let G=0,O=B.length;G<O;G++){const V=B[G],H=_(V),q=y%P,rt=q%H.boundary,st=q+rt;y+=rt,st!==0&&P-st<H.storage&&(y+=P-st),$.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=H.storage}}}const E=y%P;return E>0&&(y+=P-E),T.__size=y,T.__cache={},this}function _(T){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function m(T){const w=T.target;w.removeEventListener("dispose",m);const y=r.indexOf(w.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete a[w.id]}function f(){for(const T in i)s.deleteBuffer(i[T]);r=[],i={},a={}}return{bind:l,update:c,dispose:f}}class I0{constructor(t={}){const{canvas:e=yu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const T=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=zn,this.toneMappingExposure=1;const y=this;let P=!1,E=0,A=0,C=null,b=-1,S=null;const I=new _e,$=new _e;let B=null;const G=new Kt(0);let O=0,V=e.width,H=e.height,q=1,rt=null,st=null;const lt=new _e(0,0,V,H),Ct=new _e(0,0,V,H);let Ht=!1;const U=new $c;let ot=!1,Mt=!1;const dt=new pe,Lt=new pe,Dt=new Y,Ot=new _e,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function L(){return C===null?q:1}let N=n;function Vt(R,W){return e.getContext(R,W)}try{const R={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ro}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){const W="webgl2";if(N=Vt(W,R),N===null)throw Vt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ft,zt,bt,Qt,wt,D,x,X,tt,at,Q,Tt,gt,yt,Et,K,Z,ut,Rt,ft,It,Pt,te,k;function ct(){Ft=new kp(N),Ft.init(),Pt=new b0(N,Ft),zt=new Dp(N,Ft,t,Pt),bt=new M0(N,Ft),zt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Qt=new Hp(N),wt=new a0,D=new S0(N,Ft,bt,wt,zt,Pt,Qt),x=new Up(y),X=new Op(y),tt=new qu(N),te=new Pp(N,tt),at=new zp(N,tt,Qt,te),Q=new Vp(N,at,tt,Qt),Rt=new Gp(N,zt,D),K=new Ip(wt),Tt=new s0(y,x,X,Ft,zt,te,K),gt=new L0(y,wt),yt=new o0,Et=new f0(Ft),ut=new Rp(y,x,X,bt,Q,p,l),Z=new v0(y,Q,zt),k=new D0(N,Qt,zt,bt),ft=new Lp(N,Ft,Qt),It=new Bp(N,Ft,Qt),Qt.programs=Tt.programs,y.capabilities=zt,y.extensions=Ft,y.properties=wt,y.renderLists=yt,y.shadowMap=Z,y.state=bt,y.info=Qt}ct();const J=new R0(y,N);this.xr=J,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(V,H,!1))},this.getSize=function(R){return R.set(V,H)},this.setSize=function(R,W,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,H=W,e.width=Math.floor(R*q),e.height=Math.floor(W*q),j===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(V*q,H*q).floor()},this.setDrawingBufferSize=function(R,W,j){V=R,H=W,q=j,e.width=Math.floor(R*j),e.height=Math.floor(W*j),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,W,j,v){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,W,j,v),bt.viewport(I.copy(lt).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,W,j,v){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,W,j,v),bt.scissor($.copy(Ct).multiplyScalar(q).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(R){bt.setScissorTest(Ht=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(R=!0,W=!0,j=!0){let v=0;if(R){let M=!1;if(C!==null){const F=C.texture.format;M=F===Fo||F===No||F===Uo}if(M){const F=C.texture.type,z=F===Vn||F===wi||F===Ls||F===is||F===Do||F===Io,et=ut.getClearColor(),nt=ut.getClearAlpha(),xt=et.r,At=et.g,St=et.b;z?(g[0]=xt,g[1]=At,g[2]=St,g[3]=nt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=xt,_[1]=At,_[2]=St,_[3]=nt,N.clearBufferiv(N.COLOR,0,_))}else v|=N.COLOR_BUFFER_BIT}W&&(v|=N.DEPTH_BUFFER_BIT),j&&(v|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),yt.dispose(),Et.dispose(),wt.dispose(),x.dispose(),X.dispose(),Q.dispose(),te.dispose(),k.dispose(),Tt.dispose(),J.dispose(),J.removeEventListener("sessionstart",je),J.removeEventListener("sessionend",le),Be.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=Qt.autoReset,W=Z.enabled,j=Z.autoUpdate,v=Z.needsUpdate,M=Z.type;ct(),Qt.autoReset=R,Z.enabled=W,Z.autoUpdate=j,Z.needsUpdate=v,Z.type=M}function pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ut(R){const W=R.target;W.removeEventListener("dispose",Ut),se(W)}function se(R){de(R),wt.remove(R)}function de(R){const W=wt.get(R).programs;W!==void 0&&(W.forEach(function(j){Tt.releaseProgram(j)}),R.isShaderMaterial&&Tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,j,v,M,F){W===null&&(W=Jt);const z=M.isMesh&&M.matrixWorld.determinant()<0,et=Bs(R,W,j,v,M);bt.setMaterial(v,z);let nt=j.index,xt=1;if(v.wireframe===!0){if(nt=at.getWireframeAttribute(j),nt===void 0)return;xt=2}const At=j.drawRange,St=j.attributes.position;let kt=At.start*xt,Gt=(At.start+At.count)*xt;F!==null&&(kt=Math.max(kt,F.start*xt),Gt=Math.min(Gt,(F.start+F.count)*xt)),nt!==null?(kt=Math.max(kt,0),Gt=Math.min(Gt,nt.count)):St!=null&&(kt=Math.max(kt,0),Gt=Math.min(Gt,St.count));const jt=Gt-kt;if(jt<0||jt===1/0)return;te.setup(M,v,et,j,nt);let Yt,Nt=ft;if(nt!==null&&(Yt=tt.get(nt),Nt=It,Nt.setIndex(Yt)),M.isMesh)v.wireframe===!0?(bt.setLineWidth(v.wireframeLinewidth*L()),Nt.setMode(N.LINES)):Nt.setMode(N.TRIANGLES);else if(M.isLine){let ht=v.linewidth;ht===void 0&&(ht=1),bt.setLineWidth(ht*L()),M.isLineSegments?Nt.setMode(N.LINES):M.isLineLoop?Nt.setMode(N.LINE_LOOP):Nt.setMode(N.LINE_STRIP)}else M.isPoints?Nt.setMode(N.POINTS):M.isSprite&&Nt.setMode(N.TRIANGLES);if(M.isBatchedMesh)if(M._multiDrawInstances!==null)Nt.renderMultiDrawInstances(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount,M._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Nt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{const ht=M._multiDrawStarts,ce=M._multiDrawCounts,ee=M._multiDrawCount,ge=nt?tt.get(nt).bytesPerElement:1,ue=wt.get(v).currentProgram.getUniforms();for(let be=0;be<ee;be++)ue.setValue(N,"_gl_DrawID",be),Nt.render(ht[be]/ge,ce[be])}else if(M.isInstancedMesh)Nt.renderInstances(kt,jt,M.count);else if(j.isInstancedBufferGeometry){const ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ce=Math.min(j.instanceCount,ht);Nt.renderInstances(kt,jt,ce)}else Nt.render(kt,jt)};function Wt(R,W,j){R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=Ge,R.needsUpdate=!0,Wn(R,W,j),R.side=oi,R.needsUpdate=!0,Wn(R,W,j),R.side=Un):Wn(R,W,j)}this.compile=function(R,W,j=null){j===null&&(j=R),f=Et.get(j),f.init(W),w.push(f),j.traverseVisible(function(M){M.isLight&&M.layers.test(W.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),R!==j&&R.traverseVisible(function(M){M.isLight&&M.layers.test(W.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),f.setupLights();const v=new Set;return R.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;const F=M.material;if(F)if(Array.isArray(F))for(let z=0;z<F.length;z++){const et=F[z];Wt(et,j,M),v.add(et)}else Wt(F,j,M),v.add(F)}),w.pop(),f=null,v},this.compileAsync=function(R,W,j=null){const v=this.compile(R,W,j);return new Promise(M=>{function F(){if(v.forEach(function(z){wt.get(z).currentProgram.isReady()&&v.delete(z)}),v.size===0){M(R);return}setTimeout(F,10)}Ft.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let me=null;function Se(R){me&&me(R)}function je(){Be.stop()}function le(){Be.start()}const Be=new Xc;Be.setAnimationLoop(Se),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(R){me=R,J.setAnimationLoop(R),R===null?Be.stop():Be.start()},J.addEventListener("sessionstart",je),J.addEventListener("sessionend",le),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,W,C),f=Et.get(R,w.length),f.init(W),w.push(f),Lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U.setFromProjectionMatrix(Lt),Mt=this.localClippingEnabled,ot=K.init(this.clippingPlanes,Mt),m=yt.get(R,T.length),m.init(),T.push(m),J.enabled===!0&&J.isPresenting===!0){const F=y.xr.getDepthSensingMesh();F!==null&&gn(F,W,-1/0,y.sortObjects)}gn(R,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,st),qt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,qt&&ut.addToRenderList(m,R),this.info.render.frame++,ot===!0&&K.beginShadows();const j=f.state.shadowsArray;Z.render(j,R,W),ot===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const v=m.opaque,M=m.transmissive;if(f.setupLights(),W.isArrayCamera){const F=W.cameras;if(M.length>0)for(let z=0,et=F.length;z<et;z++){const nt=F[z];He(v,M,R,nt)}qt&&ut.render(R);for(let z=0,et=F.length;z<et;z++){const nt=F[z];en(m,R,nt,nt.viewport)}}else M.length>0&&He(v,M,R,W),qt&&ut.render(R),en(m,R,W);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,W),te.resetDefaultState(),b=-1,S=null,w.pop(),w.length>0?(f=w[w.length-1],ot===!0&&K.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function gn(R,W,j,v){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||U.intersectsSprite(R)){v&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);const z=Q.update(R),et=R.material;et.visible&&m.push(R,z,et,j,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||U.intersectsObject(R))){const z=Q.update(R),et=R.material;if(v&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Ot.copy(z.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(et)){const nt=z.groups;for(let xt=0,At=nt.length;xt<At;xt++){const St=nt[xt],kt=et[St.materialIndex];kt&&kt.visible&&m.push(R,z,kt,j,Ot.z,St)}}else et.visible&&m.push(R,z,et,j,Ot.z,null)}}const F=R.children;for(let z=0,et=F.length;z<et;z++)gn(F[z],W,j,v)}function en(R,W,j,v){const M=R.opaque,F=R.transmissive,z=R.transparent;f.setupLightsView(j),ot===!0&&K.setGlobalState(y.clippingPlanes,j),v&&bt.viewport(I.copy(v)),M.length>0&&Ye(M,W,j),F.length>0&&Ye(F,W,j),z.length>0&&Ye(z,W,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function He(R,W,j,v){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[v.id]===void 0&&(f.state.transmissionRenderTarget[v.id]=new mn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Bn:Vn,minFilter:ri,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const F=f.state.transmissionRenderTarget[v.id],z=v.viewport||I;F.setSize(z.z,z.w);const et=y.getRenderTarget();y.setRenderTarget(F),y.getClearColor(G),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),qt&&ut.render(j);const nt=y.toneMapping;y.toneMapping=zn;const xt=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),f.setupLightsView(v),ot===!0&&K.setGlobalState(y.clippingPlanes,v),Ye(R,j,v),D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let St=0,kt=W.length;St<kt;St++){const Gt=W[St],jt=Gt.object,Yt=Gt.geometry,Nt=Gt.material,ht=Gt.group;if(Nt.side===Un&&jt.layers.test(v.layers)){const ce=Nt.side;Nt.side=Ge,Nt.needsUpdate=!0,_n(jt,j,v,Yt,Nt,ht),Nt.side=ce,Nt.needsUpdate=!0,At=!0}}At===!0&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F))}y.setRenderTarget(et),y.setClearColor(G,O),xt!==void 0&&(v.viewport=xt),y.toneMapping=nt}function Ye(R,W,j){const v=W.isScene===!0?W.overrideMaterial:null;for(let M=0,F=R.length;M<F;M++){const z=R[M],et=z.object,nt=z.geometry,xt=v===null?z.material:v,At=z.group;et.layers.test(j.layers)&&_n(et,W,j,nt,xt,At)}}function _n(R,W,j,v,M,F){R.onBeforeRender(y,W,j,v,M,F),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),M.onBeforeRender(y,W,j,v,R,F),M.transparent===!0&&M.side===Un&&M.forceSinglePass===!1?(M.side=Ge,M.needsUpdate=!0,y.renderBufferDirect(j,W,v,M,R,F),M.side=oi,M.needsUpdate=!0,y.renderBufferDirect(j,W,v,M,R,F),M.side=Un):y.renderBufferDirect(j,W,v,M,R,F),R.onAfterRender(y,W,j,v,M,F)}function Wn(R,W,j){W.isScene!==!0&&(W=Jt);const v=wt.get(R),M=f.state.lights,F=f.state.shadowsArray,z=M.state.version,et=Tt.getParameters(R,M.state,F,W,j),nt=Tt.getProgramCacheKey(et);let xt=v.programs;v.environment=R.isMeshStandardMaterial?W.environment:null,v.fog=W.fog,v.envMap=(R.isMeshStandardMaterial?X:x).get(R.envMap||v.environment),v.envMapRotation=v.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,xt===void 0&&(R.addEventListener("dispose",Ut),xt=new Map,v.programs=xt);let At=xt.get(nt);if(At!==void 0){if(v.currentProgram===At&&v.lightsStateVersion===z)return zs(R,et),At}else et.uniforms=Tt.getUniforms(R),R.onBeforeCompile(et,y),At=Tt.acquireProgram(et,nt),xt.set(nt,At),v.uniforms=et.uniforms;const St=v.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(St.clippingPlanes=K.uniform),zs(R,et),v.needsLights=Hs(R),v.lightsStateVersion=z,v.needsLights&&(St.ambientLightColor.value=M.state.ambient,St.lightProbe.value=M.state.probe,St.directionalLights.value=M.state.directional,St.directionalLightShadows.value=M.state.directionalShadow,St.spotLights.value=M.state.spot,St.spotLightShadows.value=M.state.spotShadow,St.rectAreaLights.value=M.state.rectArea,St.ltc_1.value=M.state.rectAreaLTC1,St.ltc_2.value=M.state.rectAreaLTC2,St.pointLights.value=M.state.point,St.pointLightShadows.value=M.state.pointShadow,St.hemisphereLights.value=M.state.hemi,St.directionalShadowMap.value=M.state.directionalShadowMap,St.directionalShadowMatrix.value=M.state.directionalShadowMatrix,St.spotShadowMap.value=M.state.spotShadowMap,St.spotLightMatrix.value=M.state.spotLightMatrix,St.spotLightMap.value=M.state.spotLightMap,St.pointShadowMap.value=M.state.pointShadowMap,St.pointShadowMatrix.value=M.state.pointShadowMatrix),v.currentProgram=At,v.uniformsList=null,At}function $n(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=ya.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function zs(R,W){const j=wt.get(R);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Bs(R,W,j,v,M){W.isScene!==!0&&(W=Jt),D.resetTextureUnits();const F=W.fog,z=v.isMeshStandardMaterial?W.environment:null,et=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ls,nt=(v.isMeshStandardMaterial?X:x).get(v.envMap||z),xt=v.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,At=!!j.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),St=!!j.morphAttributes.position,kt=!!j.morphAttributes.normal,Gt=!!j.morphAttributes.color;let jt=zn;v.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(jt=y.toneMapping);const Yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Nt=Yt!==void 0?Yt.length:0,ht=wt.get(v),ce=f.state.lights;if(ot===!0&&(Mt===!0||R!==S)){const Re=R===S&&v.id===b;K.setState(v,R,Re)}let ee=!1;v.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==ce.state.version||ht.outputColorSpace!==et||M.isBatchedMesh&&ht.batching===!1||!M.isBatchedMesh&&ht.batching===!0||M.isBatchedMesh&&ht.batchingColor===!0&&M.colorTexture===null||M.isBatchedMesh&&ht.batchingColor===!1&&M.colorTexture!==null||M.isInstancedMesh&&ht.instancing===!1||!M.isInstancedMesh&&ht.instancing===!0||M.isSkinnedMesh&&ht.skinning===!1||!M.isSkinnedMesh&&ht.skinning===!0||M.isInstancedMesh&&ht.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&ht.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&ht.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&ht.instancingMorph===!1&&M.morphTexture!==null||ht.envMap!==nt||v.fog===!0&&ht.fog!==F||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==K.numPlanes||ht.numIntersection!==K.numIntersection)||ht.vertexAlphas!==xt||ht.vertexTangents!==At||ht.morphTargets!==St||ht.morphNormals!==kt||ht.morphColors!==Gt||ht.toneMapping!==jt||ht.morphTargetsCount!==Nt)&&(ee=!0):(ee=!0,ht.__version=v.version);let ge=ht.currentProgram;ee===!0&&(ge=Wn(v,W,M));let ue=!1,be=!1,bn=!1;const ae=ge.getUniforms(),We=ht.uniforms;if(bt.useProgram(ge.program)&&(ue=!0,be=!0,bn=!0),v.id!==b&&(b=v.id,be=!0),ue||S!==R){bt.buffers.depth.getReversed()?(dt.copy(R.projectionMatrix),bu(dt),wu(dt),ae.setValue(N,"projectionMatrix",dt)):ae.setValue(N,"projectionMatrix",R.projectionMatrix),ae.setValue(N,"viewMatrix",R.matrixWorldInverse);const nn=ae.map.cameraPosition;nn!==void 0&&nn.setValue(N,Dt.setFromMatrixPosition(R.matrixWorld)),zt.logarithmicDepthBuffer&&ae.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&ae.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,be=!0,bn=!0)}if(M.isSkinnedMesh){ae.setOptional(N,M,"bindMatrix"),ae.setOptional(N,M,"bindMatrixInverse");const Re=M.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ae.setValue(N,"boneTexture",Re.boneTexture,D))}M.isBatchedMesh&&(ae.setOptional(N,M,"batchingTexture"),ae.setValue(N,"batchingTexture",M._matricesTexture,D),ae.setOptional(N,M,"batchingIdTexture"),ae.setValue(N,"batchingIdTexture",M._indirectTexture,D),ae.setOptional(N,M,"batchingColorTexture"),M._colorsTexture!==null&&ae.setValue(N,"batchingColorTexture",M._colorsTexture,D));const wn=j.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Rt.update(M,j,ge),(be||ht.receiveShadow!==M.receiveShadow)&&(ht.receiveShadow=M.receiveShadow,ae.setValue(N,"receiveShadow",M.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(We.envMap.value=nt,We.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&W.environment!==null&&(We.envMapIntensity.value=W.environmentIntensity),be&&(ae.setValue(N,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&fs(We,bn),F&&v.fog===!0&&gt.refreshFogUniforms(We,F),gt.refreshMaterialUniforms(We,v,q,H,f.state.transmissionRenderTarget[R.id]),ya.upload(N,$n(ht),We,D)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(ya.upload(N,$n(ht),We,D),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&ae.setValue(N,"center",M.center),ae.setValue(N,"modelViewMatrix",M.modelViewMatrix),ae.setValue(N,"normalMatrix",M.normalMatrix),ae.setValue(N,"modelMatrix",M.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){const Re=v.uniformsGroups;for(let nn=0,sn=Re.length;nn<sn;nn++){const Ei=Re[nn];k.update(Ei,ge),k.bind(Ei,ge)}}return ge}function fs(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Hs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,j){wt.get(R.texture).__webglTexture=W,wt.get(R.depthTexture).__webglTexture=j;const v=wt.get(R);v.__hasExternalTextures=!0,v.__autoAllocateDepthBuffer=j===void 0,v.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),v.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const j=wt.get(R);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,j=0){C=R,E=W,A=j;let v=!0,M=null,F=!1,z=!1;if(R){const nt=wt.get(R);if(nt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),v=!1;else if(nt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(nt.__hasExternalTextures)D.rebindTextures(R,wt.get(R.texture).__webglTexture,wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const St=R.depthTexture;if(nt.__boundDepthTexture!==St){if(St!==null&&wt.has(St)&&(R.width!==St.image.width||R.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const xt=R.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(z=!0);const At=wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(At[W])?M=At[W][j]:M=At[W],F=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?M=wt.get(R).__webglMultisampledFramebuffer:Array.isArray(At)?M=At[j]:M=At,I.copy(R.viewport),$.copy(R.scissor),B=R.scissorTest}else I.copy(lt).multiplyScalar(q).floor(),$.copy(Ct).multiplyScalar(q).floor(),B=Ht;if(bt.bindFramebuffer(N.FRAMEBUFFER,M)&&v&&bt.drawBuffers(R,M),bt.viewport(I),bt.scissor($),bt.setScissorTest(B),F){const nt=wt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,nt.__webglTexture,j)}else if(z){const nt=wt.get(R.texture),xt=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,nt.__webglTexture,j||0,xt)}b=-1},this.readRenderTargetPixels=function(R,W,j,v,M,F,z){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&z!==void 0&&(et=et[z]),et){bt.bindFramebuffer(N.FRAMEBUFFER,et);try{const nt=R.texture,xt=nt.format,At=nt.type;if(!zt.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-v&&j>=0&&j<=R.height-M&&N.readPixels(W,j,v,M,Pt.convert(xt),Pt.convert(At),F)}finally{const nt=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,W,j,v,M,F,z){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&z!==void 0&&(et=et[z]),et){const nt=R.texture,xt=nt.format,At=nt.type;if(!zt.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-v&&j>=0&&j<=R.height-M){bt.bindFramebuffer(N.FRAMEBUFFER,et);const St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,F.byteLength,N.STREAM_READ),N.readPixels(W,j,v,M,Pt.convert(xt),Pt.convert(At),0);const kt=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,kt);const Gt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Su(N,Gt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,F),N.deleteBuffer(St),N.deleteSync(Gt),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,j=0){R.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const v=Math.pow(2,-j),M=Math.floor(R.image.width*v),F=Math.floor(R.image.height*v),z=W!==null?W.x:0,et=W!==null?W.y:0;D.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,z,et,M,F),bt.unbindTexture()},this.copyTextureToTexture=function(R,W,j=null,v=null,M=0){R.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),v=arguments[0]||null,R=arguments[1],W=arguments[2],M=arguments[3]||0,j=null);let F,z,et,nt,xt,At,St,kt,Gt;const jt=R.isCompressedTexture?R.mipmaps[M]:R.image;j!==null?(F=j.max.x-j.min.x,z=j.max.y-j.min.y,et=j.isBox3?j.max.z-j.min.z:1,nt=j.min.x,xt=j.min.y,At=j.isBox3?j.min.z:0):(F=jt.width,z=jt.height,et=jt.depth||1,nt=0,xt=0,At=0),v!==null?(St=v.x,kt=v.y,Gt=v.z):(St=0,kt=0,Gt=0);const Yt=Pt.convert(W.format),Nt=Pt.convert(W.type);let ht;W.isData3DTexture?(D.setTexture3D(W,0),ht=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),ht=N.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=N.getParameter(N.UNPACK_ROW_LENGTH),ee=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ge=N.getParameter(N.UNPACK_SKIP_PIXELS),ue=N.getParameter(N.UNPACK_SKIP_ROWS),be=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,jt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,nt),N.pixelStorei(N.UNPACK_SKIP_ROWS,xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,At);const bn=R.isDataArrayTexture||R.isData3DTexture,ae=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const We=wt.get(R),wn=wt.get(W),Re=wt.get(We.__renderTarget),nn=wt.get(wn.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,Re.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let sn=0;sn<et;sn++)bn&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(R).__webglTexture,M,At+sn),R.isDepthTexture?(ae&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,M,Gt+sn),N.blitFramebuffer(nt,xt,F,z,St,kt,F,z,N.DEPTH_BUFFER_BIT,N.NEAREST)):ae?N.copyTexSubImage3D(ht,M,St,kt,Gt+sn,nt,xt,F,z):N.copyTexSubImage2D(ht,M,St,kt,Gt+sn,nt,xt,F,z);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ae?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(ht,M,St,kt,Gt,F,z,et,Yt,Nt,jt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(ht,M,St,kt,Gt,F,z,et,Yt,jt.data):N.texSubImage3D(ht,M,St,kt,Gt,F,z,et,Yt,Nt,jt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,M,St,kt,F,z,Yt,Nt,jt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,M,St,kt,jt.width,jt.height,Yt,jt.data):N.texSubImage2D(N.TEXTURE_2D,M,St,kt,F,z,Yt,Nt,jt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,ue),N.pixelStorei(N.UNPACK_SKIP_IMAGES,be),M===0&&W.generateMipmaps&&N.generateMipmap(ht),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,W,j=null,v=null,M=0){return R.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,v=arguments[1]||null,R=arguments[2],W=arguments[3],M=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,j,v,M)},this.initRenderTarget=function(R){wt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,bt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class U0 extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class dr extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class N0 extends Fs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wl=new pe,xo=new Oc,ca=new Na,ha=new Y;class Qc extends Ve{constructor(t=new tn,e=new N0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=a,t.ray.intersectsSphere(ca)===!1)return;Wl.copy(i).invert(),xo.copy(t.ray).applyMatrix4(Wl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);ha.fromBufferAttribute(h,m),$l(ha,m,l,i,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,_=p;g<_;g++)ha.fromBufferAttribute(h,g),$l(ha,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function $l(s,t,e,n,i,a,r){const o=xo.distanceSqToPoint(s);if(o<e){const l=new Y;xo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class F0 extends ze{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class O0 extends Te{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class k0 extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class th{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);const Mo={serif:{family:'"Cormorant Garamond", "Bodoni Moda", "Bodoni 72", Georgia, serif',weight:500,em:.72},mono:{family:'"IBM Plex Mono", "JetBrains Mono", Consolas, monospace',weight:400,em:.56},brand:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:500,em:.56},brandText:{family:'"Roboto", "Helvetica Neue", Arial, sans-serif',weight:400,em:.62},bold:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:700,em:.56}},yo=".,:;!*+=%$&08QgZS2a@#",z0=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúüñÁÉÍÓÚÜÑçÇàèìòù0123456789.,;:¡!¿?«»"'()-—–…·|/*`;class B0{constructor(t,{size:e=2048,cell:n=96}={}){this.size=e,this.cell=n,this.cols=Math.floor(e/n),this.rows=this.cols,this.capacity=this.cols*this.rows,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=e,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.ctx.clearRect(0,0,e,e),this.map=new Map,this.advance=new Float32Array(this.capacity),this.ink=new Float32Array(this.capacity),this.kindOf=[],this.charOf=[],this.next=0,this.dirty=!1,this.texture=new F0(this.canvas),this.texture.generateMipmaps=!0,this.texture.minFilter=ri,this.texture.magFilter=un,this.texture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.texture.colorSpace=Nn;for(const i of["serif","mono"])for(const a of z0)this.slot(a,i);for(const i of yo)this.slot(i,"mono");this.fallback={serif:this.slot("·","serif"),mono:this.slot("·","mono")},this.flush()}slot(t,e="serif"){const n=e+t,i=this.map.get(n);if(i!==void 0)return i;if(this.next>=this.capacity)return this.fallback?this.fallback[e]??this.fallback.mono:0;const a=this.next++;return this.kindOf[a]=e,this.charOf[a]=t,this._draw(a,t,e),this.map.set(n,a),this.dirty=!0,a}_draw(t,e,n){const{ctx:i,cell:a}=this,r=Mo[n],o=Math.round(a*r.em),l=t%this.cols*a,c=Math.floor(t/this.cols)*a;i.save(),i.clearRect(l,c,a,a),i.beginPath(),i.rect(l+1,c+1,a-2,a-2),i.clip(),i.font=`${r.weight} ${o}px ${r.family}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillStyle="#ffffff",i.fillText(e,l+a/2,c+a*.7),i.restore();const u=i.getImageData(l,c,a,a).data;let h=0;for(let d=3;d<u.length;d+=4)h+=u[d];this.ink[t]=h/(255*a*a),i.font=`${r.weight} ${o}px ${r.family}`,this.advance[t]=Math.max(.18,i.measureText(e).width/a)}async setBrandFont(t){if(!t)return!1;try{const e=new FontFace("Marca FLAT",`url(${t})`);await e.load(),document.fonts.add(e);for(let n=0;n<this.next;n++)(this.kindOf[n]==="brand"||this.kindOf[n]==="bold")&&this._draw(n,this.charOf[n],this.kindOf[n]);return this.dirty=!0,!0}catch(e){return console.warn("[atlas] no pude cargar la tipografía de marca",e),!1}}adv(t){return this.advance[t]}flush(){this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1)}}async function H0(){if(!document.fonts)return;const s=[`${Mo.serif.weight} 64px "Cormorant Garamond"`,`${Mo.mono.weight} 64px "IBM Plex Mono"`,'500 64px "Geist Mono"','700 64px "Geist Mono"','400 64px "Roboto"'];try{await Promise.race([Promise.all(s.map(t=>document.fonts.load(t,"AaÁñ¿"))),new Promise(t=>setTimeout(t,4e3))])}catch(t){console.warn("[atlas] fuentes no cargadas, uso las del sistema",t)}}const G0=`
  attribute vec4 iPosRot;
  attribute vec4 iData;
  attribute vec4 iMeta;

  uniform float uTime;
  uniform float uRms;
  uniform float uFreq;
  uniform float uCols;
  uniform float uRows;
  uniform float uCell;        // lado de celda / lado del atlas (las celdas no tienen por qué llenar la textura)
  uniform float uFreshness;
  uniform vec3  uBase;
  uniform vec3  uSecond;
  uniform vec3  uAccent;
  uniform float uGlitch;      // 0..1 intensidad de la ráfaga de glitch en curso
  uniform float uGlitchSeed;  // cambia cada pocos frames durante la ráfaga
  uniform float uSlots;       // glifos usados en el atlas (para sustituciones)

  varying vec2  vUv;
  varying vec3  vColor;
  varying float vAlpha;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  void main() {
    vAlpha = iData.y;
    if (vAlpha < 0.002) {               // glifo dormido: fuera del clip, coste ~0
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    float age   = max(uTime - iMeta.x, 0.0);
    float seed  = iMeta.y;
    float born  = iMeta.w;                       // intensidad de la voz al nacer
    float fresh = exp(-age * uFreshness);        // "recién nacida" (~2-3 s)
    float pop   = exp(-age * 7.0);               // destello de nacimiento

    // Escala: pop de nacimiento + amplitud en vivo sobre las recientes + respiración global mínima
    float size = iData.x * (1.0 + pop * (0.25 + 1.1 * born) + uRms * fresh * 0.95 + uRms * 0.035);

    vec3 pos = iPosRot.xyz;

    // Temblor (jitter): ruido escalonado cuya cadencia sigue el tono de la voz
    float steps = floor(uTime * (18.0 + clamp(uFreq, 0.0, 900.0) * 0.03));
    vec2 jit = vec2(hash(seed * 91.7 + steps), hash(seed * 37.3 + steps * 1.37 + 11.0)) - 0.5;
    pos.xy += jit * uRms * (fresh * 16.0 + 1.0);

    // Eje Z: la voz empuja las letras recién nacidas hacia el público
    pos.z += uRms * fresh * 190.0 * (0.35 + seed) + pop * born * 70.0;

    // Glitch azaroso: bandas horizontales que se desplazan y letras que se sustituyen
    float slot = iData.z;
    float glitchHit = 0.0;
    if (uGlitch > 0.001) {
      float band = floor(pos.y / (14.0 + 40.0 * hash(uGlitchSeed)));
      float hb = hash(band * 13.17 + uGlitchSeed * 7.1);
      if (hb < uGlitch * 0.45) {
        glitchHit = 1.0;
        pos.x += (hash(band + uGlitchSeed) - 0.5) * 420.0 * uGlitch;
        pos.z += (hash(band * 3.1 + uGlitchSeed) - 0.5) * 120.0 * uGlitch;
      }
      if (hash(seed * 51.3 + uGlitchSeed) < uGlitch * 0.22) {
        slot = mod(slot + floor(hash(seed + uGlitchSeed * 3.3) * 23.0) + 1.0, max(uSlots, 1.0));
      }
    }

    float r = iPosRot.w;
    vec2 q = position.xy * size;
    q = mat2(cos(r), sin(r), -sin(r), cos(r)) * q;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos + vec3(q, 0.0), 1.0);

    float col = mod(slot, uCols);
    float row = floor(slot / uCols);
    vUv = vec2((col + uv.x) * uCell, 1.0 - (row + 1.0 - uv.y) * uCell);

    vec3 c = mix(uBase, uSecond, clamp(iData.w, 0.0, 1.0));
    c = mix(c, uAccent, iMeta.z);
    // Las letras recién nacidas arden un instante (sólo ellas superan el umbral del bloom)
    vColor = c * (1.0 + pop * (0.6 + 1.6 * born) + uRms * fresh * 0.7);
    // banda glitcheada: separación de canales (rojo/cian) y sobreexposición puntual
    vColor = mix(vColor, uAccent * 1.5 + vec3(0.04), glitchHit * 0.75); // banda glitcheada: color de acento del manual
  }
`,V0=`
  uniform sampler2D uAtlas;
  uniform float uGlobalAlpha;
  varying vec2  vUv;
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float a = texture2D(uAtlas, vUv).a * vAlpha * uGlobalAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * a, a);   // premultiplicado → mezcla aditiva ONE/ONE
  }
`,W0={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.055},uAberration:{value:.0022},uGlitch:{value:0},uGlitchSeed:{value:0},uResolution:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrain;
    uniform float uAberration;
    uniform float uGlitch;
    uniform float uGlitchSeed;
    varying vec2 vUv;

    float rand(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 uv = vUv;
      // desgarro horizontal durante las ráfagas de glitch
      if (uGlitch > 0.001) {
        float row = floor(uv.y * (24.0 + 60.0 * rand(vec2(uGlitchSeed, 1.7))));
        float h = rand(vec2(row, uGlitchSeed));
        if (h < uGlitch * 0.35) uv.x += (rand(vec2(row * 1.3, uGlitchSeed + 4.0)) - 0.5) * 0.12 * uGlitch;
      }
      vec2 d = uv - 0.5;
      float r2 = dot(d, d);
      vec2 off = d * r2 * uAberration * 4.0 * (1.0 + uGlitch * 10.0) + vec2(uGlitch * 0.006, 0.0);
      vec4 g = texture2D(tDiffuse, uv);
      float rC = texture2D(tDiffuse, uv + off).r;
      float bC = texture2D(tDiffuse, uv - off).b;
      vec3 col = vec3(rC, g.g, bC);

      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float n = rand(vUv * 1371.0 + fract(uTime * 7.31)) - 0.5;
      col += n * uGrain * smoothstep(0.0, 0.35, lum) * (0.35 + lum);
      col = max(col, 0.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `},mt=512,eh="http://www.w3.org/2000/svg",$0=/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/;let Pn=null;function X0(){return Pn||(Pn=document.createElementNS(eh,"svg"),Pn.setAttribute("width","512"),Pn.setAttribute("height","512"),Pn.setAttribute("viewBox","0 0 512 512"),Object.assign(Pn.style,{position:"fixed",left:"-10000px",top:"0",visibility:"hidden",pointerEvents:"none"}),document.body.appendChild(Pn),Pn)}function q0(s){if(typeof s!="string")return!1;const t=s.trim();return t.length<6||t.length>12e3||!$0.test(t)||!/^[Mm]/.test(t)?!1:(t.match(/-?\d*\.?\d+(?:[eE][-+]?\d+)?/g)||[]).length>=4}function ql(s,t,e,n){let i=Float32Array.from(s),a=new Float32Array(i.length);const r=1/(2*e+1);for(let o=0;o<n;o++){for(let l=0;l<t;l++){const c=l*t;let u=0;for(let h=-e;h<=e;h++)u+=i[c+Math.min(t-1,Math.max(0,h))];for(let h=0;h<t;h++)a[c+h]=u*r,u+=i[c+Math.min(t-1,h+e+1)]-i[c+Math.max(0,h-e)]}for(let l=0;l<t;l++){let c=0;for(let u=-e;u<=e;u++)c+=a[Math.min(t-1,Math.max(0,u))*t+l];for(let u=0;u<t;u++)i[u*t+l]=c*r,c+=a[Math.min(t-1,u+e+1)*t+l]-a[Math.max(0,u-e)*t+l]}}return i}let fr=null;function nh(){return fr||(fr=typeof OffscreenCanvas<"u"?new OffscreenCanvas(mt,mt):Object.assign(document.createElement("canvas"),{width:mt,height:mt})),fr}function ua(s,{interiorTarget:t=5e3}={}){const e=(s||[]).filter(a=>a&&q0(a.d)).slice(0,24);if(!e.length)return null;const n=X0(),i=e.map(a=>{const r=document.createElementNS(eh,"path");return r.setAttribute("d",a.d.trim()),n.appendChild(r),r});try{let a=1/0,r=1/0,o=-1/0,l=-1/0;i.forEach((P,E)=>{let A;try{A=P.getBBox()}catch{return}if(!A||!isFinite(A.x)||!isFinite(A.width))return;const C=e[E].op==="stroke"?(e[E].width||12)/2:0;a=Math.min(a,A.x-C),r=Math.min(r,A.y-C),o=Math.max(o,A.x+A.width+C),l=Math.max(l,A.y+A.height+C)});const c=o-a,u=l-r;if(!isFinite(c)||!isFinite(u)||Math.max(c,u)<1)return null;const h=mt*.9/Math.max(c,u),d=mt/2-(a+c/2)*h,p=mt/2-(r+u/2)*h,_=nh().getContext("2d",{willReadFrequently:!0});_.setTransform(1,0,0,1,0,0),_.globalCompositeOperation="source-over",_.clearRect(0,0,mt,mt),_.setTransform(h,0,0,h,d,p),_.fillStyle="#fff",_.strokeStyle="#fff",_.lineCap="round",_.lineJoin="round";for(const P of e){let E;try{E=new Path2D(P.d)}catch{continue}const A=P.op||"fill";_.globalCompositeOperation=A==="cut"?"destination-out":"source-over",A==="stroke"?(_.lineWidth=P.width||12,_.stroke(E)):_.fill(E,"nonzero")}_.globalCompositeOperation="source-over",_.setTransform(1,0,0,1,0,0);const m=_.getImageData(0,0,mt,mt).data,f=new Float32Array(mt*mt);for(let P=0;P<f.length;P++)f[P]=m[P*4+3]/255;const T=[];let y=9e3;for(const P of i){let E=0;try{E=P.getTotalLength()}catch{continue}if(!(E>0)||y<=0)continue;const A=Math.max(2,Math.min(y,Math.ceil(E*h/1.5)));y-=A;let C=[],b=[],S=NaN,I=NaN;const $=()=>{C.length>=4&&T.push(j0(C,b)),C=[],b=[]};for(let B=0;B<=A;B++){const G=P.getPointAtLength(B/A*E),O=G.x*h+d,V=G.y*h+p;C.length&&Math.hypot(O-S,V-I)>7&&$(),C.push(O),b.push(V),S=O,I=V}$()}return Ho(f,{interiorTarget:t,polylines:T})}finally{i.forEach(a=>a.remove())}}function j0(s,t){const e=s.length,n=new Float32Array(e);for(let i=1;i<e;i++)n[i]=n[i-1]+Math.hypot(s[i]-s[i-1],t[i]-t[i-1]);return{xs:Float32Array.from(s),ys:Float32Array.from(t),cum:n,length:n[e-1]}}function Y0(s,t,e=0){const{xs:n,ys:i,cum:a}=s;let r=Math.max(0,Math.min(e,a.length-2));for(;r<a.length-2&&a[r+1]<t;)r++;for(;r>0&&a[r]>t;)r--;const o=a[r+1]-a[r]||1,l=Math.min(1,Math.max(0,(t-a[r])/o)),c=n[r]+(n[r+1]-n[r])*l,u=i[r]+(i[r+1]-i[r])*l,h=Math.max(0,r-3),d=Math.min(a.length-1,r+4);return{x:c,y:u,tx:n[d]-n[h],ty:i[d]-i[h],index:r}}function Ho(s,{interiorTarget:t=5e3,polylines:e=[]}={}){const n=mt*mt;let i=0,a=0,r=0;for(let P=0;P<n;P++)s[P]>.5&&(i++,a+=P%mt,r+=P/mt|0);const o=i/n;if(o<.01||o>.88)return null;const l=ql(s,mt,2,2),c=ql(s,mt,11,3),u=[-.48,-.62,.62],h=new Float32Array(n);for(let P=1;P<mt-1;P++)for(let E=1;E<mt-1;E++){const A=P*mt+E;if(s[A]<.5)continue;const C=(c[A+1]-c[A-1])*9,b=(c[A+mt]-c[A-mt])*9,S=1/Math.hypot(C,b,1),I=Math.max(0,(-C*u[0]-b*u[1]+u[2])*S);h[A]=Math.min(1,.12+.5*c[A]*c[A]+.6*Math.pow(I,1.4))}const d=Math.min(18,Math.max(3.2,Math.sqrt(i/Math.max(200,t)))),p=[];let g=0;for(let P=d/2;P<mt;P+=d*.866,g++){const E=g%2?d/2:0;for(let A=E+d/2;A<mt;A+=d){const C=A+(Math.random()-.5)*d*.22,b=P+(Math.random()-.5)*d*.22,S=C|0,I=b|0;if(S<0||I<0||S>=mt||I>=mt)continue;const $=I*mt+S;l[$]>.9&&p.push(C,b,h[$])}}const _=new Int16Array(mt).fill(-1);for(let P=0;P<mt;P++)for(let E=0;E<mt;E++)if(s[E*mt+P]>.5){_[P]=E;break}const m=[];if(!e.length)for(let P=1;P<mt-1;P++)for(let E=1;E<mt-1;E++){const A=P*mt+E;if(s[A]<.5||s[A-1]>=.5&&s[A+1]>=.5&&s[A-mt]>=.5&&s[A+mt]>=.5)continue;const C=l[A+1]-l[A-1],b=l[A+mt]-l[A-mt];m.push(E,P,b,-C)}let f=mt,T=mt,w=0,y=0;for(let P=0;P<mt;P++)for(let E=0;E<mt;E++)s[P*mt+E]>.5&&(E<f&&(f=E),E>w&&(w=E),P<T&&(T=P),P>y&&(y=P));return{res:mt,coverage:o,spacing:d,interior:Float32Array.from(p),polylines:e,edges:Float32Array.from(m),mask:s,lum:h,top:_,centroid:{x:a/i,y:r/i},bbox:{x:f,y:T,w:Math.max(1,w-f),h:Math.max(1,y-T)}}}function ih(){const t=nh().getContext("2d",{willReadFrequently:!0});return t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.clearRect(0,0,mt,mt),t}function K0(s,{interiorTarget:t=4e3,font:e='"Cormorant Garamond", Georgia, serif',weight:n=500,aspect:i=0}={}){let a=String(s||"").split(/\n|\s[-–—]\s/).map(g=>g.trim()).filter(Boolean);if(!a.length)return null;const r=ih(),o=200;if(r.font=`${n} ${o}px ${e}`,i>0&&a.some(g=>g.includes(" "))){const g=(w,y)=>{const P=w.split(/\s+/),E=r.measureText(w).width,A=[];let C="";for(const b of P){const S=C?`${C} ${b}`:b;C&&r.measureText(S).width>E/y&&A.length<y-1?(A.push(C),C=b):C=S}return A.push(C),A},_=a.map(w=>[1,2,3].filter(y=>y<=w.split(/\s+/).length).map(y=>g(w,y)));let m=a,f=0;const T=(w,y)=>{if(w===_.length){const P=Math.max(...y.map(A=>r.measureText(A).width)),E=Math.min(.74/(y.length*1.02*o),.84*i/P);E>f*1.05&&(f=E,m=y);return}for(const P of _[w])T(w+1,y.concat(P))};T(0,[]),a=m}const l=Math.max(...a.map(g=>r.measureText(g).width)),c=1.02,u=Math.min(mt*.92*o/l,mt*.86/(a.length*c));r.font=`${n} ${u}px ${e}`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=r.strokeStyle="#fff",r.lineJoin="round",r.lineWidth=u*.07;const h=mt/2-(a.length-1)*u*c/2;a.forEach((g,_)=>{r.fillText(g,mt/2,h+_*u*c),r.strokeText(g,mt/2,h+_*u*c)});const d=r.getImageData(0,0,mt,mt).data,p=new Float32Array(mt*mt);for(let g=0;g<p.length;g++)p[g]=d[g*4+3]/255;return Ho(p,{interiorTarget:t})}function jl(s,{interiorTarget:t=4e3}={}){const e=s.naturalWidth||s.width,n=s.naturalHeight||s.height;if(!e||!n)return null;const i=ih(),a=mt*.92/Math.max(e,n);i.drawImage(s,(mt-e*a)/2,(mt-n*a)/2,e*a,n*a);const r=i.getImageData(0,0,mt,mt).data,o=new Float32Array(mt*mt),l=Math.ceil((mt-e*a)/2)+1,c=Math.ceil((mt-n*a)/2)+1,u=Math.floor((mt+e*a)/2)-2,h=Math.floor((mt+n*a)/2)-2,d=[[l,c],[u,c],[l,h],[u,h]].map(([g,_])=>(_*mt+g)*4);if(d.some(g=>r[g+3]<128))for(let g=0;g<o.length;g++)o[g]=r[g*4+3]/255;else{const g=[0,1,2].map(_=>d.reduce((m,f)=>m+r[f+_],0)/4);for(let _=0;_<mt;_++)for(let m=0;m<mt;m++){const f=_*mt+m;if(m<l||m>u||_<c||_>h)continue;const T=f*4,w=Math.hypot(r[T]-g[0],r[T+1]-g[1],r[T+2]-g[2]);o[f]=Math.min(1,Math.max(0,(w-28)/60))}}return Ho(o,{interiorTarget:t})}const De=0,vs=1,Jn=2,mi=3,xe=4,Ln=5,pr=9,rs=["lluvia_text_rain","enjambre_lozano","vortice_sandison","dispersion_ceniza"],Qn=0,mr=1,Hi=2,Gi=3,xs=240,ti=90,Sa=Math.PI*2,gr=s=>s-Math.floor(s),$t=(s,t,e)=>s<t?t:s>e?e:s,da=(s,t)=>{let e=(s-t)%Sa;return e>Math.PI?e-=Sa:e<-Math.PI&&(e+=Sa),e},fa=new Set("la el los las lo y o u e de del en se un una unos unas al que por con sin su sus mi mis tu tus a es no ni le les me te nos ya muy mas pero como para cuando donde entre sobre hasta desde este esta eso esa ese aqui alli hay fue era son".split(" ")),vn=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zñ0-9]/g,""),_r={x:0,y:0};function vr(s,t,e,n){const i=s*n,a=t*n,r=i+e*.31,o=a*1.3-e*.23,l=Math.sin(r),c=Math.cos(r),u=Math.sin(o),h=Math.cos(o),d=Math.cos(i*2.1+a*1.7+e*.47),p=Math.sin(i*4.3-a*3.9-e*.61),g=c*h+1.05*d-1.075*p,_=-1.3*l*u+.85*d+.975*p;return _r.x=_*.5,_r.y=-g*.5,_r}class Z0{constructor({atlas:t,count:e=12e3,aspect:n=16/9,worldH:i=1e3,idleText:a=""}){this.atlas=t,this.N=e,this.H=i,this.W=i*n,this.time=0;const r=e,o=()=>new Float32Array(r);this.px=o(),this.py=o(),this.pz=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.rot=o(),this.size=o(),this.sizeT=o(),this.alpha=o(),this.alphaT=o(),this.slot=o(),this.tint=o(),this.accent=o(),this.birth=o(),this.seed=o(),this.seed2=o(),this.level=o(),this.tx=o(),this.ty=o(),this.tz=o(),this.trot=o(),this.tsize=o(),this.talpha=o(),this.delay=o(),this.life=o(),this.pslot=o().fill(-1),this.ptint=o(),this.paccent=o(),this.grp=o(),this.rest=o(),this.restY=o(),this.restH=o(),this.restCol=new Int16Array(r),this.state=new Uint8Array(r),this.corpus=(a||"la voz escribe en la oscuridad").trim(),this.corpusChars=0,this.cursorC=0,this.keywords=new Set,this.accentUse=0,this.phys={modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.35,densidad:.6},this.modeW=new Float32Array([1,0,0,0]),this.modeTarget=Qn,this.transitionBoost=0,this.floorBase=new Float32Array(xs),this.accum=new Float32Array(xs),this.restingActive=!1,this.shelf=null,this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.rms=0,this.freq=0,this.speaking=!1,this.speakingUntil=0,this.line=null,this.allocCursor=1,this.depth=220,this.onFigure=null,this.onRelease=null,this.cursorEnabled=!0,this.sceneDensity=1,this.title=null,this.words=[],this.wordRects=[],this.wordBufs=new Map,this.wallMode=!0,this.wordsToBackdrop=!1,this.brandAll=!1,this.brandUpper=!1,this.wallRows=34,this.wallUpper=!0,this.wall=null,this.wordSeen=new Set,this.backdrop=null,this.backdropOn=!1,this.backdropHoles=[],this.shape=null,this.bdFill=null,this.bdRows=40,this.edgeAccent=!0,this.wallFx=!1,this.bigWords=[],this.titleFade=null,this.artistWall=!1,this.artistCross=!1,this.sparseMax=12,this.sparseCfg={lineas:"figura",vida:13,tamanos:"media",aparecen:100},this.sparseSent=0,this.gainFondo=1,this.gainPalabras=1,this.gainCosas=1,this.reservedFrac=[],this.sparseKeep=0,this.flowMode=null,this.flow=[],this.sparsePara=0,this.backdropOnlyShape=!1,this.fxVer=0,this.fxNext=0,this.breaking=[],this.wmask=null,this.maskNext=0,this.flowLead=0,this.sparseMode=!1,this.sparse=[],this.sparseFig=null,this.glitchMoves=!0,this.ambientRain=!0,this.gph=new Int32Array(r).fill(-1),this.keepFall=new Uint8Array(r),this.cellOf=new Int32Array(r),this.onTransition=null,this.idleText=(a||"la voz escribe en la oscuridad").trim(),this._buildMesh(),this._seedParticles(),this.resize(n,i)}_buildMesh(){const t=this.N,e=new ks(1,1),n=new k0;n.index=e.index,n.setAttribute("position",e.getAttribute("position")),n.setAttribute("uv",e.getAttribute("uv")),this.posRot=new Float32Array(t*4),this.data=new Float32Array(t*4),this.meta=new Float32Array(t*4),this.aPosRot=new dr(this.posRot,4).setUsage(Ji),this.aData=new dr(this.data,4).setUsage(Ji),this.aMeta=new dr(this.meta,4).setUsage(Ji),n.setAttribute("iPosRot",this.aPosRot),n.setAttribute("iData",this.aData),n.setAttribute("iMeta",this.aMeta),n.instanceCount=t,this.uniforms={uAtlas:{value:this.atlas.texture},uCols:{value:this.atlas.cols},uRows:{value:this.atlas.rows},uCell:{value:this.atlas.cell/this.atlas.size},uTime:{value:0},uRms:{value:0},uFreq:{value:0},uFreshness:{value:.85},uGlitch:{value:0},uGlitchSeed:{value:0},uSlots:{value:1},uGlobalAlpha:{value:1},uBase:{value:new Kt("#F4F1EA")},uSecond:{value:new Kt("#8C8984")},uAccent:{value:new Kt("#C9C4BA")}},this.paletteTarget={base:this.uniforms.uBase.value.clone(),second:this.uniforms.uSecond.value.clone(),accent:this.uniforms.uAccent.value.clone()};const i=new Te({uniforms:this.uniforms,vertexShader:G0,fragmentShader:V0,transparent:!0,depthWrite:!1,depthTest:!1,blending:Po,blendEquation:ai,blendSrc:Ps,blendDst:Ps});this.mesh=new fn(n,i),this.mesh.frustumCulled=!1,this.metaDirty=!0}_seedParticles(){for(let t=0;t<this.N;t++){const e=Math.random();this.seed[t]=e,this.seed2[t]=Math.random(),this.px[t]=(Math.random()-.5)*this.W,this.py[t]=(Math.random()-.5)*this.H,this.pz[t]=(e-.5)*260,this.size[t]=this.sizeT[t]=this._ambientSize(t),this.birth[t]=-100,this.state[t]=De,this.life[t]=Math.random()*8,this._recycleGlyph(t)}this.state[0]=pr,this.slot[0]=this.atlas.slot("|","serif"),this.tint[0]=0,this.accent[0]=0}_ambientSize(t){const e=this.seed[t];return this.H*(.013+.017*e*e+(this.seed2[t]>.985?.02:0))}resize(t,e=this.H){this.H=e,this.W=e*t,this.lineSize=$t(this.H*.05,34,70),this.lineY=-this.lineSize*.5,this._applyWalls(),this.colW=this.W/xs,this.gridCols=Math.ceil(this.W/ti)+2,this.gridRows=Math.ceil(this.H/ti)+2;const n=this.gridCols*this.gridRows;this.gCount=new Float32Array(n),this.gSx=new Float32Array(n),this.gSy=new Float32Array(n),this.gVx=new Float32Array(n),this.gVy=new Float32Array(n),this._recomputeFloor(),this.line&&this._layoutLine(),this.backdrop&&this._bdClear()}setWalls(t=[{x0:0,x1:1}],e=0,n=[]){const i=JSON.stringify([t,e,n]);i!==this.wallsKey&&(this.wallsKey=i,this.wallFracs=t,this.wallFront=e,this.blockedFracs=n,this._applyWalls(),this.wall&&this._markSeams(this.wall))}_applyWalls(){const t=this.wallFracs&&this.wallFracs.length?this.wallFracs:[{x0:0,x1:1}];this.walls=t.map((a,r)=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W,wi:a.wi??r}));const e=this.walls[this.wallFront||0]||this.walls[0];this.focus={x0:e.x0,x1:e.x1,cx:(e.x0+e.x1)/2,w:e.x1-e.x0},this.blocked=(this.blockedFracs||[]).map(a=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W}));const n=this.W/2-1e-6,i=[...this.walls.slice(1).map(a=>a.x0),...this.blocked.flatMap(a=>[a.x0,a.x1])];this.seams=[...new Set(i.filter(a=>Math.abs(a)<n))].sort((a,r)=>a-r),this.lineMaxW=this.focus.w*.78}_crossesSeam(t,e,n=0){return this.seams.some(i=>t-n<i&&e+n>i)||this.blocked.some(i=>t<i.x1&&e>i.x0)}_blockedEnd(t,e){const n=this.blocked.find(i=>t<i.x1&&e>i.x0);return n?n.x1:null}_markSeams(t){for(let n=0;n<t.occ.length;n++)t.occ[n]===-2&&(t.occ[n]=-1);const e=n=>{if(!(n<0||n>=t.colsN))for(let i=0;i<t.rowsN;i++)t.occ[i*t.colsN+n]===-1&&(t.occ[i*t.colsN+n]=-2)};for(const n of this.seams)e(Math.floor((n-t.x0)/t.cw));for(const n of this.blocked){const i=Math.floor((n.x0-t.x0)/t.cw),a=Math.ceil((n.x1-t.x0)/t.cw);for(let r=Math.max(0,i);r<Math.min(t.colsN,a);r++)e(r)}}setAudio(t,e){this.rms=t,this.freq=e,this.uniforms.uRms.value=t,this.uniforms.uFreq.value=e}setSpeaking(t){this.speaking=t,t?this.speakingUntil=this.time+30:this.speakingUntil=this.time+1.2}setPalette(t={}){const e=(n,i)=>/^#[0-9a-fA-F]{6}$/.test(n||"")?n:i;this.paletteTarget.base.set(e(t.base,"#F4F1EA")),this.paletteTarget.second.set(e(t.secundario,"#8C8984")),this.paletteTarget.accent.set(e(t.acento,"#C9C4BA")),this.accentUse=$t(+t.uso_acento||0,0,.25)}setPhysics(t={}){const e=this.ambientRain?Qn:rs.indexOf(t.modo);e>=0&&(this.modeTarget=e);const n=(i,a)=>Number.isFinite(+i)?$t(+i,0,1):a;this.phys={modo:rs[this.modeTarget],intensidad:n(t.intensidad,this.phys.intensidad),velocidad:n(t.velocidad,this.phys.velocidad),turbulencia:n(t.turbulencia,this.phys.turbulencia),densidad:n(t.densidad,this.phys.densidad)}}setKeywords(t=[]){this.keywords=new Set(t.map(vn).filter(Boolean))}addCorpus(t){const e=(t||"").replace(/\s+/g," ").trim();e&&(this.corpusChars===0&&(this.corpus=""),this.corpus=(this.corpus+"  "+e).slice(-6e3),this.corpusChars+=e.length,this.cursorC=Math.max(0,this.corpus.length-e.length-2))}_nextCorpusChar(){const t=this.corpus,e=Math.max(0,t.length-2400),n=t.length-e;for(let i=0;i<12;i++){const a=t[e+this.cursorC++%n];if(a&&a.trim())return a}return"·"}_recycleGlyph(t){const e=this._nextCorpusChar();this.slot[t]=this.atlas.slot(this._u(e),this._k(this.seed[t]<.64?"serif":"mono")),this.tint[t]=gr(this.seed[t]*7.31)*.85,this.accent[t]=Math.random()<this.accentUse*.22?1:0,this.metaDirty=!0}_k(t){return this.brandAll?t==="serif"?"brandText":"brand":t}_u(t){return this.brandUpper?String(t).toUpperCase():t}_allocParticle(t=!1){const e=this.N;let n=-1,i=-1;for(let a=0;a<900;a++){const r=1+(this.allocCursor+a)%(e-1),o=this.state[r];if(o===De){if(t?this.alpha[r]>.15:this.alpha[r]<.12){n=r;break}i<0&&(i=r)}else o===Jn&&i<0&&this.time<this.delay[r]&&(i=r)}if(n<0&&(n=i),n<0){let a=-1,r=-1,o=-1;for(let l=0;l<e-1;l++){const c=1+(this.allocCursor+l)%(e-1),u=this.state[c];if(u===De){n=c;break}u===Ln?a<0&&this.cellOf[c]>0&&(a=c):u===Jn?r<0&&(r=c):o<0&&u!==vs&&u!==pr&&u!==mi&&(o=c)}if(n<0&&a>=0){const l=this.backdrop?.cells[this.cellOf[a]-1];l&&l.i===a&&(l.i=-1,l.at=this.time+2),n=a}n<0&&(n=r>=0?r:o)}return n<0?-1:(this.cellOf[n]=0,this.allocCursor=n+1,this._unrest(n),this.state[n]=vs,n)}_newLine(t){return{itemId:t,rows:[[]],text:"",releaseAt:1/0,completed:!1}}typeDelta(t,e,{stagger:n=0,level:i=null}={}){if(!e)return;(!this.line||this.line.itemId!==t||this.line.completed)&&(this.line&&this.releaseLine(),this.line=this._newLine(t));const a=this.line,r=this.time,o=this.lineSize,l=$t(i??Math.max(.18,this.rms),0,1),c=o*.26;let u=0;for(const h of e){let d=a.rows[a.rows.length-1];if(h===`
`){d.length&&a.rows.push([]);continue}if(!h.trim()){d.length&&d[d.length-1].i!==-1&&d.push({i:-1,adv:c});continue}const p=this._allocParticle();if(p<0)break;const g=this.atlas.slot(this._u(h),this._k("serif"));if(this.slot[p]=g,this.pslot[p]=-1,this.tint[p]=0,this.accent[p]=0,this.birth[p]=r+u*n,this.delay[p]=r+u*n,this.level[p]=l,this.tsize[p]=o,this.rot[p]=0,this.vx[p]=this.vy[p]=this.vz[p]=0,this.metaDirty=!0,d.push({i:p,adv:this.atlas.adv(g)*o*1.02,fresh:!0}),u++,d.reduce((m,f)=>m+f.adv,0)>this.lineMaxW){let m=d.length-1;for(;m>0&&d[m].i!==-1;)m--;const f=m>0?d.splice(m+1):d.splice(d.length-1);m>0&&d.pop(),a.rows.push(f)}}for(a.text+=e;a.rows.length>3;){const h=a.rows.shift();this._releaseEntries(h);for(const d of h)d.i>=0&&(this.py[d.i]+=o*.98)}this._layoutLine()}_layoutLine(){const t=this.line;if(!t)return;this.maskNext=0;const e=this.lineSize,n=t.rows;let i=0;for(const o of n)i=Math.max(i,o.reduce((l,c)=>l+c.adv,0));const a=e*.6,r=this.focus.cx;t.rect={x0:r-i/2-a,x1:r+i/2+a,y0:this.lineY-e*.5-a,y1:this.lineY+(n.length-.5)*e*.98+a};for(let o=0;o<n.length;o++){const l=n[o];let c=0;for(const d of l)c+=d.adv;let u=r-c/2;const h=this.lineY+(n.length-1-o)*e*.98;for(const d of l){const p=u+d.adv/2;u+=d.adv,!(d.i<0)&&(this.tx[d.i]=p,this.ty[d.i]=h,this.tz[d.i]=0,this.px[d.i]=p,this.py[d.i]=h,d.fresh&&(this.px[d.i]=p,this.py[d.i]=h,this.pz[d.i]=0,this.alpha[d.i]=this.delay[d.i]<=this.time?1:0,this.size[d.i]=e,d.fresh=!1))}}}completeLine(t,e){const n=(e||"").replace(/\s+/g," ").trim();if(!n)return;const i=a=>a.replace(/\s+/g,"").toLowerCase();if(!this.line||this.line.itemId!==t)this.typeDelta(t,n,{stagger:.022});else if(i(this.line.text)!==i(n)){const a=this.line;this.line=null;for(const r of a.rows)this._releaseEntries(r,!0,!0);this.typeDelta(t,n,{stagger:.008,level:.15})}this.line&&(this.line.completed=!0,this.line.releaseAt=this.time+$t(1.8+n.length*.035,2.2,5.5)),this.addCorpus(n)}_releaseEntries(t,e=!1,n=!1){for(const i of t){if(i.i<0)continue;const a=i.i;this.state[a]=De,this.vx[a]=(Math.random()-.5)*24,this.vy[a]=e?0:12+Math.random()*30,this.vz[a]=(Math.random()-.5)*40,this.life[a]=0,e&&(this.alphaT[a]=0),n&&(this.alpha[a]=0)}}discardLine(t){if(this.line&&this.line.itemId===t){const e=this.line;this.line=null;for(const n of e.rows)this._releaseEntries(n,!0)}this.wordBufs.delete(t),this.wordSeen.delete(t)}releaseLine(){const t=this.line;if(!t)return;let e=1/0,n=-1/0,i=-1/0;for(const a of t.rows){for(const r of a)r.i<0||(e=Math.min(e,this.px[r.i]-r.adv/2),n=Math.max(n,this.px[r.i]+r.adv/2),i=Math.max(i,this.py[r.i]+this.lineSize*.3));this._releaseEntries(a)}this.line=null,isFinite(e)&&(this.shelf={x0:e,x1:n,y:i,until:this.time+14},this._recomputeFloor())}_stream(t,e){const n=(t&&t.trim()?t.trim():this.corpus.slice(-400)).replace(/\s+/g," ").replace(/ \/ /g,"  ")+"   ",i=new Uint8Array(n.length);if(this.keywords.size){const r=/[\p{L}\p{N}]+/gu;let o;for(;o=r.exec(n);)this.keywords.has(vn(o[0]))&&i.fill(1,o.index,o.index+o[0].length)}let a=0;return()=>{for(let r=0;r<n.length+1;r++){const o=a++%n.length,l=n[o];if(!(e&&l===" "))return[l,i[o]]}return["·",0]}}formFigure(t,e){const n=this.time;this.releaseFigure(!0);const i=this.atlas,a=t.bbox||{x:0,y:0,w:mt,h:mt},r=Math.min(this.H*.74/a.h,this.focus.w*.84/a.w)*$t(+e.escala||1,.2,1.5),o=a.x+a.w/2,l=a.y+a.h/2,c=this.focus.cx,u=Number.isFinite(e.cy)?e.cy*this.H:this.H*.055,h=e.tipografia||"mixta",d=e.estilo==="marca"||this.brandAll;this.brandUpper&&(e={...e,mayusculas:!0});const p=d?"brandText":h==="mono"?"mono":"serif",g=d?"brand":h==="serif"?"serif":"mono";e.mayusculas&&(e={...e,verso:(e.verso||"").toUpperCase(),palabras_clave:(e.palabras_clave||[]).map(G=>G.toUpperCase())});const _=e.relleno||"ambos",m=this.accentUse>0;let f=0;if(this.line)for(const G of this.line.rows)for(const O of G)O.i>=0&&f++;const T=Math.max(0,this.N-1-f-Math.round(this.N*.06)),w=[];let y=0;if(e.estilo==="ascii"&&t.mask)y=this._asciiTargets(w,t,e,r,o,l,c,u,T);else if(_!=="volumen"||t.interior.length===0){const G=this._stream(e.verso,!1),O=$t(this.H*.027,16,36),V=O*.28/r;for(const q of t.polylines){let rt=0,st=0;for(;rt<q.length&&w.length/11<T;){const[lt,Ct]=G();if(lt===" "){rt+=V;continue}const Ht=i.slot(lt,p),U=i.adv(Ht)*O/r,ot=rt+U/2;if(ot>q.length)break;const Mt=Y0(q,ot,st);st=Mt.index,w.push((Mt.x-o)*r+c,(l-Mt.y)*r+u,8,Math.atan2(-Mt.ty,Mt.tx),O,1,0,Ht,m&&Ct?1:0,0,y++),rt+=U*1.04}}const H=t.edges;if(H&&H.length){const q=O*.8/r,rt=new Set;for(let st=0;st<H.length&&w.length/11<T;st+=4){const lt=(H[st]/q|0)*1e5+(H[st+1]/q|0);if(rt.has(lt))continue;rt.add(lt);let[Ct,Ht]=G();for(;Ct===" ";)[Ct,Ht]=G();let U=Math.atan2(-H[st+3],H[st+2]);U>Math.PI/2?U-=Math.PI:U<-Math.PI/2&&(U+=Math.PI),w.push((H[st]-o)*r+c,(l-H[st+1])*r+u,8,U,O*.9,1,0,i.slot(Ct,p),m&&Ht?1:0,0,y++)}}}const P=w.length/11;if(_!=="contorno"&&e.estilo!=="ascii"){const G=t.interior,O=G.length/3,V=T-P,H=O>V?V/O:1,q=this._stream((e.palabras_clave||[]).join(" ")+" "+(e.verso||""),!0),rt=t.spacing*r;for(let st=0;st<O;st++){if(H<1&&Math.random()>H)continue;const lt=G[st*3+2],[Ct,Ht]=q(),U=i.slot(Ct,g);w.push((G[st*3]-o)*r+c,(l-G[st*3+1])*r+u,(lt-.5)*this.depth*.85,(Math.random()-.5)*.12,rt*(.95+1.45*lt),.16+.66*lt,(1-lt)*.9,U,m&&Ht&&Math.random()<.5?1:0,1,st)}}let E=w.length/11;if(E===0)return;const A=[];for(let G=1;G<this.N;G++)(this.state[G]===De||this.state[G]===Jn)&&A.push(G);A.sort((G,O)=>this.alpha[O]-this.alpha[G]),E=Math.min(E,A.length);const C=A.slice(0,E),b=new Float32Array(this.N);for(const G of C)b[G]=Math.atan2(this.py[G]-u,this.px[G]-c);C.sort((G,O)=>b[G]-b[O]);const S=Array.from({length:w.length/11},(G,O)=>O).slice(0,E),I=new Float32Array(w.length/11);let $=1;for(const G of S)I[G]=Math.atan2(w[G*11+1]-u,w[G*11]-c),$=Math.max($,Math.hypot(w[G*11]-c,w[G*11+1]-u));S.sort((G,O)=>I[G]-I[O]);for(let G=0;G<E;G++){const O=C[G],V=S[G]*11;this._unrest(O),this.state[O]=Jn,this.tx[O]=w[V],this.ty[O]=w[V+1],this.tz[O]=w[V+2],this.trot[O]=w[V+3],this.tsize[O]=w[V+4],this.talpha[O]=w[V+5],this.ptint[O]=w[V+6],this.pslot[O]=w[V+7],this.paccent[O]=w[V+8];const H=Math.hypot(w[V]-c,w[V+1]-u)/$;this.delay[O]=w[V+9]===2?n+.5+3.2*(w[V+10]/Math.max(1,y)):w[V+9]===0?n+.9+2.6*(w[V+10]/Math.max(1,y)):n+1.4+2.2*H+Math.random()*.4}this.metaDirty=!0;const B=e.modo_visual==="concreto";this.figureDensity=B?.18:.62,this.figureAlpha=B?1:.78,this.figure={k:r,cx:c,cy:u,ox:o,oy:l,top:t.top,mask:t.mask||null,rect:{x0:(a.x-o)*r+c,x1:(a.x+a.w-o)*r+c,y0:(l-a.y-a.h)*r+u,y1:(l-a.y)*r+u},until:e.permanente?1/0:n+$t(+e.duracion_s||14,6,40)+3.5,name:e.figura||"",count:E},this._recomputeFloor(),this.onTransition?.(.7),this.onFigure?.(t,this.figure)}_asciiTargets(t,e,n,i,a,r,o,l,c){const u=this.atlas,h=n.estilo==="marca"||this.brandAll?"brand":"mono",p=[...new Set(((n.verso||"")+yo).replace(/\s/g,""))].map(C=>u.slot(C,h)).sort((C,b)=>u.ink[C]-u.ink[b]),g=e.res,_=e.bbox,m=Math.round($t(+n.ascii_filas||40,20,110)),f=_.h/m,T=f*.62,w=Math.max(1,Math.floor(_.w/T)),y=f*i*1.7,{mask:P,lum:E}=e;let A=0;for(let C=0;C<m;C++)for(let b=0;b<w;b++){if(t.length/11>=c)return A;const S=_.x+(_.w-w*T)/2+b*T,I=_.y+C*f;let $=0,B=0;for(const[V,H]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const q=Math.min(g-1,Math.max(0,Math.round(S+V*T))),rt=Math.min(g-1,Math.max(0,Math.round(I+H*f)));$+=P[rt*g+q]/4,B+=E[rt*g+q]/4}if($<.12&&Math.random()>.015)continue;const G=$t($*(.3+.7*B)+(Math.random()-.5)*.08,0,1),O=p[Math.min(p.length-1,Math.floor(G*p.length))];t.push((S+T/2-a)*i+o,(r-(I+f/2))*i+l,0,0,y,.55+.45*G,0,O,0,2,A++)}return A}releaseFigure(t=!0){if(!this.figure)return;this.onRelease?.(this.figure);const{cx:e,cy:n}=this.figure;for(let i=1;i<this.N;i++)if(this.state[i]===Jn&&(this.state[i]=De,this.pslot[i]=-1,this.life[i]=Math.random()*2,t)){const a=this.px[i]-e,r=this.py[i]-n,o=Math.hypot(a,r)+1,l=30+Math.random()*90;this.vx[i]+=a/o*l,this.vy[i]+=r/o*l+15,this.vz[i]+=(Math.random()-.5)*140}this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.transitionBoost=1,this.onTransition?.(.45),this._recomputeFloor()}_recomputeFloor(){const t=this.figure,e=this.shelf&&this.shelf.until>this.time?this.shelf:null;for(let n=0;n<xs;n++){const i=-this.W/2+(n+.5)*this.colW;let a=-this.H/2+4+5*Math.sin(n*.11)+3*Math.sin(n*.37);if(t){const r=Math.round((i-t.cx)/t.k+t.ox);r>=0&&r<mt&&t.top[r]>=0&&(a=Math.max(a,t.cy+(t.oy-t.top[r])*t.k))}e&&i>=e.x0&&i<=e.x1&&(a=Math.max(a,e.y)),this.floorBase[n]=a}this._releaseAllResting()}_releaseAllResting(){for(let t=0;t<this.N;t++)this.rest[t]>0&&(this.rest[t]=0);this.accum.fill(0),this.restingActive=!1}_unrest(t){if(this.rest[t]>0){const e=this.restCol[t];this.accum[e]=Math.max(0,this.accum[e]-this.restH[t]),this.rest[t]=0}}_respawn(t,e){const n=this.W,i=this.H;if(this._unrest(t),this.keepFall[t]=0,e===Qn)this.px[t]=(Math.random()-.5)*n*1.02,this.py[t]=i/2+20+Math.random()*i*.3,this.vx[t]=0,this.vy[t]=-40;else if(e===Hi){const a=Math.random()*Sa,r=15+Math.random()*110;this.px[t]=Math.cos(a)*r,this.py[t]=-i*.08+Math.sin(a)*r,this.vx[t]=this.vy[t]=0}else this.px[t]=(Math.random()-.5)*n,this.py[t]=(Math.random()-.5)*i,this.vx[t]=this.vy[t]=0;this.pz[t]=(this.seed[t]-.5)*260,this.vz[t]=0,this.alpha[t]=0,this.life[t]=0,this._recycleGlyph(t)}update(t,e){t=Math.min(t,1/20),this.time=e;const n=this.uniforms;n.uTime.value=e,n.uSlots.value=this.atlas.next;const i=1-Math.exp(-t*.9);n.uBase.value.lerp(this.paletteTarget.base,i),n.uSecond.value.lerp(this.paletteTarget.second,i),n.uAccent.value.lerp(this.paletteTarget.accent,i);const a=1-Math.exp(-t*.8);let r=0;for(let L=0;L<4;L++)this.modeW[L]+=((L===this.modeTarget?1:0)-this.modeW[L])*a,this.modeW[L]>this.modeW[r]&&(r=L);const o=this.modeW[Qn],l=this.modeW[mr],c=this.modeW[Hi],u=this.modeW[Gi];o<.45&&this.restingActive&&this._releaseAllResting(),this.transitionBoost*=Math.exp(-t*.7),this.figure&&e>this.figure.until&&this.releaseFigure(!0),this.shelf&&e>this.shelf.until&&(this.shelf=null,this._recomputeFloor()),this.line&&e>this.line.releaseAt&&this.releaseLine(),e>=this.maskNext&&(this.maskNext=e+.06,this._maskUpdate(e)),this._bdUpdate(t,e),this._breakingUpdate(e),this.flow.length&&this._flowUpdate(t,e),this.sparse.length&&this._sparseUpdate(e);const{intensidad:h,velocidad:d,turbulencia:p,densidad:g}=this.phys,m=$t(.1+this.corpusChars/2600,.1,1)*(.3+.7*g)*this.figureDensity*this.sceneDensity*(o>.5?.75:1)*(this.shape?.12:1),f=.42+.4*h,T=this.W,w=this.H,y=T/2,P=w/2,E=this.wmask&&this.wmask.any?this.wmask:null,A=this.gridCols,C=this.gridRows;if(l>.02){this.gCount.fill(0),this.gSx.fill(0),this.gSy.fill(0),this.gVx.fill(0),this.gVy.fill(0);for(let L=1;L<this.N;L++){if(this.state[L]!==De||this.alpha[L]<.01)continue;const N=$t(Math.floor((this.px[L]+y)/ti+1),0,A-1)+$t(Math.floor((this.py[L]+P)/ti+1),0,C-1)*A;this.gCount[N]++,this.gSx[N]+=this.px[L],this.gSy[N]+=this.py[L],this.gVx[N]+=this.vx[L],this.gVy[N]+=this.vy[L]}}const b=[];for(let L=0;L<3;L++)b.push(T*.3*Math.sin(e*.07*(L+1)+L*2.1),w*.26*Math.cos(e*.09*(L+1.3)+L*1.7),L%2?1:-1);const S=0,I=-w*.08,$=.62*Math.max(T,w),{px:B,py:G,pz:O,vx:V,vy:H,vz:q,rot:rt,size:st,alpha:lt,alphaT:Ct,state:Ht,seed:U,seed2:ot}=this,Mt=this.posRot,dt=this.data,Lt=1-Math.exp(-t*2.2),Dt=1-Math.exp(-t*3),Ot=1-Math.exp(-t*3.5),Jt=1-Math.exp(-t*11);let qt=0;for(let L=0;L<this.N;L++){const N=Ht[L],Vt=U[L],Ft=L*4;if(N===pr)this._updateCursor(t,e);else if(N===vs)B[L]+=(this.tx[L]-B[L])*Jt,G[L]+=(this.ty[L]-G[L])*Jt,O[L]+=(this.tz[L]-O[L])*Jt,rt[L]+=da(0,rt[L])*Jt,st[L]+=(this.tsize[L]-st[L])*Jt,e>=this.delay[L]?(lt[L]<.5&&this.delay[L]>e-t*1.5&&(lt[L]=1),Ct[L]=1):Ct[L]=0,lt[L]+=(Ct[L]-lt[L])*Jt;else if(N===Jn&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const bt=Math.sin(e*.8+Vt*40)*1.6,Qt=Math.cos(e*.7+Vt*23)*1.6;let wt=1;if(this.glitchMoves)wt=this._glitchMove(L,e,bt,Qt);else{const D=3.6+Vt*2.6,x=D*D,X=2*D;V[L]+=(x*(this.tx[L]+bt-B[L])-X*V[L])*t,H[L]+=(x*(this.ty[L]+Qt-G[L])-X*H[L])*t,q[L]+=(x*(this.tz[L]-O[L])-X*q[L])*t,B[L]+=V[L]*t,G[L]+=H[L]*t,O[L]+=q[L]*t}rt[L]+=da(this.trot[L],rt[L])*(wt?Ot:1),st[L]+=(this.tsize[L]-st[L])*(wt?Dt:.5),Ct[L]=this.talpha[L]*this.figureAlpha,wt?lt[L]+=(Ct[L]-lt[L])*Lt:lt[L]=Ct[L]*(Math.random()<.3?.15:1)}else if((N===mi||N===xe||N===Ln)&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const bt=N===mi,Qt=bt?.8:this.wallMode||N===Ln?0:2.5,wt=this.grp[L],D=Math.sin(e*(bt?.6:.17)+wt*40)*Qt,x=Math.cos(e*(bt?.5:.13)+wt*23)*Qt;let X=1;if(this.glitchMoves)X=this._glitchMove(L,e,D,x);else{const tt=bt?3+Vt*1.4:2.6,at=tt*tt,Q=2*tt;V[L]+=(at*(this.tx[L]+D-B[L])-Q*V[L])*t,H[L]+=(at*(this.ty[L]+x-G[L])-Q*H[L])*t,q[L]+=(at*(this.tz[L]-O[L])-Q*q[L])*t,B[L]+=V[L]*t,G[L]+=H[L]*t,O[L]+=q[L]*t}rt[L]+=da(this.trot[L],rt[L])*(X?Ot:1),st[L]+=(this.tsize[L]-st[L])*(X?Dt:.5),Ct[L]=this.talpha[L],X?lt[L]+=(Ct[L]-lt[L])*(bt||N===Ln?Lt*2:1-Math.exp(-t*(this.sparseMode?1.75:1.4))):lt[L]=Ct[L]*(Math.random()<.3?.15:1)}else{const bt=N!==De,Qt=bt||ot[L]<m||this.keepFall[L]===1;if(!Qt&&lt[L]<.004){this.rest[L]>0&&this._unrest(L),lt[L]=0,dt[Ft+1]=0;continue}let wt=0,D=0,x=0,X=rt[L];const tt=this.rest[L]>0;let at=1;if(!tt&&(this.transitionBoost>.02||p>.01)){const Et=vr(B[L],G[L],e*.6,.0042),K=22*p+150*this.transitionBoost;wt+=Et.x*K,D+=Et.y*K}if(o>.01){if(this.rest[L]>0)this.rest[L]-=t,G[L]=this.restY[L],V[L]*=.5,H[L]=0,this.rest[L]<=0&&(this.rest[L]=1e-6,this._respawn(L,Qn));else{const Et=-(26+70*Vt)*(.45+d*1.4);D+=(Et-H[L])*1.6*o,wt+=(Math.sin(e*.6+Vt*40)*7-V[L])*.7*o}r===Qn&&(X=Math.sin(e*.7+Vt*30)*.05)}if(l>.01){const Et=(B[L]+y)/ti+.5,K=(G[L]+P)/ti+.5,Z=$t(Math.floor(Et),0,A-2),ut=$t(Math.floor(K),0,C-2),Rt=$t(Et-Z,0,1),ft=$t(K-ut,0,1),It=Z+ut*A,Pt=It+1,te=It+A,k=te+1,ct=this.gCount,J=this.gVx,it=this.gVy,_t=(1-Rt)*(1-ft),pt=Rt*(1-ft),Ut=(1-Rt)*ft,se=Rt*ft,de=ct[It]*_t+ct[Pt]*pt+ct[te]*Ut+ct[k]*se;let Wt=0,me=0;if(de>.5){const He=(J[It]*_t+J[Pt]*pt+J[te]*Ut+J[k]*se)/de,Ye=(it[It]*_t+it[Pt]*pt+it[te]*Ut+it[k]*se)/de;Wt+=(He-V[L])*.5,me+=(Ye-H[L])*.5;const _n=((ct[Pt]-ct[It])*(1-ft)+(ct[k]-ct[te])*ft)/ti,Wn=((ct[te]-ct[It])*(1-Rt)+(ct[k]-ct[Pt])*Rt)/ti,$n=420*(.5+h);Wt-=$t(_n*$n,-140,140),me-=$t(Wn*$n,-140,140)}const Se=vr(B[L]*1.7+Vt*500,G[L]*1.7,e*.8,.006);Wt+=Se.x*45,me+=Se.y*45;const je=L%3*3,le=b[je]-B[L],Be=b[je+1]-G[L],gn=Math.hypot(le,Be)+30,en=(60+110*d)*b[je+2];Wt+=le/gn*(40+50*h)-Be/gn*en*.9,me+=Be/gn*(40+50*h)+le/gn*en*.9,B[L]>y*.94&&(Wt-=(B[L]-y*.94)*3),B[L]<-y*.94&&(Wt-=(B[L]+y*.94)*3),G[L]>P*.92&&(me-=(G[L]-P*.92)*3),G[L]<-P*.92&&(me-=(G[L]+P*.92)*3),wt+=Wt*l,D+=me*l,r===mr&&Math.abs(V[L])+Math.abs(H[L])>8&&(X=$t(Math.atan2(H[L],Math.abs(V[L])),-.6,.6))}if(c>.01){const Et=B[L]-S,K=G[L]-I,Z=Math.hypot(Et,K)+1,ut=(50+150*d)*(.55+.45*Vt)*(1+120/(Z+60)),Rt=-K/Z*ut+Et/Z*ut*.17,ft=Et/Z*ut+K/Z*ut*.17+16;wt+=(Rt-V[L])*2.2*c,D+=(ft-H[L])*2.2*c,x+=((Math.sin(Math.atan2(K,Et)*2+e*.35+Vt*6)*Z*.28-O[L])*.7-q[L]*.6)*c,r===Hi&&(X=Math.atan2(H[L],V[L]))}if(u>.01){const Et=vr(B[L]+913,G[L]-377,e*.9,.0105),K=50+140*p;wt+=(Et.x*K+(24+22*Math.sin(e*.05)-V[L])*.45)*u,D+=(Et.y*K+(7-H[L])*.4)*u,this.life[L]+=t*u;const Z=5+Vt*9,ut=this.life[L]/Z;at=1-u+u*Math.min(1,this.life[L]*1.2)*(1-$t((ut-.55)/.45,0,1)),r===Gi&&(X=rt[L]+(Vt-.5)*1.4*t*20),r===Gi&&ut>1&&!bt&&this._respawn(L,Gi)}r!==Hi&&(x+=((Vt-.5)*260-O[L])*.3-q[L]*.6),V[L]+=wt*t,H[L]+=D*t,q[L]+=x*t;const Q=Math.exp(-t*(.35+.5*l));V[L]*=Q,H[L]*=Q,q[L]*=Q;const Tt=260+200*this.transitionBoost,gt=V[L]*V[L]+H[L]*H[L];if(gt>Tt*Tt){const Et=Tt/Math.sqrt(gt);V[L]*=Et,H[L]*=Et}if(this.rest[L]>0?(V[L]=H[L]=0,G[L]=this.restY[L]):(B[L]+=V[L]*t,G[L]+=H[L]*t),O[L]+=q[L]*t,!bt)if(r===Qn){if(this.rest[L]<=0&&H[L]<0){const Et=$t((B[L]+y)/this.colW|0,0,xs-1),K=this.floorBase[Et]+this.accum[Et],Z=st[L]*.32;G[L]-Z<K&&G[L]-Z>K-40&&this.accum[Et]<w*.32&&(G[L]=K+Z,this.rest[L]=2.5+Vt*9*(.5+h),this.restY[L]=G[L],this.restCol[L]=Et,this.restH[L]=st[L]*.55,this.accum[Et]+=this.restH[L],H[L]=0,this.restingActive=!0)}G[L]<-P-60&&this._respawn(L,Qn)}else r===Hi?(Math.hypot(B[L]-S,G[L]-I)>$||G[L]>P+120)&&this._respawn(L,Hi):(Math.abs(B[L])>y+160||Math.abs(G[L])>P+160)&&this._respawn(L,r===Gi?Gi:mr);rt[L]+=da(X,rt[L])*Ot;const yt=bt?st[L]:this._ambientSize(L);if(st[L]+=(yt-st[L])*Dt,Ct[L]=Qt?f*(.3+.7*gr(Vt*13.7))*at:0,E&&lt[L]+Ct[L]>.02){const Et=st[L]*.2,K=st[L]*.15;for(let Z=0;Z<5;Z++){const ut=B[L]+(Z===1?-Et:Z===2?Et:0),Rt=G[L]+(Z===3?-K:Z===4?K:0),ft=Math.floor((ut-E.x0)/E.cw),It=Math.floor((E.top-Rt)/E.rh);if(ft>=0&&ft<E.colsN&&It>=0&&It<E.rowsN&&E.m[It*E.colsN+ft]){Ct[L]=0,lt[L]*=.3;break}}}lt[L]+=(Ct[L]-lt[L])*Lt}Mt[Ft]=B[L],Mt[Ft+1]=G[L],Mt[Ft+2]=O[L],Mt[Ft+3]=rt[L],dt[Ft]=st[L];const zt=this.state[L];dt[Ft+1]=lt[L]*(zt===De||zt===Ln?this.gainFondo:zt===Jn?this.gainCosas:this.gainPalabras),dt[Ft+2]=this.slot[L],dt[Ft+3]=this.tint[L],lt[L]>.01&&qt++}if(this.metaDirty){const L=this.meta;for(let N=0;N<this.N;N++){const Vt=N*4;L[Vt]=this.birth[N],L[Vt+1]=this.seed[N],L[Vt+2]=this.accent[N],L[Vt+3]=this.level[N]}this.aMeta.needsUpdate=!0,this.metaDirty=!1}this.aPosRot.needsUpdate=!0,this.aData.needsUpdate=!0,this.atlas.flush(),this.visible=qt}_updateCursor(t,e){const i=this.line;let a=0,r=this.lineY;if(i){const u=i.rows[i.rows.length-1];let h=0;for(const d of u)h+=d.adv;a=h/2+this.lineSize*.18}const o=1-Math.exp(-t*14);this.px[0]+=(a-this.px[0])*o,this.py[0]+=(r-this.py[0])*o,this.pz[0]=0,this.rot[0]=0;const l=this.cursorEnabled&&(this.speaking||e<this.speakingUntil||i&&!i.completed),c=.5+.5*Math.sin(e*5.5);this.alphaT[0]=l?$t(.18+c*.15+this.rms*1.3,0,.95):0,this.alpha[0]+=(this.alphaT[0]-this.alpha[0])*(1-Math.exp(-t*10)),this.size[0]=this.lineSize*(.92+this.rms*.5)}_glitchMove(t,e,n,i){const a=this.tx[t]+n-this.px[t],r=this.ty[t]+i-this.py[t],o=a*a+r*r;if(o<9)return this.px[t]+=a,this.py[t]+=r,this.pz[t]+=(this.tz[t]-this.pz[t])*.3,this.vx[t]=this.vy[t]=this.vz[t]=0,1;const l=Math.floor(e*12+this.seed[t]*5);if(l!==this.gph[t]){this.gph[t]=l;const c=Math.sqrt(o),u=c<30?1:.28+.45*Math.random(),h=Math.floor(this.py[t]/36),d=(gr(Math.sin(h*12.9898+l*78.233)*43758.5453)-.5)*Math.min(160,c*.7);this.px[t]+=a*u+(u<1?d:0),this.py[t]+=r*u,this.pz[t]+=(this.tz[t]-this.pz[t])*u,this.vx[t]=this.vy[t]=this.vz[t]=0}return 0}setBackdrop(t,{fall:e=!0}={}){this.backdropOn=!!t,t||(this.clearWallFx(),this._bdClear(e))}setBackdropHoles(t=[]){this.backdropHoles=t}setShape(t,{polaridad:e="negativo",duracion:n=20,chars:i=!1,glifos:a="brillo"}={}){if(!t||!t.tone&&!t.length){this.shape&&this.onTransition?.(.45),this.shape=null;return}const r=t.tone&&["rampa","hibrido","estructura"].includes(a)?a:null,o=i||r||e==="positivo"?"positivo":"negativo";this.shapeId=(this.shapeId||0)+1,t.tone?this.shape={tone:t.tone,accent:t.accent,gw:t.gw,gh:t.gh,pol:o,id:this.shapeId,until:this.time+n,glifos:r}:this.shape={grid:t,gw:Math.max(...t.map(l=>l.length)),gh:t.length,pol:o,chars:i,id:this.shapeId,until:this.time+n},this.bdFill=null,this.onTransition?.(r?.3:.75)}setBackdropFill(t){this.bdFill=t>0?{t0:this.time,dur:t}:null}_shapeGlyphPrep(t){const e=this.backdrop,n=this.atlas,i=new Set(yo);for(let a=0;a<e.cells.length&&i.size<70;a+=3)e.cells[a].ch!==" "&&i.add(e.cells[a].ch);if(t.ramp=[...i].sort((a,r)=>n.ink[n.slot(a,e.kind)]-n.ink[n.slot(r,e.kind)]),t.glifos==="estructura"){const{gw:a,gh:r,tone:o}=t;t.gx=new Float32Array(a*r),t.gy=new Float32Array(a*r);const l=(c,u)=>o[$t(u,0,r-1)*a+$t(c,0,a-1)];for(let c=0;c<r;c++)for(let u=0;u<a;u++)t.gx[c*a+u]=l(u+1,c)-l(u-1,c),t.gy[c*a+u]=(l(u,c+1)-l(u,c-1))*.5}}_shapeGlyph(t,e,n,i){const a=this.backdrop;t.ramp||this._shapeGlyphPrep(t);const r=o=>t.ramp[Math.min(t.ramp.length-1,Math.floor($t((o-.1)/.9,0,.999)*t.ramp.length))];if(e.gch=null,e.gcls=-1,e.gk=a.kind,e.acc=0,t.glifos==="hibrido"){e.gcls=i<.26?0:i<.46?1:i<.7?2:3,e.alpha=[.42,.55,.76,.92][e.gcls],e.gcls===3&&(e.gk="bold");return}if(t.glifos==="estructura"&&n>=0){const o=t.gx[n],l=t.gy[n];if(Math.hypot(o,l)>.2){const c=(Math.atan2(l,o)*180/Math.PI+180)%180;e.gch=c<22.5||c>=157.5?"|":c<67.5?"/":c<112.5?"_":"\\",e.gk="bold",e.alpha=1,e.acc=this.edgeAccent?1:0;return}e.gch=r(i),e.alpha=.4+.45*i;return}e.gch=r(i),e.alpha=.55+.45*i}_shapeEdge(t,e){const n=this.backdrop;return this._shapeHides(t+n.cw,e)||this._shapeHides(t-n.cw,e)||this._shapeHides(t,e+n.rh)||this._shapeHides(t,e-n.rh)}_shapeHides(t,e){if(this.shape.tone){const a=this._toneIndex(t,e),r=a<0?0:this.shape.tone[a];return this.shape.pol==="positivo"?r<.1:r>.5}const n=this._shapeChar(t,e),i=this.shape.chars?!!n&&n!==" ":n==="#";return this.shape.pol==="positivo"?!i:i}_toneIndex(t,e){const n=this.shape,i=this.backdrop,a=(i.top-i.bottom)/n.gh,r=a/2,o=Math.floor((t-(this.focus.cx-r*n.gw/2))/r),l=Math.floor((i.top-e)/a);return o>=0&&o<n.gw&&l>=0&&l<n.gh?l*n.gw+o:-1}_shapeChar(t,e){const n=this.shape,i=this.backdrop;let a,r;if(n.chars)a=Math.floor((t-(this.focus.cx-n.gw*i.cw/2))/i.cw),r=Math.floor((i.top-e)/i.rh-(i.rowsN-n.gh)/2);else{const o=(i.top-i.bottom)/n.gh,l=o/2;a=Math.floor((t-(this.focus.cx-l*n.gw/2))/l),r=Math.floor((i.top-e)/o)}return a>=0&&r>=0&&r<n.gh&&n.grid[r][a]||null}_bdGeom(){const t=Math.round($t(this.bdRows,10,60)),e=this.H*.45,n=-this.H*.45,i=(e-n)/t,a=i*1.12,r=this._k("mono"),o=this.atlas.adv(this.atlas.slot("M",r))*a,l=Math.max(8,Math.floor(this.W*.94/o));return{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:r,cw:o,colsN:l,x0:-(l*o)/2,x1:l*o/2}}_bdBuild(){const{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:r,cw:o,colsN:l,x0:c,x1:u}=this._bdGeom(),h=[];for(let p=0;p<t;p++)for(let g=0;g<l;g++)h.push({x:c+(g+.5)*o,y:e-(p+.5)*i,ch:" ",i:-1,at:0,k:h.length});this.backdrop={rowsN:t,colsN:l,rh:i,size:a,cw:o,kind:r,cells:h,top:e,bottom:n,x0:c,x1:u,tick:0,ver:this.corpusChars,next:null,rw:0,fx:new Uint8Array(h.length),fxVer:-1};const d=this._bdText(h.length);h.forEach((p,g)=>p.ch=d[g]||" ")}_bdText(t){const e=this.corpus.slice(-1600).split(/\s+/).filter(Boolean).slice(-60);e.length||e.push("flat");let n="",i=Math.random()*e.length|0;for(;n.length<t;)n+=e[i++%e.length]+" ";return this._u(n)}_bdUpdate(t,e){if(!this.backdropOn)return;this.backdrop||this._bdBuild();const n=this.backdrop;if(n.tick+=t,n.tick<.06)return;const i=n.tick;if(n.tick=0,this.corpusChars!==n.ver&&!n.next&&(n.next=this._bdText(n.cells.length),n.rw=0,n.ver=this.corpusChars),n.next){for(let d=0,p=Math.max(70,Math.round(Math.max(1e3,n.cells.length/6)*i));d<p&&n.rw<n.cells.length;d++,n.rw++){const g=n.cells[n.rw];g.ch=n.next[n.rw]||" ",!(g.i<0||this.shape?.chars||this.shape?.glifos&&g.sid===this.shape.id&&(g.gch||g.ch!==" "))&&(g.ch===" "?this._bdDrop(g,e):(this.slot[g.i]=this.atlas.slot(g.ch,n.kind),this.birth[g.i]=e,g.shown=g.ch,g.sk=n.kind))}n.rw>=n.cells.length&&(n.next=null),this.metaDirty=!0}this.shape&&this.time>this.shape.until&&(this.setShape(null),this.refillSecs&&this.setBackdropFill(this.refillSecs));const a=this._bdHoles();this.wallFx?this._wallFxStep(e,a):this.bigWords.length&&this.clearWallFx(),this._fxRecompute(a);const r=n.fx,o=this.bdFill,l=o?Math.floor(n.cells.length*$t((e-o.t0)/o.dur,.04,1)):n.cells.length;let c=Math.max(60,Math.round(Math.max(1400,n.cells.length/6)*i));for(let d=0;d<n.cells.length;d++){const p=n.cells[d];p.i>=0&&this.state[p.i]!==Ln&&(p.i=-1,p.at=e+1);const g=this.shape;if(g&&p.sid!==g.id)if(p.sid=g.id,p.hide=this._shapeHides(p.x,p.y),g.tone){const T=this._toneIndex(p.x,p.y),w=T<0?0:g.tone[T];g.glifos?(this._shapeGlyph(g,p,T,w),p.i>=0&&this.birth[p.i]>e-10&&(this.birth[p.i]=e-10,this.metaDirty=!0)):(p.gch=null,p.gcls=-1,p.alpha=g.pol==="positivo"?.22+.78*w:.82*(1-.75*Math.min(1,w/.5)),p.acc=this.edgeAccent&&T>=0&&g.accent&&g.accent[T]?1:0)}else p.gch=null,p.gcls=-1,p.acc=this.edgeAccent&&!p.hide&&this._shapeEdge(p.x,p.y)?1:0,p.alpha=p.acc?1:.82;else!g&&p.sid&&(p.sid=0,p.hide=!1,p.acc=0,p.alpha=.82,p.gch&&p.ch===" "&&p.i>=0&&this._bdDrop(p,e,!1),p.gch=null,p.gcls=-1);const _=r[d];if(_===2){p.i>=0&&(this._bdDrop(p,e,!1),p.at=e+.4+Math.random()*.8);continue}if(a.length&&this._inHoles(p.x,p.y,n.cw*.5,a)||g&&p.hide||_===1||this.backdropOnlyShape&&!g){p.i>=0&&this._bdDrop(p,e,Math.random()<.05);continue}if(p.i>=0){const T=g?p.acc:0,w=g?T?1:p.alpha:.82;(this.accent[p.i]!==T||Math.abs(this.talpha[p.i]-w)>.01)&&(this.accent[p.i]=T,this.talpha[p.i]=w,this.metaDirty=!0)}let m=this.shape?.chars?this._shapeChar(p.x,p.y)||" ":p.ch,f=n.kind;g&&g.glifos&&p.sid===g.id&&(p.gch?(m=p.gch,f=p.gk):p.gcls>=0&&m!==" "&&(m=p.gcls===0?"·":p.gcls===1?m.toLowerCase():m.toUpperCase(),f=p.gk)),p.i>=0&&(p.shown!==m||(p.sk||n.kind)!==f)&&m!==" "&&(this.slot[p.i]=this.atlas.slot(m,f),g&&g.glifos||(this.birth[p.i]=e),p.shown=m,p.sk=f,this.metaDirty=!0),p.i<0&&m!==" "&&(d<l||this.shape?.chars||g?.glifos)&&e>=p.at&&c-- >0&&this._bdPlace(p,e,m,f)}const u=(.8+5*this.phys.intensidad+14*this.rms)*i;let h=Math.floor(u)+(Math.random()<u%1?1:0);for(;h-- >0;){const d=n.cells[Math.random()*n.cells.length|0];d.i>=0&&this._bdDrop(d,e)}}_bdWrite(t){this.backdrop||this._bdBuild();const e=this.backdrop,n=this.time,i=[...this._u(t+" ")];let a=e.wc||0;a%e.colsN+i.length>e.colsN&&(a=(Math.floor(a/e.colsN)+1)*e.colsN);for(let r=0;r<8;r++){const o=a%e.colsN,l=e.x0+o*e.cw,c=e.x0+(o+i.length)*e.cw,u=this._blockedEnd(l,c)??this.seams.find(d=>d>l&&d<c);if(u==null)break;const h=Math.ceil((u-e.x0)/e.cw)+1;a=h+i.length>e.colsN?(Math.floor(a/e.colsN)+1)*e.colsN:Math.floor(a/e.colsN)*e.colsN+h}for(const r of i){a%=e.cells.length;const o=e.cells[a++];o.ch=r,!(o.i<0||this.shape?.glifos&&o.sid===this.shape.id&&(o.gch||r!==" "))&&(r===" "?this._bdDrop(o,n,!1):(this.slot[o.i]=this.atlas.slot(r,e.kind),this.birth[o.i]=n,o.shown=r,o.sk=e.kind,this.talpha[o.i]=1))}e.wc=a%e.cells.length,this.onTransition?.(.15),this.metaDirty=!0}_bdPlace(t,e,n=t.ch,i=this.backdrop.kind){const a=this.backdrop,r=this._allocParticle(!1);if(r<0)return;this.state[r]=Ln,this.grp[r]=0,this.px[r]=t.x+(Math.random()-.5)*a.cw*6,this.py[r]=t.y,this.pz[r]=0,this.alpha[r]=0,this.tx[r]=t.x,this.ty[r]=t.y,this.tz[r]=0,this.trot[r]=0,this.rot[r]=0,this.tsize[r]=a.size,this.size[r]=a.size,this.talpha[r]=.82,this.pslot[r]=this.atlas.slot(n,i),t.shown=n,t.sk=i,this.ptint[r]=0,this.paccent[r]=0,this.delay[r]=e+Math.random()*.4;const o=!!(this.shape&&this.shape.glifos&&t.sid===this.shape.id);this.birth[r]=o?this.delay[r]-10:this.delay[r],this.level[r]=.1,t.i=r,this.cellOf[r]=t.k+1,this.metaDirty=!0}_bdDrop(t,e,n=!0){const i=t.i;t.i=-1,t.at=e+1.5+Math.random()*5,!(i<0||this.state[i]!==Ln)&&(this.cellOf[i]=0,this.state[i]=De,this.pslot[i]=-1,this.keepFall[i]=n?1:0,n||(this.alpha[i]*=.4),this.vx[i]=(Math.random()-.5)*10,this.vy[i]=-5,this.life[i]=0)}_bdClear(t=!0){if(this.backdrop){for(const e of this.backdrop.cells)e.i>=0&&this._bdDrop(e,this.time,t);this.backdrop=null}}_bdHoles(){const t=this.backdropHoles.slice();return this.title?.rect&&t.push(this.title.rect),this.titleFade&&(this.time<this.titleFade.until?t.push(this.titleFade.rect):this.titleFade=null),this.line?.rect&&t.push(this.line.rect),this.figure&&t.push(this.figure),t}_inHoles(t,e,n,i){for(const a of i)if(a.k){const r=a.rect;if(t<r.x0-n||t>r.x1+n||e<r.y0-n||e>r.y1+n)continue;if(!a.mask)return!0;for(const[o,l]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const c=Math.round((t+o-a.cx)/a.k+a.ox),u=Math.round(a.oy-(e+l-a.cy)/a.k);if(c>=0&&c<mt&&u>=0&&u<mt&&a.mask[u*mt+c]>.5)return!0}}else if(t>a.x0&&t<a.x1&&e>a.y0&&e<a.y1)return!0;return!1}resetCorpus(t){this.corpus=(t||this.idleText).trim()||this.idleText,this.corpusChars=0,this.cursorC=0}setSceneDensity(t){this.sceneDensity=$t(t,0,1)}clearScene(){if(this.backdropHoles=[],this.clearFlow(),this.setShape(null),this.titleFade=null,this.clearSparse(),this.clearWallFx(),this.line){const t=this.line;this.line=null;for(const e of t.rows)this._releaseEntries(e)}this.releaseFigure(!0),this.clearTitle(),this.clearWords(),this.speaking=!1,this.speakingUntil=0}showTitle(t,{cy:e=0,maxSize:n=.13}={}){this.clearTitle();const i=this._u(String(t||"")).split(/\s[-–—]\s|\n/).map(y=>y.trim().split(/\s+/).filter(Boolean)).filter(y=>y.length);if(!i.flat().length)return;const r=this.atlas,o=this.brandAll?"brand":"serif",l=y=>[...y].map(P=>r.slot(P,o)),c=(y,P)=>l(y).reduce((E,A)=>E+r.adv(A)*P,0);let u=$t(this.H*n,40,200),h=[];for(let y=0;y<12;y++){const P=this.focus.w*.86,E=u*.3;h=[];let A=!0;for(const C of i){let b=[],S=0;for(const I of C){const $=c(I,u);$>P&&(A=!1),b.length&&S+E+$>P&&(h.push(b),b=[],S=0),S+=(b.length?E:0)+$,b.push(I)}b.length&&h.push(b)}if(A&&h.length*u*1.05<=this.H*.62)break;u*=.86}const d=this.time,p=[],g=Math.random(),_=u*1.02,m=e*this.H+(h.length-1)*_/2;let f=0;h.forEach((y,P)=>{const A=[...y.join(" ")].map(S=>S===" "?-1:r.slot(S,o)),C=A.reduce((S,I)=>S+(I<0?u*.3:r.adv(I)*u),0);let b=this.focus.cx-C/2;for(const S of A){const I=S<0?u*.3:r.adv(S)*u;if(S>=0){const $=this._allocParticle(!0);if($<0)break;this.state[$]=mi,this.grp[$]=g,this.tx[$]=b+I/2,this.ty[$]=m-P*_,this.tz[$]=0,this.trot[$]=0,this.tsize[$]=u,this.talpha[$]=1,this.pslot[$]=S,this.ptint[$]=0,this.paccent[$]=0,this.delay[$]=d+.15+f*.05,this.birth[$]=this.delay[$]+.7,this.level[$]=.35,p.push($),f++}b+=I}});const T=Math.max(...h.map(y=>c(y.join(" "),u)+u*.3*(y.length-1)))/2,w=u*.35;this.title={text:t,idx:p,rect:{x0:this.focus.cx-T-w,x1:this.focus.cx+T+w,y0:m-(h.length-1)*_-u*.62-w,y1:m+u*.62+w}},this.metaDirty=!0,this.onTransition?.(.6)}dissolveTitle(t=2.4){if(!this.title)return;const e=this.time,n=this.title.idx.filter(i=>this.state[i]===mi).sort(()=>Math.random()-.5);n.forEach((i,a)=>{this.state[i]=xe;const r=e+a/Math.max(1,n.length)*t+Math.random()*.15;this.breaking.push({i,jumpAt:r,at:r+.3+Math.random()*.3,span:this.H*.07})}),this.title.rect&&(this.titleFade={rect:this.title.rect,until:e+t+.5}),this.title=null,this.onTransition?.(.5)}crumbleCells(t,e){const n=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!n.length||!t.length)return;const i=this.time,a="brand",r=[...t].sort((l,c)=>c.y-l.y||l.x-c.x);let o=0;for(const l of r){const c=this._allocParticle(!1);if(c<0)break;const u=this.atlas.slot(n[o++%n.length],a),h=l.s*2.9;this.state[c]=xe,this.grp[c]=Math.random(),this.px[c]=this.tx[c]=l.x,this.py[c]=this.ty[c]=l.y,this.pz[c]=this.tz[c]=0,this.vx[c]=this.vy[c]=this.vz[c]=0,this.rot[c]=this.trot[c]=0,this.size[c]=this.tsize[c]=h,this.alpha[c]=this.talpha[c]=1,this.slot[c]=u,this.pslot[c]=-1,this.tint[c]=this.ptint[c]=0,this.accent[c]=this.paccent[c]=0,this.delay[c]=i,this.birth[c]=i-10,this.level[c]=.35;const d=i+l.at;this.breaking.push({i:c,jumpAt:d+.12+Math.random()*.25,at:d+.45+Math.random()*.4,span:l.s*5,fall:!0})}this.metaDirty=!0,this.onTransition?.(.5)}clearTitle(){if(this.title){for(const t of this.title.idx)this.state[t]===mi&&(this.state[t]=De,this.pslot[t]=-1,this.vx[t]=(Math.random()-.5)*60,this.vy[t]=10+Math.random()*50,this.life[t]=0);this.title=null,this.onTransition?.(.4)}}wordsDelta(t,e){if(!e)return;this.wordSeen.add(t);const n=(this.wordBufs.get(t)||"")+e,i=n.split(/\s+/),a=/\s$/.test(n)?"":i.pop();for(const r of i)r&&this.placeWord(r);this.wordBufs.set(t,a)}completeWords(t,e){if(this.wordSeen.has(t)){const n=this.wordBufs.get(t);n&&this.placeWord(n)}else for(const n of String(e||"").split(/\s+/))n&&this.placeWord(n);this.wordBufs.delete(t),this.wordSeen.delete(t),this.addCorpus(e)}_wallInit(){const t=Math.round($t(this.wallRows,12,90)),e=this.H*.94/t,n=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*e*1.62,i=Math.floor(this.W*.96/n);this.wall={rowsN:t,colsN:i,rh:e,cw:n,x0:-(i*n)/2,y0:t*e/2,occ:new Int32Array(t*i).fill(-1),cursor:0,words:new Map,nextId:0},this._markSeams(this.wall)}_placeWallWord(t,e){this.wall||this._wallInit();const n=this.wall,i=this.wallUpper?t.toUpperCase():t,a=[...i].length,r=Math.random();let o=r<.72?1:r<.93?2:3;for(e&&(o=Math.max(o,this.rms>.6?3:2));o>1&&(a+1)*o>n.colsN;)o--;const l=Math.min(n.colsN,a*o),c=o,u=(A,C)=>{if(A+o>n.rowsN||C+l>n.colsN)return!1;for(let b=0;b<o;b++)for(let S=-1;S<l+c&&C+S<n.colsN;S++)if(!(C+S<0)&&n.occ[(A+b)*n.colsN+C+S]!==-1)return!1;return!0},h=n.rowsN*n.colsN;let d=-1;for(let A=0;A<h;A++){const C=(n.cursor+A)%h;if(u(C/n.colsN|0,C%n.colsN)){d=C;break}}if(d<0){let A=n.cursor/n.colsN|0,C=n.cursor%n.colsN;C+l>n.colsN&&(A++,C=0),A+o>n.rowsN&&(A=0),d=A*n.colsN+C}const p=d/n.colsN|0,g=d%n.colsN,_=new Set;for(let A=0;A<o;A++)for(let C=0;C<l+c&&g+C<n.colsN;C++){const b=n.occ[(p+A)*n.colsN+g+C];b!==-1&&_.add(b)}for(const A of _)this._wallEvict(A);const m=n.nextId++,f=[];for(let A=0;A<o;A++)for(let C=0;C<l&&g+C<n.colsN;C++){const b=(p+A)*n.colsN+g+C;n.occ[b]=m,f.push(b)}n.cursor=(d+l+c)%h;const T=this.time,w=.5+Math.random()*.5,y=$t(Math.max(.15,this.rms),0,1),P=n.rh*o*1.62,E=[];[...i].forEach((A,C)=>{if(C*o>=l)return;const b=this._allocParticle();b<0||(this.state[b]=xe,this.grp[b]=0,this.slot[b]=this.atlas.slot(A,this._k("mono")),this.pslot[b]=-1,this.tint[b]=Math.random()*.3,this.accent[b]=0,this.tx[b]=n.x0+(g+C*o+o/2)*n.cw,this.ty[b]=n.y0-(p+o/2)*n.rh,this.tz[b]=0,this.trot[b]=0,this.tsize[b]=P,this.talpha[b]=w,this.px[b]=this.tx[b],this.py[b]=this.ty[b],this.pz[b]=0,this.vx[b]=this.vy[b]=this.vz[b]=0,this.rot[b]=0,this.size[b]=P,this.alpha[b]=0,this.delay[b]=T+C*.03,this.birth[b]=this.delay[b],this.level[b]=y*.5,this.words.push(b),E.push(b))}),n.words.set(m,{cells:f,idx:E}),this.metaDirty=!0}_placeArtistWord(t){this.wall||this._wallInit();const e=this.wall;e.order=e.order||[];const n=this.wallUpper?t.toUpperCase():t,i=[...n].length,a=Math.random();let r=a<.42?1:a<.64?2:a<.79?3:a<.89?5:a<.96?8:12;const o=vn(t);for((this.keywords.has(o)||this.rms>.7)&&(r=Math.max(r,5)),fa.has(o)||o.length<=2?r=Math.min(r,2):o.length<=3&&(r=Math.min(r,3));r>1&&(i*r>e.colsN*.92||r>e.rowsN*.4);)r--;const l=this.artistCross&&Math.random()<.5&&i*r<=e.rowsN,c=l?r:i*r,u=l?i*r:r,h=(C,b)=>{if(!this.shape||!this.backdrop)return!1;for(let S=0;S<i;S++){const I=e.x0+(b+(l?0:S*r)+r/2)*e.cw,$=e.y0-(C+(l?S*r:0)+r/2)*e.rh,B=e.rh*r*.5;for(const[G,O]of[[0,0],[-B,-B],[B,-B],[-B,B],[B,B]])if(!this._shapeHides(I+G,$+O))return!0}return!1},d=(C,b)=>{if(C<0||b<0||C+u>e.rowsN||b+c>e.colsN||h(C,b))return!1;for(let S=-1;S<=u;S++){const I=C+S;if(!(I<0||I>=e.rowsN))for(let $=-1;$<=c;$++){const B=b+$;if(!(B<0||B>=e.colsN)&&e.occ[I*e.colsN+B]!==-1)return!1}}return!0};let p=null;for(let C=0;C<4&&!p;C++){for(let b=0;b<160;b++){const S=Math.floor(Math.random()*(e.rowsN-u+1)),I=Math.floor(Math.random()*(e.colsN-c+1));if(d(S,I)){p=[S,I];break}}if(!p)for(let b=0;b<3&&e.order.length;b++)this._wallBreak(e.order.shift())}if(!p)return;const[g,_]=p,m=e.nextId++,f=[];for(let C=0;C<u;C++)for(let b=0;b<c;b++){const S=(g+C)*e.colsN+_+b;e.occ[S]=m,f.push(S)}const T=this.time,w=e.rh*r*1.62,y=[],P=r>=5&&(this.keywords.has(vn(t))||Math.random()<.35)?1:0;[...n].forEach((C,b)=>{const S=this._allocParticle();S<0||(this.state[S]=xe,this.grp[S]=0,this.pslot[S]=this.atlas.slot(C,this._k("mono")),this.ptint[S]=0,this.paccent[S]=P,this.tx[S]=e.x0+(_+(l?0:b*r)+r/2)*e.cw,this.ty[S]=e.y0-(g+(l?b*r:0)+r/2)*e.rh,this.tz[S]=0,this.trot[S]=this.rot[S]=0,this.tsize[S]=this.size[S]=w,this.talpha[S]=r>=5?1:.6+Math.random()*.4,this.px[S]=this.tx[S]+(Math.random()-.5)*e.cw*Math.min(10,r*2),this.py[S]=this.ty[S],this.pz[S]=0,this.vx[S]=this.vy[S]=this.vz[S]=0,this.alpha[S]=0,this.delay[S]=T+b*.03,this.birth[S]=this.delay[S],this.level[S]=.2,this.words.push(S),y.push(S))}),e.words.set(m,{cells:f,idx:y}),e.order.push(m),this.metaDirty=!0,this.onTransition?.(r>=5?.3:.1);let E=0,A=0;for(let C=0;C<e.occ.length;C++)e.occ[C]!==-2&&A++,e.occ[C]>=0&&E++;if(E/A>.45)for(;e.order.length>1&&E/A>.3;){const C=e.order.shift();E-=e.words.get(C)?.cells.length||0,this._wallBreak(C)}}_wordK(t,e=[.45,.68,.82,.92,.98]){const n=Math.random(),i=vn(t);let r=[1,2,3,5,8,12][e.findIndex(o=>n<o)]??12;return(this.keywords.has(i)||this.rms>.7)&&(r=Math.max(r,5)),fa.has(i)||i.length<=2?r=Math.min(r,2):i.length<=3&&(r=Math.min(r,3)),r}_spawnLetters(t,e,n,{accent:i=0,alpha:a=1}={}){const r=this.time,o=[];return[...t].forEach((l,c)=>{const u=this._allocParticle();if(u<0)return;const h=n(c);this.state[u]=xe,this.grp[u]=0,this.pslot[u]=this.atlas.slot(l,this._k("mono")),this.ptint[u]=0,this.paccent[u]=i,this.tx[u]=h.tx,this.ty[u]=h.ty,this.px[u]=h.px??h.tx,this.py[u]=h.py??h.ty,this.tz[u]=this.pz[u]=0,this.trot[u]=this.rot[u]=0,this.tsize[u]=this.size[u]=e,this.talpha[u]=a,this.alpha[u]=0,this.vx[u]=this.vy[u]=this.vz[u]=0,this.delay[u]=r+c*.03,this.birth[u]=this.delay[u],this.level[u]=.2,o.push(u)}),this.metaDirty=!0,o}_placeFlowWord(t){this.wall||this._wallInit();const e=this.wall,n=this.wallUpper?t.toUpperCase():t,i=[...n].length;return this.flowMode==="sedimento"?this._placeSediment(t,n,i,e):this._placeScore(t,n,i,e)}_placeSediment(t,e,n,i){let a=Math.min(5,this._wordK(t,[.42,.7,.88,1,1]));for(;a>1&&n*a>i.colsN*.9;)a--;const r=Math.min(i.colsN,n*a+(a>1?1:0));i.sky=i.sky||new Int32Array(i.colsN);let o=0,l=1/0;for(let d=0;d<48;d++){const p=Math.floor(Math.random()*(i.colsN-r+1));if(d<44&&this._crossesSeam(i.x0+p*i.cw,i.x0+(p+r)*i.cw,i.cw*.5))continue;let g=0;for(let m=p;m<p+r;m++)g=Math.max(g,i.sky[m]);const _=g+Math.random()*1.5;_<l&&(l=_,o=p)}const c={text:e,k:a,c0:o,wC:r,idx:[],accent:a>=5&&Math.random()<.4?1:0},u=i.rh*a*1.62;c.idx=this._spawnLetters(e,u,()=>({tx:0,ty:0}),{accent:c.accent,alpha:a>=5?1:.8}),this.flow.push(c),this._restack(!0,c);let h=0;for(let d=0;d<i.colsN;d++)h=Math.max(h,i.sky[d]);if(h>i.rowsN*.5){const d=Math.max(1,Math.ceil(this.flow.length*.25));for(const p of this.flow.splice(0,d))this._breakLetters(p.idx,this.time,i.cw*4);this._restack(!1),this.onTransition?.(.12)}}_restack(t,e=null){const n=this.wall;t||n.sky.fill(0);const i=t?[e]:this.flow;for(const a of i){let r=0;for(let l=a.c0;l<a.c0+a.wC;l++)r=Math.max(r,n.sky[l]);for(let l=a.c0;l<a.c0+a.wC;l++)n.sky[l]=r+a.k;const o=-n.y0+(r+a.k/2)*n.rh;a.idx.forEach((l,c)=>{this.tx[l]=n.x0+(a.c0+c*a.k+a.k/2)*n.cw,this.ty[l]=o,this.px[l]=this.tx[l],this.py[l]=t?Math.min(this.H/2,o+(5+a.k)*n.rh):o})}}_placeScore(t,e,n,i){if(!this.lanes){const p=[1,3,2,5,1];let g=(p.reduce((_,m)=>_+m*i.rh,0)+i.rh*2.6*(p.length-1))/2;this.lanes=p.map((_,m)=>{const f={k:_,y:g-_*i.rh/2,v:this.H*(.4/(.6+_*.3))*(m%2?1:1.15),cur:0,tail:-1/0};return g-=_*i.rh+i.rh*2.6,f})}const a=this._wordK(t,[.4,.62,.8,.95,1]),r=this.lanes.slice().sort((p,g)=>Math.abs(p.k-a)-Math.abs(g.k-a)||p.tail-g.tail)[0],o=r.k,l=i.rh*o*1.62,c=i.cw*o,u=c*n,h=Math.max(this.W*(-.1+Math.random()*.3),r.tail+c*1.2);r.tail=h+u;const d={lane:r,x:h,width:u,adv:c,idx:[]};d.idx=this._spawnLetters(e,l,p=>({tx:h+c*(p+.5),ty:r.y}),{accent:o>=5&&Math.random()<.5?1:0,alpha:o>=3?1:.8}),this.flow.push(d)}_flowUpdate(t){if(this.flowMode==="partitura"){this.flowLead=0;for(const e of this.lanes||[]){const n=Math.max(0,e.tail-this.W/2)/(this.W*.25);e.cur=e.v*(1+n),e.tail-=e.cur*t,this.flowLead=Math.max(this.flowLead,e.cur*.2)}for(let e=this.flow.length-1;e>=0;e--){const n=this.flow[e];if(n.x-=n.lane.cur*t,n.idx.forEach((i,a)=>{this.state[i]===xe&&(this.tx[i]=n.x+n.adv*(a+.5),this.px[i]=this.tx[i])}),n.x+n.width<-this.W/2-n.adv){for(const i of n.idx)this.state[i]===xe&&(this.state[i]=De,this.alpha[i]=0,this.pslot[i]=-1);this.flow.splice(e,1)}}}}clearFlow(){for(const t of this.flow)this._breakLetters(t.idx,this.time,(this.wall?.cw||10)*8);this.flow=[],this.lanes=null,this.wall&&(this.wall.sky=null)}_wallBreak(t){const e=this.wall,n=e&&e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);this._breakLetters(n.idx,this.time,e.cw*10),e.words.delete(t),e.order&&(e.order=e.order.filter(i=>i!==t))}}breakWordsOverShape(){const t=this.wall||{words:new Map};if(!this.shape||!this.backdrop)return;const e=n=>{const i=this.tsize[n]*.32;for(const[a,r]of[[0,0],[-i,-i],[i,-i],[-i,i],[i,i]])if(!this._shapeHides(this.tx[n]+a,this.ty[n]+r))return!0;return!1};for(const[n,i]of[...t.words])i.idx.some(a=>this.state[a]===xe&&e(a))&&this._wallBreak(n);for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].idx.some(i=>this.state[i]===xe&&e(i))&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}dissolveBackdrop(t=2.6){const e=this.backdrop,n=this.time;if(e){for(const i of e.cells){if(i.i<0)continue;const a=i.i;if(i.i=-1,this.state[a]!==Ln)continue;this.state[a]=xe;const r=n+Math.random()*t;this.breaking.push({i:a,jumpAt:r,at:r+.25+Math.random()*.3,span:e.cw*8})}this.clearWallFx()}}_wallEvict(t){const e=this.wall,n=e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);for(const i of n.idx)this.state[i]===xe&&(this.state[i]=De,this.vy[i]=-10-Math.random()*20,this.life[i]=0);e.words.delete(t)}}placeWord(t){const e=String(t).replace(/^[^\p{L}\p{N}¿¡]+|[^\p{L}\p{N}?!]+$/gu,"");if(!e)return;if(this.maskNext=0,this.sparseMode){this._placeSparse(e);return}if(this.artistWall){this._placeArtistWord(e);return}if(this.flowMode){this._placeFlowWord(e);return}if(this.wordsToBackdrop&&this.backdropOn){this._bdWrite(e);return}if(this.wallMode){const P=this.keywords.has(vn(e))||this.rms>.55||e.length>=9&&Math.random()<.3;this._placeWallWord(e,P);return}const n=this.atlas,a=$t(this.H*.034,20,52)*(.72+Math.pow(Math.random(),1.8)*1.05),r=[...this._u(e)].map(P=>n.slot(P,this._k("serif"))),o=r.reduce((P,E)=>P+n.adv(E)*a,0),l=this.W*.05,c=this.H*.07,u=a*.35;let h=null,d=1/0;for(let P=0;P<56&&d>0;P++){const E=-this.W/2+l+o/2+Math.random()*Math.max(1,this.W-2*l-o),A=-this.H/2+c+Math.random()*(this.H-2*c),C={x0:E-o/2-u,x1:E+o/2+u,y0:A-a*.45-u,y1:A+a*.45+u};let b=0;for(const S of this.wordRects){const I=Math.min(C.x1,S.x1)-Math.max(C.x0,S.x0),$=Math.min(C.y1,S.y1)-Math.max(C.y0,S.y0);I>0&&$>0&&(b+=I*$*S.w)}b<d&&(d=b,h={x:E,y:A,r:C})}for(const P of this.wordRects)P.w*=.995;if(d>0){const P=h.r;this.wordRects=this.wordRects.filter(E=>{const A=Math.min(P.x1,E.x1)>Math.max(P.x0,E.x0)&&Math.min(P.y1,E.y1)>Math.max(P.y0,E.y0);return A&&this._breakLetters(E.idx||[],this.time,a),!A})}const p={...h.r,w:1,idx:[]};this.wordRects.push(p),this.wordRects.length>700&&this.wordRects.shift();const g=this.time,_=(Math.random()-.5)*.06,m=.42+Math.random()*.45,f=$t(Math.max(.15,this.rms),0,1),T=Math.random(),w=(T-.5)*40;let y=h.x-o/2;r.forEach((P,E)=>{const A=n.adv(P)*a,C=this._allocParticle();if(C<0)return;this.state[C]=xe,this.grp[C]=T,this.slot[C]=P,this.pslot[C]=-1,this.tint[C]=Math.random()*.25,this.accent[C]=0;const b=y+A/2-h.x;this.tx[C]=h.x+b*Math.cos(_),this.ty[C]=h.y+b*Math.sin(_),this.tz[C]=w,this.trot[C]=_,this.tsize[C]=a,this.talpha[C]=m,this.px[C]=this.tx[C],this.py[C]=this.ty[C]-a*.25,this.pz[C]=this.tz[C],this.vx[C]=this.vy[C]=this.vz[C]=0,this.rot[C]=_,this.size[C]=a,this.alpha[C]=0,this.delay[C]=g+E*.035,this.birth[C]=this.delay[C],this.level[C]=f*.6,this.words.push(C),p.idx.push(C),y+=A}),this.metaDirty=!0}clearWords(){for(const t of this.words)this.state[t]===xe&&(this.state[t]=De,this.vx[t]=(Math.random()-.5)*40,this.vy[t]=(Math.random()-.5)*40,this.life[t]=0);this.words=[],this.wordRects=[],this.wall=null,this.wordBufs.clear(),this.wordSeen.clear()}_wallFxStep(t,e=[]){const n=this.backdrop;if(!n)return;let i=!1;for(let a=this.bigWords.length-1;a>=0;a--)t>this.bigWords[a].until&&(this._breakLetters(this.bigWords[a].idx,t,n.cw*6),this.bigWords.splice(a,1),i=!0);t>=this.fxNext&&(this.fxNext=t+2+Math.random()*2.5,this.bigWords.length<5&&this._spawnBigWord(t,e)&&(i=!0,this.onTransition?.(.25))),i&&this.fxVer++}_spawnBigWord(t,e=[]){const n=this.backdrop,i=this.corpus.slice(-1600).split(/\s+/).map(h=>h.replace(/[^\p{L}\p{N}]/gu,"")).filter(h=>h.length>=3&&h.length<=10);if(!i.length)return!1;const a=i.filter(h=>this.keywords.has(vn(h))),r=a.length&&Math.random()<.5?a:i.slice(-40),o=this._u(r[Math.floor(Math.random()*r.length)]),l=Math.random();let c=l<.55?2:l<.85?3:4;for(;c>1&&o.length*c>n.colsN*.6;)c--;if(c<2||c>n.rowsN/3)return!1;const u=[...o].length;for(let h=0;h<24;h++){const d=Math.floor(Math.random()*(n.rowsN-c+1)),p=Math.floor(Math.random()*(n.colsN-u*c+1));if(this.bigWords.some(f=>p<f.c0+f.len*f.k+2&&p+u*c+2>f.c0&&d<f.r0+f.k+1&&d+c+1>f.r0)||this._crossesSeam(n.x0+p*n.cw,n.x0+(p+u*c)*n.cw,n.cw)||this._bigWordBlocked(d-1,p-1,c+2,u*c+2,e))continue;const _=[],m=this.keywords.has(vn(o))||Math.random()<.18?1:0;return[...o].forEach((f,T)=>{const w=n.cells[d*n.colsN+p+T*c];if(!w)return;const y=this._allocParticle(!1);y<0||(this.state[y]=xe,this.grp[y]=0,this.tx[y]=w.x+(c-1)*n.cw/2,this.ty[y]=w.y-(c-1)*n.rh/2,this.tz[y]=0,this.px[y]=this.tx[y]+(Math.random()-.5)*n.cw*c*2,this.py[y]=this.ty[y],this.pz[y]=0,this.trot[y]=this.rot[y]=0,this.tsize[y]=this.size[y]=n.size*c,this.talpha[y]=1,this.alpha[y]=0,this.pslot[y]=this.atlas.slot(f,n.kind),this.ptint[y]=0,this.paccent[y]=m,this.delay[y]=t+T*.05,this.birth[y]=this.delay[y],this.level[y]=.1,_.push(y))}),this.bigWords.push({c0:p,r0:d,k:c,len:u,idx:_,until:t+9+Math.random()*10}),this.metaDirty=!0,!0}return!1}_bigWordBlocked(t,e,n,i,a){const r=this.backdrop,o=this.wmask,l=this.shape;for(let c=Math.max(0,t);c<Math.min(r.rowsN,t+n);c++)for(let u=Math.max(0,e);u<Math.min(r.colsN,e+i);u++){const h=c*r.colsN+u;if(o&&o.m.length===r.cells.length&&o.m[h]===1)return!0;const d=r.cells[h];if(a.length&&this._inHoles(d.x,d.y,r.cw*.5,a)||l&&l.pol==="positivo"!==this._shapeHides(d.x,d.y))return!0}return!1}_fxRecompute(t=[]){const e=this.backdrop,n=this.wmask;for(let i=this.bigWords.length-1;i>=0;i--){const a=this.bigWords[i];this._bigWordBlocked(a.r0,a.c0,a.k,a.len*a.k,t)&&(this._breakLetters(a.idx,this.time,e.cw*3),this.bigWords.splice(i,1))}if(e.fx.fill(0),n&&n.any&&n.m.length===e.fx.length)for(let i=0;i<n.m.length;i++)n.m[i]===1&&(e.fx[i]=2);for(const i of this.bigWords)for(let a=i.r0;a<Math.min(e.rowsN,i.r0+i.k);a++)for(let r=i.c0;r<Math.min(e.colsN,i.c0+i.len*i.k);r++)e.fx[a*e.colsN+r]=1;e.fxVer=this.fxVer}_maskUpdate(t){const e=this.backdrop||this._bdGeom();let n=this.wmask;(!n||n.colsN!==e.colsN||n.rowsN!==e.rowsN||n.cw!==e.cw||n.top!==e.top)&&(n=this.wmask={x0:e.x0,top:e.top,cw:e.cw,rh:e.rh,colsN:e.colsN,rowsN:e.rowsN,m:new Uint8Array(e.colsN*e.rowsN),any:!1}),n.m.fill(0),n.any=!1;const i=new Set;for(const u of this.breaking)i.add(u.i);const a=new Set;for(const u of this.bigWords)for(const h of u.idx)a.add(h);const r=(u,h,d,p,g,_=0)=>{const m=Math.max(0,Math.floor((u-d-_-n.x0)/n.cw)),f=Math.min(n.colsN-1,Math.floor((u+d-n.x0)/n.cw)),T=Math.max(0,Math.floor((n.top-h-p)/n.rh)),w=Math.min(n.rowsN-1,Math.floor((n.top-h+p)/n.rh));for(let y=T;y<=w;y++)for(let P=m;P<=f;P++)n.m[y*n.colsN+P]!==1&&(n.m[y*n.colsN+P]=g);T<=w&&m<=f&&(n.any=!0)},o=this.state,l=this.atlas,c=this.flowMode==="partitura";for(let u=1;u<this.N;u++)if(o[u]===xe){if(i.has(u)||this.talpha[u]<=.01)continue;const d=this.tsize[u],p=this.pslot[u]>=0?this.pslot[u]:this.slot[u],g=l.adv(p)*d/2+n.cw*.25,_=d*.31+n.rh*.25,m=a.has(u)?2:1;r(this.tx[u],this.ty[u],g,_,m,c?this.flowLead:0);const f=Math.abs(this.px[u]-this.tx[u]),T=Math.abs(this.py[u]-this.ty[u]);(f>n.cw*.5||T>n.rh*.5)&&r((this.px[u]+this.tx[u])/2,(this.py[u]+this.ty[u])/2,g+f/2,_+T/2,m)}if(this.line)for(const u of this.line.rows)for(const h of u){if(h.i<0||o[h.i]!==vs)continue;const d=this.tsize[h.i];r(this.tx[h.i],this.ty[h.i],l.adv(this.slot[h.i])*d/2+n.cw*.25,d*.36+n.rh*.25,1)}if(n.any)for(const u of this.breaking){const h=u.i;if(t>=u.at||a.has(h))continue;const d=Math.floor((this.px[h]-n.x0)/n.cw),p=Math.floor((n.top-this.py[h])/n.rh);d>=0&&d<n.colsN&&p>=0&&p<n.rowsN&&n.m[p*n.colsN+d]&&(u.jumped=!0,u.at=t)}}clearWallFx(){for(const t of this.bigWords)this._breakLetters(t.idx,this.time,(this.backdrop?.cw||10)*6);this.bigWords=[],this.fxVer++}_breakLetters(t,e,n){for(const i of t)this.state[i]===xe&&(this.tx[i]+=(Math.random()-.5)*n,this.ty[i]+=(Math.random()-.5)*n*.35,this.breaking.push({i,at:e+.25+Math.random()*.35}))}_breakingUpdate(t){if(!this.breaking.length)return;const e=[];for(const n of this.breaking){if(n.jumpAt!=null&&!n.jumped&&t>=n.jumpAt&&(n.jumped=!0,this.tx[n.i]+=(Math.random()-.5)*n.span,this.ty[n.i]+=(Math.random()-.5)*n.span*.35,this.onTransition?.(.12)),t<n.at){e.push(n);continue}if(this.state[n.i]===xe){if(this.state[n.i]=De,this.pslot[n.i]=-1,n.fall){this.keepFall[n.i]=1,this.life[n.i]=0,this.vx[n.i]=(Math.random()-.5)*50,this.vy[n.i]=-(10+Math.random()*60);continue}this.alpha[n.i]=0,this.keepFall[n.i]=0}}this.breaking=e}_sparseWallPick(){const t=this.sparseCfg?.reparto;if(!Array.isArray(t)||!this.walls.length)return-1;const e=this.H*1.2,n=this.walls.map((g,_)=>({...g,i:_})).filter(g=>g.x1-g.x0>=e),i=n.length?n:this.walls.map((g,_)=>({...g,i:_})),a=[...new Set(i.map(g=>g.wi))],r=a.map(g=>Math.max(0,+t[g]||0)),o=r.reduce((g,_)=>g+_,0);if(o<=0)return-1;const l=this.sparseWallN||(this.sparseWallN={}),c=a.reduce((g,_)=>g+(l[_]||0),0)+1;let u=-1,h=-1/0;a.forEach((g,_)=>{if(!r[_])return;const m=r[_]/o*c-(l[g]||0)+Math.random()*.01;m>h&&(h=m,u=g)}),l[u]=(l[u]||0)+1;const d=i.filter(g=>g.wi===u);let p=Math.random()*d.reduce((g,_)=>g+_.x1-_.x0,0);return(d.find(g=>(p-=g.x1-g.x0)<=0)||d[d.length-1]).i}_sparseFigure(){const t=["circulo","espiral","diagonal","onda","columna","constelacion"],e=t[Math.floor(Math.random()*t.length)];let n=this.wallFront||0;const i=this._sparseWallPick();if(i>=0)n=i;else if(this.walls.length>1&&Math.random()>=.5){const h=Math.max(...this.walls.map(_=>_.x1-_.x0))*.3,d=this.walls.map((_,m)=>m).filter(_=>_!==n&&this.walls[_].x1-this.walls[_].x0>=h);d.length||d.push(n);const p=d.reduce((_,m)=>_+(this.walls[m].x1-this.walls[m].x0),0);let g=Math.random()*p;n=d.find(_=>(g-=this.walls[_].x1-this.walls[_].x0)<=0)??d[d.length-1]}const a=this.walls[n],r=a.x1-a.x0,o=(a.x0+a.x1)/2,l=e==="circulo"||e==="espiral"?this.H*.75:e==="columna"?this.H*.35:r*.36,c=Math.max(r*.15,r/2-l),u={kind:e,n:0,total:7+Math.floor(Math.random()*4),wx:o,ww:r,cx:o+(Math.random()*2-1)*c,cy:(Math.random()-.5)*this.H*.2,rot:Math.random()*Math.PI*2,last:null,sc:1};if(this.sparseKeep){u.sc=.5;const h=[];for(const p of new Set(this.sparse.map(g=>g.para))){const g=this.sparse.filter(_=>_.para===p);h.push([g.reduce((_,m)=>_+m.x,0)/g.length,g.reduce((_,m)=>_+m.y,0)/g.length])}let d=-1;for(let p=0;p<40;p++){const g=(Math.random()-.5)*this.W*.7,_=(Math.random()-.5)*this.H*.6,m=h.length?Math.min(...h.map(([f,T])=>Math.hypot((f-g)/this.W,(T-_)/this.H))):Math.random();m>d&&(d=m,u.cx=g,u.cy=_)}}return u}_sparsePoint(t){const e=t.n,n=t.total,i=e/Math.max(1,n-1),a=(t.ww??this.W)*t.sc,r=this.H*t.sc;switch(t.kind){case"circulo":{const o=t.rot+e/n*Math.PI*2;return[t.cx+Math.cos(o)*r*.42,t.cy+Math.sin(o)*r*.3]}case"espiral":{const o=t.rot+e*.9,l=r*(.05+.04*e);return[t.cx+Math.cos(o)*l*1.4,t.cy+Math.sin(o)*l]}case"diagonal":return[t.cx+(i-.5)*a*.62,t.cy+(.5-i)*r*.6*(t.rot>Math.PI?1:-1)];case"onda":return[t.cx+(i-.5)*a*.66,t.cy+Math.sin(i*Math.PI*2+t.rot)*r*.22];case"columna":return[t.cx+(e%2?1:-1)*a*.04,t.cy*(1-t.sc)+(.42-i*.84)*r];default:{const o=t.last||[t.cx,t.cy];t.rot+=(Math.random()-.5)*1.4;let l=o[0]+Math.cos(t.rot)*a*.11,c=o[1]+Math.sin(t.rot)*r*.17;return(Math.abs(l-t.cx)>a*.34||Math.abs(c-t.cy)>r*.32||Math.abs(l-(t.wx??0))>(t.ww??this.W)*.42||Math.abs(c)>this.H*.4)&&(t.rot=Math.atan2(t.cy-o[1],t.cx-o[0])+(Math.random()-.5)*.8,l=o[0]+Math.cos(t.rot)*a*.11,c=o[1]+Math.sin(t.rot)*r*.17),[l,c]}}}_sparseLets(t){const e=$t(+this.sparseCfg.aparecen||100,5,100);if(e>=100||this.sparseKeep)return!0;const n=vn(t);if(this.keywords.has(n))return!0;const i=fa.has(n)||n.length<=2,a=$t(i?(e-50)/50:e/50,0,1),r=this.sparseAcc||(this.sparseAcc={enlace:0,peso:1}),o=i?"enlace":"peso";return r[o]+=a,r[o]<1?!1:(r[o]-=1,!0)}_placeSparse(t){const e=this.time;if(!this._sparseLets(t)){/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++;return}(!this.sparseFig||this.sparseFig.n>=this.sparseFig.total)&&(this.sparseFig=this._sparseFigure(),this.sparseFig.id=this.sparseFigN=(this.sparseFigN||0)+1,this.sparseKeep&&(this.sparseFig.total=14+Math.floor(Math.random()*8)));const n=this.sparseFig;let[i,a]=this._sparsePoint(n);n.n++,n.last=[i,a];const r=$t(this.H*.034,18,48)*1.3,o=Math.random(),l=vn(t),c=this.keywords.has(l),u=this.sparseCfg.tamanos;let h;u==="iguales"?h=1:u==="poca"?h=c||o>.75?2:1:u==="mucha"?h=o>.95?5:c||o>.86?4:o>.7?3:o>.48?2:1:h=c||o>(this.sparseKeep?.93:.86)?3:o>(this.sparseKeep?.72:.6)?2:1,(fa.has(l)||l.length<=2)&&(h=1);const d=r*h,p=[...this._u(t)].map(O=>this.atlas.slot(O,this._k("mono"))),g=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*d,_=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*r,m=r*1.1,f=g*p.length,T=(n.wx??0)-(n.ww??this.W)/2,w=(n.wx??0)+(n.ww??this.W)/2,y=O=>Math.round(($t(O,T+f/2+_,Math.max(T+f/2+_,w-f/2-_))-f/2)/_)*_+f/2,P=O=>Math.round($t(O,-this.H/2+d,this.H/2-d)/m)*m;i=y(i),a=P(a);const E=(O,V,H)=>Math.abs(O.y-H)<(O.k*r+d)*.62&&Math.abs(O.x-V)<(O.w+f)/2+_,A=(O,V)=>{if(!this.shape||!this.backdrop||!this.backdropOnlyShape)return!1;const H=d*.32;for(let q=0;q<p.length;q++){const rt=O-f/2+g*(q+.5);for(const[st,lt]of[[0,0],[-H,-H],[H,-H],[-H,H],[H,H]])if(!this._shapeHides(rt+st,V+lt))return!0}return!1},C=(O,V)=>this.reservedFrac.some(H=>(O+f/2)/this.W+.5>H.x0&&(O-f/2)/this.W+.5<H.x1&&(V+d/2)/this.H+.5>H.y0&&(V-d/2)/this.H+.5<H.y1),b=(O,V)=>!this.sparse.some(H=>E(H,O,V))&&!A(O,V)&&!C(O,V);let S=b(i,a);for(let O=1;O<=12&&!S;O++){const V=P(a+(O%2?1:-1)*Math.ceil(O/2)*m*Math.max(1,h));b(i,V)&&(a=V,S=!0)}if(!S){let O=null,V=1/0;for(let H=0;H<160;H++){const q=.15+H/160*.85,rt=y(i+(Math.random()-.5)*this.W*q),st=P(a+(Math.random()-.5)*this.H*q),lt=Math.hypot((rt-i)/this.W,(st-a)/this.H);lt<V&&b(rt,st)&&(V=lt,O=[rt,st])}O&&([i,a]=O,S=!0)}if(!S)for(let O=this.sparse.length-1;O>=0;O--)E(this.sparse[O],i,a)&&this._breakSparse(this.sparse.splice(O,1)[0],e);const I=[];p.forEach((O,V)=>{const H=this._allocParticle(!1);H<0||(this.state[H]=xe,this.grp[H]=0,this.tx[H]=i-f/2+g*(V+.5),this.ty[H]=a,this.tz[H]=0,this.px[H]=this.tx[H]+(Math.random()-.5)*_*2*h,this.py[H]=this.ty[H]+(Math.random()-.5)*m*.5,this.pz[H]=0,this.trot[H]=this.rot[H]=0,this.tsize[H]=this.size[H]=d,this.talpha[H]=1,this.alpha[H]=0,this.pslot[H]=O,this.ptint[H]=0,this.paccent[H]=h===3?1:0,this.delay[H]=e+V*.0225,this.birth[H]=this.delay[H],this.level[H]=.1,I.push(H))});const $=this.sparseKeep>0,B=Math.max(2,+this.sparseCfg.vida||13);this.sparse.push({idx:I,x:i,y:a,k:h,w:f,para:this.sparsePara,fig:n.id,sent:this.sparseSent,until:$?1/0:e+B*(.77+Math.random()*.46)}),/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++,this.metaDirty=!0,this.onTransition?.(.18);const G=$?160:this.sparseMax;for(;this.sparse.length>G;)this._breakSparse(this.sparse.shift(),e)}newParagraph(){if(this.sparsePara++,this.sparseSent++,this.sparseFig=null,!this.sparseKeep)return;const t=[...new Set(this.sparse.map(e=>e.para))];for(;t.length>=this.sparseKeep;){const e=t.shift();for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].para===e&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}}_breakSparse(t,e){this._breakLetters(t.idx,e,this.H*.12),this.onTransition?.(.22)}_sparseUpdate(t){for(let e=this.sparse.length-1;e>=0;e--)t>this.sparse[e].until&&this._breakSparse(this.sparse.splice(e,1)[0],t)}wipe(){this.setBackdrop(!1,{fall:!1});for(let t=1;t<this.N;t++)this.keepFall[t]=0,this.state[t]===De&&this.rest[t]>0&&this._unrest(t);this.setSceneDensity(0)}clearSparse(){for(const t of this.sparse)this._breakLetters(t.idx,this.time,this.H*.12);this.sparse=[],this.sparseFig=null}stats(){let t=0,e=0,n=0;for(let i=0;i<this.N;i++)this.state[i]===vs?t++:this.state[i]===Jn?e++:(this.state[i]===mi||this.state[i]===xe)&&n++;return{total:this.N,visible:this.visible||0,line:t,figure:e,words:n,mode:this.phys.modo,figureName:this.figure?.name||"—",atlas:`${this.atlas.next}/${this.atlas.capacity}`}}}const sh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const J0=new qc(-1,1,1,-1,0,1);class Q0 extends tn{constructor(){super(),this.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gn([0,2,0,0,2,0],2))}}const tg=new Q0;class Go{constructor(t){this._mesh=new fn(tg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ah extends ds{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Is.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Go(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Yl extends ds{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class eg extends ds{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ng{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Zt);this._width=n.width,this._height=n.height,e=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ah(sh),this.copyPass.material.blending=kn,this.clock=new th}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yl!==void 0&&(r instanceof Yl?n=!0:r instanceof eg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ig extends ds{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const sg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class os extends ds{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Zt(t.x,t.y):new Zt(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(a,r,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new mn(a,r,{type:Bn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new mn(a,r,{type:Bn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),r=Math.round(r/2)}const o=sg;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Zt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=sh;this.copyUniforms=Is.clone(u.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Lr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new zo,this.fsQuad=new Go(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Zt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Zt(.5,.5)},direction:{value:new Zt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}os.BlurDirectionX=new Zt(1,0);os.BlurDirectionY=new Zt(0,1);const ag={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class rg extends ds{constructor(){super();const t=ag;this.uniforms=Is.clone(t.uniforms),this.material=new O0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Go(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function og(s,t,e,n={}){const i=s.getSize(new Zt),a=new ng(s);a.addPass(new ig(t,e));const r=new os(i,n.bloomStrength??.55,n.bloomRadius??.32,n.bloomThreshold??.9);a.addPass(r);const o=new ah(W0);return o.uniforms.uGrain.value=n.grain??.055,o.uniforms.uAberration.value=n.aberration??.0022,a.addPass(o),a.addPass(new rg),{composer:a,bloom:r,film:o,setSize(l,c){a.setSize(l,c),r.setSize(l,c)},render(l){o.uniforms.uTime.value=l,a.render()}}}class lg{constructor(t,e={}){this.url=t,this.handlers=e,this.ws=null,this.backoff=500,this.open=!1,this.lastMessage=0,this._connect(),this._watch=setInterval(()=>{this.open&&performance.now()-this.lastMessage>15e3&&this.send({type:"ping",t:Date.now()}),this.open&&performance.now()-this.lastMessage>3e4&&this.ws?.close()},5e3)}_connect(){let t;try{t=new WebSocket(this.url)}catch{this._schedule();return}this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=500,this.lastMessage=performance.now(),this.handlers.open?.()},t.onmessage=e=>{this.lastMessage=performance.now();let n;try{n=JSON.parse(e.data)}catch{return}const i=this.handlers[n.type];if(i)try{i(n)}catch(a){console.error("[ws] handler",n.type,a)}},t.onclose=()=>{const e=this.open;this.open=!1,e&&this.handlers.close?.(),this._schedule()},t.onerror=()=>{}}_schedule(){clearTimeout(this._t),this._t=setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*1.7,5e3)}send(t){return this.open&&this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}}const xr="charlas-sys.pase";class cg{constructor(t,e={}){this.url=t,this.handlers=e,this.open=!1,this.desde=-1,this.ajustesN=-1,this.enVivo=null,this.pase="";try{this.pase=sessionStorage.getItem(xr)||""}catch{}this._ui(),this._start()}send(){return!0}async _post(t,e){const n=await fetch(`${this.url}${this.url.includes("?")?"&":"?"}a=${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),cache:"no-store"});let i={};try{i=await n.json()}catch{}return{status:n.status,j:i}}async _start(){try{const{status:t,j:e}=await this._post("estado",{});if(t===200&&e.configurado===!1)return this._gate("Falta configurar la página: en el servidor, copiar config.ejemplo.php como config.php y elegir las claves.",!1)}catch{}this.pase?this._poll():this._gate("")}_ui(){const t=document.createElement("form");t.id="ver-gate",t.innerHTML='<p data-msg></p><input type="password" autocomplete="current-password" placeholder="Contraseña" aria-label="Contraseña"><button type="submit">Entrar</button><p class="err" data-err></p>',t.addEventListener("submit",r=>{r.preventDefault(),this._login(t.querySelector("input").value)});const e=document.createElement("div");e.id="ver-chip";const n=new URLSearchParams(location.search),i=n.get("formato")==="pantalla",a=document.createElement("button");a.id="ver-vista",a.type="button",a.textContent=i?"Vista: mi pantalla · ver la sala completa":"Vista: sala completa · ajustar a mi pantalla",a.addEventListener("click",()=>{i?n.delete("formato"):n.set("formato","pantalla"),location.search=n.toString()}),document.body.append(t,e,a),this.gate=t,this.chip=e}_gate(t,e=!0){clearTimeout(this._t),this.gate.querySelector("[data-msg]").textContent=t||"Show en vivo. Escribí la contraseña para entrar.",this.gate.querySelector("input").style.display=e?"":"none",this.gate.querySelector("button").style.display=e?"":"none",this.gate.classList.add("on"),e&&this.gate.querySelector("input").focus()}async _login(t){const e=this.gate.querySelector("[data-err]");e.textContent="";try{const{status:n,j:i}=await this._post("entrar",{clave:t});if(n===200&&i.pase){this.pase=i.pase;try{sessionStorage.setItem(xr,i.pase)}catch{}this.gate.classList.remove("on"),this.gate.querySelector("input").value="",this._poll()}else e.textContent=i.error||`No pude entrar (${n}).`}catch{e.textContent="No pude conectarme. Revisá tu conexión y probá de nuevo."}}_deliver(t){const e=t&&this.handlers[t.type];if(e)try{e(t)}catch(n){console.error("[relé] manejador",t.type,n)}}async _poll(){clearTimeout(this._t);let t=500;try{const{status:e,j:n}=await this._post("sub",{pase:this.pase,desde:this.desde,ajustes_n:this.ajustesN});if(e===401){this.pase="";try{sessionStorage.removeItem(xr)}catch{}return this._setOpen(!1),this._gate("La sesión venció. Escribí la contraseña de nuevo.")}if(e!==200)throw new Error(n.error||`HTTP ${e}`);this._setOpen(!0);const i=n.instantanea,a=i?i.ajustes:n.ajustes;a&&this._deliver({type:"settings",settings:a}),i?.escena&&this._deliver(i.escena),this.ajustesN=n.ajustes_n??this.ajustesN;for(const r of n.eventos||[])this._deliver(r.m);this.desde=n.n??this.desde,this._live(!!n.en_vivo),n.en_vivo||(t=2500)}catch{this._setOpen(!1),this._live(!1,"Sin conexión con la página. Reintentando…"),t=3e3}this._t=setTimeout(()=>this._poll(),document.hidden?Math.max(t,2e3):t)}_setOpen(t){t!==this.open&&(this.open=t,(t?this.handlers.open:this.handlers.close)?.())}_live(t,e=""){const n=e||(t?"● EN VIVO":"La sala no está transmitiendo en este momento");this.chip.textContent!==n&&(this.chip.textContent=n),this.chip.classList.toggle("vivo",t),this.chip.classList.toggle("on",!0),t!==this.enVivo&&(this.enVivo=t,this.handlers.en_vivo?.({en_vivo:t}))}}let Mr=null;async function hg(s,t=new URL("api.php",location.href).href){Mr||(Mr=fetch(`${t}${t.includes("?")?"&":"?"}a=logos`,{method:"POST",body:"{}",cache:"no-store"}).then(n=>n.ok?n.json():{}).then(n=>n.logos||{}).catch(()=>({})));const e=String(s||"").replace(/^\/+|\/+$/g,"");return((await Mr)[e]||[]).map(n=>new URL(n,t).href)}function ug(s,t){for(let e=0;e<s;e++){const n=Math.random(),i=Math.random(),a=2*Math.PI*n,r=Math.acos(2*i-1),o=1.2+(Math.random()-.5)*.04;t[e*3]=o*Math.sin(r)*Math.cos(a),t[e*3+1]=o*Math.sin(r)*Math.sin(a),t[e*3+2]=o*Math.cos(r)}}function dg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=.8,r=(a+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.cos(n),o=(a+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.sin(n),l=Math.sin(n/2)*Math.sin(i)+Math.cos(n/2)*Math.sin(2*i),c=.95+(Math.random()-.5)*.03;t[e*3]=r*c,t[e*3+1]=o*c,t[e*3+2]=l*c}}function fg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=(Math.random()-.5)*1,a=1.15,r=(a+i*Math.cos(n/2))*Math.cos(n),o=(a+i*Math.cos(n/2))*Math.sin(n),l=i*Math.sin(n/2),c=1+(Math.random()-.5)*.02;t[e*3]=r*c,t[e*3+1]=l*c,t[e*3+2]=o*c}}function pg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=.28+(Math.random()-.5)*.06,r=(Math.sin(n)+2*Math.sin(2*n))*.42,o=(Math.cos(n)-2*Math.cos(2*n))*.42,l=-Math.sin(3*n)*.42;t[e*3]=r+a*Math.cos(i)*Math.cos(n),t[e*3+1]=o+a*Math.sin(i),t[e*3+2]=l+a*Math.cos(i)*Math.sin(n)}}function mg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI,i=Math.random()*Math.PI,a=1.25,r=a*Math.sin(2*n)*Math.pow(Math.sin(i),2),o=a*Math.sin(n)*Math.sin(2*i),l=a*Math.cos(n)*Math.sin(2*i),c=(Math.random()-.5)*.03;t[e*3]=r+c,t[e*3+1]=o+c,t[e*3+2]=l+c}}function gg(s,t){for(let e=0;e<s;e++){const n=(Math.random()-.5)*2.2,i=(Math.random()-.5)*2.2,a=n-n*n*n/3+n*i*i,r=i-i*i*i/3+i*n*n,o=n*n-i*i,l=.55+(Math.random()-.5)*.02;t[e*3]=a*l,t[e*3+1]=o*l,t[e*3+2]=r*l}}function _g(s,t){const e=[];for(let r=-1;r<=1;r+=2)for(let o=-1;o<=1;o+=2)for(let l=-1;l<=1;l+=2)for(let c=-1;c<=1;c+=2)e.push([r,o,l,c]);const n=[];for(let r=0;r<16;r++)for(let o=r+1;o<16;o++){let l=0;for(let c=0;c<4;c++)e[r][c]!==e[o][c]&&l++;l===1&&n.push([e[r],e[o]])}const i=.6,a=.4;for(let r=0;r<s;r++){const o=n[r%n.length],l=Math.random(),c=o[0][0]*(1-l)+o[1][0]*l,u=o[0][1]*(1-l)+o[1][1]*l,h=o[0][2]*(1-l)+o[1][2]*l,d=o[0][3]*(1-l)+o[1][3]*l,p=c*Math.cos(i)-d*Math.sin(i),g=c*Math.sin(i)+d*Math.cos(i),_=u*Math.cos(a)-g*Math.sin(a),m=u*Math.sin(a)+g*Math.cos(a),f=2.4,T=f/(f-m*.4),w=(Math.random()-.5)*.06;t[r*3]=p*T*.75+w,t[r*3+1]=_*T*.75+w,t[r*3+2]=h*T*.75+w}}function vg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=1.1,r=.45+(Math.random()-.5)*.04;t[e*3]=(a+r*Math.cos(i))*Math.cos(n),t[e*3+1]=r*Math.sin(i),t[e*3+2]=(a+r*Math.cos(i))*Math.sin(n)}}function xg(s,t){for(let e=0;e<s;e++){const n=.05+Math.random()*1.95,i=Math.random()*Math.PI*4,a=.9,r=.18,o=Math.sin(n),l=Math.cos(n),c=a*Math.cos(i)*o,u=a*Math.sin(i)*o,h=a*(l+Math.log(Math.tan(n/2)))+r*i-1.1,d=.65,p=(Math.random()-.5)*.03;t[e*3]=c*d+p,t[e*3+1]=h*d+p,t[e*3+2]=u*d+p}}function Mg(s,t){let e=0;for(;e<s;){const n=(Math.random()-.5)*3,i=(Math.random()-.5)*3,a=(Math.random()-.5)*3;if(Math.sqrt(n*n+i*i+a*a)>1.45)continue;const o=Math.sin(n*2.5)*Math.cos(i*2.5)+Math.sin(i*2.5)*Math.cos(a*2.5)+Math.sin(a*2.5)*Math.cos(n*2.5);Math.abs(o)<.4&&(t[e*3]=n*.85,t[e*3+1]=i*.85,t[e*3+2]=a*.85,e++)}}function yg(s,t){const e=[[-1.1,-.6,.2],[1.1,-.6,-.2],[0,1.2,.4]];for(let n=0;n<s;n++){const i=n%3,a=e[i],r=e[(i+1)%3],o=Math.random(),l=Math.random()*Math.PI*2,c=.18+(Math.random()-.5)*.05,u=a[0]*(1-o)+r[0]*o,h=a[1]*(1-o)+r[1]*o,d=a[2]*(1-o)+r[2]*o;t[n*3]=u+c*Math.cos(l),t[n*3+1]=h+c*Math.sin(l),t[n*3+2]=d+c*Math.cos(l*2)}}function Sg(s,t){for(let n=0;n<s;n++){const i=(Math.random()-.5)*2.2,a=(Math.random()-.5)*Math.PI*2,r=Math.sinh(i),o=Math.cosh(i),l=Math.cos(.8)*o*Math.sin(a)+Math.sin(.8)*r*Math.cos(a),c=Math.cos(.8)*o*Math.cos(a)-Math.sin(.8)*r*Math.sin(a),u=Math.cos(.8)*i+Math.sin(.8)*a,h=.5,d=(Math.random()-.5)*.03;t[n*3]=l*h+d,t[n*3+1]=(u-.5)*h+d,t[n*3+2]=c*h+d}}const So=[{generate:dg},{generate:yg},{generate:_g},{generate:mg},{generate:fg},{generate:xg},{generate:Mg},{generate:pg},{generate:gg},{generate:Sg},{generate:vg},{generate:ug}];function bg(s,t,e,n,i,a){let r=Math.cos(n),o=Math.sin(n),l=t*r-e*o,c=t*o+e*r,u=s,h=Math.cos(i),d=Math.sin(i),p=u*h+c*d,g=-u*d+c*h,_=l,m=Math.cos(a),f=Math.sin(a),T=p*m-_*f,w=p*f+_*m;return[T,w,g]}const Kl=[{minR:1.28,maxR:1.52,rx:.2,ry:.1,rz:0,vSpread:.064,waveAmp:.2},{minR:1.68,maxR:2.24,rx:-.65,ry:.4,rz:.3,vSpread:.28,waveAmp:.36},{minR:2.48,maxR:2.64,rx:.85,ry:-.5,rz:-.2,vSpread:.04,waveAmp:.12},{minR:2.88,maxR:3.6,rx:-.2,ry:-.9,rz:.6,vSpread:.36,waveAmp:.44},{minR:1.44,maxR:1.92,rx:1.25,ry:.8,rz:-.7,vSpread:.16,waveAmp:.24},{minR:3.84,maxR:4.16,rx:-.1,ry:.2,rz:-.1,vSpread:.08,waveAmp:.16}];function wg(s,t,e){for(let n=0;n<s;n++){const i=t+n,a=n%Kl.length,r=Kl[a],o=Math.random()*Math.PI*2,l=r.minR+Math.random()*(r.maxR-r.minR),c=Math.sin(o*3+a*1.5)*r.waveAmp+(Math.random()-.5)*r.vSpread,u=l*Math.cos(o),h=c,d=l*Math.sin(o),[p,g,_]=bg(u,h,d,r.rx,r.ry,r.rz);e[i*3]=p,e[i*3+1]=g,e[i*3+2]=_}}const Da=26e3,rh=9e3,Ms=Da+rh,Zl=120,ys=42,yr=54;function oh(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function lh(s,t){const e=Math.random;Math.random=oh(s);try{t()}finally{Math.random=e}}function Eg(s){const t=n=>Math.floor(oh(n*2654435761)()*So.length);let e=t(s);return e===t(s-1)&&(e=(e+1)%So.length),e}function Jl(s,t){lh((s+1)*7919,()=>{So[Eg(s)].generate(Da,t),wg(rh,Da,t)})}const Tg=`
  uniform float uTime; uniform float uProgress; uniform float uVibration; uniform float uMorphProgress; uniform float uRingReveal;
  uniform float uFade; uniform float uGain; uniform float uK; uniform float uD; uniform float uPx; uniform vec3 uCenter; uniform mat3 uRot;
  attribute vec3 aTargetPosition; attribute float aRandom; attribute float aType; varying vec3 vColor;
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+1.0*C.xxx;vec3 x2=x0-i2+2.0*C.xxx;vec3 x3=x0-1.0+3.0*C.xxx;i=mod(i,289.0);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));float n_=1.0/7.0;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
  float fbm(vec3 p){float value=0.0;float amp=0.5;float freq=1.5;for(int i=0;i<3;i++){value+=amp*snoise(p*freq);freq*=2.0;amp*=0.5;}return value;}
  void main(){
    vec3 p=mix(position,aTargetPosition,uMorphProgress);vec3 newPos=p;
    if(aType<0.5){
    vec3 dir=normalize(p+vec3(0.0001));float patchNoise=snoise(dir*2.2);float patchFactor=smoothstep(-0.25,0.25,patchNoise);
    float localStart=patchFactor*0.45+(floor(aRandom*6.0)/6.0)*0.08;float activeProgress=max(0.0,uProgress-localStart);
    float speedMultiplier=0.6+patchFactor*0.7;float moveDistance=pow(activeProgress*1.5,1.8)*15.0*speedMultiplier;
    vec3 tongueDir=normalize(dir+vec3(snoise(vec3(dir.xy*1.5,1.0)),snoise(vec3(dir.yz*1.5,2.0)),snoise(vec3(dir.zx*1.5,3.0)))*0.15);
    vec3 solidPos=p+dir*(fbm(dir*4.0)*0.01);newPos=solidPos+(tongueDir*moveDistance);
    if(uVibration>0.01){vec3 vibNoise=vec3(snoise(p*12.0+vec3(uTime*25.0,0.0,0.0)),snoise(p*12.0+vec3(0.0,uTime*25.0,0.0)),snoise(p*12.0+vec3(0.0,0.0,uTime*25.0)));newPos+=vibNoise*0.12*uVibration*(1.0+activeProgress);}
    } else {
    float waveMotion=sin(uTime*1.2+p.x*1.5+p.z*1.5+aRandom*6.28)*0.15;vec3 wavePos=vec3(p.x,p.y+waveMotion,p.z);
    float angleOffset=uTime*0.1*(0.8+aRandom*0.3);float cosA=cos(angleOffset),sinA=sin(angleOffset);mat2 rot=mat2(cosA,-sinA,sinA,cosA);vec2 rotatedXZ=rot*vec2(wavePos.x,wavePos.z);
    vec3 disturbedPos=vec3(rotatedXZ.x,wavePos.y,rotatedXZ.y);float ringProgress=max(0.0,uProgress-0.1);
    vec3 ringTurbulence=vec3(snoise(disturbedPos*1.2+uTime*0.08),snoise(disturbedPos*1.2+uTime*0.08+5.0),snoise(disturbedPos*1.2+uTime*0.08+10.0));
    vec3 scatterDir=normalize(disturbedPos+ringTurbulence*0.25+vec3(0.001));newPos=disturbedPos+scatterDir*(pow(ringProgress*1.4,1.7)*12.0*(0.8+aRandom*0.4));
    if(uVibration>0.01){vec3 vibNoise=vec3(snoise(p*8.0+vec3(uTime*20.0,0.0,0.0)),snoise(p*8.0+vec3(0.0,uTime*20.0,0.0)),snoise(p*8.0+vec3(0.0,0.0,uTime*20.0)));newPos+=vibNoise*0.08*uVibration;}
    }
    vec3 baseColor=vec3(0.45,0.45,0.48);vec3 highlightColor=vec3(0.95,0.95,1.0);vec3 lightDir=normalize(vec3(0.8,1.0,0.5));vec3 normal=normalize(newPos+vec3(0.0001));float diff=max(dot(normal,lightDir),0.0);vColor=mix(baseColor,highlightColor,diff*0.7)*uFade*uGain;
    float reveal=(aType<0.5)?1.0:smoothstep(aRandom-0.12,aRandom+0.12,uRingReveal);
    // perspectiva propia de esta pared: la figura gira alrededor de su centro y se proyecta sobre el plano del show
    vec3 local=uRot*newPos*uK;
    if(local.z>uD*0.9){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}   // pasó por delante de la cámara de la figura
    float persp=uD/(uD-local.z);
    vec4 clip=projectionMatrix*viewMatrix*vec4(uCenter.xy+local.xy*persp,0.0,1.0);
    clip.z=clamp(-local.z/(uD*3.0),-0.98,0.98)*clip.w;            // los puntos de adelante tapan a los de atrás
    gl_Position=clip;
    gl_PointSize=(3.6+aRandom*3.0)*reveal*1.3333*persp*uPx*(0.4+0.6*uFade);
  }
`,Ag=`
  varying vec3 vColor;
  void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float core=smoothstep(0.5,0.4,d);gl_FragColor=vec4(vColor*core,1.0);}
`;class Cg{constructor(t){this.scene=t,this.group=new As,this.group.visible=!1,t.add(this.group),this.geo=null,this.clouds=[],this.fade=0,this.progress=0,this.cycleN=-1,this.baked=!1,this.reloj=null}_build(){const t=new tn;this.pos=new Float32Array(Ms*3),this.target=new Float32Array(Ms*3);const e=new Float32Array(Ms),n=new Float32Array(Ms);lh(7,()=>{for(let i=0;i<Ms;i++)e[i]=Math.random(),n[i]=i<Da?0:1}),t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("aTargetPosition",new Ee(this.target,3)),t.setAttribute("aRandom",new Ee(e,1)),t.setAttribute("aType",new Ee(n,1)),this.geo=t}_cloud(){const t=new Te({vertexShader:Tg,fragmentShader:Ag,uniforms:{uTime:{value:0},uProgress:{value:0},uVibration:{value:0},uMorphProgress:{value:0},uRingReveal:{value:1},uFade:{value:0},uGain:{value:1},uK:{value:160},uD:{value:1200},uPx:{value:1},uCenter:{value:new Y},uRot:{value:new Bt}},transparent:!1,depthWrite:!0,depthTest:!0}),e=new Qc(this.geo,t);return e.frustumCulled=!1,e.renderOrder=-10,this.group.add(e),e}_load(t,e){Jl(e?t+1:t,this.pos),Jl(t+1,this.target),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aTargetPosition.needsUpdate=!0,this.cycleN=t,this.baked=e}update(t,{on:e,walls:n,H:i,bufH:a,gain:r=1,size:o=1}){if(this.fade+=((e?1:0)-this.fade)*(1-Math.exp(-t*(e?1.2:2.5))),this.fade<.004&&!e){this.group.visible=!1;return}for(this.geo||this._build();this.clouds.length<n.length;)this.clouds.push(this._cloud());this.clouds.forEach((T,w)=>T.visible=w<n.length),this.group.visible=!0;const l=this.reloj?this.reloj():Date.now()/1e3,c=Math.floor(l/Zl),u=l-c*Zl;let h=0,d=0,p=0,g=!1;if(u<ys)h=u<15?0:(u-15)/(ys-15)*.2;else if(u<ys+yr)h=.2+Math.pow((u-ys)/yr,1.8)*.75;else{const T=u-(ys+yr);if(T<12)h=1,d=Math.sin(T/12*Math.PI);else{const w=(T-12)/12;h=1-Math.pow(w,1.5),d=(1-w)*.5,w>=.9?g=!0:p=ko.smoothstep(Math.min(1,w/.9),0,1)}}(c!==this.cycleN||g!==this.baked)&&this._load(c,g),this.progress+=(h-this.progress)*(1-Math.exp(-t*5));const _=l%7200,m=new Sn,f=new pe;n.forEach((T,w)=>{const y=this.clouds[w].material.uniforms,P=T.x1-T.x0,E=Math.min(i/6.21,P/9)*o;y.uTime.value=_,y.uProgress.value=this.progress,y.uVibration.value=d,y.uMorphProgress.value=p,y.uFade.value=this.fade,y.uGain.value=r,y.uK.value=E,y.uD.value=7.5*E,y.uPx.value=a/810,y.uCenter.value.set((T.x0+T.x1)/2,0,0),m.set(0,l*.048+w*2.1,l*.018+w*.9),y.uRot.value.setFromMatrix4(f.makeRotationFromEuler(m))})}}class Rg{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="loopdeco",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.blocks=[],this.key="",this.nextAt=0,this.on=!1,window.addEventListener("resize",()=>this.key="")}update(t,{on:e,grilla:n=!0,bloques:i=!0,acento:a="#ccff00",evitar:r=[]}){this.evitar=r.filter(Boolean);const o=this.evitar.map(T=>`${T.x0.toFixed(2)},${T.y0.toFixed(2)},${T.x1.toFixed(2)},${T.y1.toFixed(2)}`).join(";");o!==this.ek&&(this.ek=o,this.blocks=[],this.nextAt=0);const l=e&&(n||i);if(l!==this.on&&(this.on=l,this.canvas.classList.toggle("on",l)),!l)return;const c=xn(),u=Math.min(window.devicePixelRatio||1,2),h=Math.round(c.w*u),d=Math.round(c.h*u),p=Co().walls,g=`${h}x${d}|${n}|${i}|${a}|${p.map(T=>T.x0.toFixed(3)).join(",")}`;let _=!1;g!==this.key&&(this.key=g,this.canvas.width=h,this.canvas.height=d,this.blocks=[],this.nextAt=0,_=!0);const m=d/15;if(i&&t>=this.nextAt&&(this.nextAt=t+700+Math.random()*900,this._shuffle(p,h,d,m),_=!0),!_)return;const f=this.g;if(f.clearRect(0,0,h,d),n){f.strokeStyle="rgba(255,255,255,0.075)",f.lineWidth=Math.max(1,Math.round(u)),f.beginPath();for(const T of p){const w=T.x0*h,y=T.x1*h;for(let P=w;P<=y+.5;P+=m)f.moveTo(Math.round(P)+.5,0),f.lineTo(Math.round(P)+.5,d)}for(let T=0;T<=d+.5;T+=m)f.moveTo(0,Math.round(T)+.5),f.lineTo(h,Math.round(T)+.5);f.stroke()}if(i){f.fillStyle=a;for(const T of this.blocks)f.fillRect(Math.round(T.x),Math.round(T.y),Math.ceil(m),Math.ceil(m))}}_shuffle(t,e,n,i){const r=l=>{const c=l.x0*e,u=Math.max(4,Math.floor((l.x1-l.x0)*e/i));let h,d;for(let p=0;p<40;p++){h=Math.floor(Math.random()*u),d=Math.floor(Math.random()*15);const g=(c+(h+.5)*i)/e,_=(d+.5)*i/n,m=this.evitar.some(w=>g>w.x0&&g<w.x1&&_>w.y0&&_<w.y1),f=Math.abs((h+.5)/u-.5)*2,T=Math.abs((d+.5)/15-.5)*2;if(!m&&(this.evitar.length||f>.55||T>.6||Math.random()<.25))return{wall:l,c:h,r:d,x:c+h*i,y:d*i}}return null},o=l=>Math.round(Math.min(22,Math.max(8,(l.x1-l.x0)*e/n*3.2)));if(!this.blocks.length){for(const l of t)for(let c=o(l);c>0;){const u=r(l);if(c--,!!u&&(this.blocks.push(u),c>0&&Math.random()<.55)){const h={...u,c:u.c+(Math.random()<.5?1:-1),r:u.r+(Math.random()<.5?1:-1)};h.x=l.x0*e+h.c*i,h.y=h.r*i;const d=(h.x+i/2)/e,p=(h.y+i/2)/n;!this.evitar.some(_=>d>_.x0&&d<_.x1&&p>_.y0&&p<_.y1)&&h.r>=0&&h.r<15&&h.x>=l.x0*e&&h.x+i<=l.x1*e+1&&(this.blocks.push(h),c--)}}return}for(let l=0;l<this.blocks.length;l++){if(Math.random()>=.25)continue;const c=r(this.blocks[l].wall);c&&(this.blocks[l]=c)}}}const Ce=s=>+s.toFixed(1);function Ie(s,t,e){return`M ${Ce(s+e)} ${t} A ${e} ${e} 0 1 0 ${Ce(s-e)} ${t} A ${e} ${e} 0 1 0 ${Ce(s+e)} ${t} Z`}function ei(s,t,e,n,i=0){const a=i*Math.PI/180,r=Math.cos(a)*e,o=Math.sin(a)*e;return`M ${Ce(s+r)} ${Ce(t+o)} A ${e} ${n} ${i} 1 0 ${Ce(s-r)} ${Ce(t-o)} A ${e} ${n} ${i} 1 0 ${Ce(s+r)} ${Ce(t+o)} Z`}function In(s){return"M "+s.map(([t,e])=>`${Ce(t)} ${Ce(e)}`).join(" L ")+" Z"}function ch(s){return"M "+s.map(([t,e])=>`${Ce(t)} ${Ce(e)}`).join(" L ")}function Pg(s,t,e,n,i,a=-Math.PI/2){const r=[];for(let o=0;o<e*2;o++){const l=o%2?i:n,c=a+o*Math.PI/e;r.push([s+Math.cos(c)*l,t+Math.sin(c)*l])}return In(r)}function Lg(s,t,e,n,i){const a=[],r=Math.round(e*90);for(let o=0;o<=r;o++){const l=o/r,c=l*e*Math.PI*2,u=n+(i-n)*l;a.push([s+Math.cos(c)*u,t+Math.sin(c)*u])}return ch(a)}function Sr(s,t,e,n,i=30,a=482){const r=[];for(let o=0;o<=120;o++){const l=o/120,c=i+(a-i)*l;r.push([c,s+Math.sin(l*e*Math.PI*2+n)*t*(.55+.45*Math.sin(l*Math.PI))])}return ch(r)}function Dg(){const s=[];for(let t=0;t<16;t++){const e=t/16*Math.PI*2,n=128,i=t%2?196:232;s.push({d:`M ${Ce(256+Math.cos(e)*n)} ${Ce(256+Math.sin(e)*n)} L ${Ce(256+Math.cos(e)*i)} ${Ce(256+Math.sin(e)*i)}`,op:"stroke",width:16})}return s}function Ig(){const s=[];for(let t=0;t<7;t++){const e=t/7*Math.PI*2-Math.PI/2;s.push({d:ei(256+Math.cos(e)*82,196+Math.sin(e)*82,70,38,e*180/Math.PI),op:"fill"})}return s}const ba={luna:[{d:"M 330 78 A 180 180 0 1 0 330 434 A 220 220 0 0 1 330 78 Z",op:"fill"}],corazon:[{d:"M 256 446 C 120 344 40 262 40 170 C 40 100 95 58 155 58 C 200 58 235 84 256 124 C 277 84 312 58 357 58 C 417 58 472 100 472 170 C 472 262 392 344 256 446 Z",op:"fill"}],gota:[{d:"M 256 42 C 256 42 384 214 384 318 C 384 394 326 456 256 456 C 186 456 128 394 128 318 C 128 214 256 42 256 42 Z",op:"fill"}],ojo:[{d:"M 30 256 Q 256 52 482 256 Q 256 460 30 256 Z",op:"fill"},{d:Ie(256,256,92),op:"cut"},{d:Ie(256,256,54),op:"fill"}],sol:[{d:Ie(256,256,98),op:"fill"},...Dg()],estrella:[{d:Pg(256,268,5,232,94),op:"fill"}],espiral:[{d:Lg(256,256,4.2,10,222),op:"stroke",width:22}],ola:[{d:Sr(150,46,1.6,0),op:"stroke",width:20},{d:Sr(250,56,1.6,.9),op:"stroke",width:24},{d:Sr(352,46,1.6,1.8),op:"stroke",width:20}],arbol:[{d:In([[236,470],[242,300],[210,250],[226,244],[252,282],[286,228],[300,236],[270,300],[276,470]]),op:"fill"},{d:Ie(256,170,96),op:"fill"},{d:Ie(170,214,70),op:"fill"},{d:Ie(342,214,70),op:"fill"},{d:Ie(196,124,62),op:"fill"},{d:Ie(318,124,62),op:"fill"}],pajaro:[{d:"M 34 232 C 116 146 200 156 256 252 C 312 156 396 146 478 232 C 394 202 322 216 272 292 L 256 312 L 240 292 C 190 216 118 202 34 232 Z",op:"fill"}],pez:[{d:"M 70 256 C 150 140 316 140 382 256 C 316 372 150 372 70 256 Z",op:"fill"},{d:"M 376 256 L 474 168 L 446 256 L 474 344 Z",op:"fill"},{d:Ie(148,236,13),op:"cut"}],hoja:[{d:"M 256 36 C 384 120 426 300 256 476 C 86 300 128 120 256 36 Z",op:"fill"},{d:"M 256 80 L 256 450",op:"stroke",width:8}],flor:[...Ig(),{d:Ie(256,196,46),op:"fill"},{d:"M 256 260 C 250 330 266 400 252 480",op:"stroke",width:14},{d:ei(300,390,46,18,-30),op:"fill"}],montana:[{d:In([[16,452],[168,168],[236,286],[330,104],[496,452]]),op:"fill"},{d:In([[330,104],[362,166],[342,158],[326,178],[306,152],[300,162]]),op:"cut"}],llama:[{d:"M 256 28 C 302 118 392 170 382 300 C 374 400 312 472 256 472 C 190 472 130 410 132 320 C 134 250 180 220 190 158 C 220 200 226 240 240 250 C 250 180 230 100 256 28 Z",op:"fill"},{d:"M 256 300 C 286 340 300 380 290 414 C 280 444 232 444 222 414 C 212 380 236 350 256 300 Z",op:"cut"}],mariposa:[{d:ei(166,190,110,76,-28),op:"fill"},{d:ei(346,190,110,76,28),op:"fill"},{d:ei(186,330,74,52,34),op:"fill"},{d:ei(326,330,74,52,-34),op:"fill"},{d:ei(256,262,14,120,0),op:"fill"},{d:"M 252 150 C 240 110 214 86 190 76 M 260 150 C 272 110 298 86 322 76",op:"stroke",width:6}],reloj:[{d:Ie(256,256,214),op:"fill"},{d:Ie(256,256,184),op:"cut"},{d:"M 256 256 L 256 104",op:"stroke",width:18},{d:"M 256 256 L 362 316",op:"stroke",width:22},{d:Ie(256,256,20),op:"fill"}],casa:[{d:In([[92,472],[92,250],[256,96],[420,250],[420,472]]),op:"fill"},{d:In([[220,472],[220,352],[292,352],[292,472]]),op:"cut"},{d:In([[138,286],[138,236],[190,236],[190,286]]),op:"cut"},{d:In([[322,286],[322,236],[374,236],[374,286]]),op:"cut"}],mano:[{d:ei(262,340,106,120,0),op:"fill"},{d:"M 196 300 L 176 106",op:"stroke",width:48},{d:"M 244 290 L 238 70",op:"stroke",width:50},{d:"M 290 290 L 302 84",op:"stroke",width:48},{d:"M 330 310 L 362 138",op:"stroke",width:44},{d:"M 172 370 L 90 270",op:"stroke",width:46}],nube:[{d:Ie(190,280,82),op:"fill"},{d:Ie(282,226,106),op:"fill"},{d:Ie(372,290,74),op:"fill"},{d:In([[110,300],[446,300],[446,364],[110,364]]),op:"fill"},{d:"M 150 412 L 130 470 M 230 412 L 210 470 M 310 412 L 290 470 M 390 412 L 370 470",op:"stroke",width:6}]},yi=Object.keys(ba),Ug=["La luna se quiebra sobre el agua negra","y cada letra cae como una lluvia lenta","somos un enjambre de voces en la ciudad","el tiempo gira y nos lleva en su remolino","un pájaro de tinta abre sus alas en mi pecho","tus ojos son dos lámparas encendidas en la noche","de tu nombre sólo queda ceniza y polvo"].join(`
`),Ng={lluvia_text_rain:"Lluvia · Utterback",enjambre_lozano:"Enjambre · Lozano-Hemmer",vortice_sandison:"Vórtice · Sandison",dispersion_ceniza:"Ceniza"};class Fg{constructor(t){this.actions=t;const e=document.createElement("div");e.id="debug",e.innerHTML=`
      <h1>Poesía Tipográfica</h1>
      <div class="keys">Panel técnico. Espacio = siguiente verso de prueba · C = panel de operación</div>
      <h2>Estado</h2>
      <div class="status" data-status></div>
      <div class="meter"><i data-meter></i></div>
      <h2>Versos de prueba (uno por línea)</h2>
      <textarea data-text spellcheck="false"></textarea>
      <div class="row">
        <button data-act="verse">Leer siguiente verso</button>
        <button data-act="poem">Leer poema completo</button>
        <button data-act="stop">Detener</button>
      </div>
      <h2>Física simbólica</h2>
      <div class="row" data-phys></div>
      <h2>Caligrama</h2>
      <div class="row">
        <select data-fig>${yi.map(i=>`<option>${i}</option>`).join("")}</select>
        <select data-mode><option>concreto</option><option>hibrido</option></select>
        <select data-fill><option>ambos</option><option>contorno</option><option>volumen</option></select>
        <button data-act="figure">Formar</button>
        <button data-act="release">Disolver</button>
      </div>
      <h2>Última dirección de arte</h2>
      <pre data-dir>—</pre>
    `,document.body.appendChild(e),this.el=e,this.text=e.querySelector("[data-text]"),this.text.value=Ug,this.statusEl=e.querySelector("[data-status]"),this.meter=e.querySelector("[data-meter]"),this.dirEl=e.querySelector("[data-dir]"),this.lineIndex=0,this.status={},this.stats={};const n=e.querySelector("[data-phys]");this.physButtons=rs.map((i,a)=>{const r=document.createElement("button");return r.textContent=`${a+1} ${Ng[i]}`,r.onclick=()=>t.physics(i),n.appendChild(r),r}),e.addEventListener("click",i=>{const a=i.target?.dataset?.act;a&&(a==="verse"&&this.nextVerse(),a==="poem"&&t.poem(this.lines()),a==="stop"&&t.stop(),a==="figure"&&t.figure(e.querySelector("[data-fig]").value,e.querySelector("[data-mode]").value,e.querySelector("[data-fill]").value),a==="release"&&t.release())}),t.startOpen&&this.toggle(!0)}lines(){return this.text.value.split(`
`).map(t=>t.trim()).filter(Boolean)}nextVerse(){const t=this.lines();if(!t.length)return;const e=t[this.lineIndex%t.length];this.lineIndex++,this.actions.verse(e)}get isOpen(){return this.el.classList.contains("open")}isTyping(){return this.isOpen&&document.activeElement===this.text}toggle(t){this.el.classList.toggle("open",t??!this.isOpen)}setStatus(t){Object.assign(this.status,t),this._renderStatus()}setStats(t){this.stats=t,this.isOpen&&this._renderStatus(),this.physButtons.forEach((e,n)=>e.classList.toggle("on",rs[n]===t.mode))}setLevel(t){this.isOpen&&(this.meter.style.width=`${Math.round(Math.min(1,t)*100)}%`)}setDirection(t){const{verso:e,modo_visual:n,figura:i,fisica:a,relleno:r,tipografia:o,palabras_clave:l,paleta:c,provider:u,latencia_ms:h}=t;this.dirEl.textContent=JSON.stringify({verso:e,modo_visual:n,figura:i,relleno:r,tipografia:o,fisica:a,paleta:c,palabras_clave:l,provider:u,latencia_ms:h},null,1)}_renderStatus(){const t={...this.status,...this.stats},e=i=>["ok","connected","ollama","deepseek"].includes(i)?"ok":["error","reconnecting","offline","unavailable","silencio"].includes(i)?"bad":"",n=[["backend",t.backend],["micrófono",t.mic],["",t.mic_device],["openai",t.openai],["",t.openai_detail],["llm",t.llm],["fps",t.fps],["calidad",t.calidad],["glifos",t.total?`${t.visible} visibles / ${t.total}`:""],["verso vivo",t.line],["figura",t.figure?`${t.figureName} (${t.figure})`:t.figureName],["física",t.mode],["atlas",t.atlas]];this.statusEl.innerHTML=n.map(([i,a])=>`<b>${i}</b><span class="${e(a)}">${a??"—"}</span>`).join("")}}const hh=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Og={luna:["luna","lunar","noche","nocturno","eclipse"],corazon:["corazon","amor","latido","pecho","amar","amada","amado","beso"],gota:["lagrima","lagrimas","gota","llorar","llanto","rocio"],ojo:["ojo","ojos","mirada","mirar","pupila","ver","veo"],sol:["sol","luz","dia","amanecer","alba","mediodia","verano"],estrella:["estrella","estrellas","astro","constelacion","cielo"],espiral:["espiral","remolino","vertigo","laberinto","caracol"],ola:["mar","ola","olas","oceano","agua","rio","marea","orilla"],arbol:["arbol","arboles","bosque","raiz","raices","rama","ramas","tronco"],pajaro:["pajaro","pajaros","ave","aves","vuelo","volar","alas","golondrina"],pez:["pez","peces","escama","anzuelo"],hoja:["hoja","hojas","otono"],flor:["flor","flores","rosa","petalo","petalos","jardin","primavera"],montana:["montana","montanas","piedra","cumbre","cerro","volcan"],llama:["fuego","llama","llamas","arder","arde","quemar","hoguera","incendio","vela"],mariposa:["mariposa","mariposas","crisalida","polilla"],reloj:["reloj","hora","horas","minuto","espera","esperar"],casa:["casa","hogar","puerta","ventana","techo","habitacion"],mano:["mano","manos","dedos","tocar","caricia","palma"],nube:["nube","nubes","niebla","bruma","tormenta"]},kg={lluvia_text_rain:["lluvia","llueve","caer","cae","caen","caida","llanto","lagrimas","peso","descender"],enjambre_lozano:["nosotros","multitud","voces","gente","ciudad","pajaros","abejas","todos","juntos"],vortice_sandison:["tiempo","viento","remolino","girar","gira","vertigo","eterno","universo","cosmos","infinito"],dispersion_ceniza:["ceniza","cenizas","polvo","olvido","olvidar","muerte","morir","humo","ruina","adios","nada"]},uh={ambar:"#E3A14B",carmin:"#B3122E",ninguno:"#C9C4BA"},zg={carmin:["sangre","herida","corazon","rojo","beso","fuego","amor","rosa"],ambar:["sol","luz","oro","dorado","fuego","vela","otono","miel","amanecer"]},Bg=new Set("el la los las un una unos unas de del al a en y o u que se su sus mi mis tu tus me te le lo nos es son fue como con por para sin sobre entre hasta desde cuando donde quien ya no si mas pero muy tan este esta eso ese esa hay ha he yo el ella ellos todo toda".split(" ")),Vi=[];function Hg(s){const t=(s.toLowerCase().match(/[a-záéíóúüñ]+/g)||[]).filter(e=>e.length>2&&!Bg.has(hh(e)));return[...new Set(t)].sort((e,n)=>n.length-e.length).slice(0,6)}function br(s){const t=new Set(hh(s).match(/[a-zñü]+/g)||[]),e=c=>{let u=null,h=0;for(const[d,p]of Object.entries(c)){const g=p.filter(_=>t.has(_)).length;g>h&&([u,h]=[d,g])}return[u,h]};let[n]=e(Og),[i,a]=e(kg);i||(i=rs[Math.random()*4|0]);let r=n&&a>0?"hibrido":n?"concreto":"simbolico";const o=Vi.length;o>=2&&Vi[o-1]===r&&Vi[o-2]===r&&(r==="simbolico"?(r="hibrido",n=n||yi[Math.random()*yi.length|0]):r="simbolico"),Vi.push(r),Vi.length>4&&Vi.shift();let l="ninguno";for(const[c,u]of Object.entries(zg))if(u.some(h=>t.has(h))){l=c;break}return dh({modo_visual:r,figura:n||yi[Math.random()*yi.length|0],svg_paths:[],relleno:"ambos",fisica:{modo:i,intensidad:Math.min(1,.35+.08*t.size),velocidad:.45,turbulencia:i==="dispersion_ceniza"?.7:.4,densidad:.6},paleta:{base:"#F4F1EA",secundario:"#8C8984",acento:uh[l],uso_acento:l==="ninguno"?0:.12},tipografia:"mixta",palabras_clave:Hg(s),emocion:"contemplacion",duracion_s:14,verso:s,provider:"local"})}function dh(s={}){const t=(a,r,o)=>r.includes(a)?a:o,e=(a,r)=>Number.isFinite(+a)?Math.min(1,Math.max(0,+a)):r,n=typeof s.fisica=="object"&&s.fisica?s.fisica:{},i=typeof s.paleta=="object"&&s.paleta?s.paleta:{};return{...s,modo_visual:t(s.modo_visual,["concreto","simbolico","hibrido"],"simbolico"),figura:t(s.figura,yi,yi[0]),svg_paths:Array.isArray(s.svg_paths)?s.svg_paths.filter(a=>typeof a=="string").slice(0,3):[],relleno:t(s.relleno,["contorno","volumen","ambos"],"ambos"),fisica:{modo:t(n.modo,rs,"lluvia_text_rain"),intensidad:e(n.intensidad,.5),velocidad:e(n.velocidad,.45),turbulencia:e(n.turbulencia,.4),densidad:e(n.densidad,.6)},paleta:{base:/^#[0-9a-f]{6}$/i.test(i.base)?i.base:"#F4F1EA",secundario:/^#[0-9a-f]{6}$/i.test(i.secundario)?i.secundario:"#8C8984",acento:/^#[0-9a-f]{6}$/i.test(i.acento)?i.acento:uh[i.acento]||"#C9C4BA",uso_acento:Math.min(.25,e(i.uso_acento,.06))},tipografia:t(s.tipografia,["serif","mono","mixta"],"mixta"),palabras_clave:Array.isArray(s.palabras_clave)?s.palabras_clave.map(String).slice(0,6):[],duracion_s:Math.min(40,Math.max(6,+s.duracion_s||14)),verso:typeof s.verso=="string"?s.verso:""}}const wa=[244,241,234],Ss=(s,t)=>(.2126*s[t]+.7152*s[t+1]+.0722*s[t+2])/255;function wr(s,{monocromo:t=!0,maxSide:e=900}={}){const n=s.naturalWidth||s.width,i=s.naturalHeight||s.height,a=Math.min(1,e/Math.max(n,i)),r=Math.max(1,Math.round(n*a)),o=Math.max(1,Math.round(i*a)),l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,o);const u=c.getImageData(0,0,r,o),h=u.data,d=[0,(r-1)*4,(o-1)*r*4,((o-1)*r+r-1)*4],p=d.every(f=>h[f+3]>200),g=[0,1,2].map(f=>d.reduce((T,w)=>T+h[w+f],0)/4);let _=0,m=!1;if(t&&!p){let f=0,T=0;for(let w=0;w<h.length;w+=4)h[w+3]>128&&(f+=Ss(h,w),T++);m=T>0&&f/T<.45;for(let w=0;w<h.length;w+=4)h[w+3]>128&&(_=Math.max(_,m?1-Ss(h,w):Ss(h,w)))}for(let f=0;f<h.length;f+=4){let T=h[f+3]/255;if(p){const w=Math.hypot(h[f]-g[0],h[f+1]-g[1],h[f+2]-g[2]);T*=Math.min(1,Math.max(0,(w-24)/56))}else if(_>0){const w=m?1-Ss(h,f):Ss(h,f);T*=Math.min(1,Math.max(0,(w/_-.18)/.5))}t&&(h[f]=wa[0],h[f+1]=wa[1],h[f+2]=wa[2]),h[f+3]=Math.round(T*255)}return c.putImageData(u,0,0),fh(l)}function fh(s){const t=s.getContext("2d",{willReadFrequently:!0}),{width:e,height:n}=s,i=t.getImageData(0,0,e,n).data;let a=e,r=n,o=-1,l=-1;for(let u=0;u<n;u++)for(let h=0;h<e;h++)i[(u*e+h)*4+3]>16&&(h<a&&(a=h),h>o&&(o=h),u<r&&(r=u),u>l&&(l=u));if(o<0)return s;const c=document.createElement("canvas");return c.width=o-a+1,c.height=l-r+1,c.getContext("2d").drawImage(s,a,r,c.width,c.height,0,0,c.width,c.height),c}function ph(s,t,e,{gap:n=.22}={}){const i=s.length;if(!i)return[];let a=null;for(let d=1;d<=i;d++){const p=Math.ceil(i/d),g=t/d,_=e/p;let m=1/0;for(const T of s){const w=g*(1-n),y=_*(1-n),P=Math.min(w,y*T);m=Math.min(m,P*(P/T))}const f=m*(1-.04*Math.abs(d-p));(!a||f>a.score)&&(a={cols:d,rows:p,cw:g,ch:_,area:m,score:f})}const{cols:r,rows:o,cw:l,ch:c,area:u}=a,h=[];for(let d=0;d<i;d++){const p=Math.floor(d/r),g=p===o-1?i-p*r:r,_=d-p*r,m=(r-g)*l/2,f=s[d];let T=Math.sqrt(u*f),w=T/f;const y=Math.min(1,l*(1-n)/T,c*(1-n)/w);T*=y,w*=y,h.push({x:m+_*l+(l-T)/2,y:p*c+(c-w)/2,w:T,h:w})}return h}function Gg(s,t=8){const e=Math.max(1,t|0),n=Math.ceil(s.length/e);if(n<=1)return[s];const i=Math.ceil(s.length/n),a=[];for(let r=0;r<s.length;r+=i)a.push(s.slice(r,r+i));return a}function Vg(s,t=1600,e=900){const n=ph(s.map(r=>r.width/r.height),t,e),i=document.createElement("canvas");i.width=t,i.height=e;const a=i.getContext("2d");return s.forEach((r,o)=>a.drawImage(r,n[o].x,n[o].y,n[o].w,n[o].h)),i}class Ql{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="logostage",document.body.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.cur=null,this.anim=0,this.visible=!1,this.resize(),window.addEventListener("resize",()=>{this.resize(),this.cur&&this.page&&(this.cur=this._render(this.page)),!this.anim&&this.cur&&this._blit(this.cur)})}resize(){const t=Math.min(window.devicePixelRatio||1,2),e=xn();this.canvas.width=Math.round(e.w*t),this.canvas.height=Math.round(e.h*t)}_render(t){const e=this.canvas.width,n=this.canvas.height,i=document.createElement("canvas");i.width=e,i.height=n;const a=i.getContext("2d"),r=this.area||{w:.8,h:.62},o=oc(),l=e*o.x0,c=e*(o.x1-o.x0);let u=c*r.w,h=n*r.h,d=l+(c-u)/2,p=(n-h)/2;this.bounds=null;const g=this.tarjeta?this._card(a,this.tarjeta,{fx0:l,fw:c,H:n,ax:d,ay:p,aw:u,ah:h}):null;if(g&&({x:d,y:p,w:u,h}=g),!this.bounds){const m=n*.06;this.bounds={x0:(d-m)/e,x1:(d+u+m)/e,y0:(p-m)/n,y1:(p+h+m)/n}}const _=ph(t.map(m=>m.width/m.height),u,h);return this.rects=_.map(m=>({x:d+m.x,y:p+m.y,w:m.w,h:m.h})),t.forEach((m,f)=>a.drawImage(m,this.rects[f].x,this.rects[f].y,this.rects[f].w,this.rects[f].h)),i}_card(t,e,{fx0:n,fw:i,H:a,ax:r,ay:o,aw:l,ah:c}){const u=e.acento||"#ccff00",h=Math.round(a*.082),d=($,B)=>`${$} ${Math.round(B)}px "Geist Mono", "IBM Plex Mono", Consolas, monospace`,p=($,B)=>("letterSpacing"in t&&(t.letterSpacing=`${B}em`),$),g=e.solo?l:i*.9,_=e.solo?c+h*3.2:a*.86,m=e.solo?r:n+(i-g)/2,f=(a-_)/2,T=Math.max(1,Math.round(a/500)),w=t.canvas.width,y=a*.03;this.bounds={x0:(m-y)/w,x1:(m+g+y)/w,y0:(f-y)/a,y1:(f+_+y)/a},e.solo||(t.fillStyle="rgba(0,0,0,0.8)",t.fillRect(m,f+h,g,_-h),t.save(),t.strokeStyle="rgba(214,224,180,0.5)",t.lineWidth=T,t.setLineDash([T,T*3]),t.strokeRect(m+T/2,f+h+T/2,g-T,_-h-T),t.restore());const P=h*3.75;t.fillStyle=u,t.fillRect(m,f,P,h),t.fillStyle="#000",t.textBaseline="middle",t.textAlign="center",t.font=d(700,h*.66),[..."FLAT"].forEach(($,B)=>t.fillText($,m+P*(.14+B*.24),f+h*.54)),t.textAlign="left",t.font=d(500,h*.27);const E=p("FESTIVAL LATINOAMERICANO",.14);t.fillStyle="rgba(0,0,0,0.82)",t.fillRect(m+P,f,t.measureText(E).width+h*.6,h),t.fillStyle="rgba(244,241,234,0.78)",t.fillText(E,m+P+h*.3,f+h*.33),t.fillText("DE ARTE & TECNOLOGÍA",m+P+h*.3,f+h*.68),"letterSpacing"in t&&(t.letterSpacing="0em");let A=0;if(e.etiqueta){const $=h*.66;t.font=d(700,$*.42);const B=p(String(e.etiqueta).toUpperCase(),.18),G=t.measureText(B).width+$*1.1,O=f+_-$-(e.solo?0:h*.28),V=m+(e.solo?0:h*.28);t.fillStyle=u,t.fillRect(V,O,G,$),t.fillStyle="#000",t.fillText(B,V+$*.5,O+$*.54),"letterSpacing"in t&&(t.letterSpacing="0em"),A=$+h*.5}if(e.solo)return null;let C=h*.55;e.titulo&&(t.font=d(500,h*.4),t.fillStyle="rgba(244,241,234,0.82)",t.textAlign="center",t.fillText(p(String(e.titulo).toUpperCase(),.22),m+g/2,f+h*1.95),"letterSpacing"in t&&(t.letterSpacing="0em"),t.textAlign="left",C=h*2);const b=g*.07,S=f+h+C,I=f+_-Math.max(A,h*.5)-h*.2;return{x:m+b,y:S,w:g-b*2,h:Math.max(h,I-S)}}_tint(t,e){const n=document.createElement("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");return i.drawImage(t,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,n.width,n.height),n}_blit(t){const{ctx:e,canvas:n}=this;e.globalCompositeOperation="source-over",e.clearRect(0,0,n.width,n.height),t&&e.drawImage(t,0,0)}show(t,{duration:e=.75,intensity:n=1,area:i=null,tarjeta:a=null}={}){this.page=t,this.area=i,this.tarjeta=a;const r=this._render(t),o=this.cur;this.cur=r,this.visible=!0,this.canvas.classList.add("on"),this._transition(o,r,e,n)}hide({duration:t=.5}={}){if(!this.visible)return;this.visible=!1;const e=this.cur;this.cur=null,this.page=null,this._transition(e,null,t,1,()=>this.canvas.classList.remove("on"))}crumble({cell:t=20,secs:e=1.6,cover:n=.55}={}){if(!this.visible||!this.cur)return[];const i=this.canvas.width,a=this.canvas.height,r=this.rects?.[0]||{x:0,y:0,w:i,h:a},o=Math.max(0,Math.floor(r.x)),l=Math.max(0,Math.floor(r.y)),c=Math.min(i-o,Math.ceil(r.w)),u=Math.min(a-l,Math.ceil(r.h));if(c<2||u<2)return[];const h=this.cur.getContext("2d",{willReadFrequently:!0}).getImageData(o,l,c,u).data,d=[],p=Math.max(4,Math.round(t));for(let P=0;P<u;P+=p)for(let E=0;E<c;E+=p){let A=0,C=0;for(let S=P+1;S<Math.min(u,P+p);S+=3)for(let I=E+1;I<Math.min(c,E+p);I+=3)C++,h[(S*c+I)*4+3]>120&&A++;if(!A)continue;const b=e*(.55*(E/c)+.45*Math.random());d.push({x:o+E,y:l+P,s:p,at:b,letter:C>0&&A/C>=n})}const g=document.createElement("canvas");g.width=i,g.height=a;const _=g.getContext("2d");_.drawImage(this.cur,0,0);const m=[...d].sort((P,E)=>P.at-E.at),f=this.animTok=(this.animTok||0)+1;this.anim=f,this.visible=!1,this.cur=null,this.page=null;const T=performance.now();let w=0;const y=()=>{if(f!==this.animTok)return;const P=(performance.now()-T)/1e3;for(;w<m.length&&m[w].at<=P;){const E=m[w++];_.clearRect(E.x-1,E.y-1,E.s+2,E.s+2)}this._blit(g),w<m.length?qi(y):(this.anim=0,this._blit(null),this.canvas.classList.remove("on"))};return qi(y),d}_transition(t,e,n,i,a){const r=this.animTok=(this.animTok||0)+1;this.anim=r;const{ctx:o,canvas:l}=this,c=l.width,u=l.height,[h,d]=this.colors||["#ff9898","#9999ff"],p=[t,e].map(T=>T?{b:T,r:this._tint(T,h),c:this._tint(T,d)}:null),g=performance.now();let _=0,m=[];const f=()=>{if(r!==this.animTok)return;const T=performance.now(),w=Math.min(1,(T-g)/(n*1e3)),y=Math.sin(Math.PI*w)*i;if(T-_>45){_=T,m=[];let P=0;for(;P<u;){const E=Math.max(2,Math.round(Math.random()**2*u*.09));m.push({y:P,h:E,dx:(Math.random()-.5)*c*.18*y*(Math.random()<.35?2.2:1),src:Math.random()<w?1:0,split:Math.random()<.6}),P+=E}}o.globalCompositeOperation="source-over",o.clearRect(0,0,c,u),o.globalCompositeOperation="lighter";for(const P of m){const E=p[P.src]||p[1-P.src];if(!E)continue;const A=P.split?c*.012*y:0;A?(o.drawImage(E.r,0,P.y,c,P.h,P.dx+A,P.y,c,P.h),o.drawImage(E.c,0,P.y,c,P.h,P.dx-A,P.y,c,P.h)):o.drawImage(E.b,0,P.y,c,P.h,P.dx,P.y,c,P.h)}if(y>.4)for(let P=0;P<6;P++){const E=p[Math.random()<w?1:0];if(!E)continue;const A=c*(.05+Math.random()*.25),C=u*(.01+Math.random()*.05),b=Math.random()*(c-A),S=Math.random()*(u-C);o.drawImage(E.b,b,S,A,C,b+(Math.random()-.5)*c*.2,S,A,C)}w<1?qi(f):(this.anim=0,this._blit(e),a?.())};qi(f)}}function Wg(s,{aspect:t=4,upper:e=!0}={}){const n=String(s||"").trim().replace(/\s+/g," "),i=e?n.toUpperCase():n,a=i.split(" "),r=480,o=`700 ${r}px "Marca FLAT", "Geist Mono", "IBM Plex Mono", monospace`,l=document.createElement("canvas").getContext("2d");l.font=o;const c=g=>l.measureText(g).width,u=r*1.04;let h=null;for(let g=1;g<=Math.min(4,a.length);g++){const _=c(i)/g,m=[];let f="";for(const P of a){const E=f?`${f} ${P}`:P;f&&c(E)>_*1.08&&m.length<g-1?(m.push(f),f=P):f=E}m.push(f);const T=Math.max(...m.map(c)),w=m.length*u,y=Math.min(t/T,1/w);(!h||y>h.scale*1.02)&&(h={lines:m,bw:T,bh:w,scale:y})}const d=document.createElement("canvas");d.width=Math.ceil(h.bw+r*.1),d.height=Math.ceil(h.bh+r*.1);const p=d.getContext("2d");return p.font=o,p.fillStyle=`rgb(${wa.join(",")})`,p.textAlign="center",p.textBaseline="middle",h.lines.forEach((g,_)=>p.fillText(g,d.width/2,r*.05+u*(_+.5))),fh(d)}const Er=["clasica","muro","cruce","constelacion","sedimento","partitura"],tc={1:"clasica",2:"muro",3:"cruce",4:"constelacion",5:"clasica",6:"sedimento",7:"partitura",8:"muro",9:"constelacion"},Ea=new Set(["c","d","f","s","p","t","l","z","0"," "]);function bi(s,t){const e=String(s?.tecla||"").trim().toLowerCase().slice(0,1);return e||(t<9?String(t+1):"")}function mh(s,t){if(Er.includes(s?.animacion))return s.animacion;const e=bi(s,t);return tc[e]?tc[e]:Er[t%Er.length]}const qe="FLAT",Oe={flat:"FLAT",charlas:"Ciclo de charlas y talleres FLAT",vertice:"Vértice - Laboratorio de Blockchain"},Si=s=>s==="umbral"?"flat":Oe[s]?s:"",Ta=s=>Oe[Si(s?.presentacion)]||qe,$g={organizadores:"Organiza","socio-cultural":"Esto solo es posible gracias a",patrocinadores:"Esto solo es posible gracias a",acompanan:"Acompaña",apoyan:"Acompaña",embajadas:"Embajadas y consulados","media-partner":"Media partner"},gh=s=>$g[String(s||"").replace(/\/+$/,"").split("/").pop()]||"",Tr=(s,t,e,n)=>Number.isFinite(s)?Math.min(e,Math.max(t,s)):n,Qe={artists:[{name:"Nombre del artista 1"},{name:"Nombre del artista 2"},{name:"Nombre del artista 3"},{name:"Nombre del artista 4"}],loop:[{tipo:"logos",carpeta:"logos/flat",imagenes:[],render:"imagen",duracion:10,por_pagina:1,de_a_uno:!0,monocromo:!0,letras:"",alt:"FLAT",fondo:!0},{tipo:"texto",contenido:qe,render:"solido",duracion:12,letras:qe.toUpperCase()},{tipo:"logos",carpeta:"logos/organizadores",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"ORGANIZAN"},{tipo:"logos",carpeta:"logos/socio-cultural",imagenes:[],render:"imagen",duracion:16,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"SOCIO CULTURAL"},{tipo:"logos",carpeta:"logos/patrocinadores",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"PATROCINAN"},{tipo:"logos",carpeta:"logos/acompanan",imagenes:[],render:"imagen",duracion:8,por_pagina:10,de_a_uno:!1,monocromo:!0,letras:"",alt:"ACOMPAÑAN"},{tipo:"logos",carpeta:"logos/embajadas",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"EMBAJADAS"},{tipo:"logos",carpeta:"logos/media-partner",imagenes:[],render:"imagen",duracion:6,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"MEDIA PARTNER"},{tipo:"logos",carpeta:"logos/apoyan",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"APOYAN"}],prompt_estetica:"",curaduria:"",imagenes:"grilla",polaridad:"alternar",presentacion:"flat",formato:"8400x690/3175,1775,3450",inicio_por_voz:!0,umbral_voz:.35,forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",tratamiento:"azar",prompt_grilla:"",director:"openai",cadencia:{preset:"estrofa"},estilos:{activos:["caligrama","ascii","glitch"],modo:"llm"},glitch_ambiente:0,ascii_filas:40,marca:{base:"#FFFFFF",secundario:"#CCCCCC",acento:"#CCFF00",fuente:"",fuente_nombre:"",mayusculas:!0,global:!0},muro:{tipo:"grilla",filas:34,mayusculas:!0},cero:{palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100},loop_estilo:{fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1},brillo:{fondo:1,palabras:1,cosas:1},franjas:[],pointcloud:!0,profundidad:.45,nube:1,orbita:.6,device:""},pa=new Map;function ma(s){return pa.has(s)||pa.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>{pa.delete(s),e(new Error(`no se pudo cargar ${String(s).slice(0,60)}`))},n.src=s})),pa.get(s)}class Xg{constructor({field:t,onSession:e,notify:n,fetchLogos:i,onPrerollReset:a,interiorTarget:r=4e3}){this.field=t,this.onPrerollReset=a,this.recToken=0,this.fetchLogos=i,this.pageTimers=[],this.logoCache=new Map,this.onSession=e,this.notify=n,this.interiorTarget=r,this.settings=structuredClone(Qe),this.state="loop",this.mode="poema",this.recording=!1,this.artistIdx=-1,this.loopIndex=-1,this.loopTimer=0,this.loopToken=0,this.overlay=document.createElement("div"),this.overlay.id="overlay",this.overlayImg=document.createElement("img"),this.overlay.appendChild(this.overlayImg),document.body.appendChild(this.overlay),this.stage=new Ql,this.titleStage=new Ql,this.solidText="",this.corner=document.createElement("div"),this.corner.id="corner",this.cornerImg=document.createElement("img"),this.corner.appendChild(this.cornerImg),document.body.appendChild(this.corner)}async _showCorner(){const t=this.field,e=.14,n=.03,i=t.focus.x0/t.W+.5,a=t.focus.w/t.W,r=o=>t.reservedFrac=[{x0:i+a*(1-n-e-.02),x1:i+a,y0:0,y1:n+e*(t.focus.w/t.H)/Math.max(.3,o)+.02}];if(r(2.5),!this.cornerSrc)try{const o=this._loopSteps().find(c=>c.tipo==="logos"&&/flat/i.test(c.carpeta||""))||{carpeta:"logos/flat"},l=this.fetchLogos?await this.fetchLogos(o.carpeta):[];if(l.length){const c=wr(await ma(l[0]),{monocromo:!0});this.cornerSrc=typeof c.toDataURL=="function"?c.toDataURL():l[0],this.cornerAr=(c.width||1)/(c.height||1)}}catch(o){console.warn("[corner]",o.message)}this.state!=="perform"||this.mode!=="pocas"||this.cornerSrc&&(this.cornerImg.src=this.cornerSrc,r(this.cornerAr||2.5),this.corner.classList.add("on"))}_hideCorner(){this.corner.classList.remove("on"),this.field.reservedFrac=[]}get estilo(){return{...Qe.loop_estilo,...this.settings.loop_estilo||{}}}get telonLoop(){return this.estilo.fondo!=="orbital"}_tarjeta(t){const e=this.estilo;if(!e.tarjeta)return null;const n=String(t?.titulo||"").trim();return{titulo:n==="-"?"":n||gh(t?.carpeta),etiqueta:e.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}}basePalette(){const t=this.settings.marca||{};return t.global?{base:t.base,secundario:t.secundario,acento:t.acento,uso_acento:.08}:{}}setSettings(t){this.settings={...structuredClone(Qe),...t},this._addNewLogoGroups(),this._addFlatStep(),this._flatLogoCentered(),this._titleAfterFlat()}_titleAfterFlat(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_titulo_v7)return;const e=t.findIndex(n=>n&&n.tipo==="texto");if(e>=0){const[n]=t.splice(e,1),i=t.findIndex(a=>a&&a.carpeta==="logos/flat");t.splice(i+1,0,n)}this.settings.loop_titulo_v7=!0}_flatLogoCentered(){const t=this.settings.loop;if(!(!Array.isArray(t)||this.settings.loop_flat_v4)){for(const e of t)e&&e.carpeta==="logos/flat"&&(e.fondo=!0,delete e.si_vacia);this.settings.loop_flat_v4=!0}}_addFlatStep(){const t=this.settings.loop;!Array.isArray(t)||this.settings.loop_flat_v3||(t.some(e=>e&&e.carpeta==="logos/flat")||t.unshift(structuredClone(Qe.loop[0])),this.settings.loop_flat_v3=!0)}_addNewLogoGroups(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_grupos_v2)return;const e=n=>t.some(i=>i&&i.carpeta===n);if(e("logos/organizadores")||e("logos/patrocinadores")){const n=Qe.loop.filter(a=>a.tipo==="logos"&&!e(a.carpeta));let i=t.reduce((a,r,o)=>r&&r.tipo==="logos"?o+1:a,0);for(const a of n)t.splice(i++,0,structuredClone(a))}this.settings.loop_grupos_v2=!0}get artists(){return(this.settings.artists||[]).map(t=>t&&typeof t=="object"?t:{})}artistForKey(t){return t=String(t||"").toLowerCase(),!t||Ea.has(t)?-1:this.artists.findIndex((e,n)=>e.name&&e.name.trim()&&bi(e,n)===t)}label(){return this.state==="loop"?"loop":this.state==="title"?"título (T para comenzar)":this.state==="artist"?`artista: ${this.artists[this.artistIdx]?.name||""} (tecla ${bi(this.artists[this.artistIdx],this.artistIdx).toUpperCase()})`:this.state==="flat"?"cierre: logo de FLAT (glitch cada 4 s)":`${this.mode} · ${this.recording?"grabando":"detenido"}`}toggleRecord(){this.recording?this.stop():this.start(...this.nextRecording())}artistAnim(t){return mh(this.artists[t-1],t-1)}nextRecording(){if(this.state==="artist"){const t=this.artistAnim(this.artistIdx+1);return t==="clasica"?["poema",{dissolve:!0}]:["muro",{dissolve:!0,variante:t}]}return[this.state==="perform"?this.mode:"poema",{variante:this.variant}]}stop(){this.recording&&(this._setRecording(!1),this.field.cursorEnabled=!1,this.field.setSpeaking(!1),this.notify("detenido"))}goLoop(t=-1){this._setRecording(!1),an(this.loopTimer);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearScene(),e.resetCorpus(this._loopCorpus()),e.cursorEnabled=!1,e.setSceneDensity(.06),e.setPalette(this.basePalette()),e.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),this.state="loop",this.loopIndex=t,this.telonLoop||e.setSceneDensity(0),this.notify("LOOP"),this._nextLoop()}_loopCorpus(){const t=(this.settings.loop||[]).filter(n=>n.tipo==="texto").map(n=>n.letras||n.contenido||"");t.push("FLAT");const e=String(this.settings.curaduria||"").replace(/\s+/g," ").trim().slice(0,500);return e&&t.push(e),t.filter(Boolean).join("  ")||qe}_loopSteps(){return(this.settings.loop||[]).filter(t=>t&&(t.contenido||t.tipo==="logos"))}step(t=1){const e=this._loopSteps(),n=e.findIndex(o=>o.tipo==="logos"&&/flat/i.test(o.carpeta||"")),i=e.findIndex(o=>o.tipo==="texto"),r=this.state==="loop"&&this.loopIndex===n&&i>=0?i:Math.max(0,n);if(this.state!=="loop"){this.goLoop(r-1);return}this.loopIndex=r-1,this._nextLoop()}async _nextLoop(){if(an(this.loopTimer),this.state!=="loop")return;const t=this._loopSteps();if(!t.length)return;this.loopIndex=(this.loopIndex+1)%t.length;const e=t[this.loopIndex],n=++this.loopToken;let i=Math.min(600,Math.max(2,+e.duracion||10));try{const a=await this._playStep(e,n);a===-1?(this.emptySkips=(this.emptySkips||0)+1,i=this.emptySkips>=t.length?4:.05):(this.emptySkips=0,Number.isFinite(a)&&a>0&&(i=a))}catch(a){console.warn("[loop]",a)}n!==this.loopToken||this.state!=="loop"||(this.loopTimer=ii(()=>this._nextLoop(),i*1e3))}async _playStep(t,e){const n=this.field;if(this._hideImage(t.tipo==="logos"),n.clearTitle(),t.tipo==="logos"){n.setBackdrop(this.telonLoop&&!!t.fondo),n.setBackdropHoles([]);const u=await this._playLogos(t,e);if(u===null&&t.si_vacia==="texto"&&e===this.loopToken){this.stage.hide(),n.releaseFigure(!0),n.setBackdrop(this.telonLoop),n.showTitle(t.alt||"FLAT",{maxSize:.2});return}return u===null?-1:u}this.stage.hide(),n.setBackdrop(this.telonLoop),n.setBackdropHoles([]);let i=t.tipo==="imagen"?"imagen":"texto",a=String(t.contenido||""),r=null;if(i==="imagen")try{r=await ma(a)}catch(u){console.warn("[loop]",u.message,"→ uso el texto alternativo"),i="texto",a=t.alt||t.letras||a.split("/").pop().replace(/\.[a-z0-9]+$/i,"").toUpperCase()}if(e!==this.loopToken)return;const l={modo_visual:"concreto",relleno:"ambos",tipografia:"mixta",verso:t.letras||(i==="texto"?a:this._loopCorpus()),permanente:!0,figura:a.slice(0,40)};if(i==="imagen"&&t.render==="imagen"){n.releaseFigure(!0),this._showImage(r.src);return}if(i==="texto"&&t.imagen){n.releaseFigure(!0),this._showImage(t.imagen,!0);return}if(i==="texto"&&t.render==="solido"){n.releaseFigure(!0),await this._showSolidTitle(a);return}if(i==="texto"&&t.render==="titulo"){n.releaseFigure(!0),n.showTitle(a);return}const c=i==="imagen"?jl(r,{interiorTarget:this.interiorTarget}):K0(a,{interiorTarget:this.interiorTarget,aspect:n.focus.w/n.H});c?n.formFigure(c,l):i==="imagen"?this._showImage(r.src):n.showTitle(a)}async _playLogos(t,e){const n=[];if(t.carpeta&&this.fetchLogos)try{n.push(...await this.fetchLogos(t.carpeta))}catch(c){console.warn("[logos]",c.message)}n.push(...(t.imagenes||[]).filter(Boolean));const i=await Promise.allSettled(n.map(c=>ma(c)));if(e!==this.loopToken)return 0;const a=t.monocromo!==!1,r=[];if(i.forEach((c,u)=>{if(c.status!=="fulfilled")return;const h=`${a?"m":"c"}|${n[u].length}|${n[u].slice(0,80)}|${n[u].slice(-80)}`;this.logoCache.has(h)||this.logoCache.set(h,wr(c.value,{monocromo:a})),r.push(this.logoCache.get(h))}),!r.length)return null;const o=t.de_a_uno?r.map(c=>[c]):Gg(r,+t.por_pagina||8),l=Math.min(600,Math.max(2,+t.duracion||8));return o.forEach((c,u)=>{const h=ii(()=>e===this.loopToken&&this._showLogoPage(c,t),u*l*1e3);this.pageTimers.push(h)}),l*o.length}_showLogoPage(t,e){const n=this.field;if(e.render==="letras"){this.stage.hide();const i=jl(Vg(t),{interiorTarget:this.interiorTarget});if(i){n.formFigure(i,{modo_visual:"concreto",relleno:"volumen",tipografia:"mono",verso:e.letras||e.alt||"LOGOS",permanente:!0,figura:"logos"});return}}if(n.releaseFigure(!0),e.fondo&&t.length){const i={w:.42,h:.4},a=t[0].width/t[0].height,r=Math.min(n.focus.w*i.w,n.H*i.h*a),o=r/a,l=n.H*.05,c=n.focus.cx;n.setBackdropHoles([{x0:c-r/2-l,x1:c+r/2+l,y0:-o/2-l,y1:o/2+l}]),this.stage.show(t,{area:i});return}this.stage.show(t,{tarjeta:this._tarjeta(e)})}_showImage(t,e=!1){this.overlayImg.src=t,this.overlay.classList.toggle("pleno",e),this.overlay.classList.add("on")}async _showSolidTitle(t){const e=this.field,n={w:.86,h:.5},i=String(t||"").trim();if(!i)return;if(!(this.titleStage.visible&&this.solidText===i)){try{await document.fonts.load('700 100px "Geist Mono"')}catch{}const c=Wg(i,{aspect:e.focus.w*n.w/(e.H*n.h),upper:this.settings.marca?.mayusculas!==!1});this.solidText=i,this.solidAspect=c.width/c.height;const u=this.estilo,h=u.tarjeta?{solo:!0,etiqueta:u.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}:null;this.titleStage.show([c],{area:n,duration:.9,intensity:1.2,tarjeta:h})}const a=this.solidAspect||4,r=Math.min(e.focus.w*n.w,e.H*n.h*a),o=r/a,l=e.H*.04;e.setBackdropHoles([{x0:e.focus.cx-r/2-l,x1:e.focus.cx+r/2+l,y0:-o/2-l,y1:o/2+l}])}_crumbleTitle(){const t=this.titleStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,a=Math.max(5,i*.017),r=t.crumble({cell:a,secs:1.7}),o=this.solidText;this.solidText="";const l=e.H/i,c=r.filter(u=>u.letter).map(u=>({x:((u.x+u.s/2)/n-.5)*e.W,y:(.5-(u.y+u.s/2)/i)*e.H,s:u.s*l,at:u.at}));queueMicrotask(()=>e.crumbleCells(c,o))}_hideImage(t=!1,e=!1){e||this._crumbleTitle(),this._hideCorner(),an(this.flatTimer),this.flatTimer=0,this.overlay.classList.remove("on"),t||this.stage.hide(),this.pageTimers.forEach(an),this.pageTimers=[]}async goFlatFinal(){this._setRecording(!1),an(this.loopTimer);const t=++this.loopToken;this._hideImage(!0);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearSparse(),e.clearFlow(),e.clearWords(),e.cursorEnabled=!1,e.releaseFigure(!0),e.clearTitle(),e.setShape(null),e.setBackdropHoles([]),e.setBackdrop(!1),e.setSceneDensity(.03),e.onTransition?.(.9),this.state="flat",this.notify("FLAT");const n=this._loopSteps().find(r=>r.tipo==="logos"&&/flat/i.test(r.carpeta||""))||{carpeta:"logos/flat",monocromo:!0};let i=null;try{const r=this.fetchLogos?await this.fetchLogos(n.carpeta):[];r.length&&(i=wr(await ma(r[0]),{monocromo:n.monocromo!==!1}))}catch(r){console.warn("[flat]",r.message)}if(t!==this.loopToken||this.state!=="flat")return;if(!i){e.showTitle(n.alt||"FLAT",{maxSize:.2});return}const a={w:.5,h:.46};ii(()=>t===this.loopToken&&this.stage.show([i],{area:a,duration:1.1,intensity:1.3}),900),this.flatTimer=wh(()=>{if(t!==this.loopToken||this.state!=="flat")return an(this.flatTimer);this.stage.hide({duration:.45}),e.onTransition?.(.8),ii(()=>t===this.loopToken&&this.state==="flat"&&this.stage.show([i],{area:a,duration:.9,intensity:1.4}),550)},4e3)}_holdTitle(t){an(this.loopTimer),this.loopToken++;for(const e of this.pageTimers)an(e);this.pageTimers=[],this.state="title",this.notify(`${t} — T para comenzar`)}goTitle(){this._setRecording(!1),an(this.loopTimer),this.loopToken++;const t=this._loopSteps().find(a=>a.tipo==="texto"),e=t&&t.contenido||qe,n=t?.render==="solido";this._hideImage(!1,n&&this.titleStage.visible&&this.solidText===e.trim());const i=this.field;i.wallFx=!1,i.sparseMode=!1,i.artistWall=!1,i.flowMode=null,i.backdropOnlyShape=!1,i.clearScene(),i.resetCorpus(this._loopCorpus()),i.cursorEnabled=!1,i.setSceneDensity(this.telonLoop?.06:0),i.setPalette(this.basePalette()),i.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),i.setBackdrop(this.telonLoop),t?.imagen?this._showImage(t.imagen,!0):n?this._showSolidTitle(e):i.showTitle(e),this.state="title",this.notify(`${e} — T para comenzar`)}goArtist(t){const e=this.artists[t-1];if(!e?.name?.trim())return this.notify(`No hay artista ${t} (configúralo con C)`,!0),!1;this._setRecording(!1),an(this.loopTimer),this.loopToken++,this._hideImage();const n=this.field;n.clearScene(),n.resetCorpus(e.name),n.cursorEnabled=!1,n.setSceneDensity(.06),n.setPalette(this.basePalette()),n.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),n.setBackdrop(!0),n.showTitle(e.name),n.sparseMode=!1,n.artistWall=!1,n.flowMode=null,n.backdropOnlyShape=!1,n.wallFx=!0,this.state="artist",this.artistIdx=t-1,this.artistAt=performance.now();const i=this.loopToken;return ii(()=>i===this.loopToken&&this.state==="artist"&&this.onPrerollReset?.(),3e3),this.notify(`${bi(e,t-1).toUpperCase()} · ${e.name} — S para comenzar`),!0}start(t="poema",{dissolve:e=!1,variante:n=null}={}){const i=this.state==="artist",a=t==="muro"?n||"muro":null;an(this.loopTimer),this.loopToken++,this._hideImage();const r=this.field;r.setBackdropHoles([]),this.state!=="perform"&&(r.releaseFigure(!0),e?r.dissolveTitle(2.6):r.clearTitle());const o=a==="sedimento"||a==="partitura"?a:null;r.flowMode!==o&&r.clearFlow(),!(this.state==="perform"&&this.mode===t&&this.variant===a)&&t!=="muro"&&r.clearSparse(),r.sparseMode=t==="pocas"||a==="constelacion";const c={...Qe.cero,...this.settings.cero||{}};r.sparseMax=t==="pocas"?Math.round(Tr(+c.palabras,2,80,12)):14,r.sparseCfg=t==="pocas"?{lineas:c.lineas,vida:Tr(+c.vida,2,120,13),tamanos:c.tamanos,aparecen:Tr(+c.aparecen,5,100,100),reparto:Array.isArray(c.reparto)?c.reparto:null}:{lineas:"figura",vida:13,tamanos:"media",aparecen:100,reparto:null},r.sparseKeep=0,r.artistWall=a==="muro"||a==="cruce",r.flowMode=a==="sedimento"||a==="partitura"?a:null,r.artistCross=a==="cruce",r.backdropOnlyShape=t==="muro",r.wallFx=t==="poema"||t==="palabras",t==="pocas"?(r.releaseFigure(!0),r.clearTitle(),r.setShape(null),r.clearWords(),r.wipe(),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setPhysics({modo:"lluvia_text_rain",intensidad:.15,velocidad:.3,turbulencia:.1,densidad:.3}),r.onTransition?.(.9)):t==="muro"?((this.state!=="perform"||e)&&r.dissolveBackdrop(2.6),r.setShape(null),r.clearWords(),r.clearSparse(),r.clearFlow(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setSceneDensity(0),r.setPhysics({modo:"lluvia_text_rain",intensidad:.2,velocidad:.3,turbulencia:.1,densidad:.3})):t==="palabras"?(r.releaseFigure(!0),r.setBackdrop(!0),r.wordsToBackdrop=!0,r.cursorEnabled=!1,r.setSceneDensity(.05),r.setPhysics({modo:"lluvia_text_rain",intensidad:.25,velocidad:.3,turbulencia:.1,densidad:.4})):(r.clearWords(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!0,r.setSceneDensity(.18),r.setPhysics({modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.2,densidad:.6})),this.state="perform",this.mode=t,this.variant=a,t==="pocas"&&this._showCorner();const u=i&&this.artistAt?3e3-(performance.now()-this.artistAt):0;if(u>0){const h=++this.recToken;this.recording=!1,ii(()=>h===this.recToken&&this.state==="perform"&&this._setRecording(!0),u)}else this._setRecording(!0);this.notify(`● GRABANDO · ${{palabras:"palabras",pocas:"pocas palabras",muro:"artista"}[t]||"poema"}`)}goSparse(){this.start("pocas")}startWords(){this.state==="perform"&&this.mode==="palabras"&&this.recording||this.start("palabras")}_setRecording(t){t||(this.recToken=(this.recToken||0)+1),this.recording=t,this.onSession({recording:t,mode:this.mode})}resync(){this.onSession({recording:this.recording,mode:this.mode})}}const qg=[["C","abrir / cerrar este panel"],["→ / ←","loop: alterna FLAT ↔ título del ciclo (desde otro paso vuelve a FLAT). Los logos pasan solos en el loop automático"],["T","desde el título (o cuando sea): empieza a grabar en modo palabras, hasta elegir artista"],["tecla del artista","la que tiene cada uno en «Artistas» (por defecto 1 … 9): su placa; cuando empieza a hablar el nombre se borra y arranca la animación (o con S)"],["0","sólo transcripción: se borra todo; pocas palabras que arman figuras entre ellas y se rompen con glitch"],["Z","cierre: todo se desarma y queda el logo de FLAT, que cada 4 s se rompe con glitch y se vuelve a armar"],["S","grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla)"],["P","detener la grabación (igual que S cuando está grabando)"],["L","volver al loop (deja de grabar)"],["F","pantalla completa"],["D","panel técnico / simulación sin micrófono"]],Ar={verso:{min_s:0,palabras:1,pausa_s:0,max_s:0},estrofa:{min_s:14,palabras:10,pausa_s:1.8,max_s:45},contemplativa:{min_s:25,palabras:20,pausa_s:2.5,max_s:70}},jg={clasica:"clásica",muro:"muro",cruce:"cruce",constelacion:"constelación",sedimento:"sedimento",partitura:"partitura"},fe=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);class Yg{constructor({getSettings:t,onChange:e,onDevice:n,onChannel:i,onChannel2:a,onSetRec:r,onShowPrompt:o,requestDevices:l,onScanLogos:c,onSaveKey:u,onRecord:h,onStop:d,onPreviewStyle:p,defaultPrompt:g}){this.onPreviewStyle=p,this.onOpenFolder=arguments[0].onOpenFolder,this.onTestGrid=arguments[0].onTestGrid,this.onRecord=h,this.onStop=d,this.onSaveKey=u,this.onScanLogos=c,this.getSettings=t,this.onChange=e,this.onDevice=n,this.onChannel=i,this.onSetRec=r,this.onCronograma=arguments[0].onCronograma,this.onOpenPage=arguments[0].onOpenPage,this.crono=null,this.onShowPrompt=o,this.requestDevices=l,this.defaultPrompt=g||"",this.devices=[],this.currentDevice="",this.peak=0,this.lastAudio=0,this.backend=!1;const _=document.createElement("div");_.id="config",_.innerHTML=`
      <header><h1><span data-pres-title>FLAT</span> · operación</h1><span class="saved" data-saved></span><button data-act="close">Cerrar (C)</button></header>
      <section>
        <h2>Atajos</h2>
        <dl class="keys">${qg.map(([m,f])=>`<dt>${m}</dt><dd>${f}</dd>`).join("")}</dl>
        <div class="state">Estado: <b data-state>—</b></div>
        <p class="hint warn" data-notice></p>
        <div class="row rec">
          <button data-act="record" class="rec-on">● Grabar (S)</button>
          <button data-act="stop" class="rec-off">■ Detener (P)</button>
        </div>
      </section>
      <section>
        <h2>Curaduría</h2>
        <p class="hint">Escribe con tus palabras de qué trata la muestra, qué buscas que se vea y qué no. El director de
        arte lo lee antes de cada verso y lo toma como guía principal. Se aplica al siguiente verso.</p>
        <textarea data-curaduria rows="7" spellcheck="true" placeholder="Ej.: El ciclo reúne charlas y talleres sobre arte, sonido y tecnología. Me interesa que las imágenes sean frágiles, a medio formar, como si la voz las sostuviera. Nada literal ni decorativo; preferir el cuerpo, la casa y el agua. Que el silencio también ocupe lugar."></textarea>
      </section>
      <section>
        <h2>Imágenes</h2>
        <label><input type="radio" name="imagenes" value="grilla" data-sopt="imagenes"> Grilla de texto: el LLM devuelve la figura como texto y se compone con las palabras dichas</label><br>
        <label><input type="radio" name="imagenes" value="llm" data-sopt="imagenes"> Caligrama: el LLM dibuja un trazado y las letras lo recorren</label><br>
        <label><input type="radio" name="imagenes" value="biblioteca" data-sopt="imagenes"> Curadas: biblioteca de 20 figuras (más rápido)</label>
        <div class="row">
          <span>Director de arte:</span>
          <select data-sopt="director">
            <option value="openai">OpenAI (rápido, misma clave)</option>
            <option value="ollama">Ollama (local, sin internet)</option>
            <option value="deepseek">DeepSeek (requiere su clave)</option>
          </select>
        </div>
        <div class="vu-info"><span>Última imagen</span><span data-last>—</span></div>
        <h2>Estilos de imagen (oscilan entre los activos)</h2>
        <div class="styles">
          <label><input type="checkbox" data-style="caligrama"> Caligrama + nube de puntos</label>
          <button data-act="preview" data-style-preview="caligrama">ver</button>
          <label><input type="checkbox" data-style="ascii"> ASCII de densidad (grilla mono)</label>
          <button data-act="preview" data-style-preview="ascii">ver</button>
          <label><input type="checkbox" data-style="glitch"> Glitch azaroso</label>
          <button data-act="preview" data-style-preview="glitch">ver</button>
          <label><input type="checkbox" data-style="marca"> Manual de marca FLAT</label>
          <button data-act="preview" data-style-preview="marca">ver</button>
        </div>
        <div class="row">
          <span>Quién elige el estilo:</span>
          <select data-estmodo>
            <option value="llm">el LLM, según la estrofa y la curaduría</option>
            <option value="azar">azar</option>
            <option value="secuencia">secuencia</option>
          </select>
        </div>
        <div class="slider"><span>Glitch ambiente</span><input type="range" min="0" max="1" step="0.01" data-opt="glitch_ambiente"><output></output></div>
        <div class="slider"><span>Filas del ASCII</span><input type="range" min="24" max="100" step="1" data-opt="ascii_filas"><output></output></div>
        <h2>Marca FLAT</h2>
        <div class="row brand">
          <label>base <input type="color" data-marca="base"></label>
          <label>secundario <input type="color" data-marca="secundario"></label>
          <label>acento <input type="color" data-marca="acento"></label>
          <label><input type="checkbox" data-marca="mayusculas"> MAYÚSCULAS</label>
        </div>
        <label><input type="checkbox" data-marca="global"> Aplicar la marca a todo (subtítulos, nombres, muro, figuras, colores)</label>
        <div class="row">
          <button data-act="brand-font">Cargar tipografía de marca…</button>
          <span class="unit" data-brand-font>—</span>
        </div>
        <div class="swatches" title="colores del manual FLAT: clic = acento">
          ${[["#ff9898","Rosa"],["#9999ff","Ciclo Refracción"],["#3333cb","Cinema Liminal"],["#cccccc","Talleres y charlas"],["#9900cc","Espacio Inmersivo"],["#30d618","Blockchain"],["#0074ff","Hackatón"],["#ccff00","Conexión Sonora"],["#e6005c","Exposición"],["#8ecddd","Órbita Performer"]].map(([m,f])=>`<button data-act="swatch" data-color="${m}" title="${f} ${m}" style="background:${m}"></button>`).join("")}
        </div>
        <p class="hint">Manual de marca FLAT: Geist Mono (títulos, nombres, muro, figuras) y Roboto (texto). Acento por
        defecto: lima (#ccff00), el de las placas del festival; el rosa es #ff9898. Clic en un color = acento.</p>
        <h2>Cadencia: cada cuánto una imagen nueva</h2>
        <div class="row">
          <select data-cad="preset">
            <option value="estrofa">Por estrofa (recomendado)</option>
            <option value="verso">Cada verso</option>
            <option value="contemplativa">Contemplativa</option>
            <option value="personalizada">Personalizada</option>
          </select>
        </div>
        <div class="cad">
          <label>mínimo entre imágenes <input data-cad="min_s" type="number" min="0" max="300" step="1"> s</label>
          <label>palabras para una imagen <input data-cad="palabras" type="number" min="1" max="200" step="1"></label>
          <label>pausa que cierra la estrofa <input data-cad="pausa_s" type="number" min="0" max="15" step="0.1"> s</label>
          <label>tope sin imagen <input data-cad="max_s" type="number" min="0" max="600" step="1"> s (0 = sin tope)</label>
        </div>
        <div class="vu-info"><span>Próxima imagen</span><span data-cadence>—</span></div>
        <p class="hint">Se juntan los versos hasta reunir esas palabras y una pausa de cierre; el LLM recibe la estrofa
        entera y hace una sola imagen. Nunca antes del mínimo entre imágenes; si se lee de corrido, la fuerza el tope
        (o el triple de palabras). Entre imágenes las letras siguen vivas con la física.</p>
        <p class="hint">Si las imágenes en vivo tardan demasiado (más de ~6 s), prueba OpenAI como director o pasa a «Curadas».
        Si el director falla, se usa el siguiente disponible y, al final, la biblioteca.</p>
      </section>
      <section>
        <h2>Muro de palabras (modo T)</h2>
        <div class="row">
          <select data-muro="tipo">
            <option value="grilla">Muro en grilla (monoespaciado, tamaños por módulo)</option>
            <option value="disperso">Palabras dispersas</option>
          </select>
          <label class="unit"><input type="checkbox" data-muro="mayusculas"> MAYÚSCULAS</label>
        </div>
        <div class="slider"><span>Filas del muro</span><input type="range" min="16" max="70" step="1" data-muro="filas"><output></output></div>
        <p class="hint">Cada palabra dicha ocupa 1, 2 o 3 módulos de alto (las palabras clave y las dichas con más voz,
        más grandes), siempre alineada a la grilla. Llena la pared en orden de lectura; al completarla reescribe desde arriba.</p>
      </section>
      <section>
        <h2>Clave de OpenAI</h2>
        <div class="row">
          <input data-key type="password" placeholder="pega acá tu clave (sk-…)" autocomplete="off" spellcheck="false">
          <button data-act="save-key">Guardar clave</button>
        </div>
        <div class="vu-info"><span data-key-status>—</span></div>
        <p class="hint">Se guarda en el Llavero de la Mac (fuera de la carpeta del proyecto): actualizar o volver a
        descargar no la borra. Al guardarla, la transcripción se reconecta sola.</p>
      </section>
      <section>
        <h2>Micrófono</h2>
        <div class="row">
          <select data-device><option value="">(micrófono por defecto del sistema)</option></select>
          <button data-act="devices">Actualizar lista</button>
        </div>
        <div class="row">
          <span>Entrada de la placa:</span>
          <select data-channel><option value="1">1</option></select>
          <span>+ segunda entrada:</span>
          <select data-channel2><option value="0">(ninguna)</option></select>
          <span class="hint" data-channel-hint></span>
        </div>
        <p class="hint">Dos micrófonos a la vez (p. ej. mic 1 y mic 2 de la Focusrite): elegí la segunda entrada y las
        dos se suman. Clic en una barra = primera entrada; <b>Shift + clic</b> = segunda (otra vez = la saca).</p>
        <p class="hint">Placa multicanal (Focusrite 18i20): se miden todas las entradas a la vez. Hablá al micrófono y
        hacé clic en la barra que se mueve: ésa es la entrada que va al show.</p>
        <div class="inputs" data-inputs></div>
        <div class="vu"><i data-vu></i><b data-peak></b></div>
        <div class="vu-info"><span data-db>—</span><span data-signal>—</span></div>
        <div class="vu-info"><span>Transcripción (OpenAI)</span><span data-openai>—</span></div>
        <div class="row"><label><input type="checkbox" data-voz> Placa del artista: cuando la persona empieza a hablar, el nombre se borra y arranca la animación (sin apretar S)</label></div>
        <div class="row">
          <span>Nivel de voz para arrancar:</span>
          <input type="range" min="0.1" max="0.8" step="0.01" data-umbral-voz style="flex:1">
          <span data-umbral-val></span>
        </div>
        <p class="hint">Más alto = hace falta hablar más fuerte para que arranque (evita que lo dispare el ruido de la sala). Compará con la barra del micrófono.</p>
        <h2>Grabación de la sesión</h2>
        <div class="row"><label><input type="checkbox" data-rec-on checked> Grabar la sesión: el audio y todo lo que pasa en
        pantalla (teclas, palabras, dibujos, ajustes), para re-proyectarla igual otro día</label></div>
        <div class="row">
          <span>Carpeta:</span>
          <input data-rec-dir type="text" style="flex:1;min-width:220px" placeholder="(la de fábrica: Documentos/Ciclo FLAT/grabaciones)">
          <button data-act="rec-dir">Usar esta carpeta</button>
          <button data-act="open-rec">Abrir carpeta</button>
        </div>
        <p class="hint" data-recinfo>Grabación de la sesión: —</p>
        <p class="hint">Cada arranque del programa es una sesión nueva: una subcarpeta con fecha y hora (audio.wav,
        eventos.jsonl, ajustes.json y los logos). Para re-proyectar: <code>reproyectar.bat</code> (o
        <code>reproyectar_8400.bat</code> / <code>reproyectar_mac.command</code>). Cambiar de carpeta empieza una
        grabación nueva ahí, sin cortar el show. ~170 MB por hora de audio.</p>
        <p class="hint">Habla al micrófono: la barra debe moverse. Verde = señal, rojo = saturación. El micrófono lo abre el
        backend (server.py); si aparece «backend desconectado», arráncalo.</p>
      </section>
      <section>
        <h2>Tecla 0 · palabras</h2>
        <p class="hint">Cómo aparecen las palabras dichas en la tecla 0. Los cambios se ven enseguida.</p>
        <div class="slider"><span>Palabras que aparecen (%)</span><input type="range" min="5" max="100" step="5" data-cero="aparecen"><output></output></div>
        <div class="slider"><span>Palabras que quedan a la vez</span><input type="range" min="2" max="60" step="1" data-cero="palabras"><output></output></div>
        <div class="slider"><span>Segundos en pantalla</span><input type="range" min="3" max="90" step="1" data-cero="vida"><output></output></div>
        <div class="row">
          <span>Líneas que las unen:</span>
          <select data-cero="lineas">
            <option value="figura">sí, todas las de cada figura</option>
            <option value="oracion">sí, sólo las de la misma oración (se corta en cada punto)</option>
            <option value="no">no, sin líneas</option>
          </select>
        </div>
        <div class="row">
          <span>Tamaños:</span>
          <select data-cero="tamanos">
            <option value="iguales">todas iguales</option>
            <option value="poca">poca variación (1× y 2×)</option>
            <option value="media">variación media (1× a 3×)</option>
            <option value="mucha">mucha variación (1× a 5×)</option>
          </select>
        </div>
        <div class="row" style="margin-top:10px"><b>Reparto por pared (%)</b></div>
        <div data-reparto></div>
        <div class="row">
          <button data-act="reparto-parejo">Parejo según el ancho</button>
          <button data-act="reparto-auto">Como antes (automático)</button>
        </div>
        <p class="hint" data-reparto-info></p>
        <p class="hint">Cada palabra dura los segundos elegidos (±23 %) y se rompe con glitch; si se llega al máximo, se
        rompen las más viejas. Las palabras de enlace (de, la, y…) quedan chicas.</p>
        <p class="hint"><b>Palabras que aparecen</b>: de cada 100 palabras dichas, cuántas llegan a la pared. 100 = todas.
        Al bajar salen primero las de enlace (al 50 % no queda ninguna); por debajo de 50 % también se saltean
        palabras con peso, de forma pareja.</p>
      </section>
      <section>
        <h2>Brillo</h2>
        <div class="slider"><span>Fondo (telón y letras que caen)</span><input type="range" min="0" max="2" step="0.05" data-brillo="fondo"><output></output></div>
        <div class="slider"><span>Palabras, nombres y títulos</span><input type="range" min="0" max="2" step="0.05" data-brillo="palabras"><output></output></div>
        <div class="slider"><span>Logos, título sólido y dibujos</span><input type="range" min="0" max="2" step="0.05" data-brillo="cosas"><output></output></div>
        <p class="hint">1 = normal · 0 = apagado · 2 = el doble. Para todo junto: la nube de puntos tiene su intensidad
        en Estética.</p>
      </section>
      <section>
        <h2>Cronograma del día · flatfestival.org</h2>
        <p class="hint">El programa se fija qué día es y qué hay en el cronograma publicado en flatfestival.org (al
        arrancar y cada 30 min; sin internet usa la última copia). Propone una placa por lector de <b>Umbral</b> (y el
        desmontaje) o una por <b>charla / taller</b>. Lo que es en otra sala va sin tildar. «Usar» reemplaza la lista de
        Artistas y elige la presentación; después se puede corregir a mano.</p>
        <div class="row">
          <span>Día:</span><input type="date" data-crono-fecha>
          <button data-act="crono-hoy">Hoy</button><button data-act="crono-refresh">Volver a leer</button>
          <button data-act="acreditaciones" title="www.flatfestival.org/acreditaciones">Ver acreditaciones ↗</button>
        </div>
        <p class="hint" data-crono-info>Leyendo el cronograma…</p>
        <div data-crono></div>
      </section>
      <section>
        <h2>Artistas</h2>
        <p class="hint">Nombre del disertante y la tecla que muestra su placa: una letra o un número. Vacía = su número
        de orden (1 … 9). No se pueden usar C, D, F, S, P, T, L, Z ni 0 (son del show).</p>
        <div data-artists></div>
        <p class="hint warn" data-artists-msg></p>
        <button data-act="add-artist">+ Agregar artista</button>
      </section>
      <section>
        <h2>Loop</h2>
        <div class="row">
          <span>Presentación:</span>
          <select data-presentacion>${Object.entries(Oe).map(([m,f])=>`<option value="${m}">${fe(f)}</option>`).join("")}</select>
        </div>
        <p class="hint">Qué título se escribe en el loop después del logo de FLAT (y el de la ventana y este panel).</p>
        <p class="hint">Cada paso: texto (p. ej. el título del ciclo) o imagen (ruta dentro de <code>public/</code>, p. ej.
        <code>loop/flat.png</code>, o subir archivo). «letras» = la figura se forma con letras; «imagen» = se muestra tal cual;
        «título» = texto compuesto en tipografía.</p>
        <div class="row">
          <button data-act="open-logos">Abrir carpeta de logos</button>
          <span class="unit" data-userdir>Documentos/Ciclo FLAT/logos</span>
        </div>
        <div data-loop></div>
        <button data-act="add-step">+ Agregar paso</button>
        <h2>Estética del loop</h2>
        <div class="row">
          <span>Fondo:</span>
          <select data-lest="fondo">
            <option value="orbital">Figuras de puntos, como en flatfestival.org</option>
            <option value="ambos">Figuras de puntos + telón de palabras</option>
            <option value="telon">Telón de palabras (como antes)</option>
          </select>
        </div>
        <div class="slider"><span>Tamaño de las figuras</span><input type="range" min="0.4" max="2" step="0.05" data-lest="tamano"><output></output></div>
        <div class="row"><label><input type="checkbox" data-lest="tarjeta"> Tarjeta en los logos y el título (etiqueta FLAT, marco punteado, «ORGANIZA», «ACOMPAÑA»…)</label></div>
        <div class="row"><label><input type="checkbox" data-lest="grilla"> Grilla fina de fondo</label></div>
        <div class="row"><label><input type="checkbox" data-lest="bloques"> Bloques de color que saltan</label></div>
        <div class="row">
          <span>Etiqueta de abajo:</span>
          <input data-lest="etiqueta" maxlength="24" placeholder="MMAMM">
        </div>
        <p class="hint">El color de los bloques y las etiquetas es el «acento» de la marca (arriba, en «Marca FLAT»). Para volver al loop
        anterior: fondo «Telón de palabras» y destildar tarjeta, grilla y bloques.</p>
      </section>
      <section>
        <h2>Formato de salida</h2>
        <p class="hint">Tamaño del cuadro proyectado. Con un formato fijo la imagen se compone para esa proporción y se
        centra en la ventana (lo que sobra queda negro). Escribe otro como «ancho x alto»; con «@N» los primeros N px
        del ancho no se usan (un proyector apagado a la izquierda), p. ej. «13480x1080@1920». Con «/A,B,C» la salida son
        paredes contiguas de A, B y C px (p. ej. «8400x690/3175,1775,3450»): la de frente es la del medio (o la marcada con
        *); ahí van título, logos, nombres, verso y dibujos, y ninguna palabra se parte en una esquina.</p>
        <p class="hint" data-formato-url style="display:none"></p>
        <p class="hint" data-ventana></p>
        <div class="row">
          <select data-formato>
            <option value="8400x690/3175,1775,3450">8400 × 690 · tres paredes: oeste 3175 · norte 1775 (frente) · este 3450</option>
            <option value="1920x690">1920 × 690</option>
            <option value="1024x768">1024 × 768</option>
            <option value="1822x737">1822 × 737</option>
            <option value="13480x1080@1920">13480 × 1080 sin los primeros 1920 (se ven 11560 × 1080)</option>
            <option value="13480x1080">13480 × 1080 completo</option>
            <option value="1920x1080">1920 × 1080</option>
            <option value="pantalla">Pantalla completa</option>
            <option value="otro">Otro…</option>
          </select>
          <input data-formato-otro type="text" placeholder="ancho x alto" style="width:9em">
        </div>
      </section>
      <section>
        <h2>Franjas negras (sin palabras)</h2>
        <p class="hint">Tramos del ancho donde <b>no aparece nada</b>: quedan en negro y las palabras, el verso, el
        título y los logos se acomodan en el resto. Arrastrar sobre la barra para marcar una franja (clic en una franja
        para sacarla), o escribirlas en px: «desde-hasta», separadas por coma (p. ej. «3175-4950, 8000-8400»). En la
        ventana de control cada franja se ve con un borde punteado; en la pared es negro liso.</p>
        <div data-franjas-bar style="position:relative;height:34px;background:#1b1a18;border:1px solid #3a3835;cursor:crosshair;user-select:none;touch-action:none;margin:6px 0"></div>
        <div class="row">
          <input data-franjas type="text" placeholder="sin franjas · p. ej. 3175-4950" style="flex:1;min-width:14em">
          <button data-act="franjas-clear">Sacar todas</button>
        </div>
        <p class="hint" data-franjas-info></p>
      </section>
      <section>
        <h2>Grilla de texto</h2>
        <p class="hint">La ilustración es texto: el modelo devuelve la imagen como arte ASCII de 48×26 con tonos
        (« .:-=+*#%@») y el telón la dibuja con las palabras dichas. <b>Positivo</b>: la figura hecha de letras sobre
        negro. <b>Negativo</b>: la figura es un hueco negro en el muro. Abajo, la parte estética del pedido (el formato
        técnico se agrega solo).</p>
        <div class="row">
          <span>Dibujo con letras:</span>
          <select data-sopt="dibujo_letras">
            <option value="hibrido">Híbrido legible: se leen las palabras; el tono elige punto, minúscula, mayúscula o negrita</option>
            <option value="rampa">Rampa ASCII: cada letra se elige por su tinta (más volumen; las palabras no se leen)</option>
            <option value="estructura">Estructura: bordes con / \\ | _ y rampa adentro</option>
            <option value="brillo">Sólo brillo (como antes): el texto corre y se enciende según el tono; usa los tratamientos</option>
          </select>
        </div>
        <div class="row">
          <span>Forma:</span>
          <select data-sopt="forma_grilla">
            <option value="llm">Dibujada por el LLM (elegir el formato abajo; de fábrica: imagen ASCII con tonos)</option>
            <option value="emoji">Silueta de emoji elegido por el LLM (más literal)</option>
            <option value="letras">Arte ASCII sólo con las letras transcriptas (la imagen es el texto)</option>
          </select>
        </div>
        <div class="row" data-preset-row>
          <span>Formato del dibujo:</span>
          <select data-sopt="grilla_preset"></select>
        </div>
        <p class="hint" data-preset-desc></p>
        <div class="row">
          <span>Tratamiento:</span>
          <select data-sopt="tratamiento">
            <option value="azar">Variado (cambia en cada imagen)</option>
            <option value="topografia">Topografía: curvas de nivel de la forma</option>
            <option value="trama">Trama: semitono granulado</option>
            <option value="erosion">Erosión: la forma se deshace y se dispersa</option>
            <option value="eco">Eco: repeticiones que se desvanecen</option>
            <option value="silueta">Silueta: la forma plena con sus grises</option>
            <option value="llm">Que lo elija el LLM según la estrofa</option>
          </select>
        </div>
        <div class="row">
          <span>Polaridad:</span>
          <select data-sopt="polaridad">
            <option value="alternar">Alternar positivo / negativo</option>
            <option value="positivo">Siempre positivo</option>
            <option value="negativo">Siempre negativo</option>
            <option value="llm">Que la elija el LLM según la estrofa</option>
          </select>
        </div>
        <textarea data-prompt-grilla spellcheck="false" rows="8"></textarea>
        <div class="row"><button data-act="reset-prompt-grilla">Restaurar por defecto</button></div>
        <div class="row">
          <input data-grid-text type="text" placeholder="Texto de prueba (ej.: la luna se moja en el agua quieta del patio)" style="flex:1">
          <button data-act="test-grid">Probar</button>
        </div>
        <pre data-grid-preview class="grid-preview"></pre>
        <div class="row"><button data-act="show-prompt">Ver el prompt exacto que se envía</button></div>
        <pre data-prompt-preview class="grid-preview prompt-preview"></pre>
      </section>
      <section>
        <h2>Reglas visuales (avanzado)</h2>
        <p class="hint">Reglas finas para el director (modos, físicas, paleta). Lo habitual es dejarlas como están y
        escribir arriba, en «Curaduría». El formato técnico se agrega solo.</p>
        <textarea data-prompt spellcheck="false" rows="10"></textarea>
        <div class="row"><button data-act="reset-prompt">Restaurar por defecto</button></div>
      </section>
      <section>
        <h2>Estética de las figuras</h2>
        <label><input type="checkbox" data-opt="pointcloud"> Nube de puntos (estilo pointcloud de TouchDesigner)</label>
        <div class="slider"><span>Profundidad</span><input type="range" min="0" max="1" step="0.01" data-opt="profundidad"><output></output></div>
        <div class="slider"><span>Intensidad de la nube</span><input type="range" min="0" max="1.5" step="0.01" data-opt="nube"><output></output></div>
        <div class="slider"><span>Órbita de cámara</span><input type="range" min="0" max="1" step="0.01" data-opt="orbita"><output></output></div>
        <p class="hint">Se aplica a la próxima figura (la profundidad) o al instante (intensidad, órbita).</p>
      </section>
    `,document.body.appendChild(_),this.el=_,this.$=m=>_.querySelector(m),this.fileInput=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"}),_.addEventListener("click",m=>this._click(m)),_.addEventListener("input",m=>this._input(m)),_.addEventListener("change",m=>this._input(m))}get isOpen(){return this.el.classList.contains("open")}toggle(t){const e=t??!this.isOpen;if(this.el.classList.toggle("open",e),e){this.render(),this.requestDevices();for(const n of this.getSettings().loop||[])n.tipo==="logos"&&n.carpeta&&this.onScanLogos?.(n.carpeta)}else document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur()}render(){const t=this.getSettings(),e=t.artists||[],n=E=>{const A=bi(e[E],E);if(!A)return"sin tecla: elegí una letra o un número";const C=e.findIndex((b,S)=>S<E&&b?.name?.trim()&&bi(b,S)===A);return C>=0?`la tecla ${A.toUpperCase()} ya es de «${e[C].name}»: este no se activa`:""},i=e.map((E,A)=>E?.name?.trim()?n(A):"").filter(Boolean);this.$("[data-artists-msg]").textContent=this._keyMsg||i[0]||"",this._keyMsg="",this.$("[data-artists]").innerHTML=e.map((E,A)=>`<div class="item" data-i="${A}">
          <input data-field="tecla" class="tecla${n(A)?" bad":""}" maxlength="1" value="${fe(E.tecla||"")}" placeholder="${fe(bi({},A).toUpperCase()||"–")}" title="${fe(n(A)||"tecla que muestra su placa (letra o número)")}">
          <input data-field="artist" value="${fe(E.name)}" placeholder="Nombre del disertante">
          <select data-field="animacion" title="animación al hablar">${[["",`animación: automática (${jg[mh({tecla:E.tecla},A)]})`],["clasica","clásica (muro + transcripción)"],["muro","muro de tamaños + dibujo"],["cruce","cruce (horizontal/vertical) + dibujo"],["constelacion","constelación + dibujo"],["sedimento","sedimento (caen y se apilan) + dibujo"],["partitura","partitura (carriles que se deslizan) + dibujo"]].map(([C,b])=>`<option value="${C}"${(E.animacion||"")===C?" selected":""}>${b}</option>`).join("")}</select>
          <button data-act="up" title="subir">↑</button><button data-act="down" title="bajar">↓</button>
          <button data-act="del" title="quitar">✕</button></div>`).join("");const a=t.loop||[];this.$("[data-loop]").innerHTML=a.map((E,A)=>{if(E.tipo==="logos")return this._logosStep(E,A);const C=String(E.contenido||"").startsWith("data:");return`<div class="item step" data-i="${A}">
          <span class="num">${A+1}</span>
          ${this._tipoSelect(E)}
          <input data-field="contenido" value="${C?"(archivo subido)":fe(E.contenido)}" ${C?"readonly":""} placeholder="${E.tipo==="imagen"?"loop/logo.png":"FLAT"}">
          ${E.tipo==="imagen"?'<button data-act="upload">Subir…</button>':""}
          <select data-field="render">
            ${E.tipo==="imagen"?"":`<option value="solido"${E.render==="solido"?" selected":""}>sólido (tipografía FLAT)</option>`}
            <option value="letras"${E.render==="letras"?" selected":""}>letras</option>
            ${E.tipo==="imagen"?`<option value="imagen"${E.render==="imagen"?" selected":""}>imagen</option>`:`<option value="titulo"${E.render==="titulo"?" selected":""}>título</option>`}
          </select>
          <input data-field="duracion" type="number" min="2" max="600" value="${+E.duracion||10}" title="segundos"><span class="unit">s</span>
          <input data-field="letras" value="${fe(E.letras)}" placeholder="texto de las letras" title="con qué texto se forman las letras">
          <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button></div>`}).join("");const r=this.$("[data-prompt]");document.activeElement!==r&&(r.value=t.prompt_estetica||this.defaultPrompt);const o=this.$("[data-curaduria]");document.activeElement!==o&&(o.value=t.curaduria||"");for(const E of this.el.querySelectorAll('input[data-sopt="imagenes"]'))E.checked=E.value===(t.imagenes||"grilla");this.$('select[data-sopt="polaridad"]').value=t.polaridad||"alternar";const l=["emoji","llm","letras"].includes(t.forma_grilla)?t.forma_grilla:"llm";this.$('select[data-sopt="tratamiento"]').value=t.tratamiento||"azar",this.$('select[data-sopt="dibujo_letras"]').value=["rampa","hibrido","estructura","brillo"].includes(t.dibujo_letras)?t.dibujo_letras:"hibrido",this.$('select[data-sopt="tratamiento"]').disabled=(t.dibujo_letras||"hibrido")!=="brillo",this.$('select[data-sopt="forma_grilla"]').value=l,this._renderPresets(t,l),this.$("[data-voz]").checked=t.inicio_por_voz!==!1,this.$("[data-umbral-voz]").value=t.umbral_voz??.35,this.$("[data-presentacion]").value=Si(t.presentacion)||"flat",this.$("[data-pres-title]").textContent=Ta(t),this.$("[data-umbral-val]").textContent=Number(t.umbral_voz??.35).toFixed(2);const c=t.formato||"1822x737",u=this.$("select[data-formato]");u.value=[...u.options].some(E=>E.value===c)?c:"otro";const h=this.$("[data-formato-otro]");document.activeElement!==h&&(h.value=u.value==="otro"?c:""),h.style.display=u.value==="otro"?"":"none";const d=window.devicePixelRatio||1;this.$("[data-ventana]").textContent=`Esta ventana mide ${Math.round(innerWidth*d)} × ${Math.round(innerHeight*d)} px · se usa ${Sh()}.`;const p=this.$("[data-formato-url]");p.style.display=$o()?"":"none",p.textContent=$o()?"Formato fijado por el lanzador (p. ej. start_instalacion_13480.bat): lo de abajo no se usa mientras tanto.":"",this._renderFranjas(t);const g=this.$("[data-prompt-grilla]");document.activeElement!==g&&(g.value=t.prompt_grilla||this.defaultPromptGrid||""),this.$('select[data-sopt="director"]').value=t.director||"openai";const _=t.estilos||{activos:["caligrama"],modo:"llm"};for(const E of this.el.querySelectorAll("[data-style]"))E.checked=(_.activos||[]).includes(E.dataset.style);this.$("[data-estmodo]").value=_.modo||"llm";const m=t.marca||{};for(const E of this.el.querySelectorAll("[data-marca]"))E.type==="checkbox"?E.checked=E.dataset.marca==="global"?m.global===!0:m[E.dataset.marca]!==!1:E.value=m[E.dataset.marca]||"#F4F1EA";this.$("[data-brand-font]").textContent=m.fuente_nombre||"(sin cargar: usa la mono)";const f=t.muro||{};for(const E of this.el.querySelectorAll("[data-muro]")){const A=E.dataset.muro;E.type==="checkbox"?E.checked=f[A]!==!1:(E.value=f[A]??(A==="filas"?34:"grilla"),E.type==="range"&&(E.nextElementSibling.textContent=E.value))}const T=this._cadence(t);for(const E of this.el.querySelectorAll("[data-cad]"))document.activeElement!==E&&(E.value=T[E.dataset.cad]),E.type==="number"&&(E.disabled=T.preset!=="personalizada");const w={palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100,...t.cero||{}};this._renderReparto(t);const y={fondo:1,palabras:1,cosas:1,...t.brillo||{}};for(const E of this.el.querySelectorAll("[data-cero], [data-brillo]")){const A=E.dataset.cero?w[E.dataset.cero]:y[E.dataset.brillo];document.activeElement!==E&&(E.value=A),E.type==="range"&&(E.nextElementSibling.textContent=E.dataset.brillo?(+A).toFixed(2):String(A))}const P={fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1,...t.loop_estilo||{}};for(const E of this.el.querySelectorAll("[data-lest]")){const A=P[E.dataset.lest];E.type==="checkbox"?E.checked=A!==!1:document.activeElement!==E&&(E.value=A),E.type==="range"&&(E.nextElementSibling.textContent=(+A).toFixed(2))}for(const E of this.el.querySelectorAll("[data-opt]")){const A=E.dataset.opt;E.type==="checkbox"?E.checked=t[A]!==!1:(E.value=t[A],E.nextElementSibling.textContent=(+t[A]).toFixed(2))}this._renderDevices()}_tipoSelect(t){const e=(n,i)=>`<option value="${n}"${t.tipo===n?" selected":""}>${i}</option>`;return`<select data-field="tipo">${e("texto","texto")}${e("imagen","imagen")}${e("logos","logos")}</select>`}_logosStep(t,e){const n=t.imagenes||[],i=this.logoCounts?.[t.carpeta],a=n.map((r,o)=>`<span class="thumb"><img src="${fe(r)}" alt=""><button data-act="del-logo" data-k="${o}" title="quitar">✕</button></span>`).join("");return`<div class="item step logos" data-i="${e}">
      <span class="num">${e+1}</span>
      ${this._tipoSelect(t)}
      <input data-field="carpeta" value="${fe(t.carpeta)}" placeholder="logos/otros" title="carpeta con los logos, dentro de Documentos/Ciclo FLAT">
      <button data-act="scan">Revisar carpeta</button>
      <span class="unit">${i===void 0?"":`${i} en carpeta`}</span>
      <button data-act="upload-logos">Subir logos…</button>
      <select data-field="render">
        <option value="imagen"${t.render!=="letras"?" selected":""}>imagen</option>
        <option value="letras"${t.render==="letras"?" selected":""}>letras</option>
      </select>
      <input data-field="duracion" type="number" min="2" max="600" value="${+t.duracion||8}" title="segundos por página"><span class="unit">s/pág</span>
      <input data-field="por_pagina" type="number" min="1" max="40" value="${+t.por_pagina||8}" title="logos por página"><span class="unit">por pág.</span>
      <label class="unit"><input type="checkbox" data-field="monocromo"${t.monocromo!==!1?" checked":""}> monocromo</label>
      <input data-field="titulo" value="${fe(t.titulo||"")}" placeholder="${fe(gh(t.carpeta)||"título de la tarjeta")}" title="título de la tarjeta (vacío: el de la carpeta · un guion «-»: sin título)">
      <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button>
      <div class="thumbs">${a}</div>
    </div>`}setLogoCount(t,e){this.logoCounts={...this.logoCounts||{},[t]:e},this.isOpen&&document.activeElement?.dataset?.field!=="carpeta"&&this.render()}_renderDevices(){const t=this.$("[data-device]"),e=['<option value="">(micrófono por defecto del sistema)</option>'].concat(this.devices.map(n=>`<option value="${n.index}">[${n.index}] ${fe(n.name)} — ${fe(n.hostapi)}${n.default?" ★":""}${n.virtual?"  (virtual: NO es un micrófono)":""}</option>`));t.innerHTML=e.join(""),t.value=String(this.currentDevice??""),this._renderChannels(),t.value!==String(this.currentDevice??"")&&this.currentDevice&&(t.insertAdjacentHTML("beforeend",`<option value="${fe(this.currentDevice)}">${fe(this.currentDevice)}</option>`),t.value=this.currentDevice)}_renderChannels(){const t=this.$("[data-channel]");if(!t||this.inputsN>1)return;const e=this.devices.find(a=>String(a.index)===String(this.currentDevice))||this.devices.find(a=>a.default),n=Math.max(1,Math.min(32,e?.channels||1)),i=Math.min(n,Math.max(1,+this.currentChannel||1));t.innerHTML=Array.from({length:n},(a,r)=>`<option value="${r+1}">${r+1}</option>`).join(""),t.value=String(i),t.disabled=n<=1,this.$("[data-channel-hint]").textContent=n>1?`${n} entradas en este dispositivo`:"una sola entrada"}setInputs(t){const e=this.$("[data-inputs]");if(!e||!this.isOpen)return;const n=t.n||0,i=t.current||1;if(this.inputsN=n,n<=1){e.innerHTML="",this.inputsCur=this.inputsSec=void 0;return}e.childElementCount!==n&&(e.innerHTML=Array.from({length:n},(l,c)=>`<button class="in" data-act="pick-input" data-ch="${c+1}" title="entrada ${c+1}"><i></i><b></b><span>${c+1}</span></button>`).join(""),this.inputsN=n);const a=this.$("[data-channel]"),r=this.$("[data-channel2]"),o=t.second||0;a&&a.options.length!==n&&(a.innerHTML=Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),a.disabled=!1,a.value=String(Math.min(n,i))),r&&r.options.length!==n+1&&(r.innerHTML='<option value="0">(ninguna)</option>'+Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),r.value=String(o)),(this.inputsCur!==i||this.inputsSec!==o)&&(this.inputsCur=i,this.inputsSec=o,this.currentChannel=i,a&&(a.value=String(i)),r&&(r.value=String(o)),this.$("[data-channel-hint]").textContent=`${n} entradas · va al show la ${i}${o?` + la ${o}`:""}`),this.inputsHold=this.inputsHold||new Float32Array(32),e.querySelectorAll("button.in").forEach((l,c)=>{const u=t.db?.[c]??-90,h=Math.max(0,Math.min(1,(u+60)/60));l.firstElementChild.style.height=`${Math.round(h*100)}%`;const d=Math.max(h,(this.inputsHold[c]||0)*.92);this.inputsHold[c]=d,l.children[1].style.bottom=`${Math.round(d*100)}%`,l.classList.toggle("cur",c+1===i),l.classList.toggle("sec",c+1===o),l.classList.toggle("hot",u>-40)})}setDevices(t,e,n){this.devices=t||[],this.currentDevice=e??"",n&&(this.currentChannel=n),this.isOpen&&this._renderDevices()}setGridTest(t){const e=this.$("[data-grid-preview]");if(!e)return;if(t.error){e.textContent=`Error: ${t.error}`;return}const n=t.direction||{},i=t.usada,a=this.getSettings().imagenes||"grilla",r=a!=="grilla"?`
⚠ «Imágenes» está en «${a}»: en vivo NO se usa la grilla. Elige «Grilla de texto» arriba.`:"",o=t.provider==="heuristic"?`
(No respondió ningún LLM: revisa la clave de OpenAI con el diagnóstico.)`:"",l=`${n.figura_libre||n.figura||""}${n.emoji?" "+n.emoji:""} · director: ${t.provider||"?"}${t.ms?` · ${t.ms} ms`:""}`,c=t.problema?`
Aviso del modelo: ${t.problema}.`:"";e.textContent=i?`${l}
Forma: ${i.origen} · ${i.pol}${c}${o}${r}

${i.grid.join(`
`)}`:`${l}
Sin forma.${c}${o}${r}`}setGridPresets(t){this.gridPresets=t||[],this.isOpen&&this._renderPresets(this.getSettings())}_renderPresets(t,e=t.forma_grilla||"emoji"){const n=this.$('select[data-sopt="grilla_preset"]');if(!n)return;const i=this.gridPresets||[];n.options.length!==i.length&&(n.innerHTML=i.map(o=>`<option value="${fe(o.id)}">${fe(o.nombre)}</option>`).join(""));const a=i.some(o=>o.id===t.grilla_preset)?t.grilla_preset:"composicion";n.value=a,this.$("[data-preset-row]").style.display=e==="llm"?"":"none";const r=i.find(o=>o.id===a);this.$("[data-preset-desc]").textContent=e==="llm"&&r?r.desc:e==="letras"?"El modelo dibuja la figura en arte ASCII usando sólo las letras de lo que se dijo; se muestra tal cual, en positivo, sobre negro.":e==="emoji"?"El modelo elige un emoji para el concepto y el programa calca su silueta (después pasa por el tratamiento).":""}setPromptPreview(t){const e=this.$("[data-prompt-preview]");e&&(e.textContent=t.error?`Error: ${t.error}`:`── SISTEMA (max_tokens ${t.max_tokens}) ──
${t.system}

── USUARIO ──
${t.user}`)}setDefaultPromptGrid(t){this.defaultPromptGrid=t||this.defaultPromptGrid,this.isOpen&&this.render()}setDefaultPrompt(t){this.defaultPrompt=t||this.defaultPrompt,this.isOpen&&this.render()}setState(t){this.$("[data-state]").textContent=t}setNotice(t){const e=this.$("[data-notice]");e&&(e.textContent=t||"")}setMicStatus(t){this.micStatus=t.mic,this.micDetail=t.mic_device||"";const e=this.$("[data-openai]");if(t.openai!==void 0){const n=t.openai;e.textContent=n==="connected"?`conectada · ${t.openai_detail||""}`:`${n}${t.openai_detail?` — ${t.openai_detail}`:""}`,e.className=n==="connected"?"ok":n==="error"||n==="reconnecting"?"bad":""}}setKeyStatus(t={}){const e=this.$("[data-key-status]");if(t.ok===!1){e.textContent=t.error||"clave no válida",e.className="bad";return}e.textContent=t.has_key?`guardada ✓ ${t.masked} · ${t.source||""}`:"sin clave: pégala arriba",e.className=t.has_key?"ok":"bad"}setLastDirection(t){const e=this.$("[data-last]"),n=Number.isFinite(t.latencia_ms)?`${(t.latencia_ms/1e3).toFixed(1)} s`:"—",i=t.origen==="llm"?`dibujada por el LLM («${t.figura_libre||t.figura}»)`:t.origen==="biblioteca"?t.pidio==="llm"?`biblioteca (el dibujo del LLM no sirvió) · ${t.figura}`:`biblioteca · ${t.figura}`:t.pidio==="grilla"&&t.origen?t.origen:"sin figura (modo simbólico)";e.textContent=`${n} · ${t.estiloVisto?t.estiloVisto+" · ":""}${i} · ${t.provider||""}`,e.className=t.latencia_ms>6e3?"bad":"ok"}_cadence(t){const e=t.cadencia||{},n=e.preset||"estrofa";return{preset:n,...Ar[n]||Ar.estrofa,...n==="personalizada"?e:{}}}setCadence(t){const e=this.$("[data-cadence]");if(t.disparo){e.textContent=`pedida (${t.disparo}) · dibujando…`,e.className="ok";return}const n=Math.max(0,(t.min_s||0)-(t.desde_imagen||0));e.textContent=`${t.palabras}/${t.objetivo} palabras`+(n>.5?` · faltan ${Math.ceil(n)} s de mínimo`:" · al cerrar la estrofa"),e.className=""}setCronograma(t){if(!t)return;this.crono={...t,umbral:(t.umbral||[]).map(n=>({...n})),charlas:(t.charlas||[]).map(n=>({...n}))},this._cronoConfirm="";const e=this.$("[data-crono-fecha]");e&&document.activeElement!==e&&t.fecha&&(e.value=t.fecha),this._renderCrono()}_cronoKeys(t){const e=[..."123456789abeghijkmnoqruvwxy"].filter(i=>!Ea.has(i));let n=0;return t.map(i=>i.usar&&e[n++]||"")}_renderCrono(){const t=this.crono,e=this.$("[data-crono-info]"),n=this.$("[data-crono]");if(!t||!e||!n)return;const i=t.error?`No pude leer el cronograma: ${t.error}`:"";e.textContent=i||`${t.dia} · ${t.fuente||""} · leído a las ${t.actualizado||""}${t.aviso?` · ${t.aviso}`:""}`,e.classList.toggle("warn",!!i);const a=this.getSettings().presentacion||"flat";let o=[["umbral",`Ciclo Umbral (lecturas) — ${Oe.flat}`],["charlas",`Charlas y talleres — ${Oe.charlas}`]].sort((l,c)=>(c[0]===a)-(l[0]===a)).filter(([l])=>t[l]?.length).map(([l,c])=>{const u=this._cronoKeys(t[l]),h=u.filter(Boolean).length,d=this._cronoConfirm===l;return`<div class="crono" data-g="${l}">
          <h3>${fe(c)}${t.sugerida===l?' <span class="sug">· sugerida hoy</span>':""}</h3>
          ${t[l].map((p,g)=>`<label class="item crono-item${p.usar?"":" off"}">
            <input type="checkbox" data-crono-i="${g}"${p.usar?" checked":""}>
            <b class="k">${fe((u[g]||"·").toUpperCase())}</b>
            <span class="n">${fe(p.nombre)}</span><span class="d">${fe(p.detalle)}</span></label>`).join("")}
          <button data-act="crono-usar" data-g="${l}"${h?"":" disabled"}>${d?"¿Seguro? Reemplaza los artistas cargados — apretá de nuevo":`Usar estas ${h} placas (presentación ${fe(Oe[Si(l)])})`}</button>
        </div>`}).join("");!o&&!i&&(o='<p class="hint">Ese día no hay Umbral ni charlas o talleres con nombres en el cronograma.</p>'),t.otras?.length&&(o+=`<p class="hint">También ese día: ${t.otras.map(fe).join(" · ")}</p>`),n.innerHTML=o}_useCrono(t){const n=this.crono?.[t]||[],i=this._cronoKeys(n),a=n.map((u,h)=>({name:u.nombre,tecla:i[h]})).filter(u=>u.tecla);if(!a.length)return;const r=(this.getSettings().artists||[]).map(u=>u?.name?.trim()).filter(u=>u&&!/^Nombre del artista \d+$/.test(u)),o=r.length===a.length&&r.every((u,h)=>u===a[h].name);if(r.length&&!o&&this._cronoConfirm!==t){this._cronoConfirm=t,this._renderCrono();return}this._cronoConfirm="";const l=[...Object.values(Oe),"UMBRAL"].map(u=>u.toLowerCase()),c=Oe[Si(t)];this._commit(u=>{u.artists=a,u.presentacion=Si(t);const h=u.loop||[],d=h.findIndex(p=>p&&p.tipo==="texto"&&l.includes(String(p.contenido||"").trim().toLowerCase()));d>=0&&(h[d]={...h[d],contenido:c,letras:c.toUpperCase()})}),this._keyMsg="",this._renderCrono()}setRecInfo(t,e=null){if(e)this.recText=`RE-PROYECTANDO ${e.carpeta} (${Math.round(e.duracion/60)} min). Nada se graba.`;else if(t&&t.carpeta){const i=Math.round(t.segundos||0),a=/(\d\d)-(\d\d)-\d\d$/.exec(t.carpeta);this.recText=`● Grabando la sesión${a?` desde las ${a[1]}:${a[2]}`:""}: ${t.carpeta} · ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} de audio · ${t.eventos||0} eventos`}else t===null&&(this.recText="La sesión no se está grabando (backend con --no-record o sin permiso de escritura).");if(t&&!e){t.carpeta?t.error&&(this.recText+=` · ${t.error}`):this.recText=t.pedida===!1?`○ Grabación apagada (carpeta: ${t.raiz}).`:`✗ No se está grabando${t.error?`: ${t.error}`:""}.`;const i=this.$("[data-rec-on]"),a=this.$("[data-rec-dir]");i&&(i.checked=t.pedida!==!1),a&&document.activeElement!==a&&t.raiz&&(a.value=t.raiz)}const n=this.$("[data-recinfo]");n&&this.recText&&(n.textContent=this.recText,n.classList.toggle("warn",!!(t&&(t.error||!t.carpeta&&t.pedida!==!1))))}setUserDir(t){t&&(this.$("[data-userdir]").textContent=`${t}/logos  (organizadores · socio-cultural · patrocinadores · acompanan · embajadas · media-partner)`)}setBackend(t){this.backend=t}setLevel(t,e){if(this.lastAudio=performance.now(),this.peak=Math.max(t,this.peak*.97),!this.isOpen)return;const n=this.$("[data-vu]");if(n.style.width=`${Math.round(Math.min(1,t)*100)}%`,n.className=t>.95?"hot":t>.08?"ok":"",this.$("[data-peak]").style.left=`${Math.round(Math.min(1,this.peak)*100)}%`,this.$("[data-db]").textContent=Number.isFinite(e)?`${e.toFixed(1)} dBFS`:"—",this.micStatus==="silencio"||this.micStatus==="error")return;const i=this.$("[data-signal]");i.textContent=t>.95?"saturando: baja la ganancia":this.peak>.08?"señal OK":"silencio / sin señal",i.className=t>.95?"bad":this.peak>.08?"ok":""}tick(){if(this.isOpen)if(!this.backend)this.$("[data-signal]").textContent="backend desconectado",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%";else if(this.micStatus==="silencio"||this.micStatus==="error"){const t=this.$("[data-signal]");t.textContent=this.micStatus==="silencio"?`silencio absoluto: ${this.micDetail}`:`error: ${this.micDetail}`,t.className="bad"}else performance.now()-this.lastAudio>1200&&(this.$("[data-signal]").textContent="el micrófono no entrega audio",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%")}flashSaved(){const t=this.$("[data-saved]");t.textContent="guardado ✓",clearTimeout(this._savedT),this._savedT=setTimeout(()=>t.textContent="",1500)}_repartoValues(t){const{walls:e,front:n}=ws(),i=t.cero?.reparto;if(Array.isArray(i)&&i.length===e.length)return i.map(r=>Math.max(0,Math.min(100,+r||0)));if(e.length<2)return[100];const a=e.reduce((r,o,l)=>r+(l===n?0:o.x1-o.x0),0)||1;return e.map((r,o)=>o===n?50:Math.round(50*(r.x1-r.x0)/a))}_renderReparto(t,e=!1){const n=this.$("[data-reparto]");if(!n)return;const{walls:i,front:a}=ws(),r=this._repartoValues(t),o=u=>i.length<2?"Pantalla":u===a?"Frente":u<a?a-u>1?`Izquierda ${a-u}`:"Izquierda":u-a>1?`Derecha ${u-a}`:"Derecha";(e||n.childElementCount!==i.length)&&(n.innerHTML=i.map((u,h)=>`<div class="slider"><span>${o(h)}${u.px?` (${u.px} px)`:""}</span><input type="range" min="0" max="100" step="5" data-reparto="${h}"><output></output></div>`).join("")),n.querySelectorAll("[data-reparto]").forEach(u=>{const h=r[+u.dataset.reparto]??0;document.activeElement!==u&&(u.value=h),u.nextElementSibling.textContent=String(h)});const l=r.reduce((u,h)=>u+h,0),c=!Array.isArray(t.cero?.reparto);this.$("[data-reparto-info]").innerHTML=i.length<2?"Con una sola pantalla no hay reparto.":l<=0?"Todas en 0: se usa el reparto automático.":`${c?"<b>Automático</b> (como antes). ":""}Qué parte de las figuras de la tecla 0 va a cada pared: `+i.map((u,h)=>`${o(h).toLowerCase()} ${Math.round(r[h]/l*100)} %`).join(" · ")+". Los valores se toman como proporción (no hace falta que sumen 100). En 0, esa pared queda sin palabras. Cada figura va entera en una pared y puede caer en cualquier parte de ella."}_setFranjas(t){this._commit(e=>e.franjas=Wi(t),!1),this._renderFranjas(this.getSettings())}_renderFranjas(t){const e=this.$("[data-franjas-bar]");if(!e)return;const n=Math.max(1,bs()),i=Wi(t.franjas||[]).filter(_=>_.desde<n),a=this.$("[data-franjas]");document.activeElement!==a&&(a.value=i.map(_=>`${_.desde}-${Math.min(n,_.hasta)}`).join(", "));const r=i.reduce((_,m)=>_+Math.min(n,m.hasta)-m.desde,0);this.$("[data-franjas-info]").textContent=i.length?`${i.length} franja${i.length>1?"s":""} · ${r} px en negro de ${n} (${Math.round(r/n*100)} %).`:`Sin franjas: se escribe en los ${n} px.`;const o=_=>`${Math.min(n,Math.max(0,_))/n*100}%`,l=(_,m="",f="")=>{const T=document.createElement("div");return T.style.cssText=`position:absolute;top:0;height:100%;box-sizing:border-box;${_}`,T.textContent=m,f&&(T.title=f),T},c=[],u=ws();if(u.walls.forEach((_,m)=>c.push(l(`left:${_.x0*100}%;width:${(_.x1-_.x0)*100}%;border-right:1px solid #55524c;color:#77736b;font-size:10px;line-height:32px;text-align:center;pointer-events:none;overflow:hidden;white-space:nowrap`,u.walls.length>1?`${m===u.front?"frente · ":""}${_.px??""}`:""))),i.forEach((_,m)=>{const f=l(`left:${o(_.desde)};width:calc(${o(_.hasta)} - ${o(_.desde)});background:#000;border:1px dashed #b05050;cursor:pointer`,"",`${_.desde}-${Math.min(n,_.hasta)} px · clic para sacarla`);f.dataset.franja=String(m),c.push(f)}),e.replaceChildren(...c),e.dataset.listo)return;e.dataset.listo="1";let h=null,d=null;const p=_=>{const m=e.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(_.clientX-m.left)/Math.max(1,m.width)))*Math.max(1,bs())/5)*5};e.addEventListener("pointerdown",_=>{if(_.target.dataset.franja!=null){const m=Wi(this.getSettings().franjas||[]).filter(f=>f.desde<bs());m.splice(+_.target.dataset.franja,1),this._setFranjas(m);return}h=p(_),e.setPointerCapture(_.pointerId),d=document.createElement("div"),d.style.cssText="position:absolute;top:0;height:100%;background:rgba(0,0,0,.75);border:1px dashed #b05050;pointer-events:none;color:#cfcac0;font-size:10px;line-height:32px;text-align:center;white-space:nowrap;overflow:visible",e.appendChild(d)}),e.addEventListener("pointermove",_=>{if(h==null||!d)return;const m=Math.max(1,bs()),f=Math.min(h,p(_)),T=Math.max(h,p(_));d.style.left=`${f/m*100}%`,d.style.width=`${(T-f)/m*100}%`,d.textContent=`${f}-${T}`});const g=_=>{if(h==null)return;const m=Math.min(h,p(_)),f=Math.max(h,p(_));h=null,d?.remove(),d=null,f-m>=20&&this._setFranjas([...Wi(this.getSettings().franjas||[]),{desde:m,hasta:f}])};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{h=null,d?.remove(),d=null})}_commit(t,e=!0){const n=structuredClone(this.getSettings());t(n),this.onChange(n),e&&this.render(),this.flashSaved()}_click(t){const e=t.target?.closest?.("[data-act]")?.dataset?.act;if(!e)return;const n=t.target.closest(".item"),i=n?+n.dataset.i:-1,a=n?.parentElement?.matches("[data-artists]")?"artists":"loop",r=(o,l)=>{const c=i+l;c<0||c>=o.length||([o[i],o[c]]=[o[c],o[i]])};if(e==="close")this.toggle(!1);else if(e==="pick-input"&&t.shiftKey){const o=+t.target.closest("button").dataset.ch,l=o===this.inputsSec||o===this.currentChannel?0:o;this.inputsSec=l;const c=this.$("[data-channel2]");c&&(c.value=String(l)),this.onChannel2?.(l),this.flashSaved()}else if(e==="pick-input"){const o=+t.target.closest("button").dataset.ch;this.currentChannel=o,this.inputsCur=o;const l=this.$("[data-channel]");l&&l.options.length>=o&&(l.value=String(o)),this.peak=0,this.onChannel?.(o),this.flashSaved()}else if(e==="devices")this.requestDevices();else if(e==="show-prompt")this.onShowPrompt?.(this.$("[data-grid-text]")?.value||"");else if(e==="reparto-parejo"||e==="reparto-auto"){const o=ws().walls,l=o.reduce((u,h)=>u+(h.x1-h.x0),0)||1,c=e==="reparto-auto"?null:o.map(u=>Math.round((u.x1-u.x0)/l*100));this._commit(u=>u.cero={...u.cero||{},reparto:c},!1),this._renderReparto(this.getSettings(),!0)}else if(e==="franjas-clear")this._setFranjas([]);else if(e==="add-artist")this._commit(o=>o.artists=[...o.artists||[],{name:""}]);else if(e==="add-step")this._commit(o=>o.loop=[...o.loop||[],{tipo:"texto",contenido:"",render:"letras",duracion:10,letras:""}]);else if(e==="up")this._commit(o=>r(o[a],-1));else if(e==="down")this._commit(o=>r(o[a],1));else if(e==="del")this._commit(o=>o[a].splice(i,1));else if(e==="reset-prompt")this._commit(o=>o.prompt_estetica="");else if(e==="swatch")this._commit(o=>o.marca={...o.marca||{},acento:t.target.dataset.color.toUpperCase()});else if(e==="open-logos")this.onOpenFolder?.("logos");else if(e==="open-rec")this.onOpenFolder?.("grabaciones");else if(e==="crono-hoy"){const o=this.$("[data-crono-fecha]");o&&(o.value=""),this.onCronograma?.("")}else if(e==="crono-refresh")this.onCronograma?.(this.$("[data-crono-fecha]")?.value||"");else if(e==="acreditaciones")this.onOpenPage?.("acreditaciones","https://www.flatfestival.org/acreditaciones");else if(e==="crono-usar")this._useCrono(t.target.closest("[data-g]").dataset.g);else if(e==="rec-dir")this.onSetRec?.(this.$("[data-rec-on]").checked,this.$("[data-rec-dir]").value.trim());else if(e==="reset-prompt-grilla")this._commit(o=>o.prompt_grilla="");else if(e==="test-grid")this.$("[data-grid-preview]").textContent="Pidiendo la grilla…",this.onTestGrid?.(this.$("[data-grid-text]").value.trim());else if(e==="preview")this.onPreviewStyle?.(t.target.dataset.stylePreview);else if(e==="brand-font"){const o=Object.assign(document.createElement("input"),{type:"file",accept:".woff2,.woff,.ttf,.otf"});o.onchange=()=>{const l=o.files?.[0];if(!l)return;const c=new FileReader;c.onload=()=>this._commit(u=>u.marca={...u.marca||{},fuente:c.result,fuente_nombre:l.name}),c.readAsDataURL(l)},o.click()}else if(e==="record")this.onRecord?.();else if(e==="stop")this.onStop?.();else if(e==="save-key"){const o=this.$("[data-key]"),l=o.value.trim();if(!l)return;this.onSaveKey(l)?(o.value="",this.$("[data-key-status]").textContent="guardando…"):this.setKeyStatus({ok:!1,error:"backend desconectado: abre start_mac.command"})}else if(e==="scan")this.onScanLogos?.(this.getSettings().loop[i].carpeta);else if(e==="del-logo")this._commit(o=>o.loop[i].imagenes.splice(+t.target.dataset.k,1));else if(e==="upload-logos"){const o=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0});o.onchange=async()=>{const l=[...o.files||[]],c=await Promise.all(l.map(u=>new Promise(h=>{const d=new FileReader;d.onload=()=>h(d.result),d.readAsDataURL(u)})));this._commit(u=>u.loop[i].imagenes=[...u.loop[i].imagenes||[],...c])},o.click()}else e==="upload"&&(this.fileInput.value="",this.fileInput.onchange=()=>{const o=this.fileInput.files?.[0];if(!o)return;const l=new FileReader;l.onload=()=>this._commit(c=>c.loop[i].contenido=l.result),l.readAsDataURL(o)},this.fileInput.click())}_input(t){const e=t.target;if(e.matches("[data-channel2]")){t.type==="change"&&(this.inputsSec=+e.value,this.onChannel2?.(+e.value),this.flashSaved());return}if(e.matches("[data-channel]")){t.type==="change"&&(this.currentChannel=+e.value,this.peak=0,this.onChannel?.(+e.value),this.flashSaved());return}if(e.matches("[data-device]")){t.type==="change"&&(this.currentDevice=e.value,this._renderChannels(),this.peak=0,this.onDevice(e.value),this.flashSaved());return}if(e.matches("[data-prompt-grilla]")){clearTimeout(this._promptGT),this._promptGT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_grilla=o===(this.defaultPromptGrid||"").trim()?"":o,!1)},500);return}if(e.matches("[data-prompt]")){clearTimeout(this._promptT),this._promptT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_estetica=o===this.defaultPrompt.trim()?"":o,!1)},500);return}if(e.dataset.opt){const o=e.dataset.opt;e.type!=="checkbox"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l[o]=e.type==="checkbox"?e.checked:+e.value,!1);return}if(e.dataset.style){this._commit(o=>{const l={activos:[],modo:"llm",...o.estilos||{}},c=new Set(l.activos);e.checked?c.add(e.dataset.style):c.delete(e.dataset.style),o.estilos={...l,activos:[...c]}},!1);return}if(e.matches("[data-estmodo]")){if(t.type==="input")return;this._commit(o=>o.estilos={...o.estilos||{},modo:e.value},!1);return}if(e.dataset.marca){if(t.type==="input"&&e.type==="checkbox")return;this._commit(o=>o.marca={...o.marca||{},[e.dataset.marca]:e.type==="checkbox"?e.checked:e.value},!1);return}if(e.dataset.reparto!=null){const o=this._repartoValues(this.getSettings());o[+e.dataset.reparto]=+e.value,e.nextElementSibling.textContent=e.value,this._commit(l=>l.cero={...l.cero||{},reparto:o},!1),this._renderReparto(this.getSettings());return}if(e.dataset.cero||e.dataset.brillo){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cero?"cero":"brillo",l=e.dataset.cero||e.dataset.brillo;e.type==="range"&&(e.nextElementSibling.textContent=o==="brillo"?(+e.value).toFixed(2):e.value),this._commit(c=>c[o]={...c[o]||{},[l]:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.lest){const o=e.dataset.lest;if(t.type==="input"&&(e.tagName==="SELECT"||e.type==="checkbox"))return;e.type==="range"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l.loop_estilo={...l.loop_estilo||{},[o]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.muro){const o=e.dataset.muro;if(e.type==="range"&&(e.nextElementSibling.textContent=e.value),t.type==="input"&&e.tagName==="SELECT")return;this._commit(l=>l.muro={...l.muro||{},[o]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.cad){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cad;this._commit(l=>{const c=this._cadence(l);o==="preset"?Object.assign(c,{preset:e.value},Ar[e.value]||{}):c[o]=Math.max(0,+e.value||0),l.cadencia=c},o==="preset");return}if(e.matches("[data-voz]")){this._commit(o=>o.inicio_por_voz=e.checked,!1);return}if(e.matches("[data-umbral-voz]")){this.$("[data-umbral-val]").textContent=Number(e.value).toFixed(2),this._commit(o=>o.umbral_voz=+e.value,!1);return}if(e.matches("select[data-formato]")){e.value==="otro"?(this.$("[data-formato-otro]").style.display="",this.$("[data-formato-otro]").focus()):this._commit(o=>o.formato=e.value,!1);return}if(e.matches("[data-franjas]")){if(t.type==="input")return;this._setFranjas(Wi(e.value));return}if(e.matches("[data-formato-otro]")){/^\s*\d{3,5}\s*[x×X*]\s*\d{3,5}\s*(@\s*\d{1,5}\s*)?(\/\s*\*?\d{2,5}(\s*,\s*\*?\d{2,5})+\s*)?$/.test(e.value)&&this._commit(o=>o.formato=e.value.replace(/\s/g,"").replace(/^(\d+)[×*X]+(\d+)/,"$1x$2"),!1);return}if(e.dataset.sopt){if(e.type==="radio"&&!e.checked)return;const o=e.dataset.sopt;this._commit(l=>l[o]=e.value,!1),(o==="forma_grilla"||o==="grilla_preset")&&this._renderPresets(this.getSettings()),o==="dibujo_letras"&&(this.$('select[data-sopt="tratamiento"]').disabled=e.value!=="brillo");return}if(e.matches("[data-rec-on]")){t.type==="change"&&this.onSetRec?.(e.checked,this.$("[data-rec-dir]").value.trim());return}if(e.matches("[data-rec-dir]"))return;if(e.matches("[data-crono-fecha]")){t.type==="change"&&e.value&&(this.$("[data-crono-info]").textContent="Leyendo el cronograma…",this.onCronograma?.(e.value));return}if(e.matches("[data-crono-i]")){if(t.type!=="change")return;const o=e.closest("[data-g]").dataset.g;this.crono[o][+e.dataset.cronoI].usar=e.checked,this._cronoConfirm="",this._renderCrono();return}if(e.matches("[data-presentacion]")){if(t.type!=="change")return;const o=[...Object.values(Oe),"UMBRAL"].map(c=>c.toLowerCase()),l=Oe[e.value]||Oe.flat;this._commit(c=>{c.presentacion=e.value;const u=c.loop||[];let h=u.findIndex(d=>d&&d.tipo==="texto"&&o.includes(String(d.contenido||"").trim().toLowerCase()));h<0&&(h=u.findIndex(d=>d&&d.tipo==="texto")),h>=0&&(u[h]={...u[h],contenido:l,letras:l.toUpperCase()})});return}if(e.matches("[data-curaduria]")){clearTimeout(this._curT),this._curT=setTimeout(()=>this._commit(o=>o.curaduria=e.value.trim(),!1),500);return}const n=e.dataset.field,i=e.closest(".item");if(!n||!i)return;const a=+i.dataset.i;if(n==="artist"){this._commit(o=>o.artists[a].name=e.value,!1);return}if(n==="tecla"){if(t.type!=="input")return;const o=e.value.trim().toLowerCase().slice(0,1);if(o&&(Ea.has(o)||!/^[\p{L}\p{N}]$/u.test(o))){this._keyMsg=Ea.has(o)?`La tecla ${o.toUpperCase()} es del show (C, D, F, S, P, T, L, 0, 5): elegí otra.`:"Sólo una letra o un número.",this.render();return}this._commit(l=>l.artists[a].tecla=o||void 0);return}if(n==="animacion"){t.type==="change"&&this._commit(o=>o.artists[a].animacion=e.value||void 0,!1);return}if(t.type==="input"&&(n==="tipo"||n==="render"))return;const r=n==="tipo";this._commit(o=>{const l=o.loop[a];if(n==="duracion")l.duracion=Math.max(2,+e.value||10);else if(n==="por_pagina")l.por_pagina=Math.max(1,+e.value||8);else if(n==="monocromo")l.monocromo=e.checked;else{if(n==="contenido"&&e.readOnly)return;l[n]=e.value}n==="tipo"&&(l.render=l.tipo==="logos"?"imagen":"letras",l.tipo==="logos"&&Object.assign(l,{carpeta:l.carpeta||"logos/otros",imagenes:l.imagenes||[],por_pagina:l.por_pagina||8,monocromo:l.monocromo??!0}))},r)}}const Kg=`
  attribute vec3 aStart;
  attribute vec3 aTarget;
  attribute vec4 aData;   // x semilla, y luminancia, z retardo, w borde
  uniform float uTime;
  uniform float uT0;
  uniform float uDur;
  uniform float uRms;
  uniform float uSize;
  uniform float uScale;
  uniform float uNoise;
  uniform float uCamDist;
  uniform float uDensity;
  varying float vAlpha;
  varying float vLum;

  vec3 drift(vec3 p, float s) {
    return vec3(
      sin(p.y * 0.011 + uTime * 0.55 + s * 6.28),
      cos(p.x * 0.009 + uTime * 0.47 + s * 4.1),
      sin((p.x + p.y) * 0.006 + uTime * 0.39 + s * 9.3));
  }

  void main() {
    float seed = aData.x, lum = aData.y, delay = aData.z, edge = aData.w;
    float k = clamp((uTime - uT0 - delay) / uDur, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    // Bézier cuadrática con un punto de control que abre el vuelo en profundidad
    vec3 mid = mix(aStart, aTarget, 0.5) + vec3((seed - 0.5) * 240.0, (fract(seed * 7.3) - 0.5) * 160.0, (fract(seed * 3.1) - 0.5) * 520.0);
    vec3 p = mix(mix(aStart, mid, k), mix(mid, aTarget, k), k);
    float travel = 4.0 * k * (1.0 - k);
    p += drift(p, seed) * (uNoise + 22.0 * travel);
    p.z += uRms * 150.0 * (seed - 0.25);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float sz = uSize * (0.6 + 0.6 * lum + 0.5 * edge) * (1.0 + uRms * 1.2);
    gl_PointSize = max(1.0, sz * uScale / -mv.z);
    // niebla de profundidad: lo que se aleja de la cámara se apaga
    float depth = -mv.z - uCamDist;
    float fog = 1.0 - smoothstep(-80.0, 420.0, depth) * 0.75;
    // brillo por punto bajo y normalizado por densidad: puntos finos, nunca una mancha saturada
    vAlpha = (0.07 + 0.2 * lum + 0.22 * edge) * fog * uDensity;
    vLum = lum;
  }
`,Zg=`
  uniform vec3 uBase;
  uniform vec3 uSecond;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vLum;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c) * 4.0;
    if (d > 1.0) discard;
    float a = (1.0 - d) * (1.0 - d) * vAlpha * uOpacity;
    vec3 col = mix(uSecond, uBase, 0.35 + 0.65 * vLum);
    gl_FragColor = vec4(col * a, a);
  }
`;class Jg{constructor({count:t=8e4,W:e=1778,H:n=1e3}={}){this.N=t,this.W=e,this.H=n,this.start=new Float32Array(t*3),this.target=new Float32Array(t*3),this.data=new Float32Array(t*4);for(let a=0;a<t;a++)this._ambient(this.target,a),this.start.set(this.target.subarray(a*3,a*3+3),a*3),this.data[a*4]=Math.random(),this.data[a*4+1]=Math.random()*.4;const i=new tn;this.aStart=new Ee(this.start,3).setUsage(Ji),this.aTarget=new Ee(this.target,3).setUsage(Ji),this.aData=new Ee(this.data,4).setUsage(Ji),i.setAttribute("position",this.aTarget),i.setAttribute("aStart",this.aStart),i.setAttribute("aTarget",this.aTarget),i.setAttribute("aData",this.aData),this.uniforms={uTime:{value:0},uT0:{value:-100},uDur:{value:2.6},uRms:{value:0},uSize:{value:2.3},uScale:{value:1e3},uNoise:{value:2.5},uCamDist:{value:1866},uOpacity:{value:0},uDensity:{value:1},uBase:{value:new Kt("#F4F1EA")},uSecond:{value:new Kt("#8C8984")}},this.points=new Qc(i,new Te({uniforms:this.uniforms,vertexShader:Kg,fragmentShader:Zg,transparent:!0,depthWrite:!1,depthTest:!1,blending:Po,blendSrc:Ps,blendDst:Ps})),this.points.frustumCulled=!1,this.points.renderOrder=-1,this.opacity=0,this.opacityTarget=.12,this.noiseTarget=2.5,this.time=0}_ambient(t,e){t[e*3]=(Math.random()-.5)*this.W*1.1,t[e*3+1]=(Math.random()-.5)*this.H*1.1,t[e*3+2]=(Math.random()-.5)*700}resize(t,e,n,i,a){this.W=t,this.H=e,this.uniforms.uScale.value=n/(2*Math.tan(ko.degToRad(i/2))),this.uniforms.uCamDist.value=a}_freezeCurrent(){const t=Math.min(1,Math.max(0,(this.time-this.uniforms.uT0.value)/this.uniforms.uDur.value));if(t>=1)this.start.set(this.target);else for(let e=0;e<this.start.length;e++)this.start[e]+=(this.target[e]-this.start[e])*t}_commit(t){this.uniforms.uT0.value=this.time,this.uniforms.uDur.value=t,this.aStart.needsUpdate=!0,this.aTarget.needsUpdate=!0,this.aData.needsUpdate=!0}setFigure(t,e,n=220){if(!t?.mask||!t?.lum)return;this._freezeCurrent();const i=t.res,{mask:a,lum:r}=t,o=[];for(let _=0;_<a.length;_++)a[_]>.5&&o.push(_);if(!o.length)return;const l=_=>{const m=_%i;return m===0||m===i-1||a[_-1]<.5||a[_+1]<.5||a[_-i]<.5||a[_+i]<.5},{k:c,cx:u,cy:h,ox:d,oy:p}=e;let g=1;for(let _=0;_<this.N;_++){let m,f=0,T=0;for(let b=0;b<12&&(m=o[Math.random()*o.length|0],f=l(m)?1:0,T=r[m],!(Math.random()<(f?1:.25+.75*T)));b++);const w=m%i+Math.random()-.5,y=(m/i|0)+Math.random()-.5,P=(w-d)*c+u,E=(p-y)*c+h,A=(T-.5)*n+(Math.random()-.5)*n*.18;this.target[_*3]=P,this.target[_*3+1]=E,this.target[_*3+2]=A;const C=Math.hypot(P-u,E-h);C>g&&(g=C),this.data[_*4+1]=T,this.data[_*4+3]=f}for(let _=0;_<this.N;_++){const m=Math.hypot(this.target[_*3]-u,this.target[_*3+1]-h)/g;this.data[_*4+2]=m*1.4+Math.random()*.9}this.uniforms.uDensity.value=Math.min(1.6,Math.max(.35,o.length*1.6/this.N)),this._commit(2.6),this.opacityTarget=1,this.noiseTarget=2.2}scatter(){this._freezeCurrent();for(let t=0;t<this.N;t++){const e=t*3,n=this.start[e],i=this.start[e+1],a=Math.hypot(n,i)+1,r=120+Math.random()*420;this.target[e]=n+n/a*r+(Math.random()-.5)*260,this.target[e+1]=i+i/a*r+Math.random()*220,this.target[e+2]=this.start[e+2]+(Math.random()-.5)*600,this.data[t*4+2]=Math.random()*.8,this.data[t*4+3]=0}this._commit(4.5),this.opacityTarget=.16,this.noiseTarget=9}setPalette(t,e){this.uniforms.uBase.value.copy(t),this.uniforms.uSecond.value.copy(e)}update(t,e,n,{visible:i=!0,intensity:a=1}={}){this.time=e;const r=this.uniforms;r.uTime.value=e,r.uRms.value=n;const o=i?this.opacityTarget*a:0;this.opacity+=(o-this.opacity)*(1-Math.exp(-t*1.2)),r.uOpacity.value=this.opacity,r.uNoise.value+=(this.noiseTarget-r.uNoise.value)*(1-Math.exp(-t*.8)),this.points.visible=this.opacity>.002}}class Qg{constructor(t){this.field=t,this.canvas=document.createElement("canvas"),this.canvas.id="overlay-lines",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){const t=xn(),e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t.w*e),this.canvas.height=Math.round(t.h*e),this.dpr=e}sx(t){return(t/this.field.W+.5)*this.canvas.width}sy(t){return(.5-t/this.field.H)*this.canvas.height}draw(t){const e=this.g,n=this.field,i=this.canvas.width,a=this.canvas.height;e.clearRect(0,0,i,a);const r=this.dpr,o=n.sparseCfg?.lineas||"figura";if(n.sparse.length>1&&o!=="no"){const l=Math.min(3,n.gainPalabras??1);e.lineWidth=r*1.2,e.strokeStyle=`rgba(220,220,220,${Math.min(1,(n.sparse.length>40?.12:.22)*l)})`,e.beginPath();const c=(h,d)=>h.para===d.para&&h.fig===d.fig&&(o!=="oracion"||h.sent===d.sent);n.sparse.forEach((h,d)=>d&&c(n.sparse[d-1],h)?e.lineTo(this.sx(h.x),this.sy(h.y)):e.moveTo(this.sx(h.x),this.sy(h.y))),e.stroke();const u=n.uniforms?.uAccent?.value;e.fillStyle=u?`rgba(${Math.round(u.r*255)},${Math.round(u.g*255)},${Math.round(u.b*255)},${Math.min(1,.9*l)})`:`rgba(204,255,0,${Math.min(1,.9*l)})`;for(const h of n.sparse)e.fillRect(this.sx(h.x)-r*1.5,this.sy(h.y)-r*1.5,r*3,r*3)}}}const bo=["topografia","trama","erosion","eco","silueta"],t_={topografia:.3,trama:.24,erosion:.2,eco:.14,silueta:.12},oe=512;function e_(s){let t=2166136261;for(const e of String(s))t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function Vo(s){let t=s>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ec(s){const t=Vo(s),e=new Float32Array(512);for(let r=0;r<512;r++)e[r]=t();const n=(r,o)=>e[((r*73856093^o*19349663)>>>0)%512],i=r=>r*r*(3-2*r),a=(r,o)=>{const l=Math.floor(r),c=Math.floor(o),u=i(r-l),h=i(o-c),d=n(l,c),p=n(l+1,c),g=n(l,c+1),_=n(l+1,c+1);return d+(p-d)*u+(g-d)*h+(d-p-g+_)*u*h};return(r,o)=>a(r,o)*.55+a(r*2.03+7.1,o*2.03+3.3)*.3+a(r*4.1+1.7,o*4.1+9.2)*.15}function n_(s){const t=Vo(s^2654435769)();let e=0;for(const n of bo)if(e+=t_[n],t<e)return n;return"topografia"}const he=(s,t=0)=>Number.isFinite(+s)?+s:t;function nc(s){if(!Array.isArray(s)||!s.length)return null;const t=document.createElement("canvas");t.width=t.height=oe;const e=t.getContext("2d",{willReadFrequently:!0}),n=oe/100;e.lineCap="round",e.lineJoin="round";let i=0;for(const a of s.slice(0,60)){if(!a||typeof a!="object")continue;const r=String(a.tipo||"").toLowerCase(),o=Math.min(1,Math.max(.08,he(a.tono,1)));e.globalCompositeOperation=a.restar?"destination-out":"source-over",e.globalAlpha=a.restar?1:o,e.fillStyle=e.strokeStyle="#fff",e.save();try{if(r.startsWith("elip")||r.startsWith("circ")){const l=Math.max(.3,he(a.rx,he(a.r,5))),c=Math.max(.3,he(a.ry,he(a.r,l)));e.beginPath(),e.ellipse(he(a.cx,50)*n,he(a.cy,50)*n,l*n,c*n,he(a.giro)*Math.PI/180,0,Math.PI*2),e.fill()}else if(r.startsWith("anil")||r.startsWith("ring"))e.lineWidth=Math.max(.5,he(a.grosor,2))*n,e.beginPath(),e.arc(he(a.cx,50)*n,he(a.cy,50)*n,Math.max(.5,he(a.r,10))*n,0,Math.PI*2),e.stroke();else if(r.startsWith("arc"))e.lineWidth=Math.max(.5,he(a.grosor,2))*n,e.beginPath(),e.arc(he(a.cx,50)*n,he(a.cy,50)*n,Math.max(.5,he(a.r,10))*n,he(a.desde)*Math.PI/180,he(a.hasta,180)*Math.PI/180),e.stroke();else if(r.startsWith("rect")){const l=he(a.w,10),c=he(a.h,10),u=he(a.x,45),h=he(a.y,45);e.translate((u+l/2)*n,(h+c/2)*n),e.rotate(he(a.giro)*Math.PI/180),e.fillRect(-l/2*n,-c/2*n,l*n,c*n)}else{const l=(Array.isArray(a.puntos)?a.puntos:[]).filter(c=>Array.isArray(c)&&c.length>=2).map(c=>[he(c[0])*n,he(c[1])*n]);if(l.length<2)throw 0;if(e.beginPath(),e.moveTo(...l[0]),r.startsWith("pol")&&l.length>=3){for(const c of l.slice(1))e.lineTo(...c);e.closePath(),e.fill()}else{for(let c=1;c<l.length-1;c++)e.quadraticCurveTo(l[c][0],l[c][1],(l[c][0]+l[c+1][0])/2,(l[c][1]+l[c+1][1])/2);e.lineTo(...l[l.length-1]),e.lineWidth=Math.max(.5,he(a.grosor,2))*n,e.stroke()}}i++}catch{}e.restore()}return i<2?null:Wo(e.getImageData(0,0,oe,oe).data,.04)}function Wo(s,t=.43){const e=new Float32Array(oe*oe);let n=oe,i=oe,a=-1,r=-1,o=0;for(let l=0;l<oe*oe;l++){const c=s[l*4+3]/255;if(c<t)continue;e[l]=c,o++;const u=l%oe,h=l/oe|0;u<n&&(n=u),u>a&&(a=u),h<i&&(i=h),h>r&&(r=h)}return o<oe*oe*.004?null:{mask:e,bbox:{x:n,y:i,w:a-n+1,h:r-i+1},res:oe}}function xi(s,t,e,n=.84){if(!s||!s.mask)return null;const i=s.bbox||{x:0,y:0,w:oe,h:oe},a=Math.max(i.h/(e*n),2*i.w/(t*.9)),r=i.x+i.w/2,o=i.y+i.h/2,l=new Float32Array(t*e),c=(u,h)=>u>=0&&u<oe&&h>=0&&h<oe?s.mask[(h|0)*oe+(u|0)]:0;for(let u=0;u<e;u++)for(let h=0;h<t;h++){const d=r+(h-t/2)*(a/2),p=o+(u-e/2)*a;let g=0,_=0;for(const m of[.17,.5,.83])for(const f of[.25,.75]){const T=c(d+f*(a/2),p+m*a);g+=T,T>_&&(_=T)}l[u*t+h]=.55*(g/6)+.45*_}return l}function i_(s,t,e){const n=document.createElement("canvas");n.width=n.height=oe;const i=n.getContext("2d"),a=s.length,r=Math.max(...s.map(l=>l.length)),o=oe/Math.max(a,r/2);return i.fillStyle="#fff",s.forEach((l,c)=>[...l].forEach((u,h)=>u==="#"&&i.fillRect(h*o/2,c*o,o/2+.6,o+.6))),xi(Wo(i.getImageData(0,0,oe,oe).data),t,e)}function s_(s,t,e){if(!Array.isArray(s)||!s.length)return null;const n=s.length,i=Math.max(...s.map(u=>u.length)),a=oe/Math.max(n,i/2),r=document.createElement("canvas");r.width=r.height=oe;const o=r.getContext("2d");o.fillStyle="#fff",s.forEach((u,h)=>[...u].forEach((d,p)=>{const g=+d;g>0&&(o.globalAlpha=.14+.86*(Math.min(9,g)/9),o.fillRect(p*a/2,h*a,a/2+.6,a+.6))}));const l=document.createElement("canvas");l.width=l.height=oe;const c=l.getContext("2d",{willReadFrequently:!0});try{c.filter=`blur(${(a*.28).toFixed(1)}px)`}catch{}return c.drawImage(r,0,0),xi(Wo(c.getImageData(0,0,oe,oe).data,.06),t,e,.88)}function a_(s,t,e){const n=[];for(let a=0;a<e;a++)for(let r=0;r<t;r++){const o=s[a*t+r];(r>0&&s[a*t+r-1]!==o||a>0&&s[(a-1)*t+r]!==o)&&n.push(r*.5,a)}const i=new Float32Array(t*e);for(let a=0;a<e;a++)for(let r=0;r<t;r++){let o=1e9;const l=r*.5;for(let u=0;u<n.length;u+=2){const h=n[u]-l,d=n[u+1]-a,p=h*h+d*d;p<o&&(o=p)}const c=Math.sqrt(o);i[a*t+r]=s[a*t+r]?-c:c}return i}function ic(s,t,e,n,i){const a=t*e,r=new Float32Array(a),o=new Uint8Array(a),l=new Uint8Array(a);for(let g=0;g<a;g++)l[g]=s[g]>.22?1:0;const c=a_(l,t,e),u=ec(i),h=ec(i^1540483477),d=Vo(i),p=(g,_)=>_*t+g;if(n==="topografia"){const g=1.7+d()*.6,_=.9+d()*1.1,m=2+Math.floor(d()*2);for(let f=0;f<e;f++)for(let T=0;T<t;T++){const w=p(T,f),y=c[w];if(y>g*(m+.5))continue;const E=(y+(u(T*.07,f*.14)-.5)*2*_*Math.min(1,Math.abs(y)/3+.15))/g,A=Math.round(E),C=Math.abs(E-A),b=A===0?.3:y<=0?.17+.12*s[w]:.16;C>b||(A===0?(r[w]=1,o[w]=1):y<=0?r[w]=.45+.55*Math.min(1,s[w]*1.3):r[w]=.75*Math.pow(.6,A-1))}}else if(n==="trama")for(let g=0;g<e;g++)for(let _=0;_<t;_++){const m=p(_,g),f=c[m],T=(u(_*.23,g*.46)-.5)*.5+(d()-.5)*.18;if(f<=0){const w=Math.min(1,.35+-f/3.2);r[m]=Math.max(.16,Math.min(1,w*(.55+.45*Math.min(1,s[m]*1.4))+T)),w>.95&&d()<.05&&(o[m]=1)}else if(f<3.5){const w=.3*Math.exp(-f/1.2)+T*.5;w>.12&&d()<.7&&(r[m]=w)}}else if(n==="erosion"){const g=d()<.5?-1:1,_=6+d()*10;for(let m=0;m<e;m++)for(let f=0;f<t;f++){const T=p(f,m),w=c[T],y=u(f*.09,m*.18),P=h(f*.16,m*.32);w<=0&&(-w>y*2.2-.3&&P<.8?r[T]=.6+.4*Math.min(1,s[T]*1.3):d()<.35&&(r[T]=.3))}for(let m=0;m<e;m++)for(let f=0;f<t;f++){const T=p(f,m);if(!l[T]||c[T]<-2.2||d()>.4)continue;const w=1+Math.floor(d()*_),y=f+g*w*2,P=m+Math.round((d()-.65)*w*.4);if(y<0||y>=t||P<0||P>=e)continue;const E=p(y,P);l[E]||(r[E]=Math.max(r[E],.85*(1-w/(_+2))),d()<.3&&(o[E]=1))}}else if(n==="eco"){const g=(d()<.5?-1:1)*(9+Math.floor(d()*7)),_=Math.round((d()-.5)*3),m=[1,.62,.38,.2];for(let f=m.length-1;f>=0;f--)for(let T=0;T<e;T++){const w=f>0&&h(.5,T*.35)>.62?Math.round((h(3.3,T*.35)-.5)*8):0;for(let y=0;y<t;y++){const P=y-g*f-w,E=T-_*f;if(P<0||P>=t||E<0||E>=e)continue;const A=p(P,E);if(!l[A])continue;const C=p(y,T),b=m[f]*(.6+.4*s[A]);b>r[C]&&(r[C]=b),f===0&&c[A]>-.6?o[C]=1:f===0&&(o[C]=0)}}}else for(let g=0;g<a;g++)s[g]<.12||(r[g]=.35+.65*Math.min(1,s[g]*1.2),c[g]>-.6&&s[g]>.5&&(o[g]=1));return{tone:r,accent:o}}function sc(s,t,e,n){const i=" .:-=+*#%@",a=[];for(let r=0;r<n;r++){let o="";for(let l=0;l<e;l++){const c=r*e+l;o+=t&&t[c]&&s[c]>0?"▒":i[Math.min(9,Math.round(s[c]*9))]}a.push(o.replace(/\s+$/,""))}return a}const yn=new URLSearchParams(location.search),si=(s,t)=>yn.has(s)&&Number.isFinite(+yn.get(s))?+yn.get(s):t,Aa="poesia.settings.v1",Cr="poesia.resume";function r_(){let s=wo;try{s=JSON.parse(localStorage.getItem(Aa)||"null")?.formato||s}catch{}return Math.round(18e3*Math.max(1,cc(s)/2.47))}const _h=typeof window<"u"&&(!!window.obsstudio||yn.get("obs")==="1"),cn=yn.get("control")==="1",o_=!0,ni=!cn&&o_,ac=cn||ni,rc=yn.get("rele")||new URL("api.php",location.href).href,Ae={pool:Math.round(Math.min(1e5,Math.max(2e3,si("pool",r_())))),points:Math.round(Math.min(3e5,Math.max(0,si("points",8e4)))),ws:yn.get("ws")||"ws://localhost:8765",worldH:1e3,bloom:si("bloom",.55),grain:si("grain",.055),dpr:_h?Math.max(.5,si("dpr",1)):Math.min(window.devicePixelRatio||1,si("dpr",/Macintosh|Mac OS X/.test(navigator.userAgent)?1.25:1.5)),idleText:"FLAT"};async function l_(){await H0();const s=document.getElementById("stage"),t=new I0({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),e=Math.min(t.capabilities.maxTextureSize||16384,16384),n=(v,M=xn().w,F=xn().h)=>Math.min(v,e/Math.max(1,M),e/Math.max(1,F));t.setPixelRatio(n(Ae.dpr));const i=xn();t.setSize(i.w,i.h),t.setClearColor(0,1),t.toneMapping=zn,s.appendChild(t.domElement);const a=new U0;a.background=new Kt(0);const r=30,o=new Je(r,i.w/i.h,10,8e3),l=Ae.worldH/2/Math.tan(ko.degToRad(r/2));o.position.set(0,0,l);const c=e>=8192&&si("atlas",4096)>=4096,u=new B0(t,c?{size:4096,cell:160}:{size:2048,cell:80}),h=new Z0({atlas:u,count:Ae.pool,aspect:o.aspect,worldH:Ae.worldH,idleText:Ae.idleText});a.add(h.mesh);const d=new Qg(h),p=new Jg({count:Ae.points,W:h.W,H:h.H});a.add(p.points);const g=new Cg(a),_=new Rg;h.onFigure=(v,M)=>{U.pointcloud!==!1&&Ae.points>0&&p.setFigure(v,M,h.depth)},h.onRelease=()=>p.scatter();const m=og(t,a,o,{bloomStrength:Ae.bloom,grain:Ae.grain});let f=null;const T=["caligrama","ascii","glitch","marca"];let w=0,y="",P="caligrama";function E(v){const M=U.estilos||{},F=(M.activos||[]).filter(nt=>T.includes(nt)),z=F.length?F:["caligrama"];let et;if(M.modo==="secuencia")et=z[w++%z.length];else if(M.modo!=="azar"&&z.includes(v))et=v;else{const nt=z.length>1?z.filter(xt=>xt!==y):z;et=nt[Math.random()*nt.length|0]}return y=et,et}const A=v=>Math.min(v*3,Math.round(v*2*(h.focus.w/h.H)*.85));function C(v){clearTimeout(f);let M=dh(v);const F=E(v.estilo);P=F;const z=U.marca||{};if(F==="glitch"?M={...M,estilo:Math.random()<.5?"ascii":"caligrama"}:F==="marca"?M={...M,estilo:"marca",mayusculas:z.mayusculas!==!1,paleta:{base:z.base||"#F4F1EA",secundario:z.secundario||"#8C8984",acento:z.acento||"#E3A14B",uso_acento:.18}}:M={...M,estilo:F},z.global&&(M.paleta={base:z.base||"#F4F1EA",secundario:z.secundario||"#8C8984",acento:z.acento||"#E3A14B",uso_acento:M.paleta?.uso_acento??.08}),M.ascii_filas=U.ascii_filas||40,h.setKeywords(M.palabras_clave),h.setPalette(M.paleta),h.setPhysics(M.fisica),M.modo_visual==="simbolico"&&v.source!=="forzar-simbolico"&&(M={...M,modo_visual:"hibrido"}),(U.imagenes||"grilla")==="grilla"||v.forzar_grilla){const et=h.bdRows,nt=A(et),xt=v.grilla_origen==="reintento"?" (2.º intento)":"",At=(Ue,li)=>Ue?{tone:Ue,origen:li}:null,St=()=>Array.isArray(v.formas)&&v.formas.length?At(xi(nc(v.formas),nt,et),`composición del LLM (${v.formas.length} formas)${xt}`):null,kt=()=>M.grilla?At(i_(M.grilla,nt,et),`grilla del LLM${xt}`):null,Gt=()=>Array.isArray(v.grilla_tonos)&&v.grilla_tonos.length?At(s_(v.grilla_tonos,nt,et),`imagen ASCII del modelo${xt}`):null,jt=()=>{const Ue=M.svg_paths?.length&&ua(M.svg_paths.map(li=>({d:li,op:"fill"})),{});return Ue?At(xi(Ue,nt,et),"silueta SVG del LLM"):null},Yt=(Ue,li)=>Ue?At(xi(G(Ue),nt,et),li):null,Nt=()=>Yt(v.emoji,`emoji ${v.emoji||""}`),ht=ba[M.figura]?M.figura:"luna",ce=()=>Yt(O[ht],`biblioteca (${ht})`)||At(xi(ua(ba[ht],{}),nt,et),`biblioteca (${ht})`),ee=Array.isArray(v.grilla_letras)&&v.grilla_letras.length?{grid:v.grilla_letras,origen:`letras transcriptas (ASCII)${xt}`,chars:!0}:null,ge=U.forma_grilla==="emoji"?[Nt,St,kt,jt]:[Gt,St,kt,jt,Nt],ue=[()=>ee,...ge].reduce((Ue,li)=>Ue||li(),null)||ce(),be=e_(JSON.stringify([M.figura,v.emoji,v.formas,v.grilla,v.verso||M.verso,M.palabras_clave])),bn=U.tratamiento||"azar",ae=!ue.chars&&["rampa","hibrido","estructura"].includes(U.dibujo_letras)?U.dibujo_letras:null,We=ue.chars?"letras":ae||(bo.includes(bn)?bn:bn==="llm"&&bo.includes(v.tratamiento)?v.tratamiento:n_(be));let wn=ue.grid,Re=ue.grid;if(ae)wn={tone:ue.tone,accent:null,gw:nt,gh:et},Re=sc(ue.tone,null,nt,et);else if(!ue.chars){const Ue=ic(ue.tone,nt,et,We,be);wn={tone:Ue.tone,accent:Ue.accent,gw:nt,gh:et},Re=sc(Ue.tone,Ue.accent,nt,et)}const nn=`${ue.origen} · ${We}`,sn=x.mode==="muro"&&x.state==="perform",Ei=ue.chars||ae||sn?"positivo":I(M);S={grid:Re,origen:nn,pol:Ei},h.edgeAccent=U.contorno_acento!==!1,h.setPalette({...M.paleta||{},acento:U.marca&&U.marca.acento||"#ff9898"}),h.releaseFigure(!0),h.setBackdrop(!0),h.refillSecs=U.cadencia&&U.cadencia.min_s||14,h.setShape(wn,{polaridad:Ei,duracion:Math.max(8,+M.duracion_s||16),chars:!!ue.chars,glifos:ae||"brillo"}),sn&&h.breakWordsOverShape(),Z.setLastDirection({...M,origen:`${nn} · ${Ei}`,pidio:"grilla",estiloVisto:"grilla"}),Pt.setDirection(M);return}if(M.modo_visual==="concreto"||M.modo_visual==="hibrido"){const et=Math.min(4200,Ae.pool*.32);let nt=null,xt="biblioteca";M.svg_paths.length&&(nt=ua(M.svg_paths.map(At=>({d:At,op:"fill"})),{interiorTarget:et}),nt&&(xt="llm")),nt||(nt=ua(ba[M.figura],{interiorTarget:et})),nt&&h.formFigure(nt,{...M,figura:M.figura_libre||M.figura}),Z.setLastDirection({...M,origen:xt,pidio:M.imagenes,estiloVisto:F})}else h.releaseFigure(!0),Z.setLastDirection({...M,origen:"sin figura"});Pt.setDirection(M)}let b=!1,S=null;function I(v){const M=U.polaridad||"alternar";return M==="positivo"||M==="negativo"?M:M==="llm"&&(v.polaridad==="positivo"||v.polaridad==="negativo")?v.polaridad:(b=!b,b?"negativo":"positivo")}function $(v,M=A(h.bdRows),F=h.bdRows,z=.8){if(!v||!v.mask)return null;const et=512,nt=v.bbox||{x:0,y:0,w:et,h:et},xt=Math.max(nt.h/(F*z),2*nt.w/(M*.92)),At=nt.x+nt.w/2,St=nt.y+nt.h/2,kt=(Yt,Nt)=>Yt>=0&&Yt<et&&Nt>=0&&Nt<et?v.mask[(Nt|0)*et+(Yt|0)]:0,Gt=[];for(let Yt=0;Yt<F;Yt++){const Nt=new Uint8Array(M);for(let ht=0;ht<M;ht++){const ce=At+(ht-M/2)*(xt/2),ee=St+(Yt-F/2)*xt;let ge=0;for(const ue of[.2,.5,.8])for(const be of[.25,.75])ge+=kt(ce+be*(xt/2),ee+ue*xt)>.5?1:0;Nt[ht]=ge>=3?1:0}Gt.push(Nt)}const jt=[];for(let Yt=0;Yt<F;Yt++){let Nt="";for(let ht=0;ht<M;ht++){let ce=0;for(let ge=-1;ge<=1;ge++)for(let ue=-1;ue<=1;ue++)(ue||ge)&&Gt[Yt+ge]?.[ht+ue]&&ce++;const ee=Gt[Yt][ht]?ce>=2:ce>=6;Nt+=ee?"#":"."}jt.push(Nt)}return jt.some(Yt=>Yt.includes("#"))?jt:null}const B=new Map;function G(v){if(!v)return null;if(B.has(v))return B.get(v);const M=512,F=document.createElement("canvas");F.width=F.height=M;const z=F.getContext("2d",{willReadFrequently:!0});z.font=`${Math.round(M*.74)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif`,z.textAlign="center",z.textBaseline="middle",z.fillStyle="#fff",z.fillText(v,M/2,M/2);const et=z.getImageData(0,0,M,M).data,nt=new Float32Array(M*M);let xt=M,At=M,St=-1,kt=-1,Gt=0;for(let ht=0;ht<M;ht++)for(let ce=0;ce<M;ce++)et[(ht*M+ce)*4+3]>110&&(nt[ht*M+ce]=1,Gt++,ce<xt&&(xt=ce),ce>St&&(St=ce),ht<At&&(At=ht),ht>kt&&(kt=ht));let jt=null;const Yt=St-xt+1,Nt=kt-At+1;return Gt>M*M*.01&&!(Gt/(Yt*Nt)>.93&&Math.abs(Yt/Nt-1)<.35)&&(jt={mask:nt,bbox:{x:xt,y:At,w:Yt,h:Nt},res:M}),B.set(v,jt),jt}const O={luna:"🌙",corazon:"❤",gota:"💧",ojo:"👁",sol:"☀",estrella:"⭐",espiral:"🌀",ola:"🌊",arbol:"🌳",pajaro:"🐦",pez:"🐟",hoja:"🍃",flor:"🌷",montana:"⛰",llama:"🔥",mariposa:"🦋",reloj:"⌛",casa:"🏠",mano:"✋",nube:"☁"};function V(v,M){clearTimeout(f),K.send({type:"inject_verse",text:v,item_id:M})||(f=setTimeout(()=>C(br(v)),300))}function H(v,M,F=!1){!x.recording&&!F||(x.mode==="palabras"||x.mode==="pocas"||x.mode==="muro"?h.wordsDelta(v,M):h.typeDelta(v,M))}function q(v,M,F=!1){!x.recording&&!F||(x.mode==="palabras"||x.mode==="pocas"||x.mode==="muro"?h.completeWords(v,M):h.completeLine(v,M))}let rt=-1e9,st=0,lt=0;function Ct(v){const M=performance.now(),F=Math.min(.1,(M-lt)/1e3);if(lt=M,tt||ni||x.state!=="artist"||U.inicio_por_voz===!1||M-(x.artistAt||0)<3e3){st=0;return}v>(U.umbral_voz??.35)?st+=F:st=Math.max(0,st-F*.5),st>.35&&(st=0,Q({action:"voz"}),x.start(...x.nextRecording()),Z.setState(x.label()))}function Ht(v,M,F){if(F)rt=performance.now(),Ct(v);else if(performance.now()-rt<500)return;h.setAudio(v,M),Pt.setLevel(v)}let U=structuredClone(Qe);try{const v=JSON.parse(localStorage.getItem(Aa)||"null");v&&typeof v=="object"&&(U={...U,...v})}catch{}U=Dt(Ot(U));let ot=0,Mt=!1,dt="";function Lt(){yh(U.formato||wo),vh(U.franjas),document.title=Ta(U);const v=Co();h.setWalls(v.walls,v.front,Ao()),h.wallMode=(U.muro?.tipo||"grilla")==="grilla",h.brandAll=U.marca?.global===!0,h.brandUpper=h.brandAll&&U.marca?.mayusculas!==!1,h.wallRows=U.muro?.filas||34,x.stage.colors=x.titleStage.colors=[U.marca?.acento||"#ccff00","#9999ff"];const M={fondo:1,palabras:1,cosas:1,...U.brillo||{}};if(h.gainFondo=+M.fondo,h.gainPalabras=+M.palabras,h.gainCosas=+M.cosas,document.documentElement.style.setProperty("--brillo-cosas",String(+M.cosas)),x.mode==="pocas"&&x.state==="perform"){const z={...Qe.cero,...U.cero||{}};h.sparseMax=Math.round(Math.min(80,Math.max(2,+z.palabras||12))),h.sparseCfg={lineas:z.lineas,vida:Math.min(120,Math.max(2,+z.vida||13)),tamanos:z.tamanos,aparecen:Math.min(100,Math.max(5,+z.aparecen||100)),reparto:Array.isArray(z.reparto)?z.reparto:null}}h.wallUpper=U.muro?.mayusculas!==!1;const F=U.marca?.fuente||"";F&&F!==dt&&(dt=F,u.setBrandFont(F))}function Dt(v){const M=Si(yn.get("presentacion"));if(!M)return v;const F=[...Object.values(Oe),"UMBRAL"].map(nt=>nt.toLowerCase()),z=Oe[M],et=(v.loop||[]).map(nt=>nt&&nt.tipo==="texto"&&F.includes(String(nt.contenido||"").trim().toLowerCase())?{...nt,contenido:z,letras:z.toUpperCase()}:nt);return{...v,presentacion:M,loop:et}}function Ot(v){if(!v.loop_viejo_v13){const M=(v.loop||[]).some(F=>F&&(F.contenido==="loop/flat.png"||F.carpeta==="public/loop/sponsors"));v={...v,loop:M?structuredClone(Qe.loop):v.loop,loop_viejo_v13:!0}}if(v.imagenes_v5||(v={...v,imagenes:"grilla",imagenes_v4:!0,imagenes_v5:!0}),v.imagenes_v7||(v={...v,forma_grilla:"llm",grilla_preset:"composicion",tratamiento:v.tratamiento||"azar",imagenes_v7:!0}),!v.titulo_flat_v8){const M=z=>/^\s*umbral\s*$/i.test(String(z||"")),F=(v.loop||[]).map(z=>z&&z.tipo==="texto"&&(M(z.contenido)||M(z.letras))?{...z,contenido:qe,letras:qe.toUpperCase()}:z);v={...v,loop:F,titulo_flat_v8:!0}}if(!v.titulo_v9){const M=z=>/^\s*(umbral|ciclo de charlas y talleres flat)\s*$/i.test(String(z||"")),F=(v.loop||[]).map(z=>z&&z.tipo==="texto"&&(M(z.contenido)||M(z.letras))?{...z,contenido:qe,letras:qe.toUpperCase()}:z);v={...v,loop:F,titulo_v9:!0}}if(v.formato_v9||(v={...v,formato:v.formato==="1822x737"?"1024x768":v.formato,formato_v9:!0}),!v.titulo_v11){const M=z=>/^\s*(encuentro con martel - futuridades|ciclo de charlas y talleres flat)\s*$/i.test(String(z||"")),F=(v.loop||[]).map(z=>z&&z.tipo==="texto"&&(M(z.contenido)||M(z.letras))?{...z,contenido:qe,letras:qe.toUpperCase()}:z);v={...v,loop:F,titulo_v11:!0}}if(!v.titulo_flat_v16){const M=z=>/^\s*umbral\s*$/i.test(String(z||"")),F=(v.loop||[]).map(z=>z&&z.tipo==="texto"&&(M(z.contenido)||M(z.letras))?{...z,contenido:qe,letras:qe.toUpperCase()}:z);v={...v,loop:F,titulo_flat_v16:!0}}if(Oe[v.presentacion]||(v={...v,presentacion:Si(v.presentacion)||"flat"}),!v.titulo_solido_v12){const M=Object.values(Oe).map(z=>z.toLowerCase()),F=(v.loop||[]).map(z=>z&&z.tipo==="texto"&&z.render==="letras"&&M.includes(String(z.contenido||"").trim().toLowerCase())?{...z,render:"solido"}:z);v={...v,loop:F,titulo_solido_v12:!0}}if(v.formato_v10||(v={...v,formato:["1024x768","1822x737","",void 0].includes(v.formato)?"8400x690/3175,1775,3450":v.formato,formato_v10:!0}),!v.estetica_v15){const M={...v.marca||{}};(!M.acento||String(M.acento).toUpperCase()==="#FF9898")&&(M.acento="#CCFF00"),v={...v,marca:M,loop_estilo:{...Qe.loop_estilo,...v.loop_estilo||{}},estetica_v15:!0}}if(!v.loop_apoyan_v14){const M=[...v.loop||[]],F=M.reduce((z,et,nt)=>et&&et.tipo==="logos"?nt:z,-1);F>=0&&!M.some(z=>z&&z.carpeta==="logos/apoyan")&&M.splice(F+1,0,structuredClone(Qe.loop.find(z=>z.carpeta==="logos/apoyan"))),v={...v,loop:M,loop_apoyan_v14:!0}}return v.ascii_v13||(v={...v,imagenes:"grilla",forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",ascii_v13:!0}),v}function Jt(v,{persist:M=!0}={}){if(U=Dt(Ot({...structuredClone(Qe),...v})),x.setSettings(U),Lt(),!!M){try{localStorage.setItem(Aa,JSON.stringify(U))}catch{}clearTimeout(ot),Mt=!0,ot=setTimeout(()=>{Mt=!1,K.send({type:"save_settings",settings:U})},400),qt()}}function qt(){if(!(yn.has("pool")||18e3*Math.max(1,cc(U.formato)/2.47)<=h.N*1.05)){try{const v="poesia.poolReload",M=String(U.formato);if(sessionStorage.getItem(v)===M)return;sessionStorage.setItem(v,M),localStorage.setItem(Aa,JSON.stringify(U))}catch{return}clearTimeout(ot),K.send({type:"save_settings",settings:U}),setTimeout(()=>location.reload(),300)}}let L={};function N(v){L={...L,...v};const M=L.openai,F=L.mic;let z="";F==="error"||F==="unavailable"?z="micrófono sin señal":M&&M!=="connected"&&(z=M==="reconnecting"||M==="connecting"?"transcripción reconectando":"sin transcripción");const et=Ta(U);document.title=[z&&`⚠ ${z}`,Vt&&`● ${Vt}`,et].filter(Boolean).join(" · ")}let Vt="",Ft=0;function zt(v,M=!1){Z?.setState(x?.label?.()||v),!(!M||!v)&&(Vt=String(v),Z?.setNotice(Vt),console.info("[aviso]",Vt),N({}),clearTimeout(Ft),Ft=setTimeout(()=>{Vt="",Z?.setNotice(""),N({})},8e3))}const bt=new Map;let Qt=0;const wt=(v=5e3)=>new Promise(M=>{const F=performance.now(),z=()=>K?.open||performance.now()-F>v?M():setTimeout(z,100);z()});async function D(v){return ni?hg(v,rc):(await wt(),new Promise((M,F)=>{const z=++Qt;if(!K?.send({type:"list_logos",carpeta:v,id:z}))return F(new Error("backend desconectado"));const et=setTimeout(()=>{bt.delete(z),F(new Error("el backend no respondió la lista de logos"))},5e3);bt.set(z,nt=>{clearTimeout(et),M(nt.map(xt=>xt.src))})}))}const x=new Xg({field:h,fetchLogos:D,notify:(v,M)=>zt(v,M),interiorTarget:Math.min(4200,Ae.pool*.32),onSession:v=>K?.send({type:"session",...v}),onPrerollReset:()=>K?.send({type:"preroll_reset"})});x.setSettings(U),Lt();let X=!1,tt=!1,at=!1;const Q=v=>!tt&&K?.send({type:"ui",...v});let Tt=0,gt=0,yt=0,Et="";const K=new(ni?cg:lg)(ni?rc:Ae.ws,{en_vivo:v=>{!v.en_vivo&&x.state!=="loop"&&x.goLoop()},open:()=>{Pt.setStatus({backend:"connected"}),Z.setBackend(!0),x.resync(),Z.isOpen&&K.send({type:"list_devices"})},close:()=>{Pt.setStatus({backend:"offline",mic:"—",openai:"—"}),Z.setBackend(!1)},hello:v=>{tt=!!v.replay,v.replay?zt(`RE-PROYECCIÓN · ${String(v.replay.carpeta||"").split(/[\\/]/).pop()}`,!0):at||(at=!0,Q({action:"arranque"})),Z.setRecInfo(v.grabacion,v.replay),W(v.grabacion),v.replay||K.send({type:"cronograma"}),Pt.setStatus({backend:"connected",...v.status||{}}),Z.setMicStatus(v.status||{}),Z.setDefaultPrompt(v.default_prompt),Z.setDefaultPromptGrid(v.default_prompt_grilla),v.grid_presets&&Z.setGridPresets(v.grid_presets),Z.setUserDir(v.user_dir),v.key&&(Z.setKeyStatus(v.key),v.key.has_key||Z.toggle(!0));const M=v.settings||{};!X&&Object.keys(M).length?(X=!0,Jt({...U,...M},{persist:!1}),!v.replay&&Object.keys(U).some(F=>JSON.stringify(U[F])!==JSON.stringify(M[F]))&&K.send({type:"save_settings",settings:U}),v.replay||qt(),Z.isOpen&&Z.render(),x.state==="loop"&&x.goLoop()):Object.keys(M).length||K.send({type:"save_settings",settings:U})},key_status:v=>Z.setKeyStatus(v),cronograma:v=>Z.setCronograma(v),grabacion:v=>{Z.setRecInfo(v),W(v)},replay_ui:v=>{v.action==="arranque"?(h.clearScene(),x.goLoop()):v.action==="grabar"?x.start(...x.nextRecording()):v.action==="voz"?x.start(...x.nextRecording()):v.action==="detener"?x.stop():v.action==="reanudar"&&v.escena?!v.escena.state||v.escena.state==="loop"?(h.clearScene(),x.goLoop()):j(v.escena):v.key&&k(v.key),Z.setState(x.label())},replay_settings:v=>Jt({...U,...v.settings||{}},{persist:!1}),mando:v=>{if(tt)return;if(v.action==="grabar"||v.action==="detener"){cn||Q({action:v.action}),v.action==="grabar"?x.start(...x.nextRecording()):x.stop(),Z.setState(x.label());return}const M=String(v.key||"").toLowerCase();!te.test(M)&&x.artistForKey(M)<0||(cn||Q({key:M}),gt=performance.now(),k(M))},estado:v=>{if(!ac||tt||!v.escena)return;yt=performance.now();const M=fs(),F=v.escena;ni&&F.state==="loop"&&M.state==="loop"&&Number.isInteger(F.loop)&&F.loop!==x.loopIndex&&x.goLoop(F.loop-1);const z=M.state===F.state&&M.mode===F.mode&&(M.variant||null)===(F.variant||null)&&M.artist===F.artist&&!!M.recording==!!F.recording,et=JSON.stringify(F);!z&&et!==Et&&performance.now()-gt>2500?(Et=et,F.state==="loop"?x.goLoop():j({...F})):z&&(Et=""),cn&&Z.setState(`pared · ${v.label||x.label()}`)},replay_end:()=>zt("Fin de la re-proyección",!0),prompt_preview:v=>Z.setPromptPreview(v),grid_test:v=>{S=null,v.direction&&C({...v.direction,verso:v.text,forzar_grilla:!0}),Z.setGridTest({...v,usada:S})},cadence:v=>Z.setCadence(v),status:v=>{Pt.setStatus(v.status||{}),Z.setMicStatus(v.status||{}),N(v.status||{})},devices:v=>Z.setDevices(v.devices,v.current,v.channel),inputs:v=>Z.setInputs(v),settings:v=>{if(ni&&v.settings){const M=JSON.stringify([U.loop,U.presentacion]);Jt({...U,...v.settings},{persist:!1}),x.state==="loop"&&JSON.stringify([U.loop,U.presentacion])!==M&&x.goLoop();return}cn||tt||!X||!v.settings||Mt||(Jt({...U,...v.settings},{persist:!1}),Z.isOpen&&Z.render())},logos:v=>{bt.get(v.id)?.(v.logos||[]),bt.delete(v.id),Z.setLogoCount(v.carpeta,(v.logos||[]).length)},audio_reactive:v=>{Ht(+v.rms||0,+v.freq||0,!0),Z.setLevel(+v.level||0,+v.db)},speech:v=>{if(x.recording&&x.mode==="poema"&&h.setSpeaking(v.state==="started"),x.mode==="pocas"){const M=performance.now();v.state==="started"&&h.sparseKeep>0&&M-Tt>1e3?h.newParagraph():v.state==="started"&&M-Tt>700&&h.sparseSent++,v.state==="stopped"&&(Tt=M)}},word_delta:v=>H(v.item_id||"voz",v.delta||""),verse_completed:v=>q(v.item_id||"voz",v.text||""),verse_discard:v=>h.discardLine(v.item_id||"voz"),art_direction:v=>{const M=v.data||v;(M.source==="debug"||x.recording&&x.mode!=="pocas")&&C(M)}});if(cn){const v=K.send.bind(K),M=new Set(["session","ui","preroll_reset","inject_verse"]);K.send=F=>M.has(F?.type)?!0:v(F),document.title=`CONTROL · ${document.title}`}const Z=new Yg({getSettings:()=>U,onChange:v=>Jt(v),onDevice:v=>K.send({type:"set_device",device:v}),onChannel:v=>K.send({type:"set_channel",channel:v}),onChannel2:v=>K.send({type:"set_channel2",channel:v}),requestDevices:()=>K.send({type:"list_devices"}),onSaveKey:v=>K.send({type:"set_api_key",key:v}),onOpenFolder:v=>K.send({type:"open_folder",que:v}),onSetRec:(v,M)=>K.send({type:"set_rec",activa:v,carpeta:M}),onCronograma:v=>K.send({type:"cronograma",fecha:v}),onOpenPage:(v,M)=>K?.open?K.send({type:"open_page",que:v}):window.open(M,"_blank","noopener"),onTestGrid:v=>{K.send({type:"save_settings",settings:U}),K.send({type:"test_grid",text:v})||Z.setGridTest({ok:!1,error:"sin conexión con el backend"})},onPreviewStyle:v=>{const M=U.estilos;U={...U,estilos:{activos:[v],modo:"azar"}},C({...br(h.corpus.slice(-120)||"flat"),modo_visual:"concreto",verso:h.corpus.slice(-160)}),U={...U,estilos:M}},onRecord:()=>{if(cn)return void K.send({type:"mando",action:"grabar"});Q({action:"grabar"}),x.start(...x.nextRecording()),Z.setState(x.label())},onStop:()=>{if(cn)return void K.send({type:"mando",action:"detener"});Q({action:"detener"}),x.stop(),Z.setState(x.label())},onShowPrompt:v=>(K.send({type:"save_settings",settings:U}),K.send({type:"get_prompt",text:v})||Z.setPromptPreview({error:"sin conexión con el backend"})),onScanLogos:v=>D(v).catch(()=>Z.setLogoCount(v,0))});setInterval(()=>Z.tick(),400),cn&&Z.toggle(!0);const ut={token:0,level:0,target:0,timer:setInterval(()=>{ut.level+=(ut.target-ut.level)*(ut.target>ut.level?.6:.15),(ut.level>.002||ut.target>0)&&Ht(ut.level,160+ut.level*140+Math.random()*30,!1)},16)},Rt=v=>new Promise(M=>setTimeout(M,v));async function ft(v,M=++ut.token){const F=`sim-${Date.now()}`;x.mode==="poema"&&h.setSpeaking(!0);const z=v.split(/(\s+)/);for(const et of z){if(M!==ut.token)return;if(!et.trim()){ut.target=.05,H(F,et,!0),await Rt(70+Math.random()*90);continue}for(let nt=0;nt<et.length;){if(M!==ut.token)return;const xt=2+(Math.random()*3|0);ut.target=.35+Math.random()*.5,H(F,et.slice(nt,nt+xt),!0),nt+=xt,await Rt(55+Math.random()*60)}}ut.target=0,h.setSpeaking(!1),await Rt(350),M===ut.token&&(q(F,v,!0),V(v,F))}async function It(v){const M=++ut.token;for(const F of v){if(M!==ut.token)return;await ft(F,M),await Rt((x.mode==="palabras"?900:4200)+F.length*60)}}const Pt=new Fg({startOpen:yn.has("debug"),verse:v=>ft(v),poem:v=>It(v),stop:()=>{ut.token++,ut.target=0,h.setSpeaking(!1)},physics:v=>h.setPhysics({modo:v}),figure:(v,M,F)=>C({...br(v),modo_visual:M,figura:v,relleno:F,svg_paths:[],fisica:{...h.phys},verso:h.corpus.slice(-160)}),release:()=>h.releaseFigure(!0)});Pt.setStatus({backend:"offline"});const te=/^(arrowright|arrowleft|[0-9]|s|p|t|l|z)$/;window.addEventListener("keydown",v=>{const M=document.activeElement?.tagName;if(M==="INPUT"||M==="TEXTAREA"||M==="SELECT"){v.key==="Escape"&&document.activeElement.blur();return}if(v.ctrlKey||v.metaKey||v.altKey)return;const F=v.key.toLowerCase();if(!(ni&&F!=="f")){if(te.test(F)||x.artistForKey(F)>=0){if(tt)return;if(v.preventDefault(),cn)return void K.send({type:"mando",key:F});Q({key:F})}k(F,v)}});function k(v,M=null){if(v==="arrowright"||v==="arrowleft"){x.step(v==="arrowright"?1:-1),Z.setState(x.label());return}if(v==="c")Z.toggle();else if(v==="d")Pt.toggle();else if(v==="f")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});else if(v==="z")x.goFlatFinal();else if(v==="5"&&tt&&x.artistForKey("5")<0)x.goFlatFinal();else if(v==="0")x.goSparse();else if(v==="s")x.toggleRecord();else if(v==="p")x.stop();else if(v==="t")x.startWords();else if(v==="l")x.goLoop();else if(x.artistForKey(v)>=0)x.goArtist(x.artistForKey(v)+1);else if(/^[1-9]$/.test(v))x.notify(`Ningún artista tiene la tecla ${v} (panel C → Artistas)`,!0);else if(v==="escape")Z.toggle(!1),Pt.toggle(!1);else if(v===" "&&Pt.isOpen)M?.preventDefault(),Pt.nextVerse();else return;Z.setState(x.label())}let ct=0;const J=()=>{document.body.classList.remove("hide-cursor"),clearTimeout(ct),ct=setTimeout(()=>!Pt.isOpen&&!Z.isOpen&&document.body.classList.add("hide-cursor"),2500)};window.addEventListener("mousemove",J),J();let it=1;function _t(){const{w:v,h:M}=xn();t.setPixelRatio(n(Ae.dpr*it,v,M)),t.setSize(v,M),o.aspect=v/M,o.updateProjectionMatrix(),h.resize(o.aspect,Ae.worldH),m.setSize(v,M),p.resize(h.W,h.H,t.domElement.height,r,l)}window.addEventListener("resize",_t),_t();const pt=new th;let Ut=0,se=0,de=0,Wt=0;function me(v,M=1/60){const F=pt.elapsedTime+de,z=Math.round(v/M);for(let et=1;et<=z;et++)h.update(M,F+et*M);de+=z*M}let Se=0,je=0;const le={level:0,burst:0,amp:0,wait:1,frame:0};let Be=0;h.onTransition=v=>{if((U.glitch_transiciones??1)<=0)return;const M=performance.now();if(v<.4){if(M-Be<1500)return;Be=M}v*=U.glitch_transiciones??1,le.amp=Math.max(le.burst>0?le.amp:0,v),le.burst=Math.max(le.burst,.18+v*.4)};function gn(v){const M=P==="glitch"&&h.figure,F=U.glitch_ambiente??0,z=M?1:F*.25;if(le.wait-=v,le.burst>0)le.burst-=v,le.level=le.amp*(.6+.4*Math.random()),++le.frame%2===0&&(h.uniforms.uGlitchSeed.value=Math.random()*1e3,m.film.uniforms.uGlitchSeed.value=Math.random()*1e3);else{le.level=0;const et=h.rms>.55&&Math.random()<v*4*z;z>0&&(le.wait<=0||et)&&(le.burst=.05+Math.random()**2*(M?.7:.25),le.amp=(M?.35:.15)+Math.random()*(M?.65:.3),le.wait=-Math.log(1-Math.random())*(M?1.4:9)/Math.max(z,.05))}h.uniforms.uGlitch.value=le.level,m.film.uniforms.uGlitch.value=le.level}const en=[{name:"alta",dpr:1,points:1},{name:"media",dpr:.85,points:.72},{name:"baja",dpr:.7,points:.5},{name:"mínima",dpr:.6,points:.3}];let He=0,Ye=0,_n=0;const Wn=si("adaptativo",_h?0:1)!==0;function $n(){const v=en[He];it=v.dpr,t.setPixelRatio(n(Ae.dpr*v.dpr)),m.setSize(xn().w,xn().h),p.points.geometry.setDrawRange(0,Math.round(Ae.points*v.points)),p.resize(h.W,h.H,t.domElement.height,r,l)}function zs(v){!Wn||document.hidden||(v<48?(Ye+=.5,_n=0):v>58?(_n+=.5,Ye=0):Ye=_n=0,Ye>=4&&He<en.length-1?(He++,Ye=0,$n(),console.info("[calidad] baja a",en[He].name)):_n>=45&&He>0&&(He--,_n=0,$n(),console.info("[calidad] sube a",en[He].name)))}p.resize(h.W,h.H,t.domElement.height,r,l);function Bs(){const v=pt.getDelta(),M=pt.elapsedTime+de,F=U.pointcloud!==!1;h.depth=80+380*(U.profundidad??.45);const z=F&&h.figure?U.orbita??.6:0;Se+=(z-Se)*(1-Math.exp(-v*.35));const et=Math.min(1,2.5/o.aspect),nt=x.state==="loop"||x.state==="title"||x.state==="flat";je+=((nt?0:1)-je)*(1-Math.exp(-v*1.2));const xt=(Math.sin(M*.055)*.55*Se+Math.sin(M*.043)*.015)*et*je,At=(Math.sin(M*.037)*.16*Se+Math.sin(M*.031)*.008)*je;o.position.set(Math.sin(xt)*Math.cos(At)*l,Math.sin(At)*l,Math.cos(xt)*Math.cos(At)*l),o.lookAt(0,h.figure?h.figure.cy*Se*je:0,0),gn(v),h.update(v,M),p.setPalette(h.uniforms.uBase.value,h.uniforms.uSecond.value);const St=x.state==="artist"||x.state==="perform"&&x.mode==="palabras"||x.stage.visible||x.titleStage.visible,kt=h.figure?P==="ascii"?.1:P==="marca"?.5:1:1,Gt=x.estilo,jt=x.state==="loop"||x.state==="title",Yt=jt&&Gt.fondo!=="telon";g.update(v,{on:Yt,walls:h.walls,H:h.H,bufH:t.domElement.height,gain:h.gainFondo,size:Math.min(2,Math.max(.4,+Gt.tamano||1))});const Nt=[x.stage.visible&&x.stage.bounds,x.titleStage.visible&&x.titleStage.bounds];if(_.update(performance.now(),{on:jt,grilla:Gt.grilla!==!1,bloques:Gt.bloques!==!1,acento:U.marca?.acento||"#ccff00",evitar:Nt}),p.update(v,M,h.rms,{visible:F&&!St&&!Yt,intensity:(U.nube??1)*kt}),m.render(M),d.draw(h.time),Ut++,se+=v,se>.5){const ht=Ut/se;Wt=ht,zs(ht),Pt.setStats({fps:Math.round(ht),calidad:en[He].name,...h.stats()}),Ut=0,se=0}qi(Bs)}qi(Bs),requestAnimationFrame(()=>document.getElementById("boot")?.classList.add("gone")),window.poesia={field:h,show:x,config:Z,orbital:g,deco:_,applyDirection:C,simulateVerse:ft,simulatePoem:It,advance:me,CONFIG:Ae,emojiFigure:G,maskToGrid:$,treat:ic,composeFigure:nc,figureToTone:xi,setTestSettings:v=>U={...U,...v},feedAudio:v=>Ht(v,150,!0),setStyleForTest:v=>U={...U,estilos:{activos:[v],modo:"azar"}},glitchNow:(v=.6,M=.9)=>Object.assign(le,{burst:v,amp:M})},x.goLoop(),j(),t.domElement.addEventListener("webglcontextlost",v=>{v.preventDefault();let M=[];try{M=JSON.parse(sessionStorage.getItem("poesia.gpu")||"[]").filter(F=>Date.now()-F<12e4),M.push(Date.now()),sessionStorage.setItem("poesia.gpu",JSON.stringify(M))}catch{}if(M.length>3){console.error("[gpu] la placa perdió el dibujo 4 veces en 2 minutos: no recargo más"),document.title="⚠ placa de video: recargar (F5) · "+Ta(U);return}console.warn("[gpu] se perdió el contexto WebGL: recargo y vuelvo a la escena");try{sessionStorage.setItem(Cr,JSON.stringify({at:Date.now(),state:x.state,mode:x.mode,variant:x.variant,artist:x.artistIdx,recording:x.recording}))}catch{}ii(()=>location.reload(),1200)});const fs=()=>({state:x.state,mode:x.mode,variant:x.variant,artist:x.artistIdx,recording:x.recording});if(ac)setInterval(()=>{performance.now()-yt>9e3&&Z.setState("pared · SIN SEÑAL de la salida (¿OBS abierto y la fuente visible?)")},2e3);else{let v="",M=0,F={...Xi};setInterval(()=>{if(tt||!K?.open)return;const z={...fs(),...x.state==="loop"?{loop:x.loopIndex}:{}},et=JSON.stringify(z);if(et===v&&++M<5)return;v=et,M=0;const nt=Xi.raf-F.raf,xt=Xi.respaldo-F.respaldo;F={...Xi};const At=`${Math.round(Wt)} c/s${xt>nt?" · SIN cuadros del navegador (respaldo)":""}`;K.send({type:"estado",escena:z,label:`${x.label()} · ${At}`})},1e3)}let Hs,R=!1;function W(v){if(tt)return;const M=v&&v.activa!==!1&&v.carpeta?v.carpeta:null;M&&M!==Hs&&R&&Q({action:"reanudar",escena:fs()}),Hs=M,R=!0}function j(v=null){let M=v;if(!M){try{M=JSON.parse(sessionStorage.getItem(Cr)||"null"),sessionStorage.removeItem(Cr)}catch{return}if(!M||Date.now()-M.at>12e4||tt)return;const z={action:"reanudar",escena:{state:M.state,mode:M.mode,variant:M.variant,artist:M.artist,recording:M.recording}};let et=0;const nt=()=>K?.open?Q(z):++et<40&&ii(nt,250);nt()}const F=z=>z>=0&&x.artists[z]?.name?.trim();M.state==="artist"&&F(M.artist)?x.goArtist(M.artist+1):M.state==="title"?x.goTitle():M.state==="flat"?x.goFlatFinal():M.state==="perform"&&((M.mode==="muro"||M.mode==="poema")&&F(M.artist)&&(x.goArtist(M.artist+1),x.artistAt=0),x.start(M.mode||"poema",{variante:M.variant||null}),M.recording||x.stop()),Z.setState(x.label())}}l_().catch(s=>{console.error(s),document.body.insertAdjacentHTML("beforeend",`<pre style="position:fixed;bottom:8px;left:8px;color:#8c8984;font:12px monospace">${String(s)}</pre>`)});
