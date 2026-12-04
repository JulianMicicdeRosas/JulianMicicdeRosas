(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Ur="8400x690/3175,1775,3450",Nr=new URLSearchParams(location.search).get("formato");let oe=Fr(Nr||Ur);function Fr(a){const t=String(a||""),e=t.match(/(\d{3,5})\s*[x×X*]\s*(\d{3,5})(?:\s*@\s*(\d{1,5}))?/);if(!e)return null;const n=+e[1],i=+e[2],s=Math.min(+(e[3]||0),n-100);let r=null,o=0;const l=t.match(/\/\s*(\*?\d{2,5}(?:\s*,\s*\*?\d{2,5})+)/);if(l){const c=l[1].split(",").map(d=>d.trim()),u=c.map(d=>+d.replace("*","")),h=u.reduce((d,f)=>d+f,0);if(h>0){const d=c.findIndex(g=>g.startsWith("*"));o=d>=0?d:Math.floor((u.length-1)/2);let f=0;r=u.map(g=>{const _={x0:f/h,x1:(f+g)/h,px:g};return f+=g,_})}}return{w:n,h:i,skip:s,walls:r,front:o}}let Bo=[];function Yi(a){let t=[];typeof a=="string"?t=[...a.matchAll(/(\d+(?:\.\d+)?)\s*(?:-|–|a|:|\.\.)\s*(\d+(?:\.\d+)?)/g)].map(n=>({desde:+n[1],hasta:+n[2]})):Array.isArray(a)&&(t=a.map(n=>({desde:+n?.desde,hasta:+n?.hasta}))),t=t.filter(n=>Number.isFinite(n.desde)&&Number.isFinite(n.hasta)&&n.desde!==n.hasta).map(n=>({desde:Math.round(Math.max(0,Math.min(n.desde,n.hasta))),hasta:Math.round(Math.max(n.desde,n.hasta))})).sort((n,i)=>n.desde-i.desde);const e=[];for(const n of t){const i=e[e.length-1];i&&n.desde<=i.hasta?i.hasta=Math.max(i.hasta,n.hasta):e.push({...n})}return e.slice(0,12)}const Rs=()=>oe?oe.w:Math.round(window.innerWidth*(window.devicePixelRatio||1));function Or(){const a=Rs(),t=oe?oe.skip:0,e=Math.max(1,a-t);return Bo.map(n=>({x0:Math.max(0,(n.desde-t)/e),x1:Math.min(1,(n.hasta-t)/e)})).filter(n=>n.x1>n.x0)}function Ih(a){const t=Yi(a);JSON.stringify(t)!==JSON.stringify(Bo)&&(Bo=t,window.dispatchEvent(new Event("resize")))}function Ps(){return!oe||!oe.walls?{walls:[{x0:0,x1:1}],front:0}:{walls:oe.walls,front:oe.front}}function kr(){const a=Ps(),t=Or();if(!t.length)return{walls:a.walls.map((o,l)=>({x0:o.x0,x1:o.x1,wi:l})),front:a.front};const e=.012,n=[];if(a.walls.forEach((o,l)=>{let c=o.x0;for(const u of t)u.x1<=c||u.x0>=o.x1||(u.x0-c>e&&n.push({x0:c,x1:u.x0,wi:l}),c=Math.max(c,u.x1));o.x1-c>e&&n.push({x0:c,x1:o.x1,wi:l})}),!n.length)return a;const i=o=>o.reduce((l,c)=>c.x1-c.x0>l.x1-l.x0?c:l),s=n.filter(o=>o.wi===a.front),r=n.indexOf(i(s.length?s:n));return{walls:n.map(({x0:o,x1:l,wi:c})=>({x0:o,x1:l,wi:c})),front:r}}function Mc(){const{walls:a,front:t}=kr();return a[t]||a[0]}function yc(a){return Nr||a}const sl=()=>!!Nr;function bc(a){const t=Fr(yc(a));return t?(t.w-t.skip)/t.h:window.innerWidth/Math.max(1,window.innerHeight)}function wn(){const a=window.innerWidth,t=window.innerHeight;if(!oe)return{x:0,y:0,w:a,h:t};const e=Math.min(a/oe.w,t/oe.h),n=Math.round(oe.w*e),i=Math.round(oe.h*e),s=Math.round(oe.skip*e);return{x:Math.floor((a-n)/2)+s,y:Math.floor((t-i)/2),w:n-s,h:i}}function Sc(){const a=wn(),t=document.documentElement.style,e=Mc();t.setProperty("--fx",`${a.x}px`),t.setProperty("--fy",`${a.y}px`),t.setProperty("--fw",`${a.w}px`),t.setProperty("--fh",`${a.h}px`),t.setProperty("--wx",`${Math.round(a.w*e.x0)}px`),t.setProperty("--ww",`${Math.round(a.w*(e.x1-e.x0))}px`),Nh(a)}let Pi=null;const Uh=new URLSearchParams(location.search).get("control")==="1";function Nh(a){const t=Or();if(!Pi){if(!t.length||!document.body)return;Pi=document.createElement("div"),Pi.id="franjas",document.body.appendChild(Pi)}Pi.style.cssText=`position:fixed;left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;pointer-events:none;z-index:9;`,Pi.replaceChildren(...t.map(e=>{const n=document.createElement("div"),i=Math.floor(a.w*e.x0),s=Math.ceil(a.w*e.x1);return n.style.cssText=`position:absolute;top:0;height:100%;left:${i}px;width:${s-i}px;background:#000;box-sizing:border-box;${Uh?"border:1px dashed #7a3b3b;":""}`,n}))}function Fh(a){const t=Fr(yc(a));JSON.stringify(t)!==JSON.stringify(oe)&&(oe=t,window.dispatchEvent(new Event("resize")))}function Oh(){return oe?oe.walls?`${oe.w} × ${oe.h} · ${oe.walls.length} paredes (${oe.walls.map((a,t)=>t===oe.front?`frente ${a.px}`:a.px).join(" + ")})`:oe.skip?`${oe.w} × ${oe.h} (se ven ${oe.w-oe.skip} × ${oe.h}, sin los primeros ${oe.skip})`:`${oe.w} × ${oe.h}`:"pantalla completa"}window.addEventListener("resize",Sc);Sc();let Ua=[],ja=!1,Ho=performance.now();const Zi={raf:0,respaldo:0};let wc=performance.now();function Ec(a){a==null?Zi.respaldo++:(Zi.raf++,wc=performance.now()),Ho=performance.now();const t=Ua;Ua=[];for(const e of t)try{e(a??Ho)}catch(n){console.error("[ticker]",n)}}function oi(a){Ua.push(a),ja||(ja=!0,requestAnimationFrame(t=>{ja=!1,Ec(t)}))}const Na=new Map;let kh=1,Qi=null;try{const a=`
    const t = new Map();
    setInterval(() => postMessage(0), 33);
    onmessage = (e) => {
      const { id, ms, rep, cancel } = e.data;
      if (cancel) { clearTimeout(t.get(cancel)); clearInterval(t.get(cancel)); t.delete(cancel); return; }
      t.set(id, (rep ? setInterval : setTimeout)(() => { postMessage(id); if (!rep) t.delete(id); }, ms));
    };`;Qi=new Worker(URL.createObjectURL(new Blob([a],{type:"text/javascript"}))),Qi.onmessage=t=>{if(t.data===0){const n=performance.now();Ua.length&&n-Ho>(n-wc>250?20:100)&&Ec();return}const e=Na.get(t.data);if(e){e.rep||Na.delete(t.data);try{e.cb()}catch(n){console.error("[ticker]",n)}}}}catch{Qi=null}function Tc(a,t,e){if(!Qi)return{native:e?setInterval(a,t):setTimeout(a,t),rep:e};const n=kh++;return Na.set(n,{cb:a,rep:e}),Qi.postMessage({id:n,ms:Math.max(0,+t||0),rep:e}),n}const an=(a,t)=>Tc(a,t,!1),zh=(a,t)=>Tc(a,t,!0);function Ze(a){if(a){if(typeof a=="object"){(a.rep?clearInterval:clearTimeout)(a.native);return}Na.delete(a),Qi?.postMessage({cancel:a})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zr="170",Bh=0,al=1,Hh=2,Ac=1,Gh=2,Fn=3,ui=0,je=1,kn=2,Gn=0,ts=1,Go=2,ol=3,rl=4,Br=5,li=100,Vh=101,Wh=102,$h=103,Xh=104,qh=200,Fs=201,jh=202,Yh=203,Vo=204,Wo=205,Kh=206,Zh=207,Jh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,$o=0,Xo=1,qo=2,as=3,jo=4,Yo=5,Ko=6,Zo=7,Cc=0,au=1,ou=2,Vn=0,Rc=1,Pc=2,Lc=3,Dc=4,ru=5,Ic=6,Uc=7,Nc=300,os=301,rs=302,Jo=303,Qo=304,za=306,tr=1e3,Ti=1001,er=1002,vn=1003,lu=1004,$s=1005,mn=1006,Ya=1007,ci=1008,qn=1009,Fc=1010,Oc=1011,Os=1012,Hr=1013,Ri=1014,Bn=1015,Wn=1016,Gr=1017,Vr=1018,ls=1020,kc=35902,zc=1021,Bc=1022,gn=1023,Hc=1024,Gc=1025,es=1026,cs=1027,Vc=1028,Wr=1029,Wc=1030,$r=1031,Xr=1033,Ma=33776,ya=33777,ba=33778,Sa=33779,nr=35840,ir=35841,sr=35842,ar=35843,or=36196,rr=37492,lr=37496,cr=37808,hr=37809,ur=37810,dr=37811,fr=37812,pr=37813,mr=37814,gr=37815,_r=37816,vr=37817,xr=37818,Mr=37819,yr=37820,br=37821,wa=36492,Sr=36494,wr=36495,$c=36283,Er=36284,Tr=36285,Ar=36286,cu=3200,hu=3201,uu=0,du=1,zn="",rn="srgb",fs="srgb-linear",Ba="linear",ue="srgb",Li=7680,ll=519,fu=512,pu=513,mu=514,Xc=515,gu=516,_u=517,vu=518,xu=519,cl=35044,ns=35048,hl="300 es",Hn=2e3,Fa=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const Us=Math.PI/180,ks=180/Math.PI;function ms(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[a&255]+Ne[a>>8&255]+Ne[a>>16&255]+Ne[a>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function We(a,t,e){return Math.max(t,Math.min(e,a))}function qr(a,t){return(a%t+t)%t}function Mu(a,t,e,n,i){return n+(a-t)*(i-n)/(e-t)}function yu(a,t,e){return a!==t?(e-a)/(t-a):0}function Ns(a,t,e){return(1-e)*a+e*t}function bu(a,t,e,n){return Ns(a,t,1-Math.exp(-e*n))}function Su(a,t=1){return t-Math.abs(qr(a,t*2)-t)}function wu(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Eu(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Tu(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Au(a,t){return a+Math.random()*(t-a)}function Cu(a){return a*(.5-Math.random())}function Ru(a){a!==void 0&&(ul=a);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pu(a){return a*Us}function Lu(a){return a*ks}function Du(a){return(a&a-1)===0&&a!==0}function Iu(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Uu(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Nu(a,t,e,n,i){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),u=r((t+n)/2),h=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":a.set(o*u,l*h,l*d,o*c);break;case"YZY":a.set(l*d,o*u,l*h,o*c);break;case"ZXZ":a.set(l*h,l*d,o*u,o*c);break;case"XZX":a.set(o*u,l*g,l*f,o*c);break;case"YXY":a.set(l*f,o*u,l*g,o*c);break;case"ZYZ":a.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ki(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ge(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const jr={DEG2RAD:Us,RAD2DEG:ks,generateUUID:ms,clamp:We,euclideanModulo:qr,mapLinear:Mu,inverseLerp:yu,lerp:Ns,damp:bu,pingpong:Su,smoothstep:wu,smootherstep:Eu,randInt:Tu,randFloat:Au,randFloatSpread:Cu,seededRandom:Ru,degToRad:Pu,radToDeg:Lu,isPowerOfTwo:Du,ceilPowerOfTwo:Iu,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:Nu,normalize:Ge,denormalize:Ki};class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,i,s,r,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],S=i[4],y=i[7],R=i[2],C=i[5],E=i[8];return s[0]=r*_+o*w+l*R,s[3]=r*m+o*S+l*C,s[6]=r*p+o*y+l*E,s[1]=c*_+u*w+h*R,s[4]=c*m+u*S+h*C,s[7]=c*p+u*y+h*E,s[2]=d*_+f*w+g*R,s[5]=d*m+f*S+g*C,s[8]=d*p+f*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*s*u+n*o*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new qt;function qc(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Oa(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Fu(){const a=Oa("canvas");return a.style.display="block",a}const dl={};function Ls(a){a in dl||(dl[a]=!0,console.warn(a))}function Ou(a,t,e){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ku(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zu(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(a.r=$n(a.r),a.g=$n(a.g),a.b=$n(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(a.r=is(a.r),a.g=is(a.g),a.b=is(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===zn?Ba:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function $n(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function is(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const fl=[.64,.33,.3,.6,.15,.06],pl=[.2126,.7152,.0722],ml=[.3127,.329],gl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[fs]:{primaries:fl,whitePoint:ml,transfer:Ba,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:fl,whitePoint:ml,transfer:ue,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let Di;class Bu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Oa("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=$n(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hu=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Za(i[r].image)):s.push(Za(i[r]))}else s=Za(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Za(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Bu.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;class $e extends ps{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ti,i=Ti,s=mn,r=ci,o=gn,l=qn,c=$e.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ms(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Nc;$e.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,i=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(f+1)/2,R=(p+1)/2,C=(u+d)/4,E=(h+_)/4,b=(g+m)/4;return S>y&&S>R?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=C/n,s=E/n):y>R?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=C/i,s=b/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=b/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vu extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends Vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*_,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),C=Math.atan2(R,p*w);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}const y=o*w;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+_*y,m===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+i*c-s*l,this._y=i*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-i*o,this._w=r*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(t=0,e=0,n=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),u=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=i+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new K,vl=new Bs;class Hs{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,un):un.fromBufferAttribute(s,r),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),qs.subVectors(this.max,Ms),Ii.subVectors(t.a,Ms),Ui.subVectors(t.b,Ms),Ni.subVectors(t.c,Ms),Kn.subVectors(Ui,Ii),Zn.subVectors(Ni,Ui),mi.subVectors(Ii,Ni);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-mi.y,mi.x,0];return!Qa(e,Ii,Ui,Ni,qs)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Ii,Ui,Ni,qs))?!1:(js.crossVectors(Kn,Zn),e=[js.x,js.y,js.z],Qa(e,Ii,Ui,Ni,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new K,new K,new K,new K,new K,new K,new K,new K],un=new K,Xs=new Hs,Ii=new K,Ui=new K,Ni=new K,Kn=new K,Zn=new K,mi=new K,Ms=new K,qs=new K,js=new K,gi=new K;function Qa(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){gi.fromArray(a,s);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),u=n.dot(gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $u=new Hs,ys=new K,to=new K;class Ha{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$u.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(to)),this.expandByPoint(ys.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new K,eo=new K,Ys=new K,Jn=new K,no=new K,Ks=new K,io=new K;class Kc{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){eo.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(eo);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Ys),o=Jn.dot(this.direction),l=-Jn.dot(Ys),c=Jn.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(eo).addScaledVector(Ys,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,s){no.subVectors(e,t),Ks.subVectors(n,t),io.crossVectors(no,Ks);let r=this.direction.dot(io),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Jn.subVectors(this.origin,t);const l=o*this.direction.dot(Ks.crossVectors(Jn,Ks));if(l<0)return null;const c=o*this.direction.dot(no.cross(Jn));if(c<0||l+c>r)return null;const u=-o*Jn.dot(io);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,i,s,r,o,l,c,u,h,d,f,g,_,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,u,h,d,f,g,_,m)}set(t,e,n,i,s,r,o,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),s=1/Fi.setFromMatrixColumn(t,1).length(),r=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=r*u,f=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-r*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*u,e[9]=_-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,qu)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Qn.crossVectors(n,Je),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Qn.crossVectors(n,Je)),Qn.normalize(),Zs.crossVectors(Je,Qn),i[0]=Qn.x,i[4]=Zs.x,i[8]=Je.x,i[1]=Qn.y,i[5]=Zs.y,i[9]=Je.y,i[2]=Qn.z,i[6]=Zs.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],S=n[7],y=n[11],R=n[15],C=i[0],E=i[4],b=i[8],x=i[12],M=i[1],I=i[5],V=i[9],G=i[13],z=i[2],U=i[6],O=i[10],B=i[14],$=i[3],st=i[7],nt=i[11],ct=i[15];return s[0]=r*C+o*M+l*z+c*$,s[4]=r*E+o*I+l*U+c*st,s[8]=r*b+o*V+l*O+c*nt,s[12]=r*x+o*G+l*B+c*ct,s[1]=u*C+h*M+d*z+f*$,s[5]=u*E+h*I+d*U+f*st,s[9]=u*b+h*V+d*O+f*nt,s[13]=u*x+h*G+d*B+f*ct,s[2]=g*C+_*M+m*z+p*$,s[6]=g*E+_*I+m*U+p*st,s[10]=g*b+_*V+m*O+p*nt,s[14]=g*x+_*G+m*B+p*ct,s[3]=w*C+S*M+y*z+R*$,s[7]=w*E+S*I+y*U+R*st,s[11]=w*b+S*V+y*O+R*nt,s[15]=w*x+S*G+y*B+R*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*h-i*c*h-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*u-s*l*u)+m*(+e*c*h-e*o*f-s*r*h+n*r*f+s*o*u-n*c*u)+p*(-i*o*u-e*l*h+e*o*d+i*r*h-n*r*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=h*m*c-_*d*c+_*l*f-o*m*f-h*l*p+o*d*p,S=g*d*c-u*m*c-g*l*f+r*m*f+u*l*p-r*d*p,y=u*_*c-g*h*c+g*o*f-r*_*f-u*o*p+r*h*p,R=g*h*l-u*_*l-g*o*d+r*_*d+u*o*m-r*h*m,C=e*w+n*S+i*y+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return t[0]=w*E,t[1]=(_*d*s-h*m*s-_*i*f+n*m*f+h*i*p-n*d*p)*E,t[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*p+n*l*p)*E,t[3]=(h*l*s-o*d*s-h*i*c+n*d*c+o*i*f-n*l*f)*E,t[4]=S*E,t[5]=(u*m*s-g*d*s+g*i*f-e*m*f-u*i*p+e*d*p)*E,t[6]=(g*l*s-r*m*s-g*i*c+e*m*c+r*i*p-e*l*p)*E,t[7]=(r*d*s-u*l*s+u*i*c-e*d*c-r*i*f+e*l*f)*E,t[8]=y*E,t[9]=(g*h*s-u*_*s-g*n*f+e*_*f+u*n*p-e*h*p)*E,t[10]=(r*_*s-g*o*s+g*n*c-e*_*c-r*n*p+e*o*p)*E,t[11]=(u*o*s-r*h*s-u*n*c+e*h*c+r*n*f-e*o*f)*E,t[12]=R*E,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*m+e*h*m)*E,t[14]=(g*o*i-r*_*i-g*n*l+e*_*l+r*n*m-e*o*m)*E,t[15]=(r*h*i-u*o*i+u*n*l-e*h*l-r*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*r,0,c*l-i*o,u*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,g=s*h,_=r*u,m=r*h,p=o*h,w=l*c,S=l*u,y=l*h,R=n.x,C=n.y,E=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+y)*R,i[2]=(g-S)*R,i[3]=0,i[4]=(f-y)*C,i[5]=(1-(d+p))*C,i[6]=(m+w)*C,i[7]=0,i[8]=(g+S)*E,i[9]=(m-w)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Fi.set(i[0],i[1],i[2]).length();const r=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const c=1/s,u=1/r,h=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=Hn){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===Hn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Fa)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Hn){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(r-s),d=(e+t)*c,f=(n+i)*u;let g,_;if(o===Hn)g=(r+s)*h,_=-2*h;else if(o===Fa)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new K,dn=new Me,Xu=new K(0,0,0),qu=new K(1,1,1),Qn=new K,Zs=new K,Je=new K,xl=new Me,Ml=new Bs;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ju=0;const yl=new K,Oi=new Bs,Ln=new Me,Js=new K,bs=new K,Yu=new K,Ku=new Bs,bl=new K(1,0,0),Sl=new K(0,1,0),wl=new K(0,0,1),El={type:"added"},Zu={type:"removed"},ki={type:"childadded",child:null},so={type:"childremoved",child:null};class Ye extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new K,e=new An,n=new Bs,i=new K(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(bs,Js,this.up):Ln.lookAt(Js,bs,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zu),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ye.DEFAULT_UP=new K(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new K,Dn=new K,ao=new K,In=new K,zi=new K,Bi=new K,Tl=new K,oo=new K,ro=new K,lo=new K,co=new be,ho=new be,uo=new be;class pn{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){fn.subVectors(i,e),Dn.subVectors(n,e),ao.subVectors(t,e);const r=fn.dot(fn),o=fn.dot(Dn),l=fn.dot(ao),c=Dn.dot(Dn),u=Dn.dot(ao),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(r,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(co,s.x),r.addScaledVector(ho,s.y),r.addScaledVector(uo,s.z),r}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),Dn.subVectors(t,e),fn.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,o;zi.subVectors(i,n),Bi.subVectors(s,n),oo.subVectors(t,n);const l=zi.dot(oo),c=Bi.dot(oo);if(l<=0&&c<=0)return e.copy(n);ro.subVectors(t,i);const u=zi.dot(ro),h=Bi.dot(ro);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(zi,r);lo.subVectors(t,s);const f=zi.dot(lo),g=Bi.dot(lo);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Tl.subVectors(s,i),o=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Tl,o);const p=1/(m+_+d);return r=_*p,o=d*p,e.copy(n).addScaledVector(zi,r).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function fo(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=qr(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=fo(r,s,t+1/3),this.g=fo(r,s,t),this.b=fo(r,s,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return se.fromWorkingColorSpace(Fe.copy(this),t),Math.round(We(Fe.r*255,0,255))*65536+Math.round(We(Fe.g*255,0,255))*256+Math.round(We(Fe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,s=Fe.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=rn){se.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Qs);const n=Ns(ti.h,Qs.h,e),i=Ns(ti.s,Qs.s,e),s=Ns(ti.l,Qs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Wt;Wt.NAMES=Jc;let Ju=0;class Gs extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ms(),this.name="",this.blending=ts,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Wo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yr extends Gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new K,ta=new Qt;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}}class Qc extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class th extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xn extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qu=0;const nn=new Me,po=new Ye,Hi=new K,Qe=new Hs,Ss=new Hs,Re=new K;class hn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?th:Qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ha);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Qe.min,Ss.min),Qe.expandByPoint(Re),Re.addVectors(Qe.max,Ss.max),Qe.expandByPoint(Re)):(Qe.expandByPoint(Ss.min),Qe.expandByPoint(Ss.max))}Qe.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Re.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Re.add(Hi)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<n.count;b++)o[b]=new K,l[b]=new K;const c=new K,u=new K,h=new K,d=new Qt,f=new Qt,g=new Qt,_=new K,m=new K;function p(b,x,M){c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,x),g.fromBufferAttribute(s,M),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[b].add(_),o[x].add(_),o[M].add(_),l[b].add(m),l[x].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let b=0,x=w.length;b<x;++b){const M=w[b],I=M.start,V=M.count;for(let G=I,z=I+V;G<z;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const S=new K,y=new K,R=new K,C=new K;function E(b){R.fromBufferAttribute(i,b),C.copy(R);const x=o[b];S.copy(x),S.sub(R.multiplyScalar(R.dot(x))).normalize(),y.crossVectors(C,x);const I=y.dot(l[b])<0?-1:1;r.setXYZW(b,S.x,S.y,S.z,I)}for(let b=0,x=w.length;b<x;++b){const M=w[b],I=M.start,V=M.count;for(let G=I,z=I+V;G<z;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new K,s=new K,r=new K,o=new K,l=new K,c=new K,u=new K,h=new K;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Pe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new Me,_i=new Kc,ea=new Ha,Cl=new K,na=new K,ia=new K,sa=new K,mo=new K,aa=new K,Rl=new K,oa=new K;class _n extends Ye{constructor(t=new hn,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(mo.fromBufferAttribute(h,t),r?aa.addScaledVector(mo,u):aa.addScaledVector(mo.sub(e),u))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),_i.copy(t.ray).recast(t.near),!(ea.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ea,Cl)===null||_i.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Al.copy(s).invert(),_i.copy(t.ray).applyMatrix4(Al),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,R=S;y<R;y+=3){const C=o.getX(y),E=o.getX(y+1),b=o.getX(y+2);i=ra(this,p,t,n,c,u,h,C,E,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=ra(this,r,t,n,c,u,h,w,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,R=S;y<R;y+=3){const C=y,E=y+1,b=y+2;i=ra(this,p,t,n,c,u,h,C,E,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=m,S=m+1,y=m+2;i=ra(this,r,t,n,c,u,h,w,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function td(a,t,e,n,i,s,r,o){let l;if(t.side===je?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===ui,o),l===null)return null;oa.copy(o),oa.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:a}}function ra(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,na),a.getVertexPosition(l,ia),a.getVertexPosition(c,sa);const u=td(a,t,e,n,na,ia,sa,Rl);if(u){const h=new K;pn.getBarycoord(Rl,na,ia,sa,h),i&&(u.uv=pn.getInterpolatedAttribute(i,o,l,c,h,new Qt)),s&&(u.uv1=pn.getInterpolatedAttribute(s,o,l,c,h,new Qt)),r&&(u.normal=pn.getInterpolatedAttribute(r,o,l,c,h,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new K,materialIndex:0};pn.getNormal(na,ia,sa,d.normal),u.face=d,u.barycoord=h}return u}class Vs extends hn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xn(c,3)),this.setAttribute("normal",new Xn(u,3)),this.setAttribute("uv",new Xn(h,2));function g(_,m,p,w,S,y,R,C,E,b,x){const M=y/E,I=R/b,V=y/2,G=R/2,z=C/2,U=E+1,O=b+1;let B=0,$=0;const st=new K;for(let nt=0;nt<O;nt++){const ct=nt*I-G;for(let Rt=0;Rt<U;Rt++){const jt=Rt*M-V;st[_]=jt*w,st[m]=ct*S,st[p]=z,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=C>0?1:-1,u.push(st.x,st.y,st.z),h.push(Rt/E),h.push(1-nt/b),B+=1}}for(let nt=0;nt<b;nt++)for(let ct=0;ct<E;ct++){const Rt=d+ct+U*nt,jt=d+ct+U*(nt+1),N=d+(ct+1)+U*(nt+1),ht=d+(ct+1)+U*nt;l.push(Rt,jt,ht),l.push(jt,N,ht),$+=6}o.addGroup(f,$,x),f+=$,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hs(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(a){const t={};for(let e=0;e<a.length;e++){const n=hs(a[e]);for(const i in n)t[i]=n[i]}return t}function ed(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function eh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const zs={clone:hs,merge:Ve};var nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nh extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new K,Pl=new Qt,Ll=new Qt;class ln extends nh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Ll),e.subVectors(Ll,Pl)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class sd extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Gi,Vi,t,e);i.layers=this.layers,this.add(i);const s=new ln(Gi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new ln(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new ln(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const l=new ln(Gi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new ln(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ih extends $e{constructor(t,e,n,i,s,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:os,super(t,e,n,i,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ad extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ih(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vs(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Gn});s.uniforms.tEquirect.value=e;const r=new _n(i,s),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=mn),new sd(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}const go=new K,od=new K,rd=new qt;class bi{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=go.subVectors(n,e).cross(od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rd.getNormalMatrix(t),i=this.coplanarPoint(go).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Ha,la=new K;class sh{constructor(t=new bi,e=new bi,n=new bi,i=new bi,s=new bi,r=new bi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,i=t.elements,s=i[0],r=i[1],o=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],w=i[13],S=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-f,y-p).normalize(),n[1].setComponents(l+s,d+c,m+f,y+p).normalize(),n[2].setComponents(l+r,d+u,m+g,y+w).normalize(),n[3].setComponents(l-r,d-u,m-g,y-w).normalize(),n[4].setComponents(l-o,d-h,m-_,y-S).normalize(),e===Hn)n[5].setComponents(l+o,d+h,m+_,y+S).normalize();else if(e===Fa)n[5].setComponents(o,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ah(){let a=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function ld(a){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(a.bindBuffer(c,o),h.length===0)a.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];a.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}class Ws extends hn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const w=p*d-r;for(let S=0;S<c;S++){const y=S*h-s;g.push(y,-w,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const S=w+c*p,y=w+c*(p+1),R=w+1+c*(p+1),C=w+1+c*p;f.push(S,y,C),f.push(y,R,C)}this.setIndex(f),this.setAttribute("position",new Xn(g,3)),this.setAttribute("normal",new Xn(_,3)),this.setAttribute("uv",new Xn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.widthSegments,t.heightSegments)}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:vd,begin_vertex:xd,beginnormal_vertex:Md,bsdfs:yd,iridescence_fragment:bd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:kd,colorspace_fragment:zd,colorspace_pars_fragment:Bd,envmap_fragment:Hd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:$d,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:jd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:af,lights_phong_pars_fragment:of,lights_physical_fragment:rf,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:vf,map_particle_pars_fragment:xf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:yf,morphinstance_vertex:bf,morphcolor_vertex:Sf,morphnormal_vertex:wf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:Pf,normal_vertex:Lf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:kf,premultiplied_alpha_fragment:zf,project_vertex:Bf,dithering_fragment:Hf,dithering_pars_fragment:Gf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:jf,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:rp,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:xp,equirect_frag:Mp,linedashed_vert:yp,linedashed_frag:bp,meshbasic_vert:Sp,meshbasic_frag:wp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Ip,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:kp,shadow_vert:zp,shadow_frag:Bp,sprite_vert:Hp,sprite_frag:Gp},bt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ve([bt.common,bt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ve([bt.lights,bt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};En.physical={uniforms:Ve([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const ca={r:0,b:0,g:0},xi=new An,Vp=new Me;function Wp(a,t,e,n,i,s,r){const o=new Wt(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const y=g(w);y===null?p(o,l):y&&y.isColor&&(p(y,1),S=!0);const R=a.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(w,S){const y=g(S);y&&(y.isCubeTexture||y.mapping===za)?(u===void 0&&(u=new _n(new Vs(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:hs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),xi.copy(S.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(xi)),u.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,(h!==y||d!==y.version||f!==a.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=a.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new _n(new Ws(2,2),new Le({name:"BackgroundMaterial",uniforms:hs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=a.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,S){w.getRGB(ca,eh(a)),n.buffers.color.setClear(ca.r,ca.g,ca.b,S,r)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:_,addToRenderList:m}}function $p(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function o(M,I,V,G,z){let U=!1;const O=h(G,V,I);s!==O&&(s=O,c(s.object)),U=f(M,G,V,z),U&&g(M,G,V,z),z!==null&&t.update(z,a.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,y(M,I,V,G),z!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return a.createVertexArray()}function c(M){return a.bindVertexArray(M)}function u(M){return a.deleteVertexArray(M)}function h(M,I,V){const G=V.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let U=z[I.id];U===void 0&&(U={},z[I.id]=U);let O=U[G];return O===void 0&&(O=d(l()),U[G]=O),O}function d(M){const I=[],V=[],G=[];for(let z=0;z<e;z++)I[z]=0,V[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,I,V,G){const z=s.attributes,U=I.attributes;let O=0;const B=V.getAttributes();for(const $ in B)if(B[$].location>=0){const nt=z[$];let ct=U[$];if(ct===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),nt===void 0||nt.attribute!==ct||ct&&nt.data!==ct.data)return!0;O++}return s.attributesNum!==O||s.index!==G}function g(M,I,V,G){const z={},U=I.attributes;let O=0;const B=V.getAttributes();for(const $ in B)if(B[$].location>=0){let nt=U[$];nt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));const ct={};ct.attribute=nt,nt&&nt.data&&(ct.data=nt.data),z[$]=ct,O++}s.attributes=z,s.attributesNum=O,s.index=G}function _(){const M=s.newAttributes;for(let I=0,V=M.length;I<V;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const V=s.newAttributes,G=s.enabledAttributes,z=s.attributeDivisors;V[M]=1,G[M]===0&&(a.enableVertexAttribArray(M),G[M]=1),z[M]!==I&&(a.vertexAttribDivisor(M,I),z[M]=I)}function w(){const M=s.newAttributes,I=s.enabledAttributes;for(let V=0,G=I.length;V<G;V++)I[V]!==M[V]&&(a.disableVertexAttribArray(V),I[V]=0)}function S(M,I,V,G,z,U,O){O===!0?a.vertexAttribIPointer(M,I,V,z,U):a.vertexAttribPointer(M,I,V,G,z,U)}function y(M,I,V,G){_();const z=G.attributes,U=V.getAttributes(),O=I.defaultAttributeValues;for(const B in U){const $=U[B];if($.location>=0){let st=z[B];if(st===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){const nt=st.normalized,ct=st.itemSize,Rt=t.get(st);if(Rt===void 0)continue;const jt=Rt.buffer,N=Rt.type,ht=Rt.bytesPerElement,yt=N===a.INT||N===a.UNSIGNED_INT||st.gpuType===Hr;if(st.isInterleavedBufferAttribute){const _t=st.data,Nt=_t.stride,zt=st.offset;if(_t.isInstancedInterleavedBuffer){for(let $t=0;$t<$.locationSize;$t++)p($.location+$t,_t.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let $t=0;$t<$.locationSize;$t++)m($.location+$t);a.bindBuffer(a.ARRAY_BUFFER,jt);for(let $t=0;$t<$.locationSize;$t++)S($.location+$t,ct/$.locationSize,N,nt,Nt*ht,(zt+ct/$.locationSize*$t)*ht,yt)}else{if(st.isInstancedBufferAttribute){for(let _t=0;_t<$.locationSize;_t++)p($.location+_t,st.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let _t=0;_t<$.locationSize;_t++)m($.location+_t);a.bindBuffer(a.ARRAY_BUFFER,jt);for(let _t=0;_t<$.locationSize;_t++)S($.location+_t,ct/$.locationSize,N,nt,ct*ht,ct/$.locationSize*_t*ht,yt)}}else if(O!==void 0){const nt=O[B];if(nt!==void 0)switch(nt.length){case 2:a.vertexAttrib2fv($.location,nt);break;case 3:a.vertexAttrib3fv($.location,nt);break;case 4:a.vertexAttrib4fv($.location,nt);break;default:a.vertexAttrib1fv($.location,nt)}}}}w()}function R(){b();for(const M in n){const I=n[M];for(const V in I){const G=I[V];for(const z in G)u(G[z].object),delete G[z];delete I[V]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const V in I){const G=I[V];for(const z in G)u(G[z].object),delete G[z];delete I[V]}delete n[M.id]}function E(M){for(const I in n){const V=n[I];if(V[M.id]===void 0)continue;const G=V[M.id];for(const z in G)u(G[z].object),delete G[z];delete V[M.id]}}function b(){x(),r=!0,s!==i&&(s=i,c(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Xp(a,t,e){let n;function i(c){n=c}function s(c,u){a.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(a.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qp(a,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==gn&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const b=E===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bn&&!b)}function l(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),S=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function jp(a){const t=this;let e=null,n=0,i=!1,s=!1;const r=new bi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=a.get(h);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{const w=s?0:n,S=w*4;let y=p.clippingState||null;l.value=y,y=u(g,d,S,f);for(let R=0;R!==S;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=f;S!==_;++S,y+=4)r.copy(h[S]).applyMatrix4(w,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Yp(a){let t=new WeakMap;function e(r,o){return o===Jo?r.mapping=os:o===Qo&&(r.mapping=rs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Jo||o===Qo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new ad(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class oh extends nh{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,Dl=[.125,.215,.35,.446,.526,.582],wi=20,_o=new oh,Il=new Wt;let vo=null,xo=0,Mo=0,yo=!1;const Si=(1+Math.sqrt(5))/2,Wi=1/Si,Ul=[new K(-Si,Wi,0),new K(Si,Wi,0),new K(-Wi,0,Si),new K(Wi,0,Si),new K(0,Si,-Wi),new K(0,Si,Wi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)];class Nl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo,xo,Mo),this._renderer.xr.enabled=yo,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Wn,format:gn,colorSpace:fs,depthBuffer:!1},i=Fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=Zp(s,t,e)}return i}_compileMaterial(t){const e=new _n(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,i){const o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Il),u.toneMapping=Vn,u.autoClear=!1;const f=new Yr({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new _n(new Vs,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Il),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;ha(i,w*S,p>2?S:0,S,S),u.setRenderTarget(i),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===os||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new _n(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,_o)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ul[(i-s-1)%Ul.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new _n(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*wi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let w=0;for(let E=0;E<wi;++E){const b=E/_,x=Math.exp(-b*b/2);p.push(x),E===0?w+=x:E<m&&(w+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const y=this._sizeLods[i],R=3*y*(i>S-Ji?i-S+Ji:0),C=4*(this._cubeSize-y);ha(e,R,C,3*y,2*y),l.setRenderTarget(e),l.render(h,_o)}}function Kp(a){const t=[],e=[],n=[];let i=a;const s=a-Ji+1+Dl.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>a-Ji?l=Dl[r-a+Ji-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),S=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const E=C%3*2/3-1,b=C>2?0:-1,x=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];w.set(x,_*g*C),S.set(d,m*g*C);const M=[C,C,C,C,C,C];y.set(M,p*g*C)}const R=new hn;R.setAttribute("position",new Pe(w,_)),R.setAttribute("uv",new Pe(S,m)),R.setAttribute("faceIndex",new Pe(y,p)),t.push(R),i>Ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fl(a,t,e){const n=new xn(a,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function Zp(a,t,e){const n=new Float32Array(wi),i=new K(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ol(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function kl(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Kr(){return`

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
	`}function Jp(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Jo||l===Qo,u=l===os||l===rs;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Nl(a)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Nl(a)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Qp(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tm(a,t,e,n){const i={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],a.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],a.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let S=0,y=w.length;S<y;S+=3){const R=w[S+0],C=w[S+1],E=w[S+2];d.push(R,C,C,E,E,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const R=S+0,C=S+1,E=S+2;d.push(R,C,C,E,E,R)}}else return;const m=new(qc(d)?th:Qc)(d,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function em(a,t,e){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){a.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nm(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function im(a,t,e){const n=new WeakMap,i=new be;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*C*4*h),b=new Yc(E,R,C,h);b.type=Bn,b.needsUpdate=!0;const x=y*4;for(let I=0;I<h;I++){const V=p[I],G=w[I],z=S[I],U=R*C*4*I;for(let O=0;O<V.count;O++){const B=O*x;g===!0&&(i.fromBufferAttribute(V,O),E[U+B+0]=i.x,E[U+B+1]=i.y,E[U+B+2]=i.z,E[U+B+3]=0),_===!0&&(i.fromBufferAttribute(G,O),E[U+B+4]=i.x,E[U+B+5]=i.y,E[U+B+6]=i.z,E[U+B+7]=0),m===!0&&(i.fromBufferAttribute(z,O),E[U+B+8]=i.x,E[U+B+9]=i.y,E[U+B+10]=i.z,E[U+B+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new Qt(R,C)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function sm(a,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class rh extends $e{constructor(t,e,n,i,s,r,o,l,c,u=es){if(u!==es&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===es&&(n=Ri),n===void 0&&u===cs&&(n=ls),super(null,i,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lh=new $e,zl=new rh(1,1),ch=new Yc,hh=new Wu,uh=new ih,Bl=[],Hl=[],Gl=new Float32Array(16),Vl=new Float32Array(9),Wl=new Float32Array(4);function gs(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let s=Bl[i];if(s===void 0&&(s=new Float32Array(i),Bl[i]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function we(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function Ee(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function Ga(a,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function am(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function om(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;a.uniform2fv(this.addr,t),Ee(e,t)}}function rm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;a.uniform3fv(this.addr,t),Ee(e,t)}}function lm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;a.uniform4fv(this.addr,t),Ee(e,t)}}function cm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Wl.set(n),a.uniformMatrix2fv(this.addr,!1,Wl),Ee(e,n)}}function hm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Vl.set(n),a.uniformMatrix3fv(this.addr,!1,Vl),Ee(e,n)}}function um(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Gl.set(n),a.uniformMatrix4fv(this.addr,!1,Gl),Ee(e,n)}}function dm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function fm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;a.uniform2iv(this.addr,t),Ee(e,t)}}function pm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;a.uniform3iv(this.addr,t),Ee(e,t)}}function mm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;a.uniform4iv(this.addr,t),Ee(e,t)}}function gm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function _m(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;a.uniform2uiv(this.addr,t),Ee(e,t)}}function vm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;a.uniform3uiv(this.addr,t),Ee(e,t)}}function xm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;a.uniform4uiv(this.addr,t),Ee(e,t)}}function Mm(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(zl.compareFunction=Xc,s=zl):s=lh,e.setTexture2D(t||s,i)}function ym(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function bm(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uh,i)}function Sm(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ch,i)}function wm(a){switch(a){case 5126:return am;case 35664:return om;case 35665:return rm;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Em(a,t){a.uniform1fv(this.addr,t)}function Tm(a,t){const e=gs(t,this.size,2);a.uniform2fv(this.addr,e)}function Am(a,t){const e=gs(t,this.size,3);a.uniform3fv(this.addr,e)}function Cm(a,t){const e=gs(t,this.size,4);a.uniform4fv(this.addr,e)}function Rm(a,t){const e=gs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Pm(a,t){const e=gs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Lm(a,t){const e=gs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Dm(a,t){a.uniform1iv(this.addr,t)}function Im(a,t){a.uniform2iv(this.addr,t)}function Um(a,t){a.uniform3iv(this.addr,t)}function Nm(a,t){a.uniform4iv(this.addr,t)}function Fm(a,t){a.uniform1uiv(this.addr,t)}function Om(a,t){a.uniform2uiv(this.addr,t)}function km(a,t){a.uniform3uiv(this.addr,t)}function zm(a,t){a.uniform4uiv(this.addr,t)}function Bm(a,t,e){const n=this.cache,i=t.length,s=Ga(e,i);we(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||lh,s[r])}function Hm(a,t,e){const n=this.cache,i=t.length,s=Ga(e,i);we(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||hh,s[r])}function Gm(a,t,e){const n=this.cache,i=t.length,s=Ga(e,i);we(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||uh,s[r])}function Vm(a,t,e){const n=this.cache,i=t.length,s=Ga(e,i);we(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ch,s[r])}function Wm(a){switch(a){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return km;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function $l(a,t){a.seq.push(t),a.map[t.id]=t}function jm(a,t,e){const n=a.name,i=n.length;for(bo.lastIndex=0;;){const s=bo.exec(n),r=bo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){$l(e,c===void 0?new $m(o,a,t):new Xm(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new qm(o),$l(e,h)),e=h}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);jm(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Xl(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Ym=37297;let Km=0;function Zm(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ql=new qt;function Jm(a){se._getMatrix(ql,se.workingColorSpace,a);const t=`mat3( ${ql.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(a)){case Ba:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function jl(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),i=a.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Zm(a.getShaderSource(t),r)}else return i}function Qm(a,t){const e=Jm(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(a,t){let e;switch(t){case Rc:e="Linear";break;case Pc:e="Reinhard";break;case Lc:e="Cineon";break;case Dc:e="ACESFilmic";break;case Ic:e="AgX";break;case Uc:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new K;function e0(){se.getLuminanceCoefficients(ua);const a=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function i0(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s0(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(t,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ds(a){return a!==""}function Yl(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kl(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(a){return a.replace(a0,r0)}const o0=new Map;function r0(a,t){let e=Zt[t];if(e===void 0){const n=o0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cr(e)}const l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(a){return a.replace(l0,c0)}function c0(a,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Jl(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case os:case rs:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function f0(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function p0(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function m0(a,t,e,n){const i=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=h0(e),c=u0(e),u=d0(e),h=f0(e),d=p0(e),f=n0(e),g=i0(s),_=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),r=Cr(r),r=Yl(r,e),r=Kl(r,e),o=Cr(o),o=Yl(o,e),o=Kl(o,e),r=Zl(r),o=Zl(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+r,y=w+p+o,R=Xl(i,i.VERTEX_SHADER,S),C=Xl(i,i.FRAGMENT_SHADER,y);i.attachShader(_,R),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(I){if(a.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),G=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(C).trim();let U=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,_,R,C);else{const B=jl(i,R,"vertex"),$=jl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+B+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||z==="")&&(O=!1);O&&(I.diagnostics={runnable:U,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(R),i.deleteShader(C),b=new Ea(i,_),x=s0(i,_)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Ym)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let g0=0;class _0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v0(t),e.set(t,n)),n}}class v0{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}}function x0(a,t,e,n,i,s,r){const o=new Zc,l=new _0,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,I,V,G){const z=V.fog,U=G.geometry,O=x.isMeshStandardMaterial?V.environment:null,B=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),$=B&&B.mapping===za?B.image.height:null,st=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=nt!==void 0?nt.length:0;let Rt=0;U.morphAttributes.position!==void 0&&(Rt=1),U.morphAttributes.normal!==void 0&&(Rt=2),U.morphAttributes.color!==void 0&&(Rt=3);let jt,N,ht,yt;if(st){const Yt=En[st];jt=Yt.vertexShader,N=Yt.fragmentShader}else jt=x.vertexShader,N=x.fragmentShader,l.update(x),ht=l.getVertexShaderID(x),yt=l.getFragmentShaderID(x);const _t=a.getRenderTarget(),Nt=a.state.buffers.depth.getReversed(),zt=G.isInstancedMesh===!0,$t=G.isBatchedMesh===!0,ae=!!x.map,Jt=!!x.matcap,L=!!B,k=!!x.aoMap,ee=!!x.lightMap,Ot=!!x.bumpMap,Xt=!!x.normalMap,At=!!x.displacementMap,te=!!x.emissiveMap,Ct=!!x.metalnessMap,D=!!x.roughnessMap,T=x.anisotropy>0,q=x.clearcoat>0,et=x.dispersion>0,ot=x.iridescence>0,tt=x.sheen>0,Lt=x.transmission>0,H=T&&!!x.anisotropyMap,Tt=q&&!!x.clearcoatMap,Et=q&&!!x.clearcoatNormalMap,at=q&&!!x.clearcoatRoughnessMap,lt=ot&&!!x.iridescenceMap,Pt=ot&&!!x.iridescenceThicknessMap,Ut=tt&&!!x.sheenColorMap,vt=tt&&!!x.sheenRoughnessMap,kt=!!x.specularMap,mt=!!x.specularColorMap,rt=!!x.specularIntensityMap,F=Lt&&!!x.transmissionMap,ut=Lt&&!!x.thicknessMap,Q=!!x.gradientMap,it=!!x.alphaMap,dt=x.alphaTest>0,Mt=!!x.alphaHash,Bt=!!x.extensions;let le=Vn;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(le=a.toneMapping);const _e={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:N,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:$t,batchingColor:$t&&G._colorsTexture!==null,instancing:zt,instancingColor:zt&&G.instanceColor!==null,instancingMorph:zt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_t===null?a.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:fs,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:Jt,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:$,aoMap:k,lightMap:ee,bumpMap:Ot,normalMap:Xt,displacementMap:d&&At,emissiveMap:te,normalMapObjectSpace:Xt&&x.normalMapType===du,normalMapTangentSpace:Xt&&x.normalMapType===uu,metalnessMap:Ct,roughnessMap:D,anisotropy:T,anisotropyMap:H,clearcoat:q,clearcoatMap:Tt,clearcoatNormalMap:Et,clearcoatRoughnessMap:at,dispersion:et,iridescence:ot,iridescenceMap:lt,iridescenceThicknessMap:Pt,sheen:tt,sheenColorMap:Ut,sheenRoughnessMap:vt,specularMap:kt,specularColorMap:mt,specularIntensityMap:rt,transmission:Lt,transmissionMap:F,thicknessMap:ut,gradientMap:Q,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:Mt,combine:x.combine,mapUv:ae&&_(x.map.channel),aoMapUv:k&&_(x.aoMap.channel),lightMapUv:ee&&_(x.lightMap.channel),bumpMapUv:Ot&&_(x.bumpMap.channel),normalMapUv:Xt&&_(x.normalMap.channel),displacementMapUv:At&&_(x.displacementMap.channel),emissiveMapUv:te&&_(x.emissiveMap.channel),metalnessMapUv:Ct&&_(x.metalnessMap.channel),roughnessMapUv:D&&_(x.roughnessMap.channel),anisotropyMapUv:H&&_(x.anisotropyMap.channel),clearcoatMapUv:Tt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(x.sheenRoughnessMap.channel),specularMapUv:kt&&_(x.specularMap.channel),specularColorMapUv:mt&&_(x.specularColorMap.channel),specularIntensityMapUv:rt&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:ut&&_(x.thicknessMap.channel),alphaMapUv:it&&_(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Xt||T),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!U.attributes.uv&&(ae||it),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Nt,skinning:G.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:a.shadowMap.enabled&&I.length>0,shadowMapType:a.shadowMap.type,toneMapping:le,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kn,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(w(M,x),S(M,x),M.push(a.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function w(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function S(x,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const M=g[x.type];let I;if(M){const V=En[M];I=zs.clone(V.uniforms)}else I=x.uniforms;return I}function R(x,M){let I;for(let V=0,G=u.length;V<G;V++){const z=u[V];if(z.cacheKey===M){I=z,++I.usedTimes;break}}return I===void 0&&(I=new m0(a,M,x,s),u.push(I)),I}function C(x){if(--x.usedTimes===0){const M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),x.destroy()}}function E(x){l.remove(x)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:E,programs:u,dispose:b}}function M0(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function y0(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Ql(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function tc(){const a=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(h,d,f,g,_,m){let p=a[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},a[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function o(h,d,f,g,_,m){const p=r(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,d,f,g,_,m){const p=r(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||y0),n.length>1&&n.sort(d||Ql),i.length>1&&i.sort(d||Ql)}function u(){for(let h=t,d=a.length;h<d;h++){const f=a[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function b0(){let a=new WeakMap;function t(n,i){const s=a.get(n);let r;return s===void 0?(r=new tc,a.set(n,[r])):i>=s.length?(r=new tc,s.push(r)):r=s[i],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function S0(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Wt};break;case"SpotLight":e={position:new K,direction:new K,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new K,halfWidth:new K,halfHeight:new K};break}return a[t.id]=e,e}}}function w0(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let E0=0;function T0(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function A0(a){const t=new S0,e=w0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);const i=new K,s=new Me,r=new Me;function o(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,S=0,y=0,R=0,C=0,E=0;c.sort(T0);for(let x=0,M=c.length;x<M;x++){const I=c[x],V=I.color,G=I.intensity,z=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=V.r*G,h+=V.g*G,d+=V.b*G;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],G);E++}else if(I.isDirectionalLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,$=e.get(I);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=I.shadow.matrix,w++}n.directional[f]=O,f++}else if(I.isSpotLight){const O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(V).multiplyScalar(G),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[_]=O;const B=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,B.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=B.matrix,I.castShadow){const $=e.get(I);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=U,y++}_++}else if(I.isRectAreaLight){const O=t.get(I);O.color.copy(V).multiplyScalar(G),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const B=I.shadow,$=e.get(I);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=O,g++}else if(I.isHemisphereLight){const O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(G),O.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=O,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==w||b.numPointShadows!==S||b.numSpotShadows!==y||b.numSpotMaps!==R||b.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,b.directionalLength=f,b.pointLength=g,b.spotLength=_,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=w,b.numPointShadows=S,b.numSpotShadows=y,b.numSpotMaps=R,b.numLightProbes=E,n.version=E0++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(S.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function ec(a){const t=new A0(a),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function C0(a){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let o;return r===void 0?(o=new ec(a),t.set(i,[o])):s>=r.length?(o=new ec(a),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class R0 extends Gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class P0 extends Gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function I0(a,t,e){let n=new sh;const i=new Qt,s=new Qt,r=new be,o=new R0({depthPacking:hu}),l=new P0,c={},u=e.maxTextureSize,h={[ui]:je,[je]:ui,[kn]:kn},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _n(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let p=this.type;this.render=function(C,E,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const x=a.getRenderTarget(),M=a.getActiveCubeFace(),I=a.getActiveMipmapLevel(),V=a.state;V.setBlending(Gn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=p!==Fn&&this.type===Fn,z=p===Fn&&this.type!==Fn;for(let U=0,O=C.length;U<O;U++){const B=C[U],$=B.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const st=$.getFrameExtents();if(i.multiply(st),s.copy($.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/st.x),i.x=s.x*st.x,$.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/st.y),i.y=s.y*st.y,$.mapSize.y=s.y)),$.map===null||G===!0||z===!0){const ct=this.type!==Fn?{minFilter:vn,magFilter:vn}:{};$.map!==null&&$.map.dispose(),$.map=new xn(i.x,i.y,ct),$.map.texture.name=B.name+".shadowMap",$.camera.updateProjectionMatrix()}a.setRenderTarget($.map),a.clear();const nt=$.getViewportCount();for(let ct=0;ct<nt;ct++){const Rt=$.getViewport(ct);r.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),V.viewport(r),$.updateMatrices(B,ct),n=$.getFrustum(),y(E,b,$.camera,B,this.type)}$.isPointLightShadow!==!0&&this.type===Fn&&w($,b),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(x,M,I)};function w(C,E){const b=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,a.setRenderTarget(C.mapPass),a.clear(),a.renderBufferDirect(E,null,b,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,a.setRenderTarget(C.map),a.clear(),a.renderBufferDirect(E,null,b,f,_,null)}function S(C,E,b,x){let M=null;const I=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=b.isPointLight===!0?l:o,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const V=M.uuid,G=E.uuid;let z=c[V];z===void 0&&(z={},c[V]=z);let U=z[G];U===void 0&&(U=M.clone(),z[G]=U,E.addEventListener("dispose",R)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,x===Fn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,b.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=a.properties.get(M);V.light=b}return M}function y(C,E,b,x,M){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Fn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const G=t.update(C),z=C.material;if(Array.isArray(z)){const U=G.groups;for(let O=0,B=U.length;O<B;O++){const $=U[O],st=z[$.materialIndex];if(st&&st.visible){const nt=S(C,st,x,M);C.onBeforeShadow(a,C,E,b,G,nt,$),a.renderBufferDirect(b,null,G,nt,C,$),C.onAfterShadow(a,C,E,b,G,nt,$)}}}else if(z.visible){const U=S(C,z,x,M);C.onBeforeShadow(a,C,E,b,G,U,null),a.renderBufferDirect(b,null,G,U,C,null),C.onAfterShadow(a,C,E,b,G,U,null)}}const V=C.children;for(let G=0,z=V.length;G<z;G++)y(V[G],E,b,x,M)}function R(C){C.target.removeEventListener("dispose",R);for(const b in c){const x=c[b],M=C.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const U0={[$o]:Xo,[qo]:Ko,[jo]:Zo,[as]:Yo,[Xo]:$o,[Ko]:qo,[Zo]:jo,[Yo]:as};function N0(a,t){function e(){let F=!1;const ut=new be;let Q=null;const it=new be(0,0,0,0);return{setMask:function(dt){Q!==dt&&!F&&(a.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){F=dt},setClear:function(dt,Mt,Bt,le,_e){_e===!0&&(dt*=le,Mt*=le,Bt*=le),ut.set(dt,Mt,Bt,le),it.equals(ut)===!1&&(a.clearColor(dt,Mt,Bt,le),it.copy(ut))},reset:function(){F=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,Q=null,it=null,dt=null;return{setReversed:function(Mt){if(ut!==Mt){const Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const le=dt;dt=null,this.setClear(le)}ut=Mt},getReversed:function(){return ut},setTest:function(Mt){Mt?_t(a.DEPTH_TEST):Nt(a.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!F&&(a.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(ut&&(Mt=U0[Mt]),it!==Mt){switch(Mt){case $o:a.depthFunc(a.NEVER);break;case Xo:a.depthFunc(a.ALWAYS);break;case qo:a.depthFunc(a.LESS);break;case as:a.depthFunc(a.LEQUAL);break;case jo:a.depthFunc(a.EQUAL);break;case Yo:a.depthFunc(a.GEQUAL);break;case Ko:a.depthFunc(a.GREATER);break;case Zo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}it=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){dt!==Mt&&(ut&&(Mt=1-Mt),a.clearDepth(Mt),dt=Mt)},reset:function(){F=!1,Q=null,it=null,dt=null,ut=!1}}}function i(){let F=!1,ut=null,Q=null,it=null,dt=null,Mt=null,Bt=null,le=null,_e=null;return{setTest:function(Yt){F||(Yt?_t(a.STENCIL_TEST):Nt(a.STENCIL_TEST))},setMask:function(Yt){ut!==Yt&&!F&&(a.stencilMask(Yt),ut=Yt)},setFunc:function(Yt,ve,ze){(Q!==Yt||it!==ve||dt!==ze)&&(a.stencilFunc(Yt,ve,ze),Q=Yt,it=ve,dt=ze)},setOp:function(Yt,ve,ze){(Mt!==Yt||Bt!==ve||le!==ze)&&(a.stencilOp(Yt,ve,ze),Mt=Yt,Bt=ve,le=ze)},setLocked:function(Yt){F=Yt},setClear:function(Yt){_e!==Yt&&(a.clearStencil(Yt),_e=Yt)},reset:function(){F=!1,ut=null,Q=null,it=null,dt=null,Mt=null,Bt=null,le=null,_e=null}}}const s=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,y=null,R=null,C=null,E=new Wt(0,0,0),b=0,x=!1,M=null,I=null,V=null,G=null,z=null;const U=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const $=a.getParameter(a.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),O=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=B>=2);let st=null,nt={};const ct=a.getParameter(a.SCISSOR_BOX),Rt=a.getParameter(a.VIEWPORT),jt=new be().fromArray(ct),N=new be().fromArray(Rt);function ht(F,ut,Q,it){const dt=new Uint8Array(4),Mt=a.createTexture();a.bindTexture(F,Mt),a.texParameteri(F,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(F,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Bt=0;Bt<Q;Bt++)F===a.TEXTURE_3D||F===a.TEXTURE_2D_ARRAY?a.texImage3D(ut,0,a.RGBA,1,1,it,0,a.RGBA,a.UNSIGNED_BYTE,dt):a.texImage2D(ut+Bt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,dt);return Mt}const yt={};yt[a.TEXTURE_2D]=ht(a.TEXTURE_2D,a.TEXTURE_2D,1),yt[a.TEXTURE_CUBE_MAP]=ht(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[a.TEXTURE_2D_ARRAY]=ht(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),yt[a.TEXTURE_3D]=ht(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_t(a.DEPTH_TEST),r.setFunc(as),Ot(!1),Xt(al),_t(a.CULL_FACE),k(Gn);function _t(F){u[F]!==!0&&(a.enable(F),u[F]=!0)}function Nt(F){u[F]!==!1&&(a.disable(F),u[F]=!1)}function zt(F,ut){return h[F]!==ut?(a.bindFramebuffer(F,ut),h[F]=ut,F===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ut),F===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ut),!0):!1}function $t(F,ut){let Q=f,it=!1;if(F){Q=d.get(ut),Q===void 0&&(Q=[],d.set(ut,Q));const dt=F.textures;if(Q.length!==dt.length||Q[0]!==a.COLOR_ATTACHMENT0){for(let Mt=0,Bt=dt.length;Mt<Bt;Mt++)Q[Mt]=a.COLOR_ATTACHMENT0+Mt;Q.length=dt.length,it=!0}}else Q[0]!==a.BACK&&(Q[0]=a.BACK,it=!0);it&&a.drawBuffers(Q)}function ae(F){return g!==F?(a.useProgram(F),g=F,!0):!1}const Jt={[li]:a.FUNC_ADD,[Vh]:a.FUNC_SUBTRACT,[Wh]:a.FUNC_REVERSE_SUBTRACT};Jt[$h]=a.MIN,Jt[Xh]=a.MAX;const L={[qh]:a.ZERO,[Fs]:a.ONE,[jh]:a.SRC_COLOR,[Vo]:a.SRC_ALPHA,[tu]:a.SRC_ALPHA_SATURATE,[Jh]:a.DST_COLOR,[Kh]:a.DST_ALPHA,[Yh]:a.ONE_MINUS_SRC_COLOR,[Wo]:a.ONE_MINUS_SRC_ALPHA,[Qh]:a.ONE_MINUS_DST_COLOR,[Zh]:a.ONE_MINUS_DST_ALPHA,[eu]:a.CONSTANT_COLOR,[nu]:a.ONE_MINUS_CONSTANT_COLOR,[iu]:a.CONSTANT_ALPHA,[su]:a.ONE_MINUS_CONSTANT_ALPHA};function k(F,ut,Q,it,dt,Mt,Bt,le,_e,Yt){if(F===Gn){_===!0&&(Nt(a.BLEND),_=!1);return}if(_===!1&&(_t(a.BLEND),_=!0),F!==Br){if(F!==m||Yt!==x){if((p!==li||y!==li)&&(a.blendEquation(a.FUNC_ADD),p=li,y=li),Yt)switch(F){case ts:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Go:a.blendFunc(a.ONE,a.ONE);break;case ol:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case rl:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Go:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case ol:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case rl:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,S=null,R=null,C=null,E.set(0,0,0),b=0,m=F,x=Yt}return}dt=dt||ut,Mt=Mt||Q,Bt=Bt||it,(ut!==p||dt!==y)&&(a.blendEquationSeparate(Jt[ut],Jt[dt]),p=ut,y=dt),(Q!==w||it!==S||Mt!==R||Bt!==C)&&(a.blendFuncSeparate(L[Q],L[it],L[Mt],L[Bt]),w=Q,S=it,R=Mt,C=Bt),(le.equals(E)===!1||_e!==b)&&(a.blendColor(le.r,le.g,le.b,_e),E.copy(le),b=_e),m=F,x=!1}function ee(F,ut){F.side===kn?Nt(a.CULL_FACE):_t(a.CULL_FACE);let Q=F.side===je;ut&&(Q=!Q),Ot(Q),F.blending===ts&&F.transparent===!1?k(Gn):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(a.SAMPLE_ALPHA_TO_COVERAGE):Nt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){M!==F&&(F?a.frontFace(a.CW):a.frontFace(a.CCW),M=F)}function Xt(F){F!==Bh?(_t(a.CULL_FACE),F!==I&&(F===al?a.cullFace(a.BACK):F===Hh?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Nt(a.CULL_FACE),I=F}function At(F){F!==V&&(O&&a.lineWidth(F),V=F)}function te(F,ut,Q){F?(_t(a.POLYGON_OFFSET_FILL),(G!==ut||z!==Q)&&(a.polygonOffset(ut,Q),G=ut,z=Q)):Nt(a.POLYGON_OFFSET_FILL)}function Ct(F){F?_t(a.SCISSOR_TEST):Nt(a.SCISSOR_TEST)}function D(F){F===void 0&&(F=a.TEXTURE0+U-1),st!==F&&(a.activeTexture(F),st=F)}function T(F,ut,Q){Q===void 0&&(st===null?Q=a.TEXTURE0+U-1:Q=st);let it=nt[Q];it===void 0&&(it={type:void 0,texture:void 0},nt[Q]=it),(it.type!==F||it.texture!==ut)&&(st!==Q&&(a.activeTexture(Q),st=Q),a.bindTexture(F,ut||yt[F]),it.type=F,it.texture=ut)}function q(){const F=nt[st];F!==void 0&&F.type!==void 0&&(a.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{a.compressedTexImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{a.compressedTexImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{a.texSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{a.texSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{a.texStorage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{a.texStorage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{a.texImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{a.texImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){jt.equals(F)===!1&&(a.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function vt(F){N.equals(F)===!1&&(a.viewport(F.x,F.y,F.z,F.w),N.copy(F))}function kt(F,ut){let Q=c.get(ut);Q===void 0&&(Q=new WeakMap,c.set(ut,Q));let it=Q.get(F);it===void 0&&(it=a.getUniformBlockIndex(ut,F.name),Q.set(F,it))}function mt(F,ut){const it=c.get(ut).get(F);l.get(ut)!==it&&(a.uniformBlockBinding(ut,it,F.__bindingPointIndex),l.set(ut,it))}function rt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},st=null,nt={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,y=null,R=null,C=null,E=new Wt(0,0,0),b=0,x=!1,M=null,I=null,V=null,G=null,z=null,jt.set(0,0,a.canvas.width,a.canvas.height),N.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:_t,disable:Nt,bindFramebuffer:zt,drawBuffers:$t,useProgram:ae,setBlending:k,setMaterial:ee,setFlipSided:Ot,setCullFace:Xt,setLineWidth:At,setPolygonOffset:te,setScissorTest:Ct,activeTexture:D,bindTexture:T,unbindTexture:q,compressedTexImage2D:et,compressedTexImage3D:ot,texImage2D:lt,texImage3D:Pt,updateUBOMapping:kt,uniformBlockBinding:mt,texStorage2D:Et,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:H,compressedTexSubImage3D:Tt,scissor:Ut,viewport:vt,reset:rt}}function nc(a,t,e,n){const i=F0(n);switch(e){case zc:return a*t;case Hc:return a*t;case Gc:return a*t*2;case Vc:return a*t/i.components*i.byteLength;case Wr:return a*t/i.components*i.byteLength;case Wc:return a*t*2/i.components*i.byteLength;case $r:return a*t*2/i.components*i.byteLength;case Bc:return a*t*3/i.components*i.byteLength;case gn:return a*t*4/i.components*i.byteLength;case Xr:return a*t*4/i.components*i.byteLength;case Ma:case ya:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ba:case Sa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ir:case ar:return Math.max(a,16)*Math.max(t,8)/4;case nr:case sr:return Math.max(a,8)*Math.max(t,8)/2;case or:case rr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case lr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case cr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case hr:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case ur:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case dr:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case fr:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case pr:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case mr:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case gr:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case _r:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case xr:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case yr:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case br:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case wa:case Sr:case wr:return Math.ceil(a/4)*Math.ceil(t/4)*16;case $c:case Er:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Tr:case Ar:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(a){switch(a){case qn:case Fc:return{byteLength:1,components:1};case Os:case Oc:case Wn:return{byteLength:2,components:1};case Gr:case Vr:return{byteLength:2,components:4};case Ri:case Hr:case Bn:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function O0(a,t,e,n,i,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return f?new OffscreenCanvas(D,T):Oa("canvas")}function _(D,T,q){let et=1;const ot=Ct(D);if((ot.width>q||ot.height>q)&&(et=q/Math.max(ot.width,ot.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const tt=Math.floor(et*ot.width),Lt=Math.floor(et*ot.height);h===void 0&&(h=g(tt,Lt));const H=T?g(tt,Lt):h;return H.width=tt,H.height=Lt,H.getContext("2d").drawImage(D,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Lt+")."),H}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){a.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?a.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function S(D,T,q,et,ot=!1){if(D!==null){if(a[D]!==void 0)return a[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let tt=T;if(T===a.RED&&(q===a.FLOAT&&(tt=a.R32F),q===a.HALF_FLOAT&&(tt=a.R16F),q===a.UNSIGNED_BYTE&&(tt=a.R8)),T===a.RED_INTEGER&&(q===a.UNSIGNED_BYTE&&(tt=a.R8UI),q===a.UNSIGNED_SHORT&&(tt=a.R16UI),q===a.UNSIGNED_INT&&(tt=a.R32UI),q===a.BYTE&&(tt=a.R8I),q===a.SHORT&&(tt=a.R16I),q===a.INT&&(tt=a.R32I)),T===a.RG&&(q===a.FLOAT&&(tt=a.RG32F),q===a.HALF_FLOAT&&(tt=a.RG16F),q===a.UNSIGNED_BYTE&&(tt=a.RG8)),T===a.RG_INTEGER&&(q===a.UNSIGNED_BYTE&&(tt=a.RG8UI),q===a.UNSIGNED_SHORT&&(tt=a.RG16UI),q===a.UNSIGNED_INT&&(tt=a.RG32UI),q===a.BYTE&&(tt=a.RG8I),q===a.SHORT&&(tt=a.RG16I),q===a.INT&&(tt=a.RG32I)),T===a.RGB_INTEGER&&(q===a.UNSIGNED_BYTE&&(tt=a.RGB8UI),q===a.UNSIGNED_SHORT&&(tt=a.RGB16UI),q===a.UNSIGNED_INT&&(tt=a.RGB32UI),q===a.BYTE&&(tt=a.RGB8I),q===a.SHORT&&(tt=a.RGB16I),q===a.INT&&(tt=a.RGB32I)),T===a.RGBA_INTEGER&&(q===a.UNSIGNED_BYTE&&(tt=a.RGBA8UI),q===a.UNSIGNED_SHORT&&(tt=a.RGBA16UI),q===a.UNSIGNED_INT&&(tt=a.RGBA32UI),q===a.BYTE&&(tt=a.RGBA8I),q===a.SHORT&&(tt=a.RGBA16I),q===a.INT&&(tt=a.RGBA32I)),T===a.RGB&&q===a.UNSIGNED_INT_5_9_9_9_REV&&(tt=a.RGB9_E5),T===a.RGBA){const Lt=ot?Ba:se.getTransfer(et);q===a.FLOAT&&(tt=a.RGBA32F),q===a.HALF_FLOAT&&(tt=a.RGBA16F),q===a.UNSIGNED_BYTE&&(tt=Lt===ue?a.SRGB8_ALPHA8:a.RGBA8),q===a.UNSIGNED_SHORT_4_4_4_4&&(tt=a.RGBA4),q===a.UNSIGNED_SHORT_5_5_5_1&&(tt=a.RGB5_A1)}return(tt===a.R16F||tt===a.R32F||tt===a.RG16F||tt===a.RG32F||tt===a.RGBA16F||tt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(D,T){let q;return D?T===null||T===Ri||T===ls?q=a.DEPTH24_STENCIL8:T===Bn?q=a.DEPTH32F_STENCIL8:T===Os&&(q=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ri||T===ls?q=a.DEPTH_COMPONENT24:T===Bn?q=a.DEPTH_COMPONENT32F:T===Os&&(q=a.DEPTH_COMPONENT16),q}function R(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==vn&&D.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function C(D){const T=D.target;T.removeEventListener("dispose",C),b(T),T.isVideoTexture&&u.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),M(T)}function b(D){const T=n.get(D);if(T.__webglInit===void 0)return;const q=D.source,et=d.get(q);if(et){const ot=et[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&x(D),Object.keys(et).length===0&&d.delete(q)}n.remove(D)}function x(D){const T=n.get(D);a.deleteTexture(T.__webglTexture);const q=D.source,et=d.get(q);delete et[T.__cacheKey],r.memory.textures--}function M(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ot=0;ot<T.__webglFramebuffer[et].length;ot++)a.deleteFramebuffer(T.__webglFramebuffer[et][ot]);else a.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)a.deleteFramebuffer(T.__webglFramebuffer[et]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=D.textures;for(let et=0,ot=q.length;et<ot;et++){const tt=n.get(q[et]);tt.__webglTexture&&(a.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(q[et])}n.remove(D)}let I=0;function V(){I=0}function G(){const D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function z(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function U(D,T){const q=n.get(D);if(D.isVideoTexture&&At(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(q,D,T);return}}e.bindTexture(a.TEXTURE_2D,q.__webglTexture,a.TEXTURE0+T)}function O(D,T){const q=n.get(D);if(D.version>0&&q.__version!==D.version){N(q,D,T);return}e.bindTexture(a.TEXTURE_2D_ARRAY,q.__webglTexture,a.TEXTURE0+T)}function B(D,T){const q=n.get(D);if(D.version>0&&q.__version!==D.version){N(q,D,T);return}e.bindTexture(a.TEXTURE_3D,q.__webglTexture,a.TEXTURE0+T)}function $(D,T){const q=n.get(D);if(D.version>0&&q.__version!==D.version){ht(q,D,T);return}e.bindTexture(a.TEXTURE_CUBE_MAP,q.__webglTexture,a.TEXTURE0+T)}const st={[tr]:a.REPEAT,[Ti]:a.CLAMP_TO_EDGE,[er]:a.MIRRORED_REPEAT},nt={[vn]:a.NEAREST,[lu]:a.NEAREST_MIPMAP_NEAREST,[$s]:a.NEAREST_MIPMAP_LINEAR,[mn]:a.LINEAR,[Ya]:a.LINEAR_MIPMAP_NEAREST,[ci]:a.LINEAR_MIPMAP_LINEAR},ct={[fu]:a.NEVER,[xu]:a.ALWAYS,[pu]:a.LESS,[Xc]:a.LEQUAL,[mu]:a.EQUAL,[vu]:a.GEQUAL,[gu]:a.GREATER,[_u]:a.NOTEQUAL};function Rt(D,T){if(T.type===Bn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===Ya||T.magFilter===$s||T.magFilter===ci||T.minFilter===mn||T.minFilter===Ya||T.minFilter===$s||T.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(D,a.TEXTURE_WRAP_S,st[T.wrapS]),a.texParameteri(D,a.TEXTURE_WRAP_T,st[T.wrapT]),(D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY)&&a.texParameteri(D,a.TEXTURE_WRAP_R,st[T.wrapR]),a.texParameteri(D,a.TEXTURE_MAG_FILTER,nt[T.magFilter]),a.texParameteri(D,a.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(a.texParameteri(D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(D,a.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==$s&&T.minFilter!==ci||T.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");a.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function jt(D,T){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",C));const et=T.source;let ot=d.get(et);ot===void 0&&(ot={},d.set(et,ot));const tt=z(T);if(tt!==D.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,q=!0),ot[tt].usedTimes++;const Lt=ot[D.__cacheKey];Lt!==void 0&&(ot[D.__cacheKey].usedTimes--,Lt.usedTimes===0&&x(T)),D.__cacheKey=tt,D.__webglTexture=ot[tt].texture}return q}function N(D,T,q){let et=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=a.TEXTURE_3D);const ot=jt(D,T),tt=T.source;e.bindTexture(et,D.__webglTexture,a.TEXTURE0+q);const Lt=n.get(tt);if(tt.version!==Lt.__version||ot===!0){e.activeTexture(a.TEXTURE0+q);const H=se.getPrimaries(se.workingColorSpace),Tt=T.colorSpace===zn?null:se.getPrimaries(T.colorSpace),Et=T.colorSpace===zn||H===Tt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=_(T.image,!1,i.maxTextureSize);at=te(T,at);const lt=s.convert(T.format,T.colorSpace),Pt=s.convert(T.type);let Ut=S(T.internalFormat,lt,Pt,T.colorSpace,T.isVideoTexture);Rt(et,T);let vt;const kt=T.mipmaps,mt=T.isVideoTexture!==!0,rt=Lt.__version===void 0||ot===!0,F=tt.dataReady,ut=R(T,at);if(T.isDepthTexture)Ut=y(T.format===cs,T.type),rt&&(mt?e.texStorage2D(a.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(a.TEXTURE_2D,0,Ut,at.width,at.height,0,lt,Pt,null));else if(T.isDataTexture)if(kt.length>0){mt&&rt&&e.texStorage2D(a.TEXTURE_2D,ut,Ut,kt[0].width,kt[0].height);for(let Q=0,it=kt.length;Q<it;Q++)vt=kt[Q],mt?F&&e.texSubImage2D(a.TEXTURE_2D,Q,0,0,vt.width,vt.height,lt,Pt,vt.data):e.texImage2D(a.TEXTURE_2D,Q,Ut,vt.width,vt.height,0,lt,Pt,vt.data);T.generateMipmaps=!1}else mt?(rt&&e.texStorage2D(a.TEXTURE_2D,ut,Ut,at.width,at.height),F&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,at.width,at.height,lt,Pt,at.data)):e.texImage2D(a.TEXTURE_2D,0,Ut,at.width,at.height,0,lt,Pt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&rt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ut,Ut,kt[0].width,kt[0].height,at.depth);for(let Q=0,it=kt.length;Q<it;Q++)if(vt=kt[Q],T.format!==gn)if(lt!==null)if(mt){if(F)if(T.layerUpdates.size>0){const dt=nc(vt.width,vt.height,T.format,T.type);for(const Mt of T.layerUpdates){const Bt=vt.data.subarray(Mt*dt/vt.data.BYTES_PER_ELEMENT,(Mt+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Q,0,0,Mt,vt.width,vt.height,1,lt,Bt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Q,0,0,0,vt.width,vt.height,at.depth,lt,vt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Q,Ut,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?F&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,Q,0,0,0,vt.width,vt.height,at.depth,lt,Pt,vt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,Q,Ut,vt.width,vt.height,at.depth,0,lt,Pt,vt.data)}else{mt&&rt&&e.texStorage2D(a.TEXTURE_2D,ut,Ut,kt[0].width,kt[0].height);for(let Q=0,it=kt.length;Q<it;Q++)vt=kt[Q],T.format!==gn?lt!==null?mt?F&&e.compressedTexSubImage2D(a.TEXTURE_2D,Q,0,0,vt.width,vt.height,lt,vt.data):e.compressedTexImage2D(a.TEXTURE_2D,Q,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?F&&e.texSubImage2D(a.TEXTURE_2D,Q,0,0,vt.width,vt.height,lt,Pt,vt.data):e.texImage2D(a.TEXTURE_2D,Q,Ut,vt.width,vt.height,0,lt,Pt,vt.data)}else if(T.isDataArrayTexture)if(mt){if(rt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ut,Ut,at.width,at.height,at.depth),F)if(T.layerUpdates.size>0){const Q=nc(at.width,at.height,T.format,T.type);for(const it of T.layerUpdates){const dt=at.data.subarray(it*Q/at.data.BYTES_PER_ELEMENT,(it+1)*Q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,it,at.width,at.height,1,lt,Pt,dt)}T.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,lt,Pt,at.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,lt,Pt,at.data);else if(T.isData3DTexture)mt?(rt&&e.texStorage3D(a.TEXTURE_3D,ut,Ut,at.width,at.height,at.depth),F&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,lt,Pt,at.data)):e.texImage3D(a.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,lt,Pt,at.data);else if(T.isFramebufferTexture){if(rt)if(mt)e.texStorage2D(a.TEXTURE_2D,ut,Ut,at.width,at.height);else{let Q=at.width,it=at.height;for(let dt=0;dt<ut;dt++)e.texImage2D(a.TEXTURE_2D,dt,Ut,Q,it,0,lt,Pt,null),Q>>=1,it>>=1}}else if(kt.length>0){if(mt&&rt){const Q=Ct(kt[0]);e.texStorage2D(a.TEXTURE_2D,ut,Ut,Q.width,Q.height)}for(let Q=0,it=kt.length;Q<it;Q++)vt=kt[Q],mt?F&&e.texSubImage2D(a.TEXTURE_2D,Q,0,0,lt,Pt,vt):e.texImage2D(a.TEXTURE_2D,Q,Ut,lt,Pt,vt);T.generateMipmaps=!1}else if(mt){if(rt){const Q=Ct(at);e.texStorage2D(a.TEXTURE_2D,ut,Ut,Q.width,Q.height)}F&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,lt,Pt,at)}else e.texImage2D(a.TEXTURE_2D,0,Ut,lt,Pt,at);m(T)&&p(et),Lt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ht(D,T,q){if(T.image.length!==6)return;const et=jt(D,T),ot=T.source;e.bindTexture(a.TEXTURE_CUBE_MAP,D.__webglTexture,a.TEXTURE0+q);const tt=n.get(ot);if(ot.version!==tt.__version||et===!0){e.activeTexture(a.TEXTURE0+q);const Lt=se.getPrimaries(se.workingColorSpace),H=T.colorSpace===zn?null:se.getPrimaries(T.colorSpace),Tt=T.colorSpace===zn||Lt===H?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Et=T.isCompressedTexture||T.image[0].isCompressedTexture,at=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!Et&&!at?lt[it]=_(T.image[it],!0,i.maxCubemapSize):lt[it]=at?T.image[it].image:T.image[it],lt[it]=te(T,lt[it]);const Pt=lt[0],Ut=s.convert(T.format,T.colorSpace),vt=s.convert(T.type),kt=S(T.internalFormat,Ut,vt,T.colorSpace),mt=T.isVideoTexture!==!0,rt=tt.__version===void 0||et===!0,F=ot.dataReady;let ut=R(T,Pt);Rt(a.TEXTURE_CUBE_MAP,T);let Q;if(Et){mt&&rt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,ut,kt,Pt.width,Pt.height);for(let it=0;it<6;it++){Q=lt[it].mipmaps;for(let dt=0;dt<Q.length;dt++){const Mt=Q[dt];T.format!==gn?Ut!==null?mt?F&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,Mt.width,Mt.height,Ut,Mt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?F&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,Mt.width,Mt.height,Ut,vt,Mt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,kt,Mt.width,Mt.height,0,Ut,vt,Mt.data)}}}else{if(Q=T.mipmaps,mt&&rt){Q.length>0&&ut++;const it=Ct(lt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,ut,kt,it.width,it.height)}for(let it=0;it<6;it++)if(at){mt?F&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,Ut,vt,lt[it].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,lt[it].width,lt[it].height,0,Ut,vt,lt[it].data);for(let dt=0;dt<Q.length;dt++){const Bt=Q[dt].image[it].image;mt?F&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,Bt.width,Bt.height,Ut,vt,Bt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,kt,Bt.width,Bt.height,0,Ut,vt,Bt.data)}}else{mt?F&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,vt,lt[it]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,Ut,vt,lt[it]);for(let dt=0;dt<Q.length;dt++){const Mt=Q[dt];mt?F&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,Ut,vt,Mt.image[it]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,kt,Ut,vt,Mt.image[it])}}}m(T)&&p(a.TEXTURE_CUBE_MAP),tt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function yt(D,T,q,et,ot,tt){const Lt=s.convert(q.format,q.colorSpace),H=s.convert(q.type),Tt=S(q.internalFormat,Lt,H,q.colorSpace),Et=n.get(T),at=n.get(q);if(at.__renderTarget=T,!Et.__hasExternalTextures){const lt=Math.max(1,T.width>>tt),Pt=Math.max(1,T.height>>tt);ot===a.TEXTURE_3D||ot===a.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Tt,lt,Pt,T.depth,0,Lt,H,null):e.texImage2D(ot,tt,Tt,lt,Pt,0,Lt,H,null)}e.bindFramebuffer(a.FRAMEBUFFER,D),Xt(T)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,et,ot,at.__webglTexture,0,Ot(T)):(ot===a.TEXTURE_2D||ot>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,et,ot,at.__webglTexture,tt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function _t(D,T,q){if(a.bindRenderbuffer(a.RENDERBUFFER,D),T.depthBuffer){const et=T.depthTexture,ot=et&&et.isDepthTexture?et.type:null,tt=y(T.stencilBuffer,ot),Lt=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,H=Ot(T);Xt(T)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,H,tt,T.width,T.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,H,tt,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,tt,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Lt,a.RENDERBUFFER,D)}else{const et=T.textures;for(let ot=0;ot<et.length;ot++){const tt=et[ot],Lt=s.convert(tt.format,tt.colorSpace),H=s.convert(tt.type),Tt=S(tt.internalFormat,Lt,H,tt.colorSpace),Et=Ot(T);q&&Xt(T)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Et,Tt,T.width,T.height):Xt(T)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Et,Tt,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Tt,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Nt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const ot=et.__webglTexture,tt=Ot(T);if(T.depthTexture.format===es)Xt(T)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ot,0,tt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ot,0);else if(T.depthTexture.format===cs)Xt(T)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ot,0,tt):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function zt(D){const T=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",ot)};et.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=et}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,D)}else if(q){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=a.createRenderbuffer(),_t(T.__webglDepthbuffer[et],D,!1);else{const ot=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[et];a.bindRenderbuffer(a.RENDERBUFFER,tt),a.framebufferRenderbuffer(a.FRAMEBUFFER,ot,a.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),_t(T.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ot),a.framebufferRenderbuffer(a.FRAMEBUFFER,et,a.RENDERBUFFER,ot)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function $t(D,T,q){const et=n.get(D);T!==void 0&&yt(et.__webglFramebuffer,D,D.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),q!==void 0&&zt(D)}function ae(D){const T=D.texture,q=n.get(D),et=n.get(T);D.addEventListener("dispose",E);const ot=D.textures,tt=D.isWebGLCubeRenderTarget===!0,Lt=ot.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=a.createTexture()),et.__version=T.version,r.memory.textures++),tt){q.__webglFramebuffer=[];for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[H]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)q.__webglFramebuffer[H][Tt]=a.createFramebuffer()}else q.__webglFramebuffer[H]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let H=0;H<T.mipmaps.length;H++)q.__webglFramebuffer[H]=a.createFramebuffer()}else q.__webglFramebuffer=a.createFramebuffer();if(Lt)for(let H=0,Tt=ot.length;H<Tt;H++){const Et=n.get(ot[H]);Et.__webglTexture===void 0&&(Et.__webglTexture=a.createTexture(),r.memory.textures++)}if(D.samples>0&&Xt(D)===!1){q.__webglMultisampledFramebuffer=a.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let H=0;H<ot.length;H++){const Tt=ot[H];q.__webglColorRenderbuffer[H]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,q.__webglColorRenderbuffer[H]);const Et=s.convert(Tt.format,Tt.colorSpace),at=s.convert(Tt.type),lt=S(Tt.internalFormat,Et,at,Tt.colorSpace,D.isXRRenderTarget===!0),Pt=Ot(D);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pt,lt,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+H,a.RENDERBUFFER,q.__webglColorRenderbuffer[H])}a.bindRenderbuffer(a.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=a.createRenderbuffer(),_t(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(tt){e.bindTexture(a.TEXTURE_CUBE_MAP,et.__webglTexture),Rt(a.TEXTURE_CUBE_MAP,T);for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)yt(q.__webglFramebuffer[H][Tt],D,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt);else yt(q.__webglFramebuffer[H],D,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);m(T)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let H=0,Tt=ot.length;H<Tt;H++){const Et=ot[H],at=n.get(Et);e.bindTexture(a.TEXTURE_2D,at.__webglTexture),Rt(a.TEXTURE_2D,Et),yt(q.__webglFramebuffer,D,Et,a.COLOR_ATTACHMENT0+H,a.TEXTURE_2D,0),m(Et)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let H=a.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(H,et.__webglTexture),Rt(H,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)yt(q.__webglFramebuffer[Tt],D,T,a.COLOR_ATTACHMENT0,H,Tt);else yt(q.__webglFramebuffer,D,T,a.COLOR_ATTACHMENT0,H,0);m(T)&&p(H),e.unbindTexture()}D.depthBuffer&&zt(D)}function Jt(D){const T=D.textures;for(let q=0,et=T.length;q<et;q++){const ot=T[q];if(m(ot)){const tt=w(D),Lt=n.get(ot).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}const L=[],k=[];function ee(D){if(D.samples>0){if(Xt(D)===!1){const T=D.textures,q=D.width,et=D.height;let ot=a.COLOR_BUFFER_BIT;const tt=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Lt=n.get(D),H=T.length>1;if(H)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Tt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Tt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=a.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=a.STENCIL_BUFFER_BIT)),H){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const Et=n.get(T[Tt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Et,0)}a.blitFramebuffer(0,0,q,et,0,0,q,et,ot,a.NEAREST),l===!0&&(L.length=0,k.length=0,L.push(a.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(L.push(tt),k.push(tt),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),H)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Tt,a.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const Et=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Tt,a.TEXTURE_2D,Et,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function Ot(D){return Math.min(i.maxSamples,D.samples)}function Xt(D){const T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function At(D){const T=r.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function te(D,T){const q=D.colorSpace,et=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==fs&&q!==zn&&(se.getTransfer(q)===ue?(et!==gn||ot!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=$t,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Xt}function k0(a,t){function e(n,i=zn){let s;const r=se.getTransfer(i);if(n===qn)return a.UNSIGNED_BYTE;if(n===Gr)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Vr)return a.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return a.BYTE;if(n===Oc)return a.SHORT;if(n===Os)return a.UNSIGNED_SHORT;if(n===Hr)return a.INT;if(n===Ri)return a.UNSIGNED_INT;if(n===Bn)return a.FLOAT;if(n===Wn)return a.HALF_FLOAT;if(n===zc)return a.ALPHA;if(n===Bc)return a.RGB;if(n===gn)return a.RGBA;if(n===Hc)return a.LUMINANCE;if(n===Gc)return a.LUMINANCE_ALPHA;if(n===es)return a.DEPTH_COMPONENT;if(n===cs)return a.DEPTH_STENCIL;if(n===Vc)return a.RED;if(n===Wr)return a.RED_INTEGER;if(n===Wc)return a.RG;if(n===$r)return a.RG_INTEGER;if(n===Xr)return a.RGBA_INTEGER;if(n===Ma||n===ya||n===ba||n===Sa)if(r===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nr||n===ir||n===sr||n===ar)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ir)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ar)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===or||n===rr||n===lr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===or||n===rr)return r===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cr||n===hr||n===ur||n===dr||n===fr||n===pr||n===mr||n===gr||n===_r||n===vr||n===xr||n===Mr||n===yr||n===br)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ur)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_r)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yr)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===br)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Sr||n===wr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===wa)return r===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Er||n===Tr||n===Ar)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Er)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ar)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}class z0 extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Is extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`;class V0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new $e,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:H0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W0 extends ps{constructor(t,e){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=new V0,m=e.getContextAttributes();let p=null,w=null;const S=[],y=[],R=new Qt;let C=null;const E=new ln;E.viewport=new be;const b=new ln;b.viewport=new be;const x=[E,b],M=new z0;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ht=S[N];return ht===void 0&&(ht=new So,S[N]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(N){let ht=S[N];return ht===void 0&&(ht=new So,S[N]=ht),ht.getGripSpace()},this.getHand=function(N){let ht=S[N];return ht===void 0&&(ht=new So,S[N]=ht),ht.getHandSpace()};function G(N){const ht=y.indexOf(N.inputSource);if(ht===-1)return;const yt=S[ht];yt!==void 0&&(yt.update(N.inputSource,N.frame,c||r),yt.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",U);for(let N=0;N<S.length;N++){const ht=y[N];ht!==null&&(y[N]=null,S[N].disconnect(ht))}I=null,V=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,i=null,w=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new xn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,yt=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?cs:es,yt=m.stencil?ls:Ri);const Nt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new xn(d.textureWidth,d.textureHeight,{format:gn,type:qn,depthTexture:new rh(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(N){for(let ht=0;ht<N.removed.length;ht++){const yt=N.removed[ht],_t=y.indexOf(yt);_t>=0&&(y[_t]=null,S[_t].disconnect(yt))}for(let ht=0;ht<N.added.length;ht++){const yt=N.added[ht];let _t=y.indexOf(yt);if(_t===-1){for(let zt=0;zt<S.length;zt++)if(zt>=y.length){y.push(yt),_t=zt;break}else if(y[zt]===null){y[zt]=yt,_t=zt;break}if(_t===-1)break}const Nt=S[_t];Nt&&Nt.connect(yt)}}const O=new K,B=new K;function $(N,ht,yt){O.setFromMatrixPosition(ht.matrixWorld),B.setFromMatrixPosition(yt.matrixWorld);const _t=O.distanceTo(B),Nt=ht.projectionMatrix.elements,zt=yt.projectionMatrix.elements,$t=Nt[14]/(Nt[10]-1),ae=Nt[14]/(Nt[10]+1),Jt=(Nt[9]+1)/Nt[5],L=(Nt[9]-1)/Nt[5],k=(Nt[8]-1)/Nt[0],ee=(zt[8]+1)/zt[0],Ot=$t*k,Xt=$t*ee,At=_t/(-k+ee),te=At*-k;if(ht.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(te),N.translateZ(At),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Nt[10]===-1)N.projectionMatrix.copy(ht.projectionMatrix),N.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Ct=$t+At,D=ae+At,T=Ot-te,q=Xt+(_t-te),et=Jt*ae/D*Ct,ot=L*ae/D*Ct;N.projectionMatrix.makePerspective(T,q,et,ot,Ct,D),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function st(N,ht){ht===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ht.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let ht=N.near,yt=N.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),M.near=b.near=E.near=ht,M.far=b.far=E.far=yt,(I!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,V=M.far),E.layers.mask=N.layers.mask|2,b.layers.mask=N.layers.mask|4,M.layers.mask=E.layers.mask|b.layers.mask;const _t=N.parent,Nt=M.cameras;st(M,_t);for(let zt=0;zt<Nt.length;zt++)st(Nt[zt],_t);Nt.length===2?$(M,E,b):M.projectionMatrix.copy(E.projectionMatrix),nt(N,M,_t)};function nt(N,ht,yt){yt===null?N.matrix.copy(ht.matrixWorld):(N.matrix.copy(yt.matrixWorld),N.matrix.invert(),N.matrix.multiply(ht.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ht.projectionMatrix),N.projectionMatrixInverse.copy(ht.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ks*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ct=null;function Rt(N,ht){if(u=ht.getViewerPose(c||r),g=ht,u!==null){const yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let _t=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,_t=!0);for(let zt=0;zt<yt.length;zt++){const $t=yt[zt];let ae=null;if(f!==null)ae=f.getViewport($t);else{const L=h.getViewSubImage(d,$t);ae=L.viewport,zt===0&&(t.setRenderTargetTextures(w,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(w))}let Jt=x[zt];Jt===void 0&&(Jt=new ln,Jt.layers.enable(zt),Jt.viewport=new be,x[zt]=Jt),Jt.matrix.fromArray($t.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray($t.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ae.x,ae.y,ae.width,ae.height),zt===0&&(M.matrix.copy(Jt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_t===!0&&M.cameras.push(Jt)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const zt=h.getDepthInformation(yt[0]);zt&&zt.isValid&&zt.texture&&_.init(t,zt,i.renderState)}}for(let yt=0;yt<S.length;yt++){const _t=y[yt],Nt=S[yt];_t!==null&&Nt!==void 0&&Nt.update(_t,ht,c||r)}ct&&ct(N,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const jt=new ah;jt.setAnimationLoop(Rt),this.setAnimationLoop=function(N){ct=N},this.dispose=function(){}}}const Mi=new An,$0=new Me;function X0(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eh(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function q0(a,t,e,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const y=S.program;n.uniformBlockBinding(w,y)}function c(w,S){let y=i[w.id];y===void 0&&(g(w),y=u(w),i[w.id]=y,w.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(w,R);const C=t.render.frame;s[w.id]!==C&&(d(w),s[w.id]=C)}function u(w){const S=h();w.__bindingPointIndex=S;const y=a.createBuffer(),R=w.__size,C=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,R,C),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,S,y),y}function h(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=i[w.id],y=w.uniforms,R=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,S);for(let C=0,E=y.length;C<E;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,M=b.length;x<M;x++){const I=b[x];if(f(I,C,x,R)===!0){const V=I.__offset,G=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let U=0;U<G.length;U++){const O=G[U],B=_(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,a.bufferSubData(a.UNIFORM_BUFFER,V+z,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,z),z+=B.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,V,I.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(w,S,y,R){const C=w.value,E=S+"_"+y;if(R[E]===void 0)return typeof C=="number"||typeof C=="boolean"?R[E]=C:R[E]=C.clone(),!0;{const b=R[E];if(typeof C=="number"||typeof C=="boolean"){if(b!==C)return R[E]=C,!0}else if(b.equals(C)===!1)return b.copy(C),!0}return!1}function g(w){const S=w.uniforms;let y=0;const R=16;for(let E=0,b=S.length;E<b;E++){const x=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,I=x.length;M<I;M++){const V=x[M],G=Array.isArray(V.value)?V.value:[V.value];for(let z=0,U=G.length;z<U;z++){const O=G[z],B=_(O),$=y%R,st=$%B.boundary,nt=$+st;y+=st,nt!==0&&R-nt<B.storage&&(y+=R-nt),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=B.storage}}}const C=y%R;return C>0&&(y+=R-C),w.__size=y,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const w in i)a.deleteBuffer(i[w]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class j0{constructor(t={}){const{canvas:e=Fu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Vn,this.toneMappingExposure=1;const y=this;let R=!1,C=0,E=0,b=null,x=-1,M=null;const I=new be,V=new be;let G=null;const z=new Wt(0);let U=0,O=e.width,B=e.height,$=1,st=null,nt=null;const ct=new be(0,0,O,B),Rt=new be(0,0,O,B);let jt=!1;const N=new sh;let ht=!1,yt=!1;const _t=new Me,Nt=new Me,zt=new K,$t=new be,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function L(){return b===null?$:1}let k=n;function ee(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zr}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){const W="webgl2";if(k=ee(W,A),k===null)throw ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ot,Xt,At,te,Ct,D,T,q,et,ot,tt,Lt,H,Tt,Et,at,lt,Pt,Ut,vt,kt,mt,rt,F;function ut(){Ot=new Qp(k),Ot.init(),mt=new k0(k,Ot),Xt=new qp(k,Ot,t,mt),At=new N0(k,Ot),Xt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),te=new nm(k),Ct=new M0,D=new O0(k,Ot,At,Ct,Xt,mt,te),T=new Yp(y),q=new Jp(y),et=new ld(k),rt=new $p(k,et),ot=new tm(k,et,te,rt),tt=new sm(k,ot,et,te),Ut=new im(k,Xt,D),at=new jp(Ct),Lt=new x0(y,T,q,Ot,Xt,rt,at),H=new X0(y,Ct),Tt=new b0,Et=new C0(Ot),Pt=new Wp(y,T,q,At,tt,f,l),lt=new I0(y,tt,Xt),F=new q0(k,te,Xt,At),vt=new Xp(k,Ot,te),kt=new em(k,Ot,te),te.programs=Lt.programs,y.capabilities=Xt,y.extensions=Ot,y.properties=Ct,y.renderLists=Tt,y.shadowMap=lt,y.state=At,y.info=te}ut();const Q=new W0(y,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(O,B,!1))},this.getSize=function(A){return A.set(O,B)},this.setSize=function(A,W,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,B=W,e.width=Math.floor(A*$),e.height=Math.floor(W*$),Z===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(O*$,B*$).floor()},this.setDrawingBufferSize=function(A,W,Z){O=A,B=W,$=Z,e.width=Math.floor(A*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,W,Z,J){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,W,Z,J),At.viewport(I.copy(ct).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(Rt)},this.setScissor=function(A,W,Z,J){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,W,Z,J),At.scissor(V.copy(Rt).multiplyScalar($).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){At.setScissorTest(jt=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,W=!0,Z=!0){let J=0;if(A){let X=!1;if(b!==null){const ft=b.texture.format;X=ft===Xr||ft===$r||ft===Wr}if(X){const ft=b.texture.type,St=ft===qn||ft===Ri||ft===Os||ft===ls||ft===Gr||ft===Vr,Dt=Pt.getClearColor(),It=Pt.getClearAlpha(),Ht=Dt.r,Gt=Dt.g,v=Dt.b;St?(g[0]=Ht,g[1]=Gt,g[2]=v,g[3]=It,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Ht,_[1]=Gt,_[2]=v,_[3]=It,k.clearBufferiv(k.COLOR,0,_))}else J|=k.COLOR_BUFFER_BIT}W&&(J|=k.DEPTH_BUFFER_BIT),Z&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Tt.dispose(),Et.dispose(),Ct.dispose(),T.dispose(),q.dispose(),tt.dispose(),rt.dispose(),F.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ue),Q.removeEventListener("sessionend",Mn),Be.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=te.autoReset,W=lt.enabled,Z=lt.autoUpdate,J=lt.needsUpdate,X=lt.type;ut(),te.autoReset=A,lt.enabled=W,lt.autoUpdate=Z,lt.needsUpdate=J,lt.type=X}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Bt(A){const W=A.target;W.removeEventListener("dispose",Bt),le(W)}function le(A){_e(A),Ct.remove(A)}function _e(A){const W=Ct.get(A).programs;W!==void 0&&(W.forEach(function(Z){Lt.releaseProgram(Z)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,Z,J,X,ft){W===null&&(W=ae);const St=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Va(A,W,Z,J,X);At.setMaterial(J,St);let It=Z.index,Ht=1;if(J.wireframe===!0){if(It=ot.getWireframeAttribute(Z),It===void 0)return;Ht=2}const Gt=Z.drawRange,v=Z.attributes.position;let P=Gt.start*Ht,Y=(Gt.start+Gt.count)*Ht;ft!==null&&(P=Math.max(P,ft.start*Ht),Y=Math.min(Y,(ft.start+ft.count)*Ht)),It!==null?(P=Math.max(P,0),Y=Math.min(Y,It.count)):v!=null&&(P=Math.max(P,0),Y=Math.min(Y,v.count));const j=Y-P;if(j<0||j===1/0)return;rt.setup(X,J,Dt,Z,It);let wt,pt=vt;if(It!==null&&(wt=et.get(It),pt=kt,pt.setIndex(wt)),X.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*L()),pt.setMode(k.LINES)):pt.setMode(k.TRIANGLES);else if(X.isLine){let gt=J.linewidth;gt===void 0&&(gt=1),At.setLineWidth(gt*L()),X.isLineSegments?pt.setMode(k.LINES):X.isLineLoop?pt.setMode(k.LINE_LOOP):pt.setMode(k.LINE_STRIP)}else X.isPoints?pt.setMode(k.POINTS):X.isSprite&&pt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)pt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const gt=X._multiDrawStarts,re=X._multiDrawCounts,Ft=X._multiDrawCount,xe=It?et.get(It).bytesPerElement:1,Te=Ct.get(J).currentProgram.getUniforms();for(let he=0;he<Ft;he++)Te.setValue(k,"_gl_DrawID",he),pt.render(gt[he]/xe,re[he])}else if(X.isInstancedMesh)pt.renderInstances(P,j,X.count);else if(Z.isInstancedBufferGeometry){const gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,re=Math.min(Z.instanceCount,gt);pt.renderInstances(P,j,re)}else pt.render(P,j)};function Yt(A,W,Z){A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,en(A,W,Z),A.side=ui,A.needsUpdate=!0,en(A,W,Z),A.side=kn):en(A,W,Z)}this.compile=function(A,W,Z=null){Z===null&&(Z=A),p=Et.get(Z),p.init(W),S.push(p),Z.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const J=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ft=X.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){const Dt=ft[St];Yt(Dt,Z,X),J.add(Dt)}else Yt(ft,Z,X),J.add(ft)}),S.pop(),p=null,J},this.compileAsync=function(A,W,Z=null){const J=this.compile(A,W,Z);return new Promise(X=>{function ft(){if(J.forEach(function(St){Ct.get(St).currentProgram.isReady()&&J.delete(St)}),J.size===0){X(A);return}setTimeout(ft,10)}Ot.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ve=null;function ze(A){ve&&ve(A)}function Ue(){Be.stop()}function Mn(){Be.start()}const Be=new ah;Be.setAnimationLoop(ze),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(A){ve=A,Q.setAnimationLoop(A),A===null?Be.stop():Be.start()},Q.addEventListener("sessionstart",Ue),Q.addEventListener("sessionend",Mn),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(W),W=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,W,b),p=Et.get(A,S.length),p.init(W),S.push(p),Nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N.setFromProjectionMatrix(Nt),yt=this.localClippingEnabled,ht=at.init(this.clippingPlanes,yt),m=Tt.get(A,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&Ke(ft,W,-1/0,y.sortObjects)}Ke(A,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,nt),Jt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(m,A),this.info.render.frame++,ht===!0&&at.beginShadows();const Z=p.state.shadowsArray;lt.render(Z,A,W),ht===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const ft=W.cameras;if(X.length>0)for(let St=0,Dt=ft.length;St<Dt;St++){const It=ft[St];jn(J,X,A,It)}Jt&&Pt.render(A);for(let St=0,Dt=ft.length;St<Dt;St++){const It=ft[St];Cn(m,A,It,It.viewport)}}else X.length>0&&jn(J,X,A,W),Jt&&Pt.render(A),Cn(m,A,W);b!==null&&(D.updateMultisampleRenderTarget(b),D.updateRenderTargetMipmap(b)),A.isScene===!0&&A.onAfterRender(y,A,W),rt.resetDefaultState(),x=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],ht===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ke(A,W,Z,J){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||N.intersectsSprite(A)){J&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);const St=tt.update(A),Dt=A.material;Dt.visible&&m.push(A,St,Dt,Z,$t.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||N.intersectsObject(A))){const St=tt.update(A),Dt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),$t.copy(St.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Dt)){const It=St.groups;for(let Ht=0,Gt=It.length;Ht<Gt;Ht++){const v=It[Ht],P=Dt[v.materialIndex];P&&P.visible&&m.push(A,St,P,Z,$t.z,v)}}else Dt.visible&&m.push(A,St,Dt,Z,$t.z,null)}}const ft=A.children;for(let St=0,Dt=ft.length;St<Dt;St++)Ke(ft[St],W,Z,J)}function Cn(A,W,Z,J){const X=A.opaque,ft=A.transmissive,St=A.transparent;p.setupLightsView(Z),ht===!0&&at.setGlobalState(y.clippingPlanes,Z),J&&At.viewport(I.copy(J)),X.length>0&&Yn(X,W,Z),ft.length>0&&Yn(ft,W,Z),St.length>0&&Yn(St,W,Z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function jn(A,W,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Wn:qn,minFilter:ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ft=p.state.transmissionRenderTarget[J.id],St=J.viewport||I;ft.setSize(St.z,St.w);const Dt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(z),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&Pt.render(Z);const It=y.toneMapping;y.toneMapping=Vn;const Ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ht===!0&&at.setGlobalState(y.clippingPlanes,J),Yn(A,Z,J),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let v=0,P=W.length;v<P;v++){const Y=W[v],j=Y.object,wt=Y.geometry,pt=Y.material,gt=Y.group;if(pt.side===kn&&j.layers.test(J.layers)){const re=pt.side;pt.side=je,pt.needsUpdate=!0,yn(j,Z,J,wt,pt,gt),pt.side=re,pt.needsUpdate=!0,Gt=!0}}Gt===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}y.setRenderTarget(Dt),y.setClearColor(z,U),Ht!==void 0&&(J.viewport=Ht),y.toneMapping=It}function Yn(A,W,Z){const J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ft=A.length;X<ft;X++){const St=A[X],Dt=St.object,It=St.geometry,Ht=J===null?St.material:J,Gt=St.group;Dt.layers.test(Z.layers)&&yn(Dt,W,Z,It,Ht,Gt)}}function yn(A,W,Z,J,X,ft){A.onBeforeRender(y,W,Z,J,X,ft),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(y,W,Z,J,A,ft),X.transparent===!0&&X.side===kn&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,y.renderBufferDirect(Z,W,J,X,A,ft),X.side=ui,X.needsUpdate=!0,y.renderBufferDirect(Z,W,J,X,A,ft),X.side=kn):y.renderBufferDirect(Z,W,J,X,A,ft),A.onAfterRender(y,W,Z,J,X,ft)}function en(A,W,Z){W.isScene!==!0&&(W=ae);const J=Ct.get(A),X=p.state.lights,ft=p.state.shadowsArray,St=X.state.version,Dt=Lt.getParameters(A,X.state,ft,W,Z),It=Lt.getProgramCacheKey(Dt);let Ht=J.programs;J.environment=A.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Bt),Ht=new Map,J.programs=Ht);let Gt=Ht.get(It);if(Gt!==void 0){if(J.currentProgram===Gt&&J.lightsStateVersion===St)return vs(A,Dt),Gt}else Dt.uniforms=Lt.getUniforms(A),A.onBeforeCompile(Dt,y),Gt=Lt.acquireProgram(Dt,It),Ht.set(It,Gt),J.uniforms=Dt.uniforms;const v=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(v.clippingPlanes=at.uniform),vs(A,Dt),J.needsLights=bn(A),J.lightsStateVersion=St,J.needsLights&&(v.ambientLightColor.value=X.state.ambient,v.lightProbe.value=X.state.probe,v.directionalLights.value=X.state.directional,v.directionalLightShadows.value=X.state.directionalShadow,v.spotLights.value=X.state.spot,v.spotLightShadows.value=X.state.spotShadow,v.rectAreaLights.value=X.state.rectArea,v.ltc_1.value=X.state.rectAreaLTC1,v.ltc_2.value=X.state.rectAreaLTC2,v.pointLights.value=X.state.point,v.pointLightShadows.value=X.state.pointShadow,v.hemisphereLights.value=X.state.hemi,v.directionalShadowMap.value=X.state.directionalShadowMap,v.directionalShadowMatrix.value=X.state.directionalShadowMatrix,v.spotShadowMap.value=X.state.spotShadowMap,v.spotLightMatrix.value=X.state.spotLightMatrix,v.spotLightMap.value=X.state.spotLightMap,v.pointShadowMap.value=X.state.pointShadowMap,v.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Gt,J.uniformsList=null,Gt}function ge(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Ea.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function vs(A,W){const Z=Ct.get(A);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function Va(A,W,Z,J,X){W.isScene!==!0&&(W=ae),D.resetTextureUnits();const ft=W.fog,St=J.isMeshStandardMaterial?W.environment:null,Dt=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:fs,It=(J.isMeshStandardMaterial?q:T).get(J.envMap||St),Ht=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Gt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),v=!!Z.morphAttributes.position,P=!!Z.morphAttributes.normal,Y=!!Z.morphAttributes.color;let j=Vn;J.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(j=y.toneMapping);const wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pt=wt!==void 0?wt.length:0,gt=Ct.get(J),re=p.state.lights;if(ht===!0&&(yt===!0||A!==M)){const Ae=A===M&&J.id===x;at.setState(J,A,Ae)}let Ft=!1;J.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==re.state.version||gt.outputColorSpace!==Dt||X.isBatchedMesh&&gt.batching===!1||!X.isBatchedMesh&&gt.batching===!0||X.isBatchedMesh&&gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&gt.instancing===!1||!X.isInstancedMesh&&gt.instancing===!0||X.isSkinnedMesh&&gt.skinning===!1||!X.isSkinnedMesh&&gt.skinning===!0||X.isInstancedMesh&&gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&gt.instancingMorph===!1&&X.morphTexture!==null||gt.envMap!==It||J.fog===!0&&gt.fog!==ft||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==at.numPlanes||gt.numIntersection!==at.numIntersection)||gt.vertexAlphas!==Ht||gt.vertexTangents!==Gt||gt.morphTargets!==v||gt.morphNormals!==P||gt.morphColors!==Y||gt.toneMapping!==j||gt.morphTargetsCount!==pt)&&(Ft=!0):(Ft=!0,gt.__version=J.version);let xe=gt.currentProgram;Ft===!0&&(xe=en(J,W,X));let Te=!1,he=!1,ce=!1;const Vt=xe.getUniforms(),ne=gt.uniforms;if(At.useProgram(xe.program)&&(Te=!0,he=!0,ce=!0),J.id!==x&&(x=J.id,he=!0),Te||M!==A){At.buffers.depth.getReversed()?(_t.copy(A.projectionMatrix),ku(_t),zu(_t),Vt.setValue(k,"projectionMatrix",_t)):Vt.setValue(k,"projectionMatrix",A.projectionMatrix),Vt.setValue(k,"viewMatrix",A.matrixWorldInverse);const Ce=Vt.map.cameraPosition;Ce!==void 0&&Ce.setValue(k,zt.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&Vt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Vt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,he=!0,ce=!0)}if(X.isSkinnedMesh){Vt.setOptional(k,X,"bindMatrix"),Vt.setOptional(k,X,"bindMatrixInverse");const Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Vt.setValue(k,"boneTexture",Ae.boneTexture,D))}X.isBatchedMesh&&(Vt.setOptional(k,X,"batchingTexture"),Vt.setValue(k,"batchingTexture",X._matricesTexture,D),Vt.setOptional(k,X,"batchingIdTexture"),Vt.setValue(k,"batchingIdTexture",X._indirectTexture,D),Vt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Vt.setValue(k,"batchingColorTexture",X._colorsTexture,D));const pe=Z.morphAttributes;if((pe.position!==void 0||pe.normal!==void 0||pe.color!==void 0)&&Ut.update(X,Z,xe),(he||gt.receiveShadow!==X.receiveShadow)&&(gt.receiveShadow=X.receiveShadow,Vt.setValue(k,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ne.envMap.value=It,ne.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(ne.envMapIntensity.value=W.environmentIntensity),he&&(Vt.setValue(k,"toneMappingExposure",y.toneMappingExposure),gt.needsLights&&di(ne,ce),ft&&J.fog===!0&&H.refreshFogUniforms(ne,ft),H.refreshMaterialUniforms(ne,J,$,B,p.state.transmissionRenderTarget[A.id]),Ea.upload(k,ge(gt),ne,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ea.upload(k,ge(gt),ne,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Vt.setValue(k,"center",X.center),Vt.setValue(k,"modelViewMatrix",X.modelViewMatrix),Vt.setValue(k,"normalMatrix",X.normalMatrix),Vt.setValue(k,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ae=J.uniformsGroups;for(let Ce=0,fe=Ae.length;Ce<fe;Ce++){const fi=Ae[Ce];F.update(fi,xe),F.bind(fi,xe)}}return xe}function di(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function bn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(A,W,Z){Ct.get(A.texture).__webglTexture=W,Ct.get(A.depthTexture).__webglTexture=Z;const J=Ct.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const Z=Ct.get(A);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,Z=0){b=A,C=W,E=Z;let J=!0,X=null,ft=!1,St=!1;if(A){const It=Ct.get(A);if(It.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(k.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(It.__hasExternalTextures)D.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const v=A.depthTexture;if(It.__boundDepthTexture!==v){if(v!==null&&Ct.has(v)&&(A.width!==v.image.width||A.height!==v.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(St=!0);const Gt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?X=Gt[W][Z]:X=Gt[W],ft=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?X=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[Z]:X=Gt,I.copy(A.viewport),V.copy(A.scissor),G=A.scissorTest}else I.copy(ct).multiplyScalar($).floor(),V.copy(Rt).multiplyScalar($).floor(),G=jt;if(At.bindFramebuffer(k.FRAMEBUFFER,X)&&J&&At.drawBuffers(A,X),At.viewport(I),At.scissor(V),At.setScissorTest(G),ft){const It=Ct.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,Z)}else if(St){const It=Ct.get(A.texture),Ht=W||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,Z||0,Ht)}x=-1},this.readRenderTargetPixels=function(A,W,Z,J,X,ft,St){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){At.bindFramebuffer(k.FRAMEBUFFER,Dt);try{const It=A.texture,Ht=It.format,Gt=It.type;if(!Xt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-J&&Z>=0&&Z<=A.height-X&&k.readPixels(W,Z,J,X,mt.convert(Ht),mt.convert(Gt),ft)}finally{const It=b!==null?Ct.get(b).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,W,Z,J,X,ft,St){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){const It=A.texture,Ht=It.format,Gt=It.type;if(!Xt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-J&&Z>=0&&Z<=A.height-X){At.bindFramebuffer(k.FRAMEBUFFER,Dt);const v=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,v),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(W,Z,J,X,mt.convert(Ht),mt.convert(Gt),0);const P=b!==null?Ct.get(b).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,P);const Y=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ou(k,Y,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,v),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.deleteBuffer(v),k.deleteSync(Y),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,Z=0){A.isTexture!==!0&&(Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-Z),X=Math.floor(A.image.width*J),ft=Math.floor(A.image.height*J),St=W!==null?W.x:0,Dt=W!==null?W.y:0;D.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,St,Dt,X,ft),At.unbindTexture()},this.copyTextureToTexture=function(A,W,Z=null,J=null,X=0){A.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,Z=null);let ft,St,Dt,It,Ht,Gt,v,P,Y;const j=A.isCompressedTexture?A.mipmaps[X]:A.image;Z!==null?(ft=Z.max.x-Z.min.x,St=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Ht=Z.min.y,Gt=Z.isBox3?Z.min.z:0):(ft=j.width,St=j.height,Dt=j.depth||1,It=0,Ht=0,Gt=0),J!==null?(v=J.x,P=J.y,Y=J.z):(v=0,P=0,Y=0);const wt=mt.convert(W.format),pt=mt.convert(W.type);let gt;W.isData3DTexture?(D.setTexture3D(W,0),gt=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),gt=k.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),gt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const re=k.getParameter(k.UNPACK_ROW_LENGTH),Ft=k.getParameter(k.UNPACK_IMAGE_HEIGHT),xe=k.getParameter(k.UNPACK_SKIP_PIXELS),Te=k.getParameter(k.UNPACK_SKIP_ROWS),he=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,j.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,j.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,It),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Gt);const ce=A.isDataArrayTexture||A.isData3DTexture,Vt=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const ne=Ct.get(A),pe=Ct.get(W),Ae=Ct.get(ne.__renderTarget),Ce=Ct.get(pe.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,Ae.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let fe=0;fe<Dt;fe++)ce&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,X,Gt+fe),A.isDepthTexture?(Vt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(W).__webglTexture,X,Y+fe),k.blitFramebuffer(It,Ht,ft,St,v,P,ft,St,k.DEPTH_BUFFER_BIT,k.NEAREST)):Vt?k.copyTexSubImage3D(gt,X,v,P,Y+fe,It,Ht,ft,St):k.copyTexSubImage2D(gt,X,v,P,Y+fe,It,Ht,ft,St);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Vt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(gt,X,v,P,Y,ft,St,Dt,wt,pt,j.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(gt,X,v,P,Y,ft,St,Dt,wt,j.data):k.texSubImage3D(gt,X,v,P,Y,ft,St,Dt,wt,pt,j):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,v,P,ft,St,wt,pt,j.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,v,P,j.width,j.height,wt,j.data):k.texSubImage2D(k.TEXTURE_2D,X,v,P,ft,St,wt,pt,j);k.pixelStorei(k.UNPACK_ROW_LENGTH,re),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Te),k.pixelStorei(k.UNPACK_SKIP_IMAGES,he),X===0&&W.generateMipmaps&&k.generateMipmap(gt),At.unbindTexture()},this.copyTextureToTexture3D=function(A,W,Z=null,J=null,X=0){return A.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0),Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,Z,J,X)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),At.unbindTexture()},this.resetState=function(){C=0,E=0,b=null,At.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Y0 extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wo extends Pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class K0 extends Gs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ic=new Me,Rr=new Kc,da=new Ha,fa=new K;class dh extends Ye{constructor(t=new hn,e=new K0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;ic.copy(i).invert(),Rr.copy(t.ray).applyMatrix4(ic);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);fa.fromBufferAttribute(h,m),sc(fa,m,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,_=f;g<_;g++)fa.fromBufferAttribute(h,g),sc(fa,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function sc(a,t,e,n,i,s,r){const o=Rr.distanceSqToPoint(a);if(o<e){const l=new K;Rr.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Z0 extends $e{constructor(t,e,n,i,s,r,o,l,c){super(t,e,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class J0 extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Q0 extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class fh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ac(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ac();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ac(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zr);const Pr={serif:{family:'"Cormorant Garamond", "Bodoni Moda", "Bodoni 72", Georgia, serif',weight:500,em:.72},mono:{family:'"IBM Plex Mono", "JetBrains Mono", Consolas, monospace',weight:400,em:.56},brand:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:500,em:.56},brandText:{family:'"Roboto", "Helvetica Neue", Arial, sans-serif',weight:400,em:.62},bold:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:700,em:.56}},Lr=".,:;!*+=%$&08QgZS2a@#",tg=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúüñÁÉÍÓÚÜÑçÇàèìòù0123456789.,;:¡!¿?«»"'()-—–…·|/*`;class eg{constructor(t,{size:e=2048,cell:n=96}={}){this.size=e,this.cell=n,this.cols=Math.floor(e/n),this.rows=this.cols,this.capacity=this.cols*this.rows,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=e,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.ctx.clearRect(0,0,e,e),this.map=new Map,this.advance=new Float32Array(this.capacity),this.ink=new Float32Array(this.capacity),this.kindOf=[],this.charOf=[],this.next=0,this.dirty=!1,this.texture=new Z0(this.canvas),this.texture.generateMipmaps=!0,this.texture.minFilter=ci,this.texture.magFilter=mn,this.texture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.texture.colorSpace=zn;for(const i of["serif","mono"])for(const s of tg)this.slot(s,i);for(const i of Lr)this.slot(i,"mono");this.fallback={serif:this.slot("·","serif"),mono:this.slot("·","mono")},this.flush()}slot(t,e="serif"){const n=e+t,i=this.map.get(n);if(i!==void 0)return i;if(this.next>=this.capacity)return this.fallback?this.fallback[e]??this.fallback.mono:0;const s=this.next++;return this.kindOf[s]=e,this.charOf[s]=t,this._draw(s,t,e),this.map.set(n,s),this.dirty=!0,s}_draw(t,e,n){const{ctx:i,cell:s}=this,r=Pr[n],o=Math.round(s*r.em),l=t%this.cols*s,c=Math.floor(t/this.cols)*s;i.save(),i.clearRect(l,c,s,s),i.beginPath(),i.rect(l+1,c+1,s-2,s-2),i.clip(),i.font=`${r.weight} ${o}px ${r.family}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillStyle="#ffffff",i.fillText(e,l+s/2,c+s*.7),i.restore();const u=i.getImageData(l,c,s,s).data;let h=0;for(let d=3;d<u.length;d+=4)h+=u[d];this.ink[t]=h/(255*s*s),i.font=`${r.weight} ${o}px ${r.family}`,this.advance[t]=Math.max(.18,i.measureText(e).width/s)}async setBrandFont(t){if(!t)return!1;try{const e=new FontFace("Marca FLAT",`url(${t})`);await e.load(),document.fonts.add(e);for(let n=0;n<this.next;n++)(this.kindOf[n]==="brand"||this.kindOf[n]==="bold")&&this._draw(n,this.charOf[n],this.kindOf[n]);return this.dirty=!0,!0}catch(e){return console.warn("[atlas] no pude cargar la tipografía de marca",e),!1}}adv(t){return this.advance[t]}flush(){this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1)}}async function ng(){if(!document.fonts)return;const a=[`${Pr.serif.weight} 64px "Cormorant Garamond"`,`${Pr.mono.weight} 64px "IBM Plex Mono"`,'500 64px "Geist Mono"','700 64px "Geist Mono"','400 64px "Roboto"'];try{await Promise.race([Promise.all(a.map(t=>document.fonts.load(t,"AaÁñ¿"))),new Promise(t=>setTimeout(t,4e3))])}catch(t){console.warn("[atlas] fuentes no cargadas, uso las del sistema",t)}}const ig=`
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
`,sg=`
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
`,ag={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.055},uAberration:{value:.0022},uGlitch:{value:0},uGlitchSeed:{value:0},uResolution:{value:null}},vertexShader:`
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
  `},xt=512,ph="http://www.w3.org/2000/svg",og=/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/;let Un=null;function rg(){return Un||(Un=document.createElementNS(ph,"svg"),Un.setAttribute("width","512"),Un.setAttribute("height","512"),Un.setAttribute("viewBox","0 0 512 512"),Object.assign(Un.style,{position:"fixed",left:"-10000px",top:"0",visibility:"hidden",pointerEvents:"none"}),document.body.appendChild(Un),Un)}function lg(a){if(typeof a!="string")return!1;const t=a.trim();return t.length<6||t.length>12e3||!og.test(t)||!/^[Mm]/.test(t)?!1:(t.match(/-?\d*\.?\d+(?:[eE][-+]?\d+)?/g)||[]).length>=4}function oc(a,t,e,n){let i=Float32Array.from(a),s=new Float32Array(i.length);const r=1/(2*e+1);for(let o=0;o<n;o++){for(let l=0;l<t;l++){const c=l*t;let u=0;for(let h=-e;h<=e;h++)u+=i[c+Math.min(t-1,Math.max(0,h))];for(let h=0;h<t;h++)s[c+h]=u*r,u+=i[c+Math.min(t-1,h+e+1)]-i[c+Math.max(0,h-e)]}for(let l=0;l<t;l++){let c=0;for(let u=-e;u<=e;u++)c+=s[Math.min(t-1,Math.max(0,u))*t+l];for(let u=0;u<t;u++)i[u*t+l]=c*r,c+=s[Math.min(t-1,u+e+1)*t+l]-s[Math.max(0,u-e)*t+l]}}return i}let Eo=null;function mh(){return Eo||(Eo=typeof OffscreenCanvas<"u"?new OffscreenCanvas(xt,xt):Object.assign(document.createElement("canvas"),{width:xt,height:xt})),Eo}function pa(a,{interiorTarget:t=5e3}={}){const e=(a||[]).filter(s=>s&&lg(s.d)).slice(0,24);if(!e.length)return null;const n=rg(),i=e.map(s=>{const r=document.createElementNS(ph,"path");return r.setAttribute("d",s.d.trim()),n.appendChild(r),r});try{let s=1/0,r=1/0,o=-1/0,l=-1/0;i.forEach((R,C)=>{let E;try{E=R.getBBox()}catch{return}if(!E||!isFinite(E.x)||!isFinite(E.width))return;const b=e[C].op==="stroke"?(e[C].width||12)/2:0;s=Math.min(s,E.x-b),r=Math.min(r,E.y-b),o=Math.max(o,E.x+E.width+b),l=Math.max(l,E.y+E.height+b)});const c=o-s,u=l-r;if(!isFinite(c)||!isFinite(u)||Math.max(c,u)<1)return null;const h=xt*.9/Math.max(c,u),d=xt/2-(s+c/2)*h,f=xt/2-(r+u/2)*h,_=mh().getContext("2d",{willReadFrequently:!0});_.setTransform(1,0,0,1,0,0),_.globalCompositeOperation="source-over",_.clearRect(0,0,xt,xt),_.setTransform(h,0,0,h,d,f),_.fillStyle="#fff",_.strokeStyle="#fff",_.lineCap="round",_.lineJoin="round";for(const R of e){let C;try{C=new Path2D(R.d)}catch{continue}const E=R.op||"fill";_.globalCompositeOperation=E==="cut"?"destination-out":"source-over",E==="stroke"?(_.lineWidth=R.width||12,_.stroke(C)):_.fill(C,"nonzero")}_.globalCompositeOperation="source-over",_.setTransform(1,0,0,1,0,0);const m=_.getImageData(0,0,xt,xt).data,p=new Float32Array(xt*xt);for(let R=0;R<p.length;R++)p[R]=m[R*4+3]/255;const w=[];let y=9e3;for(const R of i){let C=0;try{C=R.getTotalLength()}catch{continue}if(!(C>0)||y<=0)continue;const E=Math.max(2,Math.min(y,Math.ceil(C*h/1.5)));y-=E;let b=[],x=[],M=NaN,I=NaN;const V=()=>{b.length>=4&&w.push(cg(b,x)),b=[],x=[]};for(let G=0;G<=E;G++){const z=R.getPointAtLength(G/E*C),U=z.x*h+d,O=z.y*h+f;b.length&&Math.hypot(U-M,O-I)>7&&V(),b.push(U),x.push(O),M=U,I=O}V()}return Zr(p,{interiorTarget:t,polylines:w})}finally{i.forEach(s=>s.remove())}}function cg(a,t){const e=a.length,n=new Float32Array(e);for(let i=1;i<e;i++)n[i]=n[i-1]+Math.hypot(a[i]-a[i-1],t[i]-t[i-1]);return{xs:Float32Array.from(a),ys:Float32Array.from(t),cum:n,length:n[e-1]}}function hg(a,t,e=0){const{xs:n,ys:i,cum:s}=a;let r=Math.max(0,Math.min(e,s.length-2));for(;r<s.length-2&&s[r+1]<t;)r++;for(;r>0&&s[r]>t;)r--;const o=s[r+1]-s[r]||1,l=Math.min(1,Math.max(0,(t-s[r])/o)),c=n[r]+(n[r+1]-n[r])*l,u=i[r]+(i[r+1]-i[r])*l,h=Math.max(0,r-3),d=Math.min(s.length-1,r+4);return{x:c,y:u,tx:n[d]-n[h],ty:i[d]-i[h],index:r}}function Zr(a,{interiorTarget:t=5e3,polylines:e=[]}={}){const n=xt*xt;let i=0,s=0,r=0;for(let R=0;R<n;R++)a[R]>.5&&(i++,s+=R%xt,r+=R/xt|0);const o=i/n;if(o<.01||o>.88)return null;const l=oc(a,xt,2,2),c=oc(a,xt,11,3),u=[-.48,-.62,.62],h=new Float32Array(n);for(let R=1;R<xt-1;R++)for(let C=1;C<xt-1;C++){const E=R*xt+C;if(a[E]<.5)continue;const b=(c[E+1]-c[E-1])*9,x=(c[E+xt]-c[E-xt])*9,M=1/Math.hypot(b,x,1),I=Math.max(0,(-b*u[0]-x*u[1]+u[2])*M);h[E]=Math.min(1,.12+.5*c[E]*c[E]+.6*Math.pow(I,1.4))}const d=Math.min(18,Math.max(3.2,Math.sqrt(i/Math.max(200,t)))),f=[];let g=0;for(let R=d/2;R<xt;R+=d*.866,g++){const C=g%2?d/2:0;for(let E=C+d/2;E<xt;E+=d){const b=E+(Math.random()-.5)*d*.22,x=R+(Math.random()-.5)*d*.22,M=b|0,I=x|0;if(M<0||I<0||M>=xt||I>=xt)continue;const V=I*xt+M;l[V]>.9&&f.push(b,x,h[V])}}const _=new Int16Array(xt).fill(-1);for(let R=0;R<xt;R++)for(let C=0;C<xt;C++)if(a[C*xt+R]>.5){_[R]=C;break}const m=[];if(!e.length)for(let R=1;R<xt-1;R++)for(let C=1;C<xt-1;C++){const E=R*xt+C;if(a[E]<.5||a[E-1]>=.5&&a[E+1]>=.5&&a[E-xt]>=.5&&a[E+xt]>=.5)continue;const b=l[E+1]-l[E-1],x=l[E+xt]-l[E-xt];m.push(C,R,x,-b)}let p=xt,w=xt,S=0,y=0;for(let R=0;R<xt;R++)for(let C=0;C<xt;C++)a[R*xt+C]>.5&&(C<p&&(p=C),C>S&&(S=C),R<w&&(w=R),R>y&&(y=R));return{res:xt,coverage:o,spacing:d,interior:Float32Array.from(f),polylines:e,edges:Float32Array.from(m),mask:a,lum:h,top:_,centroid:{x:s/i,y:r/i},bbox:{x:p,y:w,w:Math.max(1,S-p),h:Math.max(1,y-w)}}}function gh(){const t=mh().getContext("2d",{willReadFrequently:!0});return t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.clearRect(0,0,xt,xt),t}function ug(a,{interiorTarget:t=4e3,font:e='"Cormorant Garamond", Georgia, serif',weight:n=500,aspect:i=0}={}){let s=String(a||"").split(/\n|\s[-–—]\s/).map(g=>g.trim()).filter(Boolean);if(!s.length)return null;const r=gh(),o=200;if(r.font=`${n} ${o}px ${e}`,i>0&&s.some(g=>g.includes(" "))){const g=(S,y)=>{const R=S.split(/\s+/),C=r.measureText(S).width,E=[];let b="";for(const x of R){const M=b?`${b} ${x}`:x;b&&r.measureText(M).width>C/y&&E.length<y-1?(E.push(b),b=x):b=M}return E.push(b),E},_=s.map(S=>[1,2,3].filter(y=>y<=S.split(/\s+/).length).map(y=>g(S,y)));let m=s,p=0;const w=(S,y)=>{if(S===_.length){const R=Math.max(...y.map(E=>r.measureText(E).width)),C=Math.min(.74/(y.length*1.02*o),.84*i/R);C>p*1.05&&(p=C,m=y);return}for(const R of _[S])w(S+1,y.concat(R))};w(0,[]),s=m}const l=Math.max(...s.map(g=>r.measureText(g).width)),c=1.02,u=Math.min(xt*.92*o/l,xt*.86/(s.length*c));r.font=`${n} ${u}px ${e}`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=r.strokeStyle="#fff",r.lineJoin="round",r.lineWidth=u*.07;const h=xt/2-(s.length-1)*u*c/2;s.forEach((g,_)=>{r.fillText(g,xt/2,h+_*u*c),r.strokeText(g,xt/2,h+_*u*c)});const d=r.getImageData(0,0,xt,xt).data,f=new Float32Array(xt*xt);for(let g=0;g<f.length;g++)f[g]=d[g*4+3]/255;return Zr(f,{interiorTarget:t})}function rc(a,{interiorTarget:t=4e3}={}){const e=a.naturalWidth||a.width,n=a.naturalHeight||a.height;if(!e||!n)return null;const i=gh(),s=xt*.92/Math.max(e,n);i.drawImage(a,(xt-e*s)/2,(xt-n*s)/2,e*s,n*s);const r=i.getImageData(0,0,xt,xt).data,o=new Float32Array(xt*xt),l=Math.ceil((xt-e*s)/2)+1,c=Math.ceil((xt-n*s)/2)+1,u=Math.floor((xt+e*s)/2)-2,h=Math.floor((xt+n*s)/2)-2,d=[[l,c],[u,c],[l,h],[u,h]].map(([g,_])=>(_*xt+g)*4);if(d.some(g=>r[g+3]<128))for(let g=0;g<o.length;g++)o[g]=r[g*4+3]/255;else{const g=[0,1,2].map(_=>d.reduce((m,p)=>m+r[p+_],0)/4);for(let _=0;_<xt;_++)for(let m=0;m<xt;m++){const p=_*xt+m;if(m<l||m>u||_<c||_>h)continue;const w=p*4,S=Math.hypot(r[w]-g[0],r[w+1]-g[1],r[w+2]-g[2]);o[p]=Math.min(1,Math.max(0,(S-28)/60))}}return Zr(o,{interiorTarget:t})}const Oe=0,ws=1,ni=2,yi=3,ye=4,Nn=5,To=9,us=["lluvia_text_rain","enjambre_lozano","vortice_sandison","dispersion_ceniza"],ii=0,Ao=1,$i=2,Xi=3,Es=240,si=90,Ta=Math.PI*2,Co=a=>a-Math.floor(a),Kt=(a,t,e)=>a<t?t:a>e?e:a,ma=(a,t)=>{let e=(a-t)%Ta;return e>Math.PI?e-=Ta:e<-Math.PI&&(e+=Ta),e},ga=new Set("la el los las lo y o u e de del en se un una unos unas al que por con sin su sus mi mis tu tus a es no ni le les me te nos ya muy mas pero como para cuando donde entre sobre hasta desde este esta eso esa ese aqui alli hay fue era son".split(" ")),Sn=a=>a.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zñ0-9]/g,""),Ro={x:0,y:0};function Po(a,t,e,n){const i=a*n,s=t*n,r=i+e*.31,o=s*1.3-e*.23,l=Math.sin(r),c=Math.cos(r),u=Math.sin(o),h=Math.cos(o),d=Math.cos(i*2.1+s*1.7+e*.47),f=Math.sin(i*4.3-s*3.9-e*.61),g=c*h+1.05*d-1.075*f,_=-1.3*l*u+.85*d+.975*f;return Ro.x=_*.5,Ro.y=-g*.5,Ro}class dg{constructor({atlas:t,count:e=12e3,aspect:n=16/9,worldH:i=1e3,idleText:s=""}){this.atlas=t,this.N=e,this.H=i,this.W=i*n,this.time=0;const r=e,o=()=>new Float32Array(r);this.px=o(),this.py=o(),this.pz=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.rot=o(),this.size=o(),this.sizeT=o(),this.alpha=o(),this.alphaT=o(),this.slot=o(),this.tint=o(),this.accent=o(),this.birth=o(),this.seed=o(),this.seed2=o(),this.level=o(),this.tx=o(),this.ty=o(),this.tz=o(),this.trot=o(),this.tsize=o(),this.talpha=o(),this.delay=o(),this.life=o(),this.pslot=o().fill(-1),this.ptint=o(),this.paccent=o(),this.grp=o(),this.rest=o(),this.restY=o(),this.restH=o(),this.restCol=new Int16Array(r),this.state=new Uint8Array(r),this.corpus=(s||"la voz escribe en la oscuridad").trim(),this.corpusChars=0,this.cursorC=0,this.keywords=new Set,this.accentUse=0,this.phys={modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.35,densidad:.6},this.modeW=new Float32Array([1,0,0,0]),this.modeTarget=ii,this.transitionBoost=0,this.floorBase=new Float32Array(Es),this.accum=new Float32Array(Es),this.restingActive=!1,this.shelf=null,this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.rms=0,this.freq=0,this.speaking=!1,this.speakingUntil=0,this.line=null,this.allocCursor=1,this.depth=220,this.onFigure=null,this.onRelease=null,this.cursorEnabled=!0,this.sceneDensity=1,this.title=null,this.words=[],this.wordRects=[],this.wordBufs=new Map,this.wallMode=!0,this.wordsToBackdrop=!1,this.brandAll=!1,this.brandUpper=!1,this.wallRows=34,this.wallUpper=!0,this.wall=null,this.wordSeen=new Set,this.backdrop=null,this.backdropOn=!1,this.backdropHoles=[],this.shape=null,this.bdFill=null,this.bdRows=40,this.edgeAccent=!0,this.wallFx=!1,this.bigWords=[],this.titleFade=null,this.artistWall=!1,this.artistCross=!1,this.sparseMax=12,this.sparseCfg={lineas:"figura",vida:13,tamanos:"media",aparecen:100},this.sparseSent=0,this.gainFondo=1,this.gainPalabras=1,this.gainCosas=1,this.reservedFrac=[],this.sparseKeep=0,this.flowMode=null,this.flow=[],this.sparsePara=0,this.backdropOnlyShape=!1,this.fxVer=0,this.fxNext=0,this.breaking=[],this.wmask=null,this.maskNext=0,this.flowLead=0,this.sparseMode=!1,this.sparse=[],this.sparseFig=null,this.glitchMoves=!0,this.ambientRain=!0,this.gph=new Int32Array(r).fill(-1),this.keepFall=new Uint8Array(r),this.cellOf=new Int32Array(r),this.onTransition=null,this.idleText=(s||"la voz escribe en la oscuridad").trim(),this._buildMesh(),this._seedParticles(),this.resize(n,i)}_buildMesh(){const t=this.N,e=new Ws(1,1),n=new Q0;n.index=e.index,n.setAttribute("position",e.getAttribute("position")),n.setAttribute("uv",e.getAttribute("uv")),this.posRot=new Float32Array(t*4),this.data=new Float32Array(t*4),this.meta=new Float32Array(t*4),this.aPosRot=new wo(this.posRot,4).setUsage(ns),this.aData=new wo(this.data,4).setUsage(ns),this.aMeta=new wo(this.meta,4).setUsage(ns),n.setAttribute("iPosRot",this.aPosRot),n.setAttribute("iData",this.aData),n.setAttribute("iMeta",this.aMeta),n.instanceCount=t,this.uniforms={uAtlas:{value:this.atlas.texture},uCols:{value:this.atlas.cols},uRows:{value:this.atlas.rows},uCell:{value:this.atlas.cell/this.atlas.size},uTime:{value:0},uRms:{value:0},uFreq:{value:0},uFreshness:{value:.85},uGlitch:{value:0},uGlitchSeed:{value:0},uSlots:{value:1},uGlobalAlpha:{value:1},uBase:{value:new Wt("#F4F1EA")},uSecond:{value:new Wt("#8C8984")},uAccent:{value:new Wt("#C9C4BA")}},this.paletteTarget={base:this.uniforms.uBase.value.clone(),second:this.uniforms.uSecond.value.clone(),accent:this.uniforms.uAccent.value.clone()};const i=new Le({uniforms:this.uniforms,vertexShader:ig,fragmentShader:sg,transparent:!0,depthWrite:!1,depthTest:!1,blending:Br,blendEquation:li,blendSrc:Fs,blendDst:Fs});this.mesh=new _n(n,i),this.mesh.frustumCulled=!1,this.metaDirty=!0}_seedParticles(){for(let t=0;t<this.N;t++){const e=Math.random();this.seed[t]=e,this.seed2[t]=Math.random(),this.px[t]=(Math.random()-.5)*this.W,this.py[t]=(Math.random()-.5)*this.H,this.pz[t]=(e-.5)*260,this.size[t]=this.sizeT[t]=this._ambientSize(t),this.birth[t]=-100,this.state[t]=Oe,this.life[t]=Math.random()*8,this._recycleGlyph(t)}this.state[0]=To,this.slot[0]=this.atlas.slot("|","serif"),this.tint[0]=0,this.accent[0]=0}_ambientSize(t){const e=this.seed[t];return this.H*(.013+.017*e*e+(this.seed2[t]>.985?.02:0))}resize(t,e=this.H){this.H=e,this.W=e*t,this.lineSize=Kt(this.H*.05,34,70),this.lineY=-this.lineSize*.5,this._applyWalls(),this.colW=this.W/Es,this.gridCols=Math.ceil(this.W/si)+2,this.gridRows=Math.ceil(this.H/si)+2;const n=this.gridCols*this.gridRows;this.gCount=new Float32Array(n),this.gSx=new Float32Array(n),this.gSy=new Float32Array(n),this.gVx=new Float32Array(n),this.gVy=new Float32Array(n),this._recomputeFloor(),this.line&&this._layoutLine(),this.backdrop&&this._bdClear()}setWalls(t=[{x0:0,x1:1}],e=0,n=[]){const i=JSON.stringify([t,e,n]);i!==this.wallsKey&&(this.wallsKey=i,this.wallFracs=t,this.wallFront=e,this.blockedFracs=n,this._applyWalls(),this.wall&&this._markSeams(this.wall))}_applyWalls(){const t=this.wallFracs&&this.wallFracs.length?this.wallFracs:[{x0:0,x1:1}];this.walls=t.map((s,r)=>({x0:(s.x0-.5)*this.W,x1:(s.x1-.5)*this.W,wi:s.wi??r}));const e=this.walls[this.wallFront||0]||this.walls[0];this.focus={x0:e.x0,x1:e.x1,cx:(e.x0+e.x1)/2,w:e.x1-e.x0},this.blocked=(this.blockedFracs||[]).map(s=>({x0:(s.x0-.5)*this.W,x1:(s.x1-.5)*this.W}));const n=this.W/2-1e-6,i=[...this.walls.slice(1).map(s=>s.x0),...this.blocked.flatMap(s=>[s.x0,s.x1])];this.seams=[...new Set(i.filter(s=>Math.abs(s)<n))].sort((s,r)=>s-r),this.lineMaxW=this.focus.w*.78}_crossesSeam(t,e,n=0){return this.seams.some(i=>t-n<i&&e+n>i)||this.blocked.some(i=>t<i.x1&&e>i.x0)}_blockedEnd(t,e){const n=this.blocked.find(i=>t<i.x1&&e>i.x0);return n?n.x1:null}_markSeams(t){for(let n=0;n<t.occ.length;n++)t.occ[n]===-2&&(t.occ[n]=-1);const e=n=>{if(!(n<0||n>=t.colsN))for(let i=0;i<t.rowsN;i++)t.occ[i*t.colsN+n]===-1&&(t.occ[i*t.colsN+n]=-2)};for(const n of this.seams)e(Math.floor((n-t.x0)/t.cw));for(const n of this.blocked){const i=Math.floor((n.x0-t.x0)/t.cw),s=Math.ceil((n.x1-t.x0)/t.cw);for(let r=Math.max(0,i);r<Math.min(t.colsN,s);r++)e(r)}}setAudio(t,e){this.rms=t,this.freq=e,this.uniforms.uRms.value=t,this.uniforms.uFreq.value=e}setSpeaking(t){this.speaking=t,t?this.speakingUntil=this.time+30:this.speakingUntil=this.time+1.2}setPalette(t={}){const e=(n,i)=>/^#[0-9a-fA-F]{6}$/.test(n||"")?n:i;this.paletteTarget.base.set(e(t.base,"#F4F1EA")),this.paletteTarget.second.set(e(t.secundario,"#8C8984")),this.paletteTarget.accent.set(e(t.acento,"#C9C4BA")),this.accentUse=Kt(+t.uso_acento||0,0,.25)}setPhysics(t={}){const e=this.ambientRain?ii:us.indexOf(t.modo);e>=0&&(this.modeTarget=e);const n=(i,s)=>Number.isFinite(+i)?Kt(+i,0,1):s;this.phys={modo:us[this.modeTarget],intensidad:n(t.intensidad,this.phys.intensidad),velocidad:n(t.velocidad,this.phys.velocidad),turbulencia:n(t.turbulencia,this.phys.turbulencia),densidad:n(t.densidad,this.phys.densidad)}}setKeywords(t=[]){this.keywords=new Set(t.map(Sn).filter(Boolean))}addCorpus(t){const e=(t||"").replace(/\s+/g," ").trim();e&&(this.corpusChars===0&&(this.corpus=""),this.corpus=(this.corpus+"  "+e).slice(-6e3),this.corpusChars+=e.length,this.cursorC=Math.max(0,this.corpus.length-e.length-2))}_nextCorpusChar(){const t=this.corpus,e=Math.max(0,t.length-2400),n=t.length-e;for(let i=0;i<12;i++){const s=t[e+this.cursorC++%n];if(s&&s.trim())return s}return"·"}_recycleGlyph(t){const e=this._nextCorpusChar();this.slot[t]=this.atlas.slot(this._u(e),this._k(this.seed[t]<.64?"serif":"mono")),this.tint[t]=Co(this.seed[t]*7.31)*.85,this.accent[t]=Math.random()<this.accentUse*.22?1:0,this.metaDirty=!0}_k(t){return this.brandAll?t==="serif"?"brandText":"brand":t}_u(t){return this.brandUpper?String(t).toUpperCase():t}_allocParticle(t=!1){const e=this.N;let n=-1,i=-1;for(let s=0;s<900;s++){const r=1+(this.allocCursor+s)%(e-1),o=this.state[r];if(o===Oe){if(t?this.alpha[r]>.15:this.alpha[r]<.12){n=r;break}i<0&&(i=r)}else o===ni&&i<0&&this.time<this.delay[r]&&(i=r)}if(n<0&&(n=i),n<0){let s=-1,r=-1,o=-1;for(let l=0;l<e-1;l++){const c=1+(this.allocCursor+l)%(e-1),u=this.state[c];if(u===Oe){n=c;break}u===Nn?s<0&&this.cellOf[c]>0&&(s=c):u===ni?r<0&&(r=c):o<0&&u!==ws&&u!==To&&u!==yi&&(o=c)}if(n<0&&s>=0){const l=this.backdrop?.cells[this.cellOf[s]-1];l&&l.i===s&&(l.i=-1,l.at=this.time+2),n=s}n<0&&(n=r>=0?r:o)}return n<0?-1:(this.cellOf[n]=0,this.allocCursor=n+1,this._unrest(n),this.state[n]=ws,n)}_newLine(t){return{itemId:t,rows:[[]],text:"",releaseAt:1/0,completed:!1}}typeDelta(t,e,{stagger:n=0,level:i=null}={}){if(!e)return;(!this.line||this.line.itemId!==t||this.line.completed)&&(this.line&&this.releaseLine(),this.line=this._newLine(t));const s=this.line,r=this.time,o=this.lineSize,l=Kt(i??Math.max(.18,this.rms),0,1),c=o*.26;let u=0;for(const h of e){let d=s.rows[s.rows.length-1];if(h===`
`){d.length&&s.rows.push([]);continue}if(!h.trim()){d.length&&d[d.length-1].i!==-1&&d.push({i:-1,adv:c});continue}const f=this._allocParticle();if(f<0)break;const g=this.atlas.slot(this._u(h),this._k("serif"));if(this.slot[f]=g,this.pslot[f]=-1,this.tint[f]=0,this.accent[f]=0,this.birth[f]=r+u*n,this.delay[f]=r+u*n,this.level[f]=l,this.tsize[f]=o,this.rot[f]=0,this.vx[f]=this.vy[f]=this.vz[f]=0,this.metaDirty=!0,d.push({i:f,adv:this.atlas.adv(g)*o*1.02,fresh:!0}),u++,d.reduce((m,p)=>m+p.adv,0)>this.lineMaxW){let m=d.length-1;for(;m>0&&d[m].i!==-1;)m--;const p=m>0?d.splice(m+1):d.splice(d.length-1);m>0&&d.pop(),s.rows.push(p)}}for(s.text+=e;s.rows.length>3;){const h=s.rows.shift();this._releaseEntries(h);for(const d of h)d.i>=0&&(this.py[d.i]+=o*.98)}this._layoutLine()}_layoutLine(){const t=this.line;if(!t)return;this.maskNext=0;const e=this.lineSize,n=t.rows;let i=0;for(const o of n)i=Math.max(i,o.reduce((l,c)=>l+c.adv,0));const s=e*.6,r=this.focus.cx;t.rect={x0:r-i/2-s,x1:r+i/2+s,y0:this.lineY-e*.5-s,y1:this.lineY+(n.length-.5)*e*.98+s};for(let o=0;o<n.length;o++){const l=n[o];let c=0;for(const d of l)c+=d.adv;let u=r-c/2;const h=this.lineY+(n.length-1-o)*e*.98;for(const d of l){const f=u+d.adv/2;u+=d.adv,!(d.i<0)&&(this.tx[d.i]=f,this.ty[d.i]=h,this.tz[d.i]=0,this.px[d.i]=f,this.py[d.i]=h,d.fresh&&(this.px[d.i]=f,this.py[d.i]=h,this.pz[d.i]=0,this.alpha[d.i]=this.delay[d.i]<=this.time?1:0,this.size[d.i]=e,d.fresh=!1))}}}completeLine(t,e){const n=(e||"").replace(/\s+/g," ").trim();if(!n)return;const i=s=>s.replace(/\s+/g,"").toLowerCase();if(!this.line||this.line.itemId!==t)this.typeDelta(t,n,{stagger:.022});else if(i(this.line.text)!==i(n)){const s=this.line;this.line=null;for(const r of s.rows)this._releaseEntries(r,!0,!0);this.typeDelta(t,n,{stagger:.008,level:.15})}this.line&&(this.line.completed=!0,this.line.releaseAt=this.time+Kt(1.8+n.length*.035,2.2,5.5)),this.addCorpus(n)}_releaseEntries(t,e=!1,n=!1){for(const i of t){if(i.i<0)continue;const s=i.i;this.state[s]=Oe,this.vx[s]=(Math.random()-.5)*24,this.vy[s]=e?0:12+Math.random()*30,this.vz[s]=(Math.random()-.5)*40,this.life[s]=0,e&&(this.alphaT[s]=0),n&&(this.alpha[s]=0)}}discardLine(t){if(this.line&&this.line.itemId===t){const e=this.line;this.line=null;for(const n of e.rows)this._releaseEntries(n,!0)}this.wordBufs.delete(t),this.wordSeen.delete(t)}releaseLine(){const t=this.line;if(!t)return;let e=1/0,n=-1/0,i=-1/0;for(const s of t.rows){for(const r of s)r.i<0||(e=Math.min(e,this.px[r.i]-r.adv/2),n=Math.max(n,this.px[r.i]+r.adv/2),i=Math.max(i,this.py[r.i]+this.lineSize*.3));this._releaseEntries(s)}this.line=null,isFinite(e)&&(this.shelf={x0:e,x1:n,y:i,until:this.time+14},this._recomputeFloor())}_stream(t,e){const n=(t&&t.trim()?t.trim():this.corpus.slice(-400)).replace(/\s+/g," ").replace(/ \/ /g,"  ")+"   ",i=new Uint8Array(n.length);if(this.keywords.size){const r=/[\p{L}\p{N}]+/gu;let o;for(;o=r.exec(n);)this.keywords.has(Sn(o[0]))&&i.fill(1,o.index,o.index+o[0].length)}let s=0;return()=>{for(let r=0;r<n.length+1;r++){const o=s++%n.length,l=n[o];if(!(e&&l===" "))return[l,i[o]]}return["·",0]}}formFigure(t,e){const n=this.time;this.releaseFigure(!0);const i=this.atlas,s=t.bbox||{x:0,y:0,w:xt,h:xt},r=Math.min(this.H*.74/s.h,this.focus.w*.84/s.w)*Kt(+e.escala||1,.2,1.5),o=s.x+s.w/2,l=s.y+s.h/2,c=this.focus.cx,u=Number.isFinite(e.cy)?e.cy*this.H:this.H*.055,h=e.tipografia||"mixta",d=e.estilo==="marca"||this.brandAll;this.brandUpper&&(e={...e,mayusculas:!0});const f=d?"brandText":h==="mono"?"mono":"serif",g=d?"brand":h==="serif"?"serif":"mono";e.mayusculas&&(e={...e,verso:(e.verso||"").toUpperCase(),palabras_clave:(e.palabras_clave||[]).map(z=>z.toUpperCase())});const _=e.relleno||"ambos",m=this.accentUse>0;let p=0;if(this.line)for(const z of this.line.rows)for(const U of z)U.i>=0&&p++;const w=Math.max(0,this.N-1-p-Math.round(this.N*.06)),S=[];let y=0;if(e.estilo==="ascii"&&t.mask)y=this._asciiTargets(S,t,e,r,o,l,c,u,w);else if(_!=="volumen"||t.interior.length===0){const z=this._stream(e.verso,!1),U=Kt(this.H*.027,16,36),O=U*.28/r;for(const $ of t.polylines){let st=0,nt=0;for(;st<$.length&&S.length/11<w;){const[ct,Rt]=z();if(ct===" "){st+=O;continue}const jt=i.slot(ct,f),N=i.adv(jt)*U/r,ht=st+N/2;if(ht>$.length)break;const yt=hg($,ht,nt);nt=yt.index,S.push((yt.x-o)*r+c,(l-yt.y)*r+u,8,Math.atan2(-yt.ty,yt.tx),U,1,0,jt,m&&Rt?1:0,0,y++),st+=N*1.04}}const B=t.edges;if(B&&B.length){const $=U*.8/r,st=new Set;for(let nt=0;nt<B.length&&S.length/11<w;nt+=4){const ct=(B[nt]/$|0)*1e5+(B[nt+1]/$|0);if(st.has(ct))continue;st.add(ct);let[Rt,jt]=z();for(;Rt===" ";)[Rt,jt]=z();let N=Math.atan2(-B[nt+3],B[nt+2]);N>Math.PI/2?N-=Math.PI:N<-Math.PI/2&&(N+=Math.PI),S.push((B[nt]-o)*r+c,(l-B[nt+1])*r+u,8,N,U*.9,1,0,i.slot(Rt,f),m&&jt?1:0,0,y++)}}}const R=S.length/11;if(_!=="contorno"&&e.estilo!=="ascii"){const z=t.interior,U=z.length/3,O=w-R,B=U>O?O/U:1,$=this._stream((e.palabras_clave||[]).join(" ")+" "+(e.verso||""),!0),st=t.spacing*r;for(let nt=0;nt<U;nt++){if(B<1&&Math.random()>B)continue;const ct=z[nt*3+2],[Rt,jt]=$(),N=i.slot(Rt,g);S.push((z[nt*3]-o)*r+c,(l-z[nt*3+1])*r+u,(ct-.5)*this.depth*.85,(Math.random()-.5)*.12,st*(.95+1.45*ct),.16+.66*ct,(1-ct)*.9,N,m&&jt&&Math.random()<.5?1:0,1,nt)}}let C=S.length/11;if(C===0)return;const E=[];for(let z=1;z<this.N;z++)(this.state[z]===Oe||this.state[z]===ni)&&E.push(z);E.sort((z,U)=>this.alpha[U]-this.alpha[z]),C=Math.min(C,E.length);const b=E.slice(0,C),x=new Float32Array(this.N);for(const z of b)x[z]=Math.atan2(this.py[z]-u,this.px[z]-c);b.sort((z,U)=>x[z]-x[U]);const M=Array.from({length:S.length/11},(z,U)=>U).slice(0,C),I=new Float32Array(S.length/11);let V=1;for(const z of M)I[z]=Math.atan2(S[z*11+1]-u,S[z*11]-c),V=Math.max(V,Math.hypot(S[z*11]-c,S[z*11+1]-u));M.sort((z,U)=>I[z]-I[U]);for(let z=0;z<C;z++){const U=b[z],O=M[z]*11;this._unrest(U),this.state[U]=ni,this.tx[U]=S[O],this.ty[U]=S[O+1],this.tz[U]=S[O+2],this.trot[U]=S[O+3],this.tsize[U]=S[O+4],this.talpha[U]=S[O+5],this.ptint[U]=S[O+6],this.pslot[U]=S[O+7],this.paccent[U]=S[O+8];const B=Math.hypot(S[O]-c,S[O+1]-u)/V;this.delay[U]=S[O+9]===2?n+.5+3.2*(S[O+10]/Math.max(1,y)):S[O+9]===0?n+.9+2.6*(S[O+10]/Math.max(1,y)):n+1.4+2.2*B+Math.random()*.4}this.metaDirty=!0;const G=e.modo_visual==="concreto";this.figureDensity=G?.18:.62,this.figureAlpha=G?1:.78,this.figure={k:r,cx:c,cy:u,ox:o,oy:l,top:t.top,mask:t.mask||null,rect:{x0:(s.x-o)*r+c,x1:(s.x+s.w-o)*r+c,y0:(l-s.y-s.h)*r+u,y1:(l-s.y)*r+u},until:e.permanente?1/0:n+Kt(+e.duracion_s||14,6,40)+3.5,name:e.figura||"",count:C},this._recomputeFloor(),this.onTransition?.(.7),this.onFigure?.(t,this.figure)}_asciiTargets(t,e,n,i,s,r,o,l,c){const u=this.atlas,h=n.estilo==="marca"||this.brandAll?"brand":"mono",f=[...new Set(((n.verso||"")+Lr).replace(/\s/g,""))].map(b=>u.slot(b,h)).sort((b,x)=>u.ink[b]-u.ink[x]),g=e.res,_=e.bbox,m=Math.round(Kt(+n.ascii_filas||40,20,110)),p=_.h/m,w=p*.62,S=Math.max(1,Math.floor(_.w/w)),y=p*i*1.7,{mask:R,lum:C}=e;let E=0;for(let b=0;b<m;b++)for(let x=0;x<S;x++){if(t.length/11>=c)return E;const M=_.x+(_.w-S*w)/2+x*w,I=_.y+b*p;let V=0,G=0;for(const[O,B]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const $=Math.min(g-1,Math.max(0,Math.round(M+O*w))),st=Math.min(g-1,Math.max(0,Math.round(I+B*p)));V+=R[st*g+$]/4,G+=C[st*g+$]/4}if(V<.12&&Math.random()>.015)continue;const z=Kt(V*(.3+.7*G)+(Math.random()-.5)*.08,0,1),U=f[Math.min(f.length-1,Math.floor(z*f.length))];t.push((M+w/2-s)*i+o,(r-(I+p/2))*i+l,0,0,y,.55+.45*z,0,U,0,2,E++)}return E}releaseFigure(t=!0){if(!this.figure)return;this.onRelease?.(this.figure);const{cx:e,cy:n}=this.figure;for(let i=1;i<this.N;i++)if(this.state[i]===ni&&(this.state[i]=Oe,this.pslot[i]=-1,this.life[i]=Math.random()*2,t)){const s=this.px[i]-e,r=this.py[i]-n,o=Math.hypot(s,r)+1,l=30+Math.random()*90;this.vx[i]+=s/o*l,this.vy[i]+=r/o*l+15,this.vz[i]+=(Math.random()-.5)*140}this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.transitionBoost=1,this.onTransition?.(.45),this._recomputeFloor()}_recomputeFloor(){const t=this.figure,e=this.shelf&&this.shelf.until>this.time?this.shelf:null;for(let n=0;n<Es;n++){const i=-this.W/2+(n+.5)*this.colW;let s=-this.H/2+4+5*Math.sin(n*.11)+3*Math.sin(n*.37);if(t){const r=Math.round((i-t.cx)/t.k+t.ox);r>=0&&r<xt&&t.top[r]>=0&&(s=Math.max(s,t.cy+(t.oy-t.top[r])*t.k))}e&&i>=e.x0&&i<=e.x1&&(s=Math.max(s,e.y)),this.floorBase[n]=s}this._releaseAllResting()}_releaseAllResting(){for(let t=0;t<this.N;t++)this.rest[t]>0&&(this.rest[t]=0);this.accum.fill(0),this.restingActive=!1}_unrest(t){if(this.rest[t]>0){const e=this.restCol[t];this.accum[e]=Math.max(0,this.accum[e]-this.restH[t]),this.rest[t]=0}}_respawn(t,e){const n=this.W,i=this.H;if(this._unrest(t),this.keepFall[t]=0,e===ii)this.px[t]=(Math.random()-.5)*n*1.02,this.py[t]=i/2+20+Math.random()*i*.3,this.vx[t]=0,this.vy[t]=-40;else if(e===$i){const s=Math.random()*Ta,r=15+Math.random()*110;this.px[t]=Math.cos(s)*r,this.py[t]=-i*.08+Math.sin(s)*r,this.vx[t]=this.vy[t]=0}else this.px[t]=(Math.random()-.5)*n,this.py[t]=(Math.random()-.5)*i,this.vx[t]=this.vy[t]=0;this.pz[t]=(this.seed[t]-.5)*260,this.vz[t]=0,this.alpha[t]=0,this.life[t]=0,this._recycleGlyph(t)}update(t,e){t=Math.min(t,1/20),this.time=e;const n=this.uniforms;n.uTime.value=e,n.uSlots.value=this.atlas.next;const i=1-Math.exp(-t*.9);n.uBase.value.lerp(this.paletteTarget.base,i),n.uSecond.value.lerp(this.paletteTarget.second,i),n.uAccent.value.lerp(this.paletteTarget.accent,i);const s=1-Math.exp(-t*.8);let r=0;for(let L=0;L<4;L++)this.modeW[L]+=((L===this.modeTarget?1:0)-this.modeW[L])*s,this.modeW[L]>this.modeW[r]&&(r=L);const o=this.modeW[ii],l=this.modeW[Ao],c=this.modeW[$i],u=this.modeW[Xi];o<.45&&this.restingActive&&this._releaseAllResting(),this.transitionBoost*=Math.exp(-t*.7),this.figure&&e>this.figure.until&&this.releaseFigure(!0),this.shelf&&e>this.shelf.until&&(this.shelf=null,this._recomputeFloor()),this.line&&e>this.line.releaseAt&&this.releaseLine(),e>=this.maskNext&&(this.maskNext=e+.06,this._maskUpdate(e)),this._bdUpdate(t,e),this._breakingUpdate(e),this.flow.length&&this._flowUpdate(t,e),this.sparse.length&&this._sparseUpdate(e);const{intensidad:h,velocidad:d,turbulencia:f,densidad:g}=this.phys,m=Kt(.1+this.corpusChars/2600,.1,1)*(.3+.7*g)*this.figureDensity*this.sceneDensity*(o>.5?.75:1)*(this.shape?.12:1),p=.42+.4*h,w=this.W,S=this.H,y=w/2,R=S/2,C=this.wmask&&this.wmask.any?this.wmask:null,E=this.gridCols,b=this.gridRows;if(l>.02){this.gCount.fill(0),this.gSx.fill(0),this.gSy.fill(0),this.gVx.fill(0),this.gVy.fill(0);for(let L=1;L<this.N;L++){if(this.state[L]!==Oe||this.alpha[L]<.01)continue;const k=Kt(Math.floor((this.px[L]+y)/si+1),0,E-1)+Kt(Math.floor((this.py[L]+R)/si+1),0,b-1)*E;this.gCount[k]++,this.gSx[k]+=this.px[L],this.gSy[k]+=this.py[L],this.gVx[k]+=this.vx[L],this.gVy[k]+=this.vy[L]}}const x=[];for(let L=0;L<3;L++)x.push(w*.3*Math.sin(e*.07*(L+1)+L*2.1),S*.26*Math.cos(e*.09*(L+1.3)+L*1.7),L%2?1:-1);const M=0,I=-S*.08,V=.62*Math.max(w,S),{px:G,py:z,pz:U,vx:O,vy:B,vz:$,rot:st,size:nt,alpha:ct,alphaT:Rt,state:jt,seed:N,seed2:ht}=this,yt=this.posRot,_t=this.data,Nt=1-Math.exp(-t*2.2),zt=1-Math.exp(-t*3),$t=1-Math.exp(-t*3.5),ae=1-Math.exp(-t*11);let Jt=0;for(let L=0;L<this.N;L++){const k=jt[L],ee=N[L],Ot=L*4;if(k===To)this._updateCursor(t,e);else if(k===ws)G[L]+=(this.tx[L]-G[L])*ae,z[L]+=(this.ty[L]-z[L])*ae,U[L]+=(this.tz[L]-U[L])*ae,st[L]+=ma(0,st[L])*ae,nt[L]+=(this.tsize[L]-nt[L])*ae,e>=this.delay[L]?(ct[L]<.5&&this.delay[L]>e-t*1.5&&(ct[L]=1),Rt[L]=1):Rt[L]=0,ct[L]+=(Rt[L]-ct[L])*ae;else if(k===ni&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const At=Math.sin(e*.8+ee*40)*1.6,te=Math.cos(e*.7+ee*23)*1.6;let Ct=1;if(this.glitchMoves)Ct=this._glitchMove(L,e,At,te);else{const D=3.6+ee*2.6,T=D*D,q=2*D;O[L]+=(T*(this.tx[L]+At-G[L])-q*O[L])*t,B[L]+=(T*(this.ty[L]+te-z[L])-q*B[L])*t,$[L]+=(T*(this.tz[L]-U[L])-q*$[L])*t,G[L]+=O[L]*t,z[L]+=B[L]*t,U[L]+=$[L]*t}st[L]+=ma(this.trot[L],st[L])*(Ct?$t:1),nt[L]+=(this.tsize[L]-nt[L])*(Ct?zt:.5),Rt[L]=this.talpha[L]*this.figureAlpha,Ct?ct[L]+=(Rt[L]-ct[L])*Nt:ct[L]=Rt[L]*(Math.random()<.3?.15:1)}else if((k===yi||k===ye||k===Nn)&&e>=this.delay[L]){this.pslot[L]>=0&&(this.slot[L]=this.pslot[L],this.tint[L]=this.ptint[L],this.accent[L]=this.paccent[L],this.pslot[L]=-1,this.metaDirty=!0);const At=k===yi,te=At?.8:this.wallMode||k===Nn?0:2.5,Ct=this.grp[L],D=Math.sin(e*(At?.6:.17)+Ct*40)*te,T=Math.cos(e*(At?.5:.13)+Ct*23)*te;let q=1;if(this.glitchMoves)q=this._glitchMove(L,e,D,T);else{const et=At?3+ee*1.4:2.6,ot=et*et,tt=2*et;O[L]+=(ot*(this.tx[L]+D-G[L])-tt*O[L])*t,B[L]+=(ot*(this.ty[L]+T-z[L])-tt*B[L])*t,$[L]+=(ot*(this.tz[L]-U[L])-tt*$[L])*t,G[L]+=O[L]*t,z[L]+=B[L]*t,U[L]+=$[L]*t}st[L]+=ma(this.trot[L],st[L])*(q?$t:1),nt[L]+=(this.tsize[L]-nt[L])*(q?zt:.5),Rt[L]=this.talpha[L],q?ct[L]+=(Rt[L]-ct[L])*(At||k===Nn?Nt*2:1-Math.exp(-t*(this.sparseMode?1.75:1.4))):ct[L]=Rt[L]*(Math.random()<.3?.15:1)}else{const At=k!==Oe,te=At||ht[L]<m||this.keepFall[L]===1;if(!te&&ct[L]<.004){this.rest[L]>0&&this._unrest(L),ct[L]=0,_t[Ot+1]=0;continue}let Ct=0,D=0,T=0,q=st[L];const et=this.rest[L]>0;let ot=1;if(!et&&(this.transitionBoost>.02||f>.01)){const Et=Po(G[L],z[L],e*.6,.0042),at=22*f+150*this.transitionBoost;Ct+=Et.x*at,D+=Et.y*at}if(o>.01){if(this.rest[L]>0)this.rest[L]-=t,z[L]=this.restY[L],O[L]*=.5,B[L]=0,this.rest[L]<=0&&(this.rest[L]=1e-6,this._respawn(L,ii));else{const Et=-(26+70*ee)*(.45+d*1.4);D+=(Et-B[L])*1.6*o,Ct+=(Math.sin(e*.6+ee*40)*7-O[L])*.7*o}r===ii&&(q=Math.sin(e*.7+ee*30)*.05)}if(l>.01){const Et=(G[L]+y)/si+.5,at=(z[L]+R)/si+.5,lt=Kt(Math.floor(Et),0,E-2),Pt=Kt(Math.floor(at),0,b-2),Ut=Kt(Et-lt,0,1),vt=Kt(at-Pt,0,1),kt=lt+Pt*E,mt=kt+1,rt=kt+E,F=rt+1,ut=this.gCount,Q=this.gVx,it=this.gVy,dt=(1-Ut)*(1-vt),Mt=Ut*(1-vt),Bt=(1-Ut)*vt,le=Ut*vt,_e=ut[kt]*dt+ut[mt]*Mt+ut[rt]*Bt+ut[F]*le;let Yt=0,ve=0;if(_e>.5){const jn=(Q[kt]*dt+Q[mt]*Mt+Q[rt]*Bt+Q[F]*le)/_e,Yn=(it[kt]*dt+it[mt]*Mt+it[rt]*Bt+it[F]*le)/_e;Yt+=(jn-O[L])*.5,ve+=(Yn-B[L])*.5;const yn=((ut[mt]-ut[kt])*(1-vt)+(ut[F]-ut[rt])*vt)/si,en=((ut[rt]-ut[kt])*(1-Ut)+(ut[F]-ut[mt])*Ut)/si,ge=420*(.5+h);Yt-=Kt(yn*ge,-140,140),ve-=Kt(en*ge,-140,140)}const ze=Po(G[L]*1.7+ee*500,z[L]*1.7,e*.8,.006);Yt+=ze.x*45,ve+=ze.y*45;const Ue=L%3*3,Mn=x[Ue]-G[L],Be=x[Ue+1]-z[L],Ke=Math.hypot(Mn,Be)+30,Cn=(60+110*d)*x[Ue+2];Yt+=Mn/Ke*(40+50*h)-Be/Ke*Cn*.9,ve+=Be/Ke*(40+50*h)+Mn/Ke*Cn*.9,G[L]>y*.94&&(Yt-=(G[L]-y*.94)*3),G[L]<-y*.94&&(Yt-=(G[L]+y*.94)*3),z[L]>R*.92&&(ve-=(z[L]-R*.92)*3),z[L]<-R*.92&&(ve-=(z[L]+R*.92)*3),Ct+=Yt*l,D+=ve*l,r===Ao&&Math.abs(O[L])+Math.abs(B[L])>8&&(q=Kt(Math.atan2(B[L],Math.abs(O[L])),-.6,.6))}if(c>.01){const Et=G[L]-M,at=z[L]-I,lt=Math.hypot(Et,at)+1,Pt=(50+150*d)*(.55+.45*ee)*(1+120/(lt+60)),Ut=-at/lt*Pt+Et/lt*Pt*.17,vt=Et/lt*Pt+at/lt*Pt*.17+16;Ct+=(Ut-O[L])*2.2*c,D+=(vt-B[L])*2.2*c,T+=((Math.sin(Math.atan2(at,Et)*2+e*.35+ee*6)*lt*.28-U[L])*.7-$[L]*.6)*c,r===$i&&(q=Math.atan2(B[L],O[L]))}if(u>.01){const Et=Po(G[L]+913,z[L]-377,e*.9,.0105),at=50+140*f;Ct+=(Et.x*at+(24+22*Math.sin(e*.05)-O[L])*.45)*u,D+=(Et.y*at+(7-B[L])*.4)*u,this.life[L]+=t*u;const lt=5+ee*9,Pt=this.life[L]/lt;ot=1-u+u*Math.min(1,this.life[L]*1.2)*(1-Kt((Pt-.55)/.45,0,1)),r===Xi&&(q=st[L]+(ee-.5)*1.4*t*20),r===Xi&&Pt>1&&!At&&this._respawn(L,Xi)}r!==$i&&(T+=((ee-.5)*260-U[L])*.3-$[L]*.6),O[L]+=Ct*t,B[L]+=D*t,$[L]+=T*t;const tt=Math.exp(-t*(.35+.5*l));O[L]*=tt,B[L]*=tt,$[L]*=tt;const Lt=260+200*this.transitionBoost,H=O[L]*O[L]+B[L]*B[L];if(H>Lt*Lt){const Et=Lt/Math.sqrt(H);O[L]*=Et,B[L]*=Et}if(this.rest[L]>0?(O[L]=B[L]=0,z[L]=this.restY[L]):(G[L]+=O[L]*t,z[L]+=B[L]*t),U[L]+=$[L]*t,!At)if(r===ii){if(this.rest[L]<=0&&B[L]<0){const Et=Kt((G[L]+y)/this.colW|0,0,Es-1),at=this.floorBase[Et]+this.accum[Et],lt=nt[L]*.32;z[L]-lt<at&&z[L]-lt>at-40&&this.accum[Et]<S*.32&&(z[L]=at+lt,this.rest[L]=2.5+ee*9*(.5+h),this.restY[L]=z[L],this.restCol[L]=Et,this.restH[L]=nt[L]*.55,this.accum[Et]+=this.restH[L],B[L]=0,this.restingActive=!0)}z[L]<-R-60&&this._respawn(L,ii)}else r===$i?(Math.hypot(G[L]-M,z[L]-I)>V||z[L]>R+120)&&this._respawn(L,$i):(Math.abs(G[L])>y+160||Math.abs(z[L])>R+160)&&this._respawn(L,r===Xi?Xi:Ao);st[L]+=ma(q,st[L])*$t;const Tt=At?nt[L]:this._ambientSize(L);if(nt[L]+=(Tt-nt[L])*zt,Rt[L]=te?p*(.3+.7*Co(ee*13.7))*ot:0,C&&ct[L]+Rt[L]>.02){const Et=nt[L]*.2,at=nt[L]*.15;for(let lt=0;lt<5;lt++){const Pt=G[L]+(lt===1?-Et:lt===2?Et:0),Ut=z[L]+(lt===3?-at:lt===4?at:0),vt=Math.floor((Pt-C.x0)/C.cw),kt=Math.floor((C.top-Ut)/C.rh);if(vt>=0&&vt<C.colsN&&kt>=0&&kt<C.rowsN&&C.m[kt*C.colsN+vt]){Rt[L]=0,ct[L]*=.3;break}}}ct[L]+=(Rt[L]-ct[L])*Nt}yt[Ot]=G[L],yt[Ot+1]=z[L],yt[Ot+2]=U[L],yt[Ot+3]=st[L],_t[Ot]=nt[L];const Xt=this.state[L];_t[Ot+1]=ct[L]*(Xt===Oe||Xt===Nn?this.gainFondo:Xt===ni?this.gainCosas:this.gainPalabras),_t[Ot+2]=this.slot[L],_t[Ot+3]=this.tint[L],ct[L]>.01&&Jt++}if(this.metaDirty){const L=this.meta;for(let k=0;k<this.N;k++){const ee=k*4;L[ee]=this.birth[k],L[ee+1]=this.seed[k],L[ee+2]=this.accent[k],L[ee+3]=this.level[k]}this.aMeta.needsUpdate=!0,this.metaDirty=!1}this.aPosRot.needsUpdate=!0,this.aData.needsUpdate=!0,this.atlas.flush(),this.visible=Jt}_updateCursor(t,e){const i=this.line;let s=0,r=this.lineY;if(i){const u=i.rows[i.rows.length-1];let h=0;for(const d of u)h+=d.adv;s=h/2+this.lineSize*.18}const o=1-Math.exp(-t*14);this.px[0]+=(s-this.px[0])*o,this.py[0]+=(r-this.py[0])*o,this.pz[0]=0,this.rot[0]=0;const l=this.cursorEnabled&&(this.speaking||e<this.speakingUntil||i&&!i.completed),c=.5+.5*Math.sin(e*5.5);this.alphaT[0]=l?Kt(.18+c*.15+this.rms*1.3,0,.95):0,this.alpha[0]+=(this.alphaT[0]-this.alpha[0])*(1-Math.exp(-t*10)),this.size[0]=this.lineSize*(.92+this.rms*.5)}_glitchMove(t,e,n,i){const s=this.tx[t]+n-this.px[t],r=this.ty[t]+i-this.py[t],o=s*s+r*r;if(o<9)return this.px[t]+=s,this.py[t]+=r,this.pz[t]+=(this.tz[t]-this.pz[t])*.3,this.vx[t]=this.vy[t]=this.vz[t]=0,1;const l=Math.floor(e*12+this.seed[t]*5);if(l!==this.gph[t]){this.gph[t]=l;const c=Math.sqrt(o),u=c<30?1:.28+.45*Math.random(),h=Math.floor(this.py[t]/36),d=(Co(Math.sin(h*12.9898+l*78.233)*43758.5453)-.5)*Math.min(160,c*.7);this.px[t]+=s*u+(u<1?d:0),this.py[t]+=r*u,this.pz[t]+=(this.tz[t]-this.pz[t])*u,this.vx[t]=this.vy[t]=this.vz[t]=0}return 0}setBackdrop(t,{fall:e=!0}={}){this.backdropOn=!!t,t||(this.clearWallFx(),this._bdClear(e))}setBackdropHoles(t=[]){this.backdropHoles=t}setShape(t,{polaridad:e="negativo",duracion:n=20,chars:i=!1,glifos:s="brillo"}={}){if(!t||!t.tone&&!t.length){this.shape&&this.onTransition?.(.45),this.shape=null;return}const r=t.tone&&["rampa","hibrido","estructura"].includes(s)?s:null,o=i||r||e==="positivo"?"positivo":"negativo";this.shapeId=(this.shapeId||0)+1,t.tone?this.shape={tone:t.tone,accent:t.accent,gw:t.gw,gh:t.gh,pol:o,id:this.shapeId,until:this.time+n,glifos:r}:this.shape={grid:t,gw:Math.max(...t.map(l=>l.length)),gh:t.length,pol:o,chars:i,id:this.shapeId,until:this.time+n},this.bdFill=null,this.onTransition?.(r?.3:.75)}setBackdropFill(t){this.bdFill=t>0?{t0:this.time,dur:t}:null}_shapeGlyphPrep(t){const e=this.backdrop,n=this.atlas,i=new Set(Lr);for(let s=0;s<e.cells.length&&i.size<70;s+=3)e.cells[s].ch!==" "&&i.add(e.cells[s].ch);if(t.ramp=[...i].sort((s,r)=>n.ink[n.slot(s,e.kind)]-n.ink[n.slot(r,e.kind)]),t.glifos==="estructura"){const{gw:s,gh:r,tone:o}=t;t.gx=new Float32Array(s*r),t.gy=new Float32Array(s*r);const l=(c,u)=>o[Kt(u,0,r-1)*s+Kt(c,0,s-1)];for(let c=0;c<r;c++)for(let u=0;u<s;u++)t.gx[c*s+u]=l(u+1,c)-l(u-1,c),t.gy[c*s+u]=(l(u,c+1)-l(u,c-1))*.5}}_shapeGlyph(t,e,n,i){const s=this.backdrop;t.ramp||this._shapeGlyphPrep(t);const r=o=>t.ramp[Math.min(t.ramp.length-1,Math.floor(Kt((o-.1)/.9,0,.999)*t.ramp.length))];if(e.gch=null,e.gcls=-1,e.gk=s.kind,e.acc=0,t.glifos==="hibrido"){e.gcls=i<.26?0:i<.46?1:i<.7?2:3,e.alpha=[.42,.55,.76,.92][e.gcls],e.gcls===3&&(e.gk="bold");return}if(t.glifos==="estructura"&&n>=0){const o=t.gx[n],l=t.gy[n];if(Math.hypot(o,l)>.2){const c=(Math.atan2(l,o)*180/Math.PI+180)%180;e.gch=c<22.5||c>=157.5?"|":c<67.5?"/":c<112.5?"_":"\\",e.gk="bold",e.alpha=1,e.acc=this.edgeAccent?1:0;return}e.gch=r(i),e.alpha=.4+.45*i;return}e.gch=r(i),e.alpha=.55+.45*i}_shapeEdge(t,e){const n=this.backdrop;return this._shapeHides(t+n.cw,e)||this._shapeHides(t-n.cw,e)||this._shapeHides(t,e+n.rh)||this._shapeHides(t,e-n.rh)}_shapeHides(t,e){if(this.shape.tone){const s=this._toneIndex(t,e),r=s<0?0:this.shape.tone[s];return this.shape.pol==="positivo"?r<.1:r>.5}const n=this._shapeChar(t,e),i=this.shape.chars?!!n&&n!==" ":n==="#";return this.shape.pol==="positivo"?!i:i}_toneIndex(t,e){const n=this.shape,i=this.backdrop,s=(i.top-i.bottom)/n.gh,r=s/2,o=Math.floor((t-(this.focus.cx-r*n.gw/2))/r),l=Math.floor((i.top-e)/s);return o>=0&&o<n.gw&&l>=0&&l<n.gh?l*n.gw+o:-1}_shapeChar(t,e){const n=this.shape,i=this.backdrop;let s,r;if(n.chars)s=Math.floor((t-(this.focus.cx-n.gw*i.cw/2))/i.cw),r=Math.floor((i.top-e)/i.rh-(i.rowsN-n.gh)/2);else{const o=(i.top-i.bottom)/n.gh,l=o/2;s=Math.floor((t-(this.focus.cx-l*n.gw/2))/l),r=Math.floor((i.top-e)/o)}return s>=0&&r>=0&&r<n.gh&&n.grid[r][s]||null}_bdGeom(){const t=Math.round(Kt(this.bdRows,10,60)),e=this.H*.45,n=-this.H*.45,i=(e-n)/t,s=i*1.12,r=this._k("mono"),o=this.atlas.adv(this.atlas.slot("M",r))*s,l=Math.max(8,Math.floor(this.W*.94/o));return{rowsN:t,top:e,bottom:n,rh:i,size:s,kind:r,cw:o,colsN:l,x0:-(l*o)/2,x1:l*o/2}}_bdBuild(){const{rowsN:t,top:e,bottom:n,rh:i,size:s,kind:r,cw:o,colsN:l,x0:c,x1:u}=this._bdGeom(),h=[];for(let f=0;f<t;f++)for(let g=0;g<l;g++)h.push({x:c+(g+.5)*o,y:e-(f+.5)*i,ch:" ",i:-1,at:0,k:h.length});this.backdrop={rowsN:t,colsN:l,rh:i,size:s,cw:o,kind:r,cells:h,top:e,bottom:n,x0:c,x1:u,tick:0,ver:this.corpusChars,next:null,rw:0,fx:new Uint8Array(h.length),fxVer:-1};const d=this._bdText(h.length);h.forEach((f,g)=>f.ch=d[g]||" ")}_bdText(t){const e=this.corpus.slice(-1600).split(/\s+/).filter(Boolean).slice(-60);e.length||e.push("flat");let n="",i=Math.random()*e.length|0;for(;n.length<t;)n+=e[i++%e.length]+" ";return this._u(n)}_bdUpdate(t,e){if(!this.backdropOn)return;this.backdrop||this._bdBuild();const n=this.backdrop;if(n.tick+=t,n.tick<.06)return;const i=n.tick;if(n.tick=0,this.corpusChars!==n.ver&&!n.next&&(n.next=this._bdText(n.cells.length),n.rw=0,n.ver=this.corpusChars),n.next){for(let d=0,f=Math.max(70,Math.round(Math.max(1e3,n.cells.length/6)*i));d<f&&n.rw<n.cells.length;d++,n.rw++){const g=n.cells[n.rw];g.ch=n.next[n.rw]||" ",!(g.i<0||this.shape?.chars||this.shape?.glifos&&g.sid===this.shape.id&&(g.gch||g.ch!==" "))&&(g.ch===" "?this._bdDrop(g,e):(this.slot[g.i]=this.atlas.slot(g.ch,n.kind),this.birth[g.i]=e,g.shown=g.ch,g.sk=n.kind))}n.rw>=n.cells.length&&(n.next=null),this.metaDirty=!0}this.shape&&this.time>this.shape.until&&(this.setShape(null),this.refillSecs&&this.setBackdropFill(this.refillSecs));const s=this._bdHoles();this.wallFx?this._wallFxStep(e,s):this.bigWords.length&&this.clearWallFx(),this._fxRecompute(s);const r=n.fx,o=this.bdFill,l=o?Math.floor(n.cells.length*Kt((e-o.t0)/o.dur,.04,1)):n.cells.length;let c=Math.max(60,Math.round(Math.max(1400,n.cells.length/6)*i));for(let d=0;d<n.cells.length;d++){const f=n.cells[d];f.i>=0&&this.state[f.i]!==Nn&&(f.i=-1,f.at=e+1);const g=this.shape;if(g&&f.sid!==g.id)if(f.sid=g.id,f.hide=this._shapeHides(f.x,f.y),g.tone){const w=this._toneIndex(f.x,f.y),S=w<0?0:g.tone[w];g.glifos?(this._shapeGlyph(g,f,w,S),f.i>=0&&this.birth[f.i]>e-10&&(this.birth[f.i]=e-10,this.metaDirty=!0)):(f.gch=null,f.gcls=-1,f.alpha=g.pol==="positivo"?.22+.78*S:.82*(1-.75*Math.min(1,S/.5)),f.acc=this.edgeAccent&&w>=0&&g.accent&&g.accent[w]?1:0)}else f.gch=null,f.gcls=-1,f.acc=this.edgeAccent&&!f.hide&&this._shapeEdge(f.x,f.y)?1:0,f.alpha=f.acc?1:.82;else!g&&f.sid&&(f.sid=0,f.hide=!1,f.acc=0,f.alpha=.82,f.gch&&f.ch===" "&&f.i>=0&&this._bdDrop(f,e,!1),f.gch=null,f.gcls=-1);const _=r[d];if(_===2){f.i>=0&&(this._bdDrop(f,e,!1),f.at=e+.4+Math.random()*.8);continue}if(s.length&&this._inHoles(f.x,f.y,n.cw*.5,s)||g&&f.hide||_===1||this.backdropOnlyShape&&!g){f.i>=0&&this._bdDrop(f,e,Math.random()<.05);continue}if(f.i>=0){const w=g?f.acc:0,S=g?w?1:f.alpha:.82;(this.accent[f.i]!==w||Math.abs(this.talpha[f.i]-S)>.01)&&(this.accent[f.i]=w,this.talpha[f.i]=S,this.metaDirty=!0)}let m=this.shape?.chars?this._shapeChar(f.x,f.y)||" ":f.ch,p=n.kind;g&&g.glifos&&f.sid===g.id&&(f.gch?(m=f.gch,p=f.gk):f.gcls>=0&&m!==" "&&(m=f.gcls===0?"·":f.gcls===1?m.toLowerCase():m.toUpperCase(),p=f.gk)),f.i>=0&&(f.shown!==m||(f.sk||n.kind)!==p)&&m!==" "&&(this.slot[f.i]=this.atlas.slot(m,p),g&&g.glifos||(this.birth[f.i]=e),f.shown=m,f.sk=p,this.metaDirty=!0),f.i<0&&m!==" "&&(d<l||this.shape?.chars||g?.glifos)&&e>=f.at&&c-- >0&&this._bdPlace(f,e,m,p)}const u=(.8+5*this.phys.intensidad+14*this.rms)*i;let h=Math.floor(u)+(Math.random()<u%1?1:0);for(;h-- >0;){const d=n.cells[Math.random()*n.cells.length|0];d.i>=0&&this._bdDrop(d,e)}}_bdWrite(t){this.backdrop||this._bdBuild();const e=this.backdrop,n=this.time,i=[...this._u(t+" ")];let s=e.wc||0;s%e.colsN+i.length>e.colsN&&(s=(Math.floor(s/e.colsN)+1)*e.colsN);for(let r=0;r<8;r++){const o=s%e.colsN,l=e.x0+o*e.cw,c=e.x0+(o+i.length)*e.cw,u=this._blockedEnd(l,c)??this.seams.find(d=>d>l&&d<c);if(u==null)break;const h=Math.ceil((u-e.x0)/e.cw)+1;s=h+i.length>e.colsN?(Math.floor(s/e.colsN)+1)*e.colsN:Math.floor(s/e.colsN)*e.colsN+h}for(const r of i){s%=e.cells.length;const o=e.cells[s++];o.ch=r,!(o.i<0||this.shape?.glifos&&o.sid===this.shape.id&&(o.gch||r!==" "))&&(r===" "?this._bdDrop(o,n,!1):(this.slot[o.i]=this.atlas.slot(r,e.kind),this.birth[o.i]=n,o.shown=r,o.sk=e.kind,this.talpha[o.i]=1))}e.wc=s%e.cells.length,this.onTransition?.(.15),this.metaDirty=!0}_bdPlace(t,e,n=t.ch,i=this.backdrop.kind){const s=this.backdrop,r=this._allocParticle(!1);if(r<0)return;this.state[r]=Nn,this.grp[r]=0,this.px[r]=t.x+(Math.random()-.5)*s.cw*6,this.py[r]=t.y,this.pz[r]=0,this.alpha[r]=0,this.tx[r]=t.x,this.ty[r]=t.y,this.tz[r]=0,this.trot[r]=0,this.rot[r]=0,this.tsize[r]=s.size,this.size[r]=s.size,this.talpha[r]=.82,this.pslot[r]=this.atlas.slot(n,i),t.shown=n,t.sk=i,this.ptint[r]=0,this.paccent[r]=0,this.delay[r]=e+Math.random()*.4;const o=!!(this.shape&&this.shape.glifos&&t.sid===this.shape.id);this.birth[r]=o?this.delay[r]-10:this.delay[r],this.level[r]=.1,t.i=r,this.cellOf[r]=t.k+1,this.metaDirty=!0}_bdDrop(t,e,n=!0){const i=t.i;t.i=-1,t.at=e+1.5+Math.random()*5,!(i<0||this.state[i]!==Nn)&&(this.cellOf[i]=0,this.state[i]=Oe,this.pslot[i]=-1,this.keepFall[i]=n?1:0,n||(this.alpha[i]*=.4),this.vx[i]=(Math.random()-.5)*10,this.vy[i]=-5,this.life[i]=0)}_bdClear(t=!0){if(this.backdrop){for(const e of this.backdrop.cells)e.i>=0&&this._bdDrop(e,this.time,t);this.backdrop=null}}_bdHoles(){const t=this.backdropHoles.slice();return this.title?.rect&&t.push(this.title.rect),this.titleFade&&(this.time<this.titleFade.until?t.push(this.titleFade.rect):this.titleFade=null),this.line?.rect&&t.push(this.line.rect),this.figure&&t.push(this.figure),t}_inHoles(t,e,n,i){for(const s of i)if(s.k){const r=s.rect;if(t<r.x0-n||t>r.x1+n||e<r.y0-n||e>r.y1+n)continue;if(!s.mask)return!0;for(const[o,l]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const c=Math.round((t+o-s.cx)/s.k+s.ox),u=Math.round(s.oy-(e+l-s.cy)/s.k);if(c>=0&&c<xt&&u>=0&&u<xt&&s.mask[u*xt+c]>.5)return!0}}else if(t>s.x0&&t<s.x1&&e>s.y0&&e<s.y1)return!0;return!1}resetCorpus(t){this.corpus=(t||this.idleText).trim()||this.idleText,this.corpusChars=0,this.cursorC=0}setSceneDensity(t){this.sceneDensity=Kt(t,0,1)}clearScene(){if(this.backdropHoles=[],this.clearFlow(),this.setShape(null),this.titleFade=null,this.clearSparse(),this.clearWallFx(),this.line){const t=this.line;this.line=null;for(const e of t.rows)this._releaseEntries(e)}this.releaseFigure(!0),this.clearTitle(),this.clearWords(),this.speaking=!1,this.speakingUntil=0}showTitle(t,{cy:e=0,maxSize:n=.13}={}){this.clearTitle();const i=this._u(String(t||"")).split(/\s[-–—]\s|\n/).map(y=>y.trim().split(/\s+/).filter(Boolean)).filter(y=>y.length);if(!i.flat().length)return;const r=this.atlas,o=this.brandAll?"brand":"serif",l=y=>[...y].map(R=>r.slot(R,o)),c=(y,R)=>l(y).reduce((C,E)=>C+r.adv(E)*R,0);let u=Kt(this.H*n,40,200),h=[];for(let y=0;y<12;y++){const R=this.focus.w*.86,C=u*.3;h=[];let E=!0;for(const b of i){let x=[],M=0;for(const I of b){const V=c(I,u);V>R&&(E=!1),x.length&&M+C+V>R&&(h.push(x),x=[],M=0),M+=(x.length?C:0)+V,x.push(I)}x.length&&h.push(x)}if(E&&h.length*u*1.05<=this.H*.62)break;u*=.86}const d=this.time,f=[],g=Math.random(),_=u*1.02,m=e*this.H+(h.length-1)*_/2;let p=0;h.forEach((y,R)=>{const E=[...y.join(" ")].map(M=>M===" "?-1:r.slot(M,o)),b=E.reduce((M,I)=>M+(I<0?u*.3:r.adv(I)*u),0);let x=this.focus.cx-b/2;for(const M of E){const I=M<0?u*.3:r.adv(M)*u;if(M>=0){const V=this._allocParticle(!0);if(V<0)break;this.state[V]=yi,this.grp[V]=g,this.tx[V]=x+I/2,this.ty[V]=m-R*_,this.tz[V]=0,this.trot[V]=0,this.tsize[V]=u,this.talpha[V]=1,this.pslot[V]=M,this.ptint[V]=0,this.paccent[V]=0,this.delay[V]=d+.15+p*.05,this.birth[V]=this.delay[V]+.7,this.level[V]=.35,f.push(V),p++}x+=I}});const w=Math.max(...h.map(y=>c(y.join(" "),u)+u*.3*(y.length-1)))/2,S=u*.35;this.title={text:t,idx:f,rect:{x0:this.focus.cx-w-S,x1:this.focus.cx+w+S,y0:m-(h.length-1)*_-u*.62-S,y1:m+u*.62+S}},this.metaDirty=!0,this.onTransition?.(.6)}dissolveTitle(t=2.4){if(!this.title)return;const e=this.time,n=this.title.idx.filter(i=>this.state[i]===yi).sort(()=>Math.random()-.5);n.forEach((i,s)=>{this.state[i]=ye;const r=e+s/Math.max(1,n.length)*t+Math.random()*.15;this.breaking.push({i,jumpAt:r,at:r+.3+Math.random()*.3,span:this.H*.07})}),this.title.rect&&(this.titleFade={rect:this.title.rect,until:e+t+.5}),this.title=null,this.onTransition?.(.5)}crumbleCells(t,e){const n=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!n.length||!t.length)return;const i=this.time,s="brand",r=[...t].sort((l,c)=>c.y-l.y||l.x-c.x);let o=0;for(const l of r){const c=this._allocParticle(!1);if(c<0)break;const u=this.atlas.slot(n[o++%n.length],s),h=l.s*2.9;this.state[c]=ye,this.grp[c]=Math.random(),this.px[c]=this.tx[c]=l.x,this.py[c]=this.ty[c]=l.y,this.pz[c]=this.tz[c]=0,this.vx[c]=this.vy[c]=this.vz[c]=0,this.rot[c]=this.trot[c]=0,this.size[c]=this.tsize[c]=h,this.alpha[c]=this.talpha[c]=1,this.slot[c]=u,this.pslot[c]=-1,this.tint[c]=this.ptint[c]=0,this.accent[c]=this.paccent[c]=0,this.delay[c]=i,this.birth[c]=i-10,this.level[c]=.35;const d=i+l.at;this.breaking.push({i:c,jumpAt:d+.12+Math.random()*.25,at:d+.45+Math.random()*.4,span:l.s*5,fall:!0})}this.metaDirty=!0,this.onTransition?.(.5)}assembleCells(t,e,{travel:n=1.1}={}){const i=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!i.length||!t.length)return;const s=this.time,r="brand",o=this.focus||{x0:-this.W/2,w:this.W},l=[...t].sort((u,h)=>h.y-u.y||u.x-h.x);let c=0;for(const u of l){const h=this._allocParticle(!1);if(h<0)break;const d=u.s*2.2;this.state[h]=ye,this.grp[h]=Math.random(),this.px[h]=o.x0+Math.random()*o.w+(Math.random()-.5)*this.H*.3,this.py[h]=(Math.random()-.5)*this.H*1.3,this.pz[h]=this.tz[h]=0,this.tx[h]=u.x,this.ty[h]=u.y,this.vx[h]=this.vy[h]=this.vz[h]=0,this.rot[h]=this.trot[h]=0,this.size[h]=this.tsize[h]=d,this.talpha[h]=1,this.alpha[h]=0,this.pslot[h]=this.atlas.slot(i[c++%i.length],r),this.ptint[h]=0,this.paccent[h]=0,this.delay[h]=s+Math.max(0,u.at-n),this.birth[h]=this.delay[h],this.level[h]=.35,this.breaking.push({i:h,at:s+u.at+.05})}this.metaDirty=!0,this.onTransition?.(.5)}clearTitle(){if(this.title){for(const t of this.title.idx)this.state[t]===yi&&(this.state[t]=Oe,this.pslot[t]=-1,this.vx[t]=(Math.random()-.5)*60,this.vy[t]=10+Math.random()*50,this.life[t]=0);this.title=null,this.onTransition?.(.4)}}wordsDelta(t,e){if(!e)return;this.wordSeen.add(t);const n=(this.wordBufs.get(t)||"")+e,i=n.split(/\s+/),s=/\s$/.test(n)?"":i.pop();for(const r of i)r&&this.placeWord(r);this.wordBufs.set(t,s)}completeWords(t,e){if(this.wordSeen.has(t)){const n=this.wordBufs.get(t);n&&this.placeWord(n)}else for(const n of String(e||"").split(/\s+/))n&&this.placeWord(n);this.wordBufs.delete(t),this.wordSeen.delete(t),this.addCorpus(e)}_wallInit(){const t=Math.round(Kt(this.wallRows,12,90)),e=this.H*.94/t,n=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*e*1.62,i=Math.floor(this.W*.96/n);this.wall={rowsN:t,colsN:i,rh:e,cw:n,x0:-(i*n)/2,y0:t*e/2,occ:new Int32Array(t*i).fill(-1),cursor:0,words:new Map,nextId:0},this._markSeams(this.wall)}_placeWallWord(t,e){this.wall||this._wallInit();const n=this.wall,i=this.wallUpper?t.toUpperCase():t,s=[...i].length,r=Math.random();let o=r<.72?1:r<.93?2:3;for(e&&(o=Math.max(o,this.rms>.6?3:2));o>1&&(s+1)*o>n.colsN;)o--;const l=Math.min(n.colsN,s*o),c=o,u=(E,b)=>{if(E+o>n.rowsN||b+l>n.colsN)return!1;for(let x=0;x<o;x++)for(let M=-1;M<l+c&&b+M<n.colsN;M++)if(!(b+M<0)&&n.occ[(E+x)*n.colsN+b+M]!==-1)return!1;return!0},h=n.rowsN*n.colsN;let d=-1;for(let E=0;E<h;E++){const b=(n.cursor+E)%h;if(u(b/n.colsN|0,b%n.colsN)){d=b;break}}if(d<0){let E=n.cursor/n.colsN|0,b=n.cursor%n.colsN;b+l>n.colsN&&(E++,b=0),E+o>n.rowsN&&(E=0),d=E*n.colsN+b}const f=d/n.colsN|0,g=d%n.colsN,_=new Set;for(let E=0;E<o;E++)for(let b=0;b<l+c&&g+b<n.colsN;b++){const x=n.occ[(f+E)*n.colsN+g+b];x!==-1&&_.add(x)}for(const E of _)this._wallEvict(E);const m=n.nextId++,p=[];for(let E=0;E<o;E++)for(let b=0;b<l&&g+b<n.colsN;b++){const x=(f+E)*n.colsN+g+b;n.occ[x]=m,p.push(x)}n.cursor=(d+l+c)%h;const w=this.time,S=.5+Math.random()*.5,y=Kt(Math.max(.15,this.rms),0,1),R=n.rh*o*1.62,C=[];[...i].forEach((E,b)=>{if(b*o>=l)return;const x=this._allocParticle();x<0||(this.state[x]=ye,this.grp[x]=0,this.slot[x]=this.atlas.slot(E,this._k("mono")),this.pslot[x]=-1,this.tint[x]=Math.random()*.3,this.accent[x]=0,this.tx[x]=n.x0+(g+b*o+o/2)*n.cw,this.ty[x]=n.y0-(f+o/2)*n.rh,this.tz[x]=0,this.trot[x]=0,this.tsize[x]=R,this.talpha[x]=S,this.px[x]=this.tx[x],this.py[x]=this.ty[x],this.pz[x]=0,this.vx[x]=this.vy[x]=this.vz[x]=0,this.rot[x]=0,this.size[x]=R,this.alpha[x]=0,this.delay[x]=w+b*.03,this.birth[x]=this.delay[x],this.level[x]=y*.5,this.words.push(x),C.push(x))}),n.words.set(m,{cells:p,idx:C}),this.metaDirty=!0}_placeArtistWord(t){this.wall||this._wallInit();const e=this.wall;e.order=e.order||[];const n=this.wallUpper?t.toUpperCase():t,i=[...n].length,s=Math.random();let r=s<.42?1:s<.64?2:s<.79?3:s<.89?5:s<.96?8:12;const o=Sn(t);for((this.keywords.has(o)||this.rms>.7)&&(r=Math.max(r,5)),ga.has(o)||o.length<=2?r=Math.min(r,2):o.length<=3&&(r=Math.min(r,3));r>1&&(i*r>e.colsN*.92||r>e.rowsN*.4);)r--;const l=this.artistCross&&Math.random()<.5&&i*r<=e.rowsN,c=l?r:i*r,u=l?i*r:r,h=(b,x)=>{if(!this.shape||!this.backdrop)return!1;for(let M=0;M<i;M++){const I=e.x0+(x+(l?0:M*r)+r/2)*e.cw,V=e.y0-(b+(l?M*r:0)+r/2)*e.rh,G=e.rh*r*.5;for(const[z,U]of[[0,0],[-G,-G],[G,-G],[-G,G],[G,G]])if(!this._shapeHides(I+z,V+U))return!0}return!1},d=(b,x)=>{if(b<0||x<0||b+u>e.rowsN||x+c>e.colsN||h(b,x))return!1;for(let M=-1;M<=u;M++){const I=b+M;if(!(I<0||I>=e.rowsN))for(let V=-1;V<=c;V++){const G=x+V;if(!(G<0||G>=e.colsN)&&e.occ[I*e.colsN+G]!==-1)return!1}}return!0};let f=null;for(let b=0;b<4&&!f;b++){for(let x=0;x<160;x++){const M=Math.floor(Math.random()*(e.rowsN-u+1)),I=Math.floor(Math.random()*(e.colsN-c+1));if(d(M,I)){f=[M,I];break}}if(!f)for(let x=0;x<3&&e.order.length;x++)this._wallBreak(e.order.shift())}if(!f)return;const[g,_]=f,m=e.nextId++,p=[];for(let b=0;b<u;b++)for(let x=0;x<c;x++){const M=(g+b)*e.colsN+_+x;e.occ[M]=m,p.push(M)}const w=this.time,S=e.rh*r*1.62,y=[],R=r>=5&&(this.keywords.has(Sn(t))||Math.random()<.35)?1:0;[...n].forEach((b,x)=>{const M=this._allocParticle();M<0||(this.state[M]=ye,this.grp[M]=0,this.pslot[M]=this.atlas.slot(b,this._k("mono")),this.ptint[M]=0,this.paccent[M]=R,this.tx[M]=e.x0+(_+(l?0:x*r)+r/2)*e.cw,this.ty[M]=e.y0-(g+(l?x*r:0)+r/2)*e.rh,this.tz[M]=0,this.trot[M]=this.rot[M]=0,this.tsize[M]=this.size[M]=S,this.talpha[M]=r>=5?1:.6+Math.random()*.4,this.px[M]=this.tx[M]+(Math.random()-.5)*e.cw*Math.min(10,r*2),this.py[M]=this.ty[M],this.pz[M]=0,this.vx[M]=this.vy[M]=this.vz[M]=0,this.alpha[M]=0,this.delay[M]=w+x*.03,this.birth[M]=this.delay[M],this.level[M]=.2,this.words.push(M),y.push(M))}),e.words.set(m,{cells:p,idx:y}),e.order.push(m),this.metaDirty=!0,this.onTransition?.(r>=5?.3:.1);let C=0,E=0;for(let b=0;b<e.occ.length;b++)e.occ[b]!==-2&&E++,e.occ[b]>=0&&C++;if(C/E>.45)for(;e.order.length>1&&C/E>.3;){const b=e.order.shift();C-=e.words.get(b)?.cells.length||0,this._wallBreak(b)}}_wordK(t,e=[.45,.68,.82,.92,.98]){const n=Math.random(),i=Sn(t);let r=[1,2,3,5,8,12][e.findIndex(o=>n<o)]??12;return(this.keywords.has(i)||this.rms>.7)&&(r=Math.max(r,5)),ga.has(i)||i.length<=2?r=Math.min(r,2):i.length<=3&&(r=Math.min(r,3)),r}_spawnLetters(t,e,n,{accent:i=0,alpha:s=1}={}){const r=this.time,o=[];return[...t].forEach((l,c)=>{const u=this._allocParticle();if(u<0)return;const h=n(c);this.state[u]=ye,this.grp[u]=0,this.pslot[u]=this.atlas.slot(l,this._k("mono")),this.ptint[u]=0,this.paccent[u]=i,this.tx[u]=h.tx,this.ty[u]=h.ty,this.px[u]=h.px??h.tx,this.py[u]=h.py??h.ty,this.tz[u]=this.pz[u]=0,this.trot[u]=this.rot[u]=0,this.tsize[u]=this.size[u]=e,this.talpha[u]=s,this.alpha[u]=0,this.vx[u]=this.vy[u]=this.vz[u]=0,this.delay[u]=r+c*.03,this.birth[u]=this.delay[u],this.level[u]=.2,o.push(u)}),this.metaDirty=!0,o}_placeFlowWord(t){this.wall||this._wallInit();const e=this.wall,n=this.wallUpper?t.toUpperCase():t,i=[...n].length;return this.flowMode==="sedimento"?this._placeSediment(t,n,i,e):this._placeScore(t,n,i,e)}_placeSediment(t,e,n,i){let s=Math.min(5,this._wordK(t,[.42,.7,.88,1,1]));for(;s>1&&n*s>i.colsN*.9;)s--;const r=Math.min(i.colsN,n*s+(s>1?1:0));i.sky=i.sky||new Int32Array(i.colsN);let o=0,l=1/0;for(let d=0;d<48;d++){const f=Math.floor(Math.random()*(i.colsN-r+1));if(d<44&&this._crossesSeam(i.x0+f*i.cw,i.x0+(f+r)*i.cw,i.cw*.5))continue;let g=0;for(let m=f;m<f+r;m++)g=Math.max(g,i.sky[m]);const _=g+Math.random()*1.5;_<l&&(l=_,o=f)}const c={text:e,k:s,c0:o,wC:r,idx:[],accent:s>=5&&Math.random()<.4?1:0},u=i.rh*s*1.62;c.idx=this._spawnLetters(e,u,()=>({tx:0,ty:0}),{accent:c.accent,alpha:s>=5?1:.8}),this.flow.push(c),this._restack(!0,c);let h=0;for(let d=0;d<i.colsN;d++)h=Math.max(h,i.sky[d]);if(h>i.rowsN*.5){const d=Math.max(1,Math.ceil(this.flow.length*.25));for(const f of this.flow.splice(0,d))this._breakLetters(f.idx,this.time,i.cw*4);this._restack(!1),this.onTransition?.(.12)}}_restack(t,e=null){const n=this.wall;t||n.sky.fill(0);const i=t?[e]:this.flow;for(const s of i){let r=0;for(let l=s.c0;l<s.c0+s.wC;l++)r=Math.max(r,n.sky[l]);for(let l=s.c0;l<s.c0+s.wC;l++)n.sky[l]=r+s.k;const o=-n.y0+(r+s.k/2)*n.rh;s.idx.forEach((l,c)=>{this.tx[l]=n.x0+(s.c0+c*s.k+s.k/2)*n.cw,this.ty[l]=o,this.px[l]=this.tx[l],this.py[l]=t?Math.min(this.H/2,o+(5+s.k)*n.rh):o})}}_placeScore(t,e,n,i){if(!this.lanes){const f=[1,3,2,5,1];let g=(f.reduce((_,m)=>_+m*i.rh,0)+i.rh*2.6*(f.length-1))/2;this.lanes=f.map((_,m)=>{const p={k:_,y:g-_*i.rh/2,v:this.H*(.4/(.6+_*.3))*(m%2?1:1.15),cur:0,tail:-1/0};return g-=_*i.rh+i.rh*2.6,p})}const s=this._wordK(t,[.4,.62,.8,.95,1]),r=this.lanes.slice().sort((f,g)=>Math.abs(f.k-s)-Math.abs(g.k-s)||f.tail-g.tail)[0],o=r.k,l=i.rh*o*1.62,c=i.cw*o,u=c*n,h=Math.max(this.W*(-.1+Math.random()*.3),r.tail+c*1.2);r.tail=h+u;const d={lane:r,x:h,width:u,adv:c,idx:[]};d.idx=this._spawnLetters(e,l,f=>({tx:h+c*(f+.5),ty:r.y}),{accent:o>=5&&Math.random()<.5?1:0,alpha:o>=3?1:.8}),this.flow.push(d)}_flowUpdate(t){if(this.flowMode==="partitura"){this.flowLead=0;for(const e of this.lanes||[]){const n=Math.max(0,e.tail-this.W/2)/(this.W*.25);e.cur=e.v*(1+n),e.tail-=e.cur*t,this.flowLead=Math.max(this.flowLead,e.cur*.2)}for(let e=this.flow.length-1;e>=0;e--){const n=this.flow[e];if(n.x-=n.lane.cur*t,n.idx.forEach((i,s)=>{this.state[i]===ye&&(this.tx[i]=n.x+n.adv*(s+.5),this.px[i]=this.tx[i])}),n.x+n.width<-this.W/2-n.adv){for(const i of n.idx)this.state[i]===ye&&(this.state[i]=Oe,this.alpha[i]=0,this.pslot[i]=-1);this.flow.splice(e,1)}}}}clearFlow(){for(const t of this.flow)this._breakLetters(t.idx,this.time,(this.wall?.cw||10)*8);this.flow=[],this.lanes=null,this.wall&&(this.wall.sky=null)}_wallBreak(t){const e=this.wall,n=e&&e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);this._breakLetters(n.idx,this.time,e.cw*10),e.words.delete(t),e.order&&(e.order=e.order.filter(i=>i!==t))}}breakWordsOverShape(){const t=this.wall||{words:new Map};if(!this.shape||!this.backdrop)return;const e=n=>{const i=this.tsize[n]*.32;for(const[s,r]of[[0,0],[-i,-i],[i,-i],[-i,i],[i,i]])if(!this._shapeHides(this.tx[n]+s,this.ty[n]+r))return!0;return!1};for(const[n,i]of[...t.words])i.idx.some(s=>this.state[s]===ye&&e(s))&&this._wallBreak(n);for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].idx.some(i=>this.state[i]===ye&&e(i))&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}dissolveBackdrop(t=2.6){const e=this.backdrop,n=this.time;if(e){for(const i of e.cells){if(i.i<0)continue;const s=i.i;if(i.i=-1,this.state[s]!==Nn)continue;this.state[s]=ye;const r=n+Math.random()*t;this.breaking.push({i:s,jumpAt:r,at:r+.25+Math.random()*.3,span:e.cw*8})}this.clearWallFx()}}_wallEvict(t){const e=this.wall,n=e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);for(const i of n.idx)this.state[i]===ye&&(this.state[i]=Oe,this.vy[i]=-10-Math.random()*20,this.life[i]=0);e.words.delete(t)}}placeWord(t){const e=String(t).replace(/^[^\p{L}\p{N}¿¡]+|[^\p{L}\p{N}?!]+$/gu,"");if(!e)return;if(this.maskNext=0,this.sparseMode){this._placeSparse(e);return}if(this.artistWall){this._placeArtistWord(e);return}if(this.flowMode){this._placeFlowWord(e);return}if(this.wordsToBackdrop&&this.backdropOn){this._bdWrite(e);return}if(this.wallMode){const R=this.keywords.has(Sn(e))||this.rms>.55||e.length>=9&&Math.random()<.3;this._placeWallWord(e,R);return}const n=this.atlas,s=Kt(this.H*.034,20,52)*(.72+Math.pow(Math.random(),1.8)*1.05),r=[...this._u(e)].map(R=>n.slot(R,this._k("serif"))),o=r.reduce((R,C)=>R+n.adv(C)*s,0),l=this.W*.05,c=this.H*.07,u=s*.35;let h=null,d=1/0;for(let R=0;R<56&&d>0;R++){const C=-this.W/2+l+o/2+Math.random()*Math.max(1,this.W-2*l-o),E=-this.H/2+c+Math.random()*(this.H-2*c),b={x0:C-o/2-u,x1:C+o/2+u,y0:E-s*.45-u,y1:E+s*.45+u};let x=0;for(const M of this.wordRects){const I=Math.min(b.x1,M.x1)-Math.max(b.x0,M.x0),V=Math.min(b.y1,M.y1)-Math.max(b.y0,M.y0);I>0&&V>0&&(x+=I*V*M.w)}x<d&&(d=x,h={x:C,y:E,r:b})}for(const R of this.wordRects)R.w*=.995;if(d>0){const R=h.r;this.wordRects=this.wordRects.filter(C=>{const E=Math.min(R.x1,C.x1)>Math.max(R.x0,C.x0)&&Math.min(R.y1,C.y1)>Math.max(R.y0,C.y0);return E&&this._breakLetters(C.idx||[],this.time,s),!E})}const f={...h.r,w:1,idx:[]};this.wordRects.push(f),this.wordRects.length>700&&this.wordRects.shift();const g=this.time,_=(Math.random()-.5)*.06,m=.42+Math.random()*.45,p=Kt(Math.max(.15,this.rms),0,1),w=Math.random(),S=(w-.5)*40;let y=h.x-o/2;r.forEach((R,C)=>{const E=n.adv(R)*s,b=this._allocParticle();if(b<0)return;this.state[b]=ye,this.grp[b]=w,this.slot[b]=R,this.pslot[b]=-1,this.tint[b]=Math.random()*.25,this.accent[b]=0;const x=y+E/2-h.x;this.tx[b]=h.x+x*Math.cos(_),this.ty[b]=h.y+x*Math.sin(_),this.tz[b]=S,this.trot[b]=_,this.tsize[b]=s,this.talpha[b]=m,this.px[b]=this.tx[b],this.py[b]=this.ty[b]-s*.25,this.pz[b]=this.tz[b],this.vx[b]=this.vy[b]=this.vz[b]=0,this.rot[b]=_,this.size[b]=s,this.alpha[b]=0,this.delay[b]=g+C*.035,this.birth[b]=this.delay[b],this.level[b]=p*.6,this.words.push(b),f.idx.push(b),y+=E}),this.metaDirty=!0}clearWords(){for(const t of this.words)this.state[t]===ye&&(this.state[t]=Oe,this.vx[t]=(Math.random()-.5)*40,this.vy[t]=(Math.random()-.5)*40,this.life[t]=0);this.words=[],this.wordRects=[],this.wall=null,this.wordBufs.clear(),this.wordSeen.clear()}_wallFxStep(t,e=[]){const n=this.backdrop;if(!n)return;let i=!1;for(let s=this.bigWords.length-1;s>=0;s--)t>this.bigWords[s].until&&(this._breakLetters(this.bigWords[s].idx,t,n.cw*6),this.bigWords.splice(s,1),i=!0);t>=this.fxNext&&(this.fxNext=t+2+Math.random()*2.5,this.bigWords.length<5&&this._spawnBigWord(t,e)&&(i=!0,this.onTransition?.(.25))),i&&this.fxVer++}_spawnBigWord(t,e=[]){const n=this.backdrop,i=this.corpus.slice(-1600).split(/\s+/).map(h=>h.replace(/[^\p{L}\p{N}]/gu,"")).filter(h=>h.length>=3&&h.length<=10);if(!i.length)return!1;const s=i.filter(h=>this.keywords.has(Sn(h))),r=s.length&&Math.random()<.5?s:i.slice(-40),o=this._u(r[Math.floor(Math.random()*r.length)]),l=Math.random();let c=l<.55?2:l<.85?3:4;for(;c>1&&o.length*c>n.colsN*.6;)c--;if(c<2||c>n.rowsN/3)return!1;const u=[...o].length;for(let h=0;h<24;h++){const d=Math.floor(Math.random()*(n.rowsN-c+1)),f=Math.floor(Math.random()*(n.colsN-u*c+1));if(this.bigWords.some(p=>f<p.c0+p.len*p.k+2&&f+u*c+2>p.c0&&d<p.r0+p.k+1&&d+c+1>p.r0)||this._crossesSeam(n.x0+f*n.cw,n.x0+(f+u*c)*n.cw,n.cw)||this._bigWordBlocked(d-1,f-1,c+2,u*c+2,e))continue;const _=[],m=this.keywords.has(Sn(o))||Math.random()<.18?1:0;return[...o].forEach((p,w)=>{const S=n.cells[d*n.colsN+f+w*c];if(!S)return;const y=this._allocParticle(!1);y<0||(this.state[y]=ye,this.grp[y]=0,this.tx[y]=S.x+(c-1)*n.cw/2,this.ty[y]=S.y-(c-1)*n.rh/2,this.tz[y]=0,this.px[y]=this.tx[y]+(Math.random()-.5)*n.cw*c*2,this.py[y]=this.ty[y],this.pz[y]=0,this.trot[y]=this.rot[y]=0,this.tsize[y]=this.size[y]=n.size*c,this.talpha[y]=1,this.alpha[y]=0,this.pslot[y]=this.atlas.slot(p,n.kind),this.ptint[y]=0,this.paccent[y]=m,this.delay[y]=t+w*.05,this.birth[y]=this.delay[y],this.level[y]=.1,_.push(y))}),this.bigWords.push({c0:f,r0:d,k:c,len:u,idx:_,until:t+9+Math.random()*10}),this.metaDirty=!0,!0}return!1}_bigWordBlocked(t,e,n,i,s){const r=this.backdrop,o=this.wmask,l=this.shape;for(let c=Math.max(0,t);c<Math.min(r.rowsN,t+n);c++)for(let u=Math.max(0,e);u<Math.min(r.colsN,e+i);u++){const h=c*r.colsN+u;if(o&&o.m.length===r.cells.length&&o.m[h]===1)return!0;const d=r.cells[h];if(s.length&&this._inHoles(d.x,d.y,r.cw*.5,s)||l&&l.pol==="positivo"!==this._shapeHides(d.x,d.y))return!0}return!1}_fxRecompute(t=[]){const e=this.backdrop,n=this.wmask;for(let i=this.bigWords.length-1;i>=0;i--){const s=this.bigWords[i];this._bigWordBlocked(s.r0,s.c0,s.k,s.len*s.k,t)&&(this._breakLetters(s.idx,this.time,e.cw*3),this.bigWords.splice(i,1))}if(e.fx.fill(0),n&&n.any&&n.m.length===e.fx.length)for(let i=0;i<n.m.length;i++)n.m[i]===1&&(e.fx[i]=2);for(const i of this.bigWords)for(let s=i.r0;s<Math.min(e.rowsN,i.r0+i.k);s++)for(let r=i.c0;r<Math.min(e.colsN,i.c0+i.len*i.k);r++)e.fx[s*e.colsN+r]=1;e.fxVer=this.fxVer}_maskUpdate(t){const e=this.backdrop||this._bdGeom();let n=this.wmask;(!n||n.colsN!==e.colsN||n.rowsN!==e.rowsN||n.cw!==e.cw||n.top!==e.top)&&(n=this.wmask={x0:e.x0,top:e.top,cw:e.cw,rh:e.rh,colsN:e.colsN,rowsN:e.rowsN,m:new Uint8Array(e.colsN*e.rowsN),any:!1}),n.m.fill(0),n.any=!1;const i=new Set;for(const u of this.breaking)i.add(u.i);const s=new Set;for(const u of this.bigWords)for(const h of u.idx)s.add(h);const r=(u,h,d,f,g,_=0)=>{const m=Math.max(0,Math.floor((u-d-_-n.x0)/n.cw)),p=Math.min(n.colsN-1,Math.floor((u+d-n.x0)/n.cw)),w=Math.max(0,Math.floor((n.top-h-f)/n.rh)),S=Math.min(n.rowsN-1,Math.floor((n.top-h+f)/n.rh));for(let y=w;y<=S;y++)for(let R=m;R<=p;R++)n.m[y*n.colsN+R]!==1&&(n.m[y*n.colsN+R]=g);w<=S&&m<=p&&(n.any=!0)},o=this.state,l=this.atlas,c=this.flowMode==="partitura";for(let u=1;u<this.N;u++)if(o[u]===ye){if(i.has(u)||this.talpha[u]<=.01)continue;const d=this.tsize[u],f=this.pslot[u]>=0?this.pslot[u]:this.slot[u],g=l.adv(f)*d/2+n.cw*.25,_=d*.31+n.rh*.25,m=s.has(u)?2:1;r(this.tx[u],this.ty[u],g,_,m,c?this.flowLead:0);const p=Math.abs(this.px[u]-this.tx[u]),w=Math.abs(this.py[u]-this.ty[u]);(p>n.cw*.5||w>n.rh*.5)&&r((this.px[u]+this.tx[u])/2,(this.py[u]+this.ty[u])/2,g+p/2,_+w/2,m)}if(this.line)for(const u of this.line.rows)for(const h of u){if(h.i<0||o[h.i]!==ws)continue;const d=this.tsize[h.i];r(this.tx[h.i],this.ty[h.i],l.adv(this.slot[h.i])*d/2+n.cw*.25,d*.36+n.rh*.25,1)}if(n.any)for(const u of this.breaking){const h=u.i;if(t>=u.at||s.has(h))continue;const d=Math.floor((this.px[h]-n.x0)/n.cw),f=Math.floor((n.top-this.py[h])/n.rh);d>=0&&d<n.colsN&&f>=0&&f<n.rowsN&&n.m[f*n.colsN+d]&&(u.jumped=!0,u.at=t)}}clearWallFx(){for(const t of this.bigWords)this._breakLetters(t.idx,this.time,(this.backdrop?.cw||10)*6);this.bigWords=[],this.fxVer++}_breakLetters(t,e,n){for(const i of t)this.state[i]===ye&&(this.tx[i]+=(Math.random()-.5)*n,this.ty[i]+=(Math.random()-.5)*n*.35,this.breaking.push({i,at:e+.25+Math.random()*.35}))}_breakingUpdate(t){if(!this.breaking.length)return;const e=[];for(const n of this.breaking){if(n.jumpAt!=null&&!n.jumped&&t>=n.jumpAt&&(n.jumped=!0,this.tx[n.i]+=(Math.random()-.5)*n.span,this.ty[n.i]+=(Math.random()-.5)*n.span*.35,this.onTransition?.(.12)),t<n.at){e.push(n);continue}if(this.state[n.i]===ye){if(this.state[n.i]=Oe,this.pslot[n.i]=-1,n.fall){this.keepFall[n.i]=1,this.life[n.i]=0,this.vx[n.i]=(Math.random()-.5)*50,this.vy[n.i]=-(10+Math.random()*60);continue}this.alpha[n.i]=0,this.keepFall[n.i]=0}}this.breaking=e}_sparseWallPick(){const t=this.sparseCfg?.reparto;if(!Array.isArray(t)||!this.walls.length)return-1;const e=this.H*1.2,n=this.walls.map((g,_)=>({...g,i:_})).filter(g=>g.x1-g.x0>=e),i=n.length?n:this.walls.map((g,_)=>({...g,i:_})),s=[...new Set(i.map(g=>g.wi))],r=s.map(g=>Math.max(0,+t[g]||0)),o=r.reduce((g,_)=>g+_,0);if(o<=0)return-1;const l=this.sparseWallN||(this.sparseWallN={}),c=s.reduce((g,_)=>g+(l[_]||0),0)+1;let u=-1,h=-1/0;s.forEach((g,_)=>{if(!r[_])return;const m=r[_]/o*c-(l[g]||0)+Math.random()*.01;m>h&&(h=m,u=g)}),l[u]=(l[u]||0)+1;const d=i.filter(g=>g.wi===u);let f=Math.random()*d.reduce((g,_)=>g+_.x1-_.x0,0);return(d.find(g=>(f-=g.x1-g.x0)<=0)||d[d.length-1]).i}_sparseFigure(){const t=["circulo","espiral","diagonal","onda","columna","constelacion"],e=t[Math.floor(Math.random()*t.length)];let n=this.wallFront||0;const i=this._sparseWallPick();if(i>=0)n=i;else if(this.walls.length>1&&Math.random()>=.5){const h=Math.max(...this.walls.map(_=>_.x1-_.x0))*.3,d=this.walls.map((_,m)=>m).filter(_=>_!==n&&this.walls[_].x1-this.walls[_].x0>=h);d.length||d.push(n);const f=d.reduce((_,m)=>_+(this.walls[m].x1-this.walls[m].x0),0);let g=Math.random()*f;n=d.find(_=>(g-=this.walls[_].x1-this.walls[_].x0)<=0)??d[d.length-1]}const s=this.walls[n],r=s.x1-s.x0,o=(s.x0+s.x1)/2,l=e==="circulo"||e==="espiral"?this.H*.75:e==="columna"?this.H*.35:r*.36,c=Math.max(r*.15,r/2-l),u={kind:e,n:0,total:7+Math.floor(Math.random()*4),wx:o,ww:r,cx:o+(Math.random()*2-1)*c,cy:(Math.random()-.5)*this.H*.2,rot:Math.random()*Math.PI*2,last:null,sc:1};if(this.sparseKeep){u.sc=.5;const h=[];for(const f of new Set(this.sparse.map(g=>g.para))){const g=this.sparse.filter(_=>_.para===f);h.push([g.reduce((_,m)=>_+m.x,0)/g.length,g.reduce((_,m)=>_+m.y,0)/g.length])}let d=-1;for(let f=0;f<40;f++){const g=(Math.random()-.5)*this.W*.7,_=(Math.random()-.5)*this.H*.6,m=h.length?Math.min(...h.map(([p,w])=>Math.hypot((p-g)/this.W,(w-_)/this.H))):Math.random();m>d&&(d=m,u.cx=g,u.cy=_)}}return u}_sparsePoint(t){const e=t.n,n=t.total,i=e/Math.max(1,n-1),s=(t.ww??this.W)*t.sc,r=this.H*t.sc;switch(t.kind){case"circulo":{const o=t.rot+e/n*Math.PI*2;return[t.cx+Math.cos(o)*r*.42,t.cy+Math.sin(o)*r*.3]}case"espiral":{const o=t.rot+e*.9,l=r*(.05+.04*e);return[t.cx+Math.cos(o)*l*1.4,t.cy+Math.sin(o)*l]}case"diagonal":return[t.cx+(i-.5)*s*.62,t.cy+(.5-i)*r*.6*(t.rot>Math.PI?1:-1)];case"onda":return[t.cx+(i-.5)*s*.66,t.cy+Math.sin(i*Math.PI*2+t.rot)*r*.22];case"columna":return[t.cx+(e%2?1:-1)*s*.04,t.cy*(1-t.sc)+(.42-i*.84)*r];default:{const o=t.last||[t.cx,t.cy];t.rot+=(Math.random()-.5)*1.4;let l=o[0]+Math.cos(t.rot)*s*.11,c=o[1]+Math.sin(t.rot)*r*.17;return(Math.abs(l-t.cx)>s*.34||Math.abs(c-t.cy)>r*.32||Math.abs(l-(t.wx??0))>(t.ww??this.W)*.42||Math.abs(c)>this.H*.4)&&(t.rot=Math.atan2(t.cy-o[1],t.cx-o[0])+(Math.random()-.5)*.8,l=o[0]+Math.cos(t.rot)*s*.11,c=o[1]+Math.sin(t.rot)*r*.17),[l,c]}}}_sparseLets(t){const e=Kt(+this.sparseCfg.aparecen||100,5,100);if(e>=100||this.sparseKeep)return!0;const n=Sn(t);if(this.keywords.has(n))return!0;const i=ga.has(n)||n.length<=2,s=Kt(i?(e-50)/50:e/50,0,1),r=this.sparseAcc||(this.sparseAcc={enlace:0,peso:1}),o=i?"enlace":"peso";return r[o]+=s,r[o]<1?!1:(r[o]-=1,!0)}_placeSparse(t){const e=this.time;if(!this._sparseLets(t)){/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++;return}(!this.sparseFig||this.sparseFig.n>=this.sparseFig.total)&&(this.sparseFig=this._sparseFigure(),this.sparseFig.id=this.sparseFigN=(this.sparseFigN||0)+1,this.sparseKeep&&(this.sparseFig.total=14+Math.floor(Math.random()*8)));const n=this.sparseFig;let[i,s]=this._sparsePoint(n);n.n++,n.last=[i,s];const r=Kt(this.H*.034,18,48)*1.3,o=Math.random(),l=Sn(t),c=this.keywords.has(l),u=this.sparseCfg.tamanos;let h;u==="iguales"?h=1:u==="poca"?h=c||o>.75?2:1:u==="mucha"?h=o>.95?5:c||o>.86?4:o>.7?3:o>.48?2:1:h=c||o>(this.sparseKeep?.93:.86)?3:o>(this.sparseKeep?.72:.6)?2:1,(ga.has(l)||l.length<=2)&&(h=1);const d=r*h,f=[...this._u(t)].map(U=>this.atlas.slot(U,this._k("mono"))),g=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*d,_=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*r,m=r*1.1,p=g*f.length,w=(n.wx??0)-(n.ww??this.W)/2,S=(n.wx??0)+(n.ww??this.W)/2,y=U=>Math.round((Kt(U,w+p/2+_,Math.max(w+p/2+_,S-p/2-_))-p/2)/_)*_+p/2,R=U=>Math.round(Kt(U,-this.H/2+d,this.H/2-d)/m)*m;i=y(i),s=R(s);const C=(U,O,B)=>Math.abs(U.y-B)<(U.k*r+d)*.62&&Math.abs(U.x-O)<(U.w+p)/2+_,E=(U,O)=>{if(!this.shape||!this.backdrop||!this.backdropOnlyShape)return!1;const B=d*.32;for(let $=0;$<f.length;$++){const st=U-p/2+g*($+.5);for(const[nt,ct]of[[0,0],[-B,-B],[B,-B],[-B,B],[B,B]])if(!this._shapeHides(st+nt,O+ct))return!0}return!1},b=(U,O)=>this.reservedFrac.some(B=>(U+p/2)/this.W+.5>B.x0&&(U-p/2)/this.W+.5<B.x1&&(O+d/2)/this.H+.5>B.y0&&(O-d/2)/this.H+.5<B.y1),x=(U,O)=>!this.sparse.some(B=>C(B,U,O))&&!E(U,O)&&!b(U,O);let M=x(i,s);for(let U=1;U<=12&&!M;U++){const O=R(s+(U%2?1:-1)*Math.ceil(U/2)*m*Math.max(1,h));x(i,O)&&(s=O,M=!0)}if(!M){let U=null,O=1/0;for(let B=0;B<160;B++){const $=.15+B/160*.85,st=y(i+(Math.random()-.5)*this.W*$),nt=R(s+(Math.random()-.5)*this.H*$),ct=Math.hypot((st-i)/this.W,(nt-s)/this.H);ct<O&&x(st,nt)&&(O=ct,U=[st,nt])}U&&([i,s]=U,M=!0)}if(!M){for(let U=0;U<4&&b(i,s);U++){const O=Math.max(...this.reservedFrac.map(B=>B.y1));s=R((O-.5)*this.H+d)}for(let U=this.sparse.length-1;U>=0;U--)C(this.sparse[U],i,s)&&this._breakSparse(this.sparse.splice(U,1)[0],e)}const I=[];f.forEach((U,O)=>{const B=this._allocParticle(!1);B<0||(this.state[B]=ye,this.grp[B]=0,this.tx[B]=i-p/2+g*(O+.5),this.ty[B]=s,this.tz[B]=0,this.px[B]=this.tx[B]+(Math.random()-.5)*_*2*h,this.py[B]=this.ty[B]+(Math.random()-.5)*m*.5,this.pz[B]=0,this.trot[B]=this.rot[B]=0,this.tsize[B]=this.size[B]=d,this.talpha[B]=1,this.alpha[B]=0,this.pslot[B]=U,this.ptint[B]=0,this.paccent[B]=h===3?1:0,this.delay[B]=e+O*.0225,this.birth[B]=this.delay[B],this.level[B]=.1,I.push(B))});const V=this.sparseKeep>0,G=Math.max(2,+this.sparseCfg.vida||13);this.sparse.push({idx:I,x:i,y:s,k:h,w:p,para:this.sparsePara,fig:n.id,sent:this.sparseSent,until:V?1/0:e+G*(.77+Math.random()*.46)}),/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++,this.metaDirty=!0,this.onTransition?.(.18);const z=V?160:this.sparseMax;for(;this.sparse.length>z;)this._breakSparse(this.sparse.shift(),e)}newParagraph(){if(this.sparsePara++,this.sparseSent++,this.sparseFig=null,!this.sparseKeep)return;const t=[...new Set(this.sparse.map(e=>e.para))];for(;t.length>=this.sparseKeep;){const e=t.shift();for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].para===e&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}}_breakSparse(t,e){this._breakLetters(t.idx,e,this.H*.12),this.onTransition?.(.22)}_sparseUpdate(t){for(let e=this.sparse.length-1;e>=0;e--)t>this.sparse[e].until&&this._breakSparse(this.sparse.splice(e,1)[0],t)}wipe(){this.setBackdrop(!1,{fall:!1});for(let t=1;t<this.N;t++)this.keepFall[t]=0,this.state[t]===Oe&&this.rest[t]>0&&this._unrest(t);this.setSceneDensity(0)}clearSparse(){for(const t of this.sparse)this._breakLetters(t.idx,this.time,this.H*.12);this.sparse=[],this.sparseFig=null}stats(){let t=0,e=0,n=0;for(let i=0;i<this.N;i++)this.state[i]===ws?t++:this.state[i]===ni?e++:(this.state[i]===yi||this.state[i]===ye)&&n++;return{total:this.N,visible:this.visible||0,line:t,figure:e,words:n,mode:this.phys.modo,figureName:this.figure?.name||"—",atlas:`${this.atlas.next}/${this.atlas.capacity}`}}}const _h={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fg=new oh(-1,1,1,-1,0,1);class pg extends hn{constructor(){super(),this.setAttribute("position",new Xn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xn([0,2,0,0,2,0],2))}}const mg=new pg;class Jr{constructor(t){this._mesh=new _n(mg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vh extends _s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Jr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class lc extends _s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class gg extends _s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _g{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Qt);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vh(_h),this.copyPass.material.blending=Gn,this.clock=new fh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(r instanceof lc?n=!0:r instanceof gg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vg extends _s{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const xg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ds extends _s{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Qt(t.x,t.y):new Qt(256,256),this.clearColor=new Wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(s,r,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new xn(s,r,{type:Wn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new xn(s,r,{type:Wn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=xg;this.highPassUniforms=zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Qt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=_h;this.copyUniforms=zs.clone(u.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Go,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Wt,this.oldClearAlpha=1,this.basic=new Yr,this.fsQuad=new Jr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Qt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Qt(.5,.5)},direction:{value:new Qt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ds.BlurDirectionX=new Qt(1,0);ds.BlurDirectionY=new Qt(0,1);const Mg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yg extends _s{constructor(){super();const t=Mg;this.uniforms=zs.clone(t.uniforms),this.material=new J0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Jr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function bg(a,t,e,n={}){const i=a.getSize(new Qt),s=new _g(a);s.addPass(new vg(t,e));const r=new ds(i,n.bloomStrength??.55,n.bloomRadius??.32,n.bloomThreshold??.9);s.addPass(r);const o=new vh(ag);return o.uniforms.uGrain.value=n.grain??.055,o.uniforms.uAberration.value=n.aberration??.0022,s.addPass(o),s.addPass(new yg),{composer:s,bloom:r,film:o,setSize(l,c){s.setSize(l,c),r.setSize(l,c)},render(l){o.uniforms.uTime.value=l,s.render()}}}class Sg{constructor(t,e={}){this.url=t,this.handlers=e,this.ws=null,this.backoff=500,this.open=!1,this.lastMessage=0,this._connect(),this._watch=setInterval(()=>{this.open&&performance.now()-this.lastMessage>15e3&&this.send({type:"ping",t:Date.now()}),this.open&&performance.now()-this.lastMessage>3e4&&this.ws?.close()},5e3)}_connect(){let t;try{t=new WebSocket(this.url)}catch{this._schedule();return}this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=500,this.lastMessage=performance.now(),this.handlers.open?.()},t.onmessage=e=>{this.lastMessage=performance.now();let n;try{n=JSON.parse(e.data)}catch{return}const i=this.handlers[n.type];if(i)try{i(n)}catch(s){console.error("[ws] handler",n.type,s)}},t.onclose=()=>{const e=this.open;this.open=!1,e&&this.handlers.close?.(),this._schedule()},t.onerror=()=>{}}_schedule(){clearTimeout(this._t),this._t=setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*1.7,5e3)}send(t){return this.open&&this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}}class wg{constructor(t,e={},{control:n=!1}={}){this.url=t,this.handlers=e,this.control=n,this.paseKey=n?"charlas-sys.control":"charlas-sys.pase",this.open=!1,this.desde=-1,this.ajustesN=-1,this.cronogramaT=0,this.enVivo=null,this.listo=!1,this.vista={en_vivo:!0,aviso:!0,boton:!0},this.salida={mandos:[]},this.pase="";try{this.pase=sessionStorage.getItem(this.paseKey)||""}catch{}this._ui(),this._start()}send(t){if(!this.control)return!0;if(!t||!this.pase)return!1;const e=this.salida;if(t.type==="mando")e.mandos.push({key:t.key||"",action:t.action||""});else if(t.type==="save_settings")e.ajustes=t.settings;else if(t.type==="estado"){if(this.enVivo)return!0;const n=JSON.stringify(t.escena);if(n===this._escenaEnviada&&performance.now()-(this._escenaAt||0)<5e3)return!0;this._escenaEnviada=n,this._escenaAt=performance.now(),e.estado={escena:t.escena,label:t.label||""}}else if(t.type==="cronograma")e.cronograma={fecha:t.fecha||""};else return!1;return clearTimeout(this._tf),this._tf=setTimeout(()=>this._flush(),60),!0}async _flush(){const t=this.salida;if(!(!t.mandos.length&&!t.ajustes&&!t.estado&&!t.cronograma)){this.salida={mandos:[]};try{const{status:e,j:n}=await this._post("ctl",{pase:this.pase,...t});if(e===401)return this._vencido();if(e!==200)throw new Error(n.error||`HTTP ${e}`);typeof n.sala=="boolean"&&this._live(n.sala),this.handlers.enviado?.(t),this._poll()}catch(e){t.ajustes&&!this.salida.ajustes&&(this.salida.ajustes=t.ajustes),this.handlers.error_envio?.(String(e.message||e))}}}_vencido(){this.pase="";try{sessionStorage.removeItem(this.paseKey)}catch{}return this._setOpen(!1),this._gate("La sesión venció. Escribí la contraseña de nuevo.")}setVista(t={}){this.vista={en_vivo:t.en_vivo!==!1,aviso:t.aviso!==!1,boton:t.boton!==!1},this.control||this.vistaBtn.classList.toggle("oculto",!this.vista.boton),this._pintar()}async _post(t,e){const n=await fetch(`${this.url}${this.url.includes("?")?"&":"?"}a=${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),cache:"no-store"});let i={};try{i=await n.json()}catch{}return{status:n.status,j:i}}async _start(){try{const{status:t,j:e}=await this._post("estado",{});if(t===200&&e.configurado===!1)return this._gate("Falta configurar la página: armar config.php con «npm run web:claves» y publicarlo.",!1);if(t===200&&this.control&&e.control===!1)return this._gate("La página de control no tiene contraseña todavía: «npm run web:claves -- --control …» y publicar config.php.",!1)}catch{}this.pase?this._poll():this._gate("")}_ui(){const t=document.createElement("form");t.id="ver-gate",t.innerHTML='<p data-msg></p><input type="password" autocomplete="current-password" placeholder="Contraseña" aria-label="Contraseña"><button type="submit">Entrar</button><p class="err" data-err></p>',t.addEventListener("submit",r=>{r.preventDefault(),this._login(t.querySelector("input").value)});const e=document.createElement("div");e.id="ver-chip";const n=new URLSearchParams(location.search),i=n.get("formato")==="pantalla",s=this.vistaBtn=document.createElement("button");s.id="ver-vista",s.type="button",s.textContent=i?"Vista: mi pantalla · ver la sala completa":"Vista: sala completa · ajustar a mi pantalla",s.addEventListener("click",()=>{i?n.delete("formato"):n.set("formato","pantalla"),location.search=n.toString()}),this.control?(document.body.classList.add("remoto"),document.body.append(t,e)):document.body.append(t,e,s),this.gate=t,this.chip=e}_gate(t,e=!0){clearTimeout(this._t),this.gate.querySelector("[data-msg]").textContent=t||(this.control?"Página de control del show. Escribí la contraseña de control.":"Show en vivo. Escribí la contraseña para entrar."),this.gate.querySelector("input").style.display=e?"":"none",this.gate.querySelector("button").style.display=e?"":"none",this.gate.classList.add("on"),e&&this.gate.querySelector("input").focus()}async _login(t){const e=this.gate.querySelector("[data-err]");e.textContent="";try{const{status:n,j:i}=await this._post(this.control?"ctl_entrar":"entrar",{clave:t});if(n===200&&i.pase){this.pase=i.pase;try{sessionStorage.setItem(this.paseKey,i.pase)}catch{}this.gate.classList.remove("on"),this.gate.querySelector("input").value="",this._poll()}else e.textContent=i.error||`No pude entrar (${n}).`}catch{e.textContent="No pude conectarme. Revisá tu conexión y probá de nuevo."}}_deliver(t){const e=t&&this.handlers[t.type];if(e)try{e(t)}catch(n){console.error("[relé] manejador",t.type,n)}}async _poll(){clearTimeout(this._t);let t=500;try{const{status:e,j:n}=await this._post("sub",{pase:this.pase,desde:this.desde,ajustes_n:this.ajustesN,cronograma_t:this.cronogramaT});if(e===401)return this._vencido();if(e!==200)throw new Error(n.error||`HTTP ${e}`);this._setOpen(!0);const i=n.instantanea,s=i?i.ajustes:n.ajustes;s&&this._deliver({type:"settings",settings:s}),n.cronograma&&(this.cronogramaT=n.cronograma_t||0,this._deliver({...n.cronograma,type:"cronograma"})),this.listo||(this.listo=!0,this.handlers.listo?.()),i?.escena&&this._deliver(i.escena),this.ajustesN=n.ajustes_n??this.ajustesN;for(const r of n.eventos||[])this._deliver(r.m);this.desde=n.n??this.desde,this._live(!!n.en_vivo),n.en_vivo||(t=2500)}catch{this._setOpen(!1),this._live(!1,"Sin conexión con la página. Reintentando…"),t=3e3}this._t=setTimeout(()=>this._poll(),document.hidden?Math.max(t,2e3):t)}_setOpen(t){t!==this.open&&(this.open=t,(t?this.handlers.open:this.handlers.close)?.())}_live(t,e=""){this._msg=e,t!==this.enVivo&&(this.enVivo=t,this._escenaEnviada="",this.handlers.en_vivo?.({en_vivo:t})),this._pintar()}_pintar(){const t=!!this.enVivo,e=this._msg,n=this.control?e||(t?"● Sala transmitiendo · lo que elegís lo hace la sala":"○ Sala sin transmitir · la página web muestra lo que elegís acá"):e||(t?"● EN VIVO":"La sala no está transmitiendo en este momento");this.chip.textContent!==n&&(this.chip.textContent=n),this.chip.classList.toggle("vivo",t);const i=this.control||!!e||(t?this.vista.en_vivo:this.vista.aviso);this.chip.classList.toggle("on",i)}}let Lo=null;async function Eg(a,t=new URL("api.php",location.href).href){Lo||(Lo=fetch(`${t}${t.includes("?")?"&":"?"}a=logos`,{method:"POST",body:"{}",cache:"no-store"}).then(n=>n.ok?n.json():{}).then(n=>n.logos||{}).catch(()=>({})));const e=String(a||"").replace(/^\/+|\/+$/g,"");return((await Lo)[e]||[]).map(n=>new URL(n,t).href)}function Tg(a,t){for(let e=0;e<a;e++){const n=Math.random(),i=Math.random(),s=2*Math.PI*n,r=Math.acos(2*i-1),o=1.2+(Math.random()-.5)*.04;t[e*3]=o*Math.sin(r)*Math.cos(s),t[e*3+1]=o*Math.sin(r)*Math.sin(s),t[e*3+2]=o*Math.cos(r)}}function Ag(a,t){for(let e=0;e<a;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,s=.8,r=(s+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.cos(n),o=(s+Math.cos(n/2)*Math.sin(i)-Math.sin(n/2)*Math.sin(2*i))*Math.sin(n),l=Math.sin(n/2)*Math.sin(i)+Math.cos(n/2)*Math.sin(2*i),c=.95+(Math.random()-.5)*.03;t[e*3]=r*c,t[e*3+1]=o*c,t[e*3+2]=l*c}}function Cg(a,t){for(let e=0;e<a;e++){const n=Math.random()*Math.PI*2,i=(Math.random()-.5)*1,s=1.15,r=(s+i*Math.cos(n/2))*Math.cos(n),o=(s+i*Math.cos(n/2))*Math.sin(n),l=i*Math.sin(n/2),c=1+(Math.random()-.5)*.02;t[e*3]=r*c,t[e*3+1]=l*c,t[e*3+2]=o*c}}function Rg(a,t){for(let e=0;e<a;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,s=.28+(Math.random()-.5)*.06,r=(Math.sin(n)+2*Math.sin(2*n))*.42,o=(Math.cos(n)-2*Math.cos(2*n))*.42,l=-Math.sin(3*n)*.42;t[e*3]=r+s*Math.cos(i)*Math.cos(n),t[e*3+1]=o+s*Math.sin(i),t[e*3+2]=l+s*Math.cos(i)*Math.sin(n)}}function Pg(a,t){for(let e=0;e<a;e++){const n=Math.random()*Math.PI,i=Math.random()*Math.PI,s=1.25,r=s*Math.sin(2*n)*Math.pow(Math.sin(i),2),o=s*Math.sin(n)*Math.sin(2*i),l=s*Math.cos(n)*Math.sin(2*i),c=(Math.random()-.5)*.03;t[e*3]=r+c,t[e*3+1]=o+c,t[e*3+2]=l+c}}function Lg(a,t){for(let e=0;e<a;e++){const n=(Math.random()-.5)*2.2,i=(Math.random()-.5)*2.2,s=n-n*n*n/3+n*i*i,r=i-i*i*i/3+i*n*n,o=n*n-i*i,l=.55+(Math.random()-.5)*.02;t[e*3]=s*l,t[e*3+1]=o*l,t[e*3+2]=r*l}}function Dg(a,t){const e=[];for(let r=-1;r<=1;r+=2)for(let o=-1;o<=1;o+=2)for(let l=-1;l<=1;l+=2)for(let c=-1;c<=1;c+=2)e.push([r,o,l,c]);const n=[];for(let r=0;r<16;r++)for(let o=r+1;o<16;o++){let l=0;for(let c=0;c<4;c++)e[r][c]!==e[o][c]&&l++;l===1&&n.push([e[r],e[o]])}const i=.6,s=.4;for(let r=0;r<a;r++){const o=n[r%n.length],l=Math.random(),c=o[0][0]*(1-l)+o[1][0]*l,u=o[0][1]*(1-l)+o[1][1]*l,h=o[0][2]*(1-l)+o[1][2]*l,d=o[0][3]*(1-l)+o[1][3]*l,f=c*Math.cos(i)-d*Math.sin(i),g=c*Math.sin(i)+d*Math.cos(i),_=u*Math.cos(s)-g*Math.sin(s),m=u*Math.sin(s)+g*Math.cos(s),p=2.4,w=p/(p-m*.4),S=(Math.random()-.5)*.06;t[r*3]=f*w*.75+S,t[r*3+1]=_*w*.75+S,t[r*3+2]=h*w*.75+S}}function Ig(a,t){for(let e=0;e<a;e++){const n=Math.random()*Math.PI*2,i=Math.random()*Math.PI*2,s=1.1,r=.45+(Math.random()-.5)*.04;t[e*3]=(s+r*Math.cos(i))*Math.cos(n),t[e*3+1]=r*Math.sin(i),t[e*3+2]=(s+r*Math.cos(i))*Math.sin(n)}}function Ug(a,t){for(let e=0;e<a;e++){const n=.05+Math.random()*1.95,i=Math.random()*Math.PI*4,s=.9,r=.18,o=Math.sin(n),l=Math.cos(n),c=s*Math.cos(i)*o,u=s*Math.sin(i)*o,h=s*(l+Math.log(Math.tan(n/2)))+r*i-1.1,d=.65,f=(Math.random()-.5)*.03;t[e*3]=c*d+f,t[e*3+1]=h*d+f,t[e*3+2]=u*d+f}}function Ng(a,t){let e=0;for(;e<a;){const n=(Math.random()-.5)*3,i=(Math.random()-.5)*3,s=(Math.random()-.5)*3;if(Math.sqrt(n*n+i*i+s*s)>1.45)continue;const o=Math.sin(n*2.5)*Math.cos(i*2.5)+Math.sin(i*2.5)*Math.cos(s*2.5)+Math.sin(s*2.5)*Math.cos(n*2.5);Math.abs(o)<.4&&(t[e*3]=n*.85,t[e*3+1]=i*.85,t[e*3+2]=s*.85,e++)}}function Fg(a,t){const e=[[-1.1,-.6,.2],[1.1,-.6,-.2],[0,1.2,.4]];for(let n=0;n<a;n++){const i=n%3,s=e[i],r=e[(i+1)%3],o=Math.random(),l=Math.random()*Math.PI*2,c=.18+(Math.random()-.5)*.05,u=s[0]*(1-o)+r[0]*o,h=s[1]*(1-o)+r[1]*o,d=s[2]*(1-o)+r[2]*o;t[n*3]=u+c*Math.cos(l),t[n*3+1]=h+c*Math.sin(l),t[n*3+2]=d+c*Math.cos(l*2)}}function Og(a,t){for(let n=0;n<a;n++){const i=(Math.random()-.5)*2.2,s=(Math.random()-.5)*Math.PI*2,r=Math.sinh(i),o=Math.cosh(i),l=Math.cos(.8)*o*Math.sin(s)+Math.sin(.8)*r*Math.cos(s),c=Math.cos(.8)*o*Math.cos(s)-Math.sin(.8)*r*Math.sin(s),u=Math.cos(.8)*i+Math.sin(.8)*s,h=.5,d=(Math.random()-.5)*.03;t[n*3]=l*h+d,t[n*3+1]=(u-.5)*h+d,t[n*3+2]=c*h+d}}const Dr=[{generate:Ag},{generate:Fg},{generate:Dg},{generate:Pg},{generate:Cg},{generate:Ug},{generate:Ng},{generate:Rg},{generate:Lg},{generate:Og},{generate:Ig},{generate:Tg}];function kg(a,t,e,n,i,s){let r=Math.cos(n),o=Math.sin(n),l=t*r-e*o,c=t*o+e*r,u=a,h=Math.cos(i),d=Math.sin(i),f=u*h+c*d,g=-u*d+c*h,_=l,m=Math.cos(s),p=Math.sin(s),w=f*m-_*p,S=f*p+_*m;return[w,S,g]}const cc=[{minR:1.28,maxR:1.52,rx:.2,ry:.1,rz:0,vSpread:.064,waveAmp:.2},{minR:1.68,maxR:2.24,rx:-.65,ry:.4,rz:.3,vSpread:.28,waveAmp:.36},{minR:2.48,maxR:2.64,rx:.85,ry:-.5,rz:-.2,vSpread:.04,waveAmp:.12},{minR:2.88,maxR:3.6,rx:-.2,ry:-.9,rz:.6,vSpread:.36,waveAmp:.44},{minR:1.44,maxR:1.92,rx:1.25,ry:.8,rz:-.7,vSpread:.16,waveAmp:.24},{minR:3.84,maxR:4.16,rx:-.1,ry:.2,rz:-.1,vSpread:.08,waveAmp:.16}];function zg(a,t,e){for(let n=0;n<a;n++){const i=t+n,s=n%cc.length,r=cc[s],o=Math.random()*Math.PI*2,l=r.minR+Math.random()*(r.maxR-r.minR),c=Math.sin(o*3+s*1.5)*r.waveAmp+(Math.random()-.5)*r.vSpread,u=l*Math.cos(o),h=c,d=l*Math.sin(o),[f,g,_]=kg(u,h,d,r.rx,r.ry,r.rz);e[i*3]=f,e[i*3+1]=g,e[i*3+2]=_}}const ka=26e3,xh=9e3,Ts=ka+xh,hc=120,As=42,Do=54;function Mh(a){let t=a>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function yh(a,t){const e=Math.random;Math.random=Mh(a);try{t()}finally{Math.random=e}}function Bg(a){const t=n=>Math.floor(Mh(n*2654435761)()*Dr.length);let e=t(a);return e===t(a-1)&&(e=(e+1)%Dr.length),e}function uc(a,t){yh((a+1)*7919,()=>{Dr[Bg(a)].generate(ka,t),zg(xh,ka,t)})}const Hg=`
  uniform float uTime; uniform float uProgress; uniform float uVibration; uniform float uMorphProgress; uniform float uRingReveal;
  uniform float uFade; uniform float uGain; uniform vec3 uTint;uniform vec3 uTint2;uniform float uContrast; uniform float uK; uniform float uD; uniform float uPx; uniform vec3 uCenter; uniform mat3 uRot;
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
    vec3 baseColor=vec3(0.45,0.45,0.48);vec3 highlightColor=vec3(0.95,0.95,1.0);vec3 lightDir=normalize(vec3(0.8,1.0,0.5));vec3 normal=normalize(newPos+vec3(0.0001));float diff=max(dot(normal,lightDir),0.0);vec3 sh=mix(baseColor,highlightColor,diff*0.7);sh=clamp(vec3(0.62)+(sh-vec3(0.62))*uContrast,0.0,1.4);vec3 tc=mix(uTint2,uTint,step(0.4,fract(aRandom*7.31)));vColor=sh*tc*uFade*uGain;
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
`,Gg=`
  varying vec3 vColor;
  void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float core=smoothstep(0.5,0.4,d);gl_FragColor=vec4(vColor*core,1.0);}
`;class Vg{constructor(t){this.scene=t,this.group=new Is,this.group.visible=!1,t.add(this.group),this.geo=null,this.clouds=[],this.fade=0,this.tint=new Wt(1,1,1),this.tint2=new Wt(1,1,1),this.contraste=1,this.progress=0,this.cycleN=-1,this.baked=!1,this.reloj=null}_build(){const t=new hn;this.pos=new Float32Array(Ts*3),this.target=new Float32Array(Ts*3);const e=new Float32Array(Ts),n=new Float32Array(Ts);yh(7,()=>{for(let i=0;i<Ts;i++)e[i]=Math.random(),n[i]=i<ka?0:1}),t.setAttribute("position",new Pe(this.pos,3)),t.setAttribute("aTargetPosition",new Pe(this.target,3)),t.setAttribute("aRandom",new Pe(e,1)),t.setAttribute("aType",new Pe(n,1)),this.geo=t}_cloud(){const t=new Le({vertexShader:Hg,fragmentShader:Gg,uniforms:{uTime:{value:0},uProgress:{value:0},uVibration:{value:0},uMorphProgress:{value:0},uRingReveal:{value:1},uFade:{value:0},uGain:{value:1},uTint:{value:new Wt(1,1,1)},uTint2:{value:new Wt(1,1,1)},uContrast:{value:1},uK:{value:160},uD:{value:1200},uPx:{value:1},uCenter:{value:new K},uRot:{value:new qt}},transparent:!1,depthWrite:!0,depthTest:!0}),e=new dh(this.geo,t);return e.frustumCulled=!1,e.renderOrder=-10,this.group.add(e),e}_load(t,e){uc(e?t+1:t,this.pos),uc(t+1,this.target),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aTargetPosition.needsUpdate=!0,this.cycleN=t,this.baked=e}update(t,{on:e,walls:n,H:i,bufH:s,gain:r=1,size:o=1,color:l="#ffffff",color2:c=l,contraste:u=1}){if(l!==this._color||c!==this._color2){this._color=l,this._color2=c;try{this.tint.set(l),this.tint2.set(c)}catch{this.tint.set("#ffffff"),this.tint2.set("#ffffff")}}if(this.contraste=u,this.fade+=((e?1:0)-this.fade)*(1-Math.exp(-t*(e?1.2:2.5))),this.fade<.004&&!e){this.group.visible=!1;return}for(this.geo||this._build();this.clouds.length<n.length;)this.clouds.push(this._cloud());this.clouds.forEach((R,C)=>R.visible=C<n.length),this.group.visible=!0;const h=this.reloj?this.reloj():Date.now()/1e3,d=Math.floor(h/hc),f=h-d*hc;let g=0,_=0,m=0,p=!1;if(f<As)g=f<15?0:(f-15)/(As-15)*.2;else if(f<As+Do)g=.2+Math.pow((f-As)/Do,1.8)*.75;else{const R=f-(As+Do);if(R<12)g=1,_=Math.sin(R/12*Math.PI);else{const C=(R-12)/12;g=1-Math.pow(C,1.5),_=(1-C)*.5,C>=.9?p=!0:m=jr.smoothstep(Math.min(1,C/.9),0,1)}}(d!==this.cycleN||p!==this.baked)&&this._load(d,p),this.progress+=(g-this.progress)*(1-Math.exp(-t*5));const w=h%7200,S=new An,y=new Me;n.forEach((R,C)=>{const E=this.clouds[C].material.uniforms,b=R.x1-R.x0,x=Math.min(i/6.21,b/9)*o;E.uTime.value=w,E.uProgress.value=this.progress,E.uVibration.value=_,E.uMorphProgress.value=m,E.uFade.value=this.fade,E.uGain.value=r,E.uTint.value.copy(this.tint),E.uTint2.value.copy(this.tint2),E.uContrast.value=this.contraste,E.uK.value=x,E.uD.value=7.5*x,E.uPx.value=s/810,E.uCenter.value.set((R.x0+R.x1)/2,0,0),S.set(0,h*.048+C*2.1,h*.018+C*.9),E.uRot.value.setFromMatrix4(y.makeRotationFromEuler(S))})}}class Wg{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="loopdeco",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.blocks=[],this.key="",this.nextAt=0,this.on=!1,window.addEventListener("resize",()=>this.key="")}update(t,{on:e,grilla:n=!0,bloques:i=!0,acento:s="#ccff00",evitar:r=[]}){this.evitar=r.filter(Boolean);const o=this.evitar.map(w=>`${w.x0.toFixed(2)},${w.y0.toFixed(2)},${w.x1.toFixed(2)},${w.y1.toFixed(2)}`).join(";");o!==this.ek&&(this.ek=o,this.blocks=[],this.nextAt=0);const l=e&&(n||i);if(l!==this.on&&(this.on=l,this.canvas.classList.toggle("on",l)),!l)return;const c=wn(),u=Math.min(window.devicePixelRatio||1,2),h=Math.round(c.w*u),d=Math.round(c.h*u),f=kr().walls,g=`${h}x${d}|${n}|${i}|${s}|${f.map(w=>w.x0.toFixed(3)).join(",")}`;let _=!1;g!==this.key&&(this.key=g,this.canvas.width=h,this.canvas.height=d,this.blocks=[],this.nextAt=0,_=!0);const m=d/15;if(i&&t>=this.nextAt&&(this.nextAt=t+700+Math.random()*900,this._shuffle(f,h,d,m),_=!0),!_)return;const p=this.g;if(p.clearRect(0,0,h,d),n){p.strokeStyle="rgba(255,255,255,0.075)",p.lineWidth=Math.max(1,Math.round(u)),p.beginPath();for(const w of f){const S=w.x0*h,y=w.x1*h;for(let R=S;R<=y+.5;R+=m)p.moveTo(Math.round(R)+.5,0),p.lineTo(Math.round(R)+.5,d)}for(let w=0;w<=d+.5;w+=m)p.moveTo(0,Math.round(w)+.5),p.lineTo(h,Math.round(w)+.5);p.stroke()}if(i){p.fillStyle=s;for(const w of this.blocks)p.fillRect(Math.round(w.x),Math.round(w.y),Math.ceil(m),Math.ceil(m))}}_shuffle(t,e,n,i){const r=l=>{const c=l.x0*e,u=Math.max(4,Math.floor((l.x1-l.x0)*e/i));let h,d;for(let f=0;f<40;f++){h=Math.floor(Math.random()*u),d=Math.floor(Math.random()*15);const g=(c+(h+.5)*i)/e,_=(d+.5)*i/n,m=this.evitar.some(S=>g>S.x0&&g<S.x1&&_>S.y0&&_<S.y1),p=Math.abs((h+.5)/u-.5)*2,w=Math.abs((d+.5)/15-.5)*2;if(!m&&(this.evitar.length||p>.55||w>.6||Math.random()<.25))return{wall:l,c:h,r:d,x:c+h*i,y:d*i}}return null},o=l=>Math.round(Math.min(22,Math.max(8,(l.x1-l.x0)*e/n*3.2)));if(!this.blocks.length){for(const l of t)for(let c=o(l);c>0;){const u=r(l);if(c--,!!u&&(this.blocks.push(u),c>0&&Math.random()<.55)){const h={...u,c:u.c+(Math.random()<.5?1:-1),r:u.r+(Math.random()<.5?1:-1)};h.x=l.x0*e+h.c*i,h.y=h.r*i;const d=(h.x+i/2)/e,f=(h.y+i/2)/n;!this.evitar.some(_=>d>_.x0&&d<_.x1&&f>_.y0&&f<_.y1)&&h.r>=0&&h.r<15&&h.x>=l.x0*e&&h.x+i<=l.x1*e+1&&(this.blocks.push(h),c--)}}return}for(let l=0;l<this.blocks.length;l++){if(Math.random()>=.25)continue;const c=r(this.blocks[l].wall);c&&(this.blocks[l]=c)}}}const Ie=a=>+a.toFixed(1);function ke(a,t,e){return`M ${Ie(a+e)} ${t} A ${e} ${e} 0 1 0 ${Ie(a-e)} ${t} A ${e} ${e} 0 1 0 ${Ie(a+e)} ${t} Z`}function ai(a,t,e,n,i=0){const s=i*Math.PI/180,r=Math.cos(s)*e,o=Math.sin(s)*e;return`M ${Ie(a+r)} ${Ie(t+o)} A ${e} ${n} ${i} 1 0 ${Ie(a-r)} ${Ie(t-o)} A ${e} ${n} ${i} 1 0 ${Ie(a+r)} ${Ie(t+o)} Z`}function On(a){return"M "+a.map(([t,e])=>`${Ie(t)} ${Ie(e)}`).join(" L ")+" Z"}function bh(a){return"M "+a.map(([t,e])=>`${Ie(t)} ${Ie(e)}`).join(" L ")}function $g(a,t,e,n,i,s=-Math.PI/2){const r=[];for(let o=0;o<e*2;o++){const l=o%2?i:n,c=s+o*Math.PI/e;r.push([a+Math.cos(c)*l,t+Math.sin(c)*l])}return On(r)}function Xg(a,t,e,n,i){const s=[],r=Math.round(e*90);for(let o=0;o<=r;o++){const l=o/r,c=l*e*Math.PI*2,u=n+(i-n)*l;s.push([a+Math.cos(c)*u,t+Math.sin(c)*u])}return bh(s)}function Io(a,t,e,n,i=30,s=482){const r=[];for(let o=0;o<=120;o++){const l=o/120,c=i+(s-i)*l;r.push([c,a+Math.sin(l*e*Math.PI*2+n)*t*(.55+.45*Math.sin(l*Math.PI))])}return bh(r)}function qg(){const a=[];for(let t=0;t<16;t++){const e=t/16*Math.PI*2,n=128,i=t%2?196:232;a.push({d:`M ${Ie(256+Math.cos(e)*n)} ${Ie(256+Math.sin(e)*n)} L ${Ie(256+Math.cos(e)*i)} ${Ie(256+Math.sin(e)*i)}`,op:"stroke",width:16})}return a}function jg(){const a=[];for(let t=0;t<7;t++){const e=t/7*Math.PI*2-Math.PI/2;a.push({d:ai(256+Math.cos(e)*82,196+Math.sin(e)*82,70,38,e*180/Math.PI),op:"fill"})}return a}const Aa={luna:[{d:"M 330 78 A 180 180 0 1 0 330 434 A 220 220 0 0 1 330 78 Z",op:"fill"}],corazon:[{d:"M 256 446 C 120 344 40 262 40 170 C 40 100 95 58 155 58 C 200 58 235 84 256 124 C 277 84 312 58 357 58 C 417 58 472 100 472 170 C 472 262 392 344 256 446 Z",op:"fill"}],gota:[{d:"M 256 42 C 256 42 384 214 384 318 C 384 394 326 456 256 456 C 186 456 128 394 128 318 C 128 214 256 42 256 42 Z",op:"fill"}],ojo:[{d:"M 30 256 Q 256 52 482 256 Q 256 460 30 256 Z",op:"fill"},{d:ke(256,256,92),op:"cut"},{d:ke(256,256,54),op:"fill"}],sol:[{d:ke(256,256,98),op:"fill"},...qg()],estrella:[{d:$g(256,268,5,232,94),op:"fill"}],espiral:[{d:Xg(256,256,4.2,10,222),op:"stroke",width:22}],ola:[{d:Io(150,46,1.6,0),op:"stroke",width:20},{d:Io(250,56,1.6,.9),op:"stroke",width:24},{d:Io(352,46,1.6,1.8),op:"stroke",width:20}],arbol:[{d:On([[236,470],[242,300],[210,250],[226,244],[252,282],[286,228],[300,236],[270,300],[276,470]]),op:"fill"},{d:ke(256,170,96),op:"fill"},{d:ke(170,214,70),op:"fill"},{d:ke(342,214,70),op:"fill"},{d:ke(196,124,62),op:"fill"},{d:ke(318,124,62),op:"fill"}],pajaro:[{d:"M 34 232 C 116 146 200 156 256 252 C 312 156 396 146 478 232 C 394 202 322 216 272 292 L 256 312 L 240 292 C 190 216 118 202 34 232 Z",op:"fill"}],pez:[{d:"M 70 256 C 150 140 316 140 382 256 C 316 372 150 372 70 256 Z",op:"fill"},{d:"M 376 256 L 474 168 L 446 256 L 474 344 Z",op:"fill"},{d:ke(148,236,13),op:"cut"}],hoja:[{d:"M 256 36 C 384 120 426 300 256 476 C 86 300 128 120 256 36 Z",op:"fill"},{d:"M 256 80 L 256 450",op:"stroke",width:8}],flor:[...jg(),{d:ke(256,196,46),op:"fill"},{d:"M 256 260 C 250 330 266 400 252 480",op:"stroke",width:14},{d:ai(300,390,46,18,-30),op:"fill"}],montana:[{d:On([[16,452],[168,168],[236,286],[330,104],[496,452]]),op:"fill"},{d:On([[330,104],[362,166],[342,158],[326,178],[306,152],[300,162]]),op:"cut"}],llama:[{d:"M 256 28 C 302 118 392 170 382 300 C 374 400 312 472 256 472 C 190 472 130 410 132 320 C 134 250 180 220 190 158 C 220 200 226 240 240 250 C 250 180 230 100 256 28 Z",op:"fill"},{d:"M 256 300 C 286 340 300 380 290 414 C 280 444 232 444 222 414 C 212 380 236 350 256 300 Z",op:"cut"}],mariposa:[{d:ai(166,190,110,76,-28),op:"fill"},{d:ai(346,190,110,76,28),op:"fill"},{d:ai(186,330,74,52,34),op:"fill"},{d:ai(326,330,74,52,-34),op:"fill"},{d:ai(256,262,14,120,0),op:"fill"},{d:"M 252 150 C 240 110 214 86 190 76 M 260 150 C 272 110 298 86 322 76",op:"stroke",width:6}],reloj:[{d:ke(256,256,214),op:"fill"},{d:ke(256,256,184),op:"cut"},{d:"M 256 256 L 256 104",op:"stroke",width:18},{d:"M 256 256 L 362 316",op:"stroke",width:22},{d:ke(256,256,20),op:"fill"}],casa:[{d:On([[92,472],[92,250],[256,96],[420,250],[420,472]]),op:"fill"},{d:On([[220,472],[220,352],[292,352],[292,472]]),op:"cut"},{d:On([[138,286],[138,236],[190,236],[190,286]]),op:"cut"},{d:On([[322,286],[322,236],[374,236],[374,286]]),op:"cut"}],mano:[{d:ai(262,340,106,120,0),op:"fill"},{d:"M 196 300 L 176 106",op:"stroke",width:48},{d:"M 244 290 L 238 70",op:"stroke",width:50},{d:"M 290 290 L 302 84",op:"stroke",width:48},{d:"M 330 310 L 362 138",op:"stroke",width:44},{d:"M 172 370 L 90 270",op:"stroke",width:46}],nube:[{d:ke(190,280,82),op:"fill"},{d:ke(282,226,106),op:"fill"},{d:ke(372,290,74),op:"fill"},{d:On([[110,300],[446,300],[446,364],[110,364]]),op:"fill"},{d:"M 150 412 L 130 470 M 230 412 L 210 470 M 310 412 L 290 470 M 390 412 L 370 470",op:"stroke",width:6}]},Ai=Object.keys(Aa),Yg=["La luna se quiebra sobre el agua negra","y cada letra cae como una lluvia lenta","somos un enjambre de voces en la ciudad","el tiempo gira y nos lleva en su remolino","un pájaro de tinta abre sus alas en mi pecho","tus ojos son dos lámparas encendidas en la noche","de tu nombre sólo queda ceniza y polvo"].join(`
`),Kg={lluvia_text_rain:"Lluvia · Utterback",enjambre_lozano:"Enjambre · Lozano-Hemmer",vortice_sandison:"Vórtice · Sandison",dispersion_ceniza:"Ceniza"};class Zg{constructor(t){this.actions=t;const e=document.createElement("div");e.id="debug",e.innerHTML=`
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
    `,document.body.appendChild(e),this.el=e,this.text=e.querySelector("[data-text]"),this.text.value=Yg,this.statusEl=e.querySelector("[data-status]"),this.meter=e.querySelector("[data-meter]"),this.dirEl=e.querySelector("[data-dir]"),this.lineIndex=0,this.status={},this.stats={};const n=e.querySelector("[data-phys]");this.physButtons=us.map((i,s)=>{const r=document.createElement("button");return r.textContent=`${s+1} ${Kg[i]}`,r.onclick=()=>t.physics(i),n.appendChild(r),r}),e.addEventListener("click",i=>{const s=i.target?.dataset?.act;s&&(s==="verse"&&this.nextVerse(),s==="poem"&&t.poem(this.lines()),s==="stop"&&t.stop(),s==="figure"&&t.figure(e.querySelector("[data-fig]").value,e.querySelector("[data-mode]").value,e.querySelector("[data-fill]").value),s==="release"&&t.release())}),t.startOpen&&this.toggle(!0)}lines(){return this.text.value.split(`
`).map(t=>t.trim()).filter(Boolean)}nextVerse(){const t=this.lines();if(!t.length)return;const e=t[this.lineIndex%t.length];this.lineIndex++,this.actions.verse(e)}get isOpen(){return this.el.classList.contains("open")}isTyping(){return this.isOpen&&document.activeElement===this.text}toggle(t){this.el.classList.toggle("open",t??!this.isOpen)}setStatus(t){Object.assign(this.status,t),this._renderStatus()}setStats(t){this.stats=t,this.isOpen&&this._renderStatus(),this.physButtons.forEach((e,n)=>e.classList.toggle("on",us[n]===t.mode))}setLevel(t){this.isOpen&&(this.meter.style.width=`${Math.round(Math.min(1,t)*100)}%`)}setDirection(t){const{verso:e,modo_visual:n,figura:i,fisica:s,relleno:r,tipografia:o,palabras_clave:l,paleta:c,provider:u,latencia_ms:h}=t;this.dirEl.textContent=JSON.stringify({verso:e,modo_visual:n,figura:i,relleno:r,tipografia:o,fisica:s,paleta:c,palabras_clave:l,provider:u,latencia_ms:h},null,1)}_renderStatus(){const t={...this.status,...this.stats},e=i=>["ok","connected","ollama","deepseek"].includes(i)?"ok":["error","reconnecting","offline","unavailable","silencio"].includes(i)?"bad":"",n=[["backend",t.backend],["micrófono",t.mic],["",t.mic_device],["openai",t.openai],["",t.openai_detail],["llm",t.llm],["web en vivo",t.difusion],["fps",t.fps],["calidad",t.calidad],["glifos",t.total?`${t.visible} visibles / ${t.total}`:""],["verso vivo",t.line],["figura",t.figure?`${t.figureName} (${t.figure})`:t.figureName],["física",t.mode],["atlas",t.atlas]];this.statusEl.innerHTML=n.map(([i,s])=>`<b>${i}</b><span class="${e(s)}">${s??"—"}</span>`).join("")}}const Sh=a=>a.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Jg={luna:["luna","lunar","noche","nocturno","eclipse"],corazon:["corazon","amor","latido","pecho","amar","amada","amado","beso"],gota:["lagrima","lagrimas","gota","llorar","llanto","rocio"],ojo:["ojo","ojos","mirada","mirar","pupila","ver","veo"],sol:["sol","luz","dia","amanecer","alba","mediodia","verano"],estrella:["estrella","estrellas","astro","constelacion","cielo"],espiral:["espiral","remolino","vertigo","laberinto","caracol"],ola:["mar","ola","olas","oceano","agua","rio","marea","orilla"],arbol:["arbol","arboles","bosque","raiz","raices","rama","ramas","tronco"],pajaro:["pajaro","pajaros","ave","aves","vuelo","volar","alas","golondrina"],pez:["pez","peces","escama","anzuelo"],hoja:["hoja","hojas","otono"],flor:["flor","flores","rosa","petalo","petalos","jardin","primavera"],montana:["montana","montanas","piedra","cumbre","cerro","volcan"],llama:["fuego","llama","llamas","arder","arde","quemar","hoguera","incendio","vela"],mariposa:["mariposa","mariposas","crisalida","polilla"],reloj:["reloj","hora","horas","minuto","espera","esperar"],casa:["casa","hogar","puerta","ventana","techo","habitacion"],mano:["mano","manos","dedos","tocar","caricia","palma"],nube:["nube","nubes","niebla","bruma","tormenta"]},Qg={lluvia_text_rain:["lluvia","llueve","caer","cae","caen","caida","llanto","lagrimas","peso","descender"],enjambre_lozano:["nosotros","multitud","voces","gente","ciudad","pajaros","abejas","todos","juntos"],vortice_sandison:["tiempo","viento","remolino","girar","gira","vertigo","eterno","universo","cosmos","infinito"],dispersion_ceniza:["ceniza","cenizas","polvo","olvido","olvidar","muerte","morir","humo","ruina","adios","nada"]},wh={ambar:"#E3A14B",carmin:"#B3122E",ninguno:"#C9C4BA"},t_={carmin:["sangre","herida","corazon","rojo","beso","fuego","amor","rosa"],ambar:["sol","luz","oro","dorado","fuego","vela","otono","miel","amanecer"]},e_=new Set("el la los las un una unos unas de del al a en y o u que se su sus mi mis tu tus me te le lo nos es son fue como con por para sin sobre entre hasta desde cuando donde quien ya no si mas pero muy tan este esta eso ese esa hay ha he yo el ella ellos todo toda".split(" ")),qi=[];function n_(a){const t=(a.toLowerCase().match(/[a-záéíóúüñ]+/g)||[]).filter(e=>e.length>2&&!e_.has(Sh(e)));return[...new Set(t)].sort((e,n)=>n.length-e.length).slice(0,6)}function Uo(a){const t=new Set(Sh(a).match(/[a-zñü]+/g)||[]),e=c=>{let u=null,h=0;for(const[d,f]of Object.entries(c)){const g=f.filter(_=>t.has(_)).length;g>h&&([u,h]=[d,g])}return[u,h]};let[n]=e(Jg),[i,s]=e(Qg);i||(i=us[Math.random()*4|0]);let r=n&&s>0?"hibrido":n?"concreto":"simbolico";const o=qi.length;o>=2&&qi[o-1]===r&&qi[o-2]===r&&(r==="simbolico"?(r="hibrido",n=n||Ai[Math.random()*Ai.length|0]):r="simbolico"),qi.push(r),qi.length>4&&qi.shift();let l="ninguno";for(const[c,u]of Object.entries(t_))if(u.some(h=>t.has(h))){l=c;break}return Eh({modo_visual:r,figura:n||Ai[Math.random()*Ai.length|0],svg_paths:[],relleno:"ambos",fisica:{modo:i,intensidad:Math.min(1,.35+.08*t.size),velocidad:.45,turbulencia:i==="dispersion_ceniza"?.7:.4,densidad:.6},paleta:{base:"#F4F1EA",secundario:"#8C8984",acento:wh[l],uso_acento:l==="ninguno"?0:.12},tipografia:"mixta",palabras_clave:n_(a),emocion:"contemplacion",duracion_s:14,verso:a,provider:"local"})}function Eh(a={}){const t=(s,r,o)=>r.includes(s)?s:o,e=(s,r)=>Number.isFinite(+s)?Math.min(1,Math.max(0,+s)):r,n=typeof a.fisica=="object"&&a.fisica?a.fisica:{},i=typeof a.paleta=="object"&&a.paleta?a.paleta:{};return{...a,modo_visual:t(a.modo_visual,["concreto","simbolico","hibrido"],"simbolico"),figura:t(a.figura,Ai,Ai[0]),svg_paths:Array.isArray(a.svg_paths)?a.svg_paths.filter(s=>typeof s=="string").slice(0,3):[],relleno:t(a.relleno,["contorno","volumen","ambos"],"ambos"),fisica:{modo:t(n.modo,us,"lluvia_text_rain"),intensidad:e(n.intensidad,.5),velocidad:e(n.velocidad,.45),turbulencia:e(n.turbulencia,.4),densidad:e(n.densidad,.6)},paleta:{base:/^#[0-9a-f]{6}$/i.test(i.base)?i.base:"#F4F1EA",secundario:/^#[0-9a-f]{6}$/i.test(i.secundario)?i.secundario:"#8C8984",acento:/^#[0-9a-f]{6}$/i.test(i.acento)?i.acento:wh[i.acento]||"#C9C4BA",uso_acento:Math.min(.25,e(i.uso_acento,.06))},tipografia:t(a.tipografia,["serif","mono","mixta"],"mixta"),palabras_clave:Array.isArray(a.palabras_clave)?a.palabras_clave.map(String).slice(0,6):[],duracion_s:Math.min(40,Math.max(6,+a.duracion_s||14)),verso:typeof a.verso=="string"?a.verso:""}}const Ca=[244,241,234],Cs=(a,t)=>(.2126*a[t]+.7152*a[t+1]+.0722*a[t+2])/255;function _a(a,{monocromo:t=!0,maxSide:e=900}={}){const n=a.naturalWidth||a.width,i=a.naturalHeight||a.height,s=Math.min(1,e/Math.max(n,i)),r=Math.max(1,Math.round(n*s)),o=Math.max(1,Math.round(i*s)),l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0,r,o);const u=c.getImageData(0,0,r,o),h=u.data,d=[0,(r-1)*4,(o-1)*r*4,((o-1)*r+r-1)*4],f=d.every(p=>h[p+3]>200),g=[0,1,2].map(p=>d.reduce((w,S)=>w+h[S+p],0)/4);let _=0,m=!1;if(t&&!f){let p=0,w=0;for(let S=0;S<h.length;S+=4)h[S+3]>128&&(p+=Cs(h,S),w++);m=w>0&&p/w<.45;for(let S=0;S<h.length;S+=4)h[S+3]>128&&(_=Math.max(_,m?1-Cs(h,S):Cs(h,S)))}for(let p=0;p<h.length;p+=4){let w=h[p+3]/255;if(f){const S=Math.hypot(h[p]-g[0],h[p+1]-g[1],h[p+2]-g[2]);w*=Math.min(1,Math.max(0,(S-24)/56))}else if(_>0){const S=m?1-Cs(h,p):Cs(h,p);w*=Math.min(1,Math.max(0,(S/_-.18)/.5))}t&&(h[p]=Ca[0],h[p+1]=Ca[1],h[p+2]=Ca[2]),h[p+3]=Math.round(w*255)}return c.putImageData(u,0,0),Th(l)}function Th(a){const t=a.getContext("2d",{willReadFrequently:!0}),{width:e,height:n}=a,i=t.getImageData(0,0,e,n).data;let s=e,r=n,o=-1,l=-1;for(let u=0;u<n;u++)for(let h=0;h<e;h++)i[(u*e+h)*4+3]>16&&(h<s&&(s=h),h>o&&(o=h),u<r&&(r=u),u>l&&(l=u));if(o<0)return a;const c=document.createElement("canvas");return c.width=o-s+1,c.height=l-r+1,c.getContext("2d").drawImage(a,s,r,c.width,c.height,0,0,c.width,c.height),c}function Ah(a,t,e,{gap:n=.22}={}){const i=a.length;if(!i)return[];let s=null;for(let d=1;d<=i;d++){const f=Math.ceil(i/d),g=t/d,_=e/f;let m=1/0;for(const w of a){const S=g*(1-n),y=_*(1-n),R=Math.min(S,y*w);m=Math.min(m,R*(R/w))}const p=m*(1-.04*Math.abs(d-f));(!s||p>s.score)&&(s={cols:d,rows:f,cw:g,ch:_,area:m,score:p})}const{cols:r,rows:o,cw:l,ch:c,area:u}=s,h=[];for(let d=0;d<i;d++){const f=Math.floor(d/r),g=f===o-1?i-f*r:r,_=d-f*r,m=(r-g)*l/2,p=a[d];let w=Math.sqrt(u*p),S=w/p;const y=Math.min(1,l*(1-n)/w,c*(1-n)/S);w*=y,S*=y,h.push({x:m+_*l+(l-w)/2,y:f*c+(c-S)/2,w,h:S})}return h}function i_(a,t=8){const e=Math.max(1,t|0),n=Math.ceil(a.length/e);if(n<=1)return[a];const i=Math.ceil(a.length/n),s=[];for(let r=0;r<a.length;r+=i)s.push(a.slice(r,r+i));return s}function s_(a,t=1600,e=900){const n=Ah(a.map(r=>r.width/r.height),t,e),i=document.createElement("canvas");i.width=t,i.height=e;const s=i.getContext("2d");return a.forEach((r,o)=>s.drawImage(r,n[o].x,n[o].y,n[o].w,n[o].h)),i}class No{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="logostage",document.body.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.cur=null,this.anim=0,this.visible=!1,this.resize(),window.addEventListener("resize",()=>{this.resize(),this.cur&&this.page&&(this.cur=this._render(this.page)),!this.anim&&this.cur&&this._blit(this.cur)})}resize(){const t=Math.min(window.devicePixelRatio||1,2),e=wn();this.canvas.width=Math.round(e.w*t),this.canvas.height=Math.round(e.h*t)}_render(t){const e=this.canvas.width,n=this.canvas.height,i=document.createElement("canvas");i.width=e,i.height=n;const s=i.getContext("2d"),r=this.area||{w:.8,h:.62},o=Mc(),l=e*o.x0,c=e*(o.x1-o.x0);let u=c*r.w,h=n*r.h,d=l+(c-u)/2,f=(n-h)/2;this.bounds=null;const g=this.tarjeta?this._card(s,this.tarjeta,{fx0:l,fw:c,H:n,ax:d,ay:f,aw:u,ah:h}):null;if(g&&({x:d,y:f,w:u,h}=g),!this.bounds){const m=n*.06;this.bounds={x0:(d-m)/e,x1:(d+u+m)/e,y0:(f-m)/n,y1:(f+h+m)/n}}const _=Ah(t.map(m=>m.width/m.height),u,h,{gap:r.gap??.22});return this.rects=_.map(m=>({x:d+m.x,y:f+m.y,w:m.w,h:m.h})),t.forEach((m,p)=>s.drawImage(m,this.rects[p].x,this.rects[p].y,this.rects[p].w,this.rects[p].h)),i}_card(t,e,{fx0:n,fw:i,H:s,ax:r,ay:o,aw:l,ah:c}){const u=e.acento||"#ccff00",h=Math.round(s*.082),d=(V,G)=>`${V} ${Math.round(G)}px "Geist Mono", "IBM Plex Mono", Consolas, monospace`,f=(V,G)=>("letterSpacing"in t&&(t.letterSpacing=`${G}em`),V),g=e.solo?l:i*.9,_=e.solo?c+h*3.2:s*.86,m=e.solo?r:n+(i-g)/2,p=(s-_)/2,w=Math.max(1,Math.round(s/500)),S=t.canvas.width,y=s*.03;this.bounds={x0:(m-y)/S,x1:(m+g+y)/S,y0:(p-y)/s,y1:(p+_+y)/s},e.solo||(t.fillStyle="rgba(0,0,0,0.8)",t.fillRect(m,p+h,g,_-h),t.save(),t.strokeStyle="rgba(214,224,180,0.5)",t.lineWidth=w,t.setLineDash([w,w*3]),t.strokeRect(m+w/2,p+h+w/2,g-w,_-h-w),t.restore());const R=h*3.75;t.fillStyle=u,t.fillRect(m,p,R,h),t.fillStyle="#000",t.textBaseline="middle",t.textAlign="center",t.font=d(700,h*.66),[..."FLAT"].forEach((V,G)=>t.fillText(V,m+R*(.14+G*.24),p+h*.54)),t.textAlign="left",t.font=d(500,h*.27);const C=f("FESTIVAL LATINOAMERICANO",.14);t.fillStyle="rgba(0,0,0,0.82)",t.fillRect(m+R,p,t.measureText(C).width+h*.6,h),t.fillStyle="rgba(244,241,234,0.78)",t.fillText(C,m+R+h*.3,p+h*.33),t.fillText("DE ARTE & TECNOLOGÍA",m+R+h*.3,p+h*.68),"letterSpacing"in t&&(t.letterSpacing="0em");let E=0;if(e.etiqueta){const V=h*.66;t.font=d(700,V*.42);const G=f(String(e.etiqueta).toUpperCase(),.18),z=t.measureText(G).width+V*1.1,U=p+_-V-(e.solo?0:h*.28),O=m+(e.solo?0:h*.28);t.fillStyle=u,t.fillRect(O,U,z,V),t.fillStyle="#000",t.fillText(G,O+V*.5,U+V*.54),"letterSpacing"in t&&(t.letterSpacing="0em"),E=V+h*.5}if(e.solo)return null;let b=h*.55;e.titulo&&(t.font=d(500,h*.4),t.fillStyle="rgba(244,241,234,0.82)",t.textAlign="center",t.fillText(f(String(e.titulo).toUpperCase(),.22),m+g/2,p+h*1.95),"letterSpacing"in t&&(t.letterSpacing="0em"),t.textAlign="left",b=h*2);const x=g*.07,M=p+h+b,I=p+_-Math.max(E,h*.5)-h*.2;return{x:m+x,y:M,w:g-x*2,h:Math.max(h,I-M)}}_tint(t,e){const n=document.createElement("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");return i.drawImage(t,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,n.width,n.height),n}_blit(t){const{ctx:e,canvas:n}=this;e.globalCompositeOperation="source-over",e.clearRect(0,0,n.width,n.height),t&&e.drawImage(t,0,0)}show(t,{duration:e=.75,intensity:n=1,area:i=null,tarjeta:s=null}={}){this.page=t,this.area=i,this.tarjeta=s;const r=this._render(t),o=this.cur;this.cur=r,this.visible=!0,this.canvas.classList.add("on"),this._transition(o,r,e,n)}hide({duration:t=.5}={}){if(!this.visible)return;this.visible=!1;const e=this.cur;this.cur=null,this.page=null,this._transition(e,null,t,1,()=>this.canvas.classList.remove("on"))}crumble({cell:t=20,secs:e=1.6,cover:n=.55,lum:i=!1}={}){if(!this.visible||!this.cur)return[];const s=this.canvas.width,r=this.canvas.height,o=this.rects?.[0]||{x:0,y:0,w:s,h:r},l=Math.max(0,Math.floor(o.x)),c=Math.max(0,Math.floor(o.y)),u=Math.min(s-l,Math.ceil(o.w)),h=Math.min(r-c,Math.ceil(o.h));if(u<2||h<2)return[];const d=this.cur.getContext("2d",{willReadFrequently:!0}).getImageData(l,c,u,h).data,f=[],g=Math.max(4,Math.round(t));for(let C=0;C<h;C+=g)for(let E=0;E<u;E+=g){let b=0,x=0,M=0;for(let V=C+1;V<Math.min(h,C+g);V+=3)for(let G=E+1;G<Math.min(u,E+g);G+=3){M++;const z=(V*u+G)*4;d[z+3]>120&&(b++,i&&.3*d[z]+.59*d[z+1]+.11*d[z+2]>70&&x++)}if(!b)continue;const I=e*(.55*(E/u)+.45*Math.random());f.push({x:l+E,y:c+C,s:g,at:I,letter:M>0&&(i?x:b)/M>=n})}const _=document.createElement("canvas");_.width=s,_.height=r;const m=_.getContext("2d");m.drawImage(this.cur,0,0);const p=[...f].sort((C,E)=>C.at-E.at),w=this.animTok=(this.animTok||0)+1;this.anim=w,this.visible=!1,this.cur=null,this.page=null;const S=performance.now();let y=0;const R=()=>{if(w!==this.animTok)return;const C=(performance.now()-S)/1e3;for(;y<p.length&&p[y].at<=C;){const E=p[y++];m.clearRect(E.x-1,E.y-1,E.s+2,E.s+2)}this._blit(_),y<p.length?oi(R):(this.anim=0,this._blit(null),this.canvas.classList.remove("on"))};return oi(R),f}assemble(t,{area:e=null,tarjeta:n=null,cell:i=20,secs:s=1.6,lead:r=1.1,cover:o=.3}={}){this.page=t,this.area=e,this.tarjeta=n;const l=this._render(t);this.cur=l,this.visible=!0,this.canvas.classList.add("on");const c=this.canvas.width,u=this.canvas.height,h=this.rects?.[0]||{x:0,y:0,w:c,h:u},d=Math.max(0,Math.floor(h.x)),f=Math.max(0,Math.floor(h.y)),g=Math.min(c-d,Math.ceil(h.w)),_=Math.min(u-f,Math.ceil(h.h));if(g<2||_<2)return this._blit(l),[];const m=l.getContext("2d",{willReadFrequently:!0}).getImageData(d,f,g,_).data,p=Math.max(4,Math.round(i)),w=[];for(let z=0;z<_;z+=p)for(let U=0;U<g;U+=p){let O=0,B=0,$=0;for(let nt=z+1;nt<Math.min(_,z+p);nt+=3)for(let ct=U+1;ct<Math.min(g,U+p);ct+=3){$++;const Rt=(nt*g+ct)*4;m[Rt+3]>60&&(O++,.3*m[Rt]+.59*m[Rt+1]+.11*m[Rt+2]>70&&B++)}if(!O)continue;const st=r+s*(.55*(U/g)+.45*Math.random());w.push({x:d+U,y:f+z,s:p,at:st,letter:$>0&&B/$>=o})}const S=[...w].sort((z,U)=>z.at-U.at),y=document.createElement("canvas");y.width=c,y.height=u;const R=y.getContext("2d"),[C,E]=this.colors||["#ff9898","#9999ff"],b={r:this._tint(l,C),c:this._tint(l,E)},x=this.animTok=(this.animTok||0)+1;this.anim=x;const M=performance.now();let I=0;const V=[],G=()=>{if(x!==this.animTok)return;const z=(performance.now()-M)/1e3;for(;I<S.length&&S[I].at<=z;){const O=S[I++];R.drawImage(l,O.x,O.y,O.s,O.s,O.x,O.y,O.s,O.s),V.push({q:O,until:O.at+.16,dx:(Math.random()-.5)*O.s*3})}const{ctx:U}=this;U.globalCompositeOperation="source-over",U.clearRect(0,0,c,u),U.drawImage(y,0,0),U.globalCompositeOperation="lighter";for(let O=V.length-1;O>=0;O--){const B=V[O];if(z>B.until){V.splice(O,1);continue}const{q:$}=B,st=$.s*.35;U.drawImage(b.r,$.x,$.y,$.s,$.s,$.x+B.dx+st,$.y,$.s,$.s),U.drawImage(b.c,$.x,$.y,$.s,$.s,$.x+B.dx-st,$.y,$.s,$.s)}U.globalCompositeOperation="source-over",I<S.length||V.length?oi(G):(this.anim=0,this._blit(l))};return oi(G),w}_transition(t,e,n,i,s){const r=this.animTok=(this.animTok||0)+1;this.anim=r;const{ctx:o,canvas:l}=this,c=l.width,u=l.height,[h,d]=this.colors||["#ff9898","#9999ff"],f=[t,e].map(w=>w?{b:w,r:this._tint(w,h),c:this._tint(w,d)}:null),g=performance.now();let _=0,m=[];const p=()=>{if(r!==this.animTok)return;const w=performance.now(),S=Math.min(1,(w-g)/(n*1e3)),y=Math.sin(Math.PI*S)*i;if(w-_>45){_=w,m=[];let R=0;for(;R<u;){const C=Math.max(2,Math.round(Math.random()**2*u*.09));m.push({y:R,h:C,dx:(Math.random()-.5)*c*.18*y*(Math.random()<.35?2.2:1),src:Math.random()<S?1:0,split:Math.random()<.6}),R+=C}}o.globalCompositeOperation="source-over",o.clearRect(0,0,c,u),o.globalCompositeOperation="lighter";for(const R of m){const C=f[R.src]||f[1-R.src];if(!C)continue;const E=R.split?c*.012*y:0;E?(o.drawImage(C.r,0,R.y,c,R.h,R.dx+E,R.y,c,R.h),o.drawImage(C.c,0,R.y,c,R.h,R.dx-E,R.y,c,R.h)):o.drawImage(C.b,0,R.y,c,R.h,R.dx,R.y,c,R.h)}if(y>.4)for(let R=0;R<6;R++){const C=f[Math.random()<S?1:0];if(!C)continue;const E=c*(.05+Math.random()*.25),b=u*(.01+Math.random()*.05),x=Math.random()*(c-E),M=Math.random()*(u-b);o.drawImage(C.b,x,M,E,b,x+(Math.random()-.5)*c*.2,M,E,b)}S<1?oi(p):(this.anim=0,this._blit(e),s?.())};oi(p)}}function a_(a,{aspect:t=4,upper:e=!0}={}){const n=String(a||"").trim().replace(/\s+/g," "),i=e?n.toUpperCase():n,s=i.split(" "),r=480,o=`700 ${r}px "Marca FLAT", "Geist Mono", "IBM Plex Mono", monospace`,l=document.createElement("canvas").getContext("2d");l.font=o;const c=g=>l.measureText(g).width,u=r*1.04;let h=null;for(let g=1;g<=Math.min(4,s.length);g++){const _=c(i)/g,m=[];let p="";for(const R of s){const C=p?`${p} ${R}`:R;p&&c(C)>_*1.08&&m.length<g-1?(m.push(p),p=R):p=C}m.push(p);const w=Math.max(...m.map(c)),S=m.length*u,y=Math.min(t/w,1/S);(!h||y>h.scale*1.02)&&(h={lines:m,bw:w,bh:S,scale:y})}const d=document.createElement("canvas");d.width=Math.ceil(h.bw+r*.1),d.height=Math.ceil(h.bh+r*.1);const f=d.getContext("2d");return f.font=o,f.fillStyle=`rgb(${Ca.join(",")})`,f.textAlign="center",f.textBaseline="middle",h.lines.forEach((g,_)=>f.fillText(g,d.width/2,r*.05+u*(_+.5))),Th(d)}const Fo=["clasica","muro","cruce","constelacion","sedimento","partitura"],dc={1:"clasica",2:"muro",3:"cruce",4:"constelacion",5:"clasica",6:"sedimento",7:"partitura",8:"muro",9:"constelacion"},Ra=new Set(["c","d","f","s","p","t","l","z","0"," "]);function hi(a,t){const e=String(a?.tecla||"").trim().toLowerCase().slice(0,1);return e||(t<9?String(t+1):"")}function Ch(a,t){if(Fo.includes(a?.animacion))return a.animacion;const e=hi(a,t);return dc[e]?dc[e]:Fo[t%Fo.length]}const o_=12,va=.86,tn="FLAT",qe={flat:"FLAT",charlas:"Ciclo de charlas y talleres FLAT",vertice:"Vértice - Laboratorio de Blockchain"},Ci=a=>a==="umbral"?"flat":qe[a]?a:"",Pa=a=>qe[Ci(a?.presentacion)]||tn,r_={organizadores:"Organiza","socio-cultural":"Esto solo es posible gracias a",patrocinadores:"Esto solo es posible gracias a",acompanan:"Acompaña",apoyan:"Acompaña",embajadas:"Embajadas y consulados","media-partner":"Media partner"},Rh=a=>r_[String(a||"").replace(/\/+$/,"").split("/").pop()]||"",Oo=(a,t,e,n)=>Number.isFinite(a)?Math.min(e,Math.max(t,a)):n,cn={artists:[{name:"Nombre del artista 1"},{name:"Nombre del artista 2"},{name:"Nombre del artista 3"},{name:"Nombre del artista 4"}],loop:[{tipo:"logos",carpeta:"logos/flat",imagenes:[],render:"imagen",duracion:10,por_pagina:1,de_a_uno:!0,monocromo:!0,letras:"",alt:"FLAT",fondo:!0},{tipo:"texto",contenido:tn,render:"solido",duracion:12,letras:tn.toUpperCase()},{tipo:"logos",carpeta:"logos/organizadores",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"ORGANIZAN"},{tipo:"logos",carpeta:"logos/socio-cultural",imagenes:[],render:"imagen",duracion:16,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"SOCIO CULTURAL"},{tipo:"logos",carpeta:"logos/patrocinadores",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"PATROCINAN"},{tipo:"logos",carpeta:"logos/acompanan",imagenes:[],render:"imagen",duracion:8,por_pagina:10,de_a_uno:!1,monocromo:!0,letras:"",alt:"ACOMPAÑAN"},{tipo:"logos",carpeta:"logos/embajadas",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"EMBAJADAS"},{tipo:"logos",carpeta:"logos/media-partner",imagenes:[],render:"imagen",duracion:6,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"MEDIA PARTNER"},{tipo:"logos",carpeta:"logos/apoyan",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"APOYAN"}],prompt_estetica:"",curaduria:"",dibujos:!1,imagenes:"grilla",polaridad:"alternar",presentacion:"flat",formato:"8400x690/3175,1775,3450",inicio_por_voz:!0,umbral_voz:.35,forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",tratamiento:"azar",prompt_grilla:"",director:"openai",cadencia:{preset:"estrofa"},estilos:{activos:["caligrama","ascii","glitch"],modo:"llm"},glitch_ambiente:0,ascii_filas:40,marca:{base:"#FFFFFF",secundario:"#CCCCCC",acento:"#CCFF00",fuente:"",fuente_nombre:"",mayusculas:!0,global:!0},muro:{tipo:"grilla",filas:34,mayusculas:!0},cero:{palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100},loop_estilo:{fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1,color_particulas:"#ffffff"},logos_ocultos:["grupo-huentala"],brillo:{fondo:1,palabras:1,cosas:1},franjas:[],pointcloud:!0,profundidad:.45,nube:1,orbita:.6,device:""},xa=new Map;function ji(a){return xa.has(a)||xa.set(a,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>{xa.delete(a),e(new Error(`no se pudo cargar ${String(a).slice(0,60)}`))},n.src=a})),xa.get(a)}class l_{constructor({field:t,onSession:e,notify:n,fetchLogos:i,onPrerollReset:s,interiorTarget:r=4e3}){this.field=t,this.onPrerollReset=s,this.recToken=0,this.fetchLogos=i,this.pageTimers=[],this.logoCache=new Map,this.onSession=e,this.notify=n,this.interiorTarget=r,this.settings=structuredClone(cn),this.state="loop",this.mode="poema",this.recording=!1,this.artistIdx=-1,this.loopIndex=-1,this.loopTimer=0,this.loopToken=0,this.overlay=document.createElement("div"),this.overlay.id="overlay",this.overlayImg=document.createElement("img"),this.overlay.appendChild(this.overlayImg),document.body.appendChild(this.overlay),this.stage=new No,this.titleStage=new No,this.solidText="",this.placaStage=new No,this.placaText="",this.corner=document.createElement("div"),this.corner.id="corner",this.cornerImg=document.createElement("img"),this.corner.appendChild(this.cornerImg),document.body.appendChild(this.corner),this.sponsors=document.createElement("div"),this.sponsors.id="sponsors",this.sponsors.innerHTML='<div class="sp-box"><span class="sp-title">Esto es posible gracias a</span><div class="sp-stage"><img alt=""><span class="sp-role"></span></div><div class="sp-bar"><i></i></div></div>',document.body.appendChild(this.sponsors),this.spItems=null,this.spIdx=-1,this.spTimer=0}_reserveCorners(t=2.5){const e=this.field,n=e.W,i=e.H,s=e.focus.x0+n/2,r=e.focus.w,o=Math.min(i*.42,r*.28)*.75,l=o*.34,c=i*.05,u=r*.03,h=o*.17,d=i*.03,f=g=>(c+h+l+g+d)/i;e.reservedFrac=[{x0:s/n,x1:(s+u+Math.min(l*Math.max(.3,t),o*1.1)+d)/n,y0:0,y1:f(0)},{x0:(s+r-u-o-d)/n,x1:(s+r)/n,y0:0,y1:f(o*.1)}]}async _showCorner(t=0){this._reserveCorners(this.cornerAr||2.5);const e=this.cornerTok=(this.cornerTok||0)+1;if(!this.cornerSrc)try{const i=this._loopSteps().find(r=>r.tipo==="logos"&&/flat/i.test(r.carpeta||""))||{carpeta:"logos/flat"},s=this.fetchLogos?await this.fetchLogos(i.carpeta):[];if(s.length){const r=_a(await ji(s[0]),{monocromo:!0});this.cornerSrc=typeof r.toDataURL=="function"?r.toDataURL():s[0],this.cornerAr=(r.width||1)/(r.height||1)}}catch(i){console.warn("[corner]",i.message)}const n=()=>e===this.cornerTok&&this.state==="perform"&&this.mode==="pocas";n()&&(this._reserveCorners(this.cornerAr||2.5),t>0&&await new Promise(i=>an(i,t)),n()&&(this.cornerSrc&&(this.cornerImg.src=this.cornerSrc,this.corner.classList.remove("off"),this.corner.classList.add("on")),this._startSponsors(e,n)))}_hideCorner(){this.cornerTok=(this.cornerTok||0)+1;for(const t of[this.corner,this.sponsors])t.classList.contains("on")&&(t.classList.remove("on"),t.classList.add("off"));Ze(this.spTimer),this.spTimer=0,this.field.reservedFrac=[]}async _sponsorItems(){if(this.spItems)return this.spItems;const t=this.settings.marca?.acento||"#ccff00",e=[[/socio/i,"#9999ff"],[/patrocin/i,"#ff9898"],[/organiza/i,t]],n=[];let i=!1;for(const s of this._loopSteps()){if(s.tipo!=="logos"||/flat|vertice/i.test(s.carpeta||""))continue;let r=[];try{r=this.fetchLogos?await this.fetchLogos(s.carpeta):[]}catch{i=!0}const o=String(s.alt||"").trim(),l=(e.find(([u])=>u.test(s.carpeta+" "+o))||[0,t])[1],c=/organiza|socio/i.test(s.carpeta+" "+o)?4500:3e3;for(const u of r)n.push({src:u,rol:o,color:l,ms:c})}return n.length&&!i&&(this.spItems=n),n}async _startSponsors(t,e){const n=await this._sponsorItems();if(!e()||!n.length)return;const i=this.sponsors,s=i.querySelector(".sp-stage"),r=s.querySelector("img"),o=s.querySelector(".sp-role"),l=i.querySelector(".sp-bar i"),c=async d=>{if(!d.ready)try{const f=_a(await ji(d.src),{monocromo:!0});d.ready=typeof f.toDataURL=="function"?f.toDataURL():d.src}catch{d.ready=d.src}return d.ready},u=async d=>{r.src=await c(d),o.textContent=d.rol,i.style.setProperty("--rc",d.color),l.style.transition="none",l.style.width="0",l.offsetWidth,l.style.transition=`width ${d.ms}ms linear`,l.style.width="100%"},h=async d=>{if(t!==this.cornerTok)return;this.spIdx=(this.spIdx+1)%n.length;const f=n[this.spIdx];if(c(n[(this.spIdx+1)%n.length]),d)s.classList.remove("out","pre"),await u(f);else{if(s.classList.add("out"),await new Promise(g=>an(g,450)),t!==this.cornerTok)return;await u(f),s.classList.remove("out"),s.classList.add("pre"),s.offsetWidth,s.classList.remove("pre")}t===this.cornerTok&&(this.spTimer=an(()=>h(!1),f.ms))};await h(!0),e()&&(i.classList.remove("off"),i.classList.add("on"))}get estilo(){return{...cn.loop_estilo,...this.settings.loop_estilo||{}}}get telonLoop(){return this.estilo.fondo!=="orbital"}_tarjeta(t){const e=this.estilo;if(!e.tarjeta)return null;const n=String(t?.titulo||"").trim();return{titulo:n==="-"?"":n||Rh(t?.carpeta),etiqueta:e.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}}basePalette(){const t=this.settings.marca||{};return t.global?{base:t.base,secundario:t.secundario,acento:t.acento,uso_acento:.08}:{}}setSettings(t){this.settings={...structuredClone(cn),...t},this._addNewLogoGroups(),this._addFlatStep(),this._flatLogoCentered(),this._titleAfterFlat();const e=JSON.stringify([(this.settings.loop||[]).filter(n=>n?.tipo==="logos").map(n=>[n.carpeta,n.alt]),this.settings.logos_ocultos||[]]);e!==this.spKey&&(this.spKey=e,this.spItems=null)}_titleAfterFlat(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_titulo_v7)return;const e=t.findIndex(n=>n&&n.tipo==="texto");if(e>=0){const[n]=t.splice(e,1),i=t.findIndex(s=>s&&s.carpeta==="logos/flat");t.splice(i+1,0,n)}this.settings.loop_titulo_v7=!0}_flatLogoCentered(){const t=this.settings.loop;if(!(!Array.isArray(t)||this.settings.loop_flat_v4)){for(const e of t)e&&e.carpeta==="logos/flat"&&(e.fondo=!0,delete e.si_vacia);this.settings.loop_flat_v4=!0}}_addFlatStep(){const t=this.settings.loop;!Array.isArray(t)||this.settings.loop_flat_v3||(t.some(e=>e&&e.carpeta==="logos/flat")||t.unshift(structuredClone(cn.loop[0])),this.settings.loop_flat_v3=!0)}_addNewLogoGroups(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_grupos_v2)return;const e=n=>t.some(i=>i&&i.carpeta===n);if(e("logos/organizadores")||e("logos/patrocinadores")){const n=cn.loop.filter(s=>s.tipo==="logos"&&!e(s.carpeta));let i=t.reduce((s,r,o)=>r&&r.tipo==="logos"?o+1:s,0);for(const s of n)t.splice(i++,0,structuredClone(s))}this.settings.loop_grupos_v2=!0}get artists(){return(this.settings.artists||[]).map(t=>t&&typeof t=="object"?t:{})}artistForKey(t){return t=String(t||"").toLowerCase(),!t||Ra.has(t)?-1:this.artists.findIndex((e,n)=>e.name&&e.name.trim()&&hi(e,n)===t)}label(){return this.state==="loop"?"loop":this.state==="title"?"título (T para comenzar)":this.state==="artist"?`artista: ${this.artists[this.artistIdx]?.name||""} (tecla ${hi(this.artists[this.artistIdx],this.artistIdx).toUpperCase()})`:this.state==="flat"?"cierre: logo de FLAT (glitch cada 4 s)":`${this.mode} · ${this.recording?"grabando":"detenido"}`}toggleRecord(){this.recording?this.stop():this.start(...this.nextRecording())}artistAnim(t){return Ch(this.artists[t-1],t-1)}nextRecording(){if(this.state==="artist"){const t=this.artistAnim(this.artistIdx+1);return t==="clasica"?["poema",{dissolve:!0}]:["muro",{dissolve:!0,variante:t}]}return[this.state==="perform"?this.mode:"poema",{variante:this.variant}]}stop(){this.recording&&(this._setRecording(!1),this.field.cursorEnabled=!1,this.field.setSpeaking(!1),this.notify("detenido"))}goLoop(t=-1){this._setRecording(!1),Ze(this.loopTimer);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearScene(),e.resetCorpus(this._loopCorpus()),e.cursorEnabled=!1,e.setSceneDensity(.06),e.setPalette(this.basePalette()),e.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),this.state="loop",this.loopIndex=t,this.telonLoop||e.setSceneDensity(0),this.notify("LOOP"),this._nextLoop()}_loopCorpus(){const t=(this.settings.loop||[]).filter(n=>n.tipo==="texto").map(n=>n.letras||n.contenido||"");t.push("FLAT");const e=String(this.settings.curaduria||"").replace(/\s+/g," ").trim().slice(0,500);return e&&t.push(e),t.filter(Boolean).join("  ")||tn}_loopSteps(){return(this.settings.loop||[]).filter(t=>t&&(t.contenido||t.tipo==="logos"))}step(t=1){const e=this._loopSteps(),n=e.findIndex(o=>o.tipo==="logos"&&/flat/i.test(o.carpeta||"")),i=e.findIndex(o=>o.tipo==="texto"),r=this.state==="loop"&&this.loopIndex===n&&i>=0?i:Math.max(0,n);if(this.state!=="loop"){this.goLoop(r-1);return}this.loopIndex=r-1,this._nextLoop()}async _nextLoop(){if(Ze(this.loopTimer),this.state!=="loop")return;const t=this._loopSteps();if(!t.length)return;this.loopIndex=(this.loopIndex+1)%t.length;const e=t[this.loopIndex],n=++this.loopToken;let i=Math.min(600,Math.max(2,+e.duracion||10));try{const s=await this._playStep(e,n);s===-1?(this.emptySkips=(this.emptySkips||0)+1,i=this.emptySkips>=t.length?4:.05):(this.emptySkips=0,Number.isFinite(s)&&s>0&&(i=s))}catch(s){console.warn("[loop]",s)}n!==this.loopToken||this.state!=="loop"||(this.loopTimer=an(()=>this._nextLoop(),i*1e3))}async _playStep(t,e){const n=this.field;if(this._hideImage(t.tipo==="logos"),n.clearTitle(),t.tipo==="logos"){n.setBackdrop(this.telonLoop&&!!t.fondo),n.setBackdropHoles([]);const u=await this._playLogos(t,e);if(u===null&&t.si_vacia==="texto"&&e===this.loopToken){this.stage.hide(),n.releaseFigure(!0),n.setBackdrop(this.telonLoop),n.showTitle(t.alt||"FLAT",{maxSize:.2});return}return u===null?-1:u}this.stage.hide(),n.setBackdrop(this.telonLoop),n.setBackdropHoles([]);let i=t.tipo==="imagen"?"imagen":"texto",s=String(t.contenido||""),r=null;if(i==="imagen")try{r=await ji(s)}catch(u){console.warn("[loop]",u.message,"→ uso el texto alternativo"),i="texto",s=t.alt||t.letras||s.split("/").pop().replace(/\.[a-z0-9]+$/i,"").toUpperCase()}if(e!==this.loopToken)return;const l={modo_visual:"concreto",relleno:"ambos",tipografia:"mixta",verso:t.letras||(i==="texto"?s:this._loopCorpus()),permanente:!0,figura:s.slice(0,40)};if(i==="imagen"&&t.render==="imagen"){n.releaseFigure(!0),this._showImage(r.src);return}if(i==="texto"&&t.imagen){n.releaseFigure(!0),this._showImage(t.imagen,!0);return}if(i==="texto"&&t.render==="solido"){n.releaseFigure(!0),await this._showSolidTitle(s);return}if(i==="texto"&&t.render==="titulo"){n.releaseFigure(!0),n.showTitle(s);return}const c=i==="imagen"?rc(r,{interiorTarget:this.interiorTarget}):ug(s,{interiorTarget:this.interiorTarget,aspect:n.focus.w/n.H});c?n.formFigure(c,l):i==="imagen"?this._showImage(r.src):n.showTitle(s)}async _playLogos(t,e){const n=[];if(t.carpeta&&this.fetchLogos)try{n.push(...await this.fetchLogos(t.carpeta))}catch(c){console.warn("[logos]",c.message)}n.push(...(t.imagenes||[]).filter(Boolean));const i=await Promise.allSettled(n.map(c=>ji(c)));if(e!==this.loopToken)return 0;const s=t.monocromo!==!1,r=[];if(i.forEach((c,u)=>{if(c.status!=="fulfilled")return;const h=`${s?"m":"c"}|${n[u].length}|${n[u].slice(0,80)}|${n[u].slice(-80)}`;this.logoCache.has(h)||this.logoCache.set(h,_a(c.value,{monocromo:s})),r.push(this.logoCache.get(h))}),!r.length)return null;const o=t.de_a_uno?r.map(c=>[c]):i_(r,+t.por_pagina||8),l=Math.min(600,Math.max(2,+t.duracion||8));return o.forEach((c,u)=>{const h=an(()=>e===this.loopToken&&this._showLogoPage(c,t),u*l*1e3);this.pageTimers.push(h)}),l*o.length}_showLogoPage(t,e){const n=this.field;if(e.render==="letras"){this.stage.hide();const i=rc(s_(t),{interiorTarget:this.interiorTarget});if(i){n.formFigure(i,{modo_visual:"concreto",relleno:"volumen",tipografia:"mono",verso:e.letras||e.alt||"LOGOS",permanente:!0,figura:"logos"});return}}if(n.releaseFigure(!0),e.fondo&&t.length){const i={w:.42,h:.4},s=t[0].width/t[0].height,r=Math.min(n.focus.w*i.w,n.H*i.h*s),o=r/s,l=n.H*.05,c=n.focus.cx;n.setBackdropHoles([{x0:c-r/2-l,x1:c+r/2+l,y0:-o/2-l,y1:o/2+l}]),this.stage.show(t,{area:i});return}this.stage.show(t,{tarjeta:this._tarjeta(e)})}_showImage(t,e=!1){this.overlayImg.src=t,this.overlay.classList.toggle("pleno",e),this.overlay.classList.add("on")}async _showSolidTitle(t){const e=this.field,n={w:.86,h:.5},i=String(t||"").trim();if(!i)return;if(!(this.titleStage.visible&&this.solidText===i)){try{await document.fonts.load('700 100px "Geist Mono"')}catch{}const c=a_(i,{aspect:e.focus.w*n.w/(e.H*n.h),upper:this.settings.marca?.mayusculas!==!1});this.solidText=i,this.solidAspect=c.width/c.height;const u=this.estilo,h=u.tarjeta?{solo:!0,etiqueta:u.etiqueta,acento:this.settings.marca?.acento||"#ccff00"}:null;this.titleStage.show([c],{area:n,duration:.9,intensity:1.2,tarjeta:h})}const s=this.solidAspect||4,r=Math.min(e.focus.w*n.w,e.H*n.h*s),o=r/s,l=e.H*.04;e.setBackdropHoles([{x0:e.focus.cx-r/2-l,x1:e.focus.cx+r/2+l,y0:-o/2-l,y1:o/2+l}])}_crumbleTitle(){const t=this.titleStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,s=Math.max(5,i*.017),r=t.crumble({cell:s,secs:1.7}),o=this.solidText;this.solidText="";const l=e.H/i,c=r.filter(u=>u.letter).map(u=>({x:((u.x+u.s/2)/n-.5)*e.W,y:(.5-(u.y+u.s/2)/i)*e.H,s:u.s*l,at:u.at}));queueMicrotask(()=>e.crumbleCells(c,o))}async _showPlaca(t,e){const n=this.field;let i=null;try{i=await ji(t.imagen)}catch(m){console.warn("[placa]",t.imagen,m.message)}if(e!==this.loopToken||this.state!=="artist")return;if(!i){this._crumblePlaca(),n.showTitle(t.name);return}const s=this.placaStage,r={w:va,h:va,gap:0},o=i.width/i.height,l=Math.min(n.focus.w*va,n.H*va*o),c=l/o,u=n.H*.03;if(n.setBackdropHoles([{x0:n.focus.cx-l/2-u,x1:n.focus.cx+l/2+u,y0:-c/2-u,y1:c/2+u}]),this.placaText=t.name,s.visible){s.show([i],{area:r,duration:.8,intensity:1.2});return}const h=s.canvas.width,d=s.canvas.height,f=n.H/d,_=s.assemble([i],{area:r,cell:Math.max(6,d*.03),secs:1.5,lead:1.1}).filter(m=>m.letter).map(m=>({x:((m.x+m.s/2)/h-.5)*n.W,y:(.5-(m.y+m.s/2)/d)*n.H,s:m.s*f,at:m.at}));n.assembleCells(_,t.name)}_placaCiclo(t){if(Ze(this.loopTimer),this.state!=="artist")return;const e=this.artists[this.artistIdx],n=String(e?.imagen||"").trim();if(!n)return;const i=this.loopToken;this.placaFase=t;const s=this._loopSteps().filter(l=>l.tipo==="logos"),r=(l,c=1)=>{i!==this.loopToken||this.state!=="artist"||this.placaFase!==t||(this.loopTimer=an(()=>this._placaCiclo(t+c),l*1e3))};if(t%2===0||!s.length){t>0&&(this._hideImage(!1,!1,!0),this.field.setBackdrop(this.telonLoop)),this.placaVacios=0,this._showPlaca({...e,imagen:n},i),r(o_);return}const o=s[(t-1)/2%s.length];this._playStep(o,i).then(l=>{if(l!==-1)return this.placaVacios=0,r(Number.isFinite(l)&&l>0?l:Math.min(600,Math.max(2,+o.duracion||8)));this.placaVacios=(this.placaVacios||0)+1,r(.05,this.placaVacios<s.length?2:1)}).catch(l=>{console.warn("[placa→logos]",l),r(2)})}placaSync(t){this.state!=="artist"||!Number.isInteger(t)||t===this.placaFase||(this.loopToken++,this._placaCiclo(t))}_crumblePlaca(){const t=this.placaStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,s=e.H/i,r=t.crumble({cell:Math.max(6,i*.03),secs:1.5,cover:.3,lum:!0}),o=this.placaText;this.placaText="";const l=r.filter(c=>c.letter).map(c=>({x:((c.x+c.s/2)/n-.5)*e.W,y:(.5-(c.y+c.s/2)/i)*e.H,s:c.s*s,at:c.at}));return queueMicrotask(()=>e.crumbleCells(l,o)),!0}_hideImage(t=!1,e=!1,n=!1){e||this._crumbleTitle(),n||this._crumblePlaca(),this._hideCorner(),Ze(this.flatTimer),this.flatTimer=0,this.overlay.classList.remove("on"),t||this.stage.hide(),this.pageTimers.forEach(Ze),this.pageTimers=[]}async goFlatFinal(){this._setRecording(!1),Ze(this.loopTimer);const t=++this.loopToken;this._hideImage(!0);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearSparse(),e.clearFlow(),e.clearWords(),e.cursorEnabled=!1,e.releaseFigure(!0),e.clearTitle(),e.setShape(null),e.setBackdropHoles([]),e.setBackdrop(!1),e.setSceneDensity(.03),e.onTransition?.(.9),this.state="flat",this.notify("FLAT");const n=this._loopSteps().find(r=>r.tipo==="logos"&&/flat/i.test(r.carpeta||""))||{carpeta:"logos/flat",monocromo:!0};let i=null;try{const r=this.fetchLogos?await this.fetchLogos(n.carpeta):[];r.length&&(i=_a(await ji(r[0]),{monocromo:n.monocromo!==!1}))}catch(r){console.warn("[flat]",r.message)}if(t!==this.loopToken||this.state!=="flat")return;if(!i){e.showTitle(n.alt||"FLAT",{maxSize:.2});return}const s={w:.5,h:.46};an(()=>t===this.loopToken&&this.stage.show([i],{area:s,duration:1.1,intensity:1.3}),900),this.flatTimer=zh(()=>{if(t!==this.loopToken||this.state!=="flat")return Ze(this.flatTimer);this.stage.hide({duration:.45}),e.onTransition?.(.8),an(()=>t===this.loopToken&&this.state==="flat"&&this.stage.show([i],{area:s,duration:.9,intensity:1.4}),550)},4e3)}_holdTitle(t){Ze(this.loopTimer),this.loopToken++;for(const e of this.pageTimers)Ze(e);this.pageTimers=[],this.state="title",this.notify(`${t} — T para comenzar`)}goTitle(){this._setRecording(!1),Ze(this.loopTimer),this.loopToken++;const t=this._loopSteps().find(s=>s.tipo==="texto"),e=t&&t.contenido||tn,n=t?.render==="solido";this._hideImage(!1,n&&this.titleStage.visible&&this.solidText===e.trim());const i=this.field;i.wallFx=!1,i.sparseMode=!1,i.artistWall=!1,i.flowMode=null,i.backdropOnlyShape=!1,i.clearScene(),i.resetCorpus(this._loopCorpus()),i.cursorEnabled=!1,i.setSceneDensity(this.telonLoop?.06:0),i.setPalette(this.basePalette()),i.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),i.setBackdrop(this.telonLoop),t?.imagen?this._showImage(t.imagen,!0):n?this._showSolidTitle(e):i.showTitle(e),this.state="title",this.notify(`${e} — T para comenzar`)}goArtist(t){const e=this.artists[t-1];if(!e?.name?.trim())return this.notify(`No hay artista ${t} (configúralo con C)`,!0),!1;this._setRecording(!1),Ze(this.loopTimer);const n=++this.loopToken;this.placaFase=null;const i=String(e.imagen||"").trim();this._hideImage(!1,!1,!!i);const s=this.field;return s.clearScene(),s.resetCorpus(e.name),s.cursorEnabled=!1,s.setSceneDensity(i&&!this.telonLoop?0:.06),s.setPalette(this.basePalette()),s.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),s.setBackdrop(i?this.telonLoop:!0),i||s.showTitle(e.name),s.sparseMode=!1,s.artistWall=!1,s.flowMode=null,s.backdropOnlyShape=!1,s.wallFx=!0,this.state="artist",this.artistIdx=t-1,this.artistAt=performance.now(),i&&this._placaCiclo(0),an(()=>n===this.loopToken&&this.state==="artist"&&this.onPrerollReset?.(),3e3),this.notify(`${hi(e,t-1).toUpperCase()} · ${e.name} — S para comenzar`),!0}start(t="poema",{dissolve:e=!1,variante:n=null}={}){const i=this.state==="artist",s=t==="muro"?n||"muro":null;Ze(this.loopTimer),this.loopToken++;const r=this.placaStage.visible||this.titleStage.visible;this._hideImage();const o=this.field;o.setBackdropHoles([]),this.state!=="perform"&&(o.releaseFigure(!0),e?o.dissolveTitle(2.6):o.clearTitle());const l=s==="sedimento"||s==="partitura"?s:null;o.flowMode!==l&&o.clearFlow(),!(this.state==="perform"&&this.mode===t&&this.variant===s)&&t!=="muro"&&o.clearSparse(),o.sparseMode=t==="pocas"||s==="constelacion";const u={...cn.cero,...this.settings.cero||{}};o.sparseMax=t==="pocas"?Math.round(Oo(+u.palabras,2,80,12)):14,o.sparseCfg=t==="pocas"?{lineas:u.lineas,vida:Oo(+u.vida,2,120,13),tamanos:u.tamanos,aparecen:Oo(+u.aparecen,5,100,100),reparto:Array.isArray(u.reparto)?u.reparto:null}:{lineas:"figura",vida:13,tamanos:"media",aparecen:100,reparto:null},o.sparseKeep=0,o.artistWall=s==="muro"||s==="cruce",o.flowMode=s==="sedimento"||s==="partitura"?s:null,o.artistCross=s==="cruce",o.backdropOnlyShape=t==="muro",o.wallFx=t==="poema"||t==="palabras",t==="pocas"?(o.releaseFigure(!0),o.clearTitle(),o.setShape(null),o.clearWords(),o.wipe(),o.wordsToBackdrop=!1,o.cursorEnabled=!1,o.setPhysics({modo:"lluvia_text_rain",intensidad:.15,velocidad:.3,turbulencia:.1,densidad:.3}),o.onTransition?.(.9)):t==="muro"?((this.state!=="perform"||e)&&o.dissolveBackdrop(2.6),o.setShape(null),o.clearWords(),o.clearSparse(),o.clearFlow(),o.setBackdrop(!0),o.wordsToBackdrop=!1,o.cursorEnabled=!1,o.setSceneDensity(0),o.setPhysics({modo:"lluvia_text_rain",intensidad:.2,velocidad:.3,turbulencia:.1,densidad:.3})):t==="palabras"?(o.releaseFigure(!0),o.setBackdrop(!0),o.wordsToBackdrop=!0,o.cursorEnabled=!1,o.setSceneDensity(.05),o.setPhysics({modo:"lluvia_text_rain",intensidad:.25,velocidad:.3,turbulencia:.1,densidad:.4})):(o.clearWords(),o.setBackdrop(!0),o.wordsToBackdrop=!1,o.cursorEnabled=!0,o.setSceneDensity(.18),o.setPhysics({modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.2,densidad:.6})),this.state="perform",this.mode=t,this.variant=s,t==="pocas"&&this._showCorner(r?1300:0);const h=i&&this.artistAt?3e3-(performance.now()-this.artistAt):0;if(h>0){const d=++this.recToken;this.recording=!1,an(()=>d===this.recToken&&this.state==="perform"&&this._setRecording(!0),h)}else this._setRecording(!0);this.notify(`● GRABANDO · ${{palabras:"palabras",pocas:"pocas palabras",muro:"artista"}[t]||"poema"}`)}goSparse(){this.start("pocas")}startWords(){this.state==="perform"&&this.mode==="palabras"&&this.recording||this.start("palabras")}_setRecording(t){t||(this.recToken=(this.recToken||0)+1),this.recording=t,this.onSession({recording:t,mode:this.mode})}resync(){this.onSession({recording:this.recording,mode:this.mode})}}const ss=[["#ccff00","Lima · Conexión Sonora"],["#e5ff80","Lima claro"],["#a3cc00","Lima oscuro"],["#30d618","Verde · Blockchain"],["#8ef07f","Verde claro"],["#1e8a0f","Verde oscuro"]],La=[["#ff9898","Rosa"],["#9999ff","Ciclo Refracción"],["#3333cb","Cinema Liminal"],["#cccccc","Talleres y charlas"],["#9900cc","Espacio Inmersivo"],["#0074ff","Hackatón"],["#e6005c","Exposición"],["#8ecddd","Órbita Performer"]],Ph={verdes:"Verdes de marca",manual:"Otros colores del manual",blanco:"Blanco",libre:"Color libre"},fc=/^#[0-9a-f]{6}$/i,c_=new Set(["#ccff00","#e5ff80","#a3cc00"]);function Da(a){const t=a?.loop_estilo?.color_particulas,e={gama:"",color:"",mezcla:!0,contraste:1,...a?.particulas||{}};let n=fc.test(e.color||"")?e.color.toLowerCase():fc.test(t||"")?t.toLowerCase():"#ffffff",i=Ph[e.gama]?e.gama:ss.some(([l])=>l===n)?"verdes":n==="#ffffff"?"blanco":La.some(([l])=>l===n)?"manual":"libre";i==="blanco"&&(n="#ffffff"),i==="verdes"&&!ss.some(([l])=>l===n)&&(n=ss[0][0]);const s=c_.has(n)?"#30d618":"#ccff00",r=i==="verdes"&&e.mezcla!==!1?s:n,o=Math.min(3,Math.max(.3,+e.contraste||1));return{gama:i,color:n,color2:r,mezcla:e.mezcla!==!1,contraste:o}}const h_=[["C","abrir / cerrar este panel"],["→ / ←","loop: alterna FLAT ↔ título del ciclo (desde otro paso vuelve a FLAT). Los logos pasan solos en el loop automático"],["T","desde el título (o cuando sea): empieza a grabar en modo palabras, hasta elegir artista"],["tecla del artista","la que tiene cada uno en «Artistas» (por defecto 1 … 9): su placa; cuando empieza a hablar el nombre se borra y arranca la animación (o con S)"],["0","sólo transcripción: se borra todo; pocas palabras que arman figuras entre ellas y se rompen con glitch"],["Z","cierre: todo se desarma y queda el logo de FLAT, que cada 4 s se rompe con glitch y se vuelve a armar"],["S","grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla)"],["P","detener la grabación (igual que S cuando está grabando)"],["L","volver al loop (deja de grabar)"],["F","pantalla completa"],["D","panel técnico / simulación sin micrófono"]],ko={verso:{min_s:0,palabras:1,pausa_s:0,max_s:0},estrofa:{min_s:14,palabras:10,pausa_s:1.8,max_s:45},contemplativa:{min_s:25,palabras:20,pausa_s:2.5,max_s:70}},u_={clasica:"clásica",muro:"muro",cruce:"cruce",constelacion:"constelación",sedimento:"sedimento",partitura:"partitura"},ie=a=>String(a??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),d_=[["#ff9898","Rosa"],["#9999ff","Ciclo Refracción"],["#3333cb","Cinema Liminal"],["#cccccc","Talleres y charlas"],["#9900cc","Espacio Inmersivo"],["#30d618","Blockchain"],["#0074ff","Hackatón"],["#ccff00","Conexión Sonora"],["#e6005c","Exposición"],["#8ecddd","Órbita Performer"]];class f_{constructor({getSettings:t,onChange:e,onDevice:n,onChannel:i,onChannel2:s,onSetRec:r,onShowPrompt:o,requestDevices:l,onScanLogos:c,onSaveKey:u,onRecord:h,onStop:d,onPreviewStyle:f,defaultPrompt:g}){this.onPreviewStyle=f,this.onOpenFolder=arguments[0].onOpenFolder,this.onTestGrid=arguments[0].onTestGrid,this.onRecord=h,this.onStop=d,this.onSaveKey=u,this.onScanLogos=c,this.getSettings=t,this.onChange=e,this.onDevice=n,this.onChannel=i,this.onSetRec=r,this.onCronograma=arguments[0].onCronograma,this.onOpenPage=arguments[0].onOpenPage,this.onKey=arguments[0].onKey,this.remoto=!!arguments[0].remoto,this.crono=null,this.onShowPrompt=o,this.requestDevices=l,this.defaultPrompt=g||"",this.devices=[],this.currentDevice="",this.peak=0,this.lastAudio=0,this.backend=!1;const _=document.createElement("div");_.id="config",this.remoto&&_.classList.add("remoto"),this.avanzado=!1;try{this.avanzado=localStorage.getItem("panelC_avanzado")==="1"}catch{}_.classList.toggle("simple",!this.avanzado),this.lineup={},this.activeKey="",_.innerHTML=`
      <header><h1><span data-pres-title>FLAT</span> · operación</h1><span class="saved" data-saved></span><button data-act="avanzado" title="todo lo demás: cronograma, artistas, micrófono, imagen, logos…">Ajustes ▸</button><button data-act="close">Cerrar (C)</button></header>
      <section class="principal">
        <div class="state">Estado: <b data-state>—</b></div>
        <p class="hint warn" data-notice></p>
        <div class="escena" data-escena></div>
        <div class="row rec">
          <button data-act="record" class="rec-on">● Grabar (S)</button>
          <button data-act="stop" class="rec-off">■ Detener (P)</button>
        </div>
        <div class="particulas" data-part></div>
        <details class="atajos"><summary>Atajos de teclado</summary>
          <dl class="keys">${h_.map(([m,p])=>`<dt>${m}</dt><dd>${p}</dd>`).join("")}</dl>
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
        <div class="row"><label><input type="checkbox" data-dibujos> Dibujos con palabras: lo que se dice arma figuras en la pared (como en Umbral). Apagado: sólo las palabras</label></div>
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
          ${d_.map(([m,p])=>`<button data-act="swatch" data-color="${m}" title="${p} ${m}" style="background:${m}"></button>`).join("")}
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
          <select data-presentacion>${Object.entries(qe).map(([m,p])=>`<option value="${m}">${ie(p)}</option>`).join("")}</select>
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
        <p class="hint">El color y el contraste de las partículas están arriba de todo, en «Partículas».</p>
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
    `,document.body.appendChild(_),this.el=_,this.$=m=>_.querySelector(m),this.fileInput=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"}),_.addEventListener("click",m=>this._click(m)),this.avanzado&&(_.querySelector('[data-act="avanzado"]').textContent="Ajustes ▾"),_.addEventListener("input",m=>this._input(m)),_.addEventListener("change",m=>this._input(m))}get isOpen(){return this.el.classList.contains("open")}toggle(t){const e=t??!this.isOpen;if(this.el.classList.toggle("open",e),e){this.render(),this.requestDevices();for(const n of this.getSettings().loop||[])n.tipo==="logos"&&n.carpeta&&this.onScanLogos?.(n.carpeta)}else document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur()}_renderParticulas(){const t=this.$("[data-part]");if(!t)return;const e=Da(this.getSettings());if(t.contains(document.activeElement)&&document.activeElement.matches("input[type=range],input[type=color]")){const s=t.querySelector("[data-pt-contraste] + output");s&&(s.textContent=e.contraste.toFixed(2));return}const n=s=>`<div class="swatches">${s.map(([r,o])=>`<button data-act="pt-color" data-color="${r}" title="${ie(o)} ${r}" class="${r===e.color?"on":""}" style="background:${r}"></button>`).join("")}</div>`,i=`<h3 class="lu-turno">Partículas</h3>
      <div class="pt-gamas">${Object.entries(Ph).map(([s,r])=>`<button data-act="pt-gama" data-gama="${s}" class="${e.gama===s?"on":""}">${ie(r)}</button>`).join("")}</div>
      ${e.gama==="verdes"?n(ss)+`<label class="pt-mezcla"><input type="checkbox" data-pt-mezcla${e.mezcla?" checked":""}> Mezclar lima y verde (cada partícula toma uno de los dos)</label>`:e.gama==="manual"?n(La):e.gama==="libre"?`<div class="row"><span>Color:</span><input type="color" data-pt-color value="${e.color}"></div>`:""}
      <div class="slider"><span>Contraste</span><input type="range" min="0.3" max="3" step="0.05" data-pt-contraste value="${e.contraste}"><output>${e.contraste.toFixed(2)}</output></div>
      <p class="hint">Figuras de puntos del loop y de las ilustraciones. Contraste: menos = parejas y suaves · más = luces y sombras marcadas (1 = como siempre).</p>`;t.innerHTML!==i&&(t.innerHTML=i)}_setParticulas(t){this._commit(e=>{const n=Da(e);e.particulas={gama:n.gama,color:n.color,mezcla:n.mezcla,contraste:n.contraste,...t},e.loop_estilo&&(e.loop_estilo.color_particulas=e.particulas.color)})}setActiveKey(t){this.activeKey=t,this._renderEscena(this.getSettings().artists||[])}_placaInfo(t){if(!t)return null;const e=t.replace(/\/[^/]+$/,"");e in this.lineup||(this.lineup[e]=null,fetch(`${e}/placas.json`,{cache:"no-cache"}).then(s=>s.ok?s.json():null).then(s=>{s&&(this.lineup[e]=s,this._renderEscena(this.getSettings().artists||[]))}).catch(()=>{}));const n=this.lineup[e],i=n?.placas?.find(s=>s.imagen===t);return i?{...i,turnos:n.turnos||{}}:null}_renderEscena(t){const e=this.$("[data-escena]");if(!e)return;const n=u=>this.activeKey===u?" on":"",i=u=>u==="arrowleft"?"←":u==="arrowright"?"→":u.toUpperCase(),s=(u,h,d="")=>`<button data-act="tecla" data-k="${ie(u)}" class="${d}${n(u)}" title="tecla ${ie(i(u))}">${h}</button>`,r=t.map((u,h)=>({k:hi(u,h),n:String(u?.name||"").trim(),info:this._placaInfo(u?.imagen),img:u?.imagen||""})).filter(u=>u.k&&u.n),o=[];for(const u of r){const h=u.info?.turno?`Turno ${u.info.turno}`:"Placas";let d=o.find(f=>f.g===h);d||o.push(d={g:h,hs:u.info?.turnos?.[u.info.turno]||"",items:[]}),d.items.push(u)}const l=u=>{const h=u.info,d=h?.mini||u.img,f=h?[h.horario,h.parte].filter(Boolean).join(" · "):"";return s(u.k,`<span class="lu-k">${ie(i(u.k))}</span>${d?`<img src="${ie(d)}" alt="" loading="lazy">`:""}
        <span class="lu-tx">${f?`<span class="lu-h">${ie(f)}</span>`:""}<b>${ie(h?.titulo||u.n)}</b>${h?.quien?`<span class="lu-q">${ie(h.quien)}</span>`:""}</span>`,"lu")},c=`<div class="lu-base">${s("0","<b>Escucha</b><span>sólo palabras · 0</span>","grande")}${s("l","<b>Loop</b><span>logos · L</span>","grande")}${s("z","<b>Cierre</b><span>logo FLAT · Z</span>","grande")}</div>
      <div class="lu-paso">${s("arrowleft","← paso del loop")}${s("arrowright","paso del loop →")}</div>
      ${o.map(u=>`<h3 class="lu-turno">${ie(u.g)}${u.hs?` <span>${ie(u.hs)}</span>`:""}</h3><div class="lu-lista">${u.items.map(l).join("")}</div>`).join("")||'<p class="hint">Sin placas cargadas: «Ajustes ▸» → «Cronograma del día» → «Usar estas placas».</p>'}`;e.innerHTML!==c&&(e.innerHTML=c)}render(){const t=this.getSettings(),e=t.artists||[];this._renderEscena(e),this._renderParticulas();const n={en_vivo:!0,aviso:!0,boton:!0,...t.web_vista||{}};for(const b of this.el.querySelectorAll("[data-web]"))b.checked=n[b.dataset.web]!==!1;const i=b=>{const x=hi(e[b],b);if(!x)return"sin tecla: elegí una letra o un número";const M=e.findIndex((I,V)=>V<b&&I?.name?.trim()&&hi(I,V)===x);return M>=0?`la tecla ${x.toUpperCase()} ya es de «${e[M].name}»: este no se activa`:""},s=e.map((b,x)=>b?.name?.trim()?i(x):"").filter(Boolean);this.$("[data-artists-msg]").textContent=this._keyMsg||s[0]||"",this._keyMsg="",this.$("[data-artists]").innerHTML=e.map((b,x)=>`<div class="item" data-i="${x}">
          <input data-field="tecla" class="tecla${i(x)?" bad":""}" maxlength="1" value="${ie(b.tecla||"")}" placeholder="${ie(hi({},x).toUpperCase()||"–")}" title="${ie(i(x)||"tecla que muestra su placa (letra o número)")}">
          <input data-field="artist" value="${ie(b.name)}" placeholder="Nombre del disertante">
          <input data-field="imagen" class="placa" value="${ie(b.imagen||"")}" placeholder="placa: imagen (opcional)" title="imagen de la placa (p. ej. placas/2026-12-04/01-clinica-de-vj.jpg): ocupa la pared de frente en lugar del nombre">
          <select data-field="animacion" title="animación al hablar">${[["",`animación: automática (${u_[Ch({tecla:b.tecla},x)]})`],["clasica","clásica (muro + transcripción)"],["muro","muro de tamaños + dibujo"],["cruce","cruce (horizontal/vertical) + dibujo"],["constelacion","constelación + dibujo"],["sedimento","sedimento (caen y se apilan) + dibujo"],["partitura","partitura (carriles que se deslizan) + dibujo"]].map(([M,I])=>`<option value="${M}"${(b.animacion||"")===M?" selected":""}>${I}</option>`).join("")}</select>
          <button data-act="up" title="subir">↑</button><button data-act="down" title="bajar">↓</button>
          <button data-act="del" title="quitar">✕</button></div>`).join("");const r=t.loop||[];this.$("[data-loop]").innerHTML=r.map((b,x)=>{if(b.tipo==="logos")return this._logosStep(b,x);const M=String(b.contenido||"").startsWith("data:");return`<div class="item step" data-i="${x}">
          <span class="num">${x+1}</span>
          ${this._tipoSelect(b)}
          <input data-field="contenido" value="${M?"(archivo subido)":ie(b.contenido)}" ${M?"readonly":""} placeholder="${b.tipo==="imagen"?"loop/logo.png":"FLAT"}">
          ${b.tipo==="imagen"?'<button data-act="upload">Subir…</button>':""}
          <select data-field="render">
            ${b.tipo==="imagen"?"":`<option value="solido"${b.render==="solido"?" selected":""}>sólido (tipografía FLAT)</option>`}
            <option value="letras"${b.render==="letras"?" selected":""}>letras</option>
            ${b.tipo==="imagen"?`<option value="imagen"${b.render==="imagen"?" selected":""}>imagen</option>`:`<option value="titulo"${b.render==="titulo"?" selected":""}>título</option>`}
          </select>
          <input data-field="duracion" type="number" min="2" max="600" value="${+b.duracion||10}" title="segundos"><span class="unit">s</span>
          <input data-field="letras" value="${ie(b.letras)}" placeholder="texto de las letras" title="con qué texto se forman las letras">
          <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button></div>`}).join("");const o=this.$("[data-prompt]");document.activeElement!==o&&(o.value=t.prompt_estetica||this.defaultPrompt);const l=this.$("[data-curaduria]");document.activeElement!==l&&(l.value=t.curaduria||""),this.$("[data-dibujos]").checked=!!t.dibujos;for(const b of this.el.querySelectorAll('input[data-sopt="imagenes"]'))b.checked=b.value===(t.imagenes||"grilla");this.$('select[data-sopt="polaridad"]').value=t.polaridad||"alternar";const c=["emoji","llm","letras"].includes(t.forma_grilla)?t.forma_grilla:"llm";this.$('select[data-sopt="tratamiento"]').value=t.tratamiento||"azar",this.$('select[data-sopt="dibujo_letras"]').value=["rampa","hibrido","estructura","brillo"].includes(t.dibujo_letras)?t.dibujo_letras:"hibrido",this.$('select[data-sopt="tratamiento"]').disabled=(t.dibujo_letras||"hibrido")!=="brillo",this.$('select[data-sopt="forma_grilla"]').value=c,this._renderPresets(t,c),this.$("[data-voz]").checked=t.inicio_por_voz!==!1,this.$("[data-umbral-voz]").value=t.umbral_voz??.35,this.$("[data-presentacion]").value=Ci(t.presentacion)||"flat",this.$("[data-pres-title]").textContent=Pa(t),this.$("[data-umbral-val]").textContent=Number(t.umbral_voz??.35).toFixed(2);const u=t.formato||"1822x737",h=this.$("select[data-formato]");h.value=[...h.options].some(b=>b.value===u)?u:"otro";const d=this.$("[data-formato-otro]");document.activeElement!==d&&(d.value=h.value==="otro"?u:""),d.style.display=h.value==="otro"?"":"none";const f=window.devicePixelRatio||1;this.$("[data-ventana]").textContent=`Esta ventana mide ${Math.round(innerWidth*f)} × ${Math.round(innerHeight*f)} px · se usa ${Oh()}.`;const g=this.$("[data-formato-url]");g.style.display=sl()?"":"none",g.textContent=sl()?"Formato fijado por el lanzador (p. ej. start_instalacion_13480.bat): lo de abajo no se usa mientras tanto.":"",this._renderFranjas(t);const _=this.$("[data-prompt-grilla]");document.activeElement!==_&&(_.value=t.prompt_grilla||this.defaultPromptGrid||""),this.$('select[data-sopt="director"]').value=t.director||"openai";const m=t.estilos||{activos:["caligrama"],modo:"llm"};for(const b of this.el.querySelectorAll("[data-style]"))b.checked=(m.activos||[]).includes(b.dataset.style);this.$("[data-estmodo]").value=m.modo||"llm";const p=t.marca||{};for(const b of this.el.querySelectorAll("[data-marca]"))b.type==="checkbox"?b.checked=b.dataset.marca==="global"?p.global===!0:p[b.dataset.marca]!==!1:b.value=p[b.dataset.marca]||"#F4F1EA";this.$("[data-brand-font]").textContent=p.fuente_nombre||"(sin cargar: usa la mono)";const w=t.muro||{};for(const b of this.el.querySelectorAll("[data-muro]")){const x=b.dataset.muro;b.type==="checkbox"?b.checked=w[x]!==!1:(b.value=w[x]??(x==="filas"?34:"grilla"),b.type==="range"&&(b.nextElementSibling.textContent=b.value))}const S=this._cadence(t);for(const b of this.el.querySelectorAll("[data-cad]"))document.activeElement!==b&&(b.value=S[b.dataset.cad]),b.type==="number"&&(b.disabled=S.preset!=="personalizada");const y={palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100,...t.cero||{}};this._renderReparto(t);const R={fondo:1,palabras:1,cosas:1,...t.brillo||{}};for(const b of this.el.querySelectorAll("[data-cero], [data-brillo]")){const x=b.dataset.cero?y[b.dataset.cero]:R[b.dataset.brillo];document.activeElement!==b&&(b.value=x),b.type==="range"&&(b.nextElementSibling.textContent=b.dataset.brillo?(+x).toFixed(2):String(x))}const C={fondo:"orbital",tarjeta:!0,grilla:!0,bloques:!0,etiqueta:"MMAMM",tamano:1,color_particulas:"#ffffff",...t.loop_estilo||{}},E=this.$("[data-ocultos]");document.activeElement!==E&&(E.value=(t.logos_ocultos||[]).join(", "));for(const b of this.el.querySelectorAll("[data-lest]")){const x=C[b.dataset.lest];b.type==="checkbox"?b.checked=x!==!1:document.activeElement!==b&&(b.value=x),b.type==="range"&&(b.nextElementSibling.textContent=(+x).toFixed(2))}for(const b of this.el.querySelectorAll("[data-opt]")){const x=b.dataset.opt;b.type==="checkbox"?b.checked=t[x]!==!1:(b.value=t[x],b.nextElementSibling.textContent=(+t[x]).toFixed(2))}this._renderDevices()}_tipoSelect(t){const e=(n,i)=>`<option value="${n}"${t.tipo===n?" selected":""}>${i}</option>`;return`<select data-field="tipo">${e("texto","texto")}${e("imagen","imagen")}${e("logos","logos")}</select>`}_logosStep(t,e){const n=t.imagenes||[],i=this.logoCounts?.[t.carpeta],s=n.map((r,o)=>`<span class="thumb"><img src="${ie(r)}" alt=""><button data-act="del-logo" data-k="${o}" title="quitar">✕</button></span>`).join("");return`<div class="item step logos" data-i="${e}">
      <span class="num">${e+1}</span>
      ${this._tipoSelect(t)}
      <input data-field="carpeta" value="${ie(t.carpeta)}" placeholder="logos/otros" title="carpeta con los logos, dentro de Documentos/Ciclo FLAT">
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
      <input data-field="titulo" value="${ie(t.titulo||"")}" placeholder="${ie(Rh(t.carpeta)||"título de la tarjeta")}" title="título de la tarjeta (vacío: el de la carpeta · un guion «-»: sin título)">
      <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button>
      <div class="thumbs">${s}</div>
    </div>`}setLogoCount(t,e){this.logoCounts={...this.logoCounts||{},[t]:e},this.isOpen&&document.activeElement?.dataset?.field!=="carpeta"&&this.render()}_renderDevices(){const t=this.$("[data-device]"),e=['<option value="">(micrófono por defecto del sistema)</option>'].concat(this.devices.map(n=>`<option value="${n.index}">[${n.index}] ${ie(n.name)} — ${ie(n.hostapi)}${n.default?" ★":""}${n.virtual?"  (virtual: NO es un micrófono)":""}</option>`));t.innerHTML=e.join(""),t.value=String(this.currentDevice??""),this._renderChannels(),t.value!==String(this.currentDevice??"")&&this.currentDevice&&(t.insertAdjacentHTML("beforeend",`<option value="${ie(this.currentDevice)}">${ie(this.currentDevice)}</option>`),t.value=this.currentDevice)}_renderChannels(){const t=this.$("[data-channel]");if(!t||this.inputsN>1)return;const e=this.devices.find(s=>String(s.index)===String(this.currentDevice))||this.devices.find(s=>s.default),n=Math.max(1,Math.min(32,e?.channels||1)),i=Math.min(n,Math.max(1,+this.currentChannel||1));t.innerHTML=Array.from({length:n},(s,r)=>`<option value="${r+1}">${r+1}</option>`).join(""),t.value=String(i),t.disabled=n<=1,this.$("[data-channel-hint]").textContent=n>1?`${n} entradas en este dispositivo`:"una sola entrada"}setInputs(t){const e=this.$("[data-inputs]");if(!e||!this.isOpen)return;const n=t.n||0,i=t.current||1;if(this.inputsN=n,n<=1){e.innerHTML="",this.inputsCur=this.inputsSec=void 0;return}e.childElementCount!==n&&(e.innerHTML=Array.from({length:n},(l,c)=>`<button class="in" data-act="pick-input" data-ch="${c+1}" title="entrada ${c+1}"><i></i><b></b><span>${c+1}</span></button>`).join(""),this.inputsN=n);const s=this.$("[data-channel]"),r=this.$("[data-channel2]"),o=t.second||0;s&&s.options.length!==n&&(s.innerHTML=Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),s.disabled=!1,s.value=String(Math.min(n,i))),r&&r.options.length!==n+1&&(r.innerHTML='<option value="0">(ninguna)</option>'+Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),r.value=String(o)),(this.inputsCur!==i||this.inputsSec!==o)&&(this.inputsCur=i,this.inputsSec=o,this.currentChannel=i,s&&(s.value=String(i)),r&&(r.value=String(o)),this.$("[data-channel-hint]").textContent=`${n} entradas · va al show la ${i}${o?` + la ${o}`:""}`),this.inputsHold=this.inputsHold||new Float32Array(32),e.querySelectorAll("button.in").forEach((l,c)=>{const u=t.db?.[c]??-90,h=Math.max(0,Math.min(1,(u+60)/60));l.firstElementChild.style.height=`${Math.round(h*100)}%`;const d=Math.max(h,(this.inputsHold[c]||0)*.92);this.inputsHold[c]=d,l.children[1].style.bottom=`${Math.round(d*100)}%`,l.classList.toggle("cur",c+1===i),l.classList.toggle("sec",c+1===o),l.classList.toggle("hot",u>-40)})}setDevices(t,e,n){this.devices=t||[],this.currentDevice=e??"",n&&(this.currentChannel=n),this.isOpen&&this._renderDevices()}setGridTest(t){const e=this.$("[data-grid-preview]");if(!e)return;if(t.error){e.textContent=`Error: ${t.error}`;return}const n=t.direction||{},i=t.usada,s=this.getSettings().imagenes||"grilla",r=s!=="grilla"?`
⚠ «Imágenes» está en «${s}»: en vivo NO se usa la grilla. Elige «Grilla de texto» arriba.`:"",o=t.provider==="heuristic"?`
(No respondió ningún LLM: revisa la clave de OpenAI con el diagnóstico.)`:"",l=`${n.figura_libre||n.figura||""}${n.emoji?" "+n.emoji:""} · director: ${t.provider||"?"}${t.ms?` · ${t.ms} ms`:""}`,c=t.problema?`
Aviso del modelo: ${t.problema}.`:"";e.textContent=i?`${l}
Forma: ${i.origen} · ${i.pol}${c}${o}${r}

${i.grid.join(`
`)}`:`${l}
Sin forma.${c}${o}${r}`}setGridPresets(t){this.gridPresets=t||[],this.isOpen&&this._renderPresets(this.getSettings())}_renderPresets(t,e=t.forma_grilla||"emoji"){const n=this.$('select[data-sopt="grilla_preset"]');if(!n)return;const i=this.gridPresets||[];n.options.length!==i.length&&(n.innerHTML=i.map(o=>`<option value="${ie(o.id)}">${ie(o.nombre)}</option>`).join(""));const s=i.some(o=>o.id===t.grilla_preset)?t.grilla_preset:"composicion";n.value=s,this.$("[data-preset-row]").style.display=e==="llm"?"":"none";const r=i.find(o=>o.id===s);this.$("[data-preset-desc]").textContent=e==="llm"&&r?r.desc:e==="letras"?"El modelo dibuja la figura en arte ASCII usando sólo las letras de lo que se dijo; se muestra tal cual, en positivo, sobre negro.":e==="emoji"?"El modelo elige un emoji para el concepto y el programa calca su silueta (después pasa por el tratamiento).":""}setPromptPreview(t){const e=this.$("[data-prompt-preview]");e&&(e.textContent=t.error?`Error: ${t.error}`:`── SISTEMA (max_tokens ${t.max_tokens}) ──
${t.system}

── USUARIO ──
${t.user}`)}setDefaultPromptGrid(t){this.defaultPromptGrid=t||this.defaultPromptGrid,this.isOpen&&this.render()}setDefaultPrompt(t){this.defaultPrompt=t||this.defaultPrompt,this.isOpen&&this.render()}setState(t){this.$("[data-state]").textContent=t}setNotice(t){const e=this.$("[data-notice]");e&&(e.textContent=t||"")}setMicStatus(t){this.micStatus=t.mic,this.micDetail=t.mic_device||"";const e=this.$("[data-openai]");if(t.openai!==void 0){const i=t.openai;e.textContent=i==="connected"?`conectada · ${t.openai_detail||""}`:`${i}${t.openai_detail?` — ${t.openai_detail}`:""}`,e.className=i==="connected"?"ok":i==="error"||i==="reconnecting"?"bad":""}const n=this.$("[data-difusion]");if(n&&t.difusion!==void 0){const i=String(t.difusion);n.textContent=i==="ok"?"publicando ✓ (la web dice «EN VIVO»)":i,n.className=i==="ok"?"ok":i==="conectando"?"":"bad"}}setKeyStatus(t={}){const e=this.$("[data-key-status]");if(t.ok===!1){e.textContent=t.error||"clave no válida",e.className="bad";return}e.textContent=t.has_key?`guardada ✓ ${t.masked} · ${t.source||""}`:"sin clave: pégala arriba",e.className=t.has_key?"ok":"bad"}setLastDirection(t){const e=this.$("[data-last]"),n=Number.isFinite(t.latencia_ms)?`${(t.latencia_ms/1e3).toFixed(1)} s`:"—",i=t.origen==="llm"?`dibujada por el LLM («${t.figura_libre||t.figura}»)`:t.origen==="biblioteca"?t.pidio==="llm"?`biblioteca (el dibujo del LLM no sirvió) · ${t.figura}`:`biblioteca · ${t.figura}`:t.pidio==="grilla"&&t.origen?t.origen:"sin figura (modo simbólico)";e.textContent=`${n} · ${t.estiloVisto?t.estiloVisto+" · ":""}${i} · ${t.provider||""}`,e.className=t.latencia_ms>6e3?"bad":"ok"}_cadence(t){const e=t.cadencia||{},n=e.preset||"estrofa";return{preset:n,...ko[n]||ko.estrofa,...n==="personalizada"?e:{}}}setCadence(t){const e=this.$("[data-cadence]");if(t.disparo){e.textContent=`pedida (${t.disparo}) · dibujando…`,e.className="ok";return}const n=Math.max(0,(t.min_s||0)-(t.desde_imagen||0));e.textContent=`${t.palabras}/${t.objetivo} palabras`+(n>.5?` · faltan ${Math.ceil(n)} s de mínimo`:" · al cerrar la estrofa"),e.className=""}setCronograma(t){if(!t)return;this.crono={...t,umbral:(t.umbral||[]).map(n=>({...n})),charlas:(t.charlas||[]).map(n=>({...n})),placas:(t.placas||[]).map(n=>({...n}))},this._cronoConfirm="";const e=this.$("[data-crono-fecha]");e&&document.activeElement!==e&&t.fecha&&(e.value=t.fecha),this._renderCrono()}autoPlacas(t){const e=new Date,n=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,s=!(this.getSettings().artists||[]).some(l=>l?.name?.trim()&&!/^Nombre del artista \d+$/.test(l.name.trim()));if(!t?.placas?.length||t.fecha!==n||this.getSettings().placas_auto===n&&!s)return!1;const r=this._cronoKeys(t.placas),o=t.placas.map((l,c)=>({name:l.nombre,tecla:r[c],imagen:l.imagen})).filter(l=>l.tecla);return o.length?(this._commit(l=>{l.artists=o,l.placas_auto=n}),console.info("[placas] cargadas las placas del día:",o.length),!0):!1}_cronoKeys(t){const e=[..."123456789abeghijkmnoqruvwxy"].filter(i=>!Ra.has(i));let n=0;return t.map(i=>i.usar&&e[n++]||"")}_renderCrono(){const t=this.crono,e=this.$("[data-crono-info]"),n=this.$("[data-crono]");if(!t||!e||!n)return;const i=t.error?`No pude leer el cronograma: ${t.error}`:"";e.textContent=i||`${t.dia} · ${t.fuente||""} · leído a las ${t.actualizado||""}${t.aviso?` · ${t.aviso}`:""}`,e.classList.toggle("warn",!!i);const s=[["umbral",`Ciclo Umbral (lecturas) — ${qe.flat}`]];s.unshift(["placas",`Placas del día (diapositivas)${t.placas_titulo?` — ${t.placas_titulo}`:""}`]);let r=s.filter(([o])=>t[o]?.length).map(([o,l])=>{const c=this._cronoKeys(t[o]),u=c.filter(Boolean).length,h=this._cronoConfirm===o;return`<div class="crono" data-g="${o}">
          <h3>${ie(l)}${t.sugerida===o?' <span class="sug">· sugerida hoy</span>':""}</h3>
          ${t[o].map((d,f)=>`<label class="item crono-item${d.usar?"":" off"}">
            <input type="checkbox" data-crono-i="${f}"${d.usar?" checked":""}>
            <b class="k">${ie((c[f]||"·").toUpperCase())}</b>
            <span class="n">${ie(d.nombre)}</span><span class="d">${ie(d.detalle)}</span></label>`).join("")}
          <button data-act="crono-usar" data-g="${o}"${u?"":" disabled"}>${h?"¿Seguro? Reemplaza los artistas cargados — apretá de nuevo":o==="placas"?`Usar estas ${u} placas (cada tecla muestra su diapositiva)`:`Usar estas ${u} placas (presentación ${ie(qe[Ci(o)])})`}</button>
        </div>`}).join("");!r&&!i&&(r='<p class="hint">Ese día no hay placas ni Umbral con nombres en el cronograma.</p>'),t.otras?.length&&(r+=`<p class="hint">También ese día: ${t.otras.map(ie).join(" · ")}</p>`),n.innerHTML=r}_useCrono(t){const n=this.crono?.[t]||[],i=this._cronoKeys(n),s=n.map((u,h)=>({name:u.nombre,tecla:i[h],...u.imagen?{imagen:u.imagen}:{}})).filter(u=>u.tecla);if(!s.length)return;const r=(this.getSettings().artists||[]).map(u=>u?.name?.trim()).filter(u=>u&&!/^Nombre del artista \d+$/.test(u)),o=r.length===s.length&&r.every((u,h)=>u===s[h].name);if(r.length&&!o&&this._cronoConfirm!==t){this._cronoConfirm=t,this._renderCrono();return}this._cronoConfirm="";const l=[...Object.values(qe),"UMBRAL"].map(u=>u.toLowerCase()),c=qe[Ci(t)];this._commit(u=>{if(u.artists=s,t==="placas")return;u.presentacion=Ci(t);const h=u.loop||[],d=h.findIndex(f=>f&&f.tipo==="texto"&&l.includes(String(f.contenido||"").trim().toLowerCase()));d>=0&&(h[d]={...h[d],contenido:c,letras:c.toUpperCase()})}),this._keyMsg="",this._renderCrono()}setRecInfo(t,e=null){if(e)this.recText=`RE-PROYECTANDO ${e.carpeta} (${Math.round(e.duracion/60)} min). Nada se graba.`;else if(t&&t.carpeta){const i=Math.round(t.segundos||0),s=/(\d\d)-(\d\d)-\d\d$/.exec(t.carpeta);this.recText=`● Grabando la sesión${s?` desde las ${s[1]}:${s[2]}`:""}: ${t.carpeta} · ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} de audio · ${t.eventos||0} eventos`}else t===null&&(this.recText="La sesión no se está grabando (backend con --no-record o sin permiso de escritura).");if(t&&!e){t.carpeta?t.error&&(this.recText+=` · ${t.error}`):this.recText=t.pedida===!1?`○ Grabación apagada (carpeta: ${t.raiz}).`:`✗ No se está grabando${t.error?`: ${t.error}`:""}.`;const i=this.$("[data-rec-on]"),s=this.$("[data-rec-dir]");i&&(i.checked=t.pedida!==!1),s&&document.activeElement!==s&&t.raiz&&(s.value=t.raiz)}const n=this.$("[data-recinfo]");n&&this.recText&&(n.textContent=this.recText,n.classList.toggle("warn",!!(t&&(t.error||!t.carpeta&&t.pedida!==!1))))}setUserDir(t){t&&(this.$("[data-userdir]").textContent=`${t}/logos  (organizadores · socio-cultural · patrocinadores · acompanan · embajadas · media-partner)`)}setBackend(t){this.backend=t}setLevel(t,e){if(this.lastAudio=performance.now(),this.peak=Math.max(t,this.peak*.97),!this.isOpen)return;const n=this.$("[data-vu]");if(n.style.width=`${Math.round(Math.min(1,t)*100)}%`,n.className=t>.95?"hot":t>.08?"ok":"",this.$("[data-peak]").style.left=`${Math.round(Math.min(1,this.peak)*100)}%`,this.$("[data-db]").textContent=Number.isFinite(e)?`${e.toFixed(1)} dBFS`:"—",this.micStatus==="silencio"||this.micStatus==="error")return;const i=this.$("[data-signal]");i.textContent=t>.95?"saturando: baja la ganancia":this.peak>.08?"señal OK":"silencio / sin señal",i.className=t>.95?"bad":this.peak>.08?"ok":""}tick(){if(this.isOpen)if(!this.backend)this.$("[data-signal]").textContent="backend desconectado",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%";else if(this.micStatus==="silencio"||this.micStatus==="error"){const t=this.$("[data-signal]");t.textContent=this.micStatus==="silencio"?`silencio absoluto: ${this.micDetail}`:`error: ${this.micDetail}`,t.className="bad"}else performance.now()-this.lastAudio>1200&&(this.$("[data-signal]").textContent="el micrófono no entrega audio",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%")}flashSaved(){const t=this.$("[data-saved]");t.textContent="guardado ✓",clearTimeout(this._savedT),this._savedT=setTimeout(()=>t.textContent="",1500)}_repartoValues(t){const{walls:e,front:n}=Ps(),i=t.cero?.reparto;if(Array.isArray(i)&&i.length===e.length)return i.map(r=>Math.max(0,Math.min(100,+r||0)));if(e.length<2)return[100];const s=e.reduce((r,o,l)=>r+(l===n?0:o.x1-o.x0),0)||1;return e.map((r,o)=>o===n?50:Math.round(50*(r.x1-r.x0)/s))}_renderReparto(t,e=!1){const n=this.$("[data-reparto]");if(!n)return;const{walls:i,front:s}=Ps(),r=this._repartoValues(t),o=u=>i.length<2?"Pantalla":u===s?"Frente":u<s?s-u>1?`Izquierda ${s-u}`:"Izquierda":u-s>1?`Derecha ${u-s}`:"Derecha";(e||n.childElementCount!==i.length)&&(n.innerHTML=i.map((u,h)=>`<div class="slider"><span>${o(h)}${u.px?` (${u.px} px)`:""}</span><input type="range" min="0" max="100" step="5" data-reparto="${h}"><output></output></div>`).join("")),n.querySelectorAll("[data-reparto]").forEach(u=>{const h=r[+u.dataset.reparto]??0;document.activeElement!==u&&(u.value=h),u.nextElementSibling.textContent=String(h)});const l=r.reduce((u,h)=>u+h,0),c=!Array.isArray(t.cero?.reparto);this.$("[data-reparto-info]").innerHTML=i.length<2?"Con una sola pantalla no hay reparto.":l<=0?"Todas en 0: se usa el reparto automático.":`${c?"<b>Automático</b> (como antes). ":""}Qué parte de las figuras de la tecla 0 va a cada pared: `+i.map((u,h)=>`${o(h).toLowerCase()} ${Math.round(r[h]/l*100)} %`).join(" · ")+". Los valores se toman como proporción (no hace falta que sumen 100). En 0, esa pared queda sin palabras. Cada figura va entera en una pared y puede caer en cualquier parte de ella."}_setFranjas(t){this._commit(e=>e.franjas=Yi(t),!1),this._renderFranjas(this.getSettings())}_renderFranjas(t){const e=this.$("[data-franjas-bar]");if(!e)return;const n=Math.max(1,Rs()),i=Yi(t.franjas||[]).filter(_=>_.desde<n),s=this.$("[data-franjas]");document.activeElement!==s&&(s.value=i.map(_=>`${_.desde}-${Math.min(n,_.hasta)}`).join(", "));const r=i.reduce((_,m)=>_+Math.min(n,m.hasta)-m.desde,0);this.$("[data-franjas-info]").textContent=i.length?`${i.length} franja${i.length>1?"s":""} · ${r} px en negro de ${n} (${Math.round(r/n*100)} %).`:`Sin franjas: se escribe en los ${n} px.`;const o=_=>`${Math.min(n,Math.max(0,_))/n*100}%`,l=(_,m="",p="")=>{const w=document.createElement("div");return w.style.cssText=`position:absolute;top:0;height:100%;box-sizing:border-box;${_}`,w.textContent=m,p&&(w.title=p),w},c=[],u=Ps();if(u.walls.forEach((_,m)=>c.push(l(`left:${_.x0*100}%;width:${(_.x1-_.x0)*100}%;border-right:1px solid #55524c;color:#77736b;font-size:10px;line-height:32px;text-align:center;pointer-events:none;overflow:hidden;white-space:nowrap`,u.walls.length>1?`${m===u.front?"frente · ":""}${_.px??""}`:""))),i.forEach((_,m)=>{const p=l(`left:${o(_.desde)};width:calc(${o(_.hasta)} - ${o(_.desde)});background:#000;border:1px dashed #b05050;cursor:pointer`,"",`${_.desde}-${Math.min(n,_.hasta)} px · clic para sacarla`);p.dataset.franja=String(m),c.push(p)}),e.replaceChildren(...c),e.dataset.listo)return;e.dataset.listo="1";let h=null,d=null;const f=_=>{const m=e.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(_.clientX-m.left)/Math.max(1,m.width)))*Math.max(1,Rs())/5)*5};e.addEventListener("pointerdown",_=>{if(_.target.dataset.franja!=null){const m=Yi(this.getSettings().franjas||[]).filter(p=>p.desde<Rs());m.splice(+_.target.dataset.franja,1),this._setFranjas(m);return}h=f(_),e.setPointerCapture(_.pointerId),d=document.createElement("div"),d.style.cssText="position:absolute;top:0;height:100%;background:rgba(0,0,0,.75);border:1px dashed #b05050;pointer-events:none;color:#cfcac0;font-size:10px;line-height:32px;text-align:center;white-space:nowrap;overflow:visible",e.appendChild(d)}),e.addEventListener("pointermove",_=>{if(h==null||!d)return;const m=Math.max(1,Rs()),p=Math.min(h,f(_)),w=Math.max(h,f(_));d.style.left=`${p/m*100}%`,d.style.width=`${(w-p)/m*100}%`,d.textContent=`${p}-${w}`});const g=_=>{if(h==null)return;const m=Math.min(h,f(_)),p=Math.max(h,f(_));h=null,d?.remove(),d=null,p-m>=20&&this._setFranjas([...Yi(this.getSettings().franjas||[]),{desde:m,hasta:p}])};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",()=>{h=null,d?.remove(),d=null})}_commit(t,e=!0){const n=structuredClone(this.getSettings());t(n),this.onChange(n),e&&this.render(),this.flashSaved()}_click(t){const e=t.target?.closest?.("[data-act]")?.dataset?.act;if(!e)return;const n=t.target.closest(".item"),i=n?+n.dataset.i:-1,s=n?.parentElement?.matches("[data-artists]")?"artists":"loop",r=(o,l)=>{const c=i+l;c<0||c>=o.length||([o[i],o[c]]=[o[c],o[i]])};if(e==="close")this.toggle(!1);else if(e==="pt-gama"){const o=t.target.closest("[data-gama]").dataset.gama,l=Da(this.getSettings()).color,c=o==="verdes"?ss.some(([u])=>u===l)?l:ss[0][0]:o==="manual"?La.some(([u])=>u===l)?l:La[0][0]:o==="blanco"?"#ffffff":l;this._setParticulas({gama:o,color:c})}else if(e==="pt-color")this._setParticulas({color:t.target.dataset.color.toLowerCase()});else if(e==="avanzado"){this.avanzado=!this.avanzado,this.el.classList.toggle("simple",!this.avanzado),t.target.textContent=this.avanzado?"Ajustes ▾":"Ajustes ▸";try{localStorage.setItem("panelC_avanzado",this.avanzado?"1":"0")}catch{}}else if(e==="pick-input"&&t.shiftKey){const o=+t.target.closest("button").dataset.ch,l=o===this.inputsSec||o===this.currentChannel?0:o;this.inputsSec=l;const c=this.$("[data-channel2]");c&&(c.value=String(l)),this.onChannel2?.(l),this.flashSaved()}else if(e==="pick-input"){const o=+t.target.closest("button").dataset.ch;this.currentChannel=o,this.inputsCur=o;const l=this.$("[data-channel]");l&&l.options.length>=o&&(l.value=String(o)),this.peak=0,this.onChannel?.(o),this.flashSaved()}else if(e==="devices")this.requestDevices();else if(e==="show-prompt")this.onShowPrompt?.(this.$("[data-grid-text]")?.value||"");else if(e==="reparto-parejo"||e==="reparto-auto"){const o=Ps().walls,l=o.reduce((u,h)=>u+(h.x1-h.x0),0)||1,c=e==="reparto-auto"?null:o.map(u=>Math.round((u.x1-u.x0)/l*100));this._commit(u=>u.cero={...u.cero||{},reparto:c},!1),this._renderReparto(this.getSettings(),!0)}else if(e==="franjas-clear")this._setFranjas([]);else if(e==="add-artist")this._commit(o=>o.artists=[...o.artists||[],{name:""}]);else if(e==="add-step")this._commit(o=>o.loop=[...o.loop||[],{tipo:"texto",contenido:"",render:"letras",duracion:10,letras:""}]);else if(e==="up")this._commit(o=>r(o[s],-1));else if(e==="down")this._commit(o=>r(o[s],1));else if(e==="del")this._commit(o=>o[s].splice(i,1));else if(e==="reset-prompt")this._commit(o=>o.prompt_estetica="");else if(e==="tecla"){const o=t.target.closest("[data-k]").dataset.k;o.startsWith("arrow")||this.setActiveKey(o),this.onKey?.(o)}else if(e==="lest-color")this._commit(o=>o.loop_estilo={...o.loop_estilo||{},color_particulas:t.target.dataset.color.toLowerCase()});else if(e==="swatch")this._commit(o=>o.marca={...o.marca||{},acento:t.target.dataset.color.toUpperCase()});else if(e==="open-logos")this.onOpenFolder?.("logos");else if(e==="open-rec")this.onOpenFolder?.("grabaciones");else if(e==="crono-hoy"){const o=this.$("[data-crono-fecha]");o&&(o.value=""),this.onCronograma?.("")}else if(e==="crono-refresh")this.onCronograma?.(this.$("[data-crono-fecha]")?.value||"");else if(e==="acreditaciones")this.onOpenPage?.("acreditaciones","https://www.flatfestival.org/acreditaciones");else if(e==="crono-usar")this._useCrono(t.target.closest("[data-g]").dataset.g);else if(e==="rec-dir")this.onSetRec?.(this.$("[data-rec-on]").checked,this.$("[data-rec-dir]").value.trim());else if(e==="reset-prompt-grilla")this._commit(o=>o.prompt_grilla="");else if(e==="test-grid")this.$("[data-grid-preview]").textContent="Pidiendo la grilla…",this.onTestGrid?.(this.$("[data-grid-text]").value.trim());else if(e==="preview")this.onPreviewStyle?.(t.target.dataset.stylePreview);else if(e==="brand-font"){const o=Object.assign(document.createElement("input"),{type:"file",accept:".woff2,.woff,.ttf,.otf"});o.onchange=()=>{const l=o.files?.[0];if(!l)return;const c=new FileReader;c.onload=()=>this._commit(u=>u.marca={...u.marca||{},fuente:c.result,fuente_nombre:l.name}),c.readAsDataURL(l)},o.click()}else if(e==="record")this.onRecord?.();else if(e==="stop")this.onStop?.();else if(e==="save-key"){const o=this.$("[data-key]"),l=o.value.trim();if(!l)return;this.onSaveKey(l)?(o.value="",this.$("[data-key-status]").textContent="guardando…"):this.setKeyStatus({ok:!1,error:"backend desconectado: abre start_mac.command"})}else if(e==="scan")this.onScanLogos?.(this.getSettings().loop[i].carpeta);else if(e==="del-logo")this._commit(o=>o.loop[i].imagenes.splice(+t.target.dataset.k,1));else if(e==="upload-logos"){const o=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0});o.onchange=async()=>{const l=[...o.files||[]],c=await Promise.all(l.map(u=>new Promise(h=>{const d=new FileReader;d.onload=()=>h(d.result),d.readAsDataURL(u)})));this._commit(u=>u.loop[i].imagenes=[...u.loop[i].imagenes||[],...c])},o.click()}else e==="upload"&&(this.fileInput.value="",this.fileInput.onchange=()=>{const o=this.fileInput.files?.[0];if(!o)return;const l=new FileReader;l.onload=()=>this._commit(c=>c.loop[i].contenido=l.result),l.readAsDataURL(o)},this.fileInput.click())}_input(t){const e=t.target;if(e.matches("[data-pt-contraste]")){this._setParticulas({contraste:+e.value});return}if(e.matches("[data-pt-color]")){(t.type==="change"||t.type==="input")&&this._setParticulas({color:e.value.toLowerCase()});return}if(e.matches("[data-pt-mezcla]")){t.type==="change"&&this._setParticulas({mezcla:e.checked});return}if(e.matches("[data-channel2]")){t.type==="change"&&(this.inputsSec=+e.value,this.onChannel2?.(+e.value),this.flashSaved());return}if(e.matches("[data-channel]")){t.type==="change"&&(this.currentChannel=+e.value,this.peak=0,this.onChannel?.(+e.value),this.flashSaved());return}if(e.matches("[data-device]")){t.type==="change"&&(this.currentDevice=e.value,this._renderChannels(),this.peak=0,this.onDevice(e.value),this.flashSaved());return}if(e.matches("[data-prompt-grilla]")){clearTimeout(this._promptGT),this._promptGT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_grilla=o===(this.defaultPromptGrid||"").trim()?"":o,!1)},500);return}if(e.matches("[data-prompt]")){clearTimeout(this._promptT),this._promptT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_estetica=o===this.defaultPrompt.trim()?"":o,!1)},500);return}if(e.dataset.opt){const o=e.dataset.opt;e.type!=="checkbox"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l[o]=e.type==="checkbox"?e.checked:+e.value,!1);return}if(e.dataset.style){this._commit(o=>{const l={activos:[],modo:"llm",...o.estilos||{}},c=new Set(l.activos);e.checked?c.add(e.dataset.style):c.delete(e.dataset.style),o.estilos={...l,activos:[...c]}},!1);return}if(e.matches("[data-estmodo]")){if(t.type==="input")return;this._commit(o=>o.estilos={...o.estilos||{},modo:e.value},!1);return}if(e.dataset.marca){if(t.type==="input"&&e.type==="checkbox")return;this._commit(o=>o.marca={...o.marca||{},[e.dataset.marca]:e.type==="checkbox"?e.checked:e.value},!1);return}if(e.dataset.reparto!=null){const o=this._repartoValues(this.getSettings());o[+e.dataset.reparto]=+e.value,e.nextElementSibling.textContent=e.value,this._commit(l=>l.cero={...l.cero||{},reparto:o},!1),this._renderReparto(this.getSettings());return}if(e.dataset.cero||e.dataset.brillo){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cero?"cero":"brillo",l=e.dataset.cero||e.dataset.brillo;e.type==="range"&&(e.nextElementSibling.textContent=o==="brillo"?(+e.value).toFixed(2):e.value),this._commit(c=>c[o]={...c[o]||{},[l]:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.web){if(t.type!=="change")return;this._commit(o=>o.web_vista={en_vivo:!0,aviso:!0,boton:!0,...o.web_vista||{},[e.dataset.web]:e.checked},!1);return}if(e.matches("[data-ocultos]")){if(t.type!=="change")return;const o=[...new Set(e.value.split(",").map(l=>l.trim()).filter(Boolean))];this._commit(l=>l.logos_ocultos=o,!1);return}if(e.dataset.lest){const o=e.dataset.lest;if(t.type==="input"&&(e.tagName==="SELECT"||e.type==="checkbox"))return;e.type==="range"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l.loop_estilo={...l.loop_estilo||{},[o]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.muro){const o=e.dataset.muro;if(e.type==="range"&&(e.nextElementSibling.textContent=e.value),t.type==="input"&&e.tagName==="SELECT")return;this._commit(l=>l.muro={...l.muro||{},[o]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.cad){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cad;this._commit(l=>{const c=this._cadence(l);o==="preset"?Object.assign(c,{preset:e.value},ko[e.value]||{}):c[o]=Math.max(0,+e.value||0),l.cadencia=c},o==="preset");return}if(e.matches("[data-voz]")){this._commit(o=>o.inicio_por_voz=e.checked,!1);return}if(e.matches("[data-umbral-voz]")){this.$("[data-umbral-val]").textContent=Number(e.value).toFixed(2),this._commit(o=>o.umbral_voz=+e.value,!1);return}if(e.matches("select[data-formato]")){e.value==="otro"?(this.$("[data-formato-otro]").style.display="",this.$("[data-formato-otro]").focus()):this._commit(o=>o.formato=e.value,!1);return}if(e.matches("[data-franjas]")){if(t.type==="input")return;this._setFranjas(Yi(e.value));return}if(e.matches("[data-formato-otro]")){/^\s*\d{3,5}\s*[x×X*]\s*\d{3,5}\s*(@\s*\d{1,5}\s*)?(\/\s*\*?\d{2,5}(\s*,\s*\*?\d{2,5})+\s*)?$/.test(e.value)&&this._commit(o=>o.formato=e.value.replace(/\s/g,"").replace(/^(\d+)[×*X]+(\d+)/,"$1x$2"),!1);return}if(e.matches("[data-dibujos]")){this._commit(o=>o.dibujos=e.checked,!1);return}if(e.dataset.sopt){if(e.type==="radio"&&!e.checked)return;const o=e.dataset.sopt;this._commit(l=>l[o]=e.value,!1),(o==="forma_grilla"||o==="grilla_preset")&&this._renderPresets(this.getSettings()),o==="dibujo_letras"&&(this.$('select[data-sopt="tratamiento"]').disabled=e.value!=="brillo");return}if(e.matches("[data-rec-on]")){t.type==="change"&&this.onSetRec?.(e.checked,this.$("[data-rec-dir]").value.trim());return}if(e.matches("[data-rec-dir]"))return;if(e.matches("[data-crono-fecha]")){t.type==="change"&&e.value&&(this.$("[data-crono-info]").textContent="Leyendo el cronograma…",this.onCronograma?.(e.value));return}if(e.matches("[data-crono-i]")){if(t.type!=="change")return;const o=e.closest("[data-g]").dataset.g;this.crono[o][+e.dataset.cronoI].usar=e.checked,this._cronoConfirm="",this._renderCrono();return}if(e.matches("[data-presentacion]")){if(t.type!=="change")return;const o=[...Object.values(qe),"UMBRAL"].map(c=>c.toLowerCase()),l=qe[e.value]||qe.flat;this._commit(c=>{c.presentacion=e.value;const u=c.loop||[];let h=u.findIndex(d=>d&&d.tipo==="texto"&&o.includes(String(d.contenido||"").trim().toLowerCase()));h<0&&(h=u.findIndex(d=>d&&d.tipo==="texto")),h>=0&&(u[h]={...u[h],contenido:l,letras:l.toUpperCase()})});return}if(e.matches("[data-curaduria]")){clearTimeout(this._curT),this._curT=setTimeout(()=>this._commit(o=>o.curaduria=e.value.trim(),!1),500);return}const n=e.dataset.field,i=e.closest(".item");if(!n||!i)return;const s=+i.dataset.i;if(n==="artist"){this._commit(o=>o.artists[s].name=e.value,!1);return}if(n==="imagen"){this._commit(o=>o.artists[s].imagen=e.value.trim()||void 0,!1);return}if(n==="tecla"){if(t.type!=="input")return;const o=e.value.trim().toLowerCase().slice(0,1);if(o&&(Ra.has(o)||!/^[\p{L}\p{N}]$/u.test(o))){this._keyMsg=Ra.has(o)?`La tecla ${o.toUpperCase()} es del show (C, D, F, S, P, T, L, 0, 5): elegí otra.`:"Sólo una letra o un número.",this.render();return}this._commit(l=>l.artists[s].tecla=o||void 0);return}if(n==="animacion"){t.type==="change"&&this._commit(o=>o.artists[s].animacion=e.value||void 0,!1);return}if(t.type==="input"&&(n==="tipo"||n==="render"))return;const r=n==="tipo";this._commit(o=>{const l=o.loop[s];if(n==="duracion")l.duracion=Math.max(2,+e.value||10);else if(n==="por_pagina")l.por_pagina=Math.max(1,+e.value||8);else if(n==="monocromo")l.monocromo=e.checked;else{if(n==="contenido"&&e.readOnly)return;l[n]=e.value}n==="tipo"&&(l.render=l.tipo==="logos"?"imagen":"letras",l.tipo==="logos"&&Object.assign(l,{carpeta:l.carpeta||"logos/otros",imagenes:l.imagenes||[],por_pagina:l.por_pagina||8,monocromo:l.monocromo??!0}))},r)}}const p_=`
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
`,m_=`
  uniform vec3 uBase;
  uniform vec3 uSecond;
  uniform float uOpacity;
  uniform float uContrast;
  varying float vAlpha;
  varying float vLum;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c) * 4.0;
    if (d > 1.0) discard;
    float a = (1.0 - d) * (1.0 - d) * vAlpha * uOpacity;
    float l = clamp(0.5 + (vLum - 0.5) * uContrast, 0.0, 1.0);
    vec3 col = mix(uSecond, uBase, 0.35 + 0.65 * l);
    gl_FragColor = vec4(col * a, a);
  }
`;class g_{constructor({count:t=8e4,W:e=1778,H:n=1e3}={}){this.N=t,this.W=e,this.H=n,this.start=new Float32Array(t*3),this.target=new Float32Array(t*3),this.data=new Float32Array(t*4);for(let s=0;s<t;s++)this._ambient(this.target,s),this.start.set(this.target.subarray(s*3,s*3+3),s*3),this.data[s*4]=Math.random(),this.data[s*4+1]=Math.random()*.4;const i=new hn;this.aStart=new Pe(this.start,3).setUsage(ns),this.aTarget=new Pe(this.target,3).setUsage(ns),this.aData=new Pe(this.data,4).setUsage(ns),i.setAttribute("position",this.aTarget),i.setAttribute("aStart",this.aStart),i.setAttribute("aTarget",this.aTarget),i.setAttribute("aData",this.aData),this.uniforms={uTime:{value:0},uT0:{value:-100},uDur:{value:2.6},uRms:{value:0},uSize:{value:2.3},uScale:{value:1e3},uNoise:{value:2.5},uCamDist:{value:1866},uOpacity:{value:0},uDensity:{value:1},uBase:{value:new Wt("#F4F1EA")},uSecond:{value:new Wt("#8C8984")},uContrast:{value:1}},this.points=new dh(i,new Le({uniforms:this.uniforms,vertexShader:p_,fragmentShader:m_,transparent:!0,depthWrite:!1,depthTest:!1,blending:Br,blendSrc:Fs,blendDst:Fs})),this.points.frustumCulled=!1,this.points.renderOrder=-1,this.opacity=0,this.opacityTarget=.12,this.noiseTarget=2.5,this.time=0}_ambient(t,e){t[e*3]=(Math.random()-.5)*this.W*1.1,t[e*3+1]=(Math.random()-.5)*this.H*1.1,t[e*3+2]=(Math.random()-.5)*700}resize(t,e,n,i,s){this.W=t,this.H=e,this.uniforms.uScale.value=n/(2*Math.tan(jr.degToRad(i/2))),this.uniforms.uCamDist.value=s}_freezeCurrent(){const t=Math.min(1,Math.max(0,(this.time-this.uniforms.uT0.value)/this.uniforms.uDur.value));if(t>=1)this.start.set(this.target);else for(let e=0;e<this.start.length;e++)this.start[e]+=(this.target[e]-this.start[e])*t}_commit(t){this.uniforms.uT0.value=this.time,this.uniforms.uDur.value=t,this.aStart.needsUpdate=!0,this.aTarget.needsUpdate=!0,this.aData.needsUpdate=!0}setFigure(t,e,n=220){if(!t?.mask||!t?.lum)return;this._freezeCurrent();const i=t.res,{mask:s,lum:r}=t,o=[];for(let _=0;_<s.length;_++)s[_]>.5&&o.push(_);if(!o.length)return;const l=_=>{const m=_%i;return m===0||m===i-1||s[_-1]<.5||s[_+1]<.5||s[_-i]<.5||s[_+i]<.5},{k:c,cx:u,cy:h,ox:d,oy:f}=e;let g=1;for(let _=0;_<this.N;_++){let m,p=0,w=0;for(let x=0;x<12&&(m=o[Math.random()*o.length|0],p=l(m)?1:0,w=r[m],!(Math.random()<(p?1:.25+.75*w)));x++);const S=m%i+Math.random()-.5,y=(m/i|0)+Math.random()-.5,R=(S-d)*c+u,C=(f-y)*c+h,E=(w-.5)*n+(Math.random()-.5)*n*.18;this.target[_*3]=R,this.target[_*3+1]=C,this.target[_*3+2]=E;const b=Math.hypot(R-u,C-h);b>g&&(g=b),this.data[_*4+1]=w,this.data[_*4+3]=p}for(let _=0;_<this.N;_++){const m=Math.hypot(this.target[_*3]-u,this.target[_*3+1]-h)/g;this.data[_*4+2]=m*1.4+Math.random()*.9}this.uniforms.uDensity.value=Math.min(1.6,Math.max(.35,o.length*1.6/this.N)),this._commit(2.6),this.opacityTarget=1,this.noiseTarget=2.2}scatter(){this._freezeCurrent();for(let t=0;t<this.N;t++){const e=t*3,n=this.start[e],i=this.start[e+1],s=Math.hypot(n,i)+1,r=120+Math.random()*420;this.target[e]=n+n/s*r+(Math.random()-.5)*260,this.target[e+1]=i+i/s*r+Math.random()*220,this.target[e+2]=this.start[e+2]+(Math.random()-.5)*600,this.data[t*4+2]=Math.random()*.8,this.data[t*4+3]=0}this._commit(4.5),this.opacityTarget=.16,this.noiseTarget=9}setPalette(t,e,n=1){this.uniforms.uBase.value.copy(t),this.uniforms.uSecond.value.copy(e),this.uniforms.uContrast.value=n}update(t,e,n,{visible:i=!0,intensity:s=1}={}){this.time=e;const r=this.uniforms;r.uTime.value=e,r.uRms.value=n;const o=i?this.opacityTarget*s:0;this.opacity+=(o-this.opacity)*(1-Math.exp(-t*1.2)),r.uOpacity.value=this.opacity,r.uNoise.value+=(this.noiseTarget-r.uNoise.value)*(1-Math.exp(-t*.8)),this.points.visible=this.opacity>.002}}class __{constructor(t){this.field=t,this.canvas=document.createElement("canvas"),this.canvas.id="overlay-lines",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){const t=wn(),e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t.w*e),this.canvas.height=Math.round(t.h*e),this.dpr=e}sx(t){return(t/this.field.W+.5)*this.canvas.width}sy(t){return(.5-t/this.field.H)*this.canvas.height}draw(t){const e=this.g,n=this.field,i=this.canvas.width,s=this.canvas.height;e.clearRect(0,0,i,s);const r=this.dpr,o=n.sparseCfg?.lineas||"figura";if(n.sparse.length>1&&o!=="no"){const l=Math.min(3,n.gainPalabras??1);e.lineWidth=r*1.2,e.strokeStyle=`rgba(220,220,220,${Math.min(1,(n.sparse.length>40?.12:.22)*l)})`,e.beginPath();const c=(h,d)=>h.para===d.para&&h.fig===d.fig&&(o!=="oracion"||h.sent===d.sent);n.sparse.forEach((h,d)=>d&&c(n.sparse[d-1],h)?e.lineTo(this.sx(h.x),this.sy(h.y)):e.moveTo(this.sx(h.x),this.sy(h.y))),e.stroke();const u=n.uniforms?.uAccent?.value;e.fillStyle=u?`rgba(${Math.round(u.r*255)},${Math.round(u.g*255)},${Math.round(u.b*255)},${Math.min(1,.9*l)})`:`rgba(204,255,0,${Math.min(1,.9*l)})`;for(const h of n.sparse)e.fillRect(this.sx(h.x)-r*1.5,this.sy(h.y)-r*1.5,r*3,r*3)}}}const Ir=["topografia","trama","erosion","eco","silueta"],v_={topografia:.3,trama:.24,erosion:.2,eco:.14,silueta:.12},de=512;function x_(a){let t=2166136261;for(const e of String(a))t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function Qr(a){let t=a>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pc(a){const t=Qr(a),e=new Float32Array(512);for(let r=0;r<512;r++)e[r]=t();const n=(r,o)=>e[((r*73856093^o*19349663)>>>0)%512],i=r=>r*r*(3-2*r),s=(r,o)=>{const l=Math.floor(r),c=Math.floor(o),u=i(r-l),h=i(o-c),d=n(l,c),f=n(l+1,c),g=n(l,c+1),_=n(l+1,c+1);return d+(f-d)*u+(g-d)*h+(d-f-g+_)*u*h};return(r,o)=>s(r,o)*.55+s(r*2.03+7.1,o*2.03+3.3)*.3+s(r*4.1+1.7,o*4.1+9.2)*.15}function M_(a){const t=Qr(a^2654435769)();let e=0;for(const n of Ir)if(e+=v_[n],t<e)return n;return"topografia"}const me=(a,t=0)=>Number.isFinite(+a)?+a:t;function mc(a){if(!Array.isArray(a)||!a.length)return null;const t=document.createElement("canvas");t.width=t.height=de;const e=t.getContext("2d",{willReadFrequently:!0}),n=de/100;e.lineCap="round",e.lineJoin="round";let i=0;for(const s of a.slice(0,60)){if(!s||typeof s!="object")continue;const r=String(s.tipo||"").toLowerCase(),o=Math.min(1,Math.max(.08,me(s.tono,1)));e.globalCompositeOperation=s.restar?"destination-out":"source-over",e.globalAlpha=s.restar?1:o,e.fillStyle=e.strokeStyle="#fff",e.save();try{if(r.startsWith("elip")||r.startsWith("circ")){const l=Math.max(.3,me(s.rx,me(s.r,5))),c=Math.max(.3,me(s.ry,me(s.r,l)));e.beginPath(),e.ellipse(me(s.cx,50)*n,me(s.cy,50)*n,l*n,c*n,me(s.giro)*Math.PI/180,0,Math.PI*2),e.fill()}else if(r.startsWith("anil")||r.startsWith("ring"))e.lineWidth=Math.max(.5,me(s.grosor,2))*n,e.beginPath(),e.arc(me(s.cx,50)*n,me(s.cy,50)*n,Math.max(.5,me(s.r,10))*n,0,Math.PI*2),e.stroke();else if(r.startsWith("arc"))e.lineWidth=Math.max(.5,me(s.grosor,2))*n,e.beginPath(),e.arc(me(s.cx,50)*n,me(s.cy,50)*n,Math.max(.5,me(s.r,10))*n,me(s.desde)*Math.PI/180,me(s.hasta,180)*Math.PI/180),e.stroke();else if(r.startsWith("rect")){const l=me(s.w,10),c=me(s.h,10),u=me(s.x,45),h=me(s.y,45);e.translate((u+l/2)*n,(h+c/2)*n),e.rotate(me(s.giro)*Math.PI/180),e.fillRect(-l/2*n,-c/2*n,l*n,c*n)}else{const l=(Array.isArray(s.puntos)?s.puntos:[]).filter(c=>Array.isArray(c)&&c.length>=2).map(c=>[me(c[0])*n,me(c[1])*n]);if(l.length<2)throw 0;if(e.beginPath(),e.moveTo(...l[0]),r.startsWith("pol")&&l.length>=3){for(const c of l.slice(1))e.lineTo(...c);e.closePath(),e.fill()}else{for(let c=1;c<l.length-1;c++)e.quadraticCurveTo(l[c][0],l[c][1],(l[c][0]+l[c+1][0])/2,(l[c][1]+l[c+1][1])/2);e.lineTo(...l[l.length-1]),e.lineWidth=Math.max(.5,me(s.grosor,2))*n,e.stroke()}}i++}catch{}e.restore()}return i<2?null:tl(e.getImageData(0,0,de,de).data,.04)}function tl(a,t=.43){const e=new Float32Array(de*de);let n=de,i=de,s=-1,r=-1,o=0;for(let l=0;l<de*de;l++){const c=a[l*4+3]/255;if(c<t)continue;e[l]=c,o++;const u=l%de,h=l/de|0;u<n&&(n=u),u>s&&(s=u),h<i&&(i=h),h>r&&(r=h)}return o<de*de*.004?null:{mask:e,bbox:{x:n,y:i,w:s-n+1,h:r-i+1},res:de}}function Ei(a,t,e,n=.84){if(!a||!a.mask)return null;const i=a.bbox||{x:0,y:0,w:de,h:de},s=Math.max(i.h/(e*n),2*i.w/(t*.9)),r=i.x+i.w/2,o=i.y+i.h/2,l=new Float32Array(t*e),c=(u,h)=>u>=0&&u<de&&h>=0&&h<de?a.mask[(h|0)*de+(u|0)]:0;for(let u=0;u<e;u++)for(let h=0;h<t;h++){const d=r+(h-t/2)*(s/2),f=o+(u-e/2)*s;let g=0,_=0;for(const m of[.17,.5,.83])for(const p of[.25,.75]){const w=c(d+p*(s/2),f+m*s);g+=w,w>_&&(_=w)}l[u*t+h]=.55*(g/6)+.45*_}return l}function y_(a,t,e){const n=document.createElement("canvas");n.width=n.height=de;const i=n.getContext("2d"),s=a.length,r=Math.max(...a.map(l=>l.length)),o=de/Math.max(s,r/2);return i.fillStyle="#fff",a.forEach((l,c)=>[...l].forEach((u,h)=>u==="#"&&i.fillRect(h*o/2,c*o,o/2+.6,o+.6))),Ei(tl(i.getImageData(0,0,de,de).data),t,e)}function b_(a,t,e){if(!Array.isArray(a)||!a.length)return null;const n=a.length,i=Math.max(...a.map(u=>u.length)),s=de/Math.max(n,i/2),r=document.createElement("canvas");r.width=r.height=de;const o=r.getContext("2d");o.fillStyle="#fff",a.forEach((u,h)=>[...u].forEach((d,f)=>{const g=+d;g>0&&(o.globalAlpha=.14+.86*(Math.min(9,g)/9),o.fillRect(f*s/2,h*s,s/2+.6,s+.6))}));const l=document.createElement("canvas");l.width=l.height=de;const c=l.getContext("2d",{willReadFrequently:!0});try{c.filter=`blur(${(s*.28).toFixed(1)}px)`}catch{}return c.drawImage(r,0,0),Ei(tl(c.getImageData(0,0,de,de).data,.06),t,e,.88)}function S_(a,t,e){const n=[];for(let s=0;s<e;s++)for(let r=0;r<t;r++){const o=a[s*t+r];(r>0&&a[s*t+r-1]!==o||s>0&&a[(s-1)*t+r]!==o)&&n.push(r*.5,s)}const i=new Float32Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=1e9;const l=r*.5;for(let u=0;u<n.length;u+=2){const h=n[u]-l,d=n[u+1]-s,f=h*h+d*d;f<o&&(o=f)}const c=Math.sqrt(o);i[s*t+r]=a[s*t+r]?-c:c}return i}function gc(a,t,e,n,i){const s=t*e,r=new Float32Array(s),o=new Uint8Array(s),l=new Uint8Array(s);for(let g=0;g<s;g++)l[g]=a[g]>.22?1:0;const c=S_(l,t,e),u=pc(i),h=pc(i^1540483477),d=Qr(i),f=(g,_)=>_*t+g;if(n==="topografia"){const g=1.7+d()*.6,_=.9+d()*1.1,m=2+Math.floor(d()*2);for(let p=0;p<e;p++)for(let w=0;w<t;w++){const S=f(w,p),y=c[S];if(y>g*(m+.5))continue;const C=(y+(u(w*.07,p*.14)-.5)*2*_*Math.min(1,Math.abs(y)/3+.15))/g,E=Math.round(C),b=Math.abs(C-E),x=E===0?.3:y<=0?.17+.12*a[S]:.16;b>x||(E===0?(r[S]=1,o[S]=1):y<=0?r[S]=.45+.55*Math.min(1,a[S]*1.3):r[S]=.75*Math.pow(.6,E-1))}}else if(n==="trama")for(let g=0;g<e;g++)for(let _=0;_<t;_++){const m=f(_,g),p=c[m],w=(u(_*.23,g*.46)-.5)*.5+(d()-.5)*.18;if(p<=0){const S=Math.min(1,.35+-p/3.2);r[m]=Math.max(.16,Math.min(1,S*(.55+.45*Math.min(1,a[m]*1.4))+w)),S>.95&&d()<.05&&(o[m]=1)}else if(p<3.5){const S=.3*Math.exp(-p/1.2)+w*.5;S>.12&&d()<.7&&(r[m]=S)}}else if(n==="erosion"){const g=d()<.5?-1:1,_=6+d()*10;for(let m=0;m<e;m++)for(let p=0;p<t;p++){const w=f(p,m),S=c[w],y=u(p*.09,m*.18),R=h(p*.16,m*.32);S<=0&&(-S>y*2.2-.3&&R<.8?r[w]=.6+.4*Math.min(1,a[w]*1.3):d()<.35&&(r[w]=.3))}for(let m=0;m<e;m++)for(let p=0;p<t;p++){const w=f(p,m);if(!l[w]||c[w]<-2.2||d()>.4)continue;const S=1+Math.floor(d()*_),y=p+g*S*2,R=m+Math.round((d()-.65)*S*.4);if(y<0||y>=t||R<0||R>=e)continue;const C=f(y,R);l[C]||(r[C]=Math.max(r[C],.85*(1-S/(_+2))),d()<.3&&(o[C]=1))}}else if(n==="eco"){const g=(d()<.5?-1:1)*(9+Math.floor(d()*7)),_=Math.round((d()-.5)*3),m=[1,.62,.38,.2];for(let p=m.length-1;p>=0;p--)for(let w=0;w<e;w++){const S=p>0&&h(.5,w*.35)>.62?Math.round((h(3.3,w*.35)-.5)*8):0;for(let y=0;y<t;y++){const R=y-g*p-S,C=w-_*p;if(R<0||R>=t||C<0||C>=e)continue;const E=f(R,C);if(!l[E])continue;const b=f(y,w),x=m[p]*(.6+.4*a[E]);x>r[b]&&(r[b]=x),p===0&&c[E]>-.6?o[b]=1:p===0&&(o[b]=0)}}}else for(let g=0;g<s;g++)a[g]<.12||(r[g]=.35+.65*Math.min(1,a[g]*1.2),c[g]>-.6&&a[g]>.5&&(o[g]=1));return{tone:r,accent:o}}function _c(a,t,e,n){const i=" .:-=+*#%@",s=[];for(let r=0;r<n;r++){let o="";for(let l=0;l<e;l++){const c=r*e+l;o+=t&&t[c]&&a[c]>0?"▒":i[Math.min(9,Math.round(a[c]*9))]}s.push(o.replace(/\s+$/,""))}return s}const Tn=new URLSearchParams(location.search),ri=(a,t)=>Tn.has(a)&&Number.isFinite(+Tn.get(a))?+Tn.get(a):t,Ia="poesia.settings.v1",zo="poesia.resume";function w_(){let a=Ur;try{a=JSON.parse(localStorage.getItem(Ia)||"null")?.formato||a}catch{}return Math.round(18e3*Math.max(1,bc(a)/2.47))}const Lh=typeof window<"u"&&(!!window.obsstudio||Tn.get("obs")==="1"),on=Tn.get("control")==="1",Dh=!0,sn=!on&&Dh,Xe=on&&Dh,vc=on||sn,xc=Tn.get("rele")||new URL("api.php",location.href).href,De={pool:Math.round(Math.min(1e5,Math.max(2e3,ri("pool",w_())))),points:Math.round(Math.min(3e5,Math.max(0,ri("points",8e4)))),ws:Tn.get("ws")||"ws://localhost:8765",worldH:1e3,bloom:ri("bloom",.55),grain:ri("grain",.055),dpr:Lh?Math.max(.5,ri("dpr",1)):Math.min(window.devicePixelRatio||1,ri("dpr",/Macintosh|Mac OS X/.test(navigator.userAgent)?1.25:1.5)),idleText:"FLAT"};async function E_(){await ng();const a=document.getElementById("stage"),t=new j0({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),e=Math.min(t.capabilities.maxTextureSize||16384,16384),n=(v,P=wn().w,Y=wn().h)=>Math.min(v,e/Math.max(1,P),e/Math.max(1,Y));t.setPixelRatio(n(De.dpr));const i=wn();t.setSize(i.w,i.h),t.setClearColor(0,1),t.toneMapping=Vn,a.appendChild(t.domElement);const s=new Y0;s.background=new Wt(0);const r=30,o=new ln(r,i.w/i.h,10,8e3),l=De.worldH/2/Math.tan(jr.degToRad(r/2));o.position.set(0,0,l);const c=e>=8192&&ri("atlas",4096)>=4096,u=new eg(t,c?{size:4096,cell:160}:{size:2048,cell:80}),h=new dg({atlas:u,count:De.pool,aspect:o.aspect,worldH:De.worldH,idleText:De.idleText});s.add(h.mesh);const d=new __(h),f=new g_({count:De.points,W:h.W,H:h.H});s.add(f.points);const g=new Vg(s),_=new Wg;h.onFigure=(v,P)=>{N.pointcloud!==!1&&De.points>0&&f.setFigure(v,P,h.depth)},h.onRelease=()=>f.scatter();const m=bg(t,s,o,{bloomStrength:De.bloom,grain:De.grain});let p=null;const w=["caligrama","ascii","glitch","marca"];let S=0,y="",R="caligrama";function C(v){const P=N.estilos||{},Y=(P.activos||[]).filter(pt=>w.includes(pt)),j=Y.length?Y:["caligrama"];let wt;if(P.modo==="secuencia")wt=j[S++%j.length];else if(P.modo!=="azar"&&j.includes(v))wt=v;else{const pt=j.length>1?j.filter(gt=>gt!==y):j;wt=pt[Math.random()*pt.length|0]}return y=wt,wt}const E=v=>Math.min(v*3,Math.round(v*2*(h.focus.w/h.H)*.85));function b(v){clearTimeout(p);let P=Eh(v);const Y=C(v.estilo);R=Y;const j=N.marca||{};if(Y==="glitch"?P={...P,estilo:Math.random()<.5?"ascii":"caligrama"}:Y==="marca"?P={...P,estilo:"marca",mayusculas:j.mayusculas!==!1,paleta:{base:j.base||"#F4F1EA",secundario:j.secundario||"#8C8984",acento:j.acento||"#E3A14B",uso_acento:.18}}:P={...P,estilo:Y},j.global&&(P.paleta={base:j.base||"#F4F1EA",secundario:j.secundario||"#8C8984",acento:j.acento||"#E3A14B",uso_acento:P.paleta?.uso_acento??.08}),P.ascii_filas=N.ascii_filas||40,h.setKeywords(P.palabras_clave),h.setPalette(P.paleta),h.setPhysics(P.fisica),P.modo_visual==="simbolico"&&v.source!=="forzar-simbolico"&&(P={...P,modo_visual:"hibrido"}),(N.imagenes||"grilla")==="grilla"||v.forzar_grilla){const wt=h.bdRows,pt=E(wt),gt=v.grilla_origen==="reintento"?" (2.º intento)":"",re=(He,pi)=>He?{tone:He,origen:pi}:null,Ft=()=>Array.isArray(v.formas)&&v.formas.length?re(Ei(mc(v.formas),pt,wt),`composición del LLM (${v.formas.length} formas)${gt}`):null,xe=()=>P.grilla?re(y_(P.grilla,pt,wt),`grilla del LLM${gt}`):null,Te=()=>Array.isArray(v.grilla_tonos)&&v.grilla_tonos.length?re(b_(v.grilla_tonos,pt,wt),`imagen ASCII del modelo${gt}`):null,he=()=>{const He=P.svg_paths?.length&&pa(P.svg_paths.map(pi=>({d:pi,op:"fill"})),{});return He?re(Ei(He,pt,wt),"silueta SVG del LLM"):null},ce=(He,pi)=>He?re(Ei(z(He),pt,wt),pi):null,Vt=()=>ce(v.emoji,`emoji ${v.emoji||""}`),ne=Aa[P.figura]?P.figura:"luna",pe=()=>ce(U[ne],`biblioteca (${ne})`)||re(Ei(pa(Aa[ne],{}),pt,wt),`biblioteca (${ne})`),Ae=Array.isArray(v.grilla_letras)&&v.grilla_letras.length?{grid:v.grilla_letras,origen:`letras transcriptas (ASCII)${gt}`,chars:!0}:null,Ce=N.forma_grilla==="emoji"?[Vt,Ft,xe,he]:[Te,Ft,xe,he,Vt],fe=[()=>Ae,...Ce].reduce((He,pi)=>He||pi(),null)||pe(),fi=x_(JSON.stringify([P.figura,v.emoji,v.formas,v.grilla,v.verso||P.verso,P.palabras_clave])),Wa=N.tratamiento||"azar",xs=!fe.chars&&["rampa","hibrido","estructura"].includes(N.dibujo_letras)?N.dibujo_letras:null,el=fe.chars?"letras":xs||(Ir.includes(Wa)?Wa:Wa==="llm"&&Ir.includes(v.tratamiento)?v.tratamiento:M_(fi));let $a=fe.grid,Xa=fe.grid;if(xs)$a={tone:fe.tone,accent:null,gw:pt,gh:wt},Xa=_c(fe.tone,null,pt,wt);else if(!fe.chars){const He=gc(fe.tone,pt,wt,el,fi);$a={tone:He.tone,accent:He.accent,gw:pt,gh:wt},Xa=_c(He.tone,He.accent,pt,wt)}const nl=`${fe.origen} · ${el}`,il=H.mode==="muro"&&H.state==="perform",qa=fe.chars||xs||il?"positivo":I(P);M={grid:Xa,origen:nl,pol:qa},h.edgeAccent=N.contorno_acento!==!1,h.setPalette({...P.paleta||{},acento:N.marca&&N.marca.acento||"#ff9898"}),h.releaseFigure(!0),h.setBackdrop(!0),h.refillSecs=N.cadencia&&N.cadencia.min_s||14,h.setShape($a,{polaridad:qa,duracion:Math.max(8,+P.duracion_s||16),chars:!!fe.chars,glifos:xs||"brillo"}),il&&h.breakWordsOverShape(),rt.setLastDirection({...P,origen:`${nl} · ${qa}`,pidio:"grilla",estiloVisto:"grilla"}),dt.setDirection(P);return}if(P.modo_visual==="concreto"||P.modo_visual==="hibrido"){const wt=Math.min(4200,De.pool*.32);let pt=null,gt="biblioteca";P.svg_paths.length&&(pt=pa(P.svg_paths.map(re=>({d:re,op:"fill"})),{interiorTarget:wt}),pt&&(gt="llm")),pt||(pt=pa(Aa[P.figura],{interiorTarget:wt})),pt&&h.formFigure(pt,{...P,figura:P.figura_libre||P.figura}),rt.setLastDirection({...P,origen:gt,pidio:P.imagenes,estiloVisto:Y})}else h.releaseFigure(!0),rt.setLastDirection({...P,origen:"sin figura"});dt.setDirection(P)}let x=!1,M=null;function I(v){const P=N.polaridad||"alternar";return P==="positivo"||P==="negativo"?P:P==="llm"&&(v.polaridad==="positivo"||v.polaridad==="negativo")?v.polaridad:(x=!x,x?"negativo":"positivo")}function V(v,P=E(h.bdRows),Y=h.bdRows,j=.8){if(!v||!v.mask)return null;const wt=512,pt=v.bbox||{x:0,y:0,w:wt,h:wt},gt=Math.max(pt.h/(Y*j),2*pt.w/(P*.92)),re=pt.x+pt.w/2,Ft=pt.y+pt.h/2,xe=(ce,Vt)=>ce>=0&&ce<wt&&Vt>=0&&Vt<wt?v.mask[(Vt|0)*wt+(ce|0)]:0,Te=[];for(let ce=0;ce<Y;ce++){const Vt=new Uint8Array(P);for(let ne=0;ne<P;ne++){const pe=re+(ne-P/2)*(gt/2),Ae=Ft+(ce-Y/2)*gt;let Ce=0;for(const fe of[.2,.5,.8])for(const fi of[.25,.75])Ce+=xe(pe+fi*(gt/2),Ae+fe*gt)>.5?1:0;Vt[ne]=Ce>=3?1:0}Te.push(Vt)}const he=[];for(let ce=0;ce<Y;ce++){let Vt="";for(let ne=0;ne<P;ne++){let pe=0;for(let Ce=-1;Ce<=1;Ce++)for(let fe=-1;fe<=1;fe++)(fe||Ce)&&Te[ce+Ce]?.[ne+fe]&&pe++;const Ae=Te[ce][ne]?pe>=2:pe>=6;Vt+=Ae?"#":"."}he.push(Vt)}return he.some(ce=>ce.includes("#"))?he:null}const G=new Map;function z(v){if(!v)return null;if(G.has(v))return G.get(v);const P=512,Y=document.createElement("canvas");Y.width=Y.height=P;const j=Y.getContext("2d",{willReadFrequently:!0});j.font=`${Math.round(P*.74)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif`,j.textAlign="center",j.textBaseline="middle",j.fillStyle="#fff",j.fillText(v,P/2,P/2);const wt=j.getImageData(0,0,P,P).data,pt=new Float32Array(P*P);let gt=P,re=P,Ft=-1,xe=-1,Te=0;for(let ne=0;ne<P;ne++)for(let pe=0;pe<P;pe++)wt[(ne*P+pe)*4+3]>110&&(pt[ne*P+pe]=1,Te++,pe<gt&&(gt=pe),pe>Ft&&(Ft=pe),ne<re&&(re=ne),ne>xe&&(xe=ne));let he=null;const ce=Ft-gt+1,Vt=xe-re+1;return Te>P*P*.01&&!(Te/(ce*Vt)>.93&&Math.abs(ce/Vt-1)<.35)&&(he={mask:pt,bbox:{x:gt,y:re,w:ce,h:Vt},res:P}),G.set(v,he),he}const U={luna:"🌙",corazon:"❤",gota:"💧",ojo:"👁",sol:"☀",estrella:"⭐",espiral:"🌀",ola:"🌊",arbol:"🌳",pajaro:"🐦",pez:"🐟",hoja:"🍃",flor:"🌷",montana:"⛰",llama:"🔥",mariposa:"🦋",reloj:"⌛",casa:"🏠",mano:"✋",nube:"☁"};function O(v,P){clearTimeout(p),!mt.send({type:"inject_verse",text:v,item_id:P})&&N.dibujos&&(p=setTimeout(()=>b(Uo(v)),300))}function B(v,P,Y=!1){!H.recording&&!Y||(H.mode==="palabras"||H.mode==="pocas"||H.mode==="muro"?h.wordsDelta(v,P):h.typeDelta(v,P))}function $(v,P,Y=!1){!H.recording&&!Y||(H.mode==="palabras"||H.mode==="pocas"||H.mode==="muro"?h.completeWords(v,P):h.completeLine(v,P))}let st=-1e9,nt=0,ct=0;function Rt(v){const P=performance.now(),Y=Math.min(.1,(P-ct)/1e3);if(ct=P,Et||sn||H.state!=="artist"||N.inicio_por_voz===!1||P-(H.artistAt||0)<3e3){nt=0;return}v>(N.umbral_voz??.35)?nt+=Y:nt=Math.max(0,nt-Y*.5),nt>.35&&(nt=0,lt({action:"voz"}),H.start(...H.nextRecording()),rt.setState(H.label()))}function jt(v,P,Y){if(Y)st=performance.now(),Rt(v);else if(performance.now()-st<500)return;h.setAudio(v,P),dt.setLevel(v)}let N=structuredClone(cn);try{const v=sn||Xe?null:JSON.parse(localStorage.getItem(Ia)||"null");v&&typeof v=="object"&&(N={...N,...v})}catch{}N=Jt(L(N));let ht=0,yt=!1,_t=!1,Nt=0,zt="",$t="";function ae(){Fh(N.formato||Ur),Ih(N.franjas),document.title=Pa(N);const v=kr();h.setWalls(v.walls,v.front,Or()),h.wallMode=(N.muro?.tipo||"grilla")==="grilla",h.brandAll=N.marca?.global===!0,h.brandUpper=h.brandAll&&N.marca?.mayusculas!==!1,h.wallRows=N.muro?.filas||34,H.stage.colors=H.titleStage.colors=[N.marca?.acento||"#ccff00","#9999ff"];const P={fondo:1,palabras:1,cosas:1,...N.brillo||{}};if(h.gainFondo=+P.fondo,h.gainPalabras=+P.palabras,h.gainCosas=+P.cosas,document.documentElement.style.setProperty("--brillo-cosas",String(+P.cosas)),H.mode==="pocas"&&H.state==="perform"){const j={...cn.cero,...N.cero||{}};h.sparseMax=Math.round(Math.min(80,Math.max(2,+j.palabras||12))),h.sparseCfg={lineas:j.lineas,vida:Math.min(120,Math.max(2,+j.vida||13)),tamanos:j.tamanos,aparecen:Math.min(100,Math.max(5,+j.aparecen||100)),reparto:Array.isArray(j.reparto)?j.reparto:null}}h.wallUpper=N.muro?.mayusculas!==!1;const Y=N.marca?.fuente||"";Y&&Y!==$t&&($t=Y,u.setBrandFont(Y))}function Jt(v){const P=Ci(Tn.get("presentacion"));if(!P)return v;const Y=[...Object.values(qe),"UMBRAL"].map(pt=>pt.toLowerCase()),j=qe[P],wt=(v.loop||[]).map(pt=>pt&&pt.tipo==="texto"&&Y.includes(String(pt.contenido||"").trim().toLowerCase())?{...pt,contenido:j,letras:j.toUpperCase()}:pt);return{...v,presentacion:P,loop:wt}}function L(v){if(!v.loop_viejo_v13){const P=(v.loop||[]).some(Y=>Y&&(Y.contenido==="loop/flat.png"||Y.carpeta==="public/loop/sponsors"));v={...v,loop:P?structuredClone(cn.loop):v.loop,loop_viejo_v13:!0}}if(v.imagenes_v5||(v={...v,imagenes:"grilla",imagenes_v4:!0,imagenes_v5:!0}),v.imagenes_v7||(v={...v,forma_grilla:"llm",grilla_preset:"composicion",tratamiento:v.tratamiento||"azar",imagenes_v7:!0}),!v.titulo_flat_v8){const P=j=>/^\s*umbral\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(P(j.contenido)||P(j.letras))?{...j,contenido:tn,letras:tn.toUpperCase()}:j);v={...v,loop:Y,titulo_flat_v8:!0}}if(!v.titulo_v9){const P=j=>/^\s*(umbral|ciclo de charlas y talleres flat)\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(P(j.contenido)||P(j.letras))?{...j,contenido:tn,letras:tn.toUpperCase()}:j);v={...v,loop:Y,titulo_v9:!0}}if(v.formato_v9||(v={...v,formato:v.formato==="1822x737"?"1024x768":v.formato,formato_v9:!0}),!v.titulo_v11){const P=j=>/^\s*(encuentro con martel - futuridades|ciclo de charlas y talleres flat)\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(P(j.contenido)||P(j.letras))?{...j,contenido:tn,letras:tn.toUpperCase()}:j);v={...v,loop:Y,titulo_v11:!0}}if(!v.titulo_flat_v16){const P=j=>/^\s*umbral\s*$/i.test(String(j||"")),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&(P(j.contenido)||P(j.letras))?{...j,contenido:tn,letras:tn.toUpperCase()}:j);v={...v,loop:Y,titulo_flat_v16:!0}}if(v.logos_ocultos_v17||(v={...v,logos_ocultos:[...new Set([...v.logos_ocultos||[],"grupo-huentala"])],logos_ocultos_v17:!0}),qe[v.presentacion]||(v={...v,presentacion:Ci(v.presentacion)||"flat"}),!v.titulo_solido_v12){const P=Object.values(qe).map(j=>j.toLowerCase()),Y=(v.loop||[]).map(j=>j&&j.tipo==="texto"&&j.render==="letras"&&P.includes(String(j.contenido||"").trim().toLowerCase())?{...j,render:"solido"}:j);v={...v,loop:Y,titulo_solido_v12:!0}}if(v.formato_v10||(v={...v,formato:["1024x768","1822x737","",void 0].includes(v.formato)?"8400x690/3175,1775,3450":v.formato,formato_v10:!0}),!v.estetica_v15){const P={...v.marca||{}};(!P.acento||String(P.acento).toUpperCase()==="#FF9898")&&(P.acento="#CCFF00"),v={...v,marca:P,loop_estilo:{...cn.loop_estilo,...v.loop_estilo||{}},estetica_v15:!0}}if(!v.loop_apoyan_v14){const P=[...v.loop||[]],Y=P.reduce((j,wt,pt)=>wt&&wt.tipo==="logos"?pt:j,-1);Y>=0&&!P.some(j=>j&&j.carpeta==="logos/apoyan")&&P.splice(Y+1,0,structuredClone(cn.loop.find(j=>j.carpeta==="logos/apoyan"))),v={...v,loop:P,loop_apoyan_v14:!0}}return v.ascii_v13||(v={...v,imagenes:"grilla",forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",ascii_v13:!0}),v}function k(v,{persist:P=!0}={}){if(N=Jt(L({...structuredClone(cn),...v})),H.setSettings(N),ae(),!!P){if(Xe){if(!_t)return void rt?.setNotice?.("Todavía no llegaron los ajustes de la sala: probá de nuevo en un segundo.",!0);Nt=performance.now(),clearTimeout(ht),yt=!0,ht=setTimeout(()=>{yt=!1,mt.send({type:"save_settings",settings:N})},400);return}try{localStorage.setItem(Ia,JSON.stringify(N))}catch{}clearTimeout(ht),yt=!0,ht=setTimeout(()=>{yt=!1,mt.send({type:"save_settings",settings:N})},400),ee()}}function ee(){if(!(Tn.has("pool")||18e3*Math.max(1,bc(N.formato)/2.47)<=h.N*1.05)){try{const v="poesia.poolReload",P=String(N.formato);if(sessionStorage.getItem(v)===P)return;sessionStorage.setItem(v,P),localStorage.setItem(Ia,JSON.stringify(N))}catch{return}clearTimeout(ht),mt.send({type:"save_settings",settings:N}),setTimeout(()=>location.reload(),300)}}let Ot={};function Xt(v){Ot={...Ot,...v};const P=Ot.openai,Y=Ot.mic;let j="";Y==="error"||Y==="unavailable"?j="micrófono sin señal":P&&P!=="connected"?j=P==="reconnecting"||P==="connecting"?"transcripción reconectando":"sin transcripción":Ot.difusion&&Ot.difusion.startsWith("sin conexión")&&(j=`la web no recibe: ${Ot.difusion.replace(/^sin conexión con la página:?\s*/,"").slice(0,70)||"sin conexión con la página"}`);const wt=Pa(N);document.title=[j&&`⚠ ${j}`,At&&`● ${At}`,wt].filter(Boolean).join(" · ")}let At="",te=0;function Ct(v,P=!1){rt?.setState(H?.label?.()||v),!(!P||!v)&&(At=String(v),rt?.setNotice(At),console.info("[aviso]",At),Xt({}),clearTimeout(te),te=setTimeout(()=>{At="",rt?.setNotice(""),Xt({})},8e3))}const D=new Map;let T=0;const q=(v=5e3)=>new Promise(P=>{const Y=performance.now(),j=()=>mt?.open||performance.now()-Y>v?P():setTimeout(j,100);j()}),et=v=>String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,""),ot=v=>{let P=String(v||"");try{P=decodeURIComponent(P.split("/").pop())}catch{}return P=et(P),(N.logos_ocultos||[]).some(Y=>et(Y).length>=3&&P.includes(et(Y)))};async function tt(v){return(await Lt(v)).filter(Y=>!ot(Y.name)).map(Y=>Y.src)}async function Lt(v){return sn||Xe?(await Eg(v,xc)).map(P=>({name:P,src:P})):(await q(),new Promise((P,Y)=>{const j=++T;if(!mt?.send({type:"list_logos",carpeta:v,id:j}))return Y(new Error("backend desconectado"));const wt=setTimeout(()=>{D.delete(j),Y(new Error("el backend no respondió la lista de logos"))},5e3);D.set(j,pt=>{clearTimeout(wt),P(pt)})}))}const H=new l_({field:h,fetchLogos:tt,notify:(v,P)=>Ct(v,P),interiorTarget:Math.min(4200,De.pool*.32),onSession:v=>mt?.send({type:"session",...v}),onPrerollReset:()=>mt?.send({type:"preroll_reset"})});H.setSettings(N),ae();let Tt=!1,Et=!1,at=!1;const lt=v=>!Et&&mt?.send({type:"ui",...v});let Pt=0,Ut=0,vt=0,kt="";const mt=new(sn||Xe?wg:Sg)(sn||Xe?xc:De.ws,{en_vivo:v=>{!v.en_vivo&&!Xe&&zt!=="control"&&H.state!=="loop"&&H.goLoop(),Xe&&rt.setState(v.en_vivo?"sala transmitiendo":"sala sin transmitir · la web muestra esta página")},listo:()=>{_t=!0,rt.setNotice?.("")},error_envio:v=>rt.setNotice?.(`No pude mandar a la página: ${v}. Se reintenta con el próximo cambio.`,!0),open:()=>{dt.setStatus({backend:"connected"}),rt.setBackend(!0),H.resync(),rt.isOpen&&mt.send({type:"list_devices"})},close:()=>{dt.setStatus({backend:"offline",mic:"—",openai:"—"}),rt.setBackend(!1)},hello:v=>{Et=!!v.replay,v.replay?Ct(`RE-PROYECCIÓN · ${String(v.replay.carpeta||"").split(/[\\/]/).pop()}`,!0):at||(at=!0,lt({action:"arranque"})),rt.setRecInfo(v.grabacion,v.replay),Ht(v.grabacion),v.replay||mt.send({type:"cronograma"}),dt.setStatus({backend:"connected",...v.status||{}}),rt.setMicStatus(v.status||{}),rt.setDefaultPrompt(v.default_prompt),rt.setDefaultPromptGrid(v.default_prompt_grilla),v.grid_presets&&rt.setGridPresets(v.grid_presets),rt.setUserDir(v.user_dir),v.key&&(rt.setKeyStatus(v.key),v.key.has_key||rt.toggle(!0));const P=v.settings||{};!Tt&&Object.keys(P).length?(Tt=!0,k({...N,...P},{persist:!1}),!v.replay&&Object.keys(N).some(Y=>JSON.stringify(N[Y])!==JSON.stringify(P[Y]))&&mt.send({type:"save_settings",settings:N}),v.replay||ee(),rt.isOpen&&rt.render(),H.state==="loop"&&H.goLoop()):Object.keys(P).length||(Tt=!0,mt.send({type:"save_settings",settings:N}))},key_status:v=>rt.setKeyStatus(v),cronograma:v=>{rt.setCronograma(v),!sn&&!Xe&&rt.autoPlacas(v)},grabacion:v=>{rt.setRecInfo(v),Ht(v)},replay_ui:v=>{v.action==="arranque"?(h.clearScene(),H.goLoop()):v.action==="grabar"?H.start(...H.nextRecording()):v.action==="voz"?H.start(...H.nextRecording()):v.action==="detener"?H.stop():v.action==="reanudar"&&v.escena?!v.escena.state||v.escena.state==="loop"?(h.clearScene(),H.goLoop()):Gt(v.escena):v.key&&le(v.key),rt.setState(H.label())},replay_settings:v=>k({...N,...v.settings||{}},{persist:!1}),mando:v=>{if(Et)return;if(v.action==="grabar"||v.action==="detener"){on||lt({action:v.action}),v.action==="grabar"?H.start(...H.nextRecording()):H.stop(),rt.setState(H.label());return}const P=String(v.key||"").toLowerCase();!Mt.test(P)&&H.artistForKey(P)<0||(on||lt({key:P}),Ut=performance.now(),le(P))},estado:v=>{if(!vc||Et||!v.escena)return;vt=performance.now(),zt=v.origen||"sala";const P=St(),Y=v.escena;sn&&Y.state==="loop"&&P.state==="loop"&&Number.isInteger(Y.loop)&&Y.loop!==H.loopIndex&&H.goLoop(Y.loop-1),sn&&Y.state==="artist"&&P.state==="artist"&&Y.artist===P.artist&&Number.isInteger(Y.placa)&&H.placaSync(Y.placa);const j=P.state===Y.state&&P.mode===Y.mode&&(P.variant||null)===(Y.variant||null)&&P.artist===Y.artist&&!!P.recording==!!Y.recording,wt=JSON.stringify(Y);!j&&wt!==kt&&performance.now()-Ut>2500?(kt=wt,Y.state==="loop"?H.goLoop():Gt({...Y})):j&&(kt=""),on&&rt.setState(`pared · ${v.label||H.label()}`)},replay_end:()=>Ct("Fin de la re-proyección",!0),prompt_preview:v=>rt.setPromptPreview(v),grid_test:v=>{M=null,v.direction&&b({...v.direction,verso:v.text,forzar_grilla:!0}),rt.setGridTest({...v,usada:M})},cadence:v=>rt.setCadence(v),status:v=>{dt.setStatus(v.status||{}),rt.setMicStatus(v.status||{}),Xt(v.status||{})},devices:v=>rt.setDevices(v.devices,v.current,v.channel),inputs:v=>rt.setInputs(v),settings:v=>{if(Xe&&v.settings){if(yt||performance.now()-Nt<3e3)return;const P=JSON.stringify([N.loop,N.presentacion]);k({...N,...v.settings},{persist:!1}),H.state==="loop"&&JSON.stringify([N.loop,N.presentacion])!==P&&H.goLoop(),rt.isOpen&&!rt.el.contains(document.activeElement)&&rt.render();return}if(sn&&v.settings){const P=JSON.stringify([N.loop,N.presentacion]);k({...N,...v.settings},{persist:!1}),mt.setVista?.(N.web_vista||{}),H.state==="loop"&&JSON.stringify([N.loop,N.presentacion])!==P&&H.goLoop();return}on||Et||!Tt||!v.settings||yt||(k({...N,...v.settings},{persist:!1}),rt.crono&&rt.autoPlacas(rt.crono),rt.isOpen&&rt.render())},logos:v=>{D.get(v.id)?.(v.logos||[]),D.delete(v.id),rt.setLogoCount(v.carpeta,(v.logos||[]).length)},audio_reactive:v=>{jt(+v.rms||0,+v.freq||0,!0),rt.setLevel(+v.level||0,+v.db)},speech:v=>{if(H.recording&&H.mode==="poema"&&h.setSpeaking(v.state==="started"),H.mode==="pocas"){const P=performance.now();v.state==="started"&&h.sparseKeep>0&&P-Pt>1e3?h.newParagraph():v.state==="started"&&P-Pt>700&&h.sparseSent++,v.state==="stopped"&&(Pt=P)}},word_delta:v=>B(v.item_id||"voz",v.delta||""),verse_completed:v=>$(v.item_id||"voz",v.text||""),verse_discard:v=>h.discardLine(v.item_id||"voz"),art_direction:v=>{const P=v.data||v;(P.source==="debug"||N.dibujos&&H.recording&&H.mode!=="pocas")&&b(P)}},{control:Xe});if(on){const v=mt.send.bind(mt),P=new Set(["session","ui","preroll_reset","inject_verse"]);mt.send=Y=>P.has(Y?.type)?!0:v(Y),document.title=`CONTROL · ${document.title}`}const rt=new f_({getSettings:()=>N,onChange:v=>k(v),onDevice:v=>mt.send({type:"set_device",device:v}),onChannel:v=>mt.send({type:"set_channel",channel:v}),onChannel2:v=>mt.send({type:"set_channel2",channel:v}),requestDevices:()=>mt.send({type:"list_devices"}),onSaveKey:v=>mt.send({type:"set_api_key",key:v}),onOpenFolder:v=>mt.send({type:"open_folder",que:v}),onSetRec:(v,P)=>mt.send({type:"set_rec",activa:v,carpeta:P}),onCronograma:v=>mt.send({type:"cronograma",fecha:v}),onOpenPage:(v,P)=>mt?.open&&!Xe?mt.send({type:"open_page",que:v}):window.open(P,"_blank","noopener"),onTestGrid:v=>{mt.send({type:"save_settings",settings:N}),mt.send({type:"test_grid",text:v})||rt.setGridTest({ok:!1,error:"sin conexión con el backend"})},onPreviewStyle:v=>{const P=N.estilos;N={...N,estilos:{activos:[v],modo:"azar"}},b({...Uo(h.corpus.slice(-120)||"flat"),modo_visual:"concreto",verso:h.corpus.slice(-160)}),N={...N,estilos:P}},onRecord:()=>{if(on)return void mt.send({type:"mando",action:"grabar"});lt({action:"grabar"}),H.start(...H.nextRecording()),rt.setState(H.label())},onStop:()=>{if(on)return void mt.send({type:"mando",action:"detener"});lt({action:"detener"}),H.stop(),rt.setState(H.label())},onShowPrompt:v=>(mt.send({type:"save_settings",settings:N}),mt.send({type:"get_prompt",text:v})||rt.setPromptPreview({error:"sin conexión con el backend"})),onScanLogos:v=>tt(v).catch(()=>rt.setLogoCount(v,0)),onKey:v=>Bt(v),remoto:Xe});if(Xe){const v=document.getElementById("ver-chip");v&&rt.el.querySelector("header").after(v),document.title="CONTROL · charlas-sys"}setInterval(()=>rt.tick(),400),on&&rt.toggle(!0);const F={token:0,level:0,target:0,timer:setInterval(()=>{F.level+=(F.target-F.level)*(F.target>F.level?.6:.15),(F.level>.002||F.target>0)&&jt(F.level,160+F.level*140+Math.random()*30,!1)},16)},ut=v=>new Promise(P=>setTimeout(P,v));async function Q(v,P=++F.token){const Y=`sim-${Date.now()}`;H.mode==="poema"&&h.setSpeaking(!0);const j=v.split(/(\s+)/);for(const wt of j){if(P!==F.token)return;if(!wt.trim()){F.target=.05,B(Y,wt,!0),await ut(70+Math.random()*90);continue}for(let pt=0;pt<wt.length;){if(P!==F.token)return;const gt=2+(Math.random()*3|0);F.target=.35+Math.random()*.5,B(Y,wt.slice(pt,pt+gt),!0),pt+=gt,await ut(55+Math.random()*60)}}F.target=0,h.setSpeaking(!1),await ut(350),P===F.token&&($(Y,v,!0),O(v,Y))}async function it(v){const P=++F.token;for(const Y of v){if(P!==F.token)return;await Q(Y,P),await ut((H.mode==="palabras"?900:4200)+Y.length*60)}}const dt=new Zg({startOpen:Tn.has("debug"),verse:v=>Q(v),poem:v=>it(v),stop:()=>{F.token++,F.target=0,h.setSpeaking(!1)},physics:v=>h.setPhysics({modo:v}),figure:(v,P,Y)=>b({...Uo(v),modo_visual:P,figura:v,relleno:Y,svg_paths:[],fisica:{...h.phys},verso:h.corpus.slice(-160)}),release:()=>h.releaseFigure(!0)});dt.setStatus({backend:"offline"});const Mt=/^(arrowright|arrowleft|[0-9]|s|p|t|l|z)$/;window.addEventListener("keydown",v=>{const P=document.activeElement?.tagName;if(P==="INPUT"||P==="TEXTAREA"||P==="SELECT"){v.key==="Escape"&&document.activeElement.blur();return}if(v.ctrlKey||v.metaKey||v.altKey)return;const Y=v.key.toLowerCase();sn&&Y!=="f"||Bt(Y,v)});function Bt(v,P=null){if(!sn){if((v==="0"||v==="l"||v==="z"||H.artistForKey(v)>=0)&&rt.setActiveKey(v),Mt.test(v)||H.artistForKey(v)>=0){if(Et)return;if(P?.preventDefault(),on)return void mt.send({type:"mando",key:v});lt({key:v})}le(v,P)}}function le(v,P=null){if(v==="arrowright"||v==="arrowleft"){H.step(v==="arrowright"?1:-1),rt.setState(H.label());return}if(v==="c")rt.toggle();else if(v==="d")dt.toggle();else if(v==="f")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});else if(v==="z")H.goFlatFinal();else if(v==="5"&&Et&&H.artistForKey("5")<0)H.goFlatFinal();else if(v==="0")H.goSparse();else if(v==="s")H.toggleRecord();else if(v==="p")H.stop();else if(v==="t")H.startWords();else if(v==="l")H.goLoop();else if(H.artistForKey(v)>=0)H.goArtist(H.artistForKey(v)+1);else if(/^[1-9]$/.test(v))H.notify(`Ningún artista tiene la tecla ${v} (panel C → Artistas)`,!0);else if(v==="escape")rt.toggle(!1),dt.toggle(!1);else if(v===" "&&dt.isOpen)P?.preventDefault(),dt.nextVerse();else return;rt.setState(H.label())}let _e=0;const Yt=()=>{document.body.classList.remove("hide-cursor"),clearTimeout(_e),_e=setTimeout(()=>!dt.isOpen&&!rt.isOpen&&document.body.classList.add("hide-cursor"),2500)};window.addEventListener("mousemove",Yt),Yt();let ve=1;function ze(){const{w:v,h:P}=wn();t.setPixelRatio(n(De.dpr*ve,v,P)),t.setSize(v,P),o.aspect=v/P,o.updateProjectionMatrix(),h.resize(o.aspect,De.worldH),m.setSize(v,P),f.resize(h.W,h.H,t.domElement.height,r,l)}window.addEventListener("resize",ze),ze();const Ue={c:"",c2:"",base:new Wt,second:new Wt},Mn=new fh;let Be=0,Ke=0,Cn=0,jn=0;function Yn(v,P=1/60){const Y=Mn.elapsedTime+Cn,j=Math.round(v/P);for(let wt=1;wt<=j;wt++)h.update(P,Y+wt*P);Cn+=j*P}let yn=0,en=0;const ge={level:0,burst:0,amp:0,wait:1,frame:0};let vs=0;h.onTransition=v=>{if((N.glitch_transiciones??1)<=0)return;const P=performance.now();if(v<.4){if(P-vs<1500)return;vs=P}v*=N.glitch_transiciones??1,ge.amp=Math.max(ge.burst>0?ge.amp:0,v),ge.burst=Math.max(ge.burst,.18+v*.4)};function Va(v){const P=R==="glitch"&&h.figure,Y=N.glitch_ambiente??0,j=P?1:Y*.25;if(ge.wait-=v,ge.burst>0)ge.burst-=v,ge.level=ge.amp*(.6+.4*Math.random()),++ge.frame%2===0&&(h.uniforms.uGlitchSeed.value=Math.random()*1e3,m.film.uniforms.uGlitchSeed.value=Math.random()*1e3);else{ge.level=0;const wt=h.rms>.55&&Math.random()<v*4*j;j>0&&(ge.wait<=0||wt)&&(ge.burst=.05+Math.random()**2*(P?.7:.25),ge.amp=(P?.35:.15)+Math.random()*(P?.65:.3),ge.wait=-Math.log(1-Math.random())*(P?1.4:9)/Math.max(j,.05))}h.uniforms.uGlitch.value=ge.level,m.film.uniforms.uGlitch.value=ge.level}const di=[{name:"alta",dpr:1,points:1},{name:"media",dpr:.85,points:.72},{name:"baja",dpr:.7,points:.5},{name:"mínima",dpr:.6,points:.3}];let bn=0,A=0,W=0;const Z=ri("adaptativo",Lh?0:1)!==0;function J(){const v=di[bn];ve=v.dpr,t.setPixelRatio(n(De.dpr*v.dpr)),m.setSize(wn().w,wn().h),f.points.geometry.setDrawRange(0,Math.round(De.points*v.points)),f.resize(h.W,h.H,t.domElement.height,r,l)}function X(v){!Z||document.hidden||(v<48?(A+=.5,W=0):v>58?(W+=.5,A=0):A=W=0,A>=4&&bn<di.length-1?(bn++,A=0,J(),console.info("[calidad] baja a",di[bn].name)):W>=45&&bn>0&&(bn--,W=0,J(),console.info("[calidad] sube a",di[bn].name)))}f.resize(h.W,h.H,t.domElement.height,r,l);function ft(){const v=Mn.getDelta(),P=Mn.elapsedTime+Cn,Y=N.pointcloud!==!1;h.depth=80+380*(N.profundidad??.45);const j=Y&&h.figure?N.orbita??.6:0;yn+=(j-yn)*(1-Math.exp(-v*.35));const wt=Math.min(1,2.5/o.aspect),pt=H.state==="loop"||H.state==="title"||H.state==="flat";en+=((pt?0:1)-en)*(1-Math.exp(-v*1.2));const gt=(Math.sin(P*.055)*.55*yn+Math.sin(P*.043)*.015)*wt*en,re=(Math.sin(P*.037)*.16*yn+Math.sin(P*.031)*.008)*en;o.position.set(Math.sin(gt)*Math.cos(re)*l,Math.sin(re)*l,Math.cos(gt)*Math.cos(re)*l),o.lookAt(0,h.figure?h.figure.cy*yn*en:0,0),Va(v),h.update(v,P);const Ft=Da(N);Ft.gama==="blanco"?f.setPalette(h.uniforms.uBase.value,h.uniforms.uSecond.value,Ft.contraste):((Ft.color!==Ue.c||Ft.color2!==Ue.c2)&&(Ue.c=Ft.color,Ue.c2=Ft.color2,Ue.base.set(Ft.color),Ue.second.set(Ft.color2),Ft.color2===Ft.color&&Ue.second.multiplyScalar(.42)),f.setPalette(Ue.base,Ue.second,Ft.contraste));const xe=H.state==="artist"||H.state==="perform"&&H.mode==="palabras"||H.stage.visible||H.titleStage.visible,Te=h.figure?R==="ascii"?.1:R==="marca"?.5:1:1,he=H.estilo,ce=H.state==="loop"||H.state==="title"||H.state==="artist"&&Number.isInteger(H.placaFase),Vt=ce&&he.fondo!=="telon";g.update(v,{on:Vt,walls:h.walls,H:h.H,bufH:t.domElement.height,gain:h.gainFondo,size:Math.min(2,Math.max(.4,+he.tamano||1)),color:Ft.color,color2:Ft.color2,contraste:Ft.contraste});const ne=[H.stage.visible&&H.stage.bounds,H.titleStage.visible&&H.titleStage.bounds,H.placaStage.visible&&H.placaStage.bounds];if(_.update(performance.now(),{on:ce,grilla:he.grilla!==!1,bloques:he.bloques!==!1,acento:N.marca?.acento||"#ccff00",evitar:ne}),f.update(v,P,h.rms,{visible:Y&&!xe&&!Vt,intensity:(N.nube??1)*Te}),m.render(P),d.draw(h.time),Be++,Ke+=v,Ke>.5){const pe=Be/Ke;jn=pe,X(pe),dt.setStats({fps:Math.round(pe),calidad:di[bn].name,...h.stats()}),Be=0,Ke=0}oi(ft)}oi(ft),requestAnimationFrame(()=>document.getElementById("boot")?.classList.add("gone")),window.poesia={field:h,show:H,config:rt,orbital:g,deco:_,applyDirection:b,simulateVerse:Q,simulatePoem:it,advance:Yn,CONFIG:De,emojiFigure:z,maskToGrid:V,treat:gc,composeFigure:mc,figureToTone:Ei,setTestSettings:v=>N={...N,...v},feedAudio:v=>jt(v,150,!0),setStyleForTest:v=>N={...N,estilos:{activos:[v],modo:"azar"}},glitchNow:(v=.6,P=.9)=>Object.assign(ge,{burst:v,amp:P})},H.goLoop(),Gt(),t.domElement.addEventListener("webglcontextlost",v=>{v.preventDefault();let P=[];try{P=JSON.parse(sessionStorage.getItem("poesia.gpu")||"[]").filter(Y=>Date.now()-Y<12e4),P.push(Date.now()),sessionStorage.setItem("poesia.gpu",JSON.stringify(P))}catch{}if(P.length>3){console.error("[gpu] la placa perdió el dibujo 4 veces en 2 minutos: no recargo más"),document.title="⚠ placa de video: recargar (F5) · "+Pa(N);return}console.warn("[gpu] se perdió el contexto WebGL: recargo y vuelvo a la escena");try{sessionStorage.setItem(zo,JSON.stringify({at:Date.now(),state:H.state,mode:H.mode,variant:H.variant,artist:H.artistIdx,recording:H.recording}))}catch{}an(()=>location.reload(),1200)});const St=()=>({state:H.state,mode:H.mode,variant:H.variant,artist:H.artistIdx,recording:H.recording});if(!vc||Xe){let v="",P=0,Y={...Zi};setInterval(()=>{if(Et||!mt?.open)return;const j={...St(),...H.state==="loop"?{loop:H.loopIndex}:{},...H.state==="artist"&&Number.isInteger(H.placaFase)?{placa:H.placaFase}:{}},wt=JSON.stringify(j);if(wt===v&&++P<5)return;v=wt,P=0;const pt=Zi.raf-Y.raf,gt=Zi.respaldo-Y.respaldo;Y={...Zi};const re=`${Math.round(jn)} c/s${gt>pt?" · SIN cuadros del navegador (respaldo)":""}`;mt.send({type:"estado",escena:j,label:`${H.label()} · ${re}`})},1e3)}else setInterval(()=>{performance.now()-vt>9e3&&rt.setState("pared · SIN SEÑAL de la salida (¿OBS abierto y la fuente visible?)")},2e3);let Dt,It=!1;function Ht(v){if(Et)return;const P=v&&v.activa!==!1&&v.carpeta?v.carpeta:null;P&&P!==Dt&&It&&lt({action:"reanudar",escena:St()}),Dt=P,It=!0}function Gt(v=null){let P=v;if(!P){try{P=JSON.parse(sessionStorage.getItem(zo)||"null"),sessionStorage.removeItem(zo)}catch{return}if(!P||Date.now()-P.at>12e4||Et)return;const j={action:"reanudar",escena:{state:P.state,mode:P.mode,variant:P.variant,artist:P.artist,recording:P.recording}};let wt=0;const pt=()=>mt?.open?lt(j):++wt<40&&an(pt,250);pt()}const Y=j=>j>=0&&H.artists[j]?.name?.trim();P.state==="artist"&&Y(P.artist)?H.goArtist(P.artist+1):P.state==="title"?H.goTitle():P.state==="flat"?H.goFlatFinal():P.state==="perform"&&((P.mode==="muro"||P.mode==="poema")&&Y(P.artist)&&(H.goArtist(P.artist+1),H.artistAt=0),H.start(P.mode||"poema",{variante:P.variant||null}),P.recording||H.stop()),rt.setState(H.label())}}E_().catch(a=>{console.error(a),document.body.insertAdjacentHTML("beforeend",`<pre style="position:fixed;bottom:8px;left:8px;color:#8c8984;font:12px monospace">${String(a)}</pre>`)});
