(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const Rr="8400x690/3175,1775,3450",Pr=new URLSearchParams(location.search).get("formato");let oe=Lr(Pr||Rr);function Lr(s){const t=String(s||""),e=t.match(/(\d{3,5})\s*[x×X*]\s*(\d{3,5})(?:\s*@\s*(\d{1,5}))?/);if(!e)return null;const n=+e[1],i=+e[2],a=Math.min(+(e[3]||0),n-100);let o=null,r=0;const l=t.match(/\/\s*(\*?\d{2,5}(?:\s*,\s*\*?\d{2,5})+)/);if(l){const c=l[1].split(",").map(d=>d.trim()),u=c.map(d=>+d.replace("*","")),h=u.reduce((d,f)=>d+f,0);if(h>0){const d=c.findIndex(g=>g.startsWith("*"));r=d>=0?d:Math.floor((u.length-1)/2);let f=0;o=u.map(g=>{const _={x0:f/h,x1:(f+g)/h,px:g};return f+=g,_})}}return{w:n,h:i,skip:a,walls:o,front:r}}let No=[];function Ki(s){let t=[];typeof s=="string"?t=[...s.matchAll(/(\d+(?:\.\d+)?)\s*(?:-|–|a|:|\.\.)\s*(\d+(?:\.\d+)?)/g)].map(n=>({desde:+n[1],hasta:+n[2]})):Array.isArray(s)&&(t=s.map(n=>({desde:+n?.desde,hasta:+n?.hasta}))),t=t.filter(n=>Number.isFinite(n.desde)&&Number.isFinite(n.hasta)&&n.desde!==n.hasta).map(n=>({desde:Math.round(Math.max(0,Math.min(n.desde,n.hasta))),hasta:Math.round(Math.max(n.desde,n.hasta))})).sort((n,i)=>n.desde-i.desde);const e=[];for(const n of t){const i=e[e.length-1];i&&n.desde<=i.hasta?i.hasta=Math.max(i.hasta,n.hasta):e.push({...n})}return e.slice(0,12)}const Cs=()=>oe?oe.w:Math.round(window.innerWidth*(window.devicePixelRatio||1));function Dr(){const s=Cs(),t=oe?oe.skip:0,e=Math.max(1,s-t);return No.map(n=>({x0:Math.max(0,(n.desde-t)/e),x1:Math.min(1,(n.hasta-t)/e)})).filter(n=>n.x1>n.x0)}function Ah(s){const t=Ki(s);JSON.stringify(t)!==JSON.stringify(No)&&(No=t,window.dispatchEvent(new Event("resize")))}function Rs(){return!oe||!oe.walls?{walls:[{x0:0,x1:1}],front:0}:{walls:oe.walls,front:oe.front}}function Ir(){const s=Rs(),t=Dr();if(!t.length)return{walls:s.walls.map((r,l)=>({x0:r.x0,x1:r.x1,wi:l})),front:s.front};const e=.012,n=[];if(s.walls.forEach((r,l)=>{let c=r.x0;for(const u of t)u.x1<=c||u.x0>=r.x1||(u.x0-c>e&&n.push({x0:c,x1:u.x0,wi:l}),c=Math.max(c,u.x1));r.x1-c>e&&n.push({x0:c,x1:r.x1,wi:l})}),!n.length)return s;const i=r=>r.reduce((l,c)=>c.x1-c.x0>l.x1-l.x0?c:l),a=n.filter(r=>r.wi===s.front),o=n.indexOf(i(a.length?a:n));return{walls:n.map(({x0:r,x1:l,wi:c})=>({x0:r,x1:l,wi:c})),front:o}}function mc(){const{walls:s,front:t}=Ir();return s[t]||s[0]}function gc(s){return Pr||s}const Qr=()=>!!Pr;function _c(s){const t=Lr(gc(s));return t?(t.w-t.skip)/t.h:window.innerWidth/Math.max(1,window.innerHeight)}function wn(){const s=window.innerWidth,t=window.innerHeight;if(!oe)return{x:0,y:0,w:s,h:t};const e=Math.min(s/oe.w,t/oe.h),n=Math.round(oe.w*e),i=Math.round(oe.h*e),a=Math.round(oe.skip*e);return{x:Math.floor((s-n)/2)+a,y:Math.floor((t-i)/2),w:n-a,h:i}}function vc(){const s=wn(),t=document.documentElement.style,e=mc();t.setProperty("--fx",`${s.x}px`),t.setProperty("--fy",`${s.y}px`),t.setProperty("--fw",`${s.w}px`),t.setProperty("--fh",`${s.h}px`),t.setProperty("--wx",`${Math.round(s.w*e.x0)}px`),t.setProperty("--ww",`${Math.round(s.w*(e.x1-e.x0))}px`),Rh(s)}let Li=null;const Ch=new URLSearchParams(location.search).get("control")==="1";function Rh(s){const t=Dr();if(!Li){if(!t.length||!document.body)return;Li=document.createElement("div"),Li.id="franjas",document.body.appendChild(Li)}Li.style.cssText=`position:fixed;left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;pointer-events:none;z-index:9;`,Li.replaceChildren(...t.map(e=>{const n=document.createElement("div"),i=Math.floor(s.w*e.x0),a=Math.ceil(s.w*e.x1);return n.style.cssText=`position:absolute;top:0;height:100%;left:${i}px;width:${a-i}px;background:#000;box-sizing:border-box;${Ch?"border:1px dashed #7a3b3b;":""}`,n}))}function Ph(s){const t=Lr(gc(s));JSON.stringify(t)!==JSON.stringify(oe)&&(oe=t,window.dispatchEvent(new Event("resize")))}function Lh(){return oe?oe.walls?`${oe.w} × ${oe.h} · ${oe.walls.length} paredes (${oe.walls.map((s,t)=>t===oe.front?`frente ${s.px}`:s.px).join(" + ")})`:oe.skip?`${oe.w} × ${oe.h} (se ven ${oe.w-oe.skip} × ${oe.h}, sin los primeros ${oe.skip})`:`${oe.w} × ${oe.h}`:"pantalla completa"}window.addEventListener("resize",vc);vc();let La=[],Va=!1,Fo=performance.now();const Ji={raf:0,respaldo:0};let xc=performance.now();function Mc(s){s==null?Ji.respaldo++:(Ji.raf++,xc=performance.now()),Fo=performance.now();const t=La;La=[];for(const e of t)try{e(s??Fo)}catch(n){console.error("[ticker]",n)}}function ai(s){La.push(s),Va||(Va=!0,requestAnimationFrame(t=>{Va=!1,Mc(t)}))}const Da=new Map;let Dh=1,ts=null;try{const s=`
    const t = new Map();
    setInterval(() => postMessage(0), 33);
    onmessage = (e) => {
      const { id, ms, rep, cancel } = e.data;
      if (cancel) { clearTimeout(t.get(cancel)); clearInterval(t.get(cancel)); t.delete(cancel); return; }
      t.set(id, (rep ? setInterval : setTimeout)(() => { postMessage(id); if (!rep) t.delete(id); }, ms));
    };`;ts=new Worker(URL.createObjectURL(new Blob([s],{type:"text/javascript"}))),ts.onmessage=t=>{if(t.data===0){const n=performance.now();La.length&&n-Fo>(n-xc>250?20:100)&&Mc();return}const e=Da.get(t.data);if(e){e.rep||Da.delete(t.data);try{e.cb()}catch(n){console.error("[ticker]",n)}}}}catch{ts=null}function yc(s,t,e){if(!ts)return{native:e?setInterval(s,t):setTimeout(s,t),rep:e};const n=Dh++;return Da.set(n,{cb:s,rep:e}),ts.postMessage({id:n,ms:Math.max(0,+t||0),rep:e}),n}const dn=(s,t)=>yc(s,t,!1),Ih=(s,t)=>yc(s,t,!0);function Qe(s){if(s){if(typeof s=="object"){(s.rep?clearInterval:clearTimeout)(s.native);return}Da.delete(s),ts?.postMessage({cancel:s})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ur="170",Uh=0,tl=1,Nh=2,bc=1,Fh=2,Nn=3,hi=0,$e=1,On=2,Hn=0,es=1,Oo=2,el=3,nl=4,Nr=5,ri=100,Oh=101,kh=102,zh=103,Bh=104,Hh=200,Ns=201,Gh=202,Vh=203,ko=204,zo=205,Wh=206,$h=207,Xh=208,qh=209,jh=210,Yh=211,Kh=212,Zh=213,Jh=214,Bo=0,Ho=1,Go=2,as=3,Vo=4,Wo=5,$o=6,Xo=7,Sc=0,Qh=1,tu=2,Gn=0,wc=1,Ec=2,Tc=3,Ac=4,eu=5,Cc=6,Rc=7,Pc=300,os=301,rs=302,qo=303,jo=304,Fa=306,Yo=1e3,Ti=1001,Ko=1002,_n=1003,nu=1004,$s=1005,pn=1006,Wa=1007,li=1008,Xn=1009,Lc=1010,Dc=1011,Fs=1012,Fr=1013,Ri=1014,zn=1015,Vn=1016,Or=1017,kr=1018,ls=1020,Ic=35902,Uc=1021,Nc=1022,mn=1023,Fc=1024,Oc=1025,ns=1026,cs=1027,kc=1028,zr=1029,zc=1030,Br=1031,Hr=1033,xa=33776,Ma=33777,ya=33778,ba=33779,Zo=35840,Jo=35841,Qo=35842,tr=35843,er=36196,nr=37492,ir=37496,sr=37808,ar=37809,or=37810,rr=37811,lr=37812,cr=37813,hr=37814,ur=37815,dr=37816,fr=37817,pr=37818,mr=37819,gr=37820,_r=37821,Sa=36492,vr=36494,xr=36495,Bc=36283,Mr=36284,yr=36285,br=36286,iu=3200,su=3201,au=0,ou=1,kn="",nn="srgb",fs="srgb-linear",Oa="linear",le="srgb",Di=7680,il=519,ru=512,lu=513,cu=514,Hc=515,hu=516,uu=517,du=518,fu=519,sl=35044,is=35048,al="300 es",Bn=2e3,Ia=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ol=1234567;const Is=Math.PI/180,Os=180/Math.PI;function ms(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ge(s,t,e){return Math.max(t,Math.min(e,s))}function Gr(s,t){return(s%t+t)%t}function pu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function mu(s,t,e){return s!==t?(e-s)/(t-s):0}function Us(s,t,e){return(1-e)*s+e*t}function gu(s,t,e,n){return Us(s,t,1-Math.exp(-e*n))}function _u(s,t=1){return t-Math.abs(Gr(s,t*2)-t)}function vu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function yu(s,t){return s+Math.random()*(t-s)}function bu(s){return s*(.5-Math.random())}function Su(s){s!==void 0&&(ol=s);let t=ol+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wu(s){return s*Is}function Eu(s){return s*Os}function Tu(s){return(s&s-1)===0&&s!==0}function Au(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ru(s,t,e,n,i){const a=Math.cos,o=Math.sin,r=a(e/2),l=o(e/2),c=a((t+n)/2),u=o((t+n)/2),h=a((t-n)/2),d=o((t-n)/2),f=a((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(r*u,l*h,l*d,r*c);break;case"YZY":s.set(l*d,r*u,l*h,r*c);break;case"ZXZ":s.set(l*h,l*d,r*u,r*c);break;case"XZX":s.set(r*u,l*g,l*f,r*c);break;case"YXY":s.set(l*f,r*u,l*g,r*c);break;case"ZYZ":s.set(l*g,l*f,r*u,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Vr={DEG2RAD:Is,RAD2DEG:Os,generateUUID:ms,clamp:Ge,euclideanModulo:Gr,mapLinear:pu,inverseLerp:mu,lerp:Us,damp:gu,pingpong:_u,smoothstep:vu,smootherstep:xu,randInt:Mu,randFloat:yu,randFloatSpread:bu,seededRandom:Su,degToRad:wu,radToDeg:Eu,isPowerOfTwo:Tu,ceilPowerOfTwo:Au,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:Ru,normalize:ze,denormalize:Zi};class te{constructor(t=0,e=0){te.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*i+t.x,this.y=a*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,i,a,o,r,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c)}set(t,e,n,i,a,o,r,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=r,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],S=i[4],M=i[7],R=i[2],P=i[5],T=i[8];return a[0]=o*_+r*w+l*R,a[3]=o*m+r*S+l*P,a[6]=o*p+r*M+l*T,a[1]=c*_+u*w+h*R,a[4]=c*m+u*S+h*P,a[7]=c*p+u*M+h*T,a[2]=d*_+f*w+g*R,a[5]=d*m+f*S+g*P,a[8]=d*p+f*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*r*c-n*a*u+n*r*l+i*a*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=u*o-r*c,d=r*l-u*a,f=c*a-o*l,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(r*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*a-r*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-i*c,i*l,-i*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new $t;function Gc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ua(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pu(){const s=Ua("canvas");return s.style.display="block",s}const rl={};function Ps(s){s in rl||(rl[s]=!0,console.warn(s))}function Lu(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Du(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Iu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ll=[.64,.33,.3,.6,.15,.06],cl=[.2126,.7152,.0722],hl=[.3127,.329],ul=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[fs]:{primaries:ll,whitePoint:hl,transfer:Oa,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:cl,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:ll,whitePoint:hl,transfer:le,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:cl,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let Ii;class Uu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=Ua("canvas")),Ii.width=t.width,Ii.height=t.height;const n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ua("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=Wn(a[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nu=0;class Vc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(Xa(i[o].image)):a.push(Xa(i[o]))}else a=Xa(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fu=0;class Ve extends ps{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ti,i=Ti,a=pn,o=li,r=mn,l=Xn,c=Ve.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ms(),this.name="",this.source=new Vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Pc;Ve.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,i=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(f+1)/2,R=(p+1)/2,P=(u+d)/4,T=(h+_)/4,b=(g+m)/4;return S>M&&S>R?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=P/n,a=T/n):M>R?M<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(M),n=P/i,a=b/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=T/a,i=b/a),this.set(n,i,a,e),this}let w=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Ou{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wc extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ku extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,o,r){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=a[o+0],f=a[o+1],g=a[o+2],_=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(r===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-r;const p=l*d+c*f+u*g+h*_,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),P=Math.atan2(R,p*w);m=Math.sin(m*P)/R,r=Math.sin(r*P)/R}const M=r*w;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+_*M,m===1-r){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,o){const r=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=a[o],d=a[o+1],f=a[o+2],g=a[o+3];return t[e]=r*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-r*f,t[e+2]=c*g+u*f+r*d-l*h,t[e+3]=u*g-r*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(i/2),h=r(a/2),d=l(n/2),f=l(i/2),g=l(a/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+r+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(o-i)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(a+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(a-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(o-i)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*r+i*c-a*l,this._y=i*u+o*l+a*r-n*c,this._z=a*u+o*c+n*l-i*r,this._w=o*u-n*r-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+i*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*i-r*n),u=2*(r*e-a*i),h=2*(a*n-o*e);return this.x=e+l*c+o*h-r*u,this.y=n+l*u+r*c-a*h,this.z=i+l*h+a*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new Z,fl=new zs;class Bs{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(a,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const i=t.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),qs.subVectors(this.max,xs),Ui.subVectors(t.a,xs),Ni.subVectors(t.b,xs),Fi.subVectors(t.c,xs),Yn.subVectors(Ni,Ui),Kn.subVectors(Fi,Ni),mi.subVectors(Ui,Fi);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!ja(e,Ui,Ni,Fi,qs)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Ui,Ni,Fi,qs))?!1:(js.crossVectors(Yn,Kn),e=[js.x,js.y,js.z],ja(e,Ui,Ni,Fi,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ln=new Z,Xs=new Bs,Ui=new Z,Ni=new Z,Fi=new Z,Yn=new Z,Kn=new Z,mi=new Z,xs=new Z,qs=new Z,js=new Z,gi=new Z;function ja(s,t,e,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){gi.fromArray(s,a);const r=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),u=n.dot(gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const zu=new Bs,Ms=new Z,Ya=new Z;class ka{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,o=t.length;a<o;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Ya)),this.expandByPoint(Ms.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new Z,Ka=new Z,Ys=new Z,Zn=new Z,Za=new Z,Ks=new Z,Ja=new Z;class $c{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ka.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Ka);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),r=Zn.dot(this.direction),l=-Zn.dot(Ys),c=Zn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-r,d=o*r-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*r)+d*(o*h+d+2*l)+c}else d=a,h=Math.max(0,-(o*d+r)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(o*d+r)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*a+r)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(o*a+r)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=o>0?-a:a,h=Math.max(0,-(o*d+r)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ka).addScaledVector(Ys,d),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,a=t.radius*t.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,o,r,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),h>=0?(r=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(r=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,i,a){Za.subVectors(e,t),Ks.subVectors(n,t),Ja.crossVectors(Za,Ks);let o=this.direction.dot(Ja),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Zn.subVectors(this.origin,t);const l=r*this.direction.dot(Ks.crossVectors(Zn,Ks));if(l<0)return null;const c=r*this.direction.dot(Za.cross(Zn));if(c<0||l+c>o)return null;const u=-r*Zn.dot(Ja);return u<0?null:this.at(u/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,i,a,o,r,l,c,u,h,d,f,g,_,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c,u,h,d,f,g,_,m)}set(t,e,n,i,a,o,r,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Oi.setFromMatrixColumn(t,0).length(),a=1/Oi.setFromMatrixColumn(t,1).length(),o=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const d=o*u,f=o*h,g=r*u,_=r*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-r*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-r,e[2]=f*r-g,e[6]=_+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*r,e[4]=-o*h,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*u,e[9]=_-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=r*u,_=r*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-r*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=r*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,Hu)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Jn.crossVectors(n,je),Jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Jn.crossVectors(n,je)),Jn.normalize(),Zs.crossVectors(je,Jn),i[0]=Jn.x,i[4]=Zs.x,i[8]=je.x,i[1]=Jn.y,i[5]=Zs.y,i[9]=je.y,i[2]=Jn.z,i[6]=Zs.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],S=n[7],M=n[11],R=n[15],P=i[0],T=i[4],b=i[8],x=i[12],y=i[1],I=i[5],V=i[9],H=i[13],z=i[2],U=i[6],O=i[10],B=i[14],W=i[3],st=i[7],nt=i[11],lt=i[15];return a[0]=o*P+r*y+l*z+c*W,a[4]=o*T+r*I+l*U+c*st,a[8]=o*b+r*V+l*O+c*nt,a[12]=o*x+r*H+l*B+c*lt,a[1]=u*P+h*y+d*z+f*W,a[5]=u*T+h*I+d*U+f*st,a[9]=u*b+h*V+d*O+f*nt,a[13]=u*x+h*H+d*B+f*lt,a[2]=g*P+_*y+m*z+p*W,a[6]=g*T+_*I+m*U+p*st,a[10]=g*b+_*V+m*O+p*nt,a[14]=g*x+_*H+m*B+p*lt,a[3]=w*P+S*y+M*z+R*W,a[7]=w*T+S*I+M*U+R*st,a[11]=w*b+S*V+M*O+R*nt,a[15]=w*x+S*H+M*B+R*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+a*l*h-i*c*h-a*r*d+n*c*d+i*r*f-n*l*f)+_*(+e*l*f-e*c*d+a*o*d-i*o*f+i*c*u-a*l*u)+m*(+e*c*h-e*r*f-a*o*h+n*o*f+a*r*u-n*c*u)+p*(-i*r*u-e*l*h+e*r*d+i*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=h*m*c-_*d*c+_*l*f-r*m*f-h*l*p+r*d*p,S=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,M=u*_*c-g*h*c+g*r*f-o*_*f-u*r*p+o*h*p,R=g*h*l-u*_*l-g*r*d+o*_*d+u*r*m-o*h*m,P=e*w+n*S+i*M+a*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/P;return t[0]=w*T,t[1]=(_*d*a-h*m*a-_*i*f+n*m*f+h*i*p-n*d*p)*T,t[2]=(r*m*a-_*l*a+_*i*c-n*m*c-r*i*p+n*l*p)*T,t[3]=(h*l*a-r*d*a-h*i*c+n*d*c+r*i*f-n*l*f)*T,t[4]=S*T,t[5]=(u*m*a-g*d*a+g*i*f-e*m*f-u*i*p+e*d*p)*T,t[6]=(g*l*a-o*m*a-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*a-u*l*a+u*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=M*T,t[9]=(g*h*a-u*_*a-g*n*f+e*_*f+u*n*p-e*h*p)*T,t[10]=(o*_*a-g*r*a+g*n*c-e*_*c-o*n*p+e*r*p)*T,t[11]=(u*r*a-o*h*a-u*n*c+e*h*c+o*n*f-e*r*f)*T,t[12]=R*T,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*m+e*h*m)*T,t[14]=(g*r*i-o*_*i-g*n*l+e*_*l+o*n*m-e*r*m)*T,t[15]=(o*h*i-u*r*i+u*n*l-e*h*l-o*n*d+e*r*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,u=a*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,u*r+n,u*l-i*o,0,c*l-i*r,u*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,o){return this.set(1,n,a,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,u=o+o,h=r+r,d=a*c,f=a*u,g=a*h,_=o*u,m=o*h,p=r*h,w=l*c,S=l*u,M=l*h,R=n.x,P=n.y,T=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+M)*R,i[2]=(g-S)*R,i[3]=0,i[4]=(f-M)*P,i[5]=(1-(d+p))*P,i[6]=(m+w)*P,i[7]=0,i[8]=(g+S)*T,i[9]=(m-w)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Oi.set(i[0],i[1],i[2]).length();const o=Oi.set(i[4],i[5],i[6]).length(),r=Oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const c=1/a,u=1/o,h=1/r;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,i,a,o,r=Bn){const l=this.elements,c=2*a/(e-t),u=2*a/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(r===Bn)f=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===Ia)f=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,o,r=Bn){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-a),d=(e+t)*c,f=(n+i)*u;let g,_;if(r===Bn)g=(o+a)*h,_=-2*h;else if(r===Ia)g=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Oi=new Z,cn=new xe,Bu=new Z(0,0,0),Hu=new Z(1,1,1),Jn=new Z,Zs=new Z,je=new Z,pl=new xe,ml=new zs;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],o=i[4],r=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gu=0;const gl=new Z,ki=new zs,Pn=new xe,Js=new Z,ys=new Z,Vu=new Z,Wu=new zs,_l=new Z(1,0,0),vl=new Z(0,1,0),xl=new Z(0,0,1),Ml={type:"added"},$u={type:"removed"},zi={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Xe extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new Z,e=new An,n=new zs,i=new Z(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new $t}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(vl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(vl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ys,Js,this.up):Pn.lookAt(Js,ys,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Pn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));i.material=r}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Xe.DEFAULT_UP=new Z(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new Z,Ln=new Z,to=new Z,Dn=new Z,Bi=new Z,Hi=new Z,yl=new Z,eo=new Z,no=new Z,io=new Z,so=new ye,ao=new ye,oo=new ye;class fn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){hn.subVectors(i,e),Ln.subVectors(n,e),to.subVectors(t,e);const o=hn.dot(hn),r=hn.dot(Ln),l=hn.dot(to),c=Ln.dot(Ln),u=Ln.dot(to),h=o*c-r*r;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-r*u)*d,g=(o*u-r*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,a,o,r,l){return this.getBarycoord(t,e,n,i,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(r,Dn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,o){return so.setScalar(0),ao.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,n),oo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(so,a.x),o.addScaledVector(ao,a.y),o.addScaledVector(oo,a.z),o}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Ln.subVectors(t,e),hn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let o,r;Bi.subVectors(i,n),Hi.subVectors(a,n),eo.subVectors(t,n);const l=Bi.dot(eo),c=Hi.dot(eo);if(l<=0&&c<=0)return e.copy(n);no.subVectors(t,i);const u=Bi.dot(no),h=Hi.dot(no);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Bi,o);io.subVectors(t,a);const f=Bi.dot(io),g=Hi.dot(io);if(g>=0&&f<=g)return e.copy(a);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(Hi,r);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return yl.subVectors(a,i),r=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(yl,r);const p=1/(m+_+d);return o=_*p,r=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(Hi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function ro(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Gr(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=ro(o,a,t+1/3),this.g=ro(o,a,t),this.b=ro(o,a,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ie.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ge(Ue.r*255,0,255))*65536+Math.round(Ge(Ue.g*255,0,255))*256+Math.round(Ge(Ue.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,a=Ue.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,c;const u=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=u<=.5?h/(o+r):h/(2-o-r),o){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=nn){ie.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Qs);const n=Us(Qn.h,Qs.h,e),i=Us(Qn.s,Qs.s,e),a=Us(Qn.l,Qs.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new jt;jt.NAMES=qc;let Xu=0;class Hs extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ms(),this.name="",this.blending=es,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=zo,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=i(t.textures),o=i(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wr extends Hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new Z,ta=new te;class Ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),a=ze(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}}class jc extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yc extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $n extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const tn=new xe,lo=new Xe,Gi=new Z,Ye=new Bs,bs=new Bs,Ae=new Z;class on extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gc(t)?Yc:jc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new $t().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $n(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Ye.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ka);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];bs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(Ye.min,bs.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,bs.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(bs.min),Ye.expandByPoint(bs.max))}Ye.getCenter(n);let i=0;for(let a=0,o=t.count;a<o;a++)Ae.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)Ae.fromBufferAttribute(r,c),l&&(Gi.fromBufferAttribute(t,c),Ae.add(Gi)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let b=0;b<n.count;b++)r[b]=new Z,l[b]=new Z;const c=new Z,u=new Z,h=new Z,d=new te,f=new te,g=new te,_=new Z,m=new Z;function p(b,x,y){c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),d.fromBufferAttribute(a,b),f.fromBufferAttribute(a,x),g.fromBufferAttribute(a,y),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),r[b].add(_),r[x].add(_),r[y].add(_),l[b].add(m),l[x].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let b=0,x=w.length;b<x;++b){const y=w[b],I=y.start,V=y.count;for(let H=I,z=I+V;H<z;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const S=new Z,M=new Z,R=new Z,P=new Z;function T(b){R.fromBufferAttribute(i,b),P.copy(R);const x=r[b];S.copy(x),S.sub(R.multiplyScalar(R.dot(x))).normalize(),M.crossVectors(P,x);const I=M.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,I)}for(let b=0,x=w.length;b<x;++b){const y=w[b],I=y.start,V=y.count;for(let H=I,z=I+V;H<z;H+=3)T(t.getX(H+0)),T(t.getX(H+1)),T(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new Z,a=new Z,o=new Z,r=new Z,l=new Z,c=new Z,u=new Z,h=new Z;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,a),h.subVectors(i,a),u.cross(h),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),r.add(u),l.add(u),c.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,a),h.subVectors(i,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(r,l){const c=r.array,u=r.itemSize,h=r.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?f=l[_]*r.data.stride+r.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ce(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const a=t.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new xe,_i=new $c,ea=new ka,Sl=new Z,na=new Z,ia=new Z,sa=new Z,co=new Z,aa=new Z,wl=new Z,oa=new Z;class gn extends Xe{constructor(t=new on,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(a&&r){aa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=r[l],h=a[l];u!==0&&(co.fromBufferAttribute(h,t),o?aa.addScaledVector(co,u):aa.addScaledVector(co.sub(e),u))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(a),_i.copy(t.ray).recast(t.near),!(ea.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ea,Sl)===null||_i.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(bl.copy(a).invert(),_i.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,R=S;M<R;M+=3){const P=r.getX(M),T=r.getX(M+1),b=r.getX(M+2);i=ra(this,p,t,n,c,u,h,P,T,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(r.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=r.getX(m),S=r.getX(m+1),M=r.getX(m+2);i=ra(this,o,t,n,c,u,h,w,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,R=S;M<R;M+=3){const P=M,T=M+1,b=M+2;i=ra(this,p,t,n,c,u,h,P,T,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=m,S=m+1,M=m+2;i=ra(this,o,t,n,c,u,h,w,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function ju(s,t,e,n,i,a,o,r){let l;if(t.side===$e?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,t.side===hi,r),l===null)return null;oa.copy(r),oa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function ra(s,t,e,n,i,a,o,r,l,c){s.getVertexPosition(r,na),s.getVertexPosition(l,ia),s.getVertexPosition(c,sa);const u=ju(s,t,e,n,na,ia,sa,wl);if(u){const h=new Z;fn.getBarycoord(wl,na,ia,sa,h),i&&(u.uv=fn.getInterpolatedAttribute(i,r,l,c,h,new te)),a&&(u.uv1=fn.getInterpolatedAttribute(a,r,l,c,h,new te)),o&&(u.normal=fn.getInterpolatedAttribute(o,r,l,c,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new Z,materialIndex:0};fn.getNormal(na,ia,sa,d.normal),u.face=d,u.barycoord=h}return u}class Gs extends on{constructor(t=1,e=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,a,0),g("z","y","x",1,-1,n,e,-t,o,a,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new $n(c,3)),this.setAttribute("normal",new $n(u,3)),this.setAttribute("uv",new $n(h,2));function g(_,m,p,w,S,M,R,P,T,b,x){const y=M/T,I=R/b,V=M/2,H=R/2,z=P/2,U=T+1,O=b+1;let B=0,W=0;const st=new Z;for(let nt=0;nt<O;nt++){const lt=nt*I-H;for(let Rt=0;Rt<U;Rt++){const Xt=Rt*y-V;st[_]=Xt*w,st[m]=lt*S,st[p]=z,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=P>0?1:-1,u.push(st.x,st.y,st.z),h.push(Rt/T),h.push(1-nt/b),B+=1}}for(let nt=0;nt<b;nt++)for(let lt=0;lt<T;lt++){const Rt=d+lt+U*nt,Xt=d+lt+U*(nt+1),N=d+(lt+1)+U*(nt+1),ht=d+(lt+1)+U*nt;l.push(Rt,Xt,ht),l.push(Xt,N,ht),W+=6}r.addGroup(f,W,x),f+=W,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Be(s){const t={};for(let e=0;e<s.length;e++){const n=hs(s[e]);for(const i in n)t[i]=n[i]}return t}function Yu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const ks={clone:hs,merge:Be};var Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends Hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zc extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new Z,El=new te,Tl=new te;class sn extends Zc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,El,Tl),e.subVectors(Tl,El)}setViewOffset(t,e,n,i,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Wi=1;class Ju extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Vi,Wi,t,e);i.layers=this.layers,this.add(i);const a=new sn(Vi,Wi,t,e);a.layers=this.layers,this.add(a);const o=new sn(Vi,Wi,t,e);o.layers=this.layers,this.add(o);const r=new sn(Vi,Wi,t,e);r.layers=this.layers,this.add(r);const l=new sn(Vi,Wi,t,e);l.layers=this.layers,this.add(l);const c=new sn(Vi,Wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jc extends Ve{constructor(t,e,n,i,a,o,r,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:os,super(t,e,n,i,a,o,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qu extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gs(5,5,5),a=new Re({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Hn});a.uniforms.tEquirect.value=e;const o=new gn(i,a),r=e.minFilter;return e.minFilter===li&&(e.minFilter=pn),new Ju(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(a)}}const ho=new Z,td=new Z,ed=new $t;class bi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ho.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ho),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),i=this.coplanarPoint(ho).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new ka,la=new Z;class Qc{constructor(t=new bi,e=new bi,n=new bi,i=new bi,a=new bi,o=new bi){this.planes=[t,e,n,i,a,o]}set(t,e,n,i,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,i=t.elements,a=i[0],o=i[1],r=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],w=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-a,d-c,m-f,M-p).normalize(),n[1].setComponents(l+a,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+u,m+g,M+w).normalize(),n[3].setComponents(l-o,d-u,m-g,M-w).normalize(),n[4].setComponents(l-r,d-h,m-_,M-S).normalize(),e===Bn)n[5].setComponents(l+r,d+h,m+_,M+S).normalize();else if(e===Ia)n[5].setComponents(r,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function th(){let s=null,t=!1,e=null,n=null;function i(a,o){e(a,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function nd(s){const t=new WeakMap;function e(r,l){const c=r.array,u=r.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),r.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,r),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:a,update:o}}class Vs extends on{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,u=l+1,h=t/r,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const w=p*d-o;for(let S=0;S<c;S++){const M=S*h-a;g.push(M,-w,0),_.push(0,0,1),m.push(S/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<r;w++){const S=w+c*p,M=w+c*(p+1),R=w+1+c*(p+1),P=w+1+c*p;f.push(S,M,P),f.push(M,R,P)}this.setIndex(f),this.setAttribute("position",new $n(g,3)),this.setAttribute("normal",new $n(_,3)),this.setAttribute("uv",new $n(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.widthSegments,t.heightSegments)}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:rd,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:yd,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:wd,color_vertex:Ed,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Dd,colorspace_fragment:Id,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Od,envmap_pars_vertex:kd,envmap_physical_pars_fragment:Yd,envmap_vertex:zd,fog_vertex:Bd,fog_pars_vertex:Hd,fog_fragment:Gd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:$d,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:jd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Zd,lights_phong_fragment:Jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:tf,lights_physical_pars_fragment:ef,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:af,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:Mf,normal_fragment_begin:yf,normal_fragment_maps:bf,normal_pars_fragment:Sf,normal_pars_vertex:wf,normal_vertex:Ef,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Cf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Pf,opaque_fragment:Lf,packing:Df,premultiplied_alpha_fragment:If,project_vertex:Uf,dithering_fragment:Nf,dithering_pars_fragment:Ff,roughnessmap_fragment:Of,roughnessmap_pars_fragment:kf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Bf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Gf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:$f,skinnormal_vertex:Xf,specularmap_fragment:qf,specularmap_pars_fragment:jf,tonemapping_fragment:Yf,tonemapping_pars_fragment:Kf,transmission_fragment:Zf,transmission_pars_fragment:Jf,uv_pars_fragment:Qf,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:ap,backgroundCube_frag:op,cube_vert:rp,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:Mp,meshmatcap_vert:yp,meshmatcap_frag:bp,meshnormal_vert:Sp,meshnormal_frag:wp,meshphong_vert:Ep,meshphong_frag:Tp,meshphysical_vert:Ap,meshphysical_frag:Cp,meshtoon_vert:Rp,meshtoon_frag:Pp,points_vert:Lp,points_frag:Dp,shadow_vert:Ip,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},En={basic:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Be([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Be([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Be([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Be([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Be([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Be([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Be([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Be([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Be([bt.common,bt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Be([bt.lights,bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};En.physical={uniforms:Be([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const ca={r:0,b:0,g:0},xi=new An,Op=new xe;function kp(s,t,e,n,i,a,o){const r=new jt(0);let l=a===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const M=g(w);M===null?p(r,l):M&&M.isColor&&(p(M,1),S=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Fa)?(u===void 0&&(u=new gn(new Gs(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:hs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),xi.copy(S.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(xi)),u.material.toneMapped=ie.getTransfer(M.colorSpace)!==le,(h!==M||d!==M.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new gn(new Vs(2,2),new Re({name:"BackgroundMaterial",uniforms:hs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ie.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,S){w.getRGB(ca,Kc(s)),n.buffers.color.setClear(ca.r,ca.g,ca.b,S,o)}return{getClearColor:function(){return r},setClearColor:function(w,S=1){r.set(w),l=S,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(r,l)},render:_,addToRenderList:m}}function zp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,o=!1;function r(y,I,V,H,z){let U=!1;const O=h(H,V,I);a!==O&&(a=O,c(a.object)),U=f(y,H,V,z),U&&g(y,H,V,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(y,I,V,H),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,I,V){const H=V.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let U=z[I.id];U===void 0&&(U={},z[I.id]=U);let O=U[H];return O===void 0&&(O=d(l()),U[H]=O),O}function d(y){const I=[],V=[],H=[];for(let z=0;z<e;z++)I[z]=0,V[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:H,object:y,attributes:{},index:null}}function f(y,I,V,H){const z=a.attributes,U=I.attributes;let O=0;const B=V.getAttributes();for(const W in B)if(B[W].location>=0){const nt=z[W];let lt=U[W];if(lt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;O++}return a.attributesNum!==O||a.index!==H}function g(y,I,V,H){const z={},U=I.attributes;let O=0;const B=V.getAttributes();for(const W in B)if(B[W].location>=0){let nt=U[W];nt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),z[W]=lt,O++}a.attributes=z,a.attributesNum=O,a.index=H}function _(){const y=a.newAttributes;for(let I=0,V=y.length;I<V;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){const V=a.newAttributes,H=a.enabledAttributes,z=a.attributeDivisors;V[y]=1,H[y]===0&&(s.enableVertexAttribArray(y),H[y]=1),z[y]!==I&&(s.vertexAttribDivisor(y,I),z[y]=I)}function w(){const y=a.newAttributes,I=a.enabledAttributes;for(let V=0,H=I.length;V<H;V++)I[V]!==y[V]&&(s.disableVertexAttribArray(V),I[V]=0)}function S(y,I,V,H,z,U,O){O===!0?s.vertexAttribIPointer(y,I,V,z,U):s.vertexAttribPointer(y,I,V,H,z,U)}function M(y,I,V,H){_();const z=H.attributes,U=V.getAttributes(),O=I.defaultAttributeValues;for(const B in U){const W=U[B];if(W.location>=0){let st=z[B];if(st===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const nt=st.normalized,lt=st.itemSize,Rt=t.get(st);if(Rt===void 0)continue;const Xt=Rt.buffer,N=Rt.type,ht=Rt.bytesPerElement,yt=N===s.INT||N===s.UNSIGNED_INT||st.gpuType===Fr;if(st.isInterleavedBufferAttribute){const gt=st.data,Ft=gt.stride,Bt=st.offset;if(gt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<W.locationSize;Vt++)p(W.location+Vt,gt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let Vt=0;Vt<W.locationSize;Vt++)S(W.location+Vt,lt/W.locationSize,N,nt,Ft*ht,(Bt+lt/W.locationSize*Vt)*ht,yt)}else{if(st.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,st.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let gt=0;gt<W.locationSize;gt++)S(W.location+gt,lt/W.locationSize,N,nt,lt*ht,lt/W.locationSize*gt*ht,yt)}}else if(O!==void 0){const nt=O[B];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(W.location,nt);break;case 3:s.vertexAttrib3fv(W.location,nt);break;case 4:s.vertexAttrib4fv(W.location,nt);break;default:s.vertexAttrib1fv(W.location,nt)}}}}w()}function R(){b();for(const y in n){const I=n[y];for(const V in I){const H=I[V];for(const z in H)u(H[z].object),delete H[z];delete I[V]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const V in I){const H=I[V];for(const z in H)u(H[z].object),delete H[z];delete I[V]}delete n[y.id]}function T(y){for(const I in n){const V=n[I];if(V[y.id]===void 0)continue;const H=V[y.id];for(const z in H)u(H[z].object),delete H[z];delete V[y.id]}}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:b,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Bp(s,t,e){let n;function i(c){n=c}function a(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function r(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Hp(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==mn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const b=T===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!b)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:R,maxSamples:P}}function Gp(s){const t=this;let e=null,n=0,i=!1,a=!1;const o=new bi,r=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||a&&!m)a?u(null):c();else{const w=a?0:n,S=w*4;let M=p.clippingState||null;l.value=M,M=u(g,d,S,f);for(let R=0;R!==S;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,w=d.matrixWorldInverse;r.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(h[S]).applyMatrix4(w,r),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Vp(s){let t=new WeakMap;function e(o,r){return r===qo?o.mapping=os:r===jo&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===qo||r===jo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class eh extends Zc{constructor(t=-1,e=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,Al=[.125,.215,.35,.446,.526,.582],wi=20,uo=new eh,Cl=new jt;let fo=null,po=0,mo=0,go=!1;const Si=(1+Math.sqrt(5))/2,$i=1/Si,Rl=[new Z(-Si,$i,0),new Z(Si,$i,0),new Z(-$i,0,Si),new Z($i,0,Si),new Z(0,Si,-$i),new Z(0,Si,$i),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Vn,format:mn,colorSpace:fs,depthBuffer:!1},i=Ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(a)),this._blurMaterial=$p(a,t,e)}return i}_compileMaterial(t){const e=new gn(this._lodPlanes[0],t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,i){const r=new sn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Cl),u.toneMapping=Gn,u.autoClear=!1;const f=new Wr({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new gn(new Gs,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Cl),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):w===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const S=this._cubeSize;ha(i,w*S,p>2?S:0,S,S),u.setRenderTarget(i),_&&u.render(g,r),u.render(t,r)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===os||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new gn(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Rl[(i-a-1)%Rl.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",a),this._halfBlur(o,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new gn(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*wi-1),_=a/g,m=isFinite(a)?1+Math.floor(u*_):wi;m>wi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let w=0;for(let T=0;T<wi;++T){const b=T/_,x=Math.exp(-b*b/2);p.push(x),T===0?w+=x:T<m&&(w+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const M=this._sizeLods[i],R=3*M*(i>S-Qi?i-S+Qi:0),P=4*(this._cubeSize-M);ha(e,R,P,3*M,2*M),l.setRenderTarget(e),l.render(h,uo)}}function Wp(s){const t=[],e=[],n=[];let i=s;const a=s-Qi+1+Al.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);e.push(r);let l=1/r;o>s-Qi?l=Al[o-s+Qi-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let P=0;P<f;P++){const T=P%3*2/3-1,b=P>2?0:-1,x=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];w.set(x,_*g*P),S.set(d,m*g*P);const y=[P,P,P,P,P,P];M.set(y,p*g*P)}const R=new on;R.setAttribute("position",new Ce(w,_)),R.setAttribute("uv",new Ce(S,m)),R.setAttribute("faceIndex",new Ce(M,p)),t.push(R),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ll(s,t,e){const n=new vn(s,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $p(s,t,e){const n=new Float32Array(wi),i=new Z(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$r(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Dl(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$r(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Il(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function $r(){return`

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
	`}function Xp(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===qo||l===jo,u=l===os||l===rs;if(c||u){let h=t.get(r);const d=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new Pl(s)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Pl(s)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",a),h.texture):null}}}return r}function i(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jp(s,t,e,n){const i={},a=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],s.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let S=0,M=w.length;S<M;S+=3){const R=w[S+0],P=w[S+1],T=w[S+2];d.push(R,P,P,T,T,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,M=w.length/3-1;S<M;S+=3){const R=S+0,P=S+1,T=S+2;d.push(R,P,P,T,T,R)}}else return;const m=new(Gc(d)?Yc:jc)(d,1);m.version=_;const p=a.get(h);p&&t.remove(p),a.set(h,m)}function u(h){const d=a.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:r,update:l,getWireframeAttribute:u}}function Yp(s,t,e){let n;function i(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,a,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,a,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Kp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=r*(a/3);break;case s.LINES:e.lines+=r*(a/2);break;case s.LINE_STRIP:e.lines+=r*(a-1);break;case s.LINE_LOOP:e.lines+=r*a;break;case s.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Zp(s,t,e){const n=new WeakMap,i=new ye;function a(o,r,l){const c=o.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(r);if(d===void 0||d.count!==h){let y=function(){b.dispose(),n.delete(r),r.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],w=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let R=r.attributes.position.count*M,P=1;R>t.maxTextureSize&&(P=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*P*4*h),b=new Wc(T,R,P,h);b.type=zn,b.needsUpdate=!0;const x=M*4;for(let I=0;I<h;I++){const V=p[I],H=w[I],z=S[I],U=R*P*4*I;for(let O=0;O<V.count;O++){const B=O*x;g===!0&&(i.fromBufferAttribute(V,O),T[U+B+0]=i.x,T[U+B+1]=i.y,T[U+B+2]=i.z,T[U+B+3]=0),_===!0&&(i.fromBufferAttribute(H,O),T[U+B+4]=i.x,T[U+B+5]=i.y,T[U+B+6]=i.z,T[U+B+7]=0),m===!0&&(i.fromBufferAttribute(z,O),T[U+B+8]=i.x,T[U+B+9]=i.y,T[U+B+10]=i.z,T[U+B+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new te(R,P)},n.set(r,d),r.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Jp(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class nh extends Ve{constructor(t,e,n,i,a,o,r,l,c,u=ns){if(u!==ns&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ns&&(n=Ri),n===void 0&&u===cs&&(n=ls),super(null,i,a,o,r,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ih=new Ve,Ul=new nh(1,1),sh=new Wc,ah=new ku,oh=new Jc,Nl=[],Fl=[],Ol=new Float32Array(16),kl=new Float32Array(9),zl=new Float32Array(4);function gs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Nl[i];if(a===void 0&&(a=new Float32Array(i),Nl[i]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,s[o].toArray(a,r)}return a}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function za(s,t){let e=Fl[t];e===void 0&&(e=new Int32Array(t),Fl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;zl.set(n),s.uniformMatrix2fv(this.addr,!1,zl),Te(e,n)}}function sm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;kl.set(n),s.uniformMatrix3fv(this.addr,!1,kl),Te(e,n)}}function am(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Ol.set(n),s.uniformMatrix4fv(this.addr,!1,Ol),Te(e,n)}}function om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Ul.compareFunction=Hc,a=Ul):a=ih,e.setTexture2D(t||a,i)}function mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ah,i)}function gm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||oh,i)}function _m(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sh,i)}function vm(s){switch(s){case 5126:return Qp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return rm;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function xm(s,t){s.uniform1fv(this.addr,t)}function Mm(s,t){const e=gs(t,this.size,2);s.uniform2fv(this.addr,e)}function ym(s,t){const e=gs(t,this.size,3);s.uniform3fv(this.addr,e)}function bm(s,t){const e=gs(t,this.size,4);s.uniform4fv(this.addr,e)}function Sm(s,t){const e=gs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wm(s,t){const e=gs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Em(s,t){const e=gs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tm(s,t){s.uniform1iv(this.addr,t)}function Am(s,t){s.uniform2iv(this.addr,t)}function Cm(s,t){s.uniform3iv(this.addr,t)}function Rm(s,t){s.uniform4iv(this.addr,t)}function Pm(s,t){s.uniform1uiv(this.addr,t)}function Lm(s,t){s.uniform2uiv(this.addr,t)}function Dm(s,t){s.uniform3uiv(this.addr,t)}function Im(s,t){s.uniform4uiv(this.addr,t)}function Um(s,t,e){const n=this.cache,i=t.length,a=za(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ih,a[o])}function Nm(s,t,e){const n=this.cache,i=t.length,a=za(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ah,a[o])}function Fm(s,t,e){const n=this.cache,i=t.length,a=za(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||oh,a[o])}function Om(s,t,e){const n=this.cache,i=t.length,a=za(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sh,a[o])}function km(s){switch(s){case 5126:return xm;case 35664:return Mm;case 35665:return ym;case 35666:return bm;case 35674:return Sm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}class zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}}class Bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}}class Hm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(t,e[r.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Bl(s,t){s.seq.push(t),s.map[t.id]=t}function Gm(s,t,e){const n=s.name,i=n.length;for(_o.lastIndex=0;;){const a=_o.exec(n),o=_o.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){Bl(e,c===void 0?new zm(r,s,t):new Bm(r,s,t));break}else{let h=e.map[r];h===void 0&&(h=new Hm(r),Bl(e,h)),e=h}}}class wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),o=t.getUniformLocation(e,a.name);Gm(a,o,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Hl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Vm=37297;let Wm=0;function $m(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Gl=new $t;function Xm(s){ie._getMatrix(Gl,ie.workingColorSpace,s);const t=`mat3( ${Gl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Oa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Vl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+$m(s.getShaderSource(t),o)}else return i}function qm(s,t){const e=Xm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jm(s,t){let e;switch(t){case wc:e="Linear";break;case Ec:e="Reinhard";break;case Tc:e="Cineon";break;case Ac:e="ACESFilmic";break;case Cc:e="AgX";break;case Rc:e="Neutral";break;case eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new Z;function Ym(){ie.getLuminanceCoefficients(ua);const s=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Zm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:s.getAttribLocation(t,o),locationSize:r}}return e}function Ls(s){return s!==""}function Wl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sr(s){return s.replace(Qm,e0)}const t0=new Map;function e0(s,t){let e=Zt[t];if(e===void 0){const n=t0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sr(e)}const n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(s){return s.replace(n0,i0)}function i0(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function ql(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function s0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function a0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case os:case rs:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function r0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function l0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function c0(s,t,e,n){const i=s.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=s0(e),c=a0(e),u=o0(e),h=r0(e),d=l0(e),f=Km(e),g=Zm(a),_=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Sr(o),o=Wl(o,e),o=$l(o,e),r=Sr(r),r=Wl(r,e),r=$l(r,e),o=Xl(o),r=Xl(r),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+o,M=w+p+r,R=Hl(i,i.VERTEX_SHADER,S),P=Hl(i,i.FRAGMENT_SHADER,M);i.attachShader(_,R),i.attachShader(_,P),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(I){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),H=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(P).trim();let U=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,P);else{const B=Vl(i,R,"vertex"),W=Vl(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+B+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||z==="")&&(O=!1);O&&(I.diagnostics={runnable:U,programLog:V,vertexShader:{log:H,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(R),i.deleteShader(P),b=new wa(i,_),x=Jm(i,_)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Vm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=P,this}let h0=0;class u0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new d0(t),e.set(t,n)),n}}class d0{constructor(t){this.id=h0++,this.code=t,this.usedTimes=0}}function f0(s,t,e,n,i,a,o){const r=new Xc,l=new u0,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,I,V,H){const z=V.fog,U=H.geometry,O=x.isMeshStandardMaterial?V.environment:null,B=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),W=B&&B.mapping===Fa?B.image.height:null,st=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=nt!==void 0?nt.length:0;let Rt=0;U.morphAttributes.position!==void 0&&(Rt=1),U.morphAttributes.normal!==void 0&&(Rt=2),U.morphAttributes.color!==void 0&&(Rt=3);let Xt,N,ht,yt;if(st){const Yt=En[st];Xt=Yt.vertexShader,N=Yt.fragmentShader}else Xt=x.vertexShader,N=x.fragmentShader,l.update(x),ht=l.getVertexShaderID(x),yt=l.getFragmentShaderID(x);const gt=s.getRenderTarget(),Ft=s.state.buffers.depth.getReversed(),Bt=H.isInstancedMesh===!0,Vt=H.isBatchedMesh===!0,se=!!x.map,Jt=!!x.matcap,L=!!B,k=!!x.aoMap,ne=!!x.lightMap,kt=!!x.bumpMap,Wt=!!x.normalMap,At=!!x.displacementMap,ee=!!x.emissiveMap,Ct=!!x.metalnessMap,D=!!x.roughnessMap,E=x.anisotropy>0,q=x.clearcoat>0,et=x.dispersion>0,ot=x.iridescence>0,tt=x.sheen>0,Lt=x.transmission>0,G=E&&!!x.anisotropyMap,Tt=q&&!!x.clearcoatMap,St=q&&!!x.clearcoatNormalMap,at=q&&!!x.clearcoatRoughnessMap,rt=ot&&!!x.iridescenceMap,Pt=ot&&!!x.iridescenceThicknessMap,Ut=tt&&!!x.sheenColorMap,_t=tt&&!!x.sheenRoughnessMap,zt=!!x.specularMap,mt=!!x.specularColorMap,ct=!!x.specularIntensityMap,F=Lt&&!!x.transmissionMap,ut=Lt&&!!x.thicknessMap,Q=!!x.gradientMap,it=!!x.alphaMap,ft=x.alphaTest>0,Mt=!!x.alphaHash,Ht=!!x.extensions;let re=Gn;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(re=s.toneMapping);const ge={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:N,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&H._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&H.instanceColor!==null,instancingMorph:Bt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:fs,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:Jt,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:ne,bumpMap:kt,normalMap:Wt,displacementMap:d&&At,emissiveMap:ee,normalMapObjectSpace:Wt&&x.normalMapType===ou,normalMapTangentSpace:Wt&&x.normalMapType===au,metalnessMap:Ct,roughnessMap:D,anisotropy:E,anisotropyMap:G,clearcoat:q,clearcoatMap:Tt,clearcoatNormalMap:St,clearcoatRoughnessMap:at,dispersion:et,iridescence:ot,iridescenceMap:rt,iridescenceThicknessMap:Pt,sheen:tt,sheenColorMap:Ut,sheenRoughnessMap:_t,specularMap:zt,specularColorMap:mt,specularIntensityMap:ct,transmission:Lt,transmissionMap:F,thicknessMap:ut,gradientMap:Q,opaque:x.transparent===!1&&x.blending===es&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:ft,alphaHash:Mt,combine:x.combine,mapUv:se&&_(x.map.channel),aoMapUv:k&&_(x.aoMap.channel),lightMapUv:ne&&_(x.lightMap.channel),bumpMapUv:kt&&_(x.bumpMap.channel),normalMapUv:Wt&&_(x.normalMap.channel),displacementMapUv:At&&_(x.displacementMap.channel),emissiveMapUv:ee&&_(x.emissiveMap.channel),metalnessMapUv:Ct&&_(x.metalnessMap.channel),roughnessMapUv:D&&_(x.roughnessMap.channel),anisotropyMapUv:G&&_(x.anisotropyMap.channel),clearcoatMapUv:Tt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:St&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(x.sheenRoughnessMap.channel),specularMapUv:zt&&_(x.specularMap.channel),specularColorMapUv:mt&&_(x.specularColorMap.channel),specularIntensityMapUv:ct&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:ut&&_(x.thicknessMap.channel),alphaMapUv:it&&_(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Wt||E),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!U.attributes.uv&&(se||it),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ft,skinning:H.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:ee&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===On,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(w(y,x),S(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function w(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),x.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),x.push(r.mask)}function M(x){const y=g[x.type];let I;if(y){const V=En[y];I=ks.clone(V.uniforms)}else I=x.uniforms;return I}function R(x,y){let I;for(let V=0,H=u.length;V<H;V++){const z=u[V];if(z.cacheKey===y){I=z,++I.usedTimes;break}}return I===void 0&&(I=new c0(s,y,x,a),u.push(I)),I}function P(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function T(x){l.remove(x)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:P,releaseShaderCache:T,programs:u,dispose:b}}function p0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let r=s.get(o);return r===void 0&&(r={},s.set(o,r)),r}function n(o){s.delete(o)}function i(o,r,l){s.get(o)[r]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function m0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function jl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yl(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function r(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||m0),n.length>1&&n.sort(d||jl),i.length>1&&i.sort(d||jl)}function u(){for(let h=t,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:u,sort:c}}function g0(){let s=new WeakMap;function t(n,i){const a=s.get(n);let o;return a===void 0?(o=new Yl,s.set(n,[o])):i>=a.length?(o=new Yl,a.push(o)):o=a[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new jt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[t.id]=e,e}}}function v0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let x0=0;function M0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function y0(s){const t=new _0,e=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const i=new Z,a=new xe,o=new xe;function r(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,S=0,M=0,R=0,P=0,T=0;c.sort(M0);for(let x=0,y=c.length;x<y;x++){const I=c[x],V=I.color,H=I.intensity,z=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=V.r*H,h+=V.g*H,d+=V.b*H;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],H);T++}else if(I.isDirectionalLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=I.shadow.matrix,w++}n.directional[f]=O,f++}else if(I.isSpotLight){const O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(V).multiplyScalar(H),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[_]=O;const B=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,B.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=B.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=U,M++}_++}else if(I.isRectAreaLight){const O=t.get(I);O.color.copy(V).multiplyScalar(H),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=O,g++}else if(I.isHemisphereLight){const O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(H),O.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==w||b.numPointShadows!==S||b.numSpotShadows!==M||b.numSpotMaps!==R||b.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+R-P,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,b.directionalLength=f,b.pointLength=g,b.spotLength=_,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=w,b.numPointShadows=S,b.numSpotShadows=M,b.numSpotMaps=R,b.numLightProbes=T,n.version=x0++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),a.copy(S.matrixWorld),a.premultiply(m),o.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:n}}function Kl(s){const t=new y0(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function r(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function b0(s){let t=new WeakMap;function e(i,a=0){const o=t.get(i);let r;return o===void 0?(r=new Kl(s),t.set(i,[r])):a>=o.length?(r=new Kl(s),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class S0 extends Hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class w0 extends Hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function A0(s,t,e){let n=new Qc;const i=new te,a=new te,o=new ye,r=new S0({depthPacking:su}),l=new w0,c={},u=e.maxTextureSize,h={[hi]:$e,[$e]:hi,[On]:On},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:E0,fragmentShader:T0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new on;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new gn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let p=this.type;this.render=function(P,T,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const x=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Hn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const H=p!==Nn&&this.type===Nn,z=p===Nn&&this.type!==Nn;for(let U=0,O=P.length;U<O;U++){const B=P[U],W=B.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const st=W.getFrameExtents();if(i.multiply(st),a.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/st.x),i.x=a.x*st.x,W.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/st.y),i.y=a.y*st.y,W.mapSize.y=a.y)),W.map===null||H===!0||z===!0){const lt=this.type!==Nn?{minFilter:_n,magFilter:_n}:{};W.map!==null&&W.map.dispose(),W.map=new vn(i.x,i.y,lt),W.map.texture.name=B.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const nt=W.getViewportCount();for(let lt=0;lt<nt;lt++){const Rt=W.getViewport(lt);o.set(a.x*Rt.x,a.y*Rt.y,a.x*Rt.z,a.y*Rt.w),V.viewport(o),W.updateMatrices(B,lt),n=W.getFrustum(),M(T,b,W.camera,B,this.type)}W.isPointLightShadow!==!0&&this.type===Nn&&w(W,b),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(x,y,I)};function w(P,T){const b=t.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new vn(i.x,i.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(T,null,b,d,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(T,null,b,f,_,null)}function S(P,T,b,x){let y=null;const I=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)y=I;else if(y=b.isPointLight===!0?l:r,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const V=y.uuid,H=T.uuid;let z=c[V];z===void 0&&(z={},c[V]=z);let U=z[H];U===void 0&&(U=y.clone(),z[H]=U,T.addEventListener("dispose",R)),y=U}if(y.visible=T.visible,y.wireframe=T.wireframe,x===Nn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=s.properties.get(y);V.light=b}return y}function M(P,T,b,x,y){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Nn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);const H=t.update(P),z=P.material;if(Array.isArray(z)){const U=H.groups;for(let O=0,B=U.length;O<B;O++){const W=U[O],st=z[W.materialIndex];if(st&&st.visible){const nt=S(P,st,x,y);P.onBeforeShadow(s,P,T,b,H,nt,W),s.renderBufferDirect(b,null,H,nt,P,W),P.onAfterShadow(s,P,T,b,H,nt,W)}}}else if(z.visible){const U=S(P,z,x,y);P.onBeforeShadow(s,P,T,b,H,U,null),s.renderBufferDirect(b,null,H,U,P,null),P.onAfterShadow(s,P,T,b,H,U,null)}}const V=P.children;for(let H=0,z=V.length;H<z;H++)M(V[H],T,b,x,y)}function R(P){P.target.removeEventListener("dispose",R);for(const b in c){const x=c[b],y=P.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const C0={[Bo]:Ho,[Go]:$o,[Vo]:Xo,[as]:Wo,[Ho]:Bo,[$o]:Go,[Xo]:Vo,[Wo]:as};function R0(s,t){function e(){let F=!1;const ut=new ye;let Q=null;const it=new ye(0,0,0,0);return{setMask:function(ft){Q!==ft&&!F&&(s.colorMask(ft,ft,ft,ft),Q=ft)},setLocked:function(ft){F=ft},setClear:function(ft,Mt,Ht,re,ge){ge===!0&&(ft*=re,Mt*=re,Ht*=re),ut.set(ft,Mt,Ht,re),it.equals(ut)===!1&&(s.clearColor(ft,Mt,Ht,re),it.copy(ut))},reset:function(){F=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,Q=null,it=null,ft=null;return{setReversed:function(Mt){if(ut!==Mt){const Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const re=ft;ft=null,this.setClear(re)}ut=Mt},getReversed:function(){return ut},setTest:function(Mt){Mt?gt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!F&&(s.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(ut&&(Mt=C0[Mt]),it!==Mt){switch(Mt){case Bo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){ft!==Mt&&(ut&&(Mt=1-Mt),s.clearDepth(Mt),ft=Mt)},reset:function(){F=!1,Q=null,it=null,ft=null,ut=!1}}}function i(){let F=!1,ut=null,Q=null,it=null,ft=null,Mt=null,Ht=null,re=null,ge=null;return{setTest:function(Yt){F||(Yt?gt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Yt){ut!==Yt&&!F&&(s.stencilMask(Yt),ut=Yt)},setFunc:function(Yt,_e,Oe){(Q!==Yt||it!==_e||ft!==Oe)&&(s.stencilFunc(Yt,_e,Oe),Q=Yt,it=_e,ft=Oe)},setOp:function(Yt,_e,Oe){(Mt!==Yt||Ht!==_e||re!==Oe)&&(s.stencilOp(Yt,_e,Oe),Mt=Yt,Ht=_e,re=Oe)},setLocked:function(Yt){F=Yt},setClear:function(Yt){ge!==Yt&&(s.clearStencil(Yt),ge=Yt)},reset:function(){F=!1,ut=null,Q=null,it=null,ft=null,Mt=null,Ht=null,re=null,ge=null}}}const a=new e,o=new n,r=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,M=null,R=null,P=null,T=new jt(0,0,0),b=0,x=!1,y=null,I=null,V=null,H=null,z=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=B>=1):W.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=B>=2);let st=null,nt={};const lt=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Xt=new ye().fromArray(lt),N=new ye().fromArray(Rt);function ht(F,ut,Q,it){const ft=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(F,Mt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<Q;Ht++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(ut+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return Mt}const yt={};yt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),gt(s.DEPTH_TEST),o.setFunc(as),kt(!1),Wt(tl),gt(s.CULL_FACE),k(Hn);function gt(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Ft(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function Bt(F,ut){return h[F]!==ut?(s.bindFramebuffer(F,ut),h[F]=ut,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Vt(F,ut){let Q=f,it=!1;if(F){Q=d.get(ut),Q===void 0&&(Q=[],d.set(ut,Q));const ft=F.textures;if(Q.length!==ft.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Ht=ft.length;Mt<Ht;Mt++)Q[Mt]=s.COLOR_ATTACHMENT0+Mt;Q.length=ft.length,it=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,it=!0);it&&s.drawBuffers(Q)}function se(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const Jt={[ri]:s.FUNC_ADD,[Oh]:s.FUNC_SUBTRACT,[kh]:s.FUNC_REVERSE_SUBTRACT};Jt[zh]=s.MIN,Jt[Bh]=s.MAX;const L={[Hh]:s.ZERO,[Ns]:s.ONE,[Gh]:s.SRC_COLOR,[ko]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Vh]:s.ONE_MINUS_SRC_COLOR,[zo]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[$h]:s.ONE_MINUS_DST_ALPHA,[Yh]:s.CONSTANT_COLOR,[Kh]:s.ONE_MINUS_CONSTANT_COLOR,[Zh]:s.CONSTANT_ALPHA,[Jh]:s.ONE_MINUS_CONSTANT_ALPHA};function k(F,ut,Q,it,ft,Mt,Ht,re,ge,Yt){if(F===Hn){_===!0&&(Ft(s.BLEND),_=!1);return}if(_===!1&&(gt(s.BLEND),_=!0),F!==Nr){if(F!==m||Yt!==x){if((p!==ri||M!==ri)&&(s.blendEquation(s.FUNC_ADD),p=ri,M=ri),Yt)switch(F){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFunc(s.ONE,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,S=null,R=null,P=null,T.set(0,0,0),b=0,m=F,x=Yt}return}ft=ft||ut,Mt=Mt||Q,Ht=Ht||it,(ut!==p||ft!==M)&&(s.blendEquationSeparate(Jt[ut],Jt[ft]),p=ut,M=ft),(Q!==w||it!==S||Mt!==R||Ht!==P)&&(s.blendFuncSeparate(L[Q],L[it],L[Mt],L[Ht]),w=Q,S=it,R=Mt,P=Ht),(re.equals(T)===!1||ge!==b)&&(s.blendColor(re.r,re.g,re.b,ge),T.copy(re),b=ge),m=F,x=!1}function ne(F,ut){F.side===On?Ft(s.CULL_FACE):gt(s.CULL_FACE);let Q=F.side===$e;ut&&(Q=!Q),kt(Q),F.blending===es&&F.transparent===!1?k(Hn):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),a.setMask(F.colorWrite);const it=F.stencilWrite;r.setTest(it),it&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function kt(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function Wt(F){F!==Uh?(gt(s.CULL_FACE),F!==I&&(F===tl?s.cullFace(s.BACK):F===Nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),I=F}function At(F){F!==V&&(O&&s.lineWidth(F),V=F)}function ee(F,ut,Q){F?(gt(s.POLYGON_OFFSET_FILL),(H!==ut||z!==Q)&&(s.polygonOffset(ut,Q),H=ut,z=Q)):Ft(s.POLYGON_OFFSET_FILL)}function Ct(F){F?gt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function D(F){F===void 0&&(F=s.TEXTURE0+U-1),st!==F&&(s.activeTexture(F),st=F)}function E(F,ut,Q){Q===void 0&&(st===null?Q=s.TEXTURE0+U-1:Q=st);let it=nt[Q];it===void 0&&(it={type:void 0,texture:void 0},nt[Q]=it),(it.type!==F||it.texture!==ut)&&(st!==Q&&(s.activeTexture(Q),st=Q),s.bindTexture(F,ut||yt[F]),it.type=F,it.texture=ut)}function q(){const F=nt[st];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Xt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function _t(F){N.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),N.copy(F))}function zt(F,ut){let Q=c.get(ut);Q===void 0&&(Q=new WeakMap,c.set(ut,Q));let it=Q.get(F);it===void 0&&(it=s.getUniformBlockIndex(ut,F.name),Q.set(F,it))}function mt(F,ut){const it=c.get(ut).get(F);l.get(ut)!==it&&(s.uniformBlockBinding(ut,it,F.__bindingPointIndex),l.set(ut,it))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},st=null,nt={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,M=null,R=null,P=null,T=new jt(0,0,0),b=0,x=!1,y=null,I=null,V=null,H=null,z=null,Xt.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:gt,disable:Ft,bindFramebuffer:Bt,drawBuffers:Vt,useProgram:se,setBlending:k,setMaterial:ne,setFlipSided:kt,setCullFace:Wt,setLineWidth:At,setPolygonOffset:ee,setScissorTest:Ct,activeTexture:D,bindTexture:E,unbindTexture:q,compressedTexImage2D:et,compressedTexImage3D:ot,texImage2D:rt,texImage3D:Pt,updateUBOMapping:zt,uniformBlockBinding:mt,texStorage2D:St,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:G,compressedTexSubImage3D:Tt,scissor:Ut,viewport:_t,reset:ct}}function Zl(s,t,e,n){const i=P0(n);switch(e){case Uc:return s*t;case Fc:return s*t;case Oc:return s*t*2;case kc:return s*t/i.components*i.byteLength;case zr:return s*t/i.components*i.byteLength;case zc:return s*t*2/i.components*i.byteLength;case Br:return s*t*2/i.components*i.byteLength;case Nc:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case Hr:return s*t*4/i.components*i.byteLength;case xa:case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:case tr:return Math.max(s,16)*Math.max(t,8)/4;case Zo:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case er:case nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ar:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case or:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case lr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case cr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ur:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _r:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sa:case vr:case xr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bc:case Mr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yr:case br:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P0(s){switch(s){case Xn:case Lc:return{byteLength:1,components:1};case Fs:case Dc:case Vn:return{byteLength:2,components:1};case Or:case kr:return{byteLength:2,components:4};case Ri:case Fr:case zn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function L0(s,t,e,n,i,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return f?new OffscreenCanvas(D,E):Ua("canvas")}function _(D,E,q){let et=1;const ot=Ct(D);if((ot.width>q||ot.height>q)&&(et=q/Math.max(ot.width,ot.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const tt=Math.floor(et*ot.width),Lt=Math.floor(et*ot.height);h===void 0&&(h=g(tt,Lt));const G=E?g(tt,Lt):h;return G.width=tt,G.height=Lt,G.getContext("2d").drawImage(D,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Lt+")."),G}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,E,q,et,ot=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let tt=E;if(E===s.RED&&(q===s.FLOAT&&(tt=s.R32F),q===s.HALF_FLOAT&&(tt=s.R16F),q===s.UNSIGNED_BYTE&&(tt=s.R8)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.R8UI),q===s.UNSIGNED_SHORT&&(tt=s.R16UI),q===s.UNSIGNED_INT&&(tt=s.R32UI),q===s.BYTE&&(tt=s.R8I),q===s.SHORT&&(tt=s.R16I),q===s.INT&&(tt=s.R32I)),E===s.RG&&(q===s.FLOAT&&(tt=s.RG32F),q===s.HALF_FLOAT&&(tt=s.RG16F),q===s.UNSIGNED_BYTE&&(tt=s.RG8)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RG8UI),q===s.UNSIGNED_SHORT&&(tt=s.RG16UI),q===s.UNSIGNED_INT&&(tt=s.RG32UI),q===s.BYTE&&(tt=s.RG8I),q===s.SHORT&&(tt=s.RG16I),q===s.INT&&(tt=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),q===s.UNSIGNED_INT&&(tt=s.RGB32UI),q===s.BYTE&&(tt=s.RGB8I),q===s.SHORT&&(tt=s.RGB16I),q===s.INT&&(tt=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),q===s.UNSIGNED_INT&&(tt=s.RGBA32UI),q===s.BYTE&&(tt=s.RGBA8I),q===s.SHORT&&(tt=s.RGBA16I),q===s.INT&&(tt=s.RGBA32I)),E===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),E===s.RGBA){const Lt=ot?Oa:ie.getTransfer(et);q===s.FLOAT&&(tt=s.RGBA32F),q===s.HALF_FLOAT&&(tt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(tt=Lt===le?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(D,E){let q;return D?E===null||E===Ri||E===ls?q=s.DEPTH24_STENCIL8:E===zn?q=s.DEPTH32F_STENCIL8:E===Fs&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===ls?q=s.DEPTH_COMPONENT24:E===zn?q=s.DEPTH_COMPONENT32F:E===Fs&&(q=s.DEPTH_COMPONENT16),q}function R(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==_n&&D.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){const E=D.target;E.removeEventListener("dispose",P),b(E),E.isVideoTexture&&u.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),y(E)}function b(D){const E=n.get(D);if(E.__webglInit===void 0)return;const q=D.source,et=d.get(q);if(et){const ot=et[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&x(D),Object.keys(et).length===0&&d.delete(q)}n.remove(D)}function x(D){const E=n.get(D);s.deleteTexture(E.__webglTexture);const q=D.source,et=d.get(q);delete et[E.__cacheKey],o.memory.textures--}function y(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ot=0;ot<E.__webglFramebuffer[et].length;ot++)s.deleteFramebuffer(E.__webglFramebuffer[et][ot]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=D.textures;for(let et=0,ot=q.length;et<ot;et++){const tt=n.get(q[et]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(q[et])}n.remove(D)}let I=0;function V(){I=0}function H(){const D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function z(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function U(D,E){const q=n.get(D);if(D.isVideoTexture&&At(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(q,D,E);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function O(D,E){const q=n.get(D);if(D.version>0&&q.__version!==D.version){N(q,D,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function B(D,E){const q=n.get(D);if(D.version>0&&q.__version!==D.version){N(q,D,E);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function W(D,E){const q=n.get(D);if(D.version>0&&q.__version!==D.version){ht(q,D,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}const st={[Yo]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[Ko]:s.MIRRORED_REPEAT},nt={[_n]:s.NEAREST,[nu]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[Wa]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},lt={[ru]:s.NEVER,[fu]:s.ALWAYS,[lu]:s.LESS,[Hc]:s.LEQUAL,[cu]:s.EQUAL,[du]:s.GEQUAL,[hu]:s.GREATER,[uu]:s.NOTEQUAL};function Rt(D,E){if(E.type===zn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===pn||E.magFilter===Wa||E.magFilter===$s||E.magFilter===li||E.minFilter===pn||E.minFilter===Wa||E.minFilter===$s||E.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,st[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,st[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,st[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,nt[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==$s&&E.minFilter!==li||E.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P));const et=E.source;let ot=d.get(et);ot===void 0&&(ot={},d.set(et,ot));const tt=z(E);if(tt!==D.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[tt].usedTimes++;const Lt=ot[D.__cacheKey];Lt!==void 0&&(ot[D.__cacheKey].usedTimes--,Lt.usedTimes===0&&x(E)),D.__cacheKey=tt,D.__webglTexture=ot[tt].texture}return q}function N(D,E,q){let et=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=s.TEXTURE_3D);const ot=Xt(D,E),tt=E.source;e.bindTexture(et,D.__webglTexture,s.TEXTURE0+q);const Lt=n.get(tt);if(tt.version!==Lt.__version||ot===!0){e.activeTexture(s.TEXTURE0+q);const G=ie.getPrimaries(ie.workingColorSpace),Tt=E.colorSpace===kn?null:ie.getPrimaries(E.colorSpace),St=E.colorSpace===kn||G===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let at=_(E.image,!1,i.maxTextureSize);at=ee(E,at);const rt=a.convert(E.format,E.colorSpace),Pt=a.convert(E.type);let Ut=S(E.internalFormat,rt,Pt,E.colorSpace,E.isVideoTexture);Rt(et,E);let _t;const zt=E.mipmaps,mt=E.isVideoTexture!==!0,ct=Lt.__version===void 0||ot===!0,F=tt.dataReady,ut=R(E,at);if(E.isDepthTexture)Ut=M(E.format===cs,E.type),ct&&(mt?e.texStorage2D(s.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ut,at.width,at.height,0,rt,Pt,null));else if(E.isDataTexture)if(zt.length>0){mt&&ct&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,zt[0].width,zt[0].height);for(let Q=0,it=zt.length;Q<it;Q++)_t=zt[Q],mt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,rt,Pt,_t.data):e.texImage2D(s.TEXTURE_2D,Q,Ut,_t.width,_t.height,0,rt,Pt,_t.data);E.generateMipmaps=!1}else mt?(ct&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,at.width,at.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,rt,Pt,at.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,at.width,at.height,0,rt,Pt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,zt[0].width,zt[0].height,at.depth);for(let Q=0,it=zt.length;Q<it;Q++)if(_t=zt[Q],E.format!==mn)if(rt!==null)if(mt){if(F)if(E.layerUpdates.size>0){const ft=Zl(_t.width,_t.height,E.format,E.type);for(const Mt of E.layerUpdates){const Ht=_t.data.subarray(Mt*ft/_t.data.BYTES_PER_ELEMENT,(Mt+1)*ft/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Mt,_t.width,_t.height,1,rt,Ht)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,_t.width,_t.height,at.depth,rt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ut,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,_t.width,_t.height,at.depth,rt,Pt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ut,_t.width,_t.height,at.depth,0,rt,Pt,_t.data)}else{mt&&ct&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,zt[0].width,zt[0].height);for(let Q=0,it=zt.length;Q<it;Q++)_t=zt[Q],E.format!==mn?rt!==null?mt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,rt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,_t.width,_t.height,rt,Pt,_t.data):e.texImage2D(s.TEXTURE_2D,Q,Ut,_t.width,_t.height,0,rt,Pt,_t.data)}else if(E.isDataArrayTexture)if(mt){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,at.width,at.height,at.depth),F)if(E.layerUpdates.size>0){const Q=Zl(at.width,at.height,E.format,E.type);for(const it of E.layerUpdates){const ft=at.data.subarray(it*Q/at.data.BYTES_PER_ELEMENT,(it+1)*Q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,at.width,at.height,1,rt,Pt,ft)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,rt,Pt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,rt,Pt,at.data);else if(E.isData3DTexture)mt?(ct&&e.texStorage3D(s.TEXTURE_3D,ut,Ut,at.width,at.height,at.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,rt,Pt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,rt,Pt,at.data);else if(E.isFramebufferTexture){if(ct)if(mt)e.texStorage2D(s.TEXTURE_2D,ut,Ut,at.width,at.height);else{let Q=at.width,it=at.height;for(let ft=0;ft<ut;ft++)e.texImage2D(s.TEXTURE_2D,ft,Ut,Q,it,0,rt,Pt,null),Q>>=1,it>>=1}}else if(zt.length>0){if(mt&&ct){const Q=Ct(zt[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ut,Q.width,Q.height)}for(let Q=0,it=zt.length;Q<it;Q++)_t=zt[Q],mt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,rt,Pt,_t):e.texImage2D(s.TEXTURE_2D,Q,Ut,rt,Pt,_t);E.generateMipmaps=!1}else if(mt){if(ct){const Q=Ct(at);e.texStorage2D(s.TEXTURE_2D,ut,Ut,Q.width,Q.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,Pt,at)}else e.texImage2D(s.TEXTURE_2D,0,Ut,rt,Pt,at);m(E)&&p(et),Lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ht(D,E,q){if(E.image.length!==6)return;const et=Xt(D,E),ot=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+q);const tt=n.get(ot);if(ot.version!==tt.__version||et===!0){e.activeTexture(s.TEXTURE0+q);const Lt=ie.getPrimaries(ie.workingColorSpace),G=E.colorSpace===kn?null:ie.getPrimaries(E.colorSpace),Tt=E.colorSpace===kn||Lt===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const St=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,rt=[];for(let it=0;it<6;it++)!St&&!at?rt[it]=_(E.image[it],!0,i.maxCubemapSize):rt[it]=at?E.image[it].image:E.image[it],rt[it]=ee(E,rt[it]);const Pt=rt[0],Ut=a.convert(E.format,E.colorSpace),_t=a.convert(E.type),zt=S(E.internalFormat,Ut,_t,E.colorSpace),mt=E.isVideoTexture!==!0,ct=tt.__version===void 0||et===!0,F=ot.dataReady;let ut=R(E,Pt);Rt(s.TEXTURE_CUBE_MAP,E);let Q;if(St){mt&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,zt,Pt.width,Pt.height);for(let it=0;it<6;it++){Q=rt[it].mipmaps;for(let ft=0;ft<Q.length;ft++){const Mt=Q[ft];E.format!==mn?Ut!==null?mt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft,0,0,Mt.width,Mt.height,Ut,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft,0,0,Mt.width,Mt.height,Ut,_t,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft,zt,Mt.width,Mt.height,0,Ut,_t,Mt.data)}}}else{if(Q=E.mipmaps,mt&&ct){Q.length>0&&ut++;const it=Ct(rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,zt,it.width,it.height)}for(let it=0;it<6;it++)if(at){mt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,rt[it].width,rt[it].height,Ut,_t,rt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,rt[it].width,rt[it].height,0,Ut,_t,rt[it].data);for(let ft=0;ft<Q.length;ft++){const Ht=Q[ft].image[it].image;mt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft+1,0,0,Ht.width,Ht.height,Ut,_t,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft+1,zt,Ht.width,Ht.height,0,Ut,_t,Ht.data)}}else{mt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,_t,rt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,Ut,_t,rt[it]);for(let ft=0;ft<Q.length;ft++){const Mt=Q[ft];mt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft+1,0,0,Ut,_t,Mt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ft+1,zt,Ut,_t,Mt.image[it])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),tt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function yt(D,E,q,et,ot,tt){const Lt=a.convert(q.format,q.colorSpace),G=a.convert(q.type),Tt=S(q.internalFormat,Lt,G,q.colorSpace),St=n.get(E),at=n.get(q);if(at.__renderTarget=E,!St.__hasExternalTextures){const rt=Math.max(1,E.width>>tt),Pt=Math.max(1,E.height>>tt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Tt,rt,Pt,E.depth,0,Lt,G,null):e.texImage2D(ot,tt,Tt,rt,Pt,0,Lt,G,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Wt(E)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ot,at.__webglTexture,0,kt(E)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ot,at.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(D,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){const et=E.depthTexture,ot=et&&et.isDepthTexture?et.type:null,tt=M(E.stencilBuffer,ot),Lt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=kt(E);Wt(E)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,tt,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,G,tt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,tt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,D)}else{const et=E.textures;for(let ot=0;ot<et.length;ot++){const tt=et[ot],Lt=a.convert(tt.format,tt.colorSpace),G=a.convert(tt.type),Tt=S(tt.internalFormat,Lt,G,tt.colorSpace),St=kt(E);q&&Wt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,Tt,E.width,E.height):Wt(E)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,Tt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);const ot=et.__webglTexture,tt=kt(E);if(E.depthTexture.format===ns)Wt(E)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(E.depthTexture.format===cs)Wt(E)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Bt(D){const E=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",ot)};et.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=et}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ft(E.__webglFramebuffer,D)}else if(q){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=s.createRenderbuffer(),gt(E.__webglDepthbuffer[et],D,!1);else{const ot=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),gt(E.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(D,E,q){const et=n.get(D);E!==void 0&&yt(et.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Bt(D)}function se(D){const E=D.texture,q=n.get(D),et=n.get(E);D.addEventListener("dispose",T);const ot=D.textures,tt=D.isWebGLCubeRenderTarget===!0,Lt=ot.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=E.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[G]=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)q.__webglFramebuffer[G][Tt]=s.createFramebuffer()}else q.__webglFramebuffer[G]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)q.__webglFramebuffer[G]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let G=0,Tt=ot.length;G<Tt;G++){const St=n.get(ot[G]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Wt(D)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let G=0;G<ot.length;G++){const Tt=ot[G];q.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[G]);const St=a.convert(Tt.format,Tt.colorSpace),at=a.convert(Tt.type),rt=S(Tt.internalFormat,St,at,Tt.colorSpace,D.isXRRenderTarget===!0),Pt=kt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,rt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,q.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)yt(q.__webglFramebuffer[G][Tt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt);else yt(q.__webglFramebuffer[G],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let G=0,Tt=ot.length;G<Tt;G++){const St=ot[G],at=n.get(St);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),Rt(s.TEXTURE_2D,St),yt(q.__webglFramebuffer,D,St,s.COLOR_ATTACHMENT0+G,s.TEXTURE_2D,0),m(St)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let G=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,et.__webglTexture),Rt(G,E),E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)yt(q.__webglFramebuffer[Tt],D,E,s.COLOR_ATTACHMENT0,G,Tt);else yt(q.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,G,0);m(E)&&p(G),e.unbindTexture()}D.depthBuffer&&Bt(D)}function Jt(D){const E=D.textures;for(let q=0,et=E.length;q<et;q++){const ot=E[q];if(m(ot)){const tt=w(D),Lt=n.get(ot).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}const L=[],k=[];function ne(D){if(D.samples>0){if(Wt(D)===!1){const E=D.textures,q=D.width,et=D.height;let ot=s.COLOR_BUFFER_BIT;const tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(D),G=E.length>1;if(G)for(let Tt=0;Tt<E.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Tt=0;Tt<E.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const St=n.get(E[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,q,et,0,0,q,et,ot,s.NEAREST),l===!0&&(L.length=0,k.length=0,L.push(s.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(L.push(tt),k.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let Tt=0;Tt<E.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const St=n.get(E[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function kt(D){return Math.min(i.maxSamples,D.samples)}function Wt(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(D){const E=o.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function ee(D,E){const q=D.colorSpace,et=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==fs&&q!==kn&&(ie.getTransfer(q)===le?(et!==mn||ot!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=W,this.rebindTextures=Vt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Wt}function D0(s,t){function e(n,i=kn){let a;const o=ie.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Or)return s.UNSIGNED_SHORT_4_4_4_4;if(n===kr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return s.BYTE;if(n===Dc)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===Fr)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===Uc)return s.ALPHA;if(n===Nc)return s.RGB;if(n===mn)return s.RGBA;if(n===Fc)return s.LUMINANCE;if(n===Oc)return s.LUMINANCE_ALPHA;if(n===ns)return s.DEPTH_COMPONENT;if(n===cs)return s.DEPTH_STENCIL;if(n===kc)return s.RED;if(n===zr)return s.RED_INTEGER;if(n===zc)return s.RG;if(n===Br)return s.RG_INTEGER;if(n===Hr)return s.RGBA_INTEGER;if(n===xa||n===Ma||n===ya||n===ba)if(o===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===Qo||n===tr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===er||n===nr||n===ir)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===er||n===nr)return o===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ir)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sr||n===ar||n===or||n===rr||n===lr||n===cr||n===hr||n===ur||n===dr||n===fr||n===pr||n===mr||n===gr||n===_r)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===sr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ar)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===or)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ur)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_r)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===vr||n===xr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Sa)return o===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Mr||n===yr||n===br)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Sa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Mr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===br)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class I0 extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ds extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U0={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ds;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`;class O0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Re({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k0 extends ps{constructor(t,e){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=new O0,m=e.getContextAttributes();let p=null,w=null;const S=[],M=[],R=new te;let P=null;const T=new sn;T.viewport=new ye;const b=new sn;b.viewport=new ye;const x=[T,b],y=new I0;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ht=S[N];return ht===void 0&&(ht=new vo,S[N]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(N){let ht=S[N];return ht===void 0&&(ht=new vo,S[N]=ht),ht.getGripSpace()},this.getHand=function(N){let ht=S[N];return ht===void 0&&(ht=new vo,S[N]=ht),ht.getHandSpace()};function H(N){const ht=M.indexOf(N.inputSource);if(ht===-1)return;const yt=S[ht];yt!==void 0&&(yt.update(N.inputSource,N.frame,c||o),yt.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",U);for(let N=0;N<S.length;N++){const ht=M[N];ht!==null&&(M[N]=null,S[N].disconnect(ht))}I=null,V=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,i=null,w=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new vn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,yt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?cs:ns,yt=m.stencil?ls:Ri);const Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new vn(d.textureWidth,d.textureHeight,{format:mn,type:Xn,depthTexture:new nh(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(N){for(let ht=0;ht<N.removed.length;ht++){const yt=N.removed[ht],gt=M.indexOf(yt);gt>=0&&(M[gt]=null,S[gt].disconnect(yt))}for(let ht=0;ht<N.added.length;ht++){const yt=N.added[ht];let gt=M.indexOf(yt);if(gt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=M.length){M.push(yt),gt=Bt;break}else if(M[Bt]===null){M[Bt]=yt,gt=Bt;break}if(gt===-1)break}const Ft=S[gt];Ft&&Ft.connect(yt)}}const O=new Z,B=new Z;function W(N,ht,yt){O.setFromMatrixPosition(ht.matrixWorld),B.setFromMatrixPosition(yt.matrixWorld);const gt=O.distanceTo(B),Ft=ht.projectionMatrix.elements,Bt=yt.projectionMatrix.elements,Vt=Ft[14]/(Ft[10]-1),se=Ft[14]/(Ft[10]+1),Jt=(Ft[9]+1)/Ft[5],L=(Ft[9]-1)/Ft[5],k=(Ft[8]-1)/Ft[0],ne=(Bt[8]+1)/Bt[0],kt=Vt*k,Wt=Vt*ne,At=gt/(-k+ne),ee=At*-k;if(ht.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ee),N.translateZ(At),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Ft[10]===-1)N.projectionMatrix.copy(ht.projectionMatrix),N.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Ct=Vt+At,D=se+At,E=kt-ee,q=Wt+(gt-ee),et=Jt*se/D*Ct,ot=L*se/D*Ct;N.projectionMatrix.makePerspective(E,q,et,ot,Ct,D),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function st(N,ht){ht===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ht.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let ht=N.near,yt=N.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=b.near=T.near=ht,y.far=b.far=T.far=yt,(I!==y.near||V!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,V=y.far),T.layers.mask=N.layers.mask|2,b.layers.mask=N.layers.mask|4,y.layers.mask=T.layers.mask|b.layers.mask;const gt=N.parent,Ft=y.cameras;st(y,gt);for(let Bt=0;Bt<Ft.length;Bt++)st(Ft[Bt],gt);Ft.length===2?W(y,T,b):y.projectionMatrix.copy(T.projectionMatrix),nt(N,y,gt)};function nt(N,ht,yt){yt===null?N.matrix.copy(ht.matrixWorld):(N.matrix.copy(yt.matrixWorld),N.matrix.invert(),N.matrix.multiply(ht.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ht.projectionMatrix),N.projectionMatrixInverse.copy(ht.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Os*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let lt=null;function Rt(N,ht){if(u=ht.getViewerPose(c||o),g=ht,u!==null){const yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let gt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let Bt=0;Bt<yt.length;Bt++){const Vt=yt[Bt];let se=null;if(f!==null)se=f.getViewport(Vt);else{const L=h.getViewSubImage(d,Vt);se=L.viewport,Bt===0&&(t.setRenderTargetTextures(w,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(w))}let Jt=x[Bt];Jt===void 0&&(Jt=new sn,Jt.layers.enable(Bt),Jt.viewport=new ye,x[Bt]=Jt),Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(se.x,se.y,se.width,se.height),Bt===0&&(y.matrix.copy(Jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(Jt)}const Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){const Bt=h.getDepthInformation(yt[0]);Bt&&Bt.isValid&&Bt.texture&&_.init(t,Bt,i.renderState)}}for(let yt=0;yt<S.length;yt++){const gt=M[yt],Ft=S[yt];gt!==null&&Ft!==void 0&&Ft.update(gt,ht,c||o)}lt&&lt(N,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const Xt=new th;Xt.setAnimationLoop(Rt),this.setAnimationLoop=function(N){lt=N},this.dispose=function(){}}}const Mi=new An,z0=new xe;function B0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),_(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,M=w.envMapRotation;S&&(m.envMap.value=S,Mi.copy(M),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function H0(s,t,e,n){let i={},a={},o=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const M=S.program;n.uniformBlockBinding(w,M)}function c(w,S){let M=i[w.id];M===void 0&&(g(w),M=u(w),i[w.id]=M,w.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(w,R);const P=t.render.frame;a[w.id]!==P&&(d(w),a[w.id]=P)}function u(w){const S=h();w.__bindingPointIndex=S;const M=s.createBuffer(),R=w.__size,P=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function h(){for(let w=0;w<r;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=i[w.id],M=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let P=0,T=M.length;P<T;P++){const b=Array.isArray(M[P])?M[P]:[M[P]];for(let x=0,y=b.length;x<y;x++){const I=b[x];if(f(I,P,x,R)===!0){const V=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let U=0;U<H.length;U++){const O=H[U],B=_(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,V+z,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,z),z+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,S,M,R){const P=w.value,T=S+"_"+M;if(R[T]===void 0)return typeof P=="number"||typeof P=="boolean"?R[T]=P:R[T]=P.clone(),!0;{const b=R[T];if(typeof P=="number"||typeof P=="boolean"){if(b!==P)return R[T]=P,!0}else if(b.equals(P)===!1)return b.copy(P),!0}return!1}function g(w){const S=w.uniforms;let M=0;const R=16;for(let T=0,b=S.length;T<b;T++){const x=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,I=x.length;y<I;y++){const V=x[y],H=Array.isArray(V.value)?V.value:[V.value];for(let z=0,U=H.length;z<U;z++){const O=H[z],B=_(O),W=M%R,st=W%B.boundary,nt=W+st;M+=st,nt!==0&&R-nt<B.storage&&(M+=R-nt),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=B.storage}}}const P=M%R;return P>0&&(M+=R-P),w.__size=M,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete a[S.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},a={}}return{bind:l,update:c,dispose:p}}class G0{constructor(t={}){const{canvas:e=Pu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Gn,this.toneMappingExposure=1;const M=this;let R=!1,P=0,T=0,b=null,x=-1,y=null;const I=new ye,V=new ye;let H=null;const z=new jt(0);let U=0,O=e.width,B=e.height,W=1,st=null,nt=null;const lt=new ye(0,0,O,B),Rt=new ye(0,0,O,B);let Xt=!1;const N=new Qc;let ht=!1,yt=!1;const gt=new xe,Ft=new xe,Bt=new Z,Vt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function L(){return b===null?W:1}let k=n;function ne(C,$){return e.getContext(C,$)}try{const C={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ur}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){const $="webgl2";if(k=ne($,C),k===null)throw ne($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,Wt,At,ee,Ct,D,E,q,et,ot,tt,Lt,G,Tt,St,at,rt,Pt,Ut,_t,zt,mt,ct,F;function ut(){kt=new qp(k),kt.init(),mt=new D0(k,kt),Wt=new Hp(k,kt,t,mt),At=new R0(k,kt),Wt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),ee=new Kp(k),Ct=new p0,D=new L0(k,kt,At,Ct,Wt,mt,ee),E=new Vp(M),q=new Xp(M),et=new nd(k),ct=new zp(k,et),ot=new jp(k,et,ee,ct),tt=new Jp(k,ot,et,ee),Ut=new Zp(k,Wt,D),at=new Gp(Ct),Lt=new f0(M,E,q,kt,Wt,ct,at),G=new B0(M,Ct),Tt=new g0,St=new b0(kt),Pt=new kp(M,E,q,At,tt,f,l),rt=new A0(M,tt,Wt),F=new H0(k,ee,Wt,At),_t=new Bp(k,kt,ee),zt=new Yp(k,kt,ee),ee.programs=Lt.programs,M.capabilities=Wt,M.extensions=kt,M.properties=Ct,M.renderLists=Tt,M.shadowMap=rt,M.state=At,M.info=ee}ut();const Q=new k0(M,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(O,B,!1))},this.getSize=function(C){return C.set(O,B)},this.setSize=function(C,$,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,B=$,e.width=Math.floor(C*W),e.height=Math.floor($*W),K===!0&&(e.style.width=C+"px",e.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(O*W,B*W).floor()},this.setDrawingBufferSize=function(C,$,K){O=C,B=$,W=K,e.width=Math.floor(C*K),e.height=Math.floor($*K),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,$,K,J){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,$,K,J),At.viewport(I.copy(lt).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Rt)},this.setScissor=function(C,$,K,J){C.isVector4?Rt.set(C.x,C.y,C.z,C.w):Rt.set(C,$,K,J),At.scissor(V.copy(Rt).multiplyScalar(W).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(C){At.setScissorTest(Xt=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(C=!0,$=!0,K=!0){let J=0;if(C){let X=!1;if(b!==null){const dt=b.texture.format;X=dt===Hr||dt===Br||dt===zr}if(X){const dt=b.texture.type,wt=dt===Xn||dt===Ri||dt===Fs||dt===ls||dt===Or||dt===kr,Dt=Pt.getClearColor(),It=Pt.getClearAlpha(),Gt=Dt.r,v=Dt.g,A=Dt.b;wt?(g[0]=Gt,g[1]=v,g[2]=A,g[3]=It,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Gt,_[1]=v,_[2]=A,_[3]=It,k.clearBufferiv(k.COLOR,0,_))}else J|=k.COLOR_BUFFER_BIT}$&&(J|=k.DEPTH_BUFFER_BIT),K&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Tt.dispose(),St.dispose(),Ct.dispose(),E.dispose(),q.dispose(),tt.dispose(),ct.dispose(),F.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",xn),Q.removeEventListener("sessionend",Mn),De.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=ee.autoReset,$=rt.enabled,K=rt.autoUpdate,J=rt.needsUpdate,X=rt.type;ut(),ee.autoReset=C,rt.enabled=$,rt.autoUpdate=K,rt.needsUpdate=J,rt.type=X}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){const $=C.target;$.removeEventListener("dispose",Ht),re($)}function re(C){ge(C),Ct.remove(C)}function ge(C){const $=Ct.get(C).programs;$!==void 0&&($.forEach(function(K){Lt.releaseProgram(K)}),C.isShaderMaterial&&Lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,K,J,X,dt){$===null&&($=se);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=di(C,$,K,J,X);At.setMaterial(J,wt);let It=K.index,Gt=1;if(J.wireframe===!0){if(It=ot.getWireframeAttribute(K),It===void 0)return;Gt=2}const v=K.drawRange,A=K.attributes.position;let Y=v.start*Gt,j=(v.start+v.count)*Gt;dt!==null&&(Y=Math.max(Y,dt.start*Gt),j=Math.min(j,(dt.start+dt.count)*Gt)),It!==null?(Y=Math.max(Y,0),j=Math.min(j,It.count)):A!=null&&(Y=Math.max(Y,0),j=Math.min(j,A.count));const pt=j-Y;if(pt<0||pt===1/0)return;ct.setup(X,J,Dt,K,It);let Et,Nt=_t;if(It!==null&&(Et=et.get(It),Nt=zt,Nt.setIndex(Et)),X.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*L()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(X.isLine){let vt=J.linewidth;vt===void 0&&(vt=1),At.setLineWidth(vt*L()),X.isLineSegments?Nt.setMode(k.LINES):X.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else X.isPoints?Nt.setMode(k.POINTS):X.isSprite&&Nt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Nt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const vt=X._multiDrawStarts,be=X._multiDrawCounts,qt=X._multiDrawCount,he=It?et.get(It).bytesPerElement:1,Se=Ct.get(J).currentProgram.getUniforms();for(let Qt=0;Qt<qt;Qt++)Se.setValue(k,"_gl_DrawID",Qt),Nt.render(vt[Qt]/he,be[Qt])}else if(X.isInstancedMesh)Nt.renderInstances(Y,pt,X.count);else if(K.isInstancedBufferGeometry){const vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,vt);Nt.renderInstances(Y,pt,be)}else Nt.render(Y,pt)};function Yt(C,$,K){C.transparent===!0&&C.side===On&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,fe(C,$,K),C.side=hi,C.needsUpdate=!0,fe(C,$,K),C.side=On):fe(C,$,K)}this.compile=function(C,$,K=null){K===null&&(K=C),p=St.get(K),p.init($),S.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const J=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const dt=X.material;if(dt)if(Array.isArray(dt))for(let wt=0;wt<dt.length;wt++){const Dt=dt[wt];Yt(Dt,K,X),J.add(Dt)}else Yt(dt,K,X),J.add(dt)}),S.pop(),p=null,J},this.compileAsync=function(C,$,K=null){const J=this.compile(C,$,K);return new Promise(X=>{function dt(){if(J.forEach(function(wt){Ct.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){X(C);return}setTimeout(dt,10)}kt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let _e=null;function Oe(C){_e&&_e(C)}function xn(){De.stop()}function Mn(){De.start()}const De=new th;De.setAnimationLoop(Oe),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(C){_e=C,Q.setAnimationLoop(C),C===null?De.stop():De.start()},Q.addEventListener("sessionstart",xn),Q.addEventListener("sessionend",Mn),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera($),$=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,$,b),p=St.get(C,S.length),p.init($),S.push(p),Ft.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N.setFromProjectionMatrix(Ft),yt=this.localClippingEnabled,ht=at.init(this.clippingPlanes,yt),m=Tt.get(C,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){const dt=M.xr.getDepthSensingMesh();dt!==null&&Ze(dt,$,-1/0,M.sortObjects)}Ze(C,$,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(st,nt),Jt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(m,C),this.info.render.frame++,ht===!0&&at.beginShadows();const K=p.state.shadowsArray;rt.render(K,C,$),ht===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(p.setupLights(),$.isArrayCamera){const dt=$.cameras;if(X.length>0)for(let wt=0,Dt=dt.length;wt<Dt;wt++){const It=dt[wt];ui(J,X,C,It)}Jt&&Pt.render(C);for(let wt=0,Dt=dt.length;wt<Dt;wt++){const It=dt[wt];qn(m,C,It,It.viewport)}}else X.length>0&&ui(J,X,C,$),Jt&&Pt.render(C),qn(m,C,$);b!==null&&(D.updateMultisampleRenderTarget(b),D.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(M,C,$),ct.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],ht===!0&&at.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ze(C,$,K,J){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||N.intersectsSprite(C)){J&&Vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);const wt=tt.update(C),Dt=C.material;Dt.visible&&m.push(C,wt,Dt,K,Vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||N.intersectsObject(C))){const wt=tt.update(C),Dt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Vt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Vt.copy(wt.boundingSphere.center)),Vt.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(Dt)){const It=wt.groups;for(let Gt=0,v=It.length;Gt<v;Gt++){const A=It[Gt],Y=Dt[A.materialIndex];Y&&Y.visible&&m.push(C,wt,Y,K,Vt.z,A)}}else Dt.visible&&m.push(C,wt,Dt,K,Vt.z,null)}}const dt=C.children;for(let wt=0,Dt=dt.length;wt<Dt;wt++)Ze(dt[wt],$,K,J)}function qn(C,$,K,J){const X=C.opaque,dt=C.transmissive,wt=C.transparent;p.setupLightsView(K),ht===!0&&at.setGlobalState(M.clippingPlanes,K),J&&At.viewport(I.copy(J)),X.length>0&&Je(X,$,K),dt.length>0&&Je(dt,$,K),wt.length>0&&Je(wt,$,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ui(C,$,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new vn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Vn:Xn,minFilter:li,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const dt=p.state.transmissionRenderTarget[J.id],wt=J.viewport||I;dt.setSize(wt.z,wt.w);const Dt=M.getRenderTarget();M.setRenderTarget(dt),M.getClearColor(z),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&Pt.render(K);const It=M.toneMapping;M.toneMapping=Gn;const Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ht===!0&&at.setGlobalState(M.clippingPlanes,J),Je(C,K,J),D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let v=!1;for(let A=0,Y=$.length;A<Y;A++){const j=$[A],pt=j.object,Et=j.geometry,Nt=j.material,vt=j.group;if(Nt.side===On&&pt.layers.test(J.layers)){const be=Nt.side;Nt.side=$e,Nt.needsUpdate=!0,yn(pt,K,J,Et,Nt,vt),Nt.side=be,Nt.needsUpdate=!0,v=!0}}v===!0&&(D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt))}M.setRenderTarget(Dt),M.setClearColor(z,U),Gt!==void 0&&(J.viewport=Gt),M.toneMapping=It}function Je(C,$,K){const J=$.isScene===!0?$.overrideMaterial:null;for(let X=0,dt=C.length;X<dt;X++){const wt=C[X],Dt=wt.object,It=wt.geometry,Gt=J===null?wt.material:J,v=wt.group;Dt.layers.test(K.layers)&&yn(Dt,$,K,It,Gt,v)}}function yn(C,$,K,J,X,dt){C.onBeforeRender(M,$,K,J,X,dt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(M,$,K,J,C,dt),X.transparent===!0&&X.side===On&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,M.renderBufferDirect(K,$,J,X,C,dt),X.side=hi,X.needsUpdate=!0,M.renderBufferDirect(K,$,J,X,C,dt),X.side=On):M.renderBufferDirect(K,$,J,X,C,dt),C.onAfterRender(M,$,K,J,X,dt)}function fe(C,$,K){$.isScene!==!0&&($=se);const J=Ct.get(C),X=p.state.lights,dt=p.state.shadowsArray,wt=X.state.version,Dt=Lt.getParameters(C,X.state,dt,$,K),It=Lt.getProgramCacheKey(Dt);let Gt=J.programs;J.environment=C.isMeshStandardMaterial?$.environment:null,J.fog=$.fog,J.envMap=(C.isMeshStandardMaterial?q:E).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Ht),Gt=new Map,J.programs=Gt);let v=Gt.get(It);if(v!==void 0){if(J.currentProgram===v&&J.lightsStateVersion===wt)return Ws(C,Dt),v}else Dt.uniforms=Lt.getUniforms(C),C.onBeforeCompile(Dt,M),v=Lt.acquireProgram(Dt,It),Gt.set(It,v),J.uniforms=Dt.uniforms;const A=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(A.clippingPlanes=at.uniform),Ws(C,Dt),J.needsLights=fi(C),J.lightsStateVersion=wt,J.needsLights&&(A.ambientLightColor.value=X.state.ambient,A.lightProbe.value=X.state.probe,A.directionalLights.value=X.state.directional,A.directionalLightShadows.value=X.state.directionalShadow,A.spotLights.value=X.state.spot,A.spotLightShadows.value=X.state.spotShadow,A.rectAreaLights.value=X.state.rectArea,A.ltc_1.value=X.state.rectAreaLTC1,A.ltc_2.value=X.state.rectAreaLTC2,A.pointLights.value=X.state.point,A.pointLightShadows.value=X.state.pointShadow,A.hemisphereLights.value=X.state.hemi,A.directionalShadowMap.value=X.state.directionalShadowMap,A.directionalShadowMatrix.value=X.state.directionalShadowMatrix,A.spotShadowMap.value=X.state.spotShadowMap,A.spotLightMatrix.value=X.state.spotLightMatrix,A.spotLightMap.value=X.state.spotLightMap,A.pointShadowMap.value=X.state.pointShadowMap,A.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=v,J.uniformsList=null,v}function jn(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=wa.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Ws(C,$){const K=Ct.get(C);K.outputColorSpace=$.outputColorSpace,K.batching=$.batching,K.batchingColor=$.batchingColor,K.instancing=$.instancing,K.instancingColor=$.instancingColor,K.instancingMorph=$.instancingMorph,K.skinning=$.skinning,K.morphTargets=$.morphTargets,K.morphNormals=$.morphNormals,K.morphColors=$.morphColors,K.morphTargetsCount=$.morphTargetsCount,K.numClippingPlanes=$.numClippingPlanes,K.numIntersection=$.numClipIntersection,K.vertexAlphas=$.vertexAlphas,K.vertexTangents=$.vertexTangents,K.toneMapping=$.toneMapping}function di(C,$,K,J,X){$.isScene!==!0&&($=se),D.resetTextureUnits();const dt=$.fog,wt=J.isMeshStandardMaterial?$.environment:null,Dt=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:fs,It=(J.isMeshStandardMaterial?q:E).get(J.envMap||wt),Gt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,v=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),A=!!K.morphAttributes.position,Y=!!K.morphAttributes.normal,j=!!K.morphAttributes.color;let pt=Gn;J.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(pt=M.toneMapping);const Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Nt=Et!==void 0?Et.length:0,vt=Ct.get(J),be=p.state.lights;if(ht===!0&&(yt===!0||C!==y)){const ve=C===y&&J.id===x;at.setState(J,C,ve)}let qt=!1;J.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==be.state.version||vt.outputColorSpace!==Dt||X.isBatchedMesh&&vt.batching===!1||!X.isBatchedMesh&&vt.batching===!0||X.isBatchedMesh&&vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&vt.instancing===!1||!X.isInstancedMesh&&vt.instancing===!0||X.isSkinnedMesh&&vt.skinning===!1||!X.isSkinnedMesh&&vt.skinning===!0||X.isInstancedMesh&&vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&vt.instancingMorph===!1&&X.morphTexture!==null||vt.envMap!==It||J.fog===!0&&vt.fog!==dt||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==at.numPlanes||vt.numIntersection!==at.numIntersection)||vt.vertexAlphas!==Gt||vt.vertexTangents!==v||vt.morphTargets!==A||vt.morphNormals!==Y||vt.morphColors!==j||vt.toneMapping!==pt||vt.morphTargetsCount!==Nt)&&(qt=!0):(qt=!0,vt.__version=J.version);let he=vt.currentProgram;qt===!0&&(he=fe(J,$,X));let Se=!1,Qt=!1,me=!1;const Ot=he.getUniforms(),ue=vt.uniforms;if(At.useProgram(he.program)&&(Se=!0,Qt=!0,me=!0),J.id!==x&&(x=J.id,Qt=!0),Se||y!==C){At.buffers.depth.getReversed()?(gt.copy(C.projectionMatrix),Du(gt),Iu(gt),Ot.setValue(k,"projectionMatrix",gt)):Ot.setValue(k,"projectionMatrix",C.projectionMatrix),Ot.setValue(k,"viewMatrix",C.matrixWorldInverse);const de=Ot.map.cameraPosition;de!==void 0&&de.setValue(k,Bt.setFromMatrixPosition(C.matrixWorld)),Wt.logarithmicDepthBuffer&&Ot.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ot.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,Qt=!0,me=!0)}if(X.isSkinnedMesh){Ot.setOptional(k,X,"bindMatrix"),Ot.setOptional(k,X,"bindMatrixInverse");const ve=X.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),Ot.setValue(k,"boneTexture",ve.boneTexture,D))}X.isBatchedMesh&&(Ot.setOptional(k,X,"batchingTexture"),Ot.setValue(k,"batchingTexture",X._matricesTexture,D),Ot.setOptional(k,X,"batchingIdTexture"),Ot.setValue(k,"batchingIdTexture",X._indirectTexture,D),Ot.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(k,"batchingColorTexture",X._colorsTexture,D));const rn=K.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ut.update(X,K,he),(Qt||vt.receiveShadow!==X.receiveShadow)&&(vt.receiveShadow=X.receiveShadow,Ot.setValue(k,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ue.envMap.value=It,ue.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&$.environment!==null&&(ue.envMapIntensity.value=$.environmentIntensity),Qt&&(Ot.setValue(k,"toneMappingExposure",M.toneMappingExposure),vt.needsLights&&bn(ue,me),dt&&J.fog===!0&&G.refreshFogUniforms(ue,dt),G.refreshMaterialUniforms(ue,J,W,B,p.state.transmissionRenderTarget[C.id]),wa.upload(k,jn(vt),ue,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(wa.upload(k,jn(vt),ue,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ot.setValue(k,"center",X.center),Ot.setValue(k,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(k,"normalMatrix",X.normalMatrix),Ot.setValue(k,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const ve=J.uniformsGroups;for(let de=0,qe=ve.length;de<qe;de++){const Pi=ve[de];F.update(Pi,he),F.bind(Pi,he)}}return he}function bn(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function fi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,$,K){Ct.get(C.texture).__webglTexture=$,Ct.get(C.depthTexture).__webglTexture=K;const J=Ct.get(C);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){const K=Ct.get(C);K.__webglFramebuffer=$,K.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,K=0){b=C,P=$,T=K;let J=!0,X=null,dt=!1,wt=!1;if(C){const It=Ct.get(C);if(It.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(k.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(It.__hasExternalTextures)D.rebindTextures(C,Ct.get(C.texture).__webglTexture,Ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const A=C.depthTexture;if(It.__boundDepthTexture!==A){if(A!==null&&Ct.has(A)&&(C.width!==A.image.width||C.height!==A.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);const v=Ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(v[$])?X=v[$][K]:X=v[$],dt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?X=Ct.get(C).__webglMultisampledFramebuffer:Array.isArray(v)?X=v[K]:X=v,I.copy(C.viewport),V.copy(C.scissor),H=C.scissorTest}else I.copy(lt).multiplyScalar(W).floor(),V.copy(Rt).multiplyScalar(W).floor(),H=Xt;if(At.bindFramebuffer(k.FRAMEBUFFER,X)&&J&&At.drawBuffers(C,X),At.viewport(I),At.scissor(V),At.setScissorTest(H),dt){const It=Ct.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,It.__webglTexture,K)}else if(wt){const It=Ct.get(C.texture),Gt=$||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,K||0,Gt)}x=-1},this.readRenderTargetPixels=function(C,$,K,J,X,dt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){At.bindFramebuffer(k.FRAMEBUFFER,Dt);try{const It=C.texture,Gt=It.format,v=It.type;if(!Wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(v)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-J&&K>=0&&K<=C.height-X&&k.readPixels($,K,J,X,mt.convert(Gt),mt.convert(v),dt)}finally{const It=b!==null?Ct.get(b).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,$,K,J,X,dt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const It=C.texture,Gt=It.format,v=It.type;if(!Wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(v))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-J&&K>=0&&K<=C.height-X){At.bindFramebuffer(k.FRAMEBUFFER,Dt);const A=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,A),k.bufferData(k.PIXEL_PACK_BUFFER,dt.byteLength,k.STREAM_READ),k.readPixels($,K,J,X,mt.convert(Gt),mt.convert(v),0);const Y=b!==null?Ct.get(b).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Y);const j=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Lu(k,j,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,A),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,dt),k.deleteBuffer(A),k.deleteSync(j),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,K=0){C.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);const J=Math.pow(2,-K),X=Math.floor(C.image.width*J),dt=Math.floor(C.image.height*J),wt=$!==null?$.x:0,Dt=$!==null?$.y:0;D.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,wt,Dt,X,dt),At.unbindTexture()},this.copyTextureToTexture=function(C,$,K=null,J=null,X=0){C.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1],$=arguments[2],X=arguments[3]||0,K=null);let dt,wt,Dt,It,Gt,v,A,Y,j;const pt=C.isCompressedTexture?C.mipmaps[X]:C.image;K!==null?(dt=K.max.x-K.min.x,wt=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,Gt=K.min.y,v=K.isBox3?K.min.z:0):(dt=pt.width,wt=pt.height,Dt=pt.depth||1,It=0,Gt=0,v=0),J!==null?(A=J.x,Y=J.y,j=J.z):(A=0,Y=0,j=0);const Et=mt.convert($.format),Nt=mt.convert($.type);let vt;$.isData3DTexture?(D.setTexture3D($,0),vt=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),vt=k.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),vt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const be=k.getParameter(k.UNPACK_ROW_LENGTH),qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),he=k.getParameter(k.UNPACK_SKIP_PIXELS),Se=k.getParameter(k.UNPACK_SKIP_ROWS),Qt=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,It),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,v);const me=C.isDataArrayTexture||C.isData3DTexture,Ot=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ue=Ct.get(C),rn=Ct.get($),ve=Ct.get(ue.__renderTarget),de=Ct.get(rn.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,ve.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let qe=0;qe<Dt;qe++)me&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(C).__webglTexture,X,v+qe),C.isDepthTexture?(Ot&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get($).__webglTexture,X,j+qe),k.blitFramebuffer(It,Gt,dt,wt,A,Y,dt,wt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ot?k.copyTexSubImage3D(vt,X,A,Y,j+qe,It,Gt,dt,wt):k.copyTexSubImage2D(vt,X,A,Y,j+qe,It,Gt,dt,wt);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ot?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(vt,X,A,Y,j,dt,wt,Dt,Et,Nt,pt.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(vt,X,A,Y,j,dt,wt,Dt,Et,pt.data):k.texSubImage3D(vt,X,A,Y,j,dt,wt,Dt,Et,Nt,pt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,A,Y,dt,wt,Et,Nt,pt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,A,Y,pt.width,pt.height,Et,pt.data):k.texSubImage2D(k.TEXTURE_2D,X,A,Y,dt,wt,Et,Nt,pt);k.pixelStorei(k.UNPACK_ROW_LENGTH,be),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,he),k.pixelStorei(k.UNPACK_SKIP_ROWS,Se),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt),X===0&&$.generateMipmaps&&k.generateMipmap(vt),At.unbindTexture()},this.copyTextureToTexture3D=function(C,$,K=null,J=null,X=0){return C.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,C=arguments[2],$=arguments[3],X=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,K,J,X)},this.initRenderTarget=function(C){Ct.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){P=0,T=0,b=null,At.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class V0 extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xo extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class W0 extends Hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jl=new xe,wr=new $c,da=new ka,fa=new Z;class rh extends Xe{constructor(t=new on,e=new W0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=a,t.ray.intersectsSphere(da)===!1)return;Jl.copy(i).invert(),wr.copy(t.ray).applyMatrix4(Jl);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);fa.fromBufferAttribute(h,m),Ql(fa,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)fa.fromBufferAttribute(h,g),Ql(fa,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ql(s,t,e,n,i,a,o){const r=wr.distanceSqToPoint(s);if(r<e){const l=new Z;wr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $0 extends Ve{constructor(t,e,n,i,a,o,r,l,c){super(t,e,n,i,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class X0 extends Re{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class q0 extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class lh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=tc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function tc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ur}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ur);const Er={serif:{family:'"Cormorant Garamond", "Bodoni Moda", "Bodoni 72", Georgia, serif',weight:500,em:.72},mono:{family:'"IBM Plex Mono", "JetBrains Mono", Consolas, monospace',weight:400,em:.56},brand:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:500,em:.56},brandText:{family:'"Roboto", "Helvetica Neue", Arial, sans-serif',weight:400,em:.62},bold:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:700,em:.56}},Tr=".,:;!*+=%$&08QgZS2a@#",j0=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúüñÁÉÍÓÚÜÑçÇàèìòù0123456789.,;:¡!¿?«»"'()-—–…·|/*`;class Y0{constructor(t,{size:e=2048,cell:n=96}={}){this.size=e,this.cell=n,this.cols=Math.floor(e/n),this.rows=this.cols,this.capacity=this.cols*this.rows,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=e,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.ctx.clearRect(0,0,e,e),this.map=new Map,this.advance=new Float32Array(this.capacity),this.ink=new Float32Array(this.capacity),this.kindOf=[],this.charOf=[],this.next=0,this.dirty=!1,this.texture=new $0(this.canvas),this.texture.generateMipmaps=!0,this.texture.minFilter=li,this.texture.magFilter=pn,this.texture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.texture.colorSpace=kn;for(const i of["serif","mono"])for(const a of j0)this.slot(a,i);for(const i of Tr)this.slot(i,"mono");this.fallback={serif:this.slot("·","serif"),mono:this.slot("·","mono")},this.flush()}slot(t,e="serif"){const n=e+t,i=this.map.get(n);if(i!==void 0)return i;if(this.next>=this.capacity)return this.fallback?this.fallback[e]??this.fallback.mono:0;const a=this.next++;return this.kindOf[a]=e,this.charOf[a]=t,this._draw(a,t,e),this.map.set(n,a),this.dirty=!0,a}_draw(t,e,n){const{ctx:i,cell:a}=this,o=Er[n],r=Math.round(a*o.em),l=t%this.cols*a,c=Math.floor(t/this.cols)*a;i.save(),i.clearRect(l,c,a,a),i.beginPath(),i.rect(l+1,c+1,a-2,a-2),i.clip(),i.font=`${o.weight} ${r}px ${o.family}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillStyle="#ffffff",i.fillText(e,l+a/2,c+a*.7),i.restore();const u=i.getImageData(l,c,a,a).data;let h=0;for(let d=3;d<u.length;d+=4)h+=u[d];this.ink[t]=h/(255*a*a),i.font=`${o.weight} ${r}px ${o.family}`,this.advance[t]=Math.max(.18,i.measureText(e).width/a)}async setBrandFont(t){if(!t)return!1;try{const e=new FontFace("Marca FLAT",`url(${t})`);await e.load(),document.fonts.add(e);for(let n=0;n<this.next;n++)(this.kindOf[n]==="brand"||this.kindOf[n]==="bold")&&this._draw(n,this.charOf[n],this.kindOf[n]);return this.dirty=!0,!0}catch(e){return console.warn("[atlas] no pude cargar la tipografía de marca",e),!1}}adv(t){return this.advance[t]}flush(){this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1)}}async function K0(){if(!document.fonts)return;const s=[`${Er.serif.weight} 64px "Cormorant Garamond"`,`${Er.mono.weight} 64px "IBM Plex Mono"`,'500 64px "Geist Mono"','700 64px "Geist Mono"','400 64px "Roboto"'];try{await Promise.race([Promise.all(s.map(t=>document.fonts.load(t,"AaÁñ¿"))),new Promise(t=>setTimeout(t,4e3))])}catch(t){console.warn("[atlas] fuentes no cargadas, uso las del sistema",t)}}const Z0=`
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
`,J0=`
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
`,Q0={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.055},uAberration:{value:.0022},uGlitch:{value:0},uGlitchSeed:{value:0},uResolution:{value:null}},vertexShader:`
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
  `},xt=512,ch="http://www.w3.org/2000/svg",tg=/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/;let In=null;function eg(){return In||(In=document.createElementNS(ch,"svg"),In.setAttribute("width","512"),In.setAttribute("height","512"),In.setAttribute("viewBox","0 0 512 512"),Object.assign(In.style,{position:"fixed",left:"-10000px",top:"0",visibility:"hidden",pointerEvents:"none"}),document.body.appendChild(In),In)}function ng(s){if(typeof s!="string")return!1;const t=s.trim();return t.length<6||t.length>12e3||!tg.test(t)||!/^[Mm]/.test(t)?!1:(t.match(/-?\d*\.?\d+(?:[eE][-+]?\d+)?/g)||[]).length>=4}function ec(s,t,e,n){let i=Float32Array.from(s),a=new Float32Array(i.length);const o=1/(2*e+1);for(let r=0;r<n;r++){for(let l=0;l<t;l++){const c=l*t;let u=0;for(let h=-e;h<=e;h++)u+=i[c+Math.min(t-1,Math.max(0,h))];for(let h=0;h<t;h++)a[c+h]=u*o,u+=i[c+Math.min(t-1,h+e+1)]-i[c+Math.max(0,h-e)]}for(let l=0;l<t;l++){let c=0;for(let u=-e;u<=e;u++)c+=a[Math.min(t-1,Math.max(0,u))*t+l];for(let u=0;u<t;u++)i[u*t+l]=c*o,c+=a[Math.min(t-1,u+e+1)*t+l]-a[Math.max(0,u-e)*t+l]}}return i}let Mo=null;function hh(){return Mo||(Mo=typeof OffscreenCanvas<"u"?new OffscreenCanvas(xt,xt):Object.assign(document.createElement("canvas"),{width:xt,height:xt})),Mo}function pa(s,{interiorTarget:t=5e3}={}){const e=(s||[]).filter(a=>a&&ng(a.d)).slice(0,24);if(!e.length)return null;const n=eg(),i=e.map(a=>{const o=document.createElementNS(ch,"path");return o.setAttribute("d",a.d.trim()),n.appendChild(o),o});try{let a=1/0,o=1/0,r=-1/0,l=-1/0;i.forEach((R,P)=>{let T;try{T=R.getBBox()}catch{return}if(!T||!isFinite(T.x)||!isFinite(T.width))return;const b=e[P].op==="stroke"?(e[P].width||12)/2:0;a=Math.min(a,T.x-b),o=Math.min(o,T.y-b),r=Math.max(r,T.x+T.width+b),l=Math.max(l,T.y+T.height+b)});const c=r-a,u=l-o;if(!isFinite(c)||!isFinite(u)||Math.max(c,u)<1)return null;const h=xt*.9/Math.max(c,u),d=xt/2-(a+c/2)*h,f=xt/2-(o+u/2)*h,_=hh().getContext("2d",{willReadFrequently:!0});_.setTransform(1,0,0,1,0,0),_.globalCompositeOperation="source-over",_.clearRect(0,0,xt,xt),_.setTransform(h,0,0,h,d,f),_.fillStyle="#fff",_.strokeStyle="#fff",_.lineCap="round",_.lineJoin="round";for(const R of e){let P;try{P=new Path2D(R.d)}catch{continue}const T=R.op||"fill";_.globalCompositeOperation=T==="cut"?"destination-out":"source-over",T==="stroke"?(_.lineWidth=R.width||12,_.stroke(P)):_.fill(P,"nonzero")}_.globalCompositeOperation="source-over",_.setTransform(1,0,0,1,0,0);const m=_.getImageData(0,0,xt,xt).data,p=new Float32Array(xt*xt);for(let R=0;R<p.length;R++)p[R]=m[R*4+3]/255;const w=[];let M=9e3;for(const R of i){let P=0;try{P=R.getTotalLength()}catch{continue}if(!(P>0)||M<=0)continue;const T=Math.max(2,Math.min(M,Math.ceil(P*h/1.5)));M-=T;let b=[],x=[],y=NaN,I=NaN;const V=()=>{b.length>=4&&w.push(ig(b,x)),b=[],x=[]};for(let H=0;H<=T;H++){const z=R.getPointAtLength(H/T*P),U=z.x*h+d,O=z.y*h+f;b.length&&Math.hypot(U-y,O-I)>7&&V(),b.push(U),x.push(O),y=U,I=O}V()}return Xr(p,{interiorTarget:t,polylines:w})}finally{i.forEach(a=>a.remove())}}function ig(s,t){const e=s.length,n=new Float32Array(e);for(let i=1;i<e;i++)n[i]=n[i-1]+Math.hypot(s[i]-s[i-1],t[i]-t[i-1]);return{xs:Float32Array.from(s),ys:Float32Array.from(t),cum:n,length:n[e-1]}}function sg(s,t,e=0){const{xs:n,ys:i,cum:a}=s;let o=Math.max(0,Math.min(e,a.length-2));for(;o<a.length-2&&a[o+1]<t;)o++;for(;o>0&&a[o]>t;)o--;const r=a[o+1]-a[o]||1,l=Math.min(1,Math.max(0,(t-a[o])/r)),c=n[o]+(n[o+1]-n[o])*l,u=i[o]+(i[o+1]-i[o])*l,h=Math.max(0,o-3),d=Math.min(a.length-1,o+4);return{x:c,y:u,tx:n[d]-n[h],ty:i[d]-i[h],index:o}}function Xr(s,{interiorTarget:t=5e3,polylines:e=[]}={}){const n=xt*xt;let i=0,a=0,o=0;for(let R=0;R<n;R++)s[R]>.5&&(i++,a+=R%xt,o+=R/xt|0);const r=i/n;if(r<.01||r>.88)return null;const l=ec(s,xt,2,2),c=ec(s,xt,11,3),u=[-.48,-.62,.62],h=new Float32Array(n);for(let R=1;R<xt-1;R++)for(let P=1;P<xt-1;P++){const T=R*xt+P;if(s[T]<.5)continue;const b=(c[T+1]-c[T-1])*9,x=(c[T+xt]-c[T-xt])*9,y=1/Math.hypot(b,x,1),I=Math.max(0,(-b*u[0]-x*u[1]+u[2])*y);h[T]=Math.min(1,.12+.5*c[T]*c[T]+.6*Math.pow(I,1.4))}const d=Math.min(18,Math.max(3.2,Math.sqrt(i/Math.max(200,t)))),f=[];let g=0;for(let R=d/2;R<xt;R+=d*.866,g++){const P=g%2?d/2:0;for(let T=P+d/2;T<xt;T+=d){const b=T+(Math.random()-.5)*d*.22,x=R+(Math.random()-.5)*d*.22,y=b|0,I=x|0;if(y<0||I<0||y>=xt||I>=xt)continue;const V=I*xt+y;l[V]>.9&&f.push(b,x,h[V])}}const _=new Int16Array(xt).fill(-1);for(let R=0;R<xt;R++)for(let P=0;P<xt;P++)if(s[P*xt+R]>.5){_[R]=P;break}const m=[];if(!e.length)for(let R=1;R<xt-1;R++)for(let P=1;P<xt-1;P++){const T=R*xt+P;if(s[T]<.5||s[T-1]>=.5&&s[T+1]>=.5&&s[T-xt]>=.5&&s[T+xt]>=.5)continue;const b=l[T+1]-l[T-1],x=l[T+xt]-l[T-xt];m.push(P,R,x,-b)}let p=xt,w=xt,S=0,M=0;for(let R=0;R<xt;R++)for(let P=0;P<xt;P++)s[R*xt+P]>.5&&(P<p&&(p=P),P>S&&(S=P),R<w&&(w=R),R>M&&(M=R));return{res:xt,coverage:r,spacing:d,interior:Float32Array.from(f),polylines:e,edges:Float32Array.from(m),mask:s,lum:h,top:_,centroid:{x:a/i,y:o/i},bbox:{x:p,y:w,w:Math.max(1,S-p),h:Math.max(1,M-w)}}}function uh(){const t=hh().getContext("2d",{willReadFrequently:!0});return t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.clearRect(0,0,xt,xt),t}function ag(s,{interiorTarget:t=4e3,font:e='"Cormorant Garamond", Georgia, serif',weight:n=500,aspect:i=0}={}){let a=String(s||"").split(/\n|\s[-–—]\s/).map(g=>g.trim()).filter(Boolean);if(!a.length)return null;const o=uh(),r=200;if(o.font=`${n} ${r}px ${e}`,i>0&&a.some(g=>g.includes(" "))){const g=(S,M)=>{const R=S.split(/\s+/),P=o.measureText(S).width,T=[];let b="";for(const x of R){const y=b?`${b} ${x}`:x;b&&o.measureText(y).width>P/M&&T.length<M-1?(T.push(b),b=x):b=y}return T.push(b),T},_=a.map(S=>[1,2,3].filter(M=>M<=S.split(/\s+/).length).map(M=>g(S,M)));let m=a,p=0;const w=(S,M)=>{if(S===_.length){const R=Math.max(...M.map(T=>o.measureText(T).width)),P=Math.min(.74/(M.length*1.02*r),.84*i/R);P>p*1.05&&(p=P,m=M);return}for(const R of _[S])w(S+1,M.concat(R))};w(0,[]),a=m}const l=Math.max(...a.map(g=>o.measureText(g).width)),c=1.02,u=Math.min(xt*.92*r/l,xt*.86/(a.length*c));o.font=`${n} ${u}px ${e}`,o.textAlign="center",o.textBaseline="middle",o.fillStyle=o.strokeStyle="#fff",o.lineJoin="round",o.lineWidth=u*.07;const h=xt/2-(a.length-1)*u*c/2;a.forEach((g,_)=>{o.fillText(g,xt/2,h+_*u*c),o.strokeText(g,xt/2,h+_*u*c)});const d=o.getImageData(0,0,xt,xt).data,f=new Float32Array(xt*xt);for(let g=0;g<f.length;g++)f[g]=d[g*4+3]/255;return Xr(f,{interiorTarget:t})}function nc(s,{interiorTarget:t=4e3}={}){const e=s.naturalWidth||s.width,n=s.naturalHeight||s.height;if(!e||!n)return null;const i=uh(),a=xt*.92/Math.max(e,n);i.drawImage(s,(xt-e*a)/2,(xt-n*a)/2,e*a,n*a);const o=i.getImageData(0,0,xt,xt).data,r=new Float32Array(xt*xt),l=Math.ceil((xt-e*a)/2)+1,c=Math.ceil((xt-n*a)/2)+1,u=Math.floor((xt+e*a)/2)-2,h=Math.floor((xt+n*a)/2)-2,d=[[l,c],[u,c],[l,h],[u,h]].map(([g,_])=>(_*xt+g)*4);if(d.some(g=>o[g+3]<128))for(let g=0;g<r.length;g++)r[g]=o[g*4+3]/255;else{const g=[0,1,2].map(_=>d.reduce((m,p)=>m+o[p+_],0)/4);for(let _=0;_<xt;_++)for(let m=0;m<xt;m++){const p=_*xt+m;if(m<l||m>u||_<c||_>h)continue;const w=p*4,S=Math.hypot(o[w]-g[0],o[w+1]-g[1],o[w+2]-g[2]);r[p]=Math.min(1,Math.max(0,(S-28)/60))}}return Xr(r,{interiorTarget:t})}const Ne=0,Ss=1,ei=2,yi=3,Me=4,Un=5,yo=9,us=["lluvia_text_rain","enjambre_lozano","vortice_sandison","dispersion_ceniza"],ni=0,bo=1,Xi=2,qi=3,ws=240,ii=90,Ea=Math.PI*2,So=s=>s-Math.floor(s),Kt=(s,t,e)=>s<t?t:s>e?e:s,ma=(s,t)=>{let e=(s-t)%Ea;return e>Math.PI?e-=Ea:e<-Math.PI&&(e+=Ea),e},ga=new Set("la el los las lo y o u e de del en se un una unos unas al que por con sin su sus mi mis tu tus a es no ni le les me te nos ya muy mas pero como para cuando donde entre sobre hasta desde este esta eso esa ese aqui alli hay fue era son".split(" ")),Sn=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zñ0-9]/g,""),wo={x:0,y:0};function Eo(s,t,e,n){const i=s*n,a=t*n,o=i+e*.31,r=a*1.3-e*.23,l=Math.sin(o),c=Math.cos(o),u=Math.sin(r),h=Math.cos(r),d=Math.cos(i*2.1+a*1.7+e*.47),f=Math.sin(i*4.3-a*3.9-e*.61),g=c*h+1.05*d-1.075*f,_=-1.3*l*u+.85*d+.975*f;return wo.x=_*.5,wo.y=-g*.5,wo}class og{constructor({atlas:t,count:e=12e3,aspect:n=16/9,worldH:i=1e3,idleText:a=""}){this.atlas=t,this.N=e,this.H=i,this.W=i*n,this.time=0;const o=e,r=()=>new Float32Array(o);this.px=r(),this.py=r(),this.pz=r(),this.vx=r(),this.vy=r(),this.vz=r(),this.rot=r(),this.size=r(),this.sizeT=r(),this.alpha=r(),this.alphaT=r(),this.slot=r(),this.tint=r(),this.accent=r(),this.birth=r(),this.seed=r(),this.seed2=r(),this.level=r(),this.tx=r(),this.ty=r(),this.tz=r(),this.trot=r(),this.tsize=r(),this.talpha=r(),this.delay=r(),this.life=r(),this.pslot=r().fill(-1),this.ptint=r(),this.paccent=r(),this.grp=r(),this.rest=r(),this.restY=r(),this.restH=r(),this.restCol=new Int16Array(o),this.state=new Uint8Array(o),this.corpus=(a||"la voz escribe en la oscuridad").trim(),this.corpusChars=0,this.cursorC=0,this.keywords=new Set,this.accentUse=0,this.phys={modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.35,densidad:.6},this.modeW=new Float32Array([1,0,0,0]),this.modeTarget=ni,this.transitionBoost=0,this.floorBase=new Float32Array(ws),this.accum=new Float32Array(ws),this.restingActive=!1,this.shelf=null,this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.rms=0,this.freq=0,this.speaking=!1,this.speakingUntil=0,this.line=null,this.allocCursor=1,this.depth=220,this.onFigure=null,this.onRelease=null,this.cursorEnabled=!0,this.sceneDensity=1,this.title=null,this.words=[],this.wordRects=[],this.wordBufs=new Map,this.wallMode=!0,this.wordsToBackdrop=!1,this.brandAll=!1,this.brandUpper=!1,this.wallRows=34,this.wallUpper=!0,this.wall=null,this.wordSeen=new Set,this.backdrop=null,this.backdropOn=!1,this.backdropHoles=[],this.shape=null,this.bdFill=null,this.bdRows=40,this.edgeAccent=!0,this.wallFx=!1,this.bigWords=[],this.titleFade=null,this.artistWall=!1,this.artistCross=!1,this.sparseMax=12,this.sparseCfg={lineas:"figura",vida:13,tamanos:"media",aparecen:100},this.sparseSent=0,this.gainFondo=1,this.gainPalabras=1,this.gainCosas=1,this.reservedFrac=[],this.sparseKeep=0,this.flowMode=null,this.flow=[],this.sparsePara=0,this.backdropOnlyShape=!1,this.fxVer=0,this.fxNext=0,this.breaking=[],this.wmask=null,this.maskNext=0,this.flowLead=0,this.sparseMode=!1,this.sparse=[],this.sparseFig=null,this.glitchMoves=!0,this.ambientRain=!0,this.gph=new Int32Array(o).fill(-1),this.keepFall=new Uint8Array(o),this.cellOf=new Int32Array(o),this.onTransition=null,this.idleText=(a||"la voz escribe en la oscuridad").trim(),this._buildMesh(),this._seedParticles(),this.resize(n,i)}_buildMesh(){const t=this.N,e=new Vs(1,1),n=new q0;n.index=e.index,n.setAttribute("position",e.getAttribute("position")),n.setAttribute("uv",e.getAttribute("uv")),this.posRot=new Float32Array(t*4),this.data=new Float32Array(t*4),this.meta=new Float32Array(t*4),this.aPosRot=new xo(this.posRot,4).setUsage(is),this.aData=new xo(this.data,4).setUsage(is),this.aMeta=new xo(this.meta,4).setUsage(is),n.setAttribute("iPosRot",this.aPosRot),n.setAttribute("iData",this.aData),n.setAttribute("iMeta",this.aMeta),n.instanceCount=t,this.uniforms={uAtlas:{value:this.atlas.texture},uCols:{value:this.atlas.cols},uRows:{value:this.atlas.rows},uCell:{value:this.atlas.cell/this.atlas.size},uTime:{value:0},uRms:{value:0},uFreq:{value:0},uFreshness:{value:.85},uGlitch:{value:0},uGlitchSeed:{value:0},uSlots:{value:1},uGlobalAlpha:{value:1},uBase:{value:new jt("#F4F1EA")},uSecond:{value:new jt("#8C8984")},uAccent:{value:new jt("#C9C4BA")}},this.paletteTarget={base:this.uniforms.uBase.value.clone(),second:this.uniforms.uSecond.value.clone(),accent:this.uniforms.uAccent.value.clone()};const i=new Re({uniforms:this.uniforms,vertexShader:Z0,fragmentShader:J0,transparent:!0,depthWrite:!1,depthTest:!1,blending:Nr,blendEquation:ri,blendSrc:Ns,blendDst:Ns});this.mesh=new gn(n,i),this.mesh.frustumCulled=!1,this.metaDirty=!0}_seedParticles(){for(let t=0;t<this.N;t++){const e=Math.random();this.seed[t]=e,this.seed2[t]=Math.random(),this.px[t]=(Math.random()-.5)*this.W,this.py[t]=(Math.random()-.5)*this.H,this.pz[t]=(e-.5)*260,this.size[t]=this.sizeT[t]=this._ambientSize(t),this.birth[t]=-100,this.state[t]=Ne,this.life[t]=Math.random()*8,this._recycleGlyph(t)}this.state[0]=yo,this.slot[0]=this.atlas.slot("|","serif"),this.tint[0]=0,this.accent[0]=0}_ambientSize(t){const e=this.seed[t];return this.H*(.013+.017*e*e+(this.seed2[t]>.985?.02:0))}resize(t,e=this.H){this.H=e,this.W=e*t,this.lineSize=Kt(this.H*.05,34,70),this.lineY=-this.lineSize*.5,this._applyWalls(),this.colW=this.W/ws,this.gridCols=Math.ceil(this.W/ii)+2,this.gridRows=Math.ceil(this.H/ii)+2;const n=this.gridCols*this.gridRows;this.gCount=new Float32Array(n),this.gSx=new Float32Array(n),this.gSy=new Float32Array(n),this.gVx=new Float32Array(n),this.gVy=new Float32Array(n),this._recomputeFloor(),this.line&&this._layoutLine(),this.backdrop&&this._bdClear()}setWalls(t=[{x0:0,x1:1}],e=0,n=[]){const i=JSON.stringify([t,e,n]);i!==this.wallsKey&&(this.wallsKey=i,this.wallFracs=t,this.wallFront=e,this.blockedFracs=n,this._applyWalls(),this.wall&&this._markSeams(this.wall))}_applyWalls(){const t=this.wallFracs&&this.wallFracs.length?this.wallFracs:[{x0:0,x1:1}];this.walls=t.map((a,o)=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W,wi:a.wi??o}));const e=this.walls[this.wallFront||0]||this.walls[0];this.focus={x0:e.x0,x1:e.x1,cx:(e.x0+e.x1)/2,w:e.x1-e.x0},this.blocked=(this.blockedFracs||[]).map(a=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W}));const n=this.W/2-1e-6,i=[...this.walls.slice(1).map(a=>a.x0),...this.blocked.flatMap(a=>[a.x0,a.x1])];this.seams=[...new Set(i.filter(a=>Math.abs(a)<n))].sort((a,o)=>a-o),this.lineMaxW=this.focus.w*.78}_crossesSeam(t,e,n=0){return this.seams.some(i=>t-n<i&&e+n>i)||this.blocked.some(i=>t<i.x1&&e>i.x0)}_blockedEnd(t,e){const n=this.blocked.find(i=>t<i.x1&&e>i.x0);return n?n.x1:null}_markSeams(t){for(let n=0;n<t.occ.length;n++)t.occ[n]===-2&&(t.occ[n]=-1);const e=n=>{if(!(n<0||n>=t.colsN))for(let i=0;i<t.rowsN;i++)t.occ[i*t.colsN+n]===-1&&(t.occ[i*t.colsN+n]=-2)};for(const n of this.seams)e(Math.floor((n-t.x0)/t.cw));for(const n of this.blocked){const i=Math.floor((n.x0-t.x0)/t.cw),a=Math.ceil((n.x1-t.x0)/t.cw);for(let o=Math.max(0,i);o<Math.min(t.colsN,a);o++)e(o)}}setAudio(t,e){this.rms=t,this.freq=e,this.uniforms.uRms.value=t,this.uniforms.uFreq.value=e}setSpeaking(t){this.speaking=t,t?this.speakingUntil=this.time+30:this.speakingUntil=this.time+1.2}setPalette(t={}){const e=(n,i)=>/^#[0-9a-fA-F]{6}$/.test(n||"")?n:i;this.paletteTarget.base.set(e(t.base,"#F4F1EA")),this.paletteTarget.second.set(e(t.secundario,"#8C8984")),this.paletteTarget.accent.set(e(t.acento,"#C9C4BA")),this.accentUse=Kt(+t.uso_acento||0,0,.25)}setPhysics(t={}){const e=this.ambientRain?ni:us.indexOf(t.modo);e>=0&&(this.modeTarget=e);const n=(i,a)=>Number.isFinite(+i)?Kt(+i,0,1):a;this.phys={modo:us[this.modeTarget],intensidad:n(t.intensidad,this.phys.intensidad),velocidad:n(t.velocidad,this.phys.velocidad),turbulencia:n(t.turbulencia,this.phys.turbulencia),densidad:n(t.densidad,this.phys.densidad)}}setKeywords(t=[]){this.keywords=new Set(t.map(Sn).filter(Boolean))}addCorpus(t){const e=(t||"").replace(/\s+/g," ").trim();e&&(this.corpusChars===0&&(this.corpus=""),this.corpus=(this.corpus+"  "+e).slice(-6e3),this.corpusChars+=e.length,this.cursorC=Math.max(0,this.corpus.length-e.length-2))}_nextCorpusChar(){const t=this.corpus,e=Math.max(0,t.length-2400),n=t.length-e;for(let i=0;i<12;i++){const a=t[e+this.cursorC++%n];if(a&&a.trim())return a}return"·"}_recycleGlyph(t){const e=this._nextCorpusChar();this.slot[t]=this.atlas.slot(this._u(e),this._k(this.seed[t]<.64?"serif":"mono")),this.tint[t]=So(this.seed[t]*7.31)*.85,this.accent[t]=Math.random()<this.accentUse*.22?1:0,this.metaDirty=!0}_k(t){return this.brandAll?t==="serif"?"brandText":"brand":t}_u(t){return this.brandUpper?String(t).toUpperCase():t}_allocParticle(t=!1){const e=this.N;let n=-1,i=-1;for(let a=0;a<900;a++){const o=1+(this.allocCursor+a)%(e-1),r=this.state[o];if(r===Ne){if(t?this.alpha[o]>.15:this.alpha[o]<.12){n=o;break}i<0&&(i=o)}else r===ei&&i<0&&this.time<this.delay[o]&&(i=o)}if(n<0&&(n=i),n<0){let a=-1,o=-1,r=-1;for(let l=0;l<e-1;l++){const c=1+(this.allocCursor+l)%(e-1),u=this.state[c];if(u===Ne){n=c;break}u===Un?a<0&&this.cellOf[c]>0&&(a=c):u===ei?o<0&&(o=c):r<0&&u!==Ss&&u!==yo&&u!==yi&&(r=c)}if(n<0&&a>=0){const l=this.backdrop?.cells[this.cellOf[a]-1];l&&l.i===a&&(l.i=-1,l.at=this.time+2),n=a}n<0&&(n=o>=0?o:r)}return n<0?-1:(this.cellOf[n]=0,this.allocCursor=n+1,this._unrest(n),this.state[n]=Ss,n)}_newLine(t){return{itemId:t,rows:[[]],text:"",releaseAt:1/0,completed:!1}}typeDelta(t,e,{stagger:n=0,level:i=null}={}){if(!e)return;(!this.line||this.line.itemId!==t||this.line.completed)&&(this.line&&this.releaseLine(),this.line=this._newLine(t));const a=this.line,o=this.time,r=this.lineSize,l=Kt(i??Math.max(.18,this.rms),0,1),c=r*.26;let u=0;for(const h of e){let d=a.rows[a.rows.length-1];if(h===`
`){d.length&&a.rows.push([]);continue}if(!h.trim()){d.length&&d[d.length-1].i!==-1&&d.push({i:-1,adv:c});continue}const f=this._allocParticle();if(f<0)break;const g=this.atlas.slot(this._u(h),this._k("serif"));if(this.slot[f]=g,this.pslot[f]=-1,this.tint[f]=0,this.accent[f]=0,this.birth[f]=o+u*n,this.delay[f]=o+u*n,this.level[f]=l,this.tsize[f]=r,this.rot[f]=0,this.vx[f]=this.vy[f]=this.vz[f]=0,this.metaDirty=!0,d.push({i:f,adv:this.atlas.adv(g)*r*1.02,fresh:!0}),u++,d.reduce((m,p)=>m+p.adv,0)>this.lineMaxW){let m=d.length-1;for(;m>0&&d[m].i!==-1;)m--;const p=m>0?d.splice(m+1):d.splice(d.length-1);m>0&&d.pop(),a.rows.push(p)}}for(a.text+=e;a.rows.length>3;){const h=a.rows.shift();this._releaseEntries(h);for(const d of h)d.i>=0&&(this.py[d.i]+=r*.98)}this._layoutLine()}_layoutLine(){const t=this.line;if(!t)return;this.maskNext=0;const e=this.lineSize,n=t.rows;let i=0;for(const r of n)i=Math.max(i,r.reduce((l,c)=>l+c.adv,0));const a=e*.6,o=this.focus.cx;t.rect={x0:o-i/2-a,x1:o+i/2+a,y0:this.lineY-e*.5-a,y1:this.lineY+(n.length-.5)*e*.98+a};for(let r=0;r<n.length;r++){const l=n[r];let c=0;for(const d of l)c+=d.adv;let u=o-c/2;const h=this.lineY+(n.length-1-r)*e*.98;for(const d of l){const f=u+d.adv/2;u+=d.adv,!(d.i<0)&&(this.tx[d.i]=f,this.ty[d.i]=h,this.tz[d.i]=0,this.px[d.i]=f,this.py[d.i]=h,d.fresh&&(this.px[d.i]=f,this.py[d.i]=h,this.pz[d.i]=0,this.alpha[d.i]=this.delay[d.i]<=this.time?1:0,this.size[d.i]=e,d.fresh=!1))}}}completeLine(t,e){const n=(e||"").replace(/\s+/g," ").trim();if(!n)return;const i=a=>a.replace(/\s+/g,"").toLowerCase();if(!this.line||this.line.itemId!==t)this.typeDelta(t,n,{stagger:.022});else if(i(this.line.text)!==i(n)){const a=this.line;this.line=null;for(const o of a.rows)this._releaseEntries(o,!0,!0);this.typeDelta(t,n,{stagger:.008,level:.15})}this.line&&(this.line.completed=!0,this.line.releaseAt=this.time+Kt(1.8+n.length*.035,2.2,5.5)),this.addCorpus(n)}_releaseEntries(t,e=!1,n=!1){for(const i of t){if(i.i<0)continue;const a=i.i;this.state[a]=Ne,this.vx[a]=(Math.random()-.5)*24,this.vy[a]=e?0:12+Math.random()*30,this.vz[a]=(Math.random()-.5)*40,this.life[a]=0,e&&(this.alphaT[a]=0),n&&(this.alpha[a]=0)}}discardLine(t){if(this.line&&this.line.itemId===t){const e=this.line;this.line=null;for(const n of e.rows)this._releaseEntries(n,!0)}this.wordBufs.delete(t),this.wordSeen.delete(t)}releaseLine(){const t=this.line;if(!t)return;let e=1/0,n=-1/0,i=-1/0;for(const a of t.rows){for(const o of a)o.i<0||(e=Math.min(e,this.px[o.i]-o.adv/2),n=Math.max(n,this.px[o.i]+o.adv/2),i=Math.max(i,this.py[o.i]+this.lineSize*.3));this._releaseEntries(a)}this.line=null,isFinite(e)&&(this.shelf={x0:e,x1:n,y:i,until:this.time+14},this._recomputeFloor())}_stream(t,e){const n=(t&&t.trim()?t.trim():this.corpus.slice(-400)).replace(/\s+/g," ").replace(/ \/ /g,"  ")+"   ",i=new Uint8Array(n.length);if(this.keywords.size){const o=/[\p{L}\p{N}]+/gu;let r;for(;r=o.exec(n);)this.keywords.has(Sn(r[0]))&&i.fill(1,r.index,r.index+r[0].length)}let a=0;return()=>{for(let o=0;o<n.length+1;o++){const r=a++%n.length,l=n[r];if(!(e&&l===" "))return[l,i[r]]}return["·",0]}}formFigure(t,e){const n=this.time;this.releaseFigure(!0);const i=this.atlas,a=t.bbox||{x:0,y:0,w:xt,h:xt},o=Math.min(this.H*.74/a.h,this.focus.w*.84/a.w)*Kt(+e.escala||1,.2,1.5),r=a.x+a.w/2,l=a.y+a.h/2,c=this.focus.cx,u=Number.isFinite(e.cy)?e.cy*this.H:this.H*.055,h=e.tipografia||"mixta",d=e.estilo==="marca"||this.brandAll;this.brandUpper&&(e={...e,mayusculas:!0});const f=d?"brandText":h==="mono"?"mono":"serif",g=d?"brand":h==="serif"?"serif":"mono";e.mayusculas&&(e={...e,verso:(e.verso||"").toUpperCase(),palabras_clave:(e.palabras_clave||[]).map(z=>z.toUpperCase())});const _=e.relleno||"ambos",m=this.accentUse>0;let p=0;if(this.line)for(const z of this.line.rows)for(const U of z)U.i>=0&&p++;const w=Math.max(0,this.N-1-p-Math.round(this.N*.06)),S=[];let M=0;if(e.estilo==="ascii"&&t.mask)M=this._asciiTargets(S,t,e,o,r,l,c,u,w);else if(_!=="volumen"||t.interior.length===0){const z=this._stream(e.verso,!1),U=Kt(this.H*.027,16,36),O=U*.28/o;for(const W of t.polylines){let st=0,nt=0;for(;st<W.length&&S.length/11<w;){const[lt,Rt]=z();if(lt===" "){st+=O;continue}const Xt=i.slot(lt,f),N=i.adv(Xt)*U/o,ht=st+N/2;if(ht>W.length)break;const yt=sg(W,ht,nt);nt=yt.index,S.push((yt.x-r)*o+c,(l-yt.y)*o+u,8,Math.atan2(-yt.ty,yt.tx),U,1,0,Xt,m&&Rt?1:0,0,M++),st+=N*1.04}}const B=t.edges;if(B&&B.length){const W=U*.8/o,st=new Set;for(let nt=0;nt<B.length&&S.length/11<w;nt+=4){const lt=(B[nt]/W|0)*1e5+(B[nt+1]/W|0);if(st.has(lt))continue;st.add(lt);let[Rt,Xt]=z();for(;Rt===" ";)[Rt,Xt]=z();let N=Math.atan2(-B[nt+3],B[nt+2]);N>Math.PI/2?N-=Math.PI:N<-Math.PI/2&&(N+=Math.PI),S.push((B[nt]-r)*o+c,(l-B[nt+1])*o+u,8,N,U*.9,1,0,i.slot(Rt,f),m&&Xt?1:0,0,M++)}}}const R=S.length/11;if(_!=="contorno"&&e.estilo!=="ascii"){const z=t.interior,U=z.length/3,O=w-R,B=U>O?O/U:1,W=this._stream((e.palabras_clave||[]).join(" ")+" "+(e.verso||""),!0),st=t.spacing*o;for(let nt=0;nt<U;nt++){if(B<1&&Math.random()>B)continue;const lt=z[nt*3+2],[Rt,Xt]=W(),N=i.slot(Rt,g);S.push((z[nt*3]-r)*o+c,(l-z[nt*3+1])*o+u,(lt-.5)*this.depth*.85,(Math.random()-.5)*.12,st*(.95+1.45*lt),.16+.66*lt,(1-lt)*.9,N,m&&Xt&&Math.random()<.5?1:0,1,nt)}}let P=S.length/11;if(P===0)return;const T=[];for(let z=1;z<this.N;z++)(this.state[z]===Ne||this.state[z]===ei)&&T.push(z);T.sort((z,U)=>this.alpha[U]-this.alpha[z]),P=Math.min(P,T.length);const b=T.slice(0,P),x=new Float32Array(this.N);for(const z of b)x[z]=Math.atan2(this.py[z]-u,this.px[z]-c);b.sort((z,U)=>x[z]-x[U]);const y=Array.from({length:S.length/11},(z,U)=>U).slice(0,P),I=new Float32Array(S.length/11);let V=1;for(const z of y)I[z]=Math.atan2(S[z*11+1]-u,S[z*11]-c),V=Math.max(V,Math.hypot(S[z*11]-c,S[z*11+1]-u));y.sort((z,U)=>I[z]-I[U]);for(let z=0;z<P;z++){const U=b[z],O=y[z]*11;this._unrest(U),this.state[U]=ei,this.tx[U]=S[O],this.ty[U]=S[O+1],this.tz[U]=S[O+2],this.trot[U]=S[O+3],this.tsize[U]=S[O+4],this.talpha[U]=S[O+5],this.ptint[U]=S[O+6],this.pslot[U]=S[O+7],this.paccent[U]=S[O+8];const B=Math.hypot(S[O]-c,S[O+1]-u)/V;this.delay[U]=S[O+9]===2?n+.5+3.2*(S[O+10]/Math.max(1,M)):S[O+9]===0?n+.9+2.6*(S[O+10]/Math.max(1,M)):n+1.4+2.2*B+Math.random()*.4}this.metaDirty=!0;const H=e.modo_visual==="concreto";this.figureDensity=H?.18:.62,this.figureAlpha=H?1:.78,this.figure={k:o,cx:c,cy:u,ox:r,oy:l,top:t.top,mask:t.mask||null,rect:{x0:(a.x-r)*o+c,x1:(a.x+a.w-r)*o+c,y0:(l-a.y-a.h)*o+u,y1:(l-a.y)*o+u},until:e.permanente?1/0:n+Kt(+e.duracion_s||14,6,40)+3.5,name:e.figura||"",count:P},this._recomputeFloor(),this.onTransition?.(.7),this.onFigure?.(t,this.figure)}_asciiTargets(t,e,n,i,a,o,r,l,c){const u=this.atlas,h=n.estilo==="marca"||this.brandAll?"brand":"mono",f=[...new Set(((n.verso||"")+Tr).replace(/\s/g,""))].map(b=>u.slot(b,h)).sort((b,x)=>u.ink[b]-u.ink[x]),g=e.res,_=e.bbox,m=Math.round(Kt(+n.ascii_filas||40,20,110)),p=_.h/m,w=p*.62,S=Math.max(1,Math.floor(_.w/w)),M=p*i*1.7,{mask:R,lum:P}=e;let T=0;for(let b=0;b<m;b++)for(let x=0;x<S;x++){if(t.length/11>=c)return T;const y=_.x+(_.w-S*w)/2+x*w,I=_.y+b*p;let V=0,H=0;for(const[O,B]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const W=Math.min(g-1,Math.max(0,Math.round(y+O*w))),st=Math.min(g-1,Math.max(0,Math.round(I+B*p)));V+=R[st*g+W]/4,H+=P[st*g+W]/4}if(V<.12&&Math.random()>.015)continue;const z=Kt(V*(.3+.7*H)+(Math.random()-.5)*.08,0,1),U=f[Math.min(f.length-1,Math.floor(z*f.length))];t.push((y+w/2-a)*i+r,(o-(I+p/2))*i+l,0,0,M,.55+.45*z,0,U,0,2,T++)}return T}releaseFigure(t=!0){if(!this.figure)return;this.onRelease?.(this.figure);const{cx:e,cy:n}=this.figure;for(let i=1;i<this.N;i++)if(this.state[i]===ei&&(this.state[i]=Ne,this.pslot[i]=-1,this.life[i]=Math.random()*2,t)){const a=this.px[i]-e,o=this.py[i]-n,r=Math.hypot(a,o)+1,l=30+Math.random()*90;this.vx[i]+=a/r*l,this.vy[i]+=o/r*l+15,this.vz[i]+=(Math.random()-.5)*140}this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.transitionBoost=1,this.onTransition?.(.45),this._recomputeFloor()}_recomputeFloor(){const t=this.figure,e=this.shelf&&this.shelf.until>this.time?this.shelf:null;for(let n=0;n<ws;n++){const i=-this.W/2+(n+.5)*this.colW;let a=-this.H/2+4+5*Math.sin(n*.11)+3*Math.sin(n*.37);if(t){const o=Math.round((i-t.cx)/t.k+t.ox);o>=0&&o<xt&&t.top[o]>=0&&(a=Math.max(a,t.cy+(t.oy-t.top[o])*t.k))}e&&i>=e.x0&&i<=e.x1&&(a=Math.max(a,e.y)),this.floorBase[n]=a}this._releaseAllResting()}_releaseAllResting(){for(let t=0;t<this.N;t++)this.rest[t]>0&&(this.rest[t]=0);this.accum.fill(0),this.restingActive=!1}_unrest(t){if(this.rest[t]>0){const e=this.restCol[t];this.accum[e]=Math.max(0,this.accum[e]-this.restH[t]),this.rest[t]=0}}_respawn(t,e){const n=this.W,i=this.H;if(this._unrest(t),this.keepFall[t]=0,e===ni)this.px[t]=(Math.random()-.5)*n*1.02,this.py[t]=i/2+20+Math.random()*i*.3,this.vx[t]=0,this.vy[t]=-40;else if(e===Xi){const a=Math.random()*Ea,o=15+Math.random()*110;this.px[t]=Math.cos(a)*o,this.py[t]=-i*.08+Math.sin(a)*o,this.vx[t]=this.vy[t]=0}else this.px[t]=(Math.random()-.5)*n,this.py[t]=(Math.random()-.5)*i,this.vx[t]=this.vy[t]=0;this.pz[t]=(this.seed[t]-.5)*260,this.vz[t]=0,this.alpha[t]=0,this.life[t]=0,this._recycleGlyph(t)}update(t,e){t=Math.min(t,1/20),this.time=e;const n=this.uniforms;n.uTime.value=e,n.uSlots.value=this.atlas.next;const i=1-Math.exp(-t*.9);n.uBase.value.lerp(this.paletteTarget.base,i),n.uSecond.value.lerp(this.paletteTarget.second,i),n.uAccent.value.lerp(this.paletteTarget.accent,i);const a=1-Math.exp(-t*.8);let o=0;for(let L=0;L<4;L++)this.modeW[L]+=((L===this.modeTarget?1:0)-this.modeW[L])*a,this.modeW[L]>this.modeW[o]&&(o=L);const r=this.modeW[ni],l=this.modeW[bo],c=this.modeW[Xi],u=this.modeW[qi];r<.45&&this.restingActive&&this._releaseAllResting(),this.transitionBoost*=Math.exp(-t*.7),this.figure&&e>this.figure.until&&this.releaseFigure(!0),this.shelf&&e>this.shelf.until&&(this.shelf=null,this._recomputeFloor()),this.line&&e>this.line.releaseAt&&this.releaseLine(),e>=this.maskNext&&(this.maskNext=e+.06,this._maskUpdate(e)),this._bdUpdate(t,e),this._breakingUpdate(e),this.flow.length&&this._flowUpdate(t,e),this.sparse.length&&this._sparseUpdate(e);const{intensidad:h,velocidad:d,turbulencia:f,densidad:g}=this.phys,m=Kt(.1+this.corpusChars/2600,.1,1)*(.3+.7*g)*this.figureDensity*this.sceneDensity*(r>.5?.75:1)*(this.shape?.12:1),p=.42+.4*h,w=this.W,S=this.H,M=w/2,R=S/2,P=this.wmask&&this.wmask.any?this.wmask:null,T=this.gridCols,b=this.gridRows;if(l>.02){this.gCount.fill(0),this.gSx.fill(0),this.gSy.fill(0),this.gVx.fill(0),this.gVy.fill(0);for(let L=1;L<this.N;L++){if(this.state[L]!==Ne||this.alpha[L]<.01)continue;const k=Kt(Math.floor((this.px[L]+M)/ii+1),0,T-1)+Kt(Math.floor((this.py[L]+R)/ii+1),0,b-1)*T;this.gCount[k]++,this.gSx[k]+=this.px[L],this.gSy[k]+=this.py[L],this.gVx[k]+=this.vx[L],this.gVy[k]+=this.vy[L]}}const x=[];for(let L=0;L<3;L++)x.push(w*.3*Math.sin(e*.07*(L+1)+L*2.1),S*.26*Math.cos(e*.09*(L+1.3)+L*1.7),L%2?1:-1);const y=0,I=-S*.08,V=.62*Math.max(w,S),{px:H,py:z,pz:U,vx:O,vy:B,vz:W,rot:st,size:nt,alpha:lt,alphaT:Rt,state:Xt,seed:N,seed2:ht}=this,yt=this.posRot,gt=this.data,Ft=1-Math.exp(-t*2.2),Bt=1-Math.exp(-t*3),Vt=1-Math.exp(-t*3.5),se=1-Math.exp(-t*11);let Jt=0;for(let L=0;L<this.N;L++){const k=Xt[L],ne=N[L],kt=L*4;if(k===yo)this._updateCursor(t,e);else if(k===Ss)H[L]+=(this.tx[L]-H[L])*se,z[L]+=(this.ty[L]-z[L])*se,U[L]+=(this.tz[L]-U[L])*se,st[L]+=ma(0,st[L])*se,nt[L]+=(this.tsize[L]-nt[L])*se,e>=this.delay[L]?(lt[L]<.5&&this.delay[L]>e-t*1.5&&(lt[L]=1),Rt[L]=1):Rt[L]=0,lt[L]+=(Rt[L]-lt[L])*se;else if(k===ei&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const At=Math.sin(e*.8+ne*40)*1.6,ee=Math.cos(e*.7+ne*23)*1.6;let Ct=1;if(this.glitchMoves)Ct=this._glitchMove(L,e,At,ee);else{const D=3.6+ne*2.6,E=D*D,q=2*D;O[L]+=(E*(this.tx[L]+At-H[L])-q*O[L])*t,B[L]+=(E*(this.ty[L]+ee-z[L])-q*B[L])*t,W[L]+=(E*(this.tz[L]-U[L])-q*W[L])*t,H[L]+=O[L]*t,z[L]+=B[L]*t,U[L]+=W[L]*t}st[L]+=ma(this.trot[L],st[L])*(Ct?Vt:1),nt[L]+=(this.tsize[L]-nt[L])*(Ct?Bt:.5),Rt[L]=this.talpha[L]*this.figureAlpha,Ct?lt[L]+=(Rt[L]-lt[L])*Ft:lt[L]=Rt[L]*(Math.random()<.3?.15:1)}else if((k===yi||k===Me||k===Un)&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const At=k===yi,ee=At?.8:this.wallMode||k===Un?0:2.5,Ct=this.grp[L],D=Math.sin(e*(At?.6:.17)+Ct*40)*ee,E=Math.cos(e*(At?.5:.13)+Ct*23)*ee;let q=1;if(this.glitchMoves)q=this._glitchMove(L,e,D,E);else{const et=At?3+ne*1.4:2.6,ot=et*et,tt=2*et;O[L]+=(ot*(this.tx[L]+D-H[L])-tt*O[L])*t,B[L]+=(ot*(this.ty[L]+E-z[L])-tt*B[L])*t,W[L]+=(ot*(this.tz[L]-U[L])-tt*W[L])*t,H[L]+=O[L]*t,z[L]+=B[L]*t,U[L]+=W[L]*t}st[L]+=ma(this.trot[L],st[L])*(q?Vt:1),nt[L]+=(this.tsize[L]-nt[L])*(q?Bt:.5),Rt[L]=this.talpha[L],q?lt[L]+=(Rt[L]-lt[L])*(At||k===Un?Ft*2:1-Math.exp(-t*(this.sparseMode?1.75:1.4))):lt[L]=Rt[L]*(Math.random()<.3?.15:1)}else{const At=k!==Ne,ee=At||ht[L]<m||this.keepFall[L]===1;if(!ee&&lt[L]<.004){this.rest[L]>0&&this._unrest(L),lt[L]=0,gt[kt+1]=0;continue}let Ct=0,D=0,E=0,q=st[L];const et=this.rest[L]>0;let ot=1;if(!et&&(this.transitionBoost>.02||f>.01)){const St=Eo(H[L],z[L],e*.6,.0042),at=22*f+150*this.transitionBoost;Ct+=St.x*at,D+=St.y*at}if(r>.01){if(this.rest[L]>0)this.rest[L]-=t,z[L]=this.restY[L],O[L]*=.5,B[L]=0,this.rest[L]<=0&&(this.rest[L]=1e-6,this._respawn(L,ni));else{const St=-(26+70*ne)*(.45+d*1.4);D+=(St-B[L])*1.6*r,Ct+=(Math.sin(e*.6+ne*40)*7-O[L])*.7*r}o===ni&&(q=Math.sin(e*.7+ne*30)*.05)}if(l>.01){const St=(H[L]+M)/ii+.5,at=(z[L]+R)/ii+.5,rt=Kt(Math.floor(St),0,T-2),Pt=Kt(Math.floor(at),0,b-2),Ut=Kt(St-rt,0,1),_t=Kt(at-Pt,0,1),zt=rt+Pt*T,mt=zt+1,ct=zt+T,F=ct+1,ut=this.gCount,Q=this.gVx,it=this.gVy,ft=(1-Ut)*(1-_t),Mt=Ut*(1-_t),Ht=(1-Ut)*_t,re=Ut*_t,ge=ut[zt]*ft+ut[mt]*Mt+ut[ct]*Ht+ut[F]*re;let Yt=0,_e=0;if(ge>.5){const ui=(Q[zt]*ft+Q[mt]*Mt+Q[ct]*Ht+Q[F]*re)/ge,Je=(it[zt]*ft+it[mt]*Mt+it[ct]*Ht+it[F]*re)/ge;Yt+=(ui-O[L])*.5,_e+=(Je-B[L])*.5;const yn=((ut[mt]-ut[zt])*(1-_t)+(ut[F]-ut[ct])*_t)/ii,fe=((ut[ct]-ut[zt])*(1-Ut)+(ut[F]-ut[mt])*Ut)/ii,jn=420*(.5+h);Yt-=Kt(yn*jn,-140,140),_e-=Kt(fe*jn,-140,140)}const Oe=Eo(H[L]*1.7+ne*500,z[L]*1.7,e*.8,.006);Yt+=Oe.x*45,_e+=Oe.y*45;const xn=L%3*3,Mn=x[xn]-H[L],De=x[xn+1]-z[L],Ze=Math.hypot(Mn,De)+30,qn=(60+110*d)*x[xn+2];Yt+=Mn/Ze*(40+50*h)-De/Ze*qn*.9,_e+=De/Ze*(40+50*h)+Mn/Ze*qn*.9,H[L]>M*.94&&(Yt-=(H[L]-M*.94)*3),H[L]<-M*.94&&(Yt-=(H[L]+M*.94)*3),z[L]>R*.92&&(_e-=(z[L]-R*.92)*3),z[L]<-R*.92&&(_e-=(z[L]+R*.92)*3),Ct+=Yt*l,D+=_e*l,o===bo&&Math.abs(O[L])+Math.abs(B[L])>8&&(q=Kt(Math.atan2(B[L],Math.abs(O[L])),-.6,.6))}if(c>.01){const St=H[L]-y,at=z[L]-I,rt=Math.hypot(St,at)+1,Pt=(50+150*d)*(.55+.45*ne)*(1+120/(rt+60)),Ut=-at/rt*Pt+St/rt*Pt*.17,_t=St/rt*Pt+at/rt*Pt*.17+16;Ct+=(Ut-O[L])*2.2*c,D+=(_t-B[L])*2.2*c,E+=((Math.sin(Math.atan2(at,St)*2+e*.35+ne*6)*rt*.28-U[L])*.7-W[L]*.6)*c,o===Xi&&(q=Math.atan2(B[L],O[L]))}if(u>.01){const St=Eo(H[L]+913,z[L]-377,e*.9,.0105),at=50+140*f;Ct+=(St.x*at+(24+22*Math.sin(e*.05)-O[L])*.45)*u,D+=(St.y*at+(7-B[L])*.4)*u,this.life[L]+=t*u;const rt=5+ne*9,Pt=this.life[L]/rt;ot=1-u+u*Math.min(1,this.life[L]*1.2)*(1-Kt((Pt-.55)/.45,0,1)),o===qi&&(q=st[L]+(ne-.5)*1.4*t*20),o===qi&&Pt>1&&!At&&this._respawn(L,qi)}o!==Xi&&(E+=((ne-.5)*260-U[L])*.3-W[L]*.6),O[L]+=Ct*t,B[L]+=D*t,W[L]+=E*t;const tt=Math.exp(-t*(.35+.5*l));O[L]*=tt,B[L]*=tt,W[L]*=tt;const Lt=260+200*this.transitionBoost,G=O[L]*O[L]+B[L]*B[L];if(G>Lt*Lt){const St=Lt/Math.sqrt(G);O[L]*=St,B[L]*=St}if(this.rest[L]>0?(O[L]=B[L]=0,z[L]=this.restY[L]):(H[L]+=O[L]*t,z[L]+=B[L]*t),U[L]+=W[L]*t,!At)if(o===ni){if(this.rest[L]<=0&&B[L]<0){const St=Kt((H[L]+M)/this.colW|0,0,ws-1),at=this.floorBase[St]+this.accum[St],rt=nt[L]*.32;z[L]-rt<at&&z[L]-rt>at-40&&this.accum[St]<S*.32&&(z[L]=at+rt,this.rest[L]=2.5+ne*9*(.5+h),this.restY[L]=z[L],this.restCol[L]=St,this.restH[L]=nt[L]*.55,this.accum[St]+=this.restH[L],B[L]=0,this.restingActive=!0)}z[L]<-R-60&&this._respawn(L,ni)}else o===Xi?(Math.hypot(H[L]-y,z[L]-I)>V||z[L]>R+120)&&this._respawn(L,Xi):(Math.abs(H[L])>M+160||Math.abs(z[L])>R+160)&&this._respawn(L,o===qi?qi:bo);st[L]+=ma(q,st[L])*Vt;const Tt=At?nt[L]:this._ambientSize(L);if(nt[L]+=(Tt-nt[L])*Bt,Rt[L]=ee?p*(.3+.7*So(ne*13.7))*ot:0,P&&lt[L]+Rt[L]>.02){const St=nt[L]*.2,at=nt[L]*.15;for(let rt=0;rt<5;rt++){const Pt=H[L]+(rt===1?-St:rt===2?St:0),Ut=z[L]+(rt===3?-at:rt===4?at:0),_t=Math.floor((Pt-P.x0)/P.cw),zt=Math.floor((P.top-Ut)/P.rh);if(_t>=0&&_t<P.colsN&&zt>=0&&zt<P.rowsN&&P.m[zt*P.colsN+_t]){Rt[L]=0,lt[L]*=.3;break}}}lt[L]+=(Rt[L]-lt[L])*Ft}yt[kt]=H[L],yt[kt+1]=z[L],yt[kt+2]=U[L],yt[kt+3]=st[L],gt[kt]=nt[L];const Wt=this.state[L];gt[kt+1]=lt[L]*(Wt===Ne||Wt===Un?this.gainFondo:Wt===ei?this.gainCosas:this.gainPalabras),gt[kt+2]=this.slot[L],gt[kt+3]=this.tint[L],lt[L]>.01&&Jt++}if(this.metaDirty){const L=this.meta;for(let k=0;k<this.N;k++){const ne=k*4;L[ne]=this.birth[k],L[ne+1]=this.seed[k],L[ne+2]=this.accent[k],L[ne+3]=this.level[k]}this.aMeta.needsUpdate=!0,this.metaDirty=!1}this.aPosRot.needsUpdate=!0,this.aData.needsUpdate=!0,this.atlas.flush(),this.visible=Jt}_updateCursor(t,e){const i=this.line;let a=0,o=this.lineY;if(i){const u=i.rows[i.rows.length-1];let h=0;for(const d of u)h+=d.adv;a=h/2+this.lineSize*.18}const r=1-Math.exp(-t*14);this.px[0]+=(a-this.px[0])*r,this.py[0]+=(o-this.py[0])*r,this.pz[0]=0,this.rot[0]=0;const l=this.cursorEnabled&&(this.speaking||e<this.speakingUntil||i&&!i.completed),c=.5+.5*Math.sin(e*5.5);this.alphaT[0]=l?Kt(.18+c*.15+this.rms*1.3,0,.95):0,this.alpha[0]+=(this.alphaT[0]-this.alpha[0])*(1-Math.exp(-t*10)),this.size[0]=this.lineSize*(.92+this.rms*.5)}_glitchMove(t,e,n,i){const a=this.tx[t]+n-this.px[t],o=this.ty[t]+i-this.py[t],r=a*a+o*o;if(r<9)return this.px[t]+=a,this.py[t]+=o,this.pz[t]+=(this.tz[t]-this.pz[t])*.3,this.vx[t]=this.vy[t]=this.vz[t]=0,1;const l=Math.floor(e*12+this.seed[t]*5);if(l!==this.gph[t]){this.gph[t]=l;const c=Math.sqrt(r),u=c<30?1:.28+.45*Math.random(),h=Math.floor(this.py[t]/36),d=(So(Math.sin(h*12.9898+l*78.233)*43758.5453)-.5)*Math.min(160,c*.7);this.px[t]+=a*u+(u<1?d:0),this.py[t]+=o*u,this.pz[t]+=(this.tz[t]-this.pz[t])*u,this.vx[t]=this.vy[t]=this.vz[t]=0}return 0}setBackdrop(t,{fall:e=!0}={}){this.backdropOn=!!t,t||(this.clearWallFx(),this._bdClear(e))}setBackdropHoles(t=[]){this.backdropHoles=t}setShape(t,{polaridad:e="negativo",duracion:n=20,chars:i=!1,glifos:a="brillo"}={}){if(!t||!t.tone&&!t.length){this.shape&&this.onTransition?.(.45),this.shape=null;return}const o=t.tone&&["rampa","hibrido","estructura"].includes(a)?a:null,r=i||o||e==="positivo"?"positivo":"negativo";this.shapeId=(this.shapeId||0)+1,t.tone?this.shape={tone:t.tone,accent:t.accent,gw:t.gw,gh:t.gh,pol:r,id:this.shapeId,until:this.time+n,glifos:o}:this.shape={grid:t,gw:Math.max(...t.map(l=>l.length)),gh:t.length,pol:r,chars:i,id:this.shapeId,until:this.time+n},this.bdFill=null,this.onTransition?.(o?.3:.75)}setBackdropFill(t){this.bdFill=t>0?{t0:this.time,dur:t}:null}_shapeGlyphPrep(t){const e=this.backdrop,n=this.atlas,i=new Set(Tr);for(let a=0;a<e.cells.length&&i.size<70;a+=3)e.cells[a].ch!==" "&&i.add(e.cells[a].ch);if(t.ramp=[...i].sort((a,o)=>n.ink[n.slot(a,e.kind)]-n.ink[n.slot(o,e.kind)]),t.glifos==="estructura"){const{gw:a,gh:o,tone:r}=t;t.gx=new Float32Array(a*o),t.gy=new Float32Array(a*o);const l=(c,u)=>r[Kt(u,0,o-1)*a+Kt(c,0,a-1)];for(let c=0;c<o;c++)for(let u=0;u<a;u++)t.gx[c*a+u]=l(u+1,c)-l(u-1,c),t.gy[c*a+u]=(l(u,c+1)-l(u,c-1))*.5}}_shapeGlyph(t,e,n,i){const a=this.backdrop;t.ramp||this._shapeGlyphPrep(t);const o=r=>t.ramp[Math.min(t.ramp.length-1,Math.floor(Kt((r-.1)/.9,0,.999)*t.ramp.length))];if(e.gch=null,e.gcls=-1,e.gk=a.kind,e.acc=0,t.glifos==="hibrido"){e.gcls=i<.26?0:i<.46?1:i<.7?2:3,e.alpha=[.42,.55,.76,.92][e.gcls],e.gcls===3&&(e.gk="bold");return}if(t.glifos==="estructura"&&n>=0){const r=t.gx[n],l=t.gy[n];if(Math.hypot(r,l)>.2){const c=(Math.atan2(l,r)*180/Math.PI+180)%180;e.gch=c<22.5||c>=157.5?"|":c<67.5?"/":c<112.5?"_":"\\",e.gk="bold",e.alpha=1,e.acc=this.edgeAccent?1:0;return}e.gch=o(i),e.alpha=.4+.45*i;return}e.gch=o(i),e.alpha=.55+.45*i}_shapeEdge(t,e){const n=this.backdrop;return this._shapeHides(t+n.cw,e)||this._shapeHides(t-n.cw,e)||this._shapeHides(t,e+n.rh)||this._shapeHides(t,e-n.rh)}_shapeHides(t,e){if(this.shape.tone){const a=this._toneIndex(t,e),o=a<0?0:this.shape.tone[a];return this.shape.pol==="positivo"?o<.1:o>.5}const n=this._shapeChar(t,e),i=this.shape.chars?!!n&&n!==" ":n==="#";return this.shape.pol==="positivo"?!i:i}_toneIndex(t,e){const n=this.shape,i=this.backdrop,a=(i.top-i.bottom)/n.gh,o=a/2,r=Math.floor((t-(this.focus.cx-o*n.gw/2))/o),l=Math.floor((i.top-e)/a);return r>=0&&r<n.gw&&l>=0&&l<n.gh?l*n.gw+r:-1}_shapeChar(t,e){const n=this.shape,i=this.backdrop;let a,o;if(n.chars)a=Math.floor((t-(this.focus.cx-n.gw*i.cw/2))/i.cw),o=Math.floor((i.top-e)/i.rh-(i.rowsN-n.gh)/2);else{const r=(i.top-i.bottom)/n.gh,l=r/2;a=Math.floor((t-(this.focus.cx-l*n.gw/2))/l),o=Math.floor((i.top-e)/r)}return a>=0&&o>=0&&o<n.gh&&n.grid[o][a]||null}_bdGeom(){const t=Math.round(Kt(this.bdRows,10,60)),e=this.H*.45,n=-this.H*.45,i=(e-n)/t,a=i*1.12,o=this._k("mono"),r=this.atlas.adv(this.atlas.slot("M",o))*a,l=Math.max(8,Math.floor(this.W*.94/r));return{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:o,cw:r,colsN:l,x0:-(l*r)/2,x1:l*r/2}}_bdBuild(){const{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:o,cw:r,colsN:l,x0:c,x1:u}=this._bdGeom(),h=[];for(let f=0;f<t;f++)for(let g=0;g<l;g++)h.push({x:c+(g+.5)*r,y:e-(f+.5)*i,ch:" ",i:-1,at:0,k:h.length});this.backdrop={rowsN:t,colsN:l,rh:i,size:a,cw:r,kind:o,cells:h,top:e,bottom:n,x0:c,x1:u,tick:0,ver:this.corpusChars,next:null,rw:0,fx:new Uint8Array(h.length),fxVer:-1};const d=this._bdText(h.length);h.forEach((f,g)=>f.ch=d[g]||" ")}_bdText(t){const e=this.corpus.slice(-1600).split(/\s+/).filter(Boolean).slice(-60);e.length||e.push("flat");let n="",i=Math.random()*e.length|0;for(;n.length<t;)n+=e[i++%e.length]+" ";return this._u(n)}_bdUpdate(t,e){if(!this.backdropOn)return;this.backdrop||this._bdBuild();const n=this.backdrop;if(n.tick+=t,n.tick<.06)return;const i=n.tick;if(n.tick=0,this.corpusChars!==n.ver&&!n.next&&(n.next=this._bdText(n.cells.length),n.rw=0,n.ver=this.corpusChars),n.next){for(let d=0,f=Math.max(70,Math.round(Math.max(1e3,n.cells.length/6)*i));d<f&&n.rw<n.cells.length;d++,n.rw++){const g=n.cells[n.rw];g.ch=n.next[n.rw]||" ",!(g.i<0||this.shape?.chars||this.shape?.glifos&&g.sid===this.shape.id&&(g.gch||g.ch!==" "))&&(g.ch===" "?this._bdDrop(g,e):(this.slot[g.i]=this.atlas.slot(g.ch,n.kind),this.birth[g.i]=e,g.shown=g.ch,g.sk=n.kind))}n.rw>=n.cells.length&&(n.next=null),this.metaDirty=!0}this.shape&&this.time>this.shape.until&&(this.setShape(null),this.refillSecs&&this.setBackdropFill(this.refillSecs));const a=this._bdHoles();this.wallFx?this._wallFxStep(e,a):this.bigWords.length&&this.clearWallFx(),this._fxRecompute(a);const o=n.fx,r=this.bdFill,l=r?Math.floor(n.cells.length*Kt((e-r.t0)/r.dur,.04,1)):n.cells.length;let c=Math.max(60,Math.round(Math.max(1400,n.cells.length/6)*i));for(let d=0;d<n.cells.length;d++){const f=n.cells[d];f.i>=0&&this.state[f.i]!==Un&&(f.i=-1,f.at=e+1);const g=this.shape;if(g&&f.sid!==g.id)if(f.sid=g.id,f.hide=this._shapeHides(f.x,f.y),g.tone){const w=this._toneIndex(f.x,f.y),S=w<0?0:g.tone[w];g.glifos?(this._shapeGlyph(g,f,w,S),f.i>=0&&this.birth[f.i]>e-10&&(this.birth[f.i]=e-10,this.metaDirty=!0)):(f.gch=null,f.gcls=-1,f.alpha=g.pol==="positivo"?.22+.78*S:.82*(1-.75*Math.min(1,S/.5)),f.acc=this.edgeAccent&&w>=0&&g.accent&&g.accent[w]?1:0)}else f.gch=null,f.gcls=-1,f.acc=this.edgeAccent&&!f.hide&&this._shapeEdge(f.x,f.y)?1:0,f.alpha=f.acc?1:.82;else!g&&f.sid&&(f.sid=0,f.hide=!1,f.acc=0,f.alpha=.82,f.gch&&f.ch===" "&&f.i>=0&&this._bdDrop(f,e,!1),f.gch=null,f.gcls=-1);const _=o[d];if(_===2){f.i>=0&&(this._bdDrop(f,e,!1),f.at=e+.4+Math.random()*.8);continue}if(a.length&&this._inHoles(f.x,f.y,n.cw*.5,a)||g&&f.hide||_===1||this.backdropOnlyShape&&!g){f.i>=0&&this._bdDrop(f,e,Math.random()<.05);continue}if(f.i>=0){const w=g?f.acc:0,S=g?w?1:f.alpha:.82;(this.accent[f.i]!==w||Math.abs(this.talpha[f.i]-S)>.01)&&(this.accent[f.i]=w,this.talpha[f.i]=S,this.metaDirty=!0)}let m=this.shape?.chars?this._shapeChar(f.x,f.y)||" ":f.ch,p=n.kind;g&&g.glifos&&f.sid===g.id&&(f.gch?(m=f.gch,p=f.gk):f.gcls>=0&&m!==" "&&(m=f.gcls===0?"·":f.gcls===1?m.toLowerCase():m.toUpperCase(),p=f.gk)),f.i>=0&&(f.shown!==m||(f.sk||n.kind)!==p)&&m!==" "&&(this.slot[f.i]=this.atlas.slot(m,p),g&&g.glifos||(this.birth[f.i]=e),f.shown=m,f.sk=p,this.metaDirty=!0),f.i<0&&m!==" "&&(d<l||this.shape?.chars||g?.glifos)&&e>=f.at&&c-- >0&&this._bdPlace(f,e,m,p)}const u=(.8+5*this.phys.intensidad+14*this.rms)*i;let h=Math.floor(u)+(Math.random()<u%1?1:0);for(;h-- >0;){const d=n.cells[Math.random()*n.cells.length|0];d.i>=0&&this._bdDrop(d,e)}}_bdWrite(t){this.backdrop||this._bdBuild();const e=this.backdrop,n=this.time,i=[...this._u(t+" ")];let a=e.wc||0;a%e.colsN+i.length>e.colsN&&(a=(Math.floor(a/e.colsN)+1)*e.colsN);for(let o=0;o<8;o++){const r=a%e.colsN,l=e.x0+r*e.cw,c=e.x0+(r+i.length)*e.cw,u=this._blockedEnd(l,c)??this.seams.find(d=>d>l&&d<c);if(u==null)break;const h=Math.ceil((u-e.x0)/e.cw)+1;a=h+i.length>e.colsN?(Math.floor(a/e.colsN)+1)*e.colsN:Math.floor(a/e.colsN)*e.colsN+h}for(const o of i){a%=e.cells.length;const r=e.cells[a++];r.ch=o,!(r.i<0||this.shape?.glifos&&r.sid===this.shape.id&&(r.gch||o!==" "))&&(o===" "?this._bdDrop(r,n,!1):(this.slot[r.i]=this.atlas.slot(o,e.kind),this.birth[r.i]=n,r.shown=o,r.sk=e.kind,this.talpha[r.i]=1))}e.wc=a%e.cells.length,this.onTransition?.(.15),this.metaDirty=!0}_bdPlace(t,e,n=t.ch,i=this.backdrop.kind){const a=this.backdrop,o=this._allocParticle(!1);if(o<0)return;this.state[o]=Un,this.grp[o]=0,this.px[o]=t.x+(Math.random()-.5)*a.cw*6,this.py[o]=t.y,this.pz[o]=0,this.alpha[o]=0,this.tx[o]=t.x,this.ty[o]=t.y,this.tz[o]=0,this.trot[o]=0,this.rot[o]=0,this.tsize[o]=a.size,this.size[o]=a.size,this.talpha[o]=.82,this.pslot[o]=this.atlas.slot(n,i),t.shown=n,t.sk=i,this.ptint[o]=0,this.paccent[o]=0,this.delay[o]=e+Math.random()*.4;const r=!!(this.shape&&this.shape.glifos&&t.sid===this.shape.id);this.birth[o]=r?this.delay[o]-10:this.delay[o],this.level[o]=.1,t.i=o,this.cellOf[o]=t.k+1,this.metaDirty=!0}_bdDrop(t,e,n=!0){const i=t.i;t.i=-1,t.at=e+1.5+Math.random()*5,!(i<0||this.state[i]!==Un)&&(this.cellOf[i]=0,this.state[i]=Ne,this.pslot[i]=-1,this.keepFall[i]=n?1:0,n||(this.alpha[i]*=.4),this.vx[i]=(Math.random()-.5)*10,this.vy[i]=-5,this.life[i]=0)}_bdClear(t=!0){if(this.backdrop){for(const e of this.backdrop.cells)e.i>=0&&this._bdDrop(e,this.time,t);this.backdrop=null}}_bdHoles(){const t=this.backdropHoles.slice();return this.title?.rect&&t.push(this.title.rect),this.titleFade&&(this.time<this.titleFade.until?t.push(this.titleFade.rect):this.titleFade=null),this.line?.rect&&t.push(this.line.rect),this.figure&&t.push(this.figure),t}_inHoles(t,e,n,i){for(const a of i)if(a.k){const o=a.rect;if(t<o.x0-n||t>o.x1+n||e<o.y0-n||e>o.y1+n)continue;if(!a.mask)return!0;for(const[r,l]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const c=Math.round((t+r-a.cx)/a.k+a.ox),u=Math.round(a.oy-(e+l-a.cy)/a.k);if(c>=0&&c<xt&&u>=0&&u<xt&&a.mask[u*xt+c]>.5)return!0}}else if(t>a.x0&&t<a.x1&&e>a.y0&&e<a.y1)return!0;return!1}resetCorpus(t){this.corpus=(t||this.idleText).trim()||this.idleText,this.corpusChars=0,this.cursorC=0}setSceneDensity(t){this.sceneDensity=Kt(t,0,1)}clearScene(){if(this.backdropHoles=[],this.clearFlow(),this.setShape(null),this.titleFade=null,this.clearSparse(),this.clearWallFx(),this.line){const t=this.line;this.line=null;for(const e of t.rows)this._releaseEntries(e)}this.releaseFigure(!0),this.clearTitle(),this.clearWords(),this.speaking=!1,this.speakingUntil=0}showTitle(t,{cy:e=0,maxSize:n=.13}={}){this.clearTitle();const i=this._u(String(t||"")).split(/\s[-–—]\s|\n/).map(M=>M.trim().split(/\s+/).filter(Boolean)).filter(M=>M.length);if(!i.flat().length)return;const o=this.atlas,r=this.brandAll?"brand":"serif",l=M=>[...M].map(R=>o.slot(R,r)),c=(M,R)=>l(M).reduce((P,T)=>P+o.adv(T)*R,0);let u=Kt(this.H*n,40,200),h=[];for(let M=0;M<12;M++){const R=this.focus.w*.86,P=u*.3;h=[];let T=!0;for(const b of i){let x=[],y=0;for(const I of b){const V=c(I,u);V>R&&(T=!1),x.length&&y+P+V>R&&(h.push(x),x=[],y=0),y+=(x.length?P:0)+V,x.push(I)}x.length&&h.push(x)}if(T&&h.length*u*1.05<=this.H*.62)break;u*=.86}const d=this.time,f=[],g=Math.random(),_=u*1.02,m=e*this.H+(h.length-1)*_/2;let p=0;h.forEach((M,R)=>{const T=[...M.join(" ")].map(y=>y===" "?-1:o.slot(y,r)),b=T.reduce((y,I)=>y+(I<0?u*.3:o.adv(I)*u),0);let x=this.focus.cx-b/2;for(const y of T){const I=y<0?u*.3:o.adv(y)*u;if(y>=0){const V=this._allocParticle(!0);if(V<0)break;this.state[V]=yi,this.grp[V]=g,this.tx[V]=x+I/2,this.ty[V]=m-R*_,this.tz[V]=0,this.trot[V]=0,this.tsize[V]=u,this.talpha[V]=1,this.pslot[V]=y,this.ptint[V]=0,this.paccent[V]=0,this.delay[V]=d+.15+p*.05,this.birth[V]=this.delay[V]+.7,this.level[V]=.35,f.push(V),p++}x+=I}});const w=Math.max(...h.map(M=>c(M.join(" "),u)+u*.3*(M.length-1)))/2,S=u*.35;this.title={text:t,idx:f,rect:{x0:this.focus.cx-w-S,x1:this.focus.cx+w+S,y0:m-(h.length-1)*_-u*.62-S,y1:m+u*.62+S}},this.metaDirty=!0,this.onTransition?.(.6)}dissolveTitle(t=2.4){if(!this.title)return;const e=this.time,n=this.title.idx.filter(i=>this.state[i]===yi).sort(()=>Math.random()-.5);n.forEach((i,a)=>{this.state[i]=Me;const o=e+a/Math.max(1,n.length)*t+Math.random()*.15;this.breaking.push({i,jumpAt:o,at:o+.3+Math.random()*.3,span:this.H*.07})}),this.title.rect&&(this.titleFade={rect:this.title.rect,until:e+t+.5}),this.title=null,this.onTransition?.(.5)}crumbleCells(t,e){const n=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!n.length||!t.length)return;const i=this.time,a="brand",o=[...t].sort((l,c)=>c.y-l.y||l.x-c.x);let r=0;for(const l of o){const c=this._allocParticle(!1);if(c<0)break;const u=this.atlas.slot(n[r++%n.length],a),h=l.s*2.9;this.state[c]=Me,this.grp[c]=Math.random(),this.px[c]=this.tx[c]=l.x,this.py[c]=this.ty[c]=l.y,this.pz[c]=this.tz[c]=0,this.vx[c]=this.vy[c]=this.vz[c]=0,this.rot[c]=this.trot[c]=0,this.size[c]=this.tsize[c]=h,this.alpha[c]=this.talpha[c]=1,this.slot[c]=u,this.pslot[c]=-1,this.tint[c]=this.ptint[c]=0,this.accent[c]=this.paccent[c]=0,this.delay[c]=i,this.birth[c]=i-10,this.level[c]=.35;const d=i+l.at;this.breaking.push({i:c,jumpAt:d+.12+Math.random()*.25,at:d+.45+Math.random()*.4,span:l.s*5,fall:!0})}this.metaDirty=!0,this.onTransition?.(.5)}assembleCells(t,e,{travel:n=1.1}={}){const i=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!i.length||!t.length)return;const a=this.time,o="brand",r=this.focus||{x0:-this.W/2,w:this.W},l=[...t].sort((u,h)=>h.y-u.y||u.x-h.x);let c=0;for(const u of l){const h=this._allocParticle(!1);if(h<0)break;const d=u.s*2.2;this.state[h]=Me,this.grp[h]=Math.random(),this.px[h]=r.x0+Math.random()*r.w+(Math.random()-.5)*this.H*.3,this.py[h]=(Math.random()-.5)*this.H*1.3,this.pz[h]=this.tz[h]=0,this.tx[h]=u.x,this.ty[h]=u.y,this.vx[h]=this.vy[h]=this.vz[h]=0,this.rot[h]=this.trot[h]=0,this.size[h]=this.tsize[h]=d,this.talpha[h]=1,this.alpha[h]=0,this.pslot[h]=this.atlas.slot(i[c++%i.length],o),this.ptint[h]=0,this.paccent[h]=0,this.delay[h]=a+Math.max(0,u.at-n),this.birth[h]=this.delay[h],this.level[h]=.35,this.breaking.push({i:h,at:a+u.at+.05})}this.metaDirty=!0,this.onTransition?.(.5)}clearTitle(){if(this.title){for(const t of this.title.idx)this.state[t]===yi&&(this.state[t]=Ne,this.pslot[t]=-1,this.vx[t]=(Math.random()-.5)*60,this.vy[t]=10+Math.random()*50,this.life[t]=0);this.title=null,this.onTransition?.(.4)}}wordsDelta(t,e){if(!e)return;this.wordSeen.add(t);const n=(this.wordBufs.get(t)||"")+e,i=n.split(/\s+/),a=/\s$/.test(n)?"":i.pop();for(const o of i)o&&this.placeWord(o);this.wordBufs.set(t,a)}completeWords(t,e){if(this.wordSeen.has(t)){const n=this.wordBufs.get(t);n&&this.placeWord(n)}else for(const n of String(e||"").split(/\s+/))n&&this.placeWord(n);this.wordBufs.delete(t),this.wordSeen.delete(t),this.addCorpus(e)}_wallInit(){const t=Math.round(Kt(this.wallRows,12,90)),e=this.H*.94/t,n=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*e*1.62,i=Math.floor(this.W*.96/n);this.wall={rowsN:t,colsN:i,rh:e,cw:n,x0:-(i*n)/2,y0:t*e/2,occ:new Int32Array(t*i).fill(-1),cursor:0,words:new Map,nextId:0},this._markSeams(this.wall)}_placeWallWord(t,e){this.wall||this._wallInit();const n=this.wall,i=this.wallUpper?t.toUpperCase():t,a=[...i].length,o=Math.random();let r=o<.72?1:o<.93?2:3;for(e&&(r=Math.max(r,this.rms>.6?3:2));r>1&&(a+1)*r>n.colsN;)r--;const l=Math.min(n.colsN,a*r),c=r,u=(T,b)=>{if(T+r>n.rowsN||b+l>n.colsN)return!1;for(let x=0;x<r;x++)for(let y=-1;y<l+c&&b+y<n.colsN;y++)if(!(b+y<0)&&n.occ[(T+x)*n.colsN+b+y]!==-1)return!1;return!0},h=n.rowsN*n.colsN;let d=-1;for(let T=0;T<h;T++){const b=(n.cursor+T)%h;if(u(b/n.colsN|0,b%n.colsN)){d=b;break}}if(d<0){let T=n.cursor/n.colsN|0,b=n.cursor%n.colsN;b+l>n.colsN&&(T++,b=0),T+r>n.rowsN&&(T=0),d=T*n.colsN+b}const f=d/n.colsN|0,g=d%n.colsN,_=new Set;for(let T=0;T<r;T++)for(let b=0;b<l+c&&g+b<n.colsN;b++){const x=n.occ[(f+T)*n.colsN+g+b];x!==-1&&_.add(x)}for(const T of _)this._wallEvict(T);const m=n.nextId++,p=[];for(let T=0;T<r;T++)for(let b=0;b<l&&g+b<n.colsN;b++){const x=(f+T)*n.colsN+g+b;n.occ[x]=m,p.push(x)}n.cursor=(d+l+c)%h;const w=this.time,S=.5+Math.random()*.5,M=Kt(Math.max(.15,this.rms),0,1),R=n.rh*r*1.62,P=[];[...i].forEach((T,b)=>{if(b*r>=l)return;const x=this._allocParticle();x<0||(this.state[x]=Me,this.grp[x]=0,this.slot[x]=this.atlas.slot(T,this._k("mono")),this.pslot[x]=-1,this.tint[x]=Math.random()*.3,this.accent[x]=0,this.tx[x]=n.x0+(g+b*r+r/2)*n.cw,this.ty[x]=n.y0-(f+r/2)*n.rh,this.tz[x]=0,this.trot[x]=0,this.tsize[x]=R,this.talpha[x]=S,this.px[x]=this.tx[x],this.py[x]=this.ty[x],this.pz[x]=0,this.vx[x]=this.vy[x]=this.vz[x]=0,this.rot[x]=0,this.size[x]=R,this.alpha[x]=0,this.delay[x]=w+b*.03,this.birth[x]=this.delay[x],this.level[x]=M*.5,this.words.push(x),P.push(x))}),n.words.set(m,{cells:p,idx:P}),this.metaDirty=!0}_placeArtistWord(t){this.wall||this._wallInit();const e=this.wall;e.order=e.order||[];const n=this.wallUpper?t.toUpperCase():t,i=[...n].length,a=Math.random();let o=a<.42?1:a<.64?2:a<.79?3:a<.89?5:a<.96?8:12;const r=Sn(t);for((this.keywords.has(r)||this.rms>.7)&&(o=Math.max(o,5)),ga.has(r)||r.length<=2?o=Math.min(o,2):r.length<=3&&(o=Math.min(o,3));o>1&&(i*o>e.colsN*.92||o>e.rowsN*.4);)o--;const l=this.artistCross&&Math.random()<.5&&i*o<=e.rowsN,c=l?o:i*o,u=l?i*o:o,h=(b,x)=>{if(!this.shape||!this.backdrop)return!1;for(let y=0;y<i;y++){const I=e.x0+(x+(l?0:y*o)+o/2)*e.cw,V=e.y0-(b+(l?y*o:0)+o/2)*e.rh,H=e.rh*o*.5;for(const[z,U]of[[0,0],[-H,-H],[H,-H],[-H,H],[H,H]])if(!this._shapeHides(I+z,V+U))return!0}return!1},d=(b,x)=>{if(b<0||x<0||b+u>e.rowsN||x+c>e.colsN||h(b,x))return!1;for(let y=-1;y<=u;y++){const I=b+y;if(!(I<0||I>=e.rowsN))for(let V=-1;V<=c;V++){const H=x+V;if(!(H<0||H>=e.colsN)&&e.occ[I*e.colsN+H]!==-1)return!1}}return!0};let f=null;for(let b=0;b<4&&!f;b++){for(let x=0;x<160;x++){const y=Math.floor(Math.random()*(e.rowsN-u+1)),I=Math.floor(Math.random()*(e.colsN-c+1));if(d(y,I)){f=[y,I];break}}if(!f)for(let x=0;x<3&&e.order.length;x++)this._wallBreak(e.order.shift())}if(!f)return;const[g,_]=f,m=e.nextId++,p=[];for(let b=0;b<u;b++)for(let x=0;x<c;x++){const y=(g+b)*e.colsN+_+x;e.occ[y]=m,p.push(y)}const w=this.time,S=e.rh*o*1.62,M=[],R=o>=5&&(this.keywords.has(Sn(t))||Math.random()<.35)?1:0;[...n].forEach((b,x)=>{const y=this._allocParticle();y<0||(this.state[y]=Me,this.grp[y]=0,this.pslot[y]=this.atlas.slot(b,this._k("mono")),this.ptint[y]=0,this.paccent[y]=R,this.tx[y]=e.x0+(_+(l?0:x*o)+o/2)*e.cw,this.ty[y]=e.y0-(g+(l?x*o:0)+o/2)*e.rh,this.tz[y]=0,this.trot[y]=this.rot[y]=0,this.tsize[y]=this.size[y]=S,this.talpha[y]=o>=5?1:.6+Math.random()*.4,this.px[y]=this.tx[y]+(Math.random()-.5)*e.cw*Math.min(10,o*2),this.py[y]=this.ty[y],this.pz[y]=0,this.vx[y]=this.vy[y]=this.vz[y]=0,this.alpha[y]=0,this.delay[y]=w+x*.03,this.birth[y]=this.delay[y],this.level[y]=.2,this.words.push(y),M.push(y))}),e.words.set(m,{cells:p,idx:M}),e.order.push(m),this.metaDirty=!0,this.onTransition?.(o>=5?.3:.1);let P=0,T=0;for(let b=0;b<e.occ.length;b++)e.occ[b]!==-2&&T++,e.occ[b]>=0&&P++;if(P/T>.45)for(;e.order.length>1&&P/T>.3;){const b=e.order.shift();P-=e.words.get(b)?.cells.length||0,this._wallBreak(b)}}_wordK(t,e=[.45,.68,.82,.92,.98]){const n=Math.random(),i=Sn(t);let o=[1,2,3,5,8,12][e.findIndex(r=>n<r)]??12;return(this.keywords.has(i)||this.rms>.7)&&(o=Math.max(o,5)),ga.has(i)||i.length<=2?o=Math.min(o,2):i.length<=3&&(o=Math.min(o,3)),o}_spawnLetters(t,e,n,{accent:i=0,alpha:a=1}={}){const o=this.time,r=[];return[...t].forEach((l,c)=>{const u=this._allocParticle();if(u<0)return;const h=n(c);this.state[u]=Me,this.grp[u]=0,this.pslot[u]=this.atlas.slot(l,this._k("mono")),this.ptint[u]=0,this.paccent[u]=i,this.tx[u]=h.tx,this.ty[u]=h.ty,this.px[u]=h.px??h.tx,this.py[u]=h.py??h.ty,this.tz[u]=this.pz[u]=0,this.trot[u]=this.rot[u]=0,this.tsize[u]=this.size[u]=e,this.talpha[u]=a,this.alpha[u]=0,this.vx[u]=this.vy[u]=this.vz[u]=0,this.delay[u]=o+c*.03,this.birth[u]=this.delay[u],this.level[u]=.2,r.push(u)}),this.metaDirty=!0,r}_placeFlowWord(t){this.wall||this._wallInit();const e=this.wall,n=this.wallUpper?t.toUpperCase():t,i=[...n].length;return this.flowMode==="sedimento"?this._placeSediment(t,n,i,e):this._placeScore(t,n,i,e)}_placeSediment(t,e,n,i){let a=Math.min(5,this._wordK(t,[.42,.7,.88,1,1]));for(;a>1&&n*a>i.colsN*.9;)a--;const o=Math.min(i.colsN,n*a+(a>1?1:0));i.sky=i.sky||new Int32Array(i.colsN);let r=0,l=1/0;for(let d=0;d<48;d++){const f=Math.floor(Math.random()*(i.colsN-o+1));if(d<44&&this._crossesSeam(i.x0+f*i.cw,i.x0+(f+o)*i.cw,i.cw*.5))continue;let g=0;for(let m=f;m<f+o;m++)g=Math.max(g,i.sky[m]);const _=g+Math.random()*1.5;_<l&&(l=_,r=f)}const c={text:e,k:a,c0:r,wC:o,idx:[],accent:a>=5&&Math.random()<.4?1:0},u=i.rh*a*1.62;c.idx=this._spawnLetters(e,u,()=>({tx:0,ty:0}),{accent:c.accent,alpha:a>=5?1:.8}),this.flow.push(c),this._restack(!0,c);let h=0;for(let d=0;d<i.colsN;d++)h=Math.max(h,i.sky[d]);if(h>i.rowsN*.5){const d=Math.max(1,Math.ceil(this.flow.length*.25));for(const f of this.flow.splice(0,d))this._breakLetters(f.idx,this.time,i.cw*4);this._restack(!1),this.onTransition?.(.12)}}_restack(t,e=null){const n=this.wall;t||n.sky.fill(0);const i=t?[e]:this.flow;for(const a of i){let o=0;for(let l=a.c0;l<a.c0+a.wC;l++)o=Math.max(o,n.sky[l]);for(let l=a.c0;l<a.c0+a.wC;l++)n.sky[l]=o+a.k;const r=-n.y0+(o+a.k/2)*n.rh;a.idx.forEach((l,c)=>{this.tx[l]=n.x0+(a.c0+c*a.k+a.k/2)*n.cw,this.ty[l]=r,this.px[l]=this.tx[l],this.py[l]=t?Math.min(this.H/2,r+(5+a.k)*n.rh):r})}}_placeScore(t,e,n,i){if(!this.lanes){const f=[1,3,2,5,1];let g=(f.reduce((_,m)=>_+m*i.rh,0)+i.rh*2.6*(f.length-1))/2;this.lanes=f.map((_,m)=>{const p={k:_,y:g-_*i.rh/2,v:this.H*(.4/(.6+_*.3))*(m%2?1:1.15),cur:0,tail:-1/0};return g-=_*i.rh+i.rh*2.6,p})}const a=this._wordK(t,[.4,.62,.8,.95,1]),o=this.lanes.slice().sort((f,g)=>Math.abs(f.k-a)-Math.abs(g.k-a)||f.tail-g.tail)[0],r=o.k,l=i.rh*r*1.62,c=i.cw*r,u=c*n,h=Math.max(this.W*(-.1+Math.random()*.3),o.tail+c*1.2);o.tail=h+u;const d={lane:o,x:h,width:u,adv:c,idx:[]};d.idx=this._spawnLetters(e,l,f=>({tx:h+c*(f+.5),ty:o.y}),{accent:r>=5&&Math.random()<.5?1:0,alpha:r>=3?1:.8}),this.flow.push(d)}_flowUpdate(t){if(this.flowMode==="partitura"){this.flowLead=0;for(const e of this.lanes||[]){const n=Math.max(0,e.tail-this.W/2)/(this.W*.25);e.cur=e.v*(1+n),e.tail-=e.cur*t,this.flowLead=Math.max(this.flowLead,e.cur*.2)}for(let e=this.flow.length-1;e>=0;e--){const n=this.flow[e];if(n.x-=n.lane.cur*t,n.idx.forEach((i,a)=>{this.state[i]===Me&&(this.tx[i]=n.x+n.adv*(a+.5),this.px[i]=this.tx[i])}),n.x+n.width<-this.W/2-n.adv){for(const i of n.idx)this.state[i]===Me&&(this.state[i]=Ne,this.alpha[i]=0,this.pslot[i]=-1);this.flow.splice(e,1)}}}}clearFlow(){for(const t of this.flow)this._breakLetters(t.idx,this.time,(this.wall?.cw||10)*8);this.flow=[],this.lanes=null,this.wall&&(this.wall.sky=null)}_wallBreak(t){const e=this.wall,n=e&&e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);this._breakLetters(n.idx,this.time,e.cw*10),e.words.delete(t),e.order&&(e.order=e.order.filter(i=>i!==t))}}breakWordsOverShape(){const t=this.wall||{words:new Map};if(!this.shape||!this.backdrop)return;const e=n=>{const i=this.tsize[n]*.32;for(const[a,o]of[[0,0],[-i,-i],[i,-i],[-i,i],[i,i]])if(!this._shapeHides(this.tx[n]+a,this.ty[n]+o))return!0;return!1};for(const[n,i]of[...t.words])i.idx.some(a=>this.state[a]===Me&&e(a))&&this._wallBreak(n);for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].idx.some(i=>this.state[i]===Me&&e(i))&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}dissolveBackdrop(t=2.6){const e=this.backdrop,n=this.time;if(e){for(const i of e.cells){if(i.i<0)continue;const a=i.i;if(i.i=-1,this.state[a]!==Un)continue;this.state[a]=Me;const o=n+Math.random()*t;this.breaking.push({i:a,jumpAt:o,at:o+.25+Math.random()*.3,span:e.cw*8})}this.clearWallFx()}}_wallEvict(t){const e=this.wall,n=e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);for(const i of n.idx)this.state[i]===Me&&(this.state[i]=Ne,this.vy[i]=-10-Math.random()*20,this.life[i]=0);e.words.delete(t)}}placeWord(t){const e=String(t).replace(/^[^\p{L}\p{N}¿¡]+|[^\p{L}\p{N}?!]+$/gu,"");if(!e)return;if(this.maskNext=0,this.sparseMode){this._placeSparse(e);return}if(this.artistWall){this._placeArtistWord(e);return}if(this.flowMode){this._placeFlowWord(e);return}if(this.wordsToBackdrop&&this.backdropOn){this._bdWrite(e);return}if(this.wallMode){const R=this.keywords.has(Sn(e))||this.rms>.55||e.length>=9&&Math.random()<.3;this._placeWallWord(e,R);return}const n=this.atlas,a=Kt(this.H*.034,20,52)*(.72+Math.pow(Math.random(),1.8)*1.05),o=[...this._u(e)].map(R=>n.slot(R,this._k("serif"))),r=o.reduce((R,P)=>R+n.adv(P)*a,0),l=this.W*.05,c=this.H*.07,u=a*.35;let h=null,d=1/0;for(let R=0;R<56&&d>0;R++){const P=-this.W/2+l+r/2+Math.random()*Math.max(1,this.W-2*l-r),T=-this.H/2+c+Math.random()*(this.H-2*c),b={x0:P-r/2-u,x1:P+r/2+u,y0:T-a*.45-u,y1:T+a*.45+u};let x=0;for(const y of this.wordRects){const I=Math.min(b.x1,y.x1)-Math.max(b.x0,y.x0),V=Math.min(b.y1,y.y1)-Math.max(b.y0,y.y0);I>0&&V>0&&(x+=I*V*y.w)}x<d&&(d=x,h={x:P,y:T,r:b})}for(const R of this.wordRects)R.w*=.995;if(d>0){const R=h.r;this.wordRects=this.wordRects.filter(P=>{const T=Math.min(R.x1,P.x1)>Math.max(R.x0,P.x0)&&Math.min(R.y1,P.y1)>Math.max(R.y0,P.y0);return T&&this._breakLetters(P.idx||[],this.time,a),!T})}const f={...h.r,w:1,idx:[]};this.wordRects.push(f),this.wordRects.length>700&&this.wordRects.shift();const g=this.time,_=(Math.random()-.5)*.06,m=.42+Math.random()*.45,p=Kt(Math.max(.15,this.rms),0,1),w=Math.random(),S=(w-.5)*40;let M=h.x-r/2;o.forEach((R,P)=>{const T=n.adv(R)*a,b=this._allocParticle();if(b<0)return;this.state[b]=Me,this.grp[b]=w,this.slot[b]=R,this.pslot[b]=-1,this.tint[b]=Math.random()*.25,this.accent[b]=0;const x=M+T/2-h.x;this.tx[b]=h.x+x*Math.cos(_),this.ty[b]=h.y+x*Math.sin(_),this.tz[b]=S,this.trot[b]=_,this.tsize[b]=a,this.talpha[b]=m,this.px[b]=this.tx[b],this.py[b]=this.ty[b]-a*.25,this.pz[b]=this.tz[b],this.vx[b]=this.vy[b]=this.vz[b]=0,this.rot[b]=_,this.size[b]=a,this.alpha[b]=0,this.delay[b]=g+P*.035,this.birth[b]=this.delay[b],this.level[b]=p*.6,this.words.push(b),f.idx.push(b),M+=T}),this.metaDirty=!0}clearWords(){for(const t of this.words)this.state[t]===Me&&(this.state[t]=Ne,this.vx[t]=(Math.random()-.5)*40,this.vy[t]=(Math.random()-.5)*40,this.life[t]=0);this.words=[],this.wordRects=[],this.wall=null,this.wordBufs.clear(),this.wordSeen.clear()}_wallFxStep(t,e=[]){const n=this.backdrop;if(!n)return;let i=!1;for(let a=this.bigWords.length-1;a>=0;a--)t>this.bigWords[a].until&&(this._breakLetters(this.bigWords[a].idx,t,n.cw*6),this.bigWords.splice(a,1),i=!0);t>=this.fxNext&&(this.fxNext=t+2+Math.random()*2.5,this.bigWords.length<5&&this._spawnBigWord(t,e)&&(i=!0,this.onTransition?.(.25))),i&&this.fxVer++}_spawnBigWord(t,e=[]){const n=this.backdrop,i=this.corpus.slice(-1600).split(/\s+/).map(h=>h.replace(/[^\p{L}\p{N}]/gu,"")).filter(h=>h.length>=3&&h.length<=10);if(!i.length)return!1;const a=i.filter(h=>this.keywords.has(Sn(h))),o=a.length&&Math.random()<.5?a:i.slice(-40),r=this._u(o[Math.floor(Math.random()*o.length)]),l=Math.random();let c=l<.55?2:l<.85?3:4;for(;c>1&&r.length*c>n.colsN*.6;)c--;if(c<2||c>n.rowsN/3)return!1;const u=[...r].length;for(let h=0;h<24;h++){const d=Math.floor(Math.random()*(n.rowsN-c+1)),f=Math.floor(Math.random()*(n.colsN-u*c+1));if(this.bigWords.some(p=>f<p.c0+p.len*p.k+2&&f+u*c+2>p.c0&&d<p.r0+p.k+1&&d+c+1>p.r0)||this._crossesSeam(n.x0+f*n.cw,n.x0+(f+u*c)*n.cw,n.cw)||this._bigWordBlocked(d-1,f-1,c+2,u*c+2,e))continue;const _=[],m=this.keywords.has(Sn(r))||Math.random()<.18?1:0;return[...r].forEach((p,w)=>{const S=n.cells[d*n.colsN+f+w*c];if(!S)return;const M=this._allocParticle(!1);M<0||(this.state[M]=Me,this.grp[M]=0,this.tx[M]=S.x+(c-1)*n.cw/2,this.ty[M]=S.y-(c-1)*n.rh/2,this.tz[M]=0,this.px[M]=this.tx[M]+(Math.random()-.5)*n.cw*c*2,this.py[M]=this.ty[M],this.pz[M]=0,this.trot[M]=this.rot[M]=0,this.tsize[M]=this.size[M]=n.size*c,this.talpha[M]=1,this.alpha[M]=0,this.pslot[M]=this.atlas.slot(p,n.kind),this.ptint[M]=0,this.paccent[M]=m,this.delay[M]=t+w*.05,this.birth[M]=this.delay[M],this.level[M]=.1,_.push(M))}),this.bigWords.push({c0:f,r0:d,k:c,len:u,idx:_,until:t+9+Math.random()*10}),this.metaDirty=!0,!0}return!1}_bigWordBlocked(t,e,n,i,a){const o=this.backdrop,r=this.wmask,l=this.shape;for(let c=Math.max(0,t);c<Math.min(o.rowsN,t+n);c++)for(let u=Math.max(0,e);u<Math.min(o.colsN,e+i);u++){const h=c*o.colsN+u;if(r&&r.m.length===o.cells.length&&r.m[h]===1)return!0;const d=o.cells[h];if(a.length&&this._inHoles(d.x,d.y,o.cw*.5,a)||l&&l.pol==="positivo"!==this._shapeHides(d.x,d.y))return!0}return!1}_fxRecompute(t=[]){const e=this.backdrop,n=this.wmask;for(let i=this.bigWords.length-1;i>=0;i--){const a=this.bigWords[i];this._bigWordBlocked(a.r0,a.c0,a.k,a.len*a.k,t)&&(this._breakLetters(a.idx,this.time,e.cw*3),this.bigWords.splice(i,1))}if(e.fx.fill(0),n&&n.any&&n.m.length===e.fx.length)for(let i=0;i<n.m.length;i++)n.m[i]===1&&(e.fx[i]=2);for(const i of this.bigWords)for(let a=i.r0;a<Math.min(e.rowsN,i.r0+i.k);a++)for(let o=i.c0;o<Math.min(e.colsN,i.c0+i.len*i.k);o++)e.fx[a*e.colsN+o]=1;e.fxVer=this.fxVer}_maskUpdate(t){const e=this.backdrop||this._bdGeom();let n=this.wmask;(!n||n.colsN!==e.colsN||n.rowsN!==e.rowsN||n.cw!==e.cw||n.top!==e.top)&&(n=this.wmask={x0:e.x0,top:e.top,cw:e.cw,rh:e.rh,colsN:e.colsN,rowsN:e.rowsN,m:new Uint8Array(e.colsN*e.rowsN),any:!1}),n.m.fill(0),n.any=!1;const i=new Set;for(const u of this.breaking)i.add(u.i);const a=new Set;for(const u of this.bigWords)for(const h of u.idx)a.add(h);const o=(u,h,d,f,g,_=0)=>{const m=Math.max(0,Math.floor((u-d-_-n.x0)/n.cw)),p=Math.min(n.colsN-1,Math.floor((u+d-n.x0)/n.cw)),w=Math.max(0,Math.floor((n.top-h-f)/n.rh)),S=Math.min(n.rowsN-1,Math.floor((n.top-h+f)/n.rh));for(let M=w;M<=S;M++)for(let R=m;R<=p;R++)n.m[M*n.colsN+R]!==1&&(n.m[M*n.colsN+R]=g);w<=S&&m<=p&&(n.any=!0)},r=this.state,l=this.atlas,c=this.flowMode==="partitura";for(let u=1;u<this.N;u++)if(r[u]===Me){if(i.has(u)||this.talpha[u]<=.01)continue;const d=this.tsize[u],f=this.pslot[u]>=0?this.pslot[u]:this.slot[u],g=l.adv(f)*d/2+n.cw*.25,_=d*.31+n.rh*.25,m=a.has(u)?2:1;o(this.tx[u],this.ty[u],g,_,m,c?this.flowLead:0);const p=Math.abs(this.px[u]-this.tx[u]),w=Math.abs(this.py[u]-this.ty[u]);(p>n.cw*.5||w>n.rh*.5)&&o((this.px[u]+this.tx[u])/2,(this.py[u]+this.ty[u])/2,g+p/2,_+w/2,m)}if(this.line)for(const u of this.line.rows)for(const h of u){if(h.i<0||r[h.i]!==Ss)continue;const d=this.tsize[h.i];o(this.tx[h.i],this.ty[h.i],l.adv(this.slot[h.i])*d/2+n.cw*.25,d*.36+n.rh*.25,1)}if(n.any)for(const u of this.breaking){const h=u.i;if(t>=u.at||a.has(h))continue;const d=Math.floor((this.px[h]-n.x0)/n.cw),f=Math.floor((n.top-this.py[h])/n.rh);d>=0&&d<n.colsN&&f>=0&&f<n.rowsN&&n.m[f*n.colsN+d]&&(u.jumped=!0,u.at=t)}}clearWallFx(){for(const t of this.bigWords)this._breakLetters(t.idx,this.time,(this.backdrop?.cw||10)*6);this.bigWords=[],this.fxVer++}_breakLetters(t,e,n){for(const i of t)this.state[i]===Me&&(this.tx[i]+=(Math.random()-.5)*n,this.ty[i]+=(Math.random()-.5)*n*.35,this.breaking.push({i,at:e+.25+Math.random()*.35}))}_breakingUpdate(t){if(!this.breaking.length)return;const e=[];for(const n of this.breaking){if(n.jumpAt!=null&&!n.jumped&&t>=n.jumpAt&&(n.jumped=!0,this.tx[n.i]+=(Math.random()-.5)*n.span,this.ty[n.i]+=(Math.random()-.5)*n.span*.35,this.onTransition?.(.12)),t<n.at){e.push(n);continue}if(this.state[n.i]===Me){if(this.state[n.i]=Ne,this.pslot[n.i]=-1,n.fall){this.keepFall[n.i]=1,this.life[n.i]=0,this.vx[n.i]=(Math.random()-.5)*50,this.vy[n.i]=-(10+Math.random()*60);continue}this.alpha[n.i]=0,this.keepFall[n.i]=0}}this.breaking=e}_sparseWallPick(){const t=this.sparseCfg?.reparto;if(!Array.isArray(t)||!this.walls.length)return-1;const e=this.H*1.2,n=this.walls.map((g,_)=>({...g,i:_})).filter(g=>g.x1-g.x0>=e),i=n.length?n:this.walls.map((g,_)=>({...g,i:_})),a=[...new Set(i.map(g=>g.wi))],o=a.map(g=>Math.max(0,+t[g]||0)),r=o.reduce((g,_)=>g+_,0);if(r<=0)return-1;const l=this.sparseWallN||(this.sparseWallN={}),c=a.reduce((g,_)=>g+(l[_]||0),0)+1;let u=-1,h=-1/0;a.forEach((g,_)=>{if(!o[_])return;const m=o[_]/r*c-(l[g]||0)+Math.random()*.01;m>h&&(h=m,u=g)}),l[u]=(l[u]||0)+1;const d=i.filter(g=>g.wi===u);let f=Math.random()*d.reduce((g,_)=>g+_.x1-_.x0,0);return(d.find(g=>(f-=g.x1-g.x0)<=0)||d[d.length-1]).i}_sparseFigure(){const t=["circulo","espiral","diagonal","onda","columna","constelacion"],e=t[Math.floor(Math.random()*t.length)];let n=this.wallFront||0;const i=this._sparseWallPick();if(i>=0)n=i;else if(this.walls.length>1&&Math.random()>=.5){const h=Math.max(...this.walls.map(_=>_.x1-_.x0))*.3,d=this.walls.map((_,m)=>m).filter(_=>_!==n&&this.walls[_].x1-this.walls[_].x0>=h);d.length||d.push(n);const f=d.reduce((_,m)=>_+(this.walls[m].x1-this.walls[m].x0),0);let g=Math.random()*f;n=d.find(_=>(g-=this.walls[_].x1-this.walls[_].x0)<=0)??d[d.length-1]}const a=this.walls[n],o=a.x1-a.x0,r=(a.x0+a.x1)/2,l=e==="circulo"||e==="espiral"?this.H*.75:e==="columna"?this.H*.35:o*.36,c=Math.max(o*.15,o/2-l),u={kind:e,n:0,total:7+Math.floor(Math.random()*4),wx:r,ww:o,cx:r+(Math.random()*2-1)*c,cy:(Math.random()-.5)*this.H*.2,rot:Math.random()*Math.PI*2,last:null,sc:1};if(this.sparseKeep){u.sc=.5;const h=[];for(const f of new Set(this.sparse.map(g=>g.para))){const g=this.sparse.filter(_=>_.para===f);h.push([g.reduce((_,m)=>_+m.x,0)/g.length,g.reduce((_,m)=>_+m.y,0)/g.length])}let d=-1;for(let f=0;f<40;f++){const g=(Math.random()-.5)*this.W*.7,_=(Math.random()-.5)*this.H*.6,m=h.length?Math.min(...h.map(([p,w])=>Math.hypot((p-g)/this.W,(w-_)/this.H))):Math.random();m>d&&(d=m,u.cx=g,u.cy=_)}}return u}_sparsePoint(t){const e=t.n,n=t.total,i=e/Math.max(1,n-1),a=(t.ww??this.W)*t.sc,o=this.H*t.sc;switch(t.kind){case"circulo":{const r=t.rot+e/n*Math.PI*2;return[t.cx+Math.cos(r)*o*.42,t.cy+Math.sin(r)*o*.3]}case"espiral":{const r=t.rot+e*.9,l=o*(.05+.04*e);return[t.cx+Math.cos(r)*l*1.4,t.cy+Math.sin(r)*l]}case"diagonal":return[t.cx+(i-.5)*a*.62,t.cy+(.5-i)*o*.6*(t.rot>Math.PI?1:-1)];case"onda":return[t.cx+(i-.5)*a*.66,t.cy+Math.sin(i*Math.PI*2+t.rot)*o*.22];case"columna":return[t.cx+(e%2?1:-1)*a*.04,t.cy*(1-t.sc)+(.42-i*.84)*o];default:{const r=t.last||[t.cx,t.cy];t.rot+=(Math.random()-.5)*1.4;let l=r[0]+Math.cos(t.rot)*a*.11,c=r[1]+Math.sin(t.rot)*o*.17;return(Math.abs(l-t.cx)>a*.34||Math.abs(c-t.cy)>o*.32||Math.abs(l-(t.wx??0))>(t.ww??this.W)*.42||Math.abs(c)>this.H*.4)&&(t.rot=Math.atan2(t.cy-r[1],t.cx-r[0])+(Math.random()-.5)*.8,l=r[0]+Math.cos(t.rot)*a*.11,c=r[1]+Math.sin(t.rot)*o*.17),[l,c]}}}_sparseLets(t){const e=Kt(+this.sparseCfg.aparecen||100,5,100);if(e>=100||this.sparseKeep)return!0;const n=Sn(t);if(this.keywords.has(n))return!0;const i=ga.has(n)||n.length<=2,a=Kt(i?(e-50)/50:e/50,0,1),o=this.sparseAcc||(this.sparseAcc={enlace:0,peso:1}),r=i?"enlace":"peso";return o[r]+=a,o[r]<1?!1:(o[r]-=1,!0)}_placeSparse(t){const e=this.time;if(!this._sparseLets(t)){/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++;return}(!this.sparseFig||this.sparseFig.n>=this.sparseFig.total)&&(this.sparseFig=this._sparseFigure(),this.sparseFig.id=this.sparseFigN=(this.sparseFigN||0)+1,this.sparseKeep&&(this.sparseFig.total=14+Math.floor(Math.random()*8)));const n=this.sparseFig;let[i,a]=this._sparsePoint(n);n.n++,n.last=[i,a];const o=Kt(this.H*.034,18,48)*1.3,r=Math.random(),l=Sn(t),c=this.keywords.has(l),u=this.sparseCfg.tamanos;let h;u==="iguales"?h=1:u==="poca"?h=c||r>.75?2:1:u==="mucha"?h=r>.95?5:c||r>.86?4:r>.7?3:r>.48?2:1:h=c||r>(this.sparseKeep?.93:.86)?3:r>(this.sparseKeep?.72:.6)?2:1,(ga.has(l)||l.length<=2)&&(h=1);const d=o*h,f=[...this._u(t)].map(U=>this.atlas.slot(U,this._k("mono"))),g=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*d,_=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*o,m=o*1.1,p=g*f.length,w=(n.wx??0)-(n.ww??this.W)/2,S=(n.wx??0)+(n.ww??this.W)/2,M=U=>Math.round((Kt(U,w+p/2+_,Math.max(w+p/2+_,S-p/2-_))-p/2)/_)*_+p/2,R=U=>Math.round(Kt(U,-this.H/2+d,this.H/2-d)/m)*m;i=M(i),a=R(a);const P=(U,O,B)=>Math.abs(U.y-B)<(U.k*o+d)*.62&&Math.abs(U.x-O)<(U.w+p)/2+_,T=(U,O)=>{if(!this.shape||!this.backdrop||!this.backdropOnlyShape)return!1;const B=d*.32;for(let W=0;W<f.length;W++){const st=U-p/2+g*(W+.5);for(const[nt,lt]of[[0,0],[-B,-B],[B,-B],[-B,B],[B,B]])if(!this._shapeHides(st+nt,O+lt))return!0}return!1},b=(U,O)=>this.reservedFrac.some(B=>(U+p/2)/this.W+.5>B.x0&&(U-p/2)/this.W+.5<B.x1&&(O+d/2)/this.H+.5>B.y0&&(O-d/2)/this.H+.5<B.y1),x=(U,O)=>!this.sparse.some(B=>P(B,U,O))&&!T(U,O)&&!b(U,O);let y=x(i,a);for(let U=1;U<=12&&!y;U++){const O=R(a+(U%2?1:-1)*Math.ceil(U/2)*m*Math.max(1,h));x(i,O)&&(a=O,y=!0)}if(!y){let U=null,O=1/0;for(let B=0;B<160;B++){const W=.15+B/160*.85,st=M(i+(Math.random()-.5)*this.W*W),nt=R(a+(Math.random()-.5)*this.H*W),lt=Math.hypot((st-i)/this.W,(nt-a)/this.H);lt<O&&x(st,nt)&&(O=lt,U=[st,nt])}U&&([i,a]=U,y=!0)}if(!y){for(let U=0;U<4&&b(i,a);U++){const O=Math.max(...this.reservedFrac.map(B=>B.y1));a=R((O-.5)*this.H+d)}for(let U=this.sparse.length-1;U>=0;U--)P(this.sparse[U],i,a)&&this._breakSparse(this.sparse.splice(U,1)[0],e)}const I=[];f.forEach((U,O)=>{const B=this._allocParticle(!1);B<0||(this.state[B]=Me,this.grp[B]=0,this.tx[B]=i-p/2+g*(O+.5),this.ty[B]=a,this.tz[B]=0,this.px[B]=this.tx[B]+(Math.random()-.5)*_*2*h,this.py[B]=this.ty[B]+(Math.random()-.5)*m*.5,this.pz[B]=0,this.trot[B]=this.rot[B]=0,this.tsize[B]=this.size[B]=d,this.talpha[B]=1,this.alpha[B]=0,this.pslot[B]=U,this.ptint[B]=0,this.paccent[B]=h===3?1:0,this.delay[B]=e+O*.0225,this.birth[B]=this.delay[B],this.level[B]=.1,I.push(B))});const V=this.sparseKeep>0,H=Math.max(2,+this.sparseCfg.vida||13);this.sparse.push({idx:I,x:i,y:a,k:h,w:p,para:this.sparsePara,fig:n.id,sent:this.sparseSent,until:V?1/0:e+H*(.77+Math.random()*.46)}),/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++,this.metaDirty=!0,this.onTransition?.(.18);const z=V?160:this.sparseMax;for(;this.sparse.length>z;)this._breakSparse(this.sparse.shift(),e)}newParagraph(){if(this.sparsePara++,this.sparseSent++,this.sparseFig=null,!this.sparseKeep)return;const t=[...new Set(this.sparse.map(e=>e.para))];for(;t.length>=this.sparseKeep;){const e=t.shift();for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].para===e&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}}_breakSparse(t,e){this._breakLetters(t.idx,e,this.H*.12),this.onTransition?.(.22)}_sparseUpdate(t){for(let e=this.sparse.length-1;e>=0;e--)t>this.sparse[e].until&&this._breakSparse(this.sparse.splice(e,1)[0],t)}wipe(){this.setBackdrop(!1,{fall:!1});for(let t=1;t<this.N;t++)this.keepFall[t]=0,this.state[t]===Ne&&this.rest[t]>0&&this._unrest(t);this.setSceneDensity(0)}clearSparse(){for(const t of this.sparse)this._breakLetters(t.idx,this.time,this.H*.12);this.sparse=[],this.sparseFig=null}stats(){let t=0,e=0,n=0;for(let i=0;i<this.N;i++)this.state[i]===Ss?t++:this.state[i]===ei?e++:(this.state[i]===yi||this.state[i]===Me)&&n++;return{total:this.N,visible:this.visible||0,line:t,figure:e,words:n,mode:this.phys.modo,figureName:this.figure?.name||"—",atlas:`${this.atlas.next}/${this.atlas.capacity}`}}}const dh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rg=new eh(-1,1,1,-1,0,1);class lg extends on{constructor(){super(),this.setAttribute("position",new $n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $n([0,2,0,0,2,0],2))}}const cg=new lg;class qr{constructor(t){this._mesh=new gn(cg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fh extends _s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ic extends _s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class hg extends _s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ug{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new te);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fh(dh),this.copyPass.material.blending=Hn,this.clock=new lh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ic!==void 0&&(o instanceof ic?n=!0:o instanceof hg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dg extends _s{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new jt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const fg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ds extends _s{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new te(t.x,t.y):new te(256,256),this.clearColor=new jt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(a,o,{type:Vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new vn(a,o,{type:Vn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new vn(a,o,{type:Vn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),o=Math.round(o/2)}const r=fg;this.highPassUniforms=ks.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new te(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=dh;this.copyUniforms=ks.clone(u.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Oo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new jt,this.oldClearAlpha=1,this.basic=new Wr,this.fsQuad=new qr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new te(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ds.BlurDirectionX=new te(1,0);ds.BlurDirectionY=new te(0,1);const pg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mg extends _s{constructor(){super();const t=pg;this.uniforms=ks.clone(t.uniforms),this.material=new X0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function gg(s,t,e,n={}){const i=s.getSize(new te),a=new ug(s);a.addPass(new dg(t,e));const o=new ds(i,n.bloomStrength??.55,n.bloomRadius??.32,n.bloomThreshold??.9);a.addPass(o);const r=new fh(Q0);return r.uniforms.uGrain.value=n.grain??.055,r.uniforms.uAberration.value=n.aberration??.0022,a.addPass(r),a.addPass(new mg),{composer:a,bloom:o,film:r,setSize(l,c){a.setSize(l,c),o.setSize(l,c)},render(l){r.uniforms.uTime.value=l,a.render()}}}class _g{constructor(t,e={}){this.url=t,this.handlers=e,this.ws=null,this.backoff=500,this.open=!1,this.lastMessage=0,this._connect(),this._watch=setInterval(()=>{this.open&&performance.now()-this.lastMessage>15e3&&this.send({type:"ping",t:Date.now()}),this.open&&performance.now()-this.lastMessage>3e4&&this.ws?.close()},5e3)}_connect(){let t;try{t=new WebSocket(this.url)}catch{this._schedule();return}this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=500,this.lastMessage=performance.now(),this.handlers.open?.()},t.onmessage=e=>{this.lastMessage=performance.now();let n;try{n=JSON.parse(e.data)}catch{return}const i=this.handlers[n.type];if(i)try{i(n)}catch(a){console.error("[ws] handler",n.type,a)}},t.onclose=()=>{const e=this.open;this.open=!1,e&&this.handlers.close?.(),this._schedule()},t.onerror=()=>{}}_schedule(){clearTimeout(this._t),this._t=setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*1.7,5e3)}send(t){return this.open&&this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}}class vg{constructor(t,e={},{control:n=!1}={}){this.url=t,this.handlers=e,this.control=n,this.paseKey=n?"charlas-sys.control":"charlas-sys.pase",this.open=!1,this.desde=-1,this.ajustesN=-1,this.cronogramaT=0,this.enVivo=null,this.listo=!1,this.vista={en_vivo:!0,aviso:!0,boton:!0},this.salida={mandos:[]},this.pase="";try{this.pase=sessionStorage.getItem(this.paseKey)||""}catch{}this._ui(),this._start()}send(t){if(!this.control)return!0;if(!t||!this.pase)return!1;const e=this.salida;if(t.type==="mando")e.mandos.push({key:t.key||"",action:t.action||""});else if(t.type==="save_settings")e.ajustes=t.settings;else if(t.type==="estado"){if(this.enVivo)return!0;const n=JSON.stringify(t.escena);if(n===this._escenaEnviada&&performance.now()-(this._escenaAt||0)<5e3)return!0;this._escenaEnviada=n,this._escenaAt=performance.now(),e.estado={escena:t.escena,label:t.label||""}}else if(t.type==="cronograma")e.cronograma={fecha:t.fecha||""};else return!1;return clearTimeout(this._tf),this._tf=setTimeout(()=>this._flush(),60),!0}async _flush(){const t=this.salida;if(!(!t.mandos.length&&!t.ajustes&&!t.estado&&!t.cronograma)){this.salida={mandos:[]};try{const{status:e,j:n}=await this._post("ctl",{pase:this.pase,...t});if(e===401)return this._vencido();if(e!==200)throw new Error(n.error||`HTTP ${e}`);typeof n.sala=="boolean"&&this._live(n.sala),this.handlers.enviado?.(t),this._poll()}catch(e){t.ajustes&&!this.salida.ajustes&&(this.salida.ajustes=t.ajustes),this.handlers.error_envio?.(String(e.message||e))}}}_vencido(){this.pase="";try{sessionStorage.removeItem(this.paseKey)}catch{}return this._setOpen(!1),this._gate("La sesión venció. Escribí la contraseña de nuevo.")}setVista(t={}){this.vista={en_vivo:t.en_vivo!==!1,aviso:t.aviso!==!1,boton:t.boton!==!1},this.control||this.vistaBtn.classList.toggle("oculto",!this.vista.boton),this._pintar()}async _post(t,e){const n=await fetch(`${this.url}${this.url.includes("?")?"&":"?"}a=${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),cache:"no-store"});let i={};try{i=await n.json()}catch{}return{status:n.status,j:i}}async _start(){try{const{status:t,j:e}=await this._post("estado",{});if(t===200&&e.configurado===!1)return this._gate("Falta configurar la página: armar config.php con «npm run web:claves» y publicarlo.",!1);if(t===200&&this.control&&e.control===!1)return this._gate("La página de control no tiene contraseña todavía: «npm run web:claves -- --control …» y publicar config.php.",!1)}catch{}this.pase?this._poll():this._gate("")}_ui(){const t=document.createElement("form");t.id="ver-gate",t.innerHTML='<p data-msg></p><input type="password" autocomplete="current-password" placeholder="Contraseña" aria-label="Contraseña"><button type="submit">Entrar</button><p class="err" data-err></p>',t.addEventListener("submit",o=>{o.preventDefault(),this._login(t.querySelector("input").value)});const e=document.createElement("div");e.id="ver-chip";const n=new URLSearchParams(location.search),i=n.get("formato")==="pantalla",a=this.vistaBtn=document.createElement("button");a.id="ver-vista",a.type="button",a.textContent=i?"Vista: mi pantalla · ver la sala completa":"Vista: sala completa · ajustar a mi pantalla",a.addEventListener("click",()=>{i?n.delete("formato"):n.set("formato","pantalla"),location.search=n.toString()}),this.control?(document.body.classList.add("remoto"),document.body.append(t,e)):document.body.append(t,e,a),this.gate=t,this.chip=e}_gate(t,e=!0){clearTimeout(this._t),this.gate.querySelector("[data-msg]").textContent=t||(this.control?"Página de control del show. Escribí la contraseña de control.":"Show en vivo. Escribí la contraseña para entrar."),this.gate.querySelector("input").style.display=e?"":"none",this.gate.querySelector("button").style.display=e?"":"none",this.gate.classList.add("on"),e&&this.gate.querySelector("input").focus()}async _login(t){const e=this.gate.querySelector("[data-err]");e.textContent="";try{const{status:n,j:i}=await this._post(this.control?"ctl_entrar":"entrar",{clave:t});if(n===200&&i.pase){this.pase=i.pase;try{sessionStorage.setItem(this.paseKey,i.pase)}catch{}this.gate.classList.remove("on"),this.gate.querySelector("input").value="",this._poll()}else e.textContent=i.error||`No pude entrar (${n}).`}catch{e.textContent="No pude conectarme. Revisá tu conexión y probá de nuevo."}}_deliver(t){const e=t&&this.handlers[t.type];if(e)try{e(t)}catch(n){console.error("[relé] manejador",t.type,n)}}async _poll(){clearTimeout(this._t);let t=500;try{const{status:e,j:n}=await this._post("sub",{pase:this.pase,desde:this.desde,ajustes_n:this.ajustesN,cronograma_t:this.cronogramaT});if(e===401)return this._vencido();if(e!==200)throw new Error(n.error||`HTTP ${e}`);this._setOpen(!0);const i=n.instantanea,a=i?i.ajustes:n.ajustes;a&&this._deliver({type:"settings",settings:a}),n.cronograma&&(this.cronogramaT=n.cronograma_t||0,this._deliver({...n.cronograma,type:"cronograma"})),this.listo||(this.listo=!0,this.handlers.listo?.()),i?.escena&&this._deliver(i.escena),this.ajustesN=n.ajustes_n??this.ajustesN;for(const o of n.eventos||[])this._deliver(o.m);this.desde=n.n??this.desde,this._live(!!n.en_vivo),n.en_vivo||(t=2500)}catch{this._setOpen(!1),this._live(!1,"Sin conexión con la página. Reintentando…"),t=3e3}this._t=setTimeout(()=>this._poll(),document.hidden?Math.max(t,2e3):t)}_setOpen(t){t!==this.open&&(this.open=t,(t?this.handlers.open:this.handlers.close)?.())}_live(t,e=""){this._msg=e,t!==this.enVivo&&(this.enVivo=t,this._escenaEnviada="",this.handlers.en_vivo?.({en_vivo:t})),this._pintar()}_pintar(){const t=!!this.enVivo,e=this._msg,n=this.control?e||(t?"● Sala transmitiendo · lo que elegís lo hace la sala":"○ Sala sin transmitir · la página web muestra lo que elegís acá"):e||(t?"● EN VIVO":"La sala no está transmitiendo en este momento");this.chip.textContent!==n&&(this.chip.textContent=n),this.chip.classList.toggle("vivo",t);const i=this.control||!!e||(t?this.vista.en_vivo:this.vista.aviso);this.chip.classList.toggle("on",i)}}let To=null;async function xg(s,t=new URL("api.php",location.href).href){To||(To=fetch(`${t}${t.includes("?")?"&":"?"}a=logos`,{method:"POST",body:"{}",cache:"no-store"}).then(n=>n.ok?n.json():{}).then(n=>n.logos||{}).catch(()=>({})));const e=String(s||"").replace(/^\/+|\/+$/g,"");return((await To)[e]||[]).map(n=>new URL(n,t).href)}function Mg(s,t){for(let e=0;e<s;e++){const n=Math.random(),i=Math.random(),a=2*Math.PI*n,o=Math.acos(2*i-1),r=1.2+(Math.random()-.5)*.04;t[e*3]=r*Math.sin(o)*Math.cos(a),t[e*3+1]=r*Math.sin(o)*Math.sin(a),t[e*3+2]=r*Math.cos(o)}}function yg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=.8,o=(a+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.cos(n),r=(a+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.sin(n),l=Math.sin(n/2)*Math.sin(i)+Math.cos(n/2)*Math.sin(2*i),c=.95+(Math.random()-.5)*.03;t[e*3]=o*c,t[e*3+1]=r*c,t[e*3+2]=l*c}}function bg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=(Math.random()-.5)*1,a=1.15,o=(a+i*Math.cos(n/2))*Math.cos(n),r=(a+i*Math.cos(n/2))*Math.sin(n),l=i*Math.sin(n/2),c=1+(Math.random()-.5)*.02;t[e*3]=o*c,t[e*3+1]=l*c,t[e*3+2]=r*c}}function Sg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=.28+(Math.random()-.5)*.06,o=(Math.sin(n)+2*Math.sin(2*n))*.42,r=(Math.cos(n)-2*Math.cos(2*n))*.42,l=-Math.sin(3*n)*.42;t[e*3]=o+a*Math.cos(i)*Math.cos(n),t[e*3+1]=r+a*Math.sin(i),t[e*3+2]=l+a*Math.cos(i)*Math.sin(n)}}function wg(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI,i=Math.random()*Math.PI,a=1.25,o=a*Math.sin(2*n)*Math.pow(Math.sin(i),2),r=a*Math.sin(n)*Math.sin(2*i),l=a*Math.cos(n)*Math.sin(2*i),c=(Math.random()-.5)*.03;t[e*3]=o+c,t[e*3+1]=r+c,t[e*3+2]=l+c}}function Eg(s,t){for(let e=0;e<s;e++){const n=(Math.random()-.5)*2.2,i=(Math.random()-.5)*2.2,a=n-n*n*n/3+n*i*i,o=i-i*i*i/3+i*n*n,r=n*n-i*i,l=.55+(Math.random()-.5)*.02;t[e*3]=a*l,t[e*3+1]=r*l,t[e*3+2]=o*l}}function Tg(s,t){const e=[];for(let o=-1;o<=1;o+=2)for(let r=-1;r<=1;r+=2)for(let l=-1;l<=1;l+=2)for(let c=-1;c<=1;c+=2)e.push([o,r,l,c]);const n=[];for(let o=0;o<16;o++)for(let r=o+1;r<16;r++){let l=0;for(let c=0;c<4;c++)e[o][c]!==e[r][c]&&l++;l===1&&n.push([e[o],e[r]])}const i=.6,a=.4;for(let o=0;o<s;o++){const r=n[o%n.length],l=Math.random(),c=r[0][0]*(1-l)+r[1][0]*l,u=r[0][1]*(1-l)+r[1][1]*l,h=r[0][2]*(1-l)+r[1][2]*l,d=r[0][3]*(1-l)+r[1][3]*l,f=c*Math.cos(i)-d*Math.sin(i),g=c*Math.sin(i)+d*Math.cos(i),_=u*Math.cos(a)-g*Math.sin(a),m=u*Math.sin(a)+g*Math.cos(a),p=2.4,w=p/(p-m*.4),S=(Math.random()-.5)*.06;t[o*3]=f*w*.75+S,t[o*3+1]=_*w*.75+S,t[o*3+2]=h*w*.75+S}}function Ag(s,t){for(let e=0;e<s;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,a=1.1,o=.45+(Math.random()-.5)*.04;t[e*3]=(a+o*Math.cos(i))*Math.cos(n),t[e*3+1]=o*Math.sin(i),t[e*3+2]=(a+o*Math.cos(i))*Math.sin(n)}}function Cg(s,t){for(let e=0;e<s;e++){const n=.05+Math.random()*1.95,i=Math.random()*Math.PI*4,a=.9,o=.18,r=Math.sin(n),l=Math.cos(n),c=a*Math.cos(i)*r,u=a*Math.sin(i)*r,h=a*(l+Math.log(Math.tan(n/2)))+o*i-1.1,d=.65,f=(Math.random()-.5)*.03;t[e*3]=c*d+f,t[e*3+1]=h*d+f,t[e*3+2]=u*d+f}}function Rg(s,t){let e=0;for(;e<s;){const n=(Math.random()-.5)*3,i=(Math.random()-.5)*3,a=(Math.random()-.5)*3;if(Math.sqrt(n*n+i*i+a*a)>1.45)continue;const r=Math.sin(n*2.5)*Math.cos(i*2.5)+Math.sin(i*2.5)*Math.cos(a*2.5)+Math.sin(a*2.5)*Math.cos(n*2.5);Math.abs(r)<.4&&(t[e*3]=n*.85,t[e*3+1]=i*.85,t[e*3+2]=a*.85,e++)}}function Pg(s,t){const e=[[-1.1,-.6,.2],[1.1,-.6,-.2],[0,1.2,.4]];for(let n=0;n<s;n++){const i=n%3,a=e[i],o=e[(i+1)%3],r=Math.random(),l=Math.random()*Math.PI*2,c=.18+(Math.random()-.5)*.05,u=a[0]*(1-r)+o[0]*r,h=a[1]*(1-r)+o[1]*r,d=a[2]*(1-r)+o[2]*r;t[n*3]=u+c*Math.cos(l),t[n*3+1]=h+c*Math.sin(l),t[n*3+2]=d+c*Math.cos(l*2)}}function Lg(s,t){for(let n=0;n<s;n++){const i=(Math.random()-.5)*2.2,a=(Math.random()-.5)*Math.PI*2,o=Math.sinh(i),r=Math.cosh(i),l=Math.cos(.8)*r*Math.sin(a)+Math.sin(.8)*o*Math.cos(a),c=Math.cos(.8)*r*Math.cos(a)-Math.sin(.8)*o*Math.sin(a),u=Math.cos(.8)*i+Math.sin(.8)*a,h=.5,d=(Math.random()-.5)*.03;t[n*3]=l*h+d,t[n*3+1]=(u-.5)*h+d,t[n*3+2]=c*h+d}}const Ar=[{generate:yg},{generate:Pg},{generate:Tg},{generate:wg},{generate:bg},{generate:Cg},{generate:Rg},{generate:Sg},{generate:Eg},{generate:Lg},{generate:Ag},{generate:Mg}];function Dg(s,t,e,n,i,a){let o=Math.cos(n),r=Math.sin(n),l=t*o-e*r,c=t*r+e*o,u=s,h=Math.cos(i),d=Math.sin(i),f=u*h+c*d,g=-u*d+c*h,_=l,m=Math.cos(a),p=Math.sin(a),w=f*m-_*p,S=f*p+_*m;return[w,S,g]}const sc=[{minR:1.28,maxR:1.52,rx:.2,ry:.1,rz:0,vSpread:.064,waveAmp:.2},{minR:1.68,maxR:2.24,rx:-.65,ry:.4,rz:.3,vSpread:.28,waveAmp:.36},{minR:2.48,maxR:2.64,rx:.85,ry:-.5,rz:-.2,vSpread:.04,waveAmp:.12},{minR:2.88,maxR:3.6,rx:-.2,ry:-.9,rz:.6,vSpread:.36,waveAmp:.44},{minR:1.44,maxR:1.92,rx:1.25,ry:.8,rz:-.7,vSpread:.16,waveAmp:.24},{minR:3.84,maxR:4.16,rx:-.1,ry:.2,rz:-.1,vSpread:.08,waveAmp:.16}];function Ig(s,t,e){for(let n=0;n<s;n++){const i=t+n,a=n%sc.length,o=sc[a],r=Math.random()*Math.PI*2,l=o.minR+Math.random()*(o.maxR-o.minR),c=Math.sin(r*3+a*1.5)*o.waveAmp+(Math.random()-.5)*o.vSpread,u=l*Math.cos(r),h=c,d=l*Math.sin(r),[f,g,_]=Dg(u,h,d,o.rx,o.ry,o.rz);e[i*3]=f,e[i*3+1]=g,e[i*3+2]=_}}const Na=26e3,ph=9e3,Es=Na+ph,ac=120,Ts=42,Ao=54;function mh(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function gh(s,t){const e=Math.random;Math.random=mh(s);try{t()}finally{Math.random=e}}function Ug(s){const t=n=>Math.floor(mh(n*2654435761)()*Ar.length);let e=t(s);return e===t(s-1)&&(e=(e+1)%Ar.length),e}function oc(s,t){gh((s+1)*7919,()=>{Ar[Ug(s)].generate(Na,t),Ig(ph,Na,t)})}const Ng=`
  uniform float uTime; uniform float uProgress; uniform float uVibration; uniform float uMorphProgress; uniform float uRingReveal;
  uniform float uFade; uniform float uGain; uniform vec3 uTint; uniform float uK; uniform float uD; uniform float uPx; uniform vec3 uCenter; uniform mat3 uRot;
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
    vec3 baseColor=vec3(0.45,0.45,0.48);vec3 highlightColor=vec3(0.95,0.95,1.0);vec3 lightDir=normalize(vec3(0.8,1.0,0.5));vec3 normal=normalize(newPos+vec3(0.0001));float diff=max(dot(normal,lightDir),0.0);vColor=mix(baseColor,highlightColor,diff*0.7)*uTint*uFade*uGain;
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
`,Fg=`
  varying vec3 vColor;
  void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float core=smoothstep(0.5,0.4,d);gl_FragColor=vec4(vColor*core,1.0);}
`;class Og{constructor(t){this.scene=t,this.group=new Ds,this.group.visible=!1,t.add(this.group),this.geo=null,this.clouds=[],this.fade=0,this.tint=new jt(1,1,1),this.progress=0,this.cycleN=-1,this.baked=!1,this.reloj=null}_build(){const t=new on;this.pos=new Float32Array(Es*3),this.target=new Float32Array(Es*3);const e=new Float32Array(Es),n=new Float32Array(Es);gh(7,()=>{for(let i=0;i<Es;i++)e[i]=Math.random(),n[i]=i<Na?0:1}),t.setAttribute("position",new Ce(this.pos,3)),t.setAttribute("aTargetPosition",new Ce(this.target,3)),t.setAttribute("aRandom",new Ce(e,1)),t.setAttribute("aType",new Ce(n,1)),this.geo=t}_cloud(){const t=new Re({vertexShader:Ng,fragmentShader:Fg,uniforms:{uTime:{value:0},uProgress:{value:0},uVibration:{value:0},uMorphProgress:{value:0},uRingReveal:{value:1},uFade:{value:0},uGain:{value:1},uTint:{value:new jt(1,1,1)},uK:{value:160},uD:{value:1200},uPx:{value:1},uCenter:{value:new Z},uRot:{value:new $t}},transparent:!1,depthWrite:!0,depthTest:!0}),e=new rh(this.geo,t);return e.frustumCulled=!1,e.renderOrder=-10,this.group.add(e),e}_load(t,e){oc(e?t+1:t,this.pos),oc(t+1,this.target),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aTargetPosition.needsUpdate=!0,this.cycleN=t,this.baked=e}update(t,{on:e,walls:n,H:i,bufH:a,gain:o=1,size:r=1,color:l="#ffffff"}){if(l!==this._color){this._color=l;try{this.tint.set(l)}catch{this.tint.set("#ffffff")}}if(this.fade+=((e?1:0)-this.fade)*(1-Math.exp(-t*(e?1.2:2.5))),this.fade<.004&&!e){this.group.visible=!1;return}for(this.geo||this._build();this.clouds.length<n.length;)this.clouds.push(this._cloud());this.clouds.forEach((S,M)=>S.visible=M<n.length),this.group.visible=!0;const c=this.reloj?this.reloj():Date.now()/1e3,u=Math.floor(c/ac),h=c-u*ac;let d=0,f=0,g=0,_=!1;if(h<Ts)d=h<15?0:(h-15)/(Ts-15)*.2;else if(h<Ts+Ao)d=.2+Math.pow((h-Ts)/Ao,1.8)*.75;else{const S=h-(Ts+Ao);if(S<12)d=1,f=Math.sin(S/12*Math.PI);else{const M=(S-12)/12;d=1-Math.pow(M,1.5),f=(1-M)*.5,M>=.9?_=!0:g=Vr.smoothstep(Math.min(1,M/.9),0,1)}}(u!==this.cycleN||_!==this.baked)&&this._load(u,_),this.progress+=(d-this.progress)*(1-Math.exp(-t*5));const m=c%7200,p=new An,w=new xe;n.forEach((S,M)=>{const R=this.clouds[M].material.uniforms,P=S.x1-S.x0,T=Math.min(i/6.21,P/9)*r;R.uTime.value=m,R.uProgress.value=this.progress,R.uVibration.value=f,R.uMorphProgress.value=g,R.uFade.value=this.fade,R.uGain.value=o,R.uTint.value.copy(this.tint),R.uK.value=T,R.uD.value=7.5*T,R.uPx.value=a/810,R.uCenter.value.set((S.x0+S.x1)/2,0,0),p.set(0,c*.048+M*2.1,c*.018+M*.9),R.uRot.value.setFromMatrix4(w.makeRotationFromEuler(p))})}}class kg{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="loopdeco",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.blocks=[],this.key="",this.nextAt=0,this.on=!1,window.addEventListener("resize",()=>this.key="")}update(t,{on:e,grilla:n=!0,bloques:i=!0,acento:a="#ccff00",evitar:o=[]}){this.evitar=o.filter(Boolean);const r=this.evitar.map(w=>`${w.x0.toFixed(2)},${w.y0.toFixed(2)},${w.x1.toFixed(2)},${w.y1.toFixed(2)}`).join(";");r!==this.ek&&(this.ek=r,this.blocks=[],this.nextAt=0);const l=e&&(n||i);if(l!==this.on&&(this.on=l,this.canvas.classList.toggle("on",l)),!l)return;const c=wn(),u=Math.min(window.devicePixelRatio||1,2),h=Math.round(c.w*u),d=Math.round(c.h*u),f=Ir().walls,g=`${h}x${d}|${n}|${i}|${a}|${f.map(w=>w.x0.toFixed(3)).join(",")}`;let _=!1;g!==this.key&&(this.key=g,this.canvas.width=h,this.canvas.height=d,this.blocks=[],this.nextAt=0,_=!0);const m=d/15;if(i&&t>=this.nextAt&&(this.nextAt=t+700+Math.random()*900,this._shuffle(f,h,d,m),_=!0),!_)return;const p=this.g;if(p.clearRect(0,0,h,d),n){p.strokeStyle="rgba(255,255,255,0.075)",p.lineWidth=Math.max(1,Math.round(u)),p.beginPath();for(const w of f){const S=w.x0*h,M=w.x1*h;for(let R=S;R<=M+.5;R+=m)p.moveTo(Math.round(R)+.5,0),p.lineTo(Math.round(R)+.5,d)}for(let w=0;w<=d+.5;w+=m)p.moveTo(0,Math.round(w)+.5),p.lineTo(h,Math.round(w)+.5);p.stroke()}if(i){p.fillStyle=a;for(const w of this.blocks)p.fillRect(Math.round(w.x),Math.round(w.y),Math.ceil(m),Math.ceil(m))}}_shuffle(t,e,n,i){const o=l=>{const c=l.x0*e,u=Math.max(4,Math.floor((l.x1-l.x0)*e/i));let h,d;for(let f=0;f<40;f++){h=Math.floor(Math.random()*u),d=Math.floor(Math.random()*15);const g=(c+(h+.5)*i)/e,_=(d+.5)*i/n,m=this.evitar.some(S=>g>S.x0&&g<S.x1&&_>S.y0&&_<S.y1),p=Math.abs((h+.5)/u-.5)*2,w=Math.abs((d+.5)/15-.5)*2;if(!m&&(this.evitar.length||p>.55||w>.6||Math.random()<.25))return{wall:l,c:h,r:d,x:c+h*i,y:d*i}}return null},r=l=>Math.round(Math.min(22,Math.max(8,(l.x1-l.x0)*e/n*3.2)));if(!this.blocks.length){for(const l of t)for(let c=r(l);c>0;){const u=o(l);if(c--,!!u&&(this.blocks.push(u),c>0&&Math.random()<.55)){const h={...u,c:u.c+(Math.random()<.5?1:-1),r:u.r+(Math.random()<.5?1:-1)};h.x=l.x0*e+h.c*i,h.y=h.r*i;const d=(h.x+i/2)/e,f=(h.y+i/2)/n;!this.evitar.some(_=>d>_.x0&&d<_.x1&&f>_.y0&&f<_.y1)&&h.r>=0&&h.r<15&&h.x>=l.x0*e&&h.x+i<=l.x1*e+1&&(this.blocks.push(h),c--)}}return}for(let l=0;l<this.blocks.length;l++){if(Math.random()>=.25)continue;const c=o(this.blocks[l].wall);c&&(this.blocks[l]=c)}}}const Le=s=>+s.toFixed(1);function Fe(s,t,e){return`M ${Le(s+e)} ${t} A ${e} ${e} 0 1 0 ${Le(s-e)} ${t} A ${e} ${e} 0 1 0 ${Le(s+e)} ${t} Z`}function si(s,t,e,n,i=0){const a=i*Math.PI/180,o=Math.cos(a)*e,r=Math.sin(a)*e;return`M ${Le(s+o)} ${Le(t+r)} A ${e} ${n} ${i} 1 0 ${Le(s-o)} ${Le(t-r)} A ${e} ${n} ${i} 1 0 ${Le(s+o)} ${Le(t+r)} Z`}function Fn(s){return"M "+s.map(([t,e])=>`${Le(t)} ${Le(e)}`).join(" L ")+" Z"}function _h(s){return"M "+s.map(([t,e])=>`${Le(t)} ${Le(e)}`).join(" L ")}function zg(s,t,e,n,i,a=-Math.PI/2){const o=[];for(let r=0;r<e*2;r++){const l=r%2?i:n,c=a+r*Math.PI/e;o.push([s+Math.cos(c)*l,t+Math.sin(c)*l])}return Fn(o)}function Bg(s,t,e,n,i){const a=[],o=Math.round(e*90);for(let r=0;r<=o;r++){const l=r/o,c=l*e*Math.PI*2,u=n+(i-n)*l;a.push([s+Math.cos(c)*u,t+Math.sin(c)*u])}return _h(a)}function Co(s,t,e,n,i=30,a=482){const o=[];for(let r=0;r<=120;r++){const l=r/120,c=i+(a-i)*l;o.push([c,s+Math.sin(l*e*Math.PI*2+n)*t*(.55+.45*Math.sin(l*Math.PI))])}return _h(o)}function Hg(){const s=[];for(let t=0;t<16;t++){const e=t/16*Math.PI*2,n=128,i=t%2?196:232;s.push({d:`M ${Le(256+Math.cos(e)*n)} ${Le(256+Math.sin(e)*n)} L ${Le(256+Math.cos(e)*i)} ${Le(256+Math.sin(e)*i)}`,op:"stroke",width:16})}return s}function Gg(){const s=[];for(let t=0;t<7;t++){const e=t/7*Math.PI*2-Math.PI/2;s.push({d:si(256+Math.cos(e)*82,196+Math.sin(e)*82,70,38,e*180/Math.PI),op:"fill"})}return s}const Ta={luna:[{d:"M 330 78 A 180 180 0 1 0 330 434 A 220 220 0 0 1 330 78 Z",op:"fill"}],corazon:[{d:"M 256 446 C 120 344 40 262 40 170 C 40 100 95 58 155 58 C 200 58 235 84 256 124 C 277 84 312 58 357 58 C 417 58 472 100 472 170 C 472 262 392 344 256 446 Z",op:"fill"}],gota:[{d:"M 256 42 C 256 42 384 214 384 318 C 384 394 326 456 256 456 C 186 456 128 394 128 318 C 128 214 256 42 256 42 Z",op:"fill"}],ojo:[{d:"M 30 256 Q 256 52 482 256 Q 256 460 30 256 Z",op:"fill"},{d:Fe(256,256,92),op:"cut"},{d:Fe(256,256,54),op:"fill"}],sol:[{d:Fe(256,256,98),op:"fill"},...Hg()],estrella:[{d:zg(256,268,5,232,94),op:"fill"}],espiral:[{d:Bg(256,256,4.2,10,222),op:"stroke",width:22}],ola:[{d:Co(150,46,1.6,0),op:"stroke",width:20},{d:Co(250,56,1.6,.9),op:"stroke",width:24},{d:Co(352,46,1.6,1.8),op:"stroke",width:20}],arbol:[{d:Fn([[236,470],[242,300],[210,250],[226,244],[252,282],[286,228],[300,236],[270,300],[276,470]]),op:"fill"},{d:Fe(256,170,96),op:"fill"},{d:Fe(170,214,70),op:"fill"},{d:Fe(342,214,70),op:"fill"},{d:Fe(196,124,62),op:"fill"},{d:Fe(318,124,62),op:"fill"}],pajaro:[{d:"M 34 232 C 116 146 200 156 256 252 C 312 156 396 146 478 232 C 394 202 322 216 272 292 L 256 312 L 240 292 C 190 216 118 202 34 232 Z",op:"fill"}],pez:[{d:"M 70 256 C 150 140 316 140 382 256 C 316 372 150 372 70 256 Z",op:"fill"},{d:"M 376 256 L 474 168 L 446 256 L 474 344 Z",op:"fill"},{d:Fe(148,236,13),op:"cut"}],hoja:[{d:"M 256 36 C 384 120 426 300 256 476 C 86 300 128 120 256 36 Z",op:"fill"},{d:"M 256 80 L 256 450",op:"stroke",width:8}],flor:[...Gg(),{d:Fe(256,196,46),op:"fill"},{d:"M 256 260 C 250 330 266 400 252 480",op:"stroke",width:14},{d:si(300,390,46,18,-30),op:"fill"}],montana:[{d:Fn([[16,452],[168,168],[236,286],[330,104],[496,452]]),op:"fill"},{d:Fn([[330,104],[362,166],[342,158],[326,178],[306,152],[300,162]]),op:"cut"}],llama:[{d:"M 256 28 C 302 118 392 170 382 300 C 374 400 312 472 256 472 C 190 472 130 410 132 320 C 134 250 180 220 190 158 C 220 200 226 240 240 250 C 250 180 230 100 256 28 Z",op:"fill"},{d:"M 256 300 C 286 340 300 380 290 414 C 280 444 232 444 222 414 C 212 380 236 350 256 300 Z",op:"cut"}],mariposa:[{d:si(166,190,110,76,-28),op:"fill"},{d:si(346,190,110,76,28),op:"fill"},{d:si(186,330,74,52,34),op:"fill"},{d:si(326,330,74,52,-34),op:"fill"},{d:si(256,262,14,120,0),op:"fill"},{d:"M 252 150 C 240 110 214 86 190 76 M 260 150 C 272 110 298 86 322 76",op:"stroke",width:6}],reloj:[{d:Fe(256,256,214),op:"fill"},{d:Fe(256,256,184),op:"cut"},{d:"M 256 256 L 256 104",op:"stroke",width:18},{d:"M 256 256 L 362 316",op:"stroke",width:22},{d:Fe(256,256,20),op:"fill"}],casa:[{d:Fn([[92,472],[92,250],[256,96],[420,250],[420,472]]),op:"fill"},{d:Fn([[220,472],[220,352],[292,352],[292,472]]),op:"cut"},{d:Fn([[138,286],[138,236],[190,236],[190,286]]),op:"cut"},{d:Fn([[322,286],[322,236],[374,236],[374,286]]),op:"cut"}],mano:[{d:si(262,340,106,120,0),op:"fill"},{d:"M 196 300 L 176 106",op:"stroke",width:48},{d:"M 244 290 L 238 70",op:"stroke",width:50},{d:"M 290 290 L 302 84",op:"stroke",width:48},{d:"M 330 310 L 362 138",op:"stroke",width:44},{d:"M 172 370 L 90 270",op:"stroke",width:46}],nube:[{d:Fe(190,280,82),op:"fill"},{d:Fe(282,226,106),op:"fill"},{d:Fe(372,290,74),op:"fill"},{d:Fn([[110,300],[446,300],[446,364],[110,364]]),op:"fill"},{d:"M 150 412 L 130 470 M 230 412 L 210 470 M 310 412 L 290 470 M 390 412 L 370 470",op:"stroke",width:6}]},Ai=Object.keys(Ta),Vg=["La luna se quiebra sobre el agua negra","y cada letra cae como una lluvia lenta","somos un enjambre de voces en la ciudad","el tiempo gira y nos lleva en su remolino","un pájaro de tinta abre sus alas en mi pecho","tus ojos son dos lámparas encendidas en la noche","de tu nombre sólo queda ceniza y polvo"].join(`
`),Wg={lluvia_text_rain:"Lluvia · Utterback",enjambre_lozano:"Enjambre · Lozano-Hemmer",vortice_sandison:"Vórtice · Sandison",dispersion_ceniza:"Ceniza"};class $g{constructor(t){this.actions=t;const e=document.createElement("div");e.id="debug",e.innerHTML=`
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
        <select data-fig>${Ai.map(i=>`<option>${i}</option>`).join("")}</select>
        <select data-mode><option>concreto</option><option>hibrido</option></select>
        <select data-fill><option>ambos</option><option>contorno</option><option>volumen</option></select>
        <button data-act="figure">Formar</button>
        <button data-act="release">Disolver</button>
      </div>
      <h2>Última dirección de arte</h2>
      <pre data-dir>—</pre>
    `,document.body.appendChild(e),this.el=e,this.text=e.querySelector("[data-text]"),this.text.value=Vg,this.statusEl=e.querySelector("[data-status]"),this.meter=e.querySelector("[data-meter]"),this.dirEl=e.querySelector("[data-dir]"),this.lineIndex=0,this.status={},this.stats={};const n=e.querySelector("[data-phys]");this.physButtons=us.map((i,a)=>{const o=document.createElement("button");return o.textContent=`${a+1} ${Wg[i]}`,o.onclick=()=>t.physics(i),n.appendChild(o),o}),e.addEventListener("click",i=>{const a=i.target?.dataset?.act;a&&(a==="verse"&&this.nextVerse(),a==="poem"&&t.poem(this.lines()),a==="stop"&&t.stop(),a==="figure"&&t.figure(e.querySelector("[data-fig]").value,e.querySelector("[data-mode]").value,e.querySelector("[data-fill]").value),a==="release"&&t.release())}),t.startOpen&&this.toggle(!0)}lines(){return this.text.value.split(`
`).map(t=>t.trim()).filter(Boolean)}nextVerse(){const t=this.lines();if(!t.length)return;const e=t[this.lineIndex%t.length];this.lineIndex++,this.actions.verse(e)}get isOpen(){return this.el.classList.contains("open")}isTyping(){return this.isOpen&&document.activeElement===this.text}toggle(t){this.el.classList.toggle("open",t??!this.isOpen)}setStatus(t){Object.assign(this.status,t),this._renderStatus()}setStats(t){this.stats=t,this.isOpen&&this._renderStatus(),this.physButtons.forEach((e,n)=>e.classList.toggle("on",us[n]===t.mode))}setLevel(t){this.isOpen&&(this.meter.style.width=`${Math.round(Math.min(1,t)*100)}%`)}setDirection(t){const{verso:e,modo_visual:n,figura:i,fisica:a,relleno:o,tipografia:r,palabras_clave:l,paleta:c,provider:u,latencia_ms:h}=t;this.dirEl.textContent=JSON.stringify({verso:e,modo_visual:n,figura:i,relleno:o,tipografia:r,fisica:a,paleta:c,palabras_clave:l,provider:u,latencia_ms:h},null,1)}_renderStatus(){const t={...this.status,...this.stats},e=i=>["ok","connected","ollama","deepseek"].includes(i)?"ok":["error","reconnecting","offline","unavailable","silencio"].includes(i)?"bad":"",n=[["backend",t.backend],["micrófono",t.mic],["",t.mic_device],["openai",t.openai],["",t.openai_detail],["llm",t.llm],["web en vivo",t.difusion],["fps",t.fps],["calidad",t.calidad],["glifos",t.total?`${t.visible} visibles / ${t.total}`:""],["verso vivo",t.line],["figura",t.figure?`${t.figureName} (${t.figure})`:t.figureName],["física",t.mode],["atlas",t.atlas]];this.statusEl.innerHTML=n.map(([i,a])=>`<b>${i}</b><span class="${e(a)}">${a??"—"}</span>`).join("")}}const vh=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Xg={luna:["luna","lunar","noche","nocturno","eclipse"],corazon:["corazon","amor","latido","pecho","amar","amada","amado","beso"],gota:["lagrima","lagrimas","gota","llorar","llanto","rocio"],ojo:["ojo","ojos","mirada","mirar","pupila","ver","veo"],sol:["sol","luz","dia","amanecer","alba","mediodia","verano"],estrella:["estrella","estrellas","astro","constelacion","cielo"],espiral:["espiral","remolino","vertigo","laberinto","caracol"],ola:["mar","ola","olas","oceano","agua","rio","marea","orilla"],arbol:["arbol","arboles","bosque","raiz","raices","rama","ramas","tronco"],pajaro:["pajaro","pajaros","ave","aves","vuelo","volar","alas","golondrina"],pez:["pez","peces","escama","anzuelo"],hoja:["hoja","hojas","otono"],flor:["flor","flores","rosa","petalo","petalos","jardin","primavera"],montana:["montana","montanas","piedra","cumbre","cerro","volcan"],llama:["fuego","llama","llamas","arder","arde","quemar","hoguera","incendio","vela"],mariposa:["mariposa","mariposas","crisalida","polilla"],reloj:["reloj","hora","horas","minuto","espera","esperar"],casa:["casa","hogar","puerta","ventana","techo","habitacion"],mano:["mano","manos","dedos","tocar","caricia","palma"],nube:["nube","nubes","niebla","bruma","tormenta"]},qg={lluvia_text_rain:["lluvia","llueve","caer","cae","caen","caida","llanto","lagrimas","peso","descender"],enjambre_lozano:["nosotros","multitud","voces","gente","ciudad","pajaros","abejas","todos","juntos"],vortice_sandison:["tiempo","viento","remolino","girar","gira","vertigo","eterno","universo","cosmos","infinito"],dispersion_ceniza:["ceniza","cenizas","polvo","olvido","olvidar","muerte","morir","humo","ruina","adios","nada"]},xh={ambar:"#E3A14B",carmin:"#B3122E",ninguno:"#C9C4BA"},jg={carmin:["sangre","herida","corazon","rojo","beso","fuego","amor","rosa"],ambar:["sol","luz","oro","dorado","fuego","vela","otono","miel","amanecer"]},Yg=new Set("el la los las un una unos unas de del al a en y o u que se su sus mi mis tu tus me te le lo nos es son fue como con por para sin sobre entre hasta desde cuando donde quien ya no si mas pero muy tan este esta eso ese esa hay ha he yo el ella ellos todo toda".split(" ")),ji=[];function Kg(s){const t=(s.toLowerCase().match(/[a-záéíóúüñ]+/g)||[]).filter(e=>e.length>2&&!Yg.has(vh(e)));return[...new Set(t)].sort((e,n)=>n.length-e.length).slice(0,6)}function Ro(s){const t=new Set(vh(s).match(/[a-zñü]+/g)||[]),e=c=>{let u=null,h=0;for(const[d,f]of Object.entries(c)){const g=f.filter(_=>t.has(_)).length;g>h&&([u,h]=[d,g])}return[u,h]};let[n]=e(Xg),[i,a]=e(qg);i||(i=us[Math.random()*4|0]);let o=n&&a>0?"hibrido":n?"concreto":"simbolico";const r=ji.length;r>=2&&ji[r-1]===o&&ji[r-2]===o&&(o==="simbolico"?(o="hibrido",n=n||Ai[Math.random()*Ai.length|0]):o="simbolico"),ji.push(o),ji.length>4&&ji.shift();let l="ninguno";for(const[c,u]of Object.entries(jg))if(u.some(h=>t.has(h))){l=c;break}return Mh({modo_visual:o,figura:n||Ai[Math.random()*Ai.length|0],svg_paths:[],relleno:"ambos",fisica:{modo:i,intensidad:Math.min(1,.35+.08*t.size),velocidad:.45,turbulencia:i==="dispersion_ceniza"?.7:.4,densidad:.6},paleta:{base:"#F4F1EA",secundario:"#8C8984",acento:xh[l],uso_acento:l==="ninguno"?0:.12},tipografia:"mixta",palabras_clave:Kg(s),emocion:"contemplacion",duracion_s:14,verso:s,provider:"local"})}function Mh(s={}){const t=(a,o,r)=>o.includes(a)?a:r,e=(a,o)=>Number.isFinite(+a)?Math.min(1,Math.max(0,+a)):o,n=typeof s.fisica=="object"&&s.fisica?s.fisica:{},i=typeof s.paleta=="object"&&s.paleta?s.paleta:{};return{...s,modo_visual:t(s.modo_visual,["concreto","simbolico","hibrido"],"simbolico"),figura:t(s.figura,Ai,Ai[0]),svg_paths:Array.isArray(s.svg_paths)?s.svg_paths.filter(a=>typeof a=="string").slice(0,3):[],relleno:t(s.relleno,["contorno","volumen","ambos"],"ambos"),fisica:{modo:t(n.modo,us,"lluvia_text_rain"),intensidad:e(n.intensidad,.5),velocidad:e(n.velocidad,.45),turbulencia:e(n.turbulencia,.4),densidad:e(n.densidad,.6)},paleta:{base:/^#[0-9a-f]{6}$/i.test(i.base)?i.base:"#F4F1EA",secundario:/^#[0-9a-f]{6}$/i.test(i.secundario)?i.secundario:"#8C8984",acento:/^#[0-9a-f]{6}$/i.test(i.acento)?i.acento:xh[i.acento]||"#C9C4BA",uso_acento:Math.min(.25,e(i.uso_acento,.06))},tipografia:t(s.tipografia,["serif","mono","mixta"],"mixta"),palabras_clave:Array.isArray(s.palabras_clave)?s.palabras_clave.map(String).slice(0,6):[],duracion_s:Math.min(40,Math.max(6,+s.duracion_s||14)),verso:typeof s.verso=="string"?s.verso:""}}const Aa=[244,241,234],As=(s,t)=>(.2126*s[t]+.7152*s[t+1]+.0722*s[t+2])/255;function _a(s,{monocromo:t=!0,maxSide:e=900}={}){const n=s.naturalWidth||s.width,i=s.naturalHeight||s.height,a=Math.min(1,e/Math.max(n,i)),o=Math.max(1,Math.round(n*a)),r=Math.max(1,Math.round(i*a)),l=document.createElement("canvas");l.width=o,l.height=r;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,o,r);const u=c.getImageData(0,0,o,r),h=u.data,d=[0,(o-1)*4,(r-1)*o*4,((r-1)*o+o-1)*4],f=d.every(p=>h[p+3]>200),g=[0,1,2].map(p=>d.reduce((w,S)=>w+h[S+p],0)/4);let _=0,m=!1;if(t&&!f){let p=0,w=0;for(let S=0;S<h.length;S+=4)h[S+3]>128&&(p+=As(h,S),w++);m=w>0&&p/w<.45;for(let S=0;S<h.length;S+=4)h[S+3]>128&&(_=Math.max(_,m?1-As(h,S):As(h,S)))}for(let p=0;p<h.length;p+=4){let w=h[p+3]/255;if(f){const S=Math.hypot(h[p]-g[0],h[p+1]-g[1],h[p+2]-g[2]);w*=Math.min(1,Math.max(0,(S-24)/56))}else if(_>0){const S=m?1-As(h,p):As(h,p);w*=Math.min(1,Math.max(0,(S/_-.18)/.5))}t&&(h[p]=Aa[0],h[p+1]=Aa[1],h[p+2]=Aa[2]),h[p+3]=Math.round(w*255)}return c.putImageData(u,0,0),yh(l)}function yh(s){const t=s.getContext("2d",{willReadFrequently:!0}),{width:e,height:n}=s,i=t.getImageData(0,0,e,n).data;let a=e,o=n,r=-1,l=-1;for(let u=0;u<n;u++)for(let h=0;h<e;h++)i[(u*e+h)*4+3]>16&&(h<a&&(a=h),h>r&&(r=h),u<o&&(o=u),u>l&&(l=u));if(r<0)return s;const c=document.createElement("canvas");return c.width=r-a+1,c.height=l-o+1,c.getContext("2d").drawImage(s,a,o,c.width,c.height,0,0,c.width,c.height),c}function bh(s,t,e,{gap:n=.22}={}){const i=s.length;if(!i)return[];let a=null;for(let d=1;d<=i;d++){const f=Math.ceil(i/d),g=t/d,_=e/f;let m=1/0;for(const w of s){const S=g*(1-n),M=_*(1-n),R=Math.min(S,M*w);m=Math.min(m,R*(R/w))}const p=m*(1-.04*Math.abs(d-f));(!a||p>a.score)&&(a={cols:d,rows:f,cw:g,ch:_,area:m,score:p})}const{cols:o,rows:r,cw:l,ch:c,area:u}=a,h=[];for(let d=0;d<i;d++){const f=Math.floor(d/o),g=f===r-1?i-f*o:o,_=d-f*o,m=(o-g)*l/2,p=s[d];let w=Math.sqrt(u*p),S=w/p;const M=Math.min(1,l*(1-n)/w,c*(1-n)/S);w*=M,S*=M,h.push({x:m+_*l+(l-w)/2,y:f*c+(c-S)/2,w,h:S})}return h}function Zg(s,t=8){const e=Math.max(1,t|0),n=Math.ceil(s.length/e);if(n<=1)return[s];const i=Math.ceil(s.length/n),a=[];for(let o=0;o<s.length;o+=i)a.push(s.slice(o,o+i));return a}function Jg(s,t=1600,e=900){const n=bh(s.map(o=>o.width/o.height),t,e),i=document.createElement("canvas");i.width=t,i.height=e;const a=i.getContext("2d");return s.forEach((o,r)=>a.drawImage(o,n[r].x,n[r].y,n[r].w,n[r].h)),i}class Po{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="logostage",document.body.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.cur=null,this.anim=0,this.visible=!1,this.resize(),window.addEventListener("resize",()=>{this.resize(),this.cur&&this.page&&(this.cur=this._render(this.page)),!this.anim&&this.cur&&this._blit(this.cur)})}resize(){const t=Math.min(window.devicePixelRatio||1,2),e=wn();this.canvas.width=Math.round(e.w*t),this.canvas.height=Math.round(e.h*t)}_render(t){const e=this.canvas.width,n=this.canvas.height,i=document.createElement("canvas");i.width=e,i.height=n;const a=i.getContext("2d"),o=this.area||{w:.8,h:.62},r=mc(),l=e*r.x0,c=e*(r.x1-r.x0);let u=c*o.w,h=n*o.h,d=l+(c-u)/2,f=(n-h)/2;this.bounds=null;const g=this.tarjeta?this._card(a,this.tarjeta,{fx0:l,fw:c,H:n,ax:d,ay:f,aw:u,ah:h}):null;if(g&&({x:d,y:f,w:u,h}=g),!this.bounds){const m=n*.06;this.bounds={x0:(d-m)/e,x1:(d+u+m)/e,y0:(f-m)/n,y1:(f+h+m)/n}}const _=bh(t.map(m=>m.width/m.height),u,h,{gap:o.gap??.22});return this.rects=_.map(m=>({x:d+m.x,y:f+m.y,w:m.w,h:m.h})),t.forEach((m,p)=>a.drawImage(m,this.rects[p].x,this.rects[p].y,this.rects[p].w,this.rects[p].h)),i}_card(t,e,{fx0:n,fw:i,H:a,ax:o,ay:r,aw:l,ah:c}){const u=e.acento||"#ccff00",h=Math.round(a*.082),d=(V,H)=>`${V} ${Math.round(H)}px "Geist Mono", "IBM Plex Mono", Consolas, monospace`,f=(V,H)=>("letterSpacing"in t&&(t.letterSpacing=`${H}em`),V),g=e.solo?l:i*.9,_=e.solo?c+h*3.2:a*.86,m=e.solo?o:n+(i-g)/2,p=(a-_)/2,w=Math.max(1,Math.round(a/500)),S=t.canvas.width,M=a*.03;this.bounds={x0:(m-M)/S,x1:(m+g+M)/S,y0:(p-M)/a,y1:(p+_+M)/a},e.solo||(t.fillStyle="rgba(0,0,0,0.8)",t.fillRect(m,p+h,g,_-h),t.save(),t.strokeStyle="rgba(214,224,180,0.5)",t.lineWidth=w,t.setLineDash([w,w*3]),t.strokeRect(m+w/2,p+h+w/2,g-w,_-h-w),t.restore());const R=h*3.75;t.fillStyle=u,t.fillRect(m,p,R,h),t.fillStyle="#000",t.textBaseline="middle",t.textAlign="center",t.font=d(700,h*.66),[..."FLAT"].forEach((V,H)=>t.fillText(V,m+R*(.14+H*.24),p+h*.54)),t.textAlign="left",t.font=d(500,h*.27);const P=f("FESTIVAL LATINOAMERICANO",.14);t.fillStyle="rgba(0,0,0,0.82)",t.fillRect(m+R,p,t.measureText(P).width+h*.6,h),t.fillStyle="rgba(244,241,234,0.78)",t.fillText(P,m+R+h*.3,p+h*.33),t.fillText("DE ARTE & TECNOLOGÍA",m+R+h*.3,p+h*.68),"letterSpacing"in t&&(t.letterSpacing="0em");let T=0;if(e.etiqueta){const V=h*.66;t.font=d(700,V*.42);const H=f(String(e.etiqueta).toUpperCase(),.18),z=t.measureText(H).width+V*1.1,U=p+_-V-(e.solo?0:h*.28),O=m+(e.solo?0:h*.28);t.fillStyle=u,t.fillRect(O,U,z,V),t.fillStyle="#000",t.fillText(H,O+V*.5,U+V*.54),"letterSpacing"in t&&(t.letterSpacing="0em"),T=V+h*.5}if(e.solo)return null;let b=h*.55;e.titulo&&(t.font=d(500,h*.4),t.fillStyle="rgba(244,241,234,0.82)",t.textAlign="center",t.fillText(f(String(e.titulo).toUpperCase(),.22),m+g/2,p+h*1.95),"letterSpacing"in t&&(t.letterSpacing="0em"),t.textAlign="left",b=h*2);const x=g*.07,y=p+h+b,I=p+_-Math.max(T,h*.5)-h*.2;return{x:m+x,y,w:g-x*2,h:Math.max(h,I-y)}}_tint(t,e){const n=document.createElement("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");return i.drawImage(t,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,n.width,n.height),n}_blit(t){const{ctx:e,canvas:n}=this;e.globalCompositeOperation="source-over",e.clearRect(0,0,n.width,n.height),t&&e.drawImage(t,0,0)}show(t,{duration:e=.75,intensity:n=1,area:i=null,tarjeta:a=null}={}){this.page=t,this.area=i,this.tarjeta=a;const o=this._render(t),r=this.cur;this.cur=o,this.visible=!0,this.canvas.classList.add("on"),this._transition(r,o,e,n)}hide({duration:t=.5}={}){if(!this.visible)return;this.visible=!1;const e=this.cur;this.cur=null,this.page=null,this._transition(e,null,t,1,()=>this.canvas.classList.remove("on"))}crumble({cell:t=20,secs:e=1.6,cover:n=.55,lum:i=!1}={}){if(!this.visible||!this.cur)return[];const a=this.canvas.width,o=this.canvas.height,r=this.rects?.[0]||{x:0,y:0,w:a,h:o},l=Math.max(0,Math.floor(r.x)),c=Math.max(0,Math.floor(r.y)),u=Math.min(a-l,Math.ceil(r.w)),h=Math.min(o-c,Math.ceil(r.h));if(u<2||h<2)return[];const d=this.cur.getContext("2d",{willReadFrequently:!0}).getImageData(l,c,u,h).data,f=[],g=Math.max(4,Math.round(t));for(let P=0;P<h;P+=g)for(let T=0;T<u;T+=g){let b=0,x=0,y=0;for(let V=P+1;V<Math.min(h,P+g);V+=3)for(let H=T+1;H<Math.min(u,T+g);H+=3){y++;const z=(V*u+H)*4;d[z+3]>120&&(b++,i&&.3*d[z]+.59*d[z+1]+.11*d[z+2]>70&&x++)}if(!b)continue;const I=e*(.55*(T/u)+.45*Math.random());f.push({x:l+T,y:c+P,s:g,at:I,letter:y>0&&(i?x:b)/y>=n})}const _=document.createElement("canvas");_.width=a,_.height=o;const m=_.getContext("2d");m.drawImage(this.cur,0,0);const p=[...f].sort((P,T)=>P.at-T.at),w=this.animTok=(this.animTok||0)+1;this.anim=w,this.visible=!1,this.cur=null,this.page=null;const S=performance.now();let M=0;const R=()=>{if(w!==this.animTok)return;const P=(performance.now()-S)/1e3;for(;M<p.length&&p[M].at<=P;){const T=p[M++];m.clearRect(T.x-1,T.y-1,T.s+2,T.s+2)}this._blit(_),M<p.length?ai(R):(this.anim=0,this._blit(null),this.canvas.classList.remove("on"))};return ai(R),f}assemble(t,{area:e=null,tarjeta:n=null,cell:i=20,secs:a=1.6,lead:o=1.1,cover:r=.3}={}){this.page=t,this.area=e,this.tarjeta=n;const l=this._render(t);this.cur=l,this.visible=!0,this.canvas.classList.add("on");const c=this.canvas.width,u=this.canvas.height,h=this.rects?.[0]||{x:0,y:0,w:c,h:u},d=Math.max(0,Math.floor(h.x)),f=Math.max(0,Math.floor(h.y)),g=Math.min(c-d,Math.ceil(h.w)),_=Math.min(u-f,Math.ceil(h.h));if(g<2||_<2)return this._blit(l),[];const m=l.getContext("2d",{willReadFrequently:!0}).getImageData(d,f,g,_).data,p=Math.max(4,Math.round(i)),w=[];for(let z=0;z<_;z+=p)for(let U=0;U<g;U+=p){let O=0,B=0,W=0;for(let nt=z+1;nt<Math.min(_,z+p);nt+=3)for(let lt=U+1;lt<Math.min(g,U+p);lt+=3){W++;const Rt=(nt*g+lt)*4;m[Rt+3]>60&&(O++,.3*m[Rt]+.59*m[Rt+1]+.11*m[Rt+2]>70&&B++)}if(!O)continue;const st=o+a*(.55*(U/g)+.45*Math.random());w.push({x:d+U,y:f+z,s:p,at:st,letter:W>0&&B/W>=r})}const S=[...w].sort((z,U)=>z.at-U.at),M=document.createElement("canvas");M.width=c,M.height=u;const R=M.getContext("2d"),[P,T]=this.colors||["#ff9898","#9999ff"],b={r:this._tint(l,P),c:this._tint(l,T)},x=this.animTok=(this.animTok||0)+1;this.anim=x;const y=performance.now();let I=0;const V=[],H=()=>{if(x!==this.animTok)return;const z=(performance.now()-y)/1e3;for(;I<S.length&&S[I].at<=z;){const O=S[I++];R.drawImage(l,O.x,O.y,O.s,O.s,O.x,O.y,O.s,O.s),V.push({q:O,until:O.at+.16,dx:(Math.random()-.5)*O.s*3})}const{ctx:U}=this;U.globalCompositeOperation="source-over",U.clearRect(0,0,c,u),U.drawImage(M,0,0),U.globalCompositeOperation="lighter";for(let O=V.length-1;O>=0;O--){const B=V[O];if(z>B.until){V.splice(O,1);continue}const{q:W}=B,st=W.s*.35;U.drawImage(b.r,W.x,W.y,W.s,W.s,W.x+B.dx+st,W.y,W.s,W.s),U.drawImage(b.c,W.x,W.y,W.s,W.s,W.x+B.dx-st,W.y,W.s,W.s)}U.globalCompositeOperation="source-over",I<S.length||V.length?ai(H):(this.anim=0,this._blit(l))};return ai(H),w}_transition(t,e,n,i,a){const o=this.animTok=(this.animTok||0)+1;this.anim=o;const{ctx:r,canvas:l}=this,c=l.width,u=l.height,[h,d]=this.colors||["#ff9898","#9999ff"],f=[t,e].map(w=>w?{b:w,r:this._tint(w,h),c:this._tint(w,d)}:null),g=performance.now();let _=0,m=[];const p=()=>{if(o!==this.animTok)return;const w=performance.now(),S=Math.min(1,(w-g)/(n*1e3)),M=Math.sin(Math.PI*S)*i;if(w-_>45){_=w,m=[];let R=0;for(;R<u;){const P=Math.max(2,Math.round(Math.random()**2*u*.09));m.push({y:R,h:P,dx:(Math.random()-.5)*c*.18*M*(Math.random()<.35?2.2:1),src:Math.random()<S?1:0,split:Math.random()<.6}),R+=P}}r.globalCompositeOperation="source-over",r.clearRect(0,0,c,u),r.globalCompositeOperation="lighter";for(const R of m){const P=f[R.src]||f[1-R.src];if(!P)continue;const T=R.split?c*.012*M:0;T?(r.drawImage(P.r,0,R.y,c,R.h,R.dx+T,R.y,c,R.h),r.drawImage(P.c,0,R.y,c,R.h,R.dx-T,R.y,c,R.h)):r.drawImage(P.b,0,R.y,c,R.h,R.dx,R.y,c,R.h)}if(M>.4)for(let R=0;R<6;R++){const P=f[Math.random()<S?1:0];if(!P)continue;const T=c*(.05+Math.random()*.25),b=u*(.01+Math.random()*.05),x=Math.random()*(c-T),y=Math.random()*(u-b);r.drawImage(P.b,x,y,T,b,x+(Math.random()-.5)*c*.2,y,T,b)}S<1?ai(p):(this.anim=0,this._blit(e),a?.())};ai(p)}}function Qg(s,{aspect:t=4,upper:e=!0}={}){const n=String(s||"").trim().replace(/\s+/g," "),i=e?n.toUpperCase():n,a=i.split(" "),o=480,r=`700 ${o}px "Marca FLAT", "Geist Mono", "IBM Plex Mono", monospace`,l=document.createElement("canvas").getContext("2d");l.font=r;const c=g=>l.measureText(g).width,u=o*1.04;let h=null;for(let g=1;g<=Math.min(4,a.length);g++){const _=c(i)/g,m=[];let p="";for(const R of a){const P=p?`${p} ${R}`:R;p&&c(P)>_*1.08&&m.length<g-1?(m.push(p),p=R):p=P}m.push(p);const w=Math.max(...m.map(c)),S=m.length*u,M=Math.min(t/w,1/S);(!h||M>h.scale*1.02)&&(h={lines:m,bw:w,bh:S,scale:M})}const d=document.createElement("canvas");d.width=Math.ceil(h.bw+o*.1),d.height=Math.ceil(h.bh+o*.1);const f=d.getContext("2d");return f.font=r,f.fillStyle=`rgb(${Aa.join(",")})`,f.textAlign="center",f.textBaseline="middle",h.lines.forEach((g,_)=>f.fillText(g,d.width/2,o*.05+u*(_+.5))),yh(d)}const Lo=["clasica","muro","cruce","constelacion","sedimento","partitura"],rc={1:"clasica",2:"muro",3:"cruce",4:"constelacion",5:"clasica",6:"sedimento",7:"partitura",8:"muro",9:"constelacion"},Ca=new Set(["c","d","f","s","p","t","l","z","0"," "]);function ci(s,t){const e=String(s?.tecla||"").trim().toLowerCase().slice(0,1);return e||(t<9?String(t+1):"")}function Sh(s,t){if(Lo.includes(s?.animacion))return s.animacion;const e=ci(s,t);return rc[e]?rc[e]:Lo[t%Lo.length]}const Ke="FLAT",He={flat:"FLAT",charlas:"Ciclo de charlas y talleres FLAT",vertice:"Vértice - Laboratorio de Blockchain"},Ci=s=>s==="umbral"?"flat":He[s]?s:"",Ra=s=>He[Ci(s?.presentacion)]||Ke,t_={organizadores:"Organiza","socio-cultural":"Esto solo es posible gracias a",patrocinadores:"Esto solo es posible gracias a",acompanan:"Acompaña",apoyan:"Acompaña",embajadas:"Embajadas y consulados","media-partner":"Media partner"},wh=s=>t_[String(s||"").replace(/\/+$/,"").split("/").pop()]||"",Do=(s,t,e,n)=>Number.isFinite(s)?Math.min(e,Math.max(t,s)):n,an={artists:[{name:"Nombre del artista 1"},{name:"Nombre del artista 2"},{name:"Nombre del artista 3"},{name:"Nombre del artista 4"}],loop:[{tipo:"logos",carpeta:"logos/flat",imagenes:[],render:"imagen",duracion:10,por_pagina:1,de_a_uno:!0,monocromo:!0,letras:"",alt:"FLAT",fondo:!0},{tipo:"texto",contenido:Ke,render:"solido",duracion:12,letras:Ke.toUpperCase()},{tipo:"logos",carpeta:"logos/organizadores",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"ORGANIZAN"},{tipo:"logos",carpeta:"logos/socio-cultural",imagenes:[],render:"imagen",duracion:16,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"SOCIO CULTURAL"},{tipo:"logos",carpeta:"logos/patrocinadores",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"PATROCINAN"},{tipo:"logos",carpeta:"logos/acompanan",imagenes:[],render:"imagen",duracion:8,por_pagina:10,de_a_uno:!1,monocromo:!0,letras:"",alt:"ACOMPAÑAN"},{tipo:"logos",carpeta:"logos/embajadas",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"EMBAJADAS"},{tipo:"logos",carpeta:"logos/media-partner",imagenes:[],render:"imagen",duracion:6,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"MEDIA PARTNER"},{tipo:"logos",carpeta:"logos/apoyan",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"APOYAN"}],prompt_estetica:"",curaduria:"",imagenes:"grilla",polaridad:"alternar",presentacion:"flat",formato:"8400x690/3175,1775,3450",inicio_por_voz:!0,umbral_voz:.35,forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",tratamiento:"azar",prompt_grilla:"",director:"openai",cadencia:{preset:"estrofa"},estilos:{activos:["caligrama","ascii","glitch"],modo:"llm"},glitch_ambiente:0,ascii_filas:40,marca:{base:"#FFFFFF",secundario:"#CCCCCC",acento:"#CCFF00",fuente:"",fuente_nombre:"",mayusculas:!0,global:!0},muro:{tipo:"grilla",filas:34,mayusculas:!0},cero:{palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100},loop_estilo:{fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1,color_particulas:"#ffffff"},logos_ocultos:["grupo-huentala"],brillo:{fondo:1,palabras:1,cosas:1},franjas:[],pointcloud:!0,profundidad:.45,nube:1,orbita:.6,device:""},va=new Map;function Yi(s){return va.has(s)||va.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>{va.delete(s),e(new Error(`no se pudo cargar ${String(s).slice(0,60)}`))},n.src=s})),va.get(s)}class e_{constructor({field:t,onSession:e,notify:n,fetchLogos:i,onPrerollReset:a,interiorTarget:o=4e3}){this.field=t,this.onPrerollReset=a,this.recToken=0,this.fetchLogos=i,this.pageTimers=[],this.logoCache=new Map,this.onSession=e,this.notify=n,this.interiorTarget=o,this.settings=structuredClone(an),this.state="loop",this.mode="poema",this.recording=!1,this.artistIdx=-1,this.loopIndex=-1,this.loopTimer=0,this.loopToken=0,this.overlay=document.createElement("div"),this.overlay.id="overlay",this.overlayImg=document.createElement("img"),this.overlay.appendChild(this.overlayImg),document.body.appendChild(this.overlay),this.stage=new Po,this.titleStage=new Po,this.solidText="",this.placaStage=new Po,this.placaText="",this.corner=document.createElement("div"),this.corner.id="corner",this.cornerImg=document.createElement("img"),this.corner.appendChild(this.cornerImg),document.body.appendChild(this.corner),this.sponsors=document.createElement("div"),this.sponsors.id="sponsors",this.sponsors.innerHTML='<div class="sp-box"><span class="sp-title">Esto es posible gracias a</span><div class="sp-stage"><img alt=""><span class="sp-role"></span></div><div class="sp-bar"><i></i></div></div>',document.body.appendChild(this.sponsors),this.spItems=null,this.spIdx=-1,this.spTimer=0}_reserveCorners(t=2.5){const e=this.field,n=e.W,i=e.H,a=e.focus.x0+n/2,o=e.focus.w,r=Math.min(i*.42,o*.28),l=r*.34,c=i*.05,u=o*.03,h=r*.17,d=i*.03,f=g=>(c+h+l+g+d)/i;e.reservedFrac=[{x0:a/n,x1:(a+u+Math.min(l*Math.max(.3,t),r*1.1)+d)/n,y0:0,y1:f(0)},{x0:(a+o-u-r-d)/n,x1:(a+o)/n,y0:0,y1:f(r*.1)}]}async _showCorner(t=0){this._reserveCorners(this.cornerAr||2.5);const e=this.cornerTok=(this.cornerTok||0)+1;if(!this.cornerSrc)try{const i=this._loopSteps().find(o=>o.tipo==="logos"&&/flat/i.test(o.carpeta||""))||{carpeta:"logos/flat"},a=this.fetchLogos?await this.fetchLogos(i.carpeta):[];if(a.length){const o=_a(await Yi(a[0]),{monocromo:!0});this.cornerSrc=typeof o.toDataURL=="function"?o.toDataURL():a[0],this.cornerAr=(o.width||1)/(o.height||1)}}catch(i){console.warn("[corner]",i.message)}const n=()=>e===this.cornerTok&&this.state==="perform"&&this.mode==="pocas";n()&&(this._reserveCorners(this.cornerAr||2.5),t>0&&await new Promise(i=>dn(i,t)),n()&&(this.cornerSrc&&(this.cornerImg.src=this.cornerSrc,this.corner.classList.remove("off"),this.corner.classList.add("on")),this._startSponsors(e,n)))}_hideCorner(){this.cornerTok=(this.cornerTok||0)+1;for(const t of[this.corner,this.sponsors])t.classList.contains("on")&&(t.classList.remove("on"),t.classList.add("off"));Qe(this.spTimer),this.spTimer=0,this.field.reservedFrac=[]}async _sponsorItems(){if(this.spItems)return this.spItems;const t=this.settings.marca?.acento||"#ccff00",e=[[/socio/i,"#9999ff"],[/patrocin/i,"#ff9898"],[/organiza/i,t]],n=[];let i=!1;for(const a of this._loopSteps()){if(a.tipo!=="logos"||/flat|vertice/i.test(a.carpeta||""))continue;let o=[];try{o=this.fetchLogos?await this.fetchLogos(a.carpeta):[]}catch{i=!0}const r=String(a.alt||"").trim(),l=(e.find(([u])=>u.test(a.carpeta+" "+r))||[0,t])[1],c=/organiza|socio/i.test(a.carpeta+" "+r)?4500:3e3;for(const u of o)n.push({src:u,rol:r,color:l,ms:c})}return n.length&&!i&&(this.spItems=n),n}async _startSponsors(t,e){const n=await this._sponsorItems();if(!e()||!n.length)return;const i=this.sponsors,a=i.querySelector(".sp-stage"),o=a.querySelector("img"),r=a.querySelector(".sp-role"),l=i.querySelector(".sp-bar i"),c=async d=>{if(!d.ready)try{const f=_a(await Yi(d.src),{monocromo:!0});d.ready=typeof f.toDataURL=="function"?f.toDataURL():d.src}catch{d.ready=d.src}return d.ready},u=async d=>{o.src=await c(d),r.textContent=d.rol,i.style.setProperty("--rc",d.color),l.style.transition="none",l.style.width="0",l.offsetWidth,l.style.transition=`width ${d.ms}ms linear`,l.style.width="100%"},h=async d=>{if(t!==this.cornerTok)return;this.spIdx=(this.spIdx+1)%n.length;const f=n[this.spIdx];if(c(n[(this.spIdx+1)%n.length]),d)a.classList.remove("out","pre"),await u(f);else{if(a.classList.add("out"),await new Promise(g=>dn(g,450)),t!==this.cornerTok)return;await u(f),a.classList.remove("out"),a.classList.add("pre"),a.offsetWidth,a.classList.remove("pre")}t===this.cornerTok&&(this.spTimer=dn(()=>h(!1),f.ms))};await h(!0),e()&&(i.classList.remove("off"),i.classList.add("on"))}get estilo(){return{...an.loop_estilo,...this.settings.loop_estilo||{}}}get telonLoop(){return this.estilo.fondo!=="orbital"}_tarjeta(t){const e=this.estilo;if(!e.tarjeta)return null;const n=String(t?.titulo||"").trim();return{titulo:n==="-"?"":n||wh(t?.carpeta),etiqueta:e.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}}basePalette(){const t=this.settings.marca||{};return t.global?{base:t.base,secundario:t.secundario,acento:t.acento,uso_acento:.08}:{}}setSettings(t){this.settings={...structuredClone(an),...t},this._addNewLogoGroups(),this._addFlatStep(),this._flatLogoCentered(),this._titleAfterFlat();const e=JSON.stringify([(this.settings.loop||[]).filter(n=>n?.tipo==="logos").map(n=>[n.carpeta,n.alt]),this.settings.logos_ocultos||[]]);e!==this.spKey&&(this.spKey=e,this.spItems=null)}_titleAfterFlat(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_titulo_v7)return;const e=t.findIndex(n=>n&&n.tipo==="texto");if(e>=0){const[n]=t.splice(e,1),i=t.findIndex(a=>a&&a.carpeta==="logos/flat");t.splice(i+1,0,n)}this.settings.loop_titulo_v7=!0}_flatLogoCentered(){const t=this.settings.loop;if(!(!Array.isArray(t)||this.settings.loop_flat_v4)){for(const e of t)e&&e.carpeta==="logos/flat"&&(e.fondo=!0,delete e.si_vacia);this.settings.loop_flat_v4=!0}}_addFlatStep(){const t=this.settings.loop;!Array.isArray(t)||this.settings.loop_flat_v3||(t.some(e=>e&&e.carpeta==="logos/flat")||t.unshift(structuredClone(an.loop[0])),this.settings.loop_flat_v3=!0)}_addNewLogoGroups(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_grupos_v2)return;const e=n=>t.some(i=>i&&i.carpeta===n);if(e("logos/organizadores")||e("logos/patrocinadores")){const n=an.loop.filter(a=>a.tipo==="logos"&&!e(a.carpeta));let i=t.reduce((a,o,r)=>o&&o.tipo==="logos"?r+1:a,0);for(const a of n)t.splice(i++,0,structuredClone(a))}this.settings.loop_grupos_v2=!0}get artists(){return(this.settings.artists||[]).map(t=>t&&typeof t=="object"?t:{})}artistForKey(t){return t=String(t||"").toLowerCase(),!t||Ca.has(t)?-1:this.artists.findIndex((e,n)=>e.name&&e.name.trim()&&ci(e,n)===t)}label(){return this.state==="loop"?"loop":this.state==="title"?"título (T para comenzar)":this.state==="artist"?`artista: ${this.artists[this.artistIdx]?.name||""} (tecla ${ci(this.artists[this.artistIdx],this.artistIdx).toUpperCase()})`:this.state==="flat"?"cierre: logo de FLAT (glitch cada 4 s)":`${this.mode} · ${this.recording?"grabando":"detenido"}`}toggleRecord(){this.recording?this.stop():this.start(...this.nextRecording())}artistAnim(t){return Sh(this.artists[t-1],t-1)}nextRecording(){if(this.state==="artist"){const t=this.artistAnim(this.artistIdx+1);return t==="clasica"?["poema",{dissolve:!0}]:["muro",{dissolve:!0,variante:t}]}return[this.state==="perform"?this.mode:"poema",{variante:this.variant}]}stop(){this.recording&&(this._setRecording(!1),this.field.cursorEnabled=!1,this.field.setSpeaking(!1),this.notify("detenido"))}goLoop(t=-1){this._setRecording(!1),Qe(this.loopTimer);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearScene(),e.resetCorpus(this._loopCorpus()),e.cursorEnabled=!1,e.setSceneDensity(.06),e.setPalette(this.basePalette()),e.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),this.state="loop",this.loopIndex=t,this.telonLoop||e.setSceneDensity(0),this.notify("LOOP"),this._nextLoop()}_loopCorpus(){const t=(this.settings.loop||[]).filter(n=>n.tipo==="texto").map(n=>n.letras||n.contenido||"");t.push("FLAT");const e=String(this.settings.curaduria||"").replace(/\s+/g," ").trim().slice(0,500);return e&&t.push(e),t.filter(Boolean).join("  ")||Ke}_loopSteps(){return(this.settings.loop||[]).filter(t=>t&&(t.contenido||t.tipo==="logos"))}step(t=1){const e=this._loopSteps(),n=e.findIndex(r=>r.tipo==="logos"&&/flat/i.test(r.carpeta||"")),i=e.findIndex(r=>r.tipo==="texto"),o=this.state==="loop"&&this.loopIndex===n&&i>=0?i:Math.max(0,n);if(this.state!=="loop"){this.goLoop(o-1);return}this.loopIndex=o-1,this._nextLoop()}async _nextLoop(){if(Qe(this.loopTimer),this.state!=="loop")return;const t=this._loopSteps();if(!t.length)return;this.loopIndex=(this.loopIndex+1)%t.length;const e=t[this.loopIndex],n=++this.loopToken;let i=Math.min(600,Math.max(2,+e.duracion||10));try{const a=await this._playStep(e,n);a===-1?(this.emptySkips=(this.emptySkips||0)+1,i=this.emptySkips>=t.length?4:.05):(this.emptySkips=0,Number.isFinite(a)&&a>0&&(i=a))}catch(a){console.warn("[loop]",a)}n!==this.loopToken||this.state!=="loop"||(this.loopTimer=dn(()=>this._nextLoop(),i*1e3))}async _playStep(t,e){const n=this.field;if(this._hideImage(t.tipo==="logos"),n.clearTitle(),t.tipo==="logos"){n.setBackdrop(this.telonLoop&&!!t.fondo),n.setBackdropHoles([]);const u=await this._playLogos(t,e);if(u===null&&t.si_vacia==="texto"&&e===this.loopToken){this.stage.hide(),n.releaseFigure(!0),n.setBackdrop(this.telonLoop),n.showTitle(t.alt||"FLAT",{maxSize:.2});return}return u===null?-1:u}this.stage.hide(),n.setBackdrop(this.telonLoop),n.setBackdropHoles([]);let i=t.tipo==="imagen"?"imagen":"texto",a=String(t.contenido||""),o=null;if(i==="imagen")try{o=await Yi(a)}catch(u){console.warn("[loop]",u.message,"→ uso el texto alternativo"),i="texto",a=t.alt||t.letras||a.split("/").pop().replace(/\.[a-z0-9]+$/i,"").toUpperCase()}if(e!==this.loopToken)return;const l={modo_visual:"concreto",relleno:"ambos",tipografia:"mixta",verso:t.letras||(i==="texto"?a:this._loopCorpus()),permanente:!0,figura:a.slice(0,40)};if(i==="imagen"&&t.render==="imagen"){n.releaseFigure(!0),this._showImage(o.src);return}if(i==="texto"&&t.imagen){n.releaseFigure(!0),this._showImage(t.imagen,!0);return}if(i==="texto"&&t.render==="solido"){n.releaseFigure(!0),await this._showSolidTitle(a);return}if(i==="texto"&&t.render==="titulo"){n.releaseFigure(!0),n.showTitle(a);return}const c=i==="imagen"?nc(o,{interiorTarget:this.interiorTarget}):ag(a,{interiorTarget:this.interiorTarget,aspect:n.focus.w/n.H});c?n.formFigure(c,l):i==="imagen"?this._showImage(o.src):n.showTitle(a)}async _playLogos(t,e){const n=[];if(t.carpeta&&this.fetchLogos)try{n.push(...await this.fetchLogos(t.carpeta))}catch(c){console.warn("[logos]",c.message)}n.push(...(t.imagenes||[]).filter(Boolean));const i=await Promise.allSettled(n.map(c=>Yi(c)));if(e!==this.loopToken)return 0;const a=t.monocromo!==!1,o=[];if(i.forEach((c,u)=>{if(c.status!=="fulfilled")return;const h=`${a?"m":"c"}|${n[u].length}|${n[u].slice(0,80)}|${n[u].slice(-80)}`;this.logoCache.has(h)||this.logoCache.set(h,_a(c.value,{monocromo:a})),o.push(this.logoCache.get(h))}),!o.length)return null;const r=t.de_a_uno?o.map(c=>[c]):Zg(o,+t.por_pagina||8),l=Math.min(600,Math.max(2,+t.duracion||8));return r.forEach((c,u)=>{const h=dn(()=>e===this.loopToken&&this._showLogoPage(c,t),u*l*1e3);this.pageTimers.push(h)}),l*r.length}_showLogoPage(t,e){const n=this.field;if(e.render==="letras"){this.stage.hide();const i=nc(Jg(t),{interiorTarget:this.interiorTarget});if(i){n.formFigure(i,{modo_visual:"concreto",relleno:"volumen",tipografia:"mono",verso:e.letras||e.alt||"LOGOS",permanente:!0,figura:"logos"});return}}if(n.releaseFigure(!0),e.fondo&&t.length){const i={w:.42,h:.4},a=t[0].width/t[0].height,o=Math.min(n.focus.w*i.w,n.H*i.h*a),r=o/a,l=n.H*.05,c=n.focus.cx;n.setBackdropHoles([{x0:c-o/2-l,x1:c+o/2+l,y0:-r/2-l,y1:r/2+l}]),this.stage.show(t,{area:i});return}this.stage.show(t,{tarjeta:this._tarjeta(e)})}_showImage(t,e=!1){this.overlayImg.src=t,this.overlay.classList.toggle("pleno",e),this.overlay.classList.add("on")}async _showSolidTitle(t){const e=this.field,n={w:.86,h:.5},i=String(t||"").trim();if(!i)return;if(!(this.titleStage.visible&&this.solidText===i)){try{await document.fonts.load('700 100px "Geist Mono"')}catch{}const c=Qg(i,{aspect:e.focus.w*n.w/(e.H*n.h),upper:this.settings.marca?.mayusculas!==!1});this.solidText=i,this.solidAspect=c.width/c.height;const u=this.estilo,h=u.tarjeta?{solo:!0,etiqueta:u.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}:null;this.titleStage.show([c],{area:n,duration:.9,intensity:1.2,tarjeta:h})}const a=this.solidAspect||4,o=Math.min(e.focus.w*n.w,e.H*n.h*a),r=o/a,l=e.H*.04;e.setBackdropHoles([{x0:e.focus.cx-o/2-l,x1:e.focus.cx+o/2+l,y0:-r/2-l,y1:r/2+l}])}_crumbleTitle(){const t=this.titleStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,a=Math.max(5,i*.017),o=t.crumble({cell:a,secs:1.7}),r=this.solidText;this.solidText="";const l=e.H/i,c=o.filter(u=>u.letter).map(u=>({x:((u.x+u.s/2)/n-.5)*e.W,y:(.5-(u.y+u.s/2)/i)*e.H,s:u.s*l,at:u.at}));queueMicrotask(()=>e.crumbleCells(c,r))}async _showPlaca(t,e){const n=this.field;let i=null;try{i=await Yi(t.imagen)}catch(d){console.warn("[placa]",t.imagen,d.message)}if(e!==this.loopToken||this.state!=="artist")return;if(!i){this._crumblePlaca(),n.showTitle(t.name);return}n.setBackdropHoles([{x0:n.focus.x0,x1:n.focus.x0+n.focus.w,y0:-n.H/2,y1:n.H/2}]);const a=this.placaStage,o={w:1,h:1,gap:0};if(this.placaText=t.name,a.visible){a.show([i],{area:o,duration:.8,intensity:1.2});return}const r=a.canvas.width,l=a.canvas.height,c=n.H/l,h=a.assemble([i],{area:o,cell:Math.max(6,l*.03),secs:1.5,lead:1.1}).filter(d=>d.letter).map(d=>({x:((d.x+d.s/2)/r-.5)*n.W,y:(.5-(d.y+d.s/2)/l)*n.H,s:d.s*c,at:d.at}));n.assembleCells(h,t.name)}_crumblePlaca(){const t=this.placaStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,a=e.H/i,o=t.crumble({cell:Math.max(6,i*.03),secs:1.5,cover:.3,lum:!0}),r=this.placaText;this.placaText="";const l=o.filter(c=>c.letter).map(c=>({x:((c.x+c.s/2)/n-.5)*e.W,y:(.5-(c.y+c.s/2)/i)*e.H,s:c.s*a,at:c.at}));return queueMicrotask(()=>e.crumbleCells(l,r)),!0}_hideImage(t=!1,e=!1,n=!1){e||this._crumbleTitle(),n||this._crumblePlaca(),this._hideCorner(),Qe(this.flatTimer),this.flatTimer=0,this.overlay.classList.remove("on"),t||this.stage.hide(),this.pageTimers.forEach(Qe),this.pageTimers=[]}async goFlatFinal(){this._setRecording(!1),Qe(this.loopTimer);const t=++this.loopToken;this._hideImage(!0);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearSparse(),e.clearFlow(),e.clearWords(),e.cursorEnabled=!1,e.releaseFigure(!0),e.clearTitle(),e.setShape(null),e.setBackdropHoles([]),e.setBackdrop(!1),e.setSceneDensity(.03),e.onTransition?.(.9),this.state="flat",this.notify("FLAT");const n=this._loopSteps().find(o=>o.tipo==="logos"&&/flat/i.test(o.carpeta||""))||{carpeta:"logos/flat",monocromo:!0};let i=null;try{const o=this.fetchLogos?await this.fetchLogos(n.carpeta):[];o.length&&(i=_a(await Yi(o[0]),{monocromo:n.monocromo!==!1}))}catch(o){console.warn("[flat]",o.message)}if(t!==this.loopToken||this.state!=="flat")return;if(!i){e.showTitle(n.alt||"FLAT",{maxSize:.2});return}const a={w:.5,h:.46};dn(()=>t===this.loopToken&&this.stage.show([i],{area:a,duration:1.1,intensity:1.3}),900),this.flatTimer=Ih(()=>{if(t!==this.loopToken||this.state!=="flat")return Qe(this.flatTimer);this.stage.hide({duration:.45}),e.onTransition?.(.8),dn(()=>t===this.loopToken&&this.state==="flat"&&this.stage.show([i],{area:a,duration:.9,intensity:1.4}),550)},4e3)}_holdTitle(t){Qe(this.loopTimer),this.loopToken++;for(const e of this.pageTimers)Qe(e);this.pageTimers=[],this.state="title",this.notify(`${t} — T para comenzar`)}goTitle(){this._setRecording(!1),Qe(this.loopTimer),this.loopToken++;const t=this._loopSteps().find(a=>a.tipo==="texto"),e=t&&t.contenido||Ke,n=t?.render==="solido";this._hideImage(!1,n&&this.titleStage.visible&&this.solidText===e.trim());const i=this.field;i.wallFx=!1,i.sparseMode=!1,i.artistWall=!1,i.flowMode=null,i.backdropOnlyShape=!1,i.clearScene(),i.resetCorpus(this._loopCorpus()),i.cursorEnabled=!1,i.setSceneDensity(this.telonLoop?.06:0),i.setPalette(this.basePalette()),i.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),i.setBackdrop(this.telonLoop),t?.imagen?this._showImage(t.imagen,!0):n?this._showSolidTitle(e):i.showTitle(e),this.state="title",this.notify(`${e} — T para comenzar`)}goArtist(t){const e=this.artists[t-1];if(!e?.name?.trim())return this.notify(`No hay artista ${t} (configúralo con C)`,!0),!1;this._setRecording(!1),Qe(this.loopTimer);const n=++this.loopToken,i=String(e.imagen||"").trim();this._hideImage(!1,!1,!!i);const a=this.field;return a.clearScene(),a.resetCorpus(e.name),a.cursorEnabled=!1,a.setSceneDensity(.06),a.setPalette(this.basePalette()),a.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),a.setBackdrop(!0),i||a.showTitle(e.name),a.sparseMode=!1,a.artistWall=!1,a.flowMode=null,a.backdropOnlyShape=!1,a.wallFx=!0,this.state="artist",this.artistIdx=t-1,this.artistAt=performance.now(),i&&this._showPlaca({...e,imagen:i},n),dn(()=>n===this.loopToken&&this.state==="artist"&&this.onPrerollReset?.(),3e3),this.notify(`${ci(e,t-1).toUpperCase()} · ${e.name} — S para comenzar`),!0}start(t="poema",{dissolve:e=!1,variante:n=null}={}){const i=this.state==="artist",a=t==="muro"?n||"muro":null;Qe(this.loopTimer),this.loopToken++;const o=this.placaStage.visible||this.titleStage.visible;this._hideImage();const r=this.field;r.setBackdropHoles([]),this.state!=="perform"&&(r.releaseFigure(!0),e?r.dissolveTitle(2.6):r.clearTitle());const l=a==="sedimento"||a==="partitura"?a:null;r.flowMode!==l&&r.clearFlow(),!(this.state==="perform"&&this.mode===t&&this.variant===a)&&t!=="muro"&&r.clearSparse(),r.sparseMode=t==="pocas"||a==="constelacion";const u={...an.cero,...this.settings.cero||{}};r.sparseMax=t==="pocas"?Math.round(Do(+u.palabras,2,80,12)):14,r.sparseCfg=t==="pocas"?{lineas:u.lineas,vida:Do(+u.vida,2,120,13),tamanos:u.tamanos,aparecen:Do(+u.aparecen,5,100,100),reparto:Array.isArray(u.reparto)?u.reparto:null}:{lineas:"figura",vida:13,tamanos:"media",aparecen:100,reparto:null},r.sparseKeep=0,r.artistWall=a==="muro"||a==="cruce",r.flowMode=a==="sedimento"||a==="partitura"?a:null,r.artistCross=a==="cruce",r.backdropOnlyShape=t==="muro",r.wallFx=t==="poema"||t==="palabras",t==="pocas"?(r.releaseFigure(!0),r.clearTitle(),r.setShape(null),r.clearWords(),r.wipe(),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setPhysics({modo:"lluvia_text_rain",intensidad:.15,velocidad:.3,turbulencia:.1,densidad:.3}),r.onTransition?.(.9)):t==="muro"?((this.state!=="perform"||e)&&r.dissolveBackdrop(2.6),r.setShape(null),r.clearWords(),r.clearSparse(),r.clearFlow(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setSceneDensity(0),r.setPhysics({modo:"lluvia_text_rain",intensidad:.2,velocidad:.3,turbulencia:.1,densidad:.3})):t==="palabras"?(r.releaseFigure(!0),r.setBackdrop(!0),r.wordsToBackdrop=!0,r.cursorEnabled=!1,r.setSceneDensity(.05),r.setPhysics({modo:"lluvia_text_rain",intensidad:.25,velocidad:.3,turbulencia:.1,densidad:.4})):(r.clearWords(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!0,r.setSceneDensity(.18),r.setPhysics({modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.2,densidad:.6})),this.state="perform",this.mode=t,this.variant=a,t==="pocas"&&this._showCorner(o?1300:0);const h=i&&this.artistAt?3e3-(performance.now()-this.artistAt):0;if(h>0){const d=++this.recToken;this.recording=!1,dn(()=>d===this.recToken&&this.state==="perform"&&this._setRecording(!0),h)}else this._setRecording(!0);this.notify(`● GRABANDO · ${{palabras:"palabras",pocas:"pocas palabras",muro:"artista"}[t]||"poema"}`)}goSparse(){this.start("pocas")}startWords(){this.state==="perform"&&this.mode==="palabras"&&this.recording||this.start("palabras")}_setRecording(t){t||(this.recToken=(this.recToken||0)+1),this.recording=t,this.onSession({recording:t,mode:this.mode})}resync(){this.onSession({recording:this.recording,mode:this.mode})}}const n_=[["C","abrir / cerrar este panel"],["→ / ←","loop: alterna FLAT ↔ título del ciclo (desde otro paso vuelve a FLAT). Los logos pasan solos en el loop automático"],["T","desde el título (o cuando sea): empieza a grabar en modo palabras, hasta elegir artista"],["tecla del artista","la que tiene cada uno en «Artistas» (por defecto 1 … 9): su placa; cuando empieza a hablar el nombre se borra y arranca la animación (o con S)"],["0","sólo transcripción: se borra todo; pocas palabras que arman figuras entre ellas y se rompen con glitch"],["Z","cierre: todo se desarma y queda el logo de FLAT, que cada 4 s se rompe con glitch y se vuelve a armar"],["S","grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla)"],["P","detener la grabación (igual que S cuando está grabando)"],["L","volver al loop (deja de grabar)"],["F","pantalla completa"],["D","panel técnico / simulación sin micrófono"]],Io={verso:{min_s:0,palabras:1,pausa_s:0,max_s:0},estrofa:{min_s:14,palabras:10,pausa_s:1.8,max_s:45},contemplativa:{min_s:25,palabras:20,pausa_s:2.5,max_s:70}},i_={clasica:"clásica",muro:"muro",cruce:"cruce",constelacion:"constelación",sedimento:"sedimento",partitura:"partitura"},ae=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),lc=[["#ff9898","Rosa"],["#9999ff","Ciclo Refracción"],["#3333cb","Cinema Liminal"],["#cccccc","Talleres y charlas"],["#9900cc","Espacio Inmersivo"],["#30d618","Blockchain"],["#0074ff","Hackatón"],["#ccff00","Conexión Sonora"],["#e6005c","Exposición"],["#8ecddd","Órbita Performer"]];class s_{constructor({getSettings:t,onChange:e,onDevice:n,onChannel:i,onChannel2:a,onSetRec:o,onShowPrompt:r,requestDevices:l,onScanLogos:c,onSaveKey:u,onRecord:h,onStop:d,onPreviewStyle:f,defaultPrompt:g}){this.onPreviewStyle=f,this.onOpenFolder=arguments[0].onOpenFolder,this.onTestGrid=arguments[0].onTestGrid,this.onRecord=h,this.onStop=d,this.onSaveKey=u,this.onScanLogos=c,this.getSettings=t,this.onChange=e,this.onDevice=n,this.onChannel=i,this.onSetRec=o,this.onCronograma=arguments[0].onCronograma,this.onOpenPage=arguments[0].onOpenPage,this.onKey=arguments[0].onKey,this.remoto=!!arguments[0].remoto,this.crono=null,this.onShowPrompt=r,this.requestDevices=l,this.defaultPrompt=g||"",this.devices=[],this.currentDevice="",this.peak=0,this.lastAudio=0,this.backend=!1;const _=document.createElement("div");_.id="config",this.remoto&&_.classList.add("remoto"),this.avanzado=!1;try{this.avanzado=localStorage.getItem("panelC_avanzado")==="1"}catch{}_.classList.toggle("simple",!this.avanzado),this.lineup={},this.activeKey="",_.innerHTML=`
      <header><h1><span data-pres-title>FLAT</span> · operación</h1><span class="saved" data-saved></span><button data-act="avanzado" title="todo lo demás: cronograma, artistas, micrófono, imagen, logos…">Ajustes ▸</button><button data-act="close">Cerrar (C)</button></header>
      <section class="principal">
        <div class="state">Estado: <b data-state>—</b></div>
        <p class="hint warn" data-notice></p>
        <div class="escena" data-escena></div>
        <div class="row rec">
          <button data-act="record" class="rec-on">● Grabar (S)</button>
          <button data-act="stop" class="rec-off">■ Detener (P)</button>
        </div>
        <details class="atajos"><summary>Atajos de teclado</summary>
          <dl class="keys">${n_.map(([m,p])=>`<dt>${m}</dt><dd>${p}</dd>`).join("")}</dl>
        </details>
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
          ${lc.map(([m,p])=>`<button data-act="swatch" data-color="${m}" title="${p} ${m}" style="background:${m}"></button>`).join("")}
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
      <section data-solo-sala>
        <h2>Clave de OpenAI</h2>
        <div class="row">
          <input data-key type="password" placeholder="pega acá tu clave (sk-…)" autocomplete="off" spellcheck="false">
          <button data-act="save-key">Guardar clave</button>
        </div>
        <div class="vu-info"><span data-key-status>—</span></div>
        <p class="hint">Se guarda en el Llavero de la Mac (fuera de la carpeta del proyecto): actualizar o volver a
        descargar no la borra. Al guardarla, la transcripción se reconecta sola.</p>
      </section>
      <section data-solo-sala>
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
        <div class="vu-info"><span>Web en vivo (página)</span><span data-difusion>—</span></div>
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
          <select data-presentacion>${Object.entries(He).map(([m,p])=>`<option value="${m}">${ae(p)}</option>`).join("")}</select>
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
        <div class="row">
          <span>Color de las partículas:</span>
          <input type="color" data-lest="color_particulas" title="color de las figuras de puntos">
        </div>
        <div class="swatches" title="colores del manual FLAT: clic = color de las partículas">
          ${[["#ffffff","Blanco (como en flatfestival.org)"],...lc].map(([m,p])=>`<button data-act="lest-color" data-color="${m}" title="${p} ${m}" style="background:${m}"></button>`).join("")}
        </div>
        <div class="row"><label><input type="checkbox" data-lest="tarjeta"> Tarjeta en los logos y el título (etiqueta FLAT, marco punteado, «ORGANIZA», «ACOMPAÑA»…)</label></div>
        <div class="row"><label><input type="checkbox" data-lest="grilla"> Grilla fina de fondo</label></div>
        <div class="row"><label><input type="checkbox" data-lest="bloques"> Bloques de color que saltan</label></div>
        <div class="row">
          <span>Etiqueta de abajo:</span>
          <input data-lest="etiqueta" maxlength="24" placeholder="MMAMM">
        </div>
        <div class="row">
          <span>Logos ocultos:</span>
          <input data-ocultos placeholder="grupo-huentala, otro-logo" title="parte del nombre del archivo, separados por coma">
        </div>
        <p class="hint">Logos ocultos: parte del nombre del archivo (p. ej. <code>grupo-huentala</code>), separados por coma. No salen
        en la sala ni en la página web, aunque el archivo siga en la carpeta.</p>
        <p class="hint">El color de los bloques y las etiquetas es el «acento» de la marca (arriba, en «Marca FLAT»). Para volver al loop
        anterior: fondo «Telón de palabras» y destildar tarjeta, grilla y bloques.</p>
      </section>
      <section>
        <h2>Página web (elzorroazul.studio/charlas-sys)</h2>
        <div class="row"><label><input type="checkbox" data-web="en_vivo"> Mostrar «● EN VIVO» cuando la sala transmite</label></div>
        <div class="row"><label><input type="checkbox" data-web="aviso"> Mostrar «La sala no está transmitiendo en este momento»</label></div>
        <div class="row"><label><input type="checkbox" data-web="boton"> Mostrar el botón de vista (sala completa / mi pantalla)</label></div>
        <p class="hint">Sólo cambia lo que ve quien mira la página web; la pared de la sala no muestra nada de esto.
        Mientras la sala no transmite, la página web muestra lo que se elige en la página de control
        (<code>charlas-sys/control</code>); si nadie eligió nada, el loop.</p>
      </section>
      <section data-solo-sala>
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
      <section data-solo-sala>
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
    `,document.body.appendChild(_),this.el=_,this.$=m=>_.querySelector(m),this.fileInput=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"}),_.addEventListener("click",m=>this._click(m)),this.avanzado&&(_.querySelector('[data-act="avanzado"]').textContent="Ajustes ▾"),_.addEventListener("input",m=>this._input(m)),_.addEventListener("change",m=>this._input(m))}get isOpen(){return this.el.classList.contains("open")}toggle(t){const e=t??!this.isOpen;if(this.el.classList.toggle("open",e),e){this.render(),this.requestDevices();for(const n of this.getSettings().loop||[])n.tipo==="logos"&&n.carpeta&&this.onScanLogos?.(n.carpeta)}else document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur()}setActiveKey(t){this.activeKey=t,this._renderEscena(this.getSettings().artists||[])}_placaInfo(t){if(!t)return null;const e=t.replace(/\/[^/]+$/,"");e in this.lineup||(this.lineup[e]=null,fetch(`${e}/placas.json`,{cache:"no-cache"}).then(a=>a.ok?a.json():null).then(a=>{a&&(this.lineup[e]=a,this._renderEscena(this.getSettings().artists||[]))}).catch(()=>{}));const n=this.lineup[e],i=n?.placas?.find(a=>a.imagen===t);return i?{...i,turnos:n.turnos||{}}:null}_renderEscena(t){const e=this.$("[data-escena]");if(!e)return;const n=u=>this.activeKey===u?" on":"",i=u=>u==="arrowleft"?"←":u==="arrowright"?"→":u.toUpperCase(),a=(u,h,d="")=>`<button data-act="tecla" data-k="${ae(u)}" class="${d}${n(u)}" title="tecla ${ae(i(u))}">${h}</button>`,o=t.map((u,h)=>({k:ci(u,h),n:String(u?.name||"").trim(),info:this._placaInfo(u?.imagen),img:u?.imagen||""})).filter(u=>u.k&&u.n),r=[];for(const u of o){const h=u.info?.turno?`Turno ${u.info.turno}`:"Placas";let d=r.find(f=>f.g===h);d||r.push(d={g:h,hs:u.info?.turnos?.[u.info.turno]||"",items:[]}),d.items.push(u)}const l=u=>{const h=u.info,d=h?.mini||u.img,f=h?[h.horario,h.parte].filter(Boolean).join(" · "):"";return a(u.k,`<span class="lu-k">${ae(i(u.k))}</span>${d?`<img src="${ae(d)}" alt="" loading="lazy">`:""}
        <span class="lu-tx">${f?`<span class="lu-h">${ae(f)}</span>`:""}<b>${ae(h?.titulo||u.n)}</b>${h?.quien?`<span class="lu-q">${ae(h.quien)}</span>`:""}</span>`,"lu")},c=`<div class="lu-base">${a("0","<b>Escucha</b><span>sólo palabras · 0</span>","grande")}${a("l","<b>Loop</b><span>logos · L</span>","grande")}${a("z","<b>Cierre</b><span>logo FLAT · Z</span>","grande")}</div>
      <div class="lu-paso">${a("arrowleft","← paso del loop")}${a("arrowright","paso del loop →")}</div>
      ${r.map(u=>`<h3 class="lu-turno">${ae(u.g)}${u.hs?` <span>${ae(u.hs)}</span>`:""}</h3><div class="lu-lista">${u.items.map(l).join("")}</div>`).join("")||'<p class="hint">Sin placas cargadas: «Ajustes ▸» → «Cronograma del día» → «Usar estas placas».</p>'}`;e.innerHTML!==c&&(e.innerHTML=c)}render(){const t=this.getSettings(),e=t.artists||[];this._renderEscena(e);const n={en_vivo:!0,aviso:!0,boton:!0,...t.web_vista||{}};for(const b of this.el.querySelectorAll("[data-web]"))b.checked=n[b.dataset.web]!==!1;const i=b=>{const x=ci(e[b],b);if(!x)return"sin tecla: elegí una letra o un número";const y=e.findIndex((I,V)=>V<b&&I?.name?.trim()&&ci(I,V)===x);return y>=0?`la tecla ${x.toUpperCase()} ya es de «${e[y].name}»: este no se activa`:""},a=e.map((b,x)=>b?.name?.trim()?i(x):"").filter(Boolean);this.$("[data-artists-msg]").textContent=this._keyMsg||a[0]||"",this._keyMsg="",this.$("[data-artists]").innerHTML=e.map((b,x)=>`<div class="item" data-i="${x}">
          <input data-field="tecla" class="tecla${i(x)?" bad":""}" maxlength="1" value="${ae(b.tecla||"")}" placeholder="${ae(ci({},x).toUpperCase()||"–")}" title="${ae(i(x)||"tecla que muestra su placa (letra o número)")}">
          <input data-field="artist" value="${ae(b.name)}" placeholder="Nombre del disertante">
          <input data-field="imagen" class="placa" value="${ae(b.imagen||"")}" placeholder="placa: imagen (opcional)" title="imagen de la placa (p. ej. placas/2026-12-04/01-clinica-de-vj.jpg): ocupa la pared de frente en lugar del nombre">
          <select data-field="animacion" title="animación al hablar">${[["",`animación: automática (${i_[Sh({tecla:b.tecla},x)]})`],["clasica","clásica (muro + transcripción)"],["muro","muro de tamaños + dibujo"],["cruce","cruce (horizontal/vertical) + dibujo"],["constelacion","constelación + dibujo"],["sedimento","sedimento (caen y se apilan) + dibujo"],["partitura","partitura (carriles que se deslizan) + dibujo"]].map(([y,I])=>`<option value="${y}"${(b.animacion||"")===y?" selected":""}>${I}</option>`).join("")}</select>
          <button data-act="up" title="subir">↑</button><button data-act="down" title="bajar">↓</button>
          <button data-act="del" title="quitar">✕</button></div>`).join("");const o=t.loop||[];this.$("[data-loop]").innerHTML=o.map((b,x)=>{if(b.tipo==="logos")return this._logosStep(b,x);const y=String(b.contenido||"").startsWith("data:");return`<div class="item step" data-i="${x}">
          <span class="num">${x+1}</span>
          ${this._tipoSelect(b)}
          <input data-field="contenido" value="${y?"(archivo subido)":ae(b.contenido)}" ${y?"readonly":""} placeholder="${b.tipo==="imagen"?"loop/logo.png":"FLAT"}">
          ${b.tipo==="imagen"?'<button data-act="upload">Subir…</button>':""}
          <select data-field="render">
            ${b.tipo==="imagen"?"":`<option value="solido"${b.render==="solido"?" selected":""}>sólido (tipografía FLAT)</option>`}
            <option value="letras"${b.render==="letras"?" selected":""}>letras</option>
            ${b.tipo==="imagen"?`<option value="imagen"${b.render==="imagen"?" selected":""}>imagen</option>`:`<option value="titulo"${b.render==="titulo"?" selected":""}>título</option>`}
          </select>
          <input data-field="duracion" type="number" min="2" max="600" value="${+b.duracion||10}" title="segundos"><span class="unit">s</span>
          <input data-field="letras" value="${ae(b.letras)}" placeholder="texto de las letras" title="con qué texto se forman las letras">
          <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button></div>`}).join("");const r=this.$("[data-prompt]");document.activeElement!==r&&(r.value=t.prompt_estetica||this.defaultPrompt);const l=this.$("[data-curaduria]");document.activeElement!==l&&(l.value=t.curaduria||"");for(const b of this.el.querySelectorAll('input[data-sopt="imagenes"]'))b.checked=b.value===(t.imagenes||"grilla");this.$('select[data-sopt="polaridad"]').value=t.polaridad||"alternar";const c=["emoji","llm","letras"].includes(t.forma_grilla)?t.forma_grilla:"llm";this.$('select[data-sopt="tratamiento"]').value=t.tratamiento||"azar",this.$('select[data-sopt="dibujo_letras"]').value=["rampa","hibrido","estructura","brillo"].includes(t.dibujo_letras)?t.dibujo_letras:"hibrido",this.$('select[data-sopt="tratamiento"]').disabled=(t.dibujo_letras||"hibrido")!=="brillo",this.$('select[data-sopt="forma_grilla"]').value=c,this._renderPresets(t,c),this.$("[data-voz]").checked=t.inicio_por_voz!==!1,this.$("[data-umbral-voz]").value=t.umbral_voz??.35,this.$("[data-presentacion]").value=Ci(t.presentacion)||"flat",this.$("[data-pres-title]").textContent=Ra(t),this.$("[data-umbral-val]").textContent=Number(t.umbral_voz??.35).toFixed(2);const u=t.formato||"1822x737",h=this.$("select[data-formato]");h.value=[...h.options].some(b=>b.value===u)?u:"otro";const d=this.$("[data-formato-otro]");document.activeElement!==d&&(d.value=h.value==="otro"?u:""),d.style.display=h.value==="otro"?"":"none";const f=window.devicePixelRatio||1;this.$("[data-ventana]").textContent=`Esta ventana mide ${Math.round(innerWidth*f)} × ${Math.round(innerHeight*f)} px · se usa ${Lh()}.`;const g=this.$("[data-formato-url]");g.style.display=Qr()?"":"none",g.textContent=Qr()?"Formato fijado por el lanzador (p. ej. start_instalacion_13480.bat): lo de abajo no se usa mientras tanto.":"",this._renderFranjas(t);const _=this.$("[data-prompt-grilla]");document.activeElement!==_&&(_.value=t.prompt_grilla||this.defaultPromptGrid||""),this.$('select[data-sopt="director"]').value=t.director||"openai";const m=t.estilos||{activos:["caligrama"],modo:"llm"};for(const b of this.el.querySelectorAll("[data-style]"))b.checked=(m.activos||[]).includes(b.dataset.style);this.$("[data-estmodo]").value=m.modo||"llm";const p=t.marca||{};for(const b of this.el.querySelectorAll("[data-marca]"))b.type==="checkbox"?b.checked=b.dataset.marca==="global"?p.global===!0:p[b.dataset.marca]!==!1:b.value=p[b.dataset.marca]||"#F4F1EA";this.$("[data-brand-font]").textContent=p.fuente_nombre||"(sin cargar: usa la mono)";const w=t.muro||{};for(const b of this.el.querySelectorAll("[data-muro]")){const x=b.dataset.muro;b.type==="checkbox"?b.checked=w[x]!==!1:(b.value=w[x]??(x==="filas"?34:"grilla"),b.type==="range"&&(b.nextElementSibling.textContent=b.value))}const S=this._cadence(t);for(const b of this.el.querySelectorAll("[data-cad]"))document.activeElement!==b&&(b.value=S[b.dataset.cad]),b.type==="number"&&(b.disabled=S.preset!=="personalizada");const M={palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100,...t.cero||{}};this._renderReparto(t);const R={fondo:1,palabras:1,cosas:1,...t.brillo||{}};for(const b of this.el.querySelectorAll("[data-cero], [data-brillo]")){const x=b.dataset.cero?M[b.dataset.cero]:R[b.dataset.brillo];document.activeElement!==b&&(b.value=x),b.type==="range"&&(b.nextElementSibling.textContent=b.dataset.brillo?(+x).toFixed(2):String(x))}const P={fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1,color_particulas:"#ffffff",...t.loop_estilo||{}},T=this.$("[data-ocultos]");document.activeElement!==T&&(T.value=(t.logos_ocultos||[]).join(", "));for(const b of this.el.querySelectorAll("[data-lest]")){const x=P[b.dataset.lest];b.type==="checkbox"?b.checked=x!==!1:document.activeElement!==b&&(b.value=x),b.type==="range"&&(b.nextElementSibling.textContent=(+x).toFixed(2))}for(const b of this.el.querySelectorAll("[data-opt]")){const x=b.dataset.opt;b.type==="checkbox"?b.checked=t[x]!==!1:(b.value=t[x],b.nextElementSibling.textContent=(+t[x]).toFixed(2))}this._renderDevices()}_tipoSelect(t){const e=(n,i)=>`<option value="${n}"${t.tipo===n?" selected":""}>${i}</option>`;return`<select data-field="tipo">${e("texto","texto")}${e("imagen","imagen")}${e("logos","logos")}</select>`}_logosStep(t,e){const n=t.imagenes||[],i=this.logoCounts?.[t.carpeta],a=n.map((o,r)=>`<span class="thumb"><img src="${ae(o)}" alt=""><button data-act="del-logo" data-k="${r}" title="quitar">✕</button></span>`).join("");return`<div class="item step logos" data-i="${e}">
      <span class="num">${e+1}</span>
      ${this._tipoSelect(t)}
      <input data-field="carpeta" value="${ae(t.carpeta)}" placeholder="logos/otros" title="carpeta con los logos, dentro de Documentos/Ciclo FLAT">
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
      <input data-field="titulo" value="${ae(t.titulo||"")}" placeholder="${ae(wh(t.carpeta)||"título de la tarjeta")}" title="título de la tarjeta (vacío: el de la carpeta · un guion «-»: sin título)">
      <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button>
      <div class="thumbs">${a}</div>
    </div>`}setLogoCount(t,e){this.logoCounts={...this.logoCounts||{},[t]:e},this.isOpen&&document.activeElement?.dataset?.field!=="carpeta"&&this.render()}_renderDevices(){const t=this.$("[data-device]"),e=['<option value="">(micrófono por defecto del sistema)</option>'].concat(this.devices.map(n=>`<option value="${n.index}">[${n.index}] ${ae(n.name)} — ${ae(n.hostapi)}${n.default?" ★":""}${n.virtual?"  (virtual: NO es un micrófono)":""}</option>`));t.innerHTML=e.join(""),t.value=String(this.currentDevice??""),this._renderChannels(),t.value!==String(this.currentDevice??"")&&this.currentDevice&&(t.insertAdjacentHTML("beforeend",`<option value="${ae(this.currentDevice)}">${ae(this.currentDevice)}</option>`),t.value=this.currentDevice)}_renderChannels(){const t=this.$("[data-channel]");if(!t||this.inputsN>1)return;const e=this.devices.find(a=>String(a.index)===String(this.currentDevice))||this.devices.find(a=>a.default),n=Math.max(1,Math.min(32,e?.channels||1)),i=Math.min(n,Math.max(1,+this.currentChannel||1));t.innerHTML=Array.from({length:n},(a,o)=>`<option value="${o+1}">${o+1}</option>`).join(""),t.value=String(i),t.disabled=n<=1,this.$("[data-channel-hint]").textContent=n>1?`${n} entradas en este dispositivo`:"una sola entrada"}setInputs(t){const e=this.$("[data-inputs]");if(!e||!this.isOpen)return;const n=t.n||0,i=t.current||1;if(this.inputsN=n,n<=1){e.innerHTML="",this.inputsCur=this.inputsSec=void 0;return}e.childElementCount!==n&&(e.innerHTML=Array.from({length:n},(l,c)=>`<button class="in" data-act="pick-input" data-ch="${c+1}" title="entrada ${c+1}"><i></i><b></b><span>${c+1}</span></button>`).join(""),this.inputsN=n);const a=this.$("[data-channel]"),o=this.$("[data-channel2]"),r=t.second||0;a&&a.options.length!==n&&(a.innerHTML=Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),a.disabled=!1,a.value=String(Math.min(n,i))),o&&o.options.length!==n+1&&(o.innerHTML='<option value="0">(ninguna)</option>'+Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),o.value=String(r)),(this.inputsCur!==i||this.inputsSec!==r)&&(this.inputsCur=i,this.inputsSec=r,this.currentChannel=i,a&&(a.value=String(i)),o&&(o.value=String(r)),this.$("[data-channel-hint]").textContent=`${n} entradas · va al show la ${i}${r?` + la ${r}`:""}`),this.inputsHold=this.inputsHold||new Float32Array(32),e.querySelectorAll("button.in").forEach((l,c)=>{const u=t.db?.[c]??-90,h=Math.max(0,Math.min(1,(u+60)/60));l.firstElementChild.style.height=`${Math.round(h*100)}%`;const d=Math.max(h,(this.inputsHold[c]||0)*.92);this.inputsHold[c]=d,l.children[1].style.bottom=`${Math.round(d*100)}%`,l.classList.toggle("cur",c+1===i),l.classList.toggle("sec",c+1===r),l.classList.toggle("hot",u>-40)})}setDevices(t,e,n){this.devices=t||[],this.currentDevice=e??"",n&&(this.currentChannel=n),this.isOpen&&this._renderDevices()}setGridTest(t){const e=this.$("[data-grid-preview]");if(!e)return;if(t.error){e.textContent=`Error: ${t.error}`;return}const n=t.direction||{},i=t.usada,a=this.getSettings().imagenes||"grilla",o=a!=="grilla"?`
⚠ «Imágenes» está en «${a}»: en vivo NO se usa la grilla. Elige «Grilla de texto» arriba.`:"",r=t.provider==="heuristic"?`
(No respondió ningún LLM: revisa la clave de OpenAI con el diagnóstico.)`:"",l=`${n.figura_libre||n.figura||""}${n.emoji?" "+n.emoji:""} · director: ${t.provider||"?"}${t.ms?` · ${t.ms} ms`:""}`,c=t.problema?`
Aviso del modelo: ${t.problema}.`:"";e.textContent=i?`${l}
Forma: ${i.origen} · ${i.pol}${c}${r}${o}

${i.grid.join(`
`)}`:`${l}
Sin forma.${c}${r}${o}`}setGridPresets(t){this.gridPresets=t||[],this.isOpen&&this._renderPresets(this.getSettings())}_renderPresets(t,e=t.forma_grilla||"emoji"){const n=this.$('select[data-sopt="grilla_preset"]');if(!n)return;const i=this.gridPresets||[];n.options.length!==i.length&&(n.innerHTML=i.map(r=>`<option value="${ae(r.id)}">${ae(r.nombre)}</option>`).join(""));const a=i.some(r=>r.id===t.grilla_preset)?t.grilla_preset:"composicion";n.value=a,this.$("[data-preset-row]").style.display=e==="llm"?"":"none";const o=i.find(r=>r.id===a);this.$("[data-preset-desc]").textContent=e==="llm"&&o?o.desc:e==="letras"?"El modelo dibuja la figura en arte ASCII usando sólo las letras de lo que se dijo; se muestra tal cual, en positivo, sobre negro.":e==="emoji"?"El modelo elige un emoji para el concepto y el programa calca su silueta (después pasa por el tratamiento).":""}setPromptPreview(t){const e=this.$("[data-prompt-preview]");e&&(e.textContent=t.error?`Error: ${t.error}`:`── SISTEMA (max_tokens ${t.max_tokens}) ──
${t.system}

── USUARIO ──
${t.user}`)}setDefaultPromptGrid(t){this.defaultPromptGrid=t||this.defaultPromptGrid,this.isOpen&&this.render()}setDefaultPrompt(t){this.defaultPrompt=t||this.defaultPrompt,this.isOpen&&this.render()}setState(t){this.$("[data-state]").textContent=t}setNotice(t){const e=this.$("[data-notice]");e&&(e.textContent=t||"")}setMicStatus(t){this.micStatus=t.mic,this.micDetail=t.mic_device||"";const e=this.$("[data-openai]");if(t.openai!==void 0){const i=t.openai;e.textContent=i==="connected"?`conectada · ${t.openai_detail||""}`:`${i}${t.openai_detail?` — ${t.openai_detail}`:""}`,e.className=i==="connected"?"ok":i==="error"||i==="reconnecting"?"bad":""}const n=this.$("[data-difusion]");if(n&&t.difusion!==void 0){const i=String(t.difusion);n.textContent=i==="ok"?"publicando ✓ (la web dice «EN VIVO»)":i,n.className=i==="ok"?"ok":i==="conectando"?"":"bad"}}setKeyStatus(t={}){const e=this.$("[data-key-status]");if(t.ok===!1){e.textContent=t.error||"clave no válida",e.className="bad";return}e.textContent=t.has_key?`guardada ✓ ${t.masked} · ${t.source||""}`:"sin clave: pégala arriba",e.className=t.has_key?"ok":"bad"}setLastDirection(t){const e=this.$("[data-last]"),n=Number.isFinite(t.latencia_ms)?`${(t.latencia_ms/1e3).toFixed(1)} s`:"—",i=t.origen==="llm"?`dibujada por el LLM («${t.figura_libre||t.figura}»)`:t.origen==="biblioteca"?t.pidio==="llm"?`biblioteca (el dibujo del LLM no sirvió) · ${t.figura}`:`biblioteca · ${t.figura}`:t.pidio==="grilla"&&t.origen?t.origen:"sin figura (modo simbólico)";e.textContent=`${n} · ${t.estiloVisto?t.estiloVisto+" · ":""}${i} · ${t.provider||""}`,e.className=t.latencia_ms>6e3?"bad":"ok"}_cadence(t){const e=t.cadencia||{},n=e.preset||"estrofa";return{preset:n,...Io[n]||Io.estrofa,...n==="personalizada"?e:{}}}setCadence(t){const e=this.$("[data-cadence]");if(t.disparo){e.textContent=`pedida (${t.disparo}) · dibujando…`,e.className="ok";return}const n=Math.max(0,(t.min_s||0)-(t.desde_imagen||0));e.textContent=`${t.palabras}/${t.objetivo} palabras`+(n>.5?` · faltan ${Math.ceil(n)} s de mínimo`:" · al cerrar la estrofa"),e.className=""}setCronograma(t){if(!t)return;this.crono={...t,umbral:(t.umbral||[]).map(n=>({...n})),charlas:(t.charlas||[]).map(n=>({...n})),placas:(t.placas||[]).map(n=>({...n}))},this._cronoConfirm="";const e=this.$("[data-crono-fecha]");e&&document.activeElement!==e&&t.fecha&&(e.value=t.fecha),this._renderCrono()}autoPlacas(t){const e=new Date,n=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`;if(!t?.placas?.length||t.fecha!==n||this.getSettings().placas_auto===n)return!1;const i=this._cronoKeys(t.placas),a=t.placas.map((o,r)=>({name:o.nombre,tecla:i[r],imagen:o.imagen})).filter(o=>o.tecla);return a.length?(this._commit(o=>{o.artists=a,o.placas_auto=n}),console.info("[placas] cargadas las placas del día:",a.length),!0):!1}_cronoKeys(t){const e=[..."123456789abeghijkmnoqruvwxy"].filter(i=>!Ca.has(i));let n=0;return t.map(i=>i.usar&&e[n++]||"")}_renderCrono(){const t=this.crono,e=this.$("[data-crono-info]"),n=this.$("[data-crono]");if(!t||!e||!n)return;const i=t.error?`No pude leer el cronograma: ${t.error}`:"";e.textContent=i||`${t.dia} · ${t.fuente||""} · leído a las ${t.actualizado||""}${t.aviso?` · ${t.aviso}`:""}`,e.classList.toggle("warn",!!i);const a=this.getSettings().presentacion||"flat",o=[["umbral",`Ciclo Umbral (lecturas) — ${He.flat}`],["charlas",`Charlas y talleres — ${He.charlas}`]].sort((l,c)=>(c[0]===a)-(l[0]===a));o.unshift(["placas",`Placas del día (diapositivas)${t.placas_titulo?` — ${t.placas_titulo}`:""}`]);let r=o.filter(([l])=>t[l]?.length).map(([l,c])=>{const u=this._cronoKeys(t[l]),h=u.filter(Boolean).length,d=this._cronoConfirm===l;return`<div class="crono" data-g="${l}">
          <h3>${ae(c)}${t.sugerida===l?' <span class="sug">· sugerida hoy</span>':""}</h3>
          ${t[l].map((f,g)=>`<label class="item crono-item${f.usar?"":" off"}">
            <input type="checkbox" data-crono-i="${g}"${f.usar?" checked":""}>
            <b class="k">${ae((u[g]||"·").toUpperCase())}</b>
            <span class="n">${ae(f.nombre)}</span><span class="d">${ae(f.detalle)}</span></label>`).join("")}
          <button data-act="crono-usar" data-g="${l}"${h?"":" disabled"}>${d?"¿Seguro? Reemplaza los artistas cargados — apretá de nuevo":l==="placas"?`Usar estas ${h} placas (cada tecla muestra su diapositiva)`:`Usar estas ${h} placas (presentación ${ae(He[Ci(l)])})`}</button>
        </div>`}).join("");!r&&!i&&(r='<p class="hint">Ese día no hay Umbral ni charlas o talleres con nombres en el cronograma.</p>'),t.otras?.length&&(r+=`<p class="hint">También ese día: ${t.otras.map(ae).join(" · ")}</p>`),n.innerHTML=r}_useCrono(t){const n=this.crono?.[t]||[],i=this._cronoKeys(n),a=n.map((u,h)=>({name:u.nombre,tecla:i[h],...u.imagen?{imagen:u.imagen}:{}})).filter(u=>u.tecla);if(!a.length)return;const o=(this.getSettings().artists||[]).map(u=>u?.name?.trim()).filter(u=>u&&!/^Nombre del artista \d+$/.test(u)),r=o.length===a.length&&o.every((u,h)=>u===a[h].name);if(o.length&&!r&&this._cronoConfirm!==t){this._cronoConfirm=t,this._renderCrono();return}this._cronoConfirm="";const l=[...Object.values(He),"UMBRAL"].map(u=>u.toLowerCase()),c=He[Ci(t)];this._commit(u=>{if(u.artists=a,t==="placas")return;u.presentacion=Ci(t);const h=u.loop||[],d=h.findIndex(f=>f&&f.tipo==="texto"&&l.includes(String(f.contenido||"").trim().toLowerCase()));d>=0&&(h[d]={...h[d],contenido:c,letras:c.toUpperCase()})}),this._keyMsg="",this._renderCrono()}setRecInfo(t,e=null){if(e)this.recText=`RE-PROYECTANDO ${e.carpeta} (${Math.round(e.duracion/60)} min). Nada se graba.`;else if(t&&t.carpeta){const i=Math.round(t.segundos||0),a=/(\d\d)-(\d\d)-\d\d$/.exec(t.carpeta);this.recText=`● Grabando la sesión${a?` desde las ${a[1]}:${a[2]}`:""}: ${t.carpeta} · ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} de audio · ${t.eventos||0} eventos`}else t===null&&(this.recText="La sesión no se está grabando (backend con --no-record o sin permiso de escritura).");if(t&&!e){t.carpeta?t.error&&(this.recText+=` · ${t.error}`):this.recText=t.pedida===!1?`○ Grabación apagada (carpeta: ${t.raiz}).`:`✗ No se está grabando${t.error?`: ${t.error}`:""}.`;const i=this.$("[data-rec-on]"),a=this.$("[data-rec-dir]");i&&(i.checked=t.pedida!==!1),a&&document.activeElement!==a&&t.raiz&&(a.value=t.raiz)}const n=this.$("[data-recinfo]");n&&this.recText&&(n.textContent=this.recText,n.classList.toggle("warn",!!(t&&(t.error||!t.carpeta&&t.pedida!==!1))))}setUserDir(t){t&&(this.$("[data-userdir]").textContent=`${t}/logos  (organizadores · socio-cultural · patrocinadores · acompanan · embajadas · media-partner)`)}setBackend(t){this.backend=t}setLevel(t,e){if(this.lastAudio=performance.now(),this.peak=Math.max(t,this.peak*.97),!this.isOpen)return;const n=this.$("[data-vu]");if(n.style.width=`${Math.round(Math.min(1,t)*100)}%`,n.className=t>.95?"hot":t>.08?"ok":"",this.$("[data-peak]").style.left=`${Math.round(Math.min(1,this.peak)*100)}%`,this.$("[data-db]").textContent=Number.isFinite(e)?`${e.toFixed(1)} dBFS`:"—",this.micStatus==="silencio"||this.micStatus==="error")return;const i=this.$("[data-signal]");i.textContent=t>.95?"saturando: baja la ganancia":this.peak>.08?"señal OK":"silencio / sin señal",i.className=t>.95?"bad":this.peak>.08?"ok":""}tick(){if(this.isOpen)if(!this.backend)this.$("[data-signal]").textContent="backend desconectado",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%";else if(this.micStatus==="silencio"||this.micStatus==="error"){const t=this.$("[data-signal]");t.textContent=this.micStatus==="silencio"?`silencio absoluto: ${this.micDetail}`:`error: ${this.micDetail}`,t.className="bad"}else performance.now()-this.lastAudio>1200&&(this.$("[data-signal]").textContent="el micrófono no entrega audio",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%")}flashSaved(){const t=this.$("[data-saved]");t.textContent="guardado ✓",clearTimeout(this._savedT),this._savedT=setTimeout(()=>t.textContent="",1500)}_repartoValues(t){const{walls:e,front:n}=Rs(),i=t.cero?.reparto;if(Array.isArray(i)&&i.length===e.length)return i.map(o=>Math.max(0,Math.min(100,+o||0)));if(e.length<2)return[100];const a=e.reduce((o,r,l)=>o+(l===n?0:r.x1-r.x0),0)||1;return e.map((o,r)=>r===n?50:Math.round(50*(o.x1-o.x0)/a))}_renderReparto(t,e=!1){const n=this.$("[data-reparto]");if(!n)return;const{walls:i,front:a}=Rs(),o=this._repartoValues(t),r=u=>i.length<2?"Pantalla":u===a?"Frente":u<a?a-u>1?`Izquierda ${a-u}`:"Izquierda":u-a>1?`Derecha ${u-a}`:"Derecha";(e||n.childElementCount!==i.length)&&(n.innerHTML=i.map((u,h)=>`<div class="slider"><span>${r(h)}${u.px?` (${u.px} px)`:""}</span><input type="range" min="0" max="100" step="5" data-reparto="${h}"><output></output></div>`).join("")),n.querySelectorAll("[data-reparto]").forEach(u=>{const h=o[+u.dataset.reparto]??0;document.activeElement!==u&&(u.value=h),u.nextElementSibling.textContent=String(h)});const l=o.reduce((u,h)=>u+h,0),c=!Array.isArray(t.cero?.reparto);this.$("[data-reparto-info]").innerHTML=i.length<2?"Con una sola pantalla no hay reparto.":l<=0?"Todas en 0: se usa el reparto automático.":`${c?"<b>Automático</b> (como antes). ":""}Qué parte de las figuras de la tecla 0 va a cada pared: `+i.map((u,h)=>`${r(h).toLowerCase()} ${Math.round(o[h]/l*100)} %`).join(" · ")+". Los valores se toman como proporción (no hace falta que sumen 100). En 0, esa pared queda sin palabras. Cada figura va entera en una pared y puede caer en cualquier parte de ella."}_setFranjas(t){this._commit(e=>e.franjas=Ki(t),!1),this._renderFranjas(this.getSettings())}_renderFranjas(t){const e=this.$("[data-franjas-bar]");if(!e)return;const n=Math.max(1,Cs()),i=Ki(t.franjas||[]).filter(_=>_.desde<n),a=this.$("[data-franjas]");document.activeElement!==a&&(a.value=i.map(_=>`${_.desde}-${Math.min(n,_.hasta)}`).join(", "));const o=i.reduce((_,m)=>_+Math.min(n,m.hasta)-m.desde,0);this.$("[data-franjas-info]").textContent=i.length?`${i.length} franja${i.length>1?"s":""} · ${o} px en negro de ${n} (${Math.round(o/n*100)} %).`:`Sin franjas: se escribe en los ${n} px.`;const r=_=>`${Math.min(n,Math.max(0,_))/n*100}%`,l=(_,m="",p="")=>{const w=document.createElement("div");return w.style.cssText=`position:absolute;top:0;height:100%;box-sizing:border-box;${_}`,w.textContent=m,p&&(w.title=p),w},c=[],u=Rs();if(u.walls.forEach((_,m)=>c.push(l(`left:${_.x0*100}%;width:${(_.x1-_.x0)*100}%;border-right:1px solid #55524c;color:#77736b;font-size:10px;line-height:32px;text-align:center;pointer-events:none;overflow:hidden;white-space:nowrap`,u.walls.length>1?`${m===u.front?"frente · ":""}${_.px??""}`:""))),i.forEach((_,m)=>{const p=l(`left:${r(_.desde)};width:calc(${r(_.hasta)} - ${r(_.desde)});background:#000;border:1px dashed #b05050;cursor:pointer`,"",`${_.desde}-${Math.min(n,_.hasta)} px · clic para sacarla`);p.dataset.franja=String(m),c.push(p)}),e.replaceChildren(...c),e.dataset.listo)return;e.dataset.listo="1";let h=null,d=null;const f=_=>{const m=e.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(_.clientX-m.left)/Math.max(1,m.width)))*Math.max(1,Cs())/5)*5};e.addEventListener("pointerdown",_=>{if(_.target.dataset.franja!=null){const m=Ki(this.getSettings().franjas||[]).filter(p=>p.desde<Cs());m.splice(+_.target.dataset.franja,1),this._setFranjas(m);return}h=f(_),e.setPointerCapture(_.pointerId),d=document.createElement("div"),d.style.cssText="position:absolute;top:0;height:100%;background:rgba(0,0,0,.75);border:1px dashed #b05050;pointer-events:none;color:#cfcac0;font-size:10px;line-height:32px;text-align:center;white-space:nowrap;overflow:visible",e.appendChild(d)}),e.addEventListener("pointermove",_=>{if(h==null||!d)return;const m=Math.max(1,Cs()),p=Math.min(h,f(_)),w=Math.max(h,f(_));d.style.left=`${p/m*100}%`,d.style.width=`${(w-p)/m*100}%`,d.textContent=`${p}-${w}`});const g=_=>{if(h==null)return;const m=Math.min(h,f(_)),p=Math.max(h,f(_));h=null,d?.remove(),d=null,p-m>=20&&this._setFranjas([...Ki(this.getSettings().franjas||[]),{desde:m,hasta:p}])};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{h=null,d?.remove(),d=null})}_commit(t,e=!0){const n=structuredClone(this.getSettings());t(n),this.onChange(n),e&&this.render(),this.flashSaved()}_click(t){const e=t.target?.closest?.("[data-act]")?.dataset?.act;if(!e)return;const n=t.target.closest(".item"),i=n?+n.dataset.i:-1,a=n?.parentElement?.matches("[data-artists]")?"artists":"loop",o=(r,l)=>{const c=i+l;c<0||c>=r.length||([r[i],r[c]]=[r[c],r[i]])};if(e==="close")this.toggle(!1);else if(e==="avanzado"){this.avanzado=!this.avanzado,this.el.classList.toggle("simple",!this.avanzado),t.target.textContent=this.avanzado?"Ajustes ▾":"Ajustes ▸";try{localStorage.setItem("panelC_avanzado",this.avanzado?"1":"0")}catch{}}else if(e==="pick-input"&&t.shiftKey){const r=+t.target.closest("button").dataset.ch,l=r===this.inputsSec||r===this.currentChannel?0:r;this.inputsSec=l;const c=this.$("[data-channel2]");c&&(c.value=String(l)),this.onChannel2?.(l),this.flashSaved()}else if(e==="pick-input"){const r=+t.target.closest("button").dataset.ch;this.currentChannel=r,this.inputsCur=r;const l=this.$("[data-channel]");l&&l.options.length>=r&&(l.value=String(r)),this.peak=0,this.onChannel?.(r),this.flashSaved()}else if(e==="devices")this.requestDevices();else if(e==="show-prompt")this.onShowPrompt?.(this.$("[data-grid-text]")?.value||"");else if(e==="reparto-parejo"||e==="reparto-auto"){const r=Rs().walls,l=r.reduce((u,h)=>u+(h.x1-h.x0),0)||1,c=e==="reparto-auto"?null:r.map(u=>Math.round((u.x1-u.x0)/l*100));this._commit(u=>u.cero={...u.cero||{},reparto:c},!1),this._renderReparto(this.getSettings(),!0)}else if(e==="franjas-clear")this._setFranjas([]);else if(e==="add-artist")this._commit(r=>r.artists=[...r.artists||[],{name:""}]);else if(e==="add-step")this._commit(r=>r.loop=[...r.loop||[],{tipo:"texto",contenido:"",render:"letras",duracion:10,letras:""}]);else if(e==="up")this._commit(r=>o(r[a],-1));else if(e==="down")this._commit(r=>o(r[a],1));else if(e==="del")this._commit(r=>r[a].splice(i,1));else if(e==="reset-prompt")this._commit(r=>r.prompt_estetica="");else if(e==="tecla"){const r=t.target.closest("[data-k]").dataset.k;r.startsWith("arrow")||this.setActiveKey(r),this.onKey?.(r)}else if(e==="lest-color")this._commit(r=>r.loop_estilo={...r.loop_estilo||{},color_particulas:t.target.dataset.color.toLowerCase()});else if(e==="swatch")this._commit(r=>r.marca={...r.marca||{},acento:t.target.dataset.color.toUpperCase()});else if(e==="open-logos")this.onOpenFolder?.("logos");else if(e==="open-rec")this.onOpenFolder?.("grabaciones");else if(e==="crono-hoy"){const r=this.$("[data-crono-fecha]");r&&(r.value=""),this.onCronograma?.("")}else if(e==="crono-refresh")this.onCronograma?.(this.$("[data-crono-fecha]")?.value||"");else if(e==="acreditaciones")this.onOpenPage?.("acreditaciones","https://www.flatfestival.org/acreditaciones");else if(e==="crono-usar")this._useCrono(t.target.closest("[data-g]").dataset.g);else if(e==="rec-dir")this.onSetRec?.(this.$("[data-rec-on]").checked,this.$("[data-rec-dir]").value.trim());else if(e==="reset-prompt-grilla")this._commit(r=>r.prompt_grilla="");else if(e==="test-grid")this.$("[data-grid-preview]").textContent="Pidiendo la grilla…",this.onTestGrid?.(this.$("[data-grid-text]").value.trim());else if(e==="preview")this.onPreviewStyle?.(t.target.dataset.stylePreview);else if(e==="brand-font"){const r=Object.assign(document.createElement("input"),{type:"file",accept:".woff2,.woff,.ttf,.otf"});r.onchange=()=>{const l=r.files?.[0];if(!l)return;const c=new FileReader;c.onload=()=>this._commit(u=>u.marca={...u.marca||{},fuente:c.result,fuente_nombre:l.name}),c.readAsDataURL(l)},r.click()}else if(e==="record")this.onRecord?.();else if(e==="stop")this.onStop?.();else if(e==="save-key"){const r=this.$("[data-key]"),l=r.value.trim();if(!l)return;this.onSaveKey(l)?(r.value="",this.$("[data-key-status]").textContent="guardando…"):this.setKeyStatus({ok:!1,error:"backend desconectado: abre start_mac.command"})}else if(e==="scan")this.onScanLogos?.(this.getSettings().loop[i].carpeta);else if(e==="del-logo")this._commit(r=>r.loop[i].imagenes.splice(+t.target.dataset.k,1));else if(e==="upload-logos"){const r=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0});r.onchange=async()=>{const l=[...r.files||[]],c=await Promise.all(l.map(u=>new Promise(h=>{const d=new FileReader;d.onload=()=>h(d.result),d.readAsDataURL(u)})));this._commit(u=>u.loop[i].imagenes=[...u.loop[i].imagenes||[],...c])},r.click()}else e==="upload"&&(this.fileInput.value="",this.fileInput.onchange=()=>{const r=this.fileInput.files?.[0];if(!r)return;const l=new FileReader;l.onload=()=>this._commit(c=>c.loop[i].contenido=l.result),l.readAsDataURL(r)},this.fileInput.click())}_input(t){const e=t.target;if(e.matches("[data-channel2]")){t.type==="change"&&(this.inputsSec=+e.value,this.onChannel2?.(+e.value),this.flashSaved());return}if(e.matches("[data-channel]")){t.type==="change"&&(this.currentChannel=+e.value,this.peak=0,this.onChannel?.(+e.value),this.flashSaved());return}if(e.matches("[data-device]")){t.type==="change"&&(this.currentDevice=e.value,this._renderChannels(),this.peak=0,this.onDevice(e.value),this.flashSaved());return}if(e.matches("[data-prompt-grilla]")){clearTimeout(this._promptGT),this._promptGT=setTimeout(()=>{const r=e.value.trim();this._commit(l=>l.prompt_grilla=r===(this.defaultPromptGrid||"").trim()?"":r,!1)},500);return}if(e.matches("[data-prompt]")){clearTimeout(this._promptT),this._promptT=setTimeout(()=>{const r=e.value.trim();this._commit(l=>l.prompt_estetica=r===this.defaultPrompt.trim()?"":r,!1)},500);return}if(e.dataset.opt){const r=e.dataset.opt;e.type!=="checkbox"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l[r]=e.type==="checkbox"?e.checked:+e.value,!1);return}if(e.dataset.style){this._commit(r=>{const l={activos:[],modo:"llm",...r.estilos||{}},c=new Set(l.activos);e.checked?c.add(e.dataset.style):c.delete(e.dataset.style),r.estilos={...l,activos:[...c]}},!1);return}if(e.matches("[data-estmodo]")){if(t.type==="input")return;this._commit(r=>r.estilos={...r.estilos||{},modo:e.value},!1);return}if(e.dataset.marca){if(t.type==="input"&&e.type==="checkbox")return;this._commit(r=>r.marca={...r.marca||{},[e.dataset.marca]:e.type==="checkbox"?e.checked:e.value},!1);return}if(e.dataset.reparto!=null){const r=this._repartoValues(this.getSettings());r[+e.dataset.reparto]=+e.value,e.nextElementSibling.textContent=e.value,this._commit(l=>l.cero={...l.cero||{},reparto:r},!1),this._renderReparto(this.getSettings());return}if(e.dataset.cero||e.dataset.brillo){if(t.type==="input"&&e.tagName==="SELECT")return;const r=e.dataset.cero?"cero":"brillo",l=e.dataset.cero||e.dataset.brillo;e.type==="range"&&(e.nextElementSibling.textContent=r==="brillo"?(+e.value).toFixed(2):e.value),this._commit(c=>c[r]={...c[r]||{},[l]:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.web){if(t.type!=="change")return;this._commit(r=>r.web_vista={en_vivo:!0,aviso:!0,boton:!0,...r.web_vista||{},[e.dataset.web]:e.checked},!1);return}if(e.matches("[data-ocultos]")){if(t.type!=="change")return;const r=[...new Set(e.value.split(",").map(l=>l.trim()).filter(Boolean))];this._commit(l=>l.logos_ocultos=r,!1);return}if(e.dataset.lest){const r=e.dataset.lest;if(t.type==="input"&&(e.tagName==="SELECT"||e.type==="checkbox"))return;e.type==="range"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l.loop_estilo={...l.loop_estilo||{},[r]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.muro){const r=e.dataset.muro;if(e.type==="range"&&(e.nextElementSibling.textContent=e.value),t.type==="input"&&e.tagName==="SELECT")return;this._commit(l=>l.muro={...l.muro||{},[r]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.cad){if(t.type==="input"&&e.tagName==="SELECT")return;const r=e.dataset.cad;this._commit(l=>{const c=this._cadence(l);r==="preset"?Object.assign(c,{preset:e.value},Io[e.value]||{}):c[r]=Math.max(0,+e.value||0),l.cadencia=c},r==="preset");return}if(e.matches("[data-voz]")){this._commit(r=>r.inicio_por_voz=e.checked,!1);return}if(e.matches("[data-umbral-voz]")){this.$("[data-umbral-val]").textContent=Number(e.value).toFixed(2),this._commit(r=>r.umbral_voz=+e.value,!1);return}if(e.matches("select[data-formato]")){e.value==="otro"?(this.$("[data-formato-otro]").style.display="",this.$("[data-formato-otro]").focus()):this._commit(r=>r.formato=e.value,!1);return}if(e.matches("[data-franjas]")){if(t.type==="input")return;this._setFranjas(Ki(e.value));return}if(e.matches("[data-formato-otro]")){/^\s*\d{3,5}\s*[x×X*]\s*\d{3,5}\s*(@\s*\d{1,5}\s*)?(\/\s*\*?\d{2,5}(\s*,\s*\*?\d{2,5})+\s*)?$/.test(e.value)&&this._commit(r=>r.formato=e.value.replace(/\s/g,"").replace(/^(\d+)[×*X]+(\d+)/,"$1x$2"),!1);return}if(e.dataset.sopt){if(e.type==="radio"&&!e.checked)return;const r=e.dataset.sopt;this._commit(l=>l[r]=e.value,!1),(r==="forma_grilla"||r==="grilla_preset")&&this._renderPresets(this.getSettings()),r==="dibujo_letras"&&(this.$('select[data-sopt="tratamiento"]').disabled=e.value!=="brillo");return}if(e.matches("[data-rec-on]")){t.type==="change"&&this.onSetRec?.(e.checked,this.$("[data-rec-dir]").value.trim());return}if(e.matches("[data-rec-dir]"))return;if(e.matches("[data-crono-fecha]")){t.type==="change"&&e.value&&(this.$("[data-crono-info]").textContent="Leyendo el cronograma…",this.onCronograma?.(e.value));return}if(e.matches("[data-crono-i]")){if(t.type!=="change")return;const r=e.closest("[data-g]").dataset.g;this.crono[r][+e.dataset.cronoI].usar=e.checked,this._cronoConfirm="",this._renderCrono();return}if(e.matches("[data-presentacion]")){if(t.type!=="change")return;const r=[...Object.values(He),"UMBRAL"].map(c=>c.toLowerCase()),l=He[e.value]||He.flat;this._commit(c=>{c.presentacion=e.value;const u=c.loop||[];let h=u.findIndex(d=>d&&d.tipo==="texto"&&r.includes(String(d.contenido||"").trim().toLowerCase()));h<0&&(h=u.findIndex(d=>d&&d.tipo==="texto")),h>=0&&(u[h]={...u[h],contenido:l,letras:l.toUpperCase()})});return}if(e.matches("[data-curaduria]")){clearTimeout(this._curT),this._curT=setTimeout(()=>this._commit(r=>r.curaduria=e.value.trim(),!1),500);return}const n=e.dataset.field,i=e.closest(".item");if(!n||!i)return;const a=+i.dataset.i;if(n==="artist"){this._commit(r=>r.artists[a].name=e.value,!1);return}if(n==="imagen"){this._commit(r=>r.artists[a].imagen=e.value.trim()||void 0,!1);return}if(n==="tecla"){if(t.type!=="input")return;const r=e.value.trim().toLowerCase().slice(0,1);if(r&&(Ca.has(r)||!/^[\p{L}\p{N}]$/u.test(r))){this._keyMsg=Ca.has(r)?`La tecla ${r.toUpperCase()} es del show (C, D, F, S, P, T, L, 0, 5): elegí otra.`:"Sólo una letra o un número.",this.render();return}this._commit(l=>l.artists[a].tecla=r||void 0);return}if(n==="animacion"){t.type==="change"&&this._commit(r=>r.artists[a].animacion=e.value||void 0,!1);return}if(t.type==="input"&&(n==="tipo"||n==="render"))return;const o=n==="tipo";this._commit(r=>{const l=r.loop[a];if(n==="duracion")l.duracion=Math.max(2,+e.value||10);else if(n==="por_pagina")l.por_pagina=Math.max(1,+e.value||8);else if(n==="monocromo")l.monocromo=e.checked;else{if(n==="contenido"&&e.readOnly)return;l[n]=e.value}n==="tipo"&&(l.render=l.tipo==="logos"?"imagen":"letras",l.tipo==="logos"&&Object.assign(l,{carpeta:l.carpeta||"logos/otros",imagenes:l.imagenes||[],por_pagina:l.por_pagina||8,monocromo:l.monocromo??!0}))},o)}}const a_=`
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
`,o_=`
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
`;class r_{constructor({count:t=8e4,W:e=1778,H:n=1e3}={}){this.N=t,this.W=e,this.H=n,this.start=new Float32Array(t*3),this.target=new Float32Array(t*3),this.data=new Float32Array(t*4);for(let a=0;a<t;a++)this._ambient(this.target,a),this.start.set(this.target.subarray(a*3,a*3+3),a*3),this.data[a*4]=Math.random(),this.data[a*4+1]=Math.random()*.4;const i=new on;this.aStart=new Ce(this.start,3).setUsage(is),this.aTarget=new Ce(this.target,3).setUsage(is),this.aData=new Ce(this.data,4).setUsage(is),i.setAttribute("position",this.aTarget),i.setAttribute("aStart",this.aStart),i.setAttribute("aTarget",this.aTarget),i.setAttribute("aData",this.aData),this.uniforms={uTime:{value:0},uT0:{value:-100},uDur:{value:2.6},uRms:{value:0},uSize:{value:2.3},uScale:{value:1e3},uNoise:{value:2.5},uCamDist:{value:1866},uOpacity:{value:0},uDensity:{value:1},uBase:{value:new jt("#F4F1EA")},uSecond:{value:new jt("#8C8984")}},this.points=new rh(i,new Re({uniforms:this.uniforms,vertexShader:a_,fragmentShader:o_,transparent:!0,depthWrite:!1,depthTest:!1,blending:Nr,blendSrc:Ns,blendDst:Ns})),this.points.frustumCulled=!1,this.points.renderOrder=-1,this.opacity=0,this.opacityTarget=.12,this.noiseTarget=2.5,this.time=0}_ambient(t,e){t[e*3]=(Math.random()-.5)*this.W*1.1,t[e*3+1]=(Math.random()-.5)*this.H*1.1,t[e*3+2]=(Math.random()-.5)*700}resize(t,e,n,i,a){this.W=t,this.H=e,this.uniforms.uScale.value=n/(2*Math.tan(Vr.degToRad(i/2))),this.uniforms.uCamDist.value=a}_freezeCurrent(){const t=Math.min(1,Math.max(0,(this.time-this.uniforms.uT0.value)/this.uniforms.uDur.value));if(t>=1)this.start.set(this.target);else for(let e=0;e<this.start.length;e++)this.start[e]+=(this.target[e]-this.start[e])*t}_commit(t){this.uniforms.uT0.value=this.time,this.uniforms.uDur.value=t,this.aStart.needsUpdate=!0,this.aTarget.needsUpdate=!0,this.aData.needsUpdate=!0}setFigure(t,e,n=220){if(!t?.mask||!t?.lum)return;this._freezeCurrent();const i=t.res,{mask:a,lum:o}=t,r=[];for(let _=0;_<a.length;_++)a[_]>.5&&r.push(_);if(!r.length)return;const l=_=>{const m=_%i;return m===0||m===i-1||a[_-1]<.5||a[_+1]<.5||a[_-i]<.5||a[_+i]<.5},{k:c,cx:u,cy:h,ox:d,oy:f}=e;let g=1;for(let _=0;_<this.N;_++){let m,p=0,w=0;for(let x=0;x<12&&(m=r[Math.random()*r.length|0],p=l(m)?1:0,w=o[m],!(Math.random()<(p?1:.25+.75*w)));x++);const S=m%i+Math.random()-.5,M=(m/i|0)+Math.random()-.5,R=(S-d)*c+u,P=(f-M)*c+h,T=(w-.5)*n+(Math.random()-.5)*n*.18;this.target[_*3]=R,this.target[_*3+1]=P,this.target[_*3+2]=T;const b=Math.hypot(R-u,P-h);b>g&&(g=b),this.data[_*4+1]=w,this.data[_*4+3]=p}for(let _=0;_<this.N;_++){const m=Math.hypot(this.target[_*3]-u,this.target[_*3+1]-h)/g;this.data[_*4+2]=m*1.4+Math.random()*.9}this.uniforms.uDensity.value=Math.min(1.6,Math.max(.35,r.length*1.6/this.N)),this._commit(2.6),this.opacityTarget=1,this.noiseTarget=2.2}scatter(){this._freezeCurrent();for(let t=0;t<this.N;t++){const e=t*3,n=this.start[e],i=this.start[e+1],a=Math.hypot(n,i)+1,o=120+Math.random()*420;this.target[e]=n+n/a*o+(Math.random()-.5)*260,this.target[e+1]=i+i/a*o+Math.random()*220,this.target[e+2]=this.start[e+2]+(Math.random()-.5)*600,this.data[t*4+2]=Math.random()*.8,this.data[t*4+3]=0}this._commit(4.5),this.opacityTarget=.16,this.noiseTarget=9}setPalette(t,e){this.uniforms.uBase.value.copy(t),this.uniforms.uSecond.value.copy(e)}update(t,e,n,{visible:i=!0,intensity:a=1}={}){this.time=e;const o=this.uniforms;o.uTime.value=e,o.uRms.value=n;const r=i?this.opacityTarget*a:0;this.opacity+=(r-this.opacity)*(1-Math.exp(-t*1.2)),o.uOpacity.value=this.opacity,o.uNoise.value+=(this.noiseTarget-o.uNoise.value)*(1-Math.exp(-t*.8)),this.points.visible=this.opacity>.002}}class l_{constructor(t){this.field=t,this.canvas=document.createElement("canvas"),this.canvas.id="overlay-lines",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){const t=wn(),e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t.w*e),this.canvas.height=Math.round(t.h*e),this.dpr=e}sx(t){return(t/this.field.W+.5)*this.canvas.width}sy(t){return(.5-t/this.field.H)*this.canvas.height}draw(t){const e=this.g,n=this.field,i=this.canvas.width,a=this.canvas.height;e.clearRect(0,0,i,a);const o=this.dpr,r=n.sparseCfg?.lineas||"figura";if(n.sparse.length>1&&r!=="no"){const l=Math.min(3,n.gainPalabras??1);e.lineWidth=o*1.2,e.strokeStyle=`rgba(220,220,220,${Math.min(1,(n.sparse.length>40?.12:.22)*l)})`,e.beginPath();const c=(h,d)=>h.para===d.para&&h.fig===d.fig&&(r!=="oracion"||h.sent===d.sent);n.sparse.forEach((h,d)=>d&&c(n.sparse[d-1],h)?e.lineTo(this.sx(h.x),this.sy(h.y)):e.moveTo(this.sx(h.x),this.sy(h.y))),e.stroke();const u=n.uniforms?.uAccent?.value;e.fillStyle=u?`rgba(${Math.round(u.r*255)},${Math.round(u.g*255)},${Math.round(u.b*255)},${Math.min(1,.9*l)})`:`rgba(204,255,0,${Math.min(1,.9*l)})`;for(const h of n.sparse)e.fillRect(this.sx(h.x)-o*1.5,this.sy(h.y)-o*1.5,o*3,o*3)}}}const Cr=["topografia","trama","erosion","eco","silueta"],c_={topografia:.3,trama:.24,erosion:.2,eco:.14,silueta:.12},ce=512;function h_(s){let t=2166136261;for(const e of String(s))t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function jr(s){let t=s>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function cc(s){const t=jr(s),e=new Float32Array(512);for(let o=0;o<512;o++)e[o]=t();const n=(o,r)=>e[((o*73856093^r*19349663)>>>0)%512],i=o=>o*o*(3-2*o),a=(o,r)=>{const l=Math.floor(o),c=Math.floor(r),u=i(o-l),h=i(r-c),d=n(l,c),f=n(l+1,c),g=n(l,c+1),_=n(l+1,c+1);return d+(f-d)*u+(g-d)*h+(d-f-g+_)*u*h};return(o,r)=>a(o,r)*.55+a(o*2.03+7.1,r*2.03+3.3)*.3+a(o*4.1+1.7,r*4.1+9.2)*.15}function u_(s){const t=jr(s^2654435769)();let e=0;for(const n of Cr)if(e+=c_[n],t<e)return n;return"topografia"}const pe=(s,t=0)=>Number.isFinite(+s)?+s:t;function hc(s){if(!Array.isArray(s)||!s.length)return null;const t=document.createElement("canvas");t.width=t.height=ce;const e=t.getContext("2d",{willReadFrequently:!0}),n=ce/100;e.lineCap="round",e.lineJoin="round";let i=0;for(const a of s.slice(0,60)){if(!a||typeof a!="object")continue;const o=String(a.tipo||"").toLowerCase(),r=Math.min(1,Math.max(.08,pe(a.tono,1)));e.globalCompositeOperation=a.restar?"destination-out":"source-over",e.globalAlpha=a.restar?1:r,e.fillStyle=e.strokeStyle="#fff",e.save();try{if(o.startsWith("elip")||o.startsWith("circ")){const l=Math.max(.3,pe(a.rx,pe(a.r,5))),c=Math.max(.3,pe(a.ry,pe(a.r,l)));e.beginPath(),e.ellipse(pe(a.cx,50)*n,pe(a.cy,50)*n,l*n,c*n,pe(a.giro)*Math.PI/180,0,Math.PI*2),e.fill()}else if(o.startsWith("anil")||o.startsWith("ring"))e.lineWidth=Math.max(.5,pe(a.grosor,2))*n,e.beginPath(),e.arc(pe(a.cx,50)*n,pe(a.cy,50)*n,Math.max(.5,pe(a.r,10))*n,0,Math.PI*2),e.stroke();else if(o.startsWith("arc"))e.lineWidth=Math.max(.5,pe(a.grosor,2))*n,e.beginPath(),e.arc(pe(a.cx,50)*n,pe(a.cy,50)*n,Math.max(.5,pe(a.r,10))*n,pe(a.desde)*Math.PI/180,pe(a.hasta,180)*Math.PI/180),e.stroke();else if(o.startsWith("rect")){const l=pe(a.w,10),c=pe(a.h,10),u=pe(a.x,45),h=pe(a.y,45);e.translate((u+l/2)*n,(h+c/2)*n),e.rotate(pe(a.giro)*Math.PI/180),e.fillRect(-l/2*n,-c/2*n,l*n,c*n)}else{const l=(Array.isArray(a.puntos)?a.puntos:[]).filter(c=>Array.isArray(c)&&c.length>=2).map(c=>[pe(c[0])*n,pe(c[1])*n]);if(l.length<2)throw 0;if(e.beginPath(),e.moveTo(...l[0]),o.startsWith("pol")&&l.length>=3){for(const c of l.slice(1))e.lineTo(...c);e.closePath(),e.fill()}else{for(let c=1;c<l.length-1;c++)e.quadraticCurveTo(l[c][0],l[c][1],(l[c][0]+l[c+1][0])/2,(l[c][1]+l[c+1][1])/2);e.lineTo(...l[l.length-1]),e.lineWidth=Math.max(.5,pe(a.grosor,2))*n,e.stroke()}}i++}catch{}e.restore()}return i<2?null:Yr(e.getImageData(0,0,ce,ce).data,.04)}function Yr(s,t=.43){const e=new Float32Array(ce*ce);let n=ce,i=ce,a=-1,o=-1,r=0;for(let l=0;l<ce*ce;l++){const c=s[l*4+3]/255;if(c<t)continue;e[l]=c,r++;const u=l%ce,h=l/ce|0;u<n&&(n=u),u>a&&(a=u),h<i&&(i=h),h>o&&(o=h)}return r<ce*ce*.004?null:{mask:e,bbox:{x:n,y:i,w:a-n+1,h:o-i+1},res:ce}}function Ei(s,t,e,n=.84){if(!s||!s.mask)return null;const i=s.bbox||{x:0,y:0,w:ce,h:ce},a=Math.max(i.h/(e*n),2*i.w/(t*.9)),o=i.x+i.w/2,r=i.y+i.h/2,l=new Float32Array(t*e),c=(u,h)=>u>=0&&u<ce&&h>=0&&h<ce?s.mask[(h|0)*ce+(u|0)]:0;for(let u=0;u<e;u++)for(let h=0;h<t;h++){const d=o+(h-t/2)*(a/2),f=r+(u-e/2)*a;let g=0,_=0;for(const m of[.17,.5,.83])for(const p of[.25,.75]){const w=c(d+p*(a/2),f+m*a);g+=w,w>_&&(_=w)}l[u*t+h]=.55*(g/6)+.45*_}return l}function d_(s,t,e){const n=document.createElement("canvas");n.width=n.height=ce;const i=n.getContext("2d"),a=s.length,o=Math.max(...s.map(l=>l.length)),r=ce/Math.max(a,o/2);return i.fillStyle="#fff",s.forEach((l,c)=>[...l].forEach((u,h)=>u==="#"&&i.fillRect(h*r/2,c*r,r/2+.6,r+.6))),Ei(Yr(i.getImageData(0,0,ce,ce).data),t,e)}function f_(s,t,e){if(!Array.isArray(s)||!s.length)return null;const n=s.length,i=Math.max(...s.map(u=>u.length)),a=ce/Math.max(n,i/2),o=document.createElement("canvas");o.width=o.height=ce;const r=o.getContext("2d");r.fillStyle="#fff",s.forEach((u,h)=>[...u].forEach((d,f)=>{const g=+d;g>0&&(r.globalAlpha=.14+.86*(Math.min(9,g)/9),r.fillRect(f*a/2,h*a,a/2+.6,a+.6))}));const l=document.createElement("canvas");l.width=l.height=ce;const c=l.getContext("2d",{willReadFrequently:!0});try{c.filter=`blur(${(a*.28).toFixed(1)}px)`}catch{}return c.drawImage(o,0,0),Ei(Yr(c.getImageData(0,0,ce,ce).data,.06),t,e,.88)}function p_(s,t,e){const n=[];for(let a=0;a<e;a++)for(let o=0;o<t;o++){const r=s[a*t+o];(o>0&&s[a*t+o-1]!==r||a>0&&s[(a-1)*t+o]!==r)&&n.push(o*.5,a)}const i=new Float32Array(t*e);for(let a=0;a<e;a++)for(let o=0;o<t;o++){let r=1e9;const l=o*.5;for(let u=0;u<n.length;u+=2){const h=n[u]-l,d=n[u+1]-a,f=h*h+d*d;f<r&&(r=f)}const c=Math.sqrt(r);i[a*t+o]=s[a*t+o]?-c:c}return i}function uc(s,t,e,n,i){const a=t*e,o=new Float32Array(a),r=new Uint8Array(a),l=new Uint8Array(a);for(let g=0;g<a;g++)l[g]=s[g]>.22?1:0;const c=p_(l,t,e),u=cc(i),h=cc(i^1540483477),d=jr(i),f=(g,_)=>_*t+g;if(n==="topografia"){const g=1.7+d()*.6,_=.9+d()*1.1,m=2+Math.floor(d()*2);for(let p=0;p<e;p++)for(let w=0;w<t;w++){const S=f(w,p),M=c[S];if(M>g*(m+.5))continue;const P=(M+(u(w*.07,p*.14)-.5)*2*_*Math.min(1,Math.abs(M)/3+.15))/g,T=Math.round(P),b=Math.abs(P-T),x=T===0?.3:M<=0?.17+.12*s[S]:.16;b>x||(T===0?(o[S]=1,r[S]=1):M<=0?o[S]=.45+.55*Math.min(1,s[S]*1.3):o[S]=.75*Math.pow(.6,T-1))}}else if(n==="trama")for(let g=0;g<e;g++)for(let _=0;_<t;_++){const m=f(_,g),p=c[m],w=(u(_*.23,g*.46)-.5)*.5+(d()-.5)*.18;if(p<=0){const S=Math.min(1,.35+-p/3.2);o[m]=Math.max(.16,Math.min(1,S*(.55+.45*Math.min(1,s[m]*1.4))+w)),S>.95&&d()<.05&&(r[m]=1)}else if(p<3.5){const S=.3*Math.exp(-p/1.2)+w*.5;S>.12&&d()<.7&&(o[m]=S)}}else if(n==="erosion"){const g=d()<.5?-1:1,_=6+d()*10;for(let m=0;m<e;m++)for(let p=0;p<t;p++){const w=f(p,m),S=c[w],M=u(p*.09,m*.18),R=h(p*.16,m*.32);S<=0&&(-S>M*2.2-.3&&R<.8?o[w]=.6+.4*Math.min(1,s[w]*1.3):d()<.35&&(o[w]=.3))}for(let m=0;m<e;m++)for(let p=0;p<t;p++){const w=f(p,m);if(!l[w]||c[w]<-2.2||d()>.4)continue;const S=1+Math.floor(d()*_),M=p+g*S*2,R=m+Math.round((d()-.65)*S*.4);if(M<0||M>=t||R<0||R>=e)continue;const P=f(M,R);l[P]||(o[P]=Math.max(o[P],.85*(1-S/(_+2))),d()<.3&&(r[P]=1))}}else if(n==="eco"){const g=(d()<.5?-1:1)*(9+Math.floor(d()*7)),_=Math.round((d()-.5)*3),m=[1,.62,.38,.2];for(let p=m.length-1;p>=0;p--)for(let w=0;w<e;w++){const S=p>0&&h(.5,w*.35)>.62?Math.round((h(3.3,w*.35)-.5)*8):0;for(let M=0;M<t;M++){const R=M-g*p-S,P=w-_*p;if(R<0||R>=t||P<0||P>=e)continue;const T=f(R,P);if(!l[T])continue;const b=f(M,w),x=m[p]*(.6+.4*s[T]);x>o[b]&&(o[b]=x),p===0&&c[T]>-.6?r[b]=1:p===0&&(r[b]=0)}}}else for(let g=0;g<a;g++)s[g]<.12||(o[g]=.35+.65*Math.min(1,s[g]*1.2),c[g]>-.6&&s[g]>.5&&(r[g]=1));return{tone:o,accent:r}}function dc(s,t,e,n){const i=" .:-=+*#%@",a=[];for(let o=0;o<n;o++){let r="";for(let l=0;l<e;l++){const c=o*e+l;r+=t&&t[c]&&s[c]>0?"▒":i[Math.min(9,Math.round(s[c]*9))]}a.push(r.replace(/\s+$/,""))}return a}const Tn=new URLSearchParams(location.search),oi=(s,t)=>Tn.has(s)&&Number.isFinite(+Tn.get(s))?+Tn.get(s):t,Pa="poesia.settings.v1",Uo="poesia.resume";function m_(){let s=Rr;try{s=JSON.parse(localStorage.getItem(Pa)||"null")?.formato||s}catch{}return Math.round(18e3*Math.max(1,_c(s)/2.47))}const Eh=typeof window<"u"&&(!!window.obsstudio||Tn.get("obs")==="1"),en=Tn.get("control")==="1",Th=!0,un=!en&&Th,We=en&&Th,fc=en||un,pc=Tn.get("rele")||new URL("api.php",location.href).href,Pe={pool:Math.round(Math.min(1e5,Math.max(2e3,oi("pool",m_())))),points:Math.round(Math.min(3e5,Math.max(0,oi("points",8e4)))),ws:Tn.get("ws")||"ws://localhost:8765",worldH:1e3,bloom:oi("bloom",.55),grain:oi("grain",.055),dpr:Eh?Math.max(.5,oi("dpr",1)):Math.min(window.devicePixelRatio||1,oi("dpr",/Macintosh|Mac OS X/.test(navigator.userAgent)?1.25:1.5)),idleText:"FLAT"};async function g_(){await K0();const s=document.getElementById("stage"),t=new G0({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),e=Math.min(t.capabilities.maxTextureSize||16384,16384),n=(v,A=wn().w,Y=wn().h)=>Math.min(v,e/Math.max(1,A),e/Math.max(1,Y));t.setPixelRatio(n(Pe.dpr));const i=wn();t.setSize(i.w,i.h),t.setClearColor(0,1),t.toneMapping=Gn,s.appendChild(t.domElement);const a=new V0;a.background=new jt(0);const o=30,r=new sn(o,i.w/i.h,10,8e3),l=Pe.worldH/2/Math.tan(Vr.degToRad(o/2));r.position.set(0,0,l);const c=e>=8192&&oi("atlas",4096)>=4096,u=new Y0(t,c?{size:4096,cell:160}:{size:2048,cell:80}),h=new og({atlas:u,count:Pe.pool,aspect:r.aspect,worldH:Pe.worldH,idleText:Pe.idleText});a.add(h.mesh);const d=new l_(h),f=new r_({count:Pe.points,W:h.W,H:h.H});a.add(f.points);const g=new Og(a),_=new kg;h.onFigure=(v,A)=>{N.pointcloud!==!1&&Pe.points>0&&f.setFigure(v,A,h.depth)},h.onRelease=()=>f.scatter();const m=gg(t,a,r,{bloomStrength:Pe.bloom,grain:Pe.grain});let p=null;const w=["caligrama","ascii","glitch","marca"];let S=0,M="",R="caligrama";function P(v){const A=N.estilos||{},Y=(A.activos||[]).filter(Et=>w.includes(Et)),j=Y.length?Y:["caligrama"];let pt;if(A.modo==="secuencia")pt=j[S++%j.length];else if(A.modo!=="azar"&&j.includes(v))pt=v;else{const Et=j.length>1?j.filter(Nt=>Nt!==M):j;pt=Et[Math.random()*Et.length|0]}return M=pt,pt}const T=v=>Math.min(v*3,Math.round(v*2*(h.focus.w/h.H)*.85));function b(v){clearTimeout(p);let A=Mh(v);const Y=P(v.estilo);R=Y;const j=N.marca||{};if(Y==="glitch"?A={...A,estilo:Math.random()<.5?"ascii":"caligrama"}:Y==="marca"?A={...A,estilo:"marca",mayusculas:j.mayusculas!==!1,paleta:{base:j.base||"#F4F1EA",secundario:j.secundario||"#8C8984",acento:j.acento||"#E3A14B",uso_acento:.18}}:A={...A,estilo:Y},j.global&&(A.paleta={base:j.base||"#F4F1EA",secundario:j.secundario||"#8C8984",acento:j.acento||"#E3A14B",uso_acento:A.paleta?.uso_acento??.08}),A.ascii_filas=N.ascii_filas||40,h.setKeywords(A.palabras_clave),h.setPalette(A.paleta),h.setPhysics(A.fisica),A.modo_visual==="simbolico"&&v.source!=="forzar-simbolico"&&(A={...A,modo_visual:"hibrido"}),(N.imagenes||"grilla")==="grilla"||v.forzar_grilla){const pt=h.bdRows,Et=T(pt),Nt=v.grilla_origen==="reintento"?" (2.º intento)":"",vt=(ke,pi)=>ke?{tone:ke,origen:pi}:null,be=()=>Array.isArray(v.formas)&&v.formas.length?vt(Ei(hc(v.formas),Et,pt),`composición del LLM (${v.formas.length} formas)${Nt}`):null,qt=()=>A.grilla?vt(d_(A.grilla,Et,pt),`grilla del LLM${Nt}`):null,he=()=>Array.isArray(v.grilla_tonos)&&v.grilla_tonos.length?vt(f_(v.grilla_tonos,Et,pt),`imagen ASCII del modelo${Nt}`):null,Se=()=>{const ke=A.svg_paths?.length&&pa(A.svg_paths.map(pi=>({d:pi,op:"fill"})),{});return ke?vt(Ei(ke,Et,pt),"silueta SVG del LLM"):null},Qt=(ke,pi)=>ke?vt(Ei(z(ke),Et,pt),pi):null,me=()=>Qt(v.emoji,`emoji ${v.emoji||""}`),Ot=Ta[A.figura]?A.figura:"luna",ue=()=>Qt(U[Ot],`biblioteca (${Ot})`)||vt(Ei(pa(Ta[Ot],{}),Et,pt),`biblioteca (${Ot})`),rn=Array.isArray(v.grilla_letras)&&v.grilla_letras.length?{grid:v.grilla_letras,origen:`letras transcriptas (ASCII)${Nt}`,chars:!0}:null,ve=N.forma_grilla==="emoji"?[me,be,qt,Se]:[he,be,qt,Se,me],de=[()=>rn,...ve].reduce((ke,pi)=>ke||pi(),null)||ue(),qe=h_(JSON.stringify([A.figura,v.emoji,v.formas,v.grilla,v.verso||A.verso,A.palabras_clave])),Pi=N.tratamiento||"azar",vs=!de.chars&&["rampa","hibrido","estructura"].includes(N.dibujo_letras)?N.dibujo_letras:null,Kr=de.chars?"letras":vs||(Cr.includes(Pi)?Pi:Pi==="llm"&&Cr.includes(v.tratamiento)?v.tratamiento:u_(qe));let Ba=de.grid,Ha=de.grid;if(vs)Ba={tone:de.tone,accent:null,gw:Et,gh:pt},Ha=dc(de.tone,null,Et,pt);else if(!de.chars){const ke=uc(de.tone,Et,pt,Kr,qe);Ba={tone:ke.tone,accent:ke.accent,gw:Et,gh:pt},Ha=dc(ke.tone,ke.accent,Et,pt)}const Zr=`${de.origen} · ${Kr}`,Jr=G.mode==="muro"&&G.state==="perform",Ga=de.chars||vs||Jr?"positivo":I(A);y={grid:Ha,origen:Zr,pol:Ga},h.edgeAccent=N.contorno_acento!==!1,h.setPalette({...A.paleta||{},acento:N.marca&&N.marca.acento||"#ff9898"}),h.releaseFigure(!0),h.setBackdrop(!0),h.refillSecs=N.cadencia&&N.cadencia.min_s||14,h.setShape(Ba,{polaridad:Ga,duracion:Math.max(8,+A.duracion_s||16),chars:!!de.chars,glifos:vs||"brillo"}),Jr&&h.breakWordsOverShape(),ct.setLastDirection({...A,origen:`${Zr} · ${Ga}`,pidio:"grilla",estiloVisto:"grilla"}),ft.setDirection(A);return}if(A.modo_visual==="concreto"||A.modo_visual==="hibrido"){const pt=Math.min(4200,Pe.pool*.32);let Et=null,Nt="biblioteca";A.svg_paths.length&&(Et=pa(A.svg_paths.map(vt=>({d:vt,op:"fill"})),{interiorTarget:pt}),Et&&(Nt="llm")),Et||(Et=pa(Ta[A.figura],{interiorTarget:pt})),Et&&h.formFigure(Et,{...A,figura:A.figura_libre||A.figura}),ct.setLastDirection({...A,origen:Nt,pidio:A.imagenes,estiloVisto:Y})}else h.releaseFigure(!0),ct.setLastDirection({...A,origen:"sin figura"});ft.setDirection(A)}let x=!1,y=null;function I(v){const A=N.polaridad||"alternar";return A==="positivo"||A==="negativo"?A:A==="llm"&&(v.polaridad==="positivo"||v.polaridad==="negativo")?v.polaridad:(x=!x,x?"negativo":"positivo")}function V(v,A=T(h.bdRows),Y=h.bdRows,j=.8){if(!v||!v.mask)return null;const pt=512,Et=v.bbox||{x:0,y:0,w:pt,h:pt},Nt=Math.max(Et.h/(Y*j),2*Et.w/(A*.92)),vt=Et.x+Et.w/2,be=Et.y+Et.h/2,qt=(Qt,me)=>Qt>=0&&Qt<pt&&me>=0&&me<pt?v.mask[(me|0)*pt+(Qt|0)]:0,he=[];for(let Qt=0;Qt<Y;Qt++){const me=new Uint8Array(A);for(let Ot=0;Ot<A;Ot++){const ue=vt+(Ot-A/2)*(Nt/2),rn=be+(Qt-Y/2)*Nt;let ve=0;for(const de of[.2,.5,.8])for(const qe of[.25,.75])ve+=qt(ue+qe*(Nt/2),rn+de*Nt)>.5?1:0;me[Ot]=ve>=3?1:0}he.push(me)}const Se=[];for(let Qt=0;Qt<Y;Qt++){let me="";for(let Ot=0;Ot<A;Ot++){let ue=0;for(let ve=-1;ve<=1;ve++)for(let de=-1;de<=1;de++)(de||ve)&&he[Qt+ve]?.[Ot+de]&&ue++;const rn=he[Qt][Ot]?ue>=2:ue>=6;me+=rn?"#":"."}Se.push(me)}return Se.some(Qt=>Qt.includes("#"))?Se:null}const H=new Map;function z(v){if(!v)return null;if(H.has(v))return H.get(v);const A=512,Y=document.createElement("canvas");Y.width=Y.height=A;const j=Y.getContext("2d",{willReadFrequently:!0});j.font=`${Math.round(A*.74)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif`,j.textAlign="center",j.textBaseline="middle",j.fillStyle="#fff",j.fillText(v,A/2,A/2);const pt=j.getImageData(0,0,A,A).data,Et=new Float32Array(A*A);let Nt=A,vt=A,be=-1,qt=-1,he=0;for(let Ot=0;Ot<A;Ot++)for(let ue=0;ue<A;ue++)pt[(Ot*A+ue)*4+3]>110&&(Et[Ot*A+ue]=1,he++,ue<Nt&&(Nt=ue),ue>be&&(be=ue),Ot<vt&&(vt=Ot),Ot>qt&&(qt=Ot));let Se=null;const Qt=be-Nt+1,me=qt-vt+1;return he>A*A*.01&&!(he/(Qt*me)>.93&&Math.abs(Qt/me-1)<.35)&&(Se={mask:Et,bbox:{x:Nt,y:vt,w:Qt,h:me},res:A}),H.set(v,Se),Se}const U={luna:"🌙",corazon:"❤",gota:"💧",ojo:"👁",sol:"☀",estrella:"⭐",espiral:"🌀",ola:"🌊",arbol:"🌳",pajaro:"🐦",pez:"🐟",hoja:"🍃",flor:"🌷",montana:"⛰",llama:"🔥",mariposa:"🦋",reloj:"⌛",casa:"🏠",mano:"✋",nube:"☁"};function O(v,A){clearTimeout(p),mt.send({type:"inject_verse",text:v,item_id:A})||(p=setTimeout(()=>b(Ro(v)),300))}function B(v,A,Y=!1){!G.recording&&!Y||(G.mode==="palabras"||G.mode==="pocas"||G.mode==="muro"?h.wordsDelta(v,A):h.typeDelta(v,A))}function W(v,A,Y=!1){!G.recording&&!Y||(G.mode==="palabras"||G.mode==="pocas"||G.mode==="muro"?h.completeWords(v,A):h.completeLine(v,A))}let st=-1e9,nt=0,lt=0;function Rt(v){const A=performance.now(),Y=Math.min(.1,(A-lt)/1e3);if(lt=A,St||un||G.state!=="artist"||N.inicio_por_voz===!1||A-(G.artistAt||0)<3e3){nt=0;return}v>(N.umbral_voz??.35)?nt+=Y:nt=Math.max(0,nt-Y*.5),nt>.35&&(nt=0,rt({action:"voz"}),G.start(...G.nextRecording()),ct.setState(G.label()))}function Xt(v,A,Y){if(Y)st=performance.now(),Rt(v);else if(performance.now()-st<500)return;h.setAudio(v,A),ft.setLevel(v)}let N=structuredClone(an);try{const v=un||We?null:JSON.parse(localStorage.getItem(Pa)||"null");v&&typeof v=="object"&&(N={...N,...v})}catch{}N=Jt(L(N));let ht=0,yt=!1,gt=!1,Ft=0,Bt="",Vt="";function se(){Ph(N.formato||Rr),Ah(N.franjas),document.title=Ra(N);const v=Ir();h.setWalls(v.walls,v.front,Dr()),h.wallMode=(N.muro?.tipo||"grilla")==="grilla",h.brandAll=N.marca?.global===!0,h.brandUpper=h.brandAll&&N.marca?.mayusculas!==!1,h.wallRows=N.muro?.filas||34,G.stage.colors=G.titleStage.colors=[N.marca?.acento||"#ccff00","#9999ff"];const A={fondo:1,palabras:1,cosas:1,...N.brillo||{}};if(h.gainFondo=+A.fondo,h.gainPalabras=+A.palabras,h.gainCosas=+A.cosas,document.documentElement.style.setProperty("--brillo-cosas",String(+A.cosas)),G.mode==="pocas"&&G.state==="perform"){const j={...an.cero,...N.cero||{}};h.sparseMax=Math.round(Math.min(80,Math.max(2,+j.palabras||12))),h.sparseCfg={lineas:j.lineas,vida:Math.min(120,Math.max(2,+j.vida||13)),tamanos:j.tamanos,aparecen:Math.min(100,Math.max(5,+j.aparecen||100)),reparto:Array.isArray(j.reparto)?j.reparto:null}}h.wallUpper=N.muro?.mayusculas!==!1;const Y=N.marca?.fuente||"";Y&&Y!==Vt&&(Vt=Y,u.setBrandFont(Y))}function Jt(v){const A=Ci(Tn.get("presentacion"));if(!A)return v;const Y=[...Object.values(He),"UMBRAL"].map(Et=>Et.toLowerCase()),j=He[A],pt=(v.loop||[]).map(Et=>Et&&Et.tipo==="texto"&&Y.includes(String(Et.contenido||"").trim().toLowerCase())?{...Et,contenido:j,letras:j.toUpperCase()}:Et);return{...v,presentacion:A,loop:pt}}function L(v){if(!v.loop_viejo_v13){const A=(v.loop||[]).some(Y=>Y&&(Y.contenido==="loop/flat.png"||Y.carpeta==="public/loop/sponsors"));v={...v,loop:A?structuredClone(an.loop):v.loop,loop_viejo_v13:!0}}if(v.imagenes_v5||(v={...v,imagenes:"grilla",imagenes_v4:!0,imagenes_v5:!0}),v.imagenes_v7||(v={...v,forma_grilla:"llm",grilla_preset:"composicion",tratamiento:v.tratamiento||"azar",imagenes_v7:!0}),!v.titulo_flat_v8){const A=j=>/^\s*umbral\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(A(j.contenido)||A(j.letras))?{...j,contenido:Ke,letras:Ke.toUpperCase()}:j);v={...v,loop:Y,titulo_flat_v8:!0}}if(!v.titulo_v9){const A=j=>/^\s*(umbral|ciclo de charlas y talleres flat)\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(A(j.contenido)||A(j.letras))?{...j,contenido:Ke,letras:Ke.toUpperCase()}:j);v={...v,loop:Y,titulo_v9:!0}}if(v.formato_v9||(v={...v,formato:v.formato==="1822x737"?"1024x768":v.formato,formato_v9:!0}),!v.titulo_v11){const A=j=>/^\s*(encuentro con martel - futuridades|ciclo de charlas y talleres flat)\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(A(j.contenido)||A(j.letras))?{...j,contenido:Ke,letras:Ke.toUpperCase()}:j);v={...v,loop:Y,titulo_v11:!0}}if(!v.titulo_flat_v16){const A=j=>/^\s*umbral\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(A(j.contenido)||A(j.letras))?{...j,contenido:Ke,letras:Ke.toUpperCase()}:j);v={...v,loop:Y,titulo_flat_v16:!0}}if(v.logos_ocultos_v17||(v={...v,logos_ocultos:[...new Set([...v.logos_ocultos||[],"grupo-huentala"])],logos_ocultos_v17:!0}),He[v.presentacion]||(v={...v,presentacion:Ci(v.presentacion)||"flat"}),!v.titulo_solido_v12){const A=Object.values(He).map(j=>j.toLowerCase()),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&j.render==="letras"&&A.includes(String(j.contenido||"").trim().toLowerCase())?{...j,render:"solido"}:j);v={...v,loop:Y,titulo_solido_v12:!0}}if(v.formato_v10||(v={...v,formato:["1024x768","1822x737","",void 0].includes(v.formato)?"8400x690/3175,1775,3450":v.formato,formato_v10:!0}),!v.estetica_v15){const A={...v.marca||{}};(!A.acento||String(A.acento).toUpperCase()==="#FF9898")&&(A.acento="#CCFF00"),v={...v,marca:A,loop_estilo:{...an.loop_estilo,...v.loop_estilo||{}},estetica_v15:!0}}if(!v.loop_apoyan_v14){const A=[...v.loop||[]],Y=A.reduce((j,pt,Et)=>pt&&pt.tipo==="logos"?Et:j,-1);Y>=0&&!A.some(j=>j&&j.carpeta==="logos/apoyan")&&A.splice(Y+1,0,structuredClone(an.loop.find(j=>j.carpeta==="logos/apoyan"))),v={...v,loop:A,loop_apoyan_v14:!0}}return v.ascii_v13||(v={...v,imagenes:"grilla",forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",ascii_v13:!0}),v}function k(v,{persist:A=!0}={}){if(N=Jt(L({...structuredClone(an),...v})),G.setSettings(N),se(),!!A){if(We){if(!gt)return void ct?.setNotice?.("Todavía no llegaron los ajustes de la sala: probá de nuevo en un segundo.",!0);Ft=performance.now(),clearTimeout(ht),yt=!0,ht=setTimeout(()=>{yt=!1,mt.send({type:"save_settings",settings:N})},400);return}try{localStorage.setItem(Pa,JSON.stringify(N))}catch{}clearTimeout(ht),yt=!0,ht=setTimeout(()=>{yt=!1,mt.send({type:"save_settings",settings:N})},400),ne()}}function ne(){if(!(Tn.has("pool")||18e3*Math.max(1,_c(N.formato)/2.47)<=h.N*1.05)){try{const v="poesia.poolReload",A=String(N.formato);if(sessionStorage.getItem(v)===A)return;sessionStorage.setItem(v,A),localStorage.setItem(Pa,JSON.stringify(N))}catch{return}clearTimeout(ht),mt.send({type:"save_settings",settings:N}),setTimeout(()=>location.reload(),300)}}let kt={};function Wt(v){kt={...kt,...v};const A=kt.openai,Y=kt.mic;let j="";Y==="error"||Y==="unavailable"?j="micrófono sin señal":A&&A!=="connected"?j=A==="reconnecting"||A==="connecting"?"transcripción reconectando":"sin transcripción":kt.difusion&&kt.difusion.startsWith("sin conexión")&&(j="la web no recibe (sin conexión con la página)");const pt=Ra(N);document.title=[j&&`⚠ ${j}`,At&&`● ${At}`,pt].filter(Boolean).join(" · ")}let At="",ee=0;function Ct(v,A=!1){ct?.setState(G?.label?.()||v),!(!A||!v)&&(At=String(v),ct?.setNotice(At),console.info("[aviso]",At),Wt({}),clearTimeout(ee),ee=setTimeout(()=>{At="",ct?.setNotice(""),Wt({})},8e3))}const D=new Map;let E=0;const q=(v=5e3)=>new Promise(A=>{const Y=performance.now(),j=()=>mt?.open||performance.now()-Y>v?A():setTimeout(j,100);j()}),et=v=>String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,""),ot=v=>{let A=String(v||"");try{A=decodeURIComponent(A.split("/").pop())}catch{}return A=et(A),(N.logos_ocultos||[]).some(Y=>et(Y).length>=3&&A.includes(et(Y)))};async function tt(v){return(await Lt(v)).filter(Y=>!ot(Y.name)).map(Y=>Y.src)}async function Lt(v){return un||We?(await xg(v,pc)).map(A=>({name:A,src:A})):(await q(),new Promise((A,Y)=>{const j=++E;if(!mt?.send({type:"list_logos",carpeta:v,id:j}))return Y(new Error("backend desconectado"));const pt=setTimeout(()=>{D.delete(j),Y(new Error("el backend no respondió la lista de logos"))},5e3);D.set(j,Et=>{clearTimeout(pt),A(Et)})}))}const G=new e_({field:h,fetchLogos:tt,notify:(v,A)=>Ct(v,A),interiorTarget:Math.min(4200,Pe.pool*.32),onSession:v=>mt?.send({type:"session",...v}),onPrerollReset:()=>mt?.send({type:"preroll_reset"})});G.setSettings(N),se();let Tt=!1,St=!1,at=!1;const rt=v=>!St&&mt?.send({type:"ui",...v});let Pt=0,Ut=0,_t=0,zt="";const mt=new(un||We?vg:_g)(un||We?pc:Pe.ws,{en_vivo:v=>{!v.en_vivo&&!We&&Bt!=="control"&&G.state!=="loop"&&G.goLoop(),We&&ct.setState(v.en_vivo?"sala transmitiendo":"sala sin transmitir · la web muestra esta página")},listo:()=>{gt=!0,ct.setNotice?.("")},error_envio:v=>ct.setNotice?.(`No pude mandar a la página: ${v}. Se reintenta con el próximo cambio.`,!0),open:()=>{ft.setStatus({backend:"connected"}),ct.setBackend(!0),G.resync(),ct.isOpen&&mt.send({type:"list_devices"})},close:()=>{ft.setStatus({backend:"offline",mic:"—",openai:"—"}),ct.setBackend(!1)},hello:v=>{St=!!v.replay,v.replay?Ct(`RE-PROYECCIÓN · ${String(v.replay.carpeta||"").split(/[\\/]/).pop()}`,!0):at||(at=!0,rt({action:"arranque"})),ct.setRecInfo(v.grabacion,v.replay),It(v.grabacion),v.replay||mt.send({type:"cronograma"}),ft.setStatus({backend:"connected",...v.status||{}}),ct.setMicStatus(v.status||{}),ct.setDefaultPrompt(v.default_prompt),ct.setDefaultPromptGrid(v.default_prompt_grilla),v.grid_presets&&ct.setGridPresets(v.grid_presets),ct.setUserDir(v.user_dir),v.key&&(ct.setKeyStatus(v.key),v.key.has_key||ct.toggle(!0));const A=v.settings||{};!Tt&&Object.keys(A).length?(Tt=!0,k({...N,...A},{persist:!1}),!v.replay&&Object.keys(N).some(Y=>JSON.stringify(N[Y])!==JSON.stringify(A[Y]))&&mt.send({type:"save_settings",settings:N}),v.replay||ne(),ct.isOpen&&ct.render(),G.state==="loop"&&G.goLoop()):Object.keys(A).length||(Tt=!0,mt.send({type:"save_settings",settings:N}))},key_status:v=>ct.setKeyStatus(v),cronograma:v=>{ct.setCronograma(v),!un&&!We&&ct.autoPlacas(v)},grabacion:v=>{ct.setRecInfo(v),It(v)},replay_ui:v=>{v.action==="arranque"?(h.clearScene(),G.goLoop()):v.action==="grabar"?G.start(...G.nextRecording()):v.action==="voz"?G.start(...G.nextRecording()):v.action==="detener"?G.stop():v.action==="reanudar"&&v.escena?!v.escena.state||v.escena.state==="loop"?(h.clearScene(),G.goLoop()):Gt(v.escena):v.key&&re(v.key),ct.setState(G.label())},replay_settings:v=>k({...N,...v.settings||{}},{persist:!1}),mando:v=>{if(St)return;if(v.action==="grabar"||v.action==="detener"){en||rt({action:v.action}),v.action==="grabar"?G.start(...G.nextRecording()):G.stop(),ct.setState(G.label());return}const A=String(v.key||"").toLowerCase();!Mt.test(A)&&G.artistForKey(A)<0||(en||rt({key:A}),Ut=performance.now(),re(A))},estado:v=>{if(!fc||St||!v.escena)return;_t=performance.now(),Bt=v.origen||"sala";const A=dt(),Y=v.escena;un&&Y.state==="loop"&&A.state==="loop"&&Number.isInteger(Y.loop)&&Y.loop!==G.loopIndex&&G.goLoop(Y.loop-1);const j=A.state===Y.state&&A.mode===Y.mode&&(A.variant||null)===(Y.variant||null)&&A.artist===Y.artist&&!!A.recording==!!Y.recording,pt=JSON.stringify(Y);!j&&pt!==zt&&performance.now()-Ut>2500?(zt=pt,Y.state==="loop"?G.goLoop():Gt({...Y})):j&&(zt=""),en&&ct.setState(`pared · ${v.label||G.label()}`)},replay_end:()=>Ct("Fin de la re-proyección",!0),prompt_preview:v=>ct.setPromptPreview(v),grid_test:v=>{y=null,v.direction&&b({...v.direction,verso:v.text,forzar_grilla:!0}),ct.setGridTest({...v,usada:y})},cadence:v=>ct.setCadence(v),status:v=>{ft.setStatus(v.status||{}),ct.setMicStatus(v.status||{}),Wt(v.status||{})},devices:v=>ct.setDevices(v.devices,v.current,v.channel),inputs:v=>ct.setInputs(v),settings:v=>{if(We&&v.settings){if(yt||performance.now()-Ft<3e3)return;const A=JSON.stringify([N.loop,N.presentacion]);k({...N,...v.settings},{persist:!1}),G.state==="loop"&&JSON.stringify([N.loop,N.presentacion])!==A&&G.goLoop(),ct.isOpen&&!ct.el.contains(document.activeElement)&&ct.render();return}if(un&&v.settings){const A=JSON.stringify([N.loop,N.presentacion]);k({...N,...v.settings},{persist:!1}),mt.setVista?.(N.web_vista||{}),G.state==="loop"&&JSON.stringify([N.loop,N.presentacion])!==A&&G.goLoop();return}en||St||!Tt||!v.settings||yt||(k({...N,...v.settings},{persist:!1}),ct.isOpen&&ct.render())},logos:v=>{D.get(v.id)?.(v.logos||[]),D.delete(v.id),ct.setLogoCount(v.carpeta,(v.logos||[]).length)},audio_reactive:v=>{Xt(+v.rms||0,+v.freq||0,!0),ct.setLevel(+v.level||0,+v.db)},speech:v=>{if(G.recording&&G.mode==="poema"&&h.setSpeaking(v.state==="started"),G.mode==="pocas"){const A=performance.now();v.state==="started"&&h.sparseKeep>0&&A-Pt>1e3?h.newParagraph():v.state==="started"&&A-Pt>700&&h.sparseSent++,v.state==="stopped"&&(Pt=A)}},word_delta:v=>B(v.item_id||"voz",v.delta||""),verse_completed:v=>W(v.item_id||"voz",v.text||""),verse_discard:v=>h.discardLine(v.item_id||"voz"),art_direction:v=>{const A=v.data||v;(A.source==="debug"||G.recording&&G.mode!=="pocas")&&b(A)}},{control:We});if(en){const v=mt.send.bind(mt),A=new Set(["session","ui","preroll_reset","inject_verse"]);mt.send=Y=>A.has(Y?.type)?!0:v(Y),document.title=`CONTROL · ${document.title}`}const ct=new s_({getSettings:()=>N,onChange:v=>k(v),onDevice:v=>mt.send({type:"set_device",device:v}),onChannel:v=>mt.send({type:"set_channel",channel:v}),onChannel2:v=>mt.send({type:"set_channel2",channel:v}),requestDevices:()=>mt.send({type:"list_devices"}),onSaveKey:v=>mt.send({type:"set_api_key",key:v}),onOpenFolder:v=>mt.send({type:"open_folder",que:v}),onSetRec:(v,A)=>mt.send({type:"set_rec",activa:v,carpeta:A}),onCronograma:v=>mt.send({type:"cronograma",fecha:v}),onOpenPage:(v,A)=>mt?.open&&!We?mt.send({type:"open_page",que:v}):window.open(A,"_blank","noopener"),onTestGrid:v=>{mt.send({type:"save_settings",settings:N}),mt.send({type:"test_grid",text:v})||ct.setGridTest({ok:!1,error:"sin conexión con el backend"})},onPreviewStyle:v=>{const A=N.estilos;N={...N,estilos:{activos:[v],modo:"azar"}},b({...Ro(h.corpus.slice(-120)||"flat"),modo_visual:"concreto",verso:h.corpus.slice(-160)}),N={...N,estilos:A}},onRecord:()=>{if(en)return void mt.send({type:"mando",action:"grabar"});rt({action:"grabar"}),G.start(...G.nextRecording()),ct.setState(G.label())},onStop:()=>{if(en)return void mt.send({type:"mando",action:"detener"});rt({action:"detener"}),G.stop(),ct.setState(G.label())},onShowPrompt:v=>(mt.send({type:"save_settings",settings:N}),mt.send({type:"get_prompt",text:v})||ct.setPromptPreview({error:"sin conexión con el backend"})),onScanLogos:v=>tt(v).catch(()=>ct.setLogoCount(v,0)),onKey:v=>Ht(v),remoto:We});if(We){const v=document.getElementById("ver-chip");v&&ct.el.querySelector("header").after(v),document.title="CONTROL · charlas-sys"}setInterval(()=>ct.tick(),400),en&&ct.toggle(!0);const F={token:0,level:0,target:0,timer:setInterval(()=>{F.level+=(F.target-F.level)*(F.target>F.level?.6:.15),(F.level>.002||F.target>0)&&Xt(F.level,160+F.level*140+Math.random()*30,!1)},16)},ut=v=>new Promise(A=>setTimeout(A,v));async function Q(v,A=++F.token){const Y=`sim-${Date.now()}`;G.mode==="poema"&&h.setSpeaking(!0);const j=v.split(/(\s+)/);for(const pt of j){if(A!==F.token)return;if(!pt.trim()){F.target=.05,B(Y,pt,!0),await ut(70+Math.random()*90);continue}for(let Et=0;Et<pt.length;){if(A!==F.token)return;const Nt=2+(Math.random()*3|0);F.target=.35+Math.random()*.5,B(Y,pt.slice(Et,Et+Nt),!0),Et+=Nt,await ut(55+Math.random()*60)}}F.target=0,h.setSpeaking(!1),await ut(350),A===F.token&&(W(Y,v,!0),O(v,Y))}async function it(v){const A=++F.token;for(const Y of v){if(A!==F.token)return;await Q(Y,A),await ut((G.mode==="palabras"?900:4200)+Y.length*60)}}const ft=new $g({startOpen:Tn.has("debug"),verse:v=>Q(v),poem:v=>it(v),stop:()=>{F.token++,F.target=0,h.setSpeaking(!1)},physics:v=>h.setPhysics({modo:v}),figure:(v,A,Y)=>b({...Ro(v),modo_visual:A,figura:v,relleno:Y,svg_paths:[],fisica:{...h.phys},verso:h.corpus.slice(-160)}),release:()=>h.releaseFigure(!0)});ft.setStatus({backend:"offline"});const Mt=/^(arrowright|arrowleft|[0-9]|s|p|t|l|z)$/;window.addEventListener("keydown",v=>{const A=document.activeElement?.tagName;if(A==="INPUT"||A==="TEXTAREA"||A==="SELECT"){v.key==="Escape"&&document.activeElement.blur();return}if(v.ctrlKey||v.metaKey||v.altKey)return;const Y=v.key.toLowerCase();un&&Y!=="f"||Ht(Y,v)});function Ht(v,A=null){if(!un){if((v==="0"||v==="l"||v==="z"||G.artistForKey(v)>=0)&&ct.setActiveKey(v),Mt.test(v)||G.artistForKey(v)>=0){if(St)return;if(A?.preventDefault(),en)return void mt.send({type:"mando",key:v});rt({key:v})}re(v,A)}}function re(v,A=null){if(v==="arrowright"||v==="arrowleft"){G.step(v==="arrowright"?1:-1),ct.setState(G.label());return}if(v==="c")ct.toggle();else if(v==="d")ft.toggle();else if(v==="f")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});else if(v==="z")G.goFlatFinal();else if(v==="5"&&St&&G.artistForKey("5")<0)G.goFlatFinal();else if(v==="0")G.goSparse();else if(v==="s")G.toggleRecord();else if(v==="p")G.stop();else if(v==="t")G.startWords();else if(v==="l")G.goLoop();else if(G.artistForKey(v)>=0)G.goArtist(G.artistForKey(v)+1);else if(/^[1-9]$/.test(v))G.notify(`Ningún artista tiene la tecla ${v} (panel C → Artistas)`,!0);else if(v==="escape")ct.toggle(!1),ft.toggle(!1);else if(v===" "&&ft.isOpen)A?.preventDefault(),ft.nextVerse();else return;ct.setState(G.label())}let ge=0;const Yt=()=>{document.body.classList.remove("hide-cursor"),clearTimeout(ge),ge=setTimeout(()=>!ft.isOpen&&!ct.isOpen&&document.body.classList.add("hide-cursor"),2500)};window.addEventListener("mousemove",Yt),Yt();let _e=1;function Oe(){const{w:v,h:A}=wn();t.setPixelRatio(n(Pe.dpr*_e,v,A)),t.setSize(v,A),r.aspect=v/A,r.updateProjectionMatrix(),h.resize(r.aspect,Pe.worldH),m.setSize(v,A),f.resize(h.W,h.H,t.domElement.height,o,l)}window.addEventListener("resize",Oe),Oe();const xn=new lh;let Mn=0,De=0,Ze=0,qn=0;function ui(v,A=1/60){const Y=xn.elapsedTime+Ze,j=Math.round(v/A);for(let pt=1;pt<=j;pt++)h.update(A,Y+pt*A);Ze+=j*A}let Je=0,yn=0;const fe={level:0,burst:0,amp:0,wait:1,frame:0};let jn=0;h.onTransition=v=>{if((N.glitch_transiciones??1)<=0)return;const A=performance.now();if(v<.4){if(A-jn<1500)return;jn=A}v*=N.glitch_transiciones??1,fe.amp=Math.max(fe.burst>0?fe.amp:0,v),fe.burst=Math.max(fe.burst,.18+v*.4)};function Ws(v){const A=R==="glitch"&&h.figure,Y=N.glitch_ambiente??0,j=A?1:Y*.25;if(fe.wait-=v,fe.burst>0)fe.burst-=v,fe.level=fe.amp*(.6+.4*Math.random()),++fe.frame%2===0&&(h.uniforms.uGlitchSeed.value=Math.random()*1e3,m.film.uniforms.uGlitchSeed.value=Math.random()*1e3);else{fe.level=0;const pt=h.rms>.55&&Math.random()<v*4*j;j>0&&(fe.wait<=0||pt)&&(fe.burst=.05+Math.random()**2*(A?.7:.25),fe.amp=(A?.35:.15)+Math.random()*(A?.65:.3),fe.wait=-Math.log(1-Math.random())*(A?1.4:9)/Math.max(j,.05))}h.uniforms.uGlitch.value=fe.level,m.film.uniforms.uGlitch.value=fe.level}const di=[{name:"alta",dpr:1,points:1},{name:"media",dpr:.85,points:.72},{name:"baja",dpr:.7,points:.5},{name:"mínima",dpr:.6,points:.3}];let bn=0,fi=0,C=0;const $=oi("adaptativo",Eh?0:1)!==0;function K(){const v=di[bn];_e=v.dpr,t.setPixelRatio(n(Pe.dpr*v.dpr)),m.setSize(wn().w,wn().h),f.points.geometry.setDrawRange(0,Math.round(Pe.points*v.points)),f.resize(h.W,h.H,t.domElement.height,o,l)}function J(v){!$||document.hidden||(v<48?(fi+=.5,C=0):v>58?(C+=.5,fi=0):fi=C=0,fi>=4&&bn<di.length-1?(bn++,fi=0,K(),console.info("[calidad] baja a",di[bn].name)):C>=45&&bn>0&&(bn--,C=0,K(),console.info("[calidad] sube a",di[bn].name)))}f.resize(h.W,h.H,t.domElement.height,o,l);function X(){const v=xn.getDelta(),A=xn.elapsedTime+Ze,Y=N.pointcloud!==!1;h.depth=80+380*(N.profundidad??.45);const j=Y&&h.figure?N.orbita??.6:0;Je+=(j-Je)*(1-Math.exp(-v*.35));const pt=Math.min(1,2.5/r.aspect),Et=G.state==="loop"||G.state==="title"||G.state==="flat";yn+=((Et?0:1)-yn)*(1-Math.exp(-v*1.2));const Nt=(Math.sin(A*.055)*.55*Je+Math.sin(A*.043)*.015)*pt*yn,vt=(Math.sin(A*.037)*.16*Je+Math.sin(A*.031)*.008)*yn;r.position.set(Math.sin(Nt)*Math.cos(vt)*l,Math.sin(vt)*l,Math.cos(Nt)*Math.cos(vt)*l),r.lookAt(0,h.figure?h.figure.cy*Je*yn:0,0),Ws(v),h.update(v,A),f.setPalette(h.uniforms.uBase.value,h.uniforms.uSecond.value);const be=G.state==="artist"||G.state==="perform"&&G.mode==="palabras"||G.stage.visible||G.titleStage.visible,qt=h.figure?R==="ascii"?.1:R==="marca"?.5:1:1,he=G.estilo,Se=G.state==="loop"||G.state==="title",Qt=Se&&he.fondo!=="telon";g.update(v,{on:Qt,walls:h.walls,H:h.H,bufH:t.domElement.height,gain:h.gainFondo,size:Math.min(2,Math.max(.4,+he.tamano||1)),color:/^#[0-9a-f]{6}$/i.test(he.color_particulas||"")?he.color_particulas:"#ffffff"});const me=[G.stage.visible&&G.stage.bounds,G.titleStage.visible&&G.titleStage.bounds];if(_.update(performance.now(),{on:Se,grilla:he.grilla!==!1,bloques:he.bloques!==!1,acento:N.marca?.acento||"#ccff00",evitar:me}),f.update(v,A,h.rms,{visible:Y&&!be&&!Qt,intensity:(N.nube??1)*qt}),m.render(A),d.draw(h.time),Mn++,De+=v,De>.5){const Ot=Mn/De;qn=Ot,J(Ot),ft.setStats({fps:Math.round(Ot),calidad:di[bn].name,...h.stats()}),Mn=0,De=0}ai(X)}ai(X),requestAnimationFrame(()=>document.getElementById("boot")?.classList.add("gone")),window.poesia={field:h,show:G,config:ct,orbital:g,deco:_,applyDirection:b,simulateVerse:Q,simulatePoem:it,advance:ui,CONFIG:Pe,emojiFigure:z,maskToGrid:V,treat:uc,composeFigure:hc,figureToTone:Ei,setTestSettings:v=>N={...N,...v},feedAudio:v=>Xt(v,150,!0),setStyleForTest:v=>N={...N,estilos:{activos:[v],modo:"azar"}},glitchNow:(v=.6,A=.9)=>Object.assign(fe,{burst:v,amp:A})},G.goLoop(),Gt(),t.domElement.addEventListener("webglcontextlost",v=>{v.preventDefault();let A=[];try{A=JSON.parse(sessionStorage.getItem("poesia.gpu")||"[]").filter(Y=>Date.now()-Y<12e4),A.push(Date.now()),sessionStorage.setItem("poesia.gpu",JSON.stringify(A))}catch{}if(A.length>3){console.error("[gpu] la placa perdió el dibujo 4 veces en 2 minutos: no recargo más"),document.title="⚠ placa de video: recargar (F5) · "+Ra(N);return}console.warn("[gpu] se perdió el contexto WebGL: recargo y vuelvo a la escena");try{sessionStorage.setItem(Uo,JSON.stringify({at:Date.now(),state:G.state,mode:G.mode,variant:G.variant,artist:G.artistIdx,recording:G.recording}))}catch{}dn(()=>location.reload(),1200)});const dt=()=>({state:G.state,mode:G.mode,variant:G.variant,artist:G.artistIdx,recording:G.recording});if(!fc||We){let v="",A=0,Y={...Ji};setInterval(()=>{if(St||!mt?.open)return;const j={...dt(),...G.state==="loop"?{loop:G.loopIndex}:{}},pt=JSON.stringify(j);if(pt===v&&++A<5)return;v=pt,A=0;const Et=Ji.raf-Y.raf,Nt=Ji.respaldo-Y.respaldo;Y={...Ji};const vt=`${Math.round(qn)} c/s${Nt>Et?" · SIN cuadros del navegador (respaldo)":""}`;mt.send({type:"estado",escena:j,label:`${G.label()} · ${vt}`})},1e3)}else setInterval(()=>{performance.now()-_t>9e3&&ct.setState("pared · SIN SEÑAL de la salida (¿OBS abierto y la fuente visible?)")},2e3);let wt,Dt=!1;function It(v){if(St)return;const A=v&&v.activa!==!1&&v.carpeta?v.carpeta:null;A&&A!==wt&&Dt&&rt({action:"reanudar",escena:dt()}),wt=A,Dt=!0}function Gt(v=null){let A=v;if(!A){try{A=JSON.parse(sessionStorage.getItem(Uo)||"null"),sessionStorage.removeItem(Uo)}catch{return}if(!A||Date.now()-A.at>12e4||St)return;const j={action:"reanudar",escena:{state:A.state,mode:A.mode,variant:A.variant,artist:A.artist,recording:A.recording}};let pt=0;const Et=()=>mt?.open?rt(j):++pt<40&&dn(Et,250);Et()}const Y=j=>j>=0&&G.artists[j]?.name?.trim();A.state==="artist"&&Y(A.artist)?G.goArtist(A.artist+1):A.state==="title"?G.goTitle():A.state==="flat"?G.goFlatFinal():A.state==="perform"&&((A.mode==="muro"||A.mode==="poema")&&Y(A.artist)&&(G.goArtist(A.artist+1),G.artistAt=0),G.start(A.mode||"poema",{variante:A.variant||null}),A.recording||G.stop()),ct.setState(G.label())}}g_().catch(s=>{console.error(s),document.body.insertAdjacentHTML("beforeend",`<pre style="position:fixed;bottom:8px;left:8px;color:#8c8984;font:12px monospace">${String(s)}</pre>`)});
