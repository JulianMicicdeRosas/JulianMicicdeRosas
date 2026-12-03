(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const mo="8400x690/3175,1775,3450",go=new URLSearchParams(location.search).get("formato");let ie=_o(go||mo);function _o(s){const t=String(s||""),e=t.match(/(\d{3,5})\s*[x×X*]\s*(\d{3,5})(?:\s*@\s*(\d{1,5}))?/);if(!e)return null;const n=+e[1],i=+e[2],a=Math.min(+(e[3]||0),n-100);let r=null,o=0;const l=t.match(/\/\s*(\*?\d{2,5}(?:\s*,\s*\*?\d{2,5})+)/);if(l){const c=l[1].split(",").map(d=>d.trim()),h=c.map(d=>+d.replace("*","")),u=h.reduce((d,p)=>d+p,0);if(u>0){const d=c.findIndex(_=>_.startsWith("*"));o=d>=0?d:Math.floor((h.length-1)/2);let p=0;r=h.map(_=>{const v={x0:p/u,x1:(p+_)/u,px:_};return p+=_,v})}}return{w:n,h:i,skip:a,walls:r,front:o}}let yr=[];function zi(s){let t=[];typeof s=="string"?t=[...s.matchAll(/(\d+(?:\.\d+)?)\s*(?:-|–|a|:|\.\.)\s*(\d+(?:\.\d+)?)/g)].map(n=>({desde:+n[1],hasta:+n[2]})):Array.isArray(s)&&(t=s.map(n=>({desde:+n?.desde,hasta:+n?.hasta}))),t=t.filter(n=>Number.isFinite(n.desde)&&Number.isFinite(n.hasta)&&n.desde!==n.hasta).map(n=>({desde:Math.round(Math.max(0,Math.min(n.desde,n.hasta))),hasta:Math.round(Math.max(n.desde,n.hasta))})).sort((n,i)=>n.desde-i.desde);const e=[];for(const n of t){const i=e[e.length-1];i&&n.desde<=i.hasta?i.hasta=Math.max(i.hasta,n.hasta):e.push({...n})}return e.slice(0,12)}const vs=()=>ie?ie.w:Math.round(window.innerWidth*(window.devicePixelRatio||1));function vo(){const s=vs(),t=ie?ie.skip:0,e=Math.max(1,s-t);return yr.map(n=>({x0:Math.max(0,(n.desde-t)/e),x1:Math.min(1,(n.hasta-t)/e)})).filter(n=>n.x1>n.x0)}function nh(s){const t=zi(s);JSON.stringify(t)!==JSON.stringify(yr)&&(yr=t,window.dispatchEvent(new Event("resize")))}function xs(){return!ie||!ie.walls?{walls:[{x0:0,x1:1}],front:0}:{walls:ie.walls,front:ie.front}}function jl(){const s=xs(),t=vo();if(!t.length)return{walls:s.walls.map((o,l)=>({x0:o.x0,x1:o.x1,wi:l})),front:s.front};const e=.012,n=[];if(s.walls.forEach((o,l)=>{let c=o.x0;for(const h of t)h.x1<=c||h.x0>=o.x1||(h.x0-c>e&&n.push({x0:c,x1:h.x0,wi:l}),c=Math.max(c,h.x1));o.x1-c>e&&n.push({x0:c,x1:o.x1,wi:l})}),!n.length)return s;const i=o=>o.reduce((l,c)=>c.x1-c.x0>l.x1-l.x0?c:l),a=n.filter(o=>o.wi===s.front),r=n.indexOf(i(a.length?a:n));return{walls:n.map(({x0:o,x1:l,wi:c})=>({x0:o,x1:l,wi:c})),front:r}}function Yl(){const{walls:s,front:t}=jl();return s[t]||s[0]}function Kl(s){return go||s}const No=()=>!!go;function Zl(s){const t=_o(Kl(s));return t?(t.w-t.skip)/t.h:window.innerWidth/Math.max(1,window.innerHeight)}function Rn(){const s=window.innerWidth,t=window.innerHeight;if(!ie)return{x:0,y:0,w:s,h:t};const e=Math.min(s/ie.w,t/ie.h),n=Math.round(ie.w*e),i=Math.round(ie.h*e),a=Math.round(ie.skip*e);return{x:Math.floor((s-n)/2)+a,y:Math.floor((t-i)/2),w:n-a,h:i}}function Jl(){const s=Rn(),t=document.documentElement.style,e=Yl();t.setProperty("--fx",`${s.x}px`),t.setProperty("--fy",`${s.y}px`),t.setProperty("--fw",`${s.w}px`),t.setProperty("--fh",`${s.h}px`),t.setProperty("--wx",`${Math.round(s.w*e.x0)}px`),t.setProperty("--ww",`${Math.round(s.w*(e.x1-e.x0))}px`),sh(s)}let Si=null;const ih=new URLSearchParams(location.search).get("control")==="1";function sh(s){const t=vo();if(!Si){if(!t.length||!document.body)return;Si=document.createElement("div"),Si.id="franjas",document.body.appendChild(Si)}Si.style.cssText=`position:fixed;left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;pointer-events:none;z-index:9;`,Si.replaceChildren(...t.map(e=>{const n=document.createElement("div"),i=Math.floor(s.w*e.x0),a=Math.ceil(s.w*e.x1);return n.style.cssText=`position:absolute;top:0;height:100%;left:${i}px;width:${a-i}px;background:#000;box-sizing:border-box;${ih?"border:1px dashed #7a3b3b;":""}`,n}))}function ah(s){const t=_o(Kl(s));JSON.stringify(t)!==JSON.stringify(ie)&&(ie=t,window.dispatchEvent(new Event("resize")))}function rh(){return ie?ie.walls?`${ie.w} × ${ie.h} · ${ie.walls.length} paredes (${ie.walls.map((s,t)=>t===ie.front?`frente ${s.px}`:s.px).join(" + ")})`:ie.skip?`${ie.w} × ${ie.h} (se ven ${ie.w-ie.skip} × ${ie.h}, sin los primeros ${ie.skip})`:`${ie.w} × ${ie.h}`:"pantalla completa"}window.addEventListener("resize",Jl);Jl();let Sa=[],Pa=!1,Sr=performance.now();const Gi={raf:0,respaldo:0};let Ql=performance.now();function tc(s){s==null?Gi.respaldo++:(Gi.raf++,Ql=performance.now()),Sr=performance.now();const t=Sa;Sa=[];for(const e of t)try{e(s??Sr)}catch(n){console.error("[ticker]",n)}}function Vi(s){Sa.push(s),Pa||(Pa=!0,requestAnimationFrame(t=>{Pa=!1,tc(t)}))}const ba=new Map;let oh=1,$i=null;try{const s=`
    const t = new Map();
    setInterval(() => postMessage(0), 33);
    onmessage = (e) => {
      const { id, ms, rep, cancel } = e.data;
      if (cancel) { clearTimeout(t.get(cancel)); clearInterval(t.get(cancel)); t.delete(cancel); return; }
      t.set(id, (rep ? setInterval : setTimeout)(() => { postMessage(id); if (!rep) t.delete(id); }, ms));
    };`;$i=new Worker(URL.createObjectURL(new Blob([s],{type:"text/javascript"}))),$i.onmessage=t=>{if(t.data===0){const n=performance.now();Sa.length&&n-Sr>(n-Ql>250?20:100)&&tc();return}const e=ba.get(t.data);if(e){e.rep||ba.delete(t.data);try{e.cb()}catch(n){console.error("[ticker]",n)}}}}catch{$i=null}function ec(s,t,e){if(!$i)return{native:e?setInterval(s,t):setTimeout(s,t),rep:e};const n=oh++;return ba.set(n,{cb:s,rep:e}),$i.postMessage({id:n,ms:Math.max(0,+t||0),rep:e}),n}const ti=(s,t)=>ec(s,t,!1),lh=(s,t)=>ec(s,t,!0);function Je(s){if(s){if(typeof s=="object"){(s.rep?clearInterval:clearTimeout)(s.native);return}ba.delete(s),$i?.postMessage({cancel:s})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="170",ch=0,Fo=1,hh=2,nc=1,uh=2,An=3,si=0,ze=1,Pn=2,Un=0,Xi=1,br=2,Oo=3,ko=4,Mo=5,ni=100,dh=101,fh=102,ph=103,mh=104,gh=200,Es=201,_h=202,vh=203,Er=204,wr=205,xh=206,Mh=207,yh=208,Sh=209,bh=210,Eh=211,wh=212,Th=213,Ah=214,Tr=0,Ar=1,Cr=2,Ki=3,Rr=4,Pr=5,Lr=6,Dr=7,ic=0,Ch=1,Rh=2,Nn=0,sc=1,ac=2,rc=3,oc=4,Ph=5,lc=6,cc=7,hc=300,Zi=301,Ji=302,Ir=303,Ur=304,Ta=306,Nr=1e3,_i=1001,Fr=1002,cn=1003,Lh=1004,Ns=1005,rn=1006,La=1007,ii=1008,Bn=1009,uc=1010,dc=1011,ws=1012,yo=1013,Mi=1014,Dn=1015,Fn=1016,So=1017,bo=1018,Qi=1020,fc=35902,pc=1021,mc=1022,on=1023,gc=1024,_c=1025,qi=1026,ts=1027,vc=1028,Eo=1029,xc=1030,wo=1031,To=1033,ha=33776,ua=33777,da=33778,fa=33779,Or=35840,kr=35841,Br=35842,zr=35843,Hr=36196,Gr=37492,Vr=37496,Wr=37808,$r=37809,Xr=37810,qr=37811,jr=37812,Yr=37813,Kr=37814,Zr=37815,Jr=37816,Qr=37817,to=37818,eo=37819,no=37820,io=37821,pa=36492,so=36494,ao=36495,Mc=36283,ro=36284,oo=36285,lo=36286,Dh=3200,Ih=3201,Uh=0,Nh=1,Ln="",Ye="srgb",ss="srgb-linear",Aa="linear",re="srgb",bi=7680,Bo=519,Fh=512,Oh=513,kh=514,yc=515,Bh=516,zh=517,Hh=518,Gh=519,zo=35044,ji=35048,Ho="300 es",In=2e3,Ea=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Go=1234567;const Ss=Math.PI/180,Ts=180/Math.PI;function rs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function Ao(s,t){return(s%t+t)%t}function Vh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Wh(s,t,e){return s!==t?(e-s)/(t-s):0}function bs(s,t,e){return(1-e)*s+e*t}function $h(s,t,e,n){return bs(s,t,1-Math.exp(-e*n))}function Xh(s,t=1){return t-Math.abs(Ao(s,t*2)-t)}function qh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Yh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Kh(s,t){return s+Math.random()*(t-s)}function Zh(s){return s*(.5-Math.random())}function Jh(s){s!==void 0&&(Go=s);let t=Go+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qh(s){return s*Ss}function tu(s){return s*Ts}function eu(s){return(s&s-1)===0&&s!==0}function nu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function su(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),d=r((t-n)/2),p=a((n-t)/2),_=r((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*_,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*_,o*c);break;case"ZYZ":s.set(l*_,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sc={DEG2RAD:Ss,RAD2DEG:Ts,generateUUID:rs,clamp:Oe,euclideanModulo:Ao,mapLinear:Vh,inverseLerp:Wh,lerp:bs,damp:$h,pingpong:Xh,smoothstep:qh,smootherstep:jh,randInt:Yh,randFloat:Kh,randFloatSpread:Zh,seededRandom:Jh,degToRad:Qh,radToDeg:tu,isPowerOfTwo:eu,ceilPowerOfTwo:nu,floorPowerOfTwo:iu,setQuaternionFromProperEuler:su,normalize:Ue,denormalize:Hi};class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,a,r,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],v=i[0],g=i[3],m=i[6],T=i[1],b=i[4],S=i[7],E=i[2],A=i[5],C=i[8];return a[0]=r*v+o*T+l*E,a[3]=r*g+o*b+l*A,a[6]=r*m+o*S+l*C,a[1]=c*v+h*T+u*E,a[4]=c*g+h*b+u*A,a[7]=c*m+h*S+u*C,a[2]=d*v+p*T+_*E,a[5]=d*g+p*b+_*A,a[8]=d*m+p*S+_*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,p=c*a-r*l,_=e*u+n*d+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Wt;function bc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function au(){const s=wa("canvas");return s.style.display="block",s}const Vo={};function Ms(s){s in Vo||(Vo[s]=!0,console.warn(s))}function ru(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function ou(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Wo=[.64,.33,.3,.6,.15,.06],$o=[.2126,.7152,.0722],Xo=[.3127,.329],qo=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ss]:{primaries:Wo,whitePoint:Xo,transfer:Aa,toXYZ:qo,fromXYZ:jo,luminanceCoefficients:$o,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Wo,whitePoint:Xo,transfer:re,toXYZ:qo,fromXYZ:jo,luminanceCoefficients:$o,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Ei;class cu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=wa("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=On(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hu=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Ia(i[r].image)):a.push(Ia(i[r]))}else a=Ia(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;class ke extends as{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=_i,i=_i,a=rn,r=ii,o=on,l=Bn,c=ke.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=rs(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=hc;ke.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(p+1)/2,E=(m+1)/2,A=(h+d)/4,C=(u+v)/4,R=(_+g)/4;return b>S&&b>E?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=A/n,a=C/n):S>E?S<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),n=A/i,a=R/i):E<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(E),n=C/a,i=R/a),this.set(n,i,a,e),this}let T=Math.sqrt((g-_)*(g-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(u-v)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class du extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wc extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fu extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=a[r+0],p=a[r+1],_=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==_){let g=1-o;const m=l*d+c*p+h*_+u*v,T=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const E=Math.sqrt(b),A=Math.atan2(E,m*T);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E}const S=o*T;if(l=l*g+d*S,c=c*g+p*S,h=h*g+_*S,u=u*g+v*S,g===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],p=a[r+2],_=a[r+3];return t[e]=o*_+h*u+l*p-c*d,t[e+1]=l*_+h*d+c*u-o*p,t[e+2]=c*_+h*p+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),p=l(i/2),_=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new X,Yo=new Cs;class Rs{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Qe):Qe.fromBufferAttribute(a,r),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Os.subVectors(this.max,us),wi.subVectors(t.a,us),Ti.subVectors(t.b,us),Ai.subVectors(t.c,us),Vn.subVectors(Ti,wi),Wn.subVectors(Ai,Ti),ri.subVectors(wi,Ai);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ri.z,ri.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ri.z,0,-ri.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ri.y,ri.x,0];return!Na(e,wi,Ti,Ai,Os)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,wi,Ti,Ai,Os))?!1:(ks.crossVectors(Vn,Wn),e=[ks.x,ks.y,ks.z],Na(e,wi,Ti,Ai,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new X,new X,new X,new X,new X,new X,new X,new X],Qe=new X,Fs=new Rs,wi=new X,Ti=new X,Ai=new X,Vn=new X,Wn=new X,ri=new X,us=new X,Os=new X,ks=new X,oi=new X;function Na(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){oi.fromArray(s,a);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pu=new Rs,ds=new X,Fa=new X;class Ca{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Fa)),this.expandByPoint(ds.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new X,Oa=new X,Bs=new X,$n=new X,ka=new X,zs=new X,Ba=new X;class Tc{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Oa.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Oa);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Bs),o=$n.dot(this.direction),l=-$n.dot(Bs),c=$n.lengthSq(),h=Math.abs(1-r*r);let u,d,p,_;if(h>0)if(u=r*l-o,d=r*o-l,_=a*h,u>=0)if(d>=-_)if(d<=_){const v=1/h;u*=v,d*=v,p=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oa).addScaledVector(Bs,d),p}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),i=yn.dot(yn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,i,a){ka.subVectors(e,t),zs.subVectors(n,t),Ba.crossVectors(ka,zs);let r=this.direction.dot(Ba),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;$n.subVectors(this.origin,t);const l=o*this.direction.dot(zs.crossVectors($n,zs));if(l<0)return null;const c=o*this.direction.dot(ka.cross($n));if(c<0||l+c>r)return null;const h=-o*$n.dot(Ba);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,i,a,r,o,l,c,h,u,d,p,_,v,g){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,d,p,_,v,g)}set(t,e,n,i,a,r,o,l,c,h,u,d,p,_,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ci.setFromMatrixColumn(t,0).length(),a=1/Ci.setFromMatrixColumn(t,1).length(),r=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,p=r*u,_=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,_=c*h,v=c*u;e[0]=d+v*o,e[4]=_*o-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=p*o-_,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,_=c*h,v=c*u;e[0]=d-v*o,e[4]=-r*u,e[8]=_+p*o,e[1]=p+_*o,e[5]=r*h,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,_=o*h,v=o*u;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=_*u+p,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+_,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,p=r*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Xn.crossVectors(n,We),Xn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Xn.crossVectors(n,We)),Xn.normalize(),Hs.crossVectors(We,Xn),i[0]=Xn.x,i[4]=Hs.x,i[8]=We.x,i[1]=Xn.y,i[5]=Hs.y,i[9]=We.y,i[2]=Xn.z,i[6]=Hs.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],v=n[6],g=n[10],m=n[14],T=n[3],b=n[7],S=n[11],E=n[15],A=i[0],C=i[4],R=i[8],y=i[12],M=i[1],U=i[5],W=i[9],G=i[13],z=i[2],O=i[6],H=i[10],B=i[14],$=i[3],rt=i[7],at=i[11],lt=i[15];return a[0]=r*A+o*M+l*z+c*$,a[4]=r*C+o*U+l*O+c*rt,a[8]=r*R+o*W+l*H+c*at,a[12]=r*y+o*G+l*B+c*lt,a[1]=h*A+u*M+d*z+p*$,a[5]=h*C+u*U+d*O+p*rt,a[9]=h*R+u*W+d*H+p*at,a[13]=h*y+u*G+d*B+p*lt,a[2]=_*A+v*M+g*z+m*$,a[6]=_*C+v*U+g*O+m*rt,a[10]=_*R+v*W+g*H+m*at,a[14]=_*y+v*G+g*B+m*lt,a[3]=T*A+b*M+S*z+E*$,a[7]=T*C+b*U+S*O+E*rt,a[11]=T*R+b*W+S*H+E*at,a[15]=T*y+b*G+S*B+E*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],_=t[3],v=t[7],g=t[11],m=t[15];return _*(+a*l*u-i*c*u-a*o*d+n*c*d+i*o*p-n*l*p)+v*(+e*l*p-e*c*d+a*r*d-i*r*p+i*c*h-a*l*h)+g*(+e*c*u-e*o*p-a*r*u+n*r*p+a*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],_=t[12],v=t[13],g=t[14],m=t[15],T=u*g*c-v*d*c+v*l*p-o*g*p-u*l*m+o*d*m,b=_*d*c-h*g*c-_*l*p+r*g*p+h*l*m-r*d*m,S=h*v*c-_*u*c+_*o*p-r*v*p-h*o*m+r*u*m,E=_*u*l-h*v*l-_*o*d+r*v*d+h*o*g-r*u*g,A=e*T+n*b+i*S+a*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=T*C,t[1]=(v*d*a-u*g*a-v*i*p+n*g*p+u*i*m-n*d*m)*C,t[2]=(o*g*a-v*l*a+v*i*c-n*g*c-o*i*m+n*l*m)*C,t[3]=(u*l*a-o*d*a-u*i*c+n*d*c+o*i*p-n*l*p)*C,t[4]=b*C,t[5]=(h*g*a-_*d*a+_*i*p-e*g*p-h*i*m+e*d*m)*C,t[6]=(_*l*a-r*g*a-_*i*c+e*g*c+r*i*m-e*l*m)*C,t[7]=(r*d*a-h*l*a+h*i*c-e*d*c-r*i*p+e*l*p)*C,t[8]=S*C,t[9]=(_*u*a-h*v*a-_*n*p+e*v*p+h*n*m-e*u*m)*C,t[10]=(r*v*a-_*o*a+_*n*c-e*v*c-r*n*m+e*o*m)*C,t[11]=(h*o*a-r*u*a-h*n*c+e*u*c+r*n*p-e*o*p)*C,t[12]=E*C,t[13]=(h*v*i-_*u*i+_*n*d-e*v*d-h*n*g+e*u*g)*C,t[14]=(_*o*i-r*v*i-_*n*l+e*v*l+r*n*g-e*o*g)*C,t[15]=(r*u*i-h*o*i+h*n*l-e*u*l-r*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,p=a*h,_=a*u,v=r*h,g=r*u,m=o*u,T=l*c,b=l*h,S=l*u,E=n.x,A=n.y,C=n.z;return i[0]=(1-(v+m))*E,i[1]=(p+S)*E,i[2]=(_-b)*E,i[3]=0,i[4]=(p-S)*A,i[5]=(1-(d+m))*A,i[6]=(g+T)*A,i[7]=0,i[8]=(_+b)*C,i[9]=(g-T)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Ci.set(i[0],i[1],i[2]).length();const r=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],tn.copy(this);const c=1/a,h=1/r,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,e.setFromRotationMatrix(tn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=In){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,_;if(o===In)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Ea)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=In){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-a),d=(e+t)*c,p=(n+i)*h;let _,v;if(o===In)_=(r+a)*u,v=-2*u;else if(o===Ea)_=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new X,tn=new me,mu=new X(0,0,0),gu=new X(1,1,1),Xn=new X,Hs=new X,We=new X,Ko=new me,Zo=new Cs;class zn{constructor(t=0,e=0,n=0,i=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ko,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zo.setFromEuler(this),this.setFromQuaternion(Zo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _u=0;const Jo=new X,Ri=new Cs,Sn=new me,Gs=new X,fs=new X,vu=new X,xu=new Cs,Qo=new X(1,0,0),tl=new X(0,1,0),el=new X(0,0,1),nl={type:"added"},Mu={type:"removed"},Pi={type:"childadded",child:null},za={type:"childremoved",child:null};class He extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new X,e=new zn,n=new Cs,i=new X(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Wt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(fs,Gs,this.up):Sn.lookAt(Gs,fs,this.up),this.quaternion.setFromRotationMatrix(Sn),i&&(Sn.extractRotation(i.matrixWorld),Ri.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}He.DEFAULT_UP=new X(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new X,bn=new X,Ha=new X,En=new X,Li=new X,Di=new X,il=new X,Ga=new X,Va=new X,Wa=new X,$a=new pe,Xa=new pe,qa=new pe;class an{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),en.subVectors(t,e),i.cross(en);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){en.subVectors(i,e),bn.subVectors(n,e),Ha.subVectors(t,e);const r=en.dot(en),o=en.dot(bn),l=en.dot(Ha),c=bn.dot(bn),h=bn.dot(Ha),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,_=(r*h-o*l)*d;return a.set(1-p-_,_,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,En.x),l.addScaledVector(r,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return $a.setScalar(0),Xa.setScalar(0),qa.setScalar(0),$a.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector($a,a.x),r.addScaledVector(Xa,a.y),r.addScaledVector(qa,a.z),r}static isFrontFacing(t,e,n,i){return en.subVectors(n,e),bn.subVectors(t,e),en.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),en.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return an.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Li.subVectors(i,n),Di.subVectors(a,n),Ga.subVectors(t,n);const l=Li.dot(Ga),c=Di.dot(Ga);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,i);const h=Li.dot(Va),u=Di.dot(Va);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Li,r);Wa.subVectors(t,a);const p=Li.dot(Wa),_=Di.dot(Wa);if(_>=0&&p<=_)return e.copy(a);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Di,o);const g=h*_-p*u;if(g<=0&&u-h>=0&&p-_>=0)return il.subVectors(a,i),o=(u-h)/(u-h+(p-_)),e.copy(i).addScaledVector(il,o);const m=1/(g+v+d);return r=v*m,o=d*m,e.copy(n).addScaledVector(Li,r).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ja(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Ao(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ja(r,a,t+1/3),this.g=ja(r,a,t),this.b=ja(r,a,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=Ye){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=Cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ne.fromWorkingColorSpace(Re.copy(this),t),Math.round(Oe(Re.r*255,0,255))*65536+Math.round(Oe(Re.g*255,0,255))*256+Math.round(Oe(Re.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,a=Re.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ye){ne.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Vs);const n=bs(qn.h,Vs.h,e),i=bs(qn.s,Vs.s,e),a=bs(qn.l,Vs.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Yt;Yt.NAMES=Cc;let yu=0;class Ps extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=rs(),this.name="",this.blending=Xi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Er,this.blendDst=wr,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Er&&(n.blendSrc=this.blendSrc),this.blendDst!==wr&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Co extends Ps{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new X,Ws=new Zt;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),a=Ue(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zo&&(t.usage=this.usage),t}}class Rc extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pc extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class kn extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Su=0;const je=new me,Ya=new He,Ii=new X,$e=new Rs,ps=new Rs,ye=new X;class un extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bc(t)?Pc:Rc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Wt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];$e.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors($e.min,ps.min),$e.expandByPoint(ye),ye.addVectors($e.max,ps.max),$e.expandByPoint(ye)):($e.expandByPoint(ps.min),$e.expandByPoint(ps.max))}$e.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)ye.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),ye.add(Ii)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new X,l[R]=new X;const c=new X,h=new X,u=new X,d=new Zt,p=new Zt,_=new Zt,v=new X,g=new X;function m(R,y,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(a,R),p.fromBufferAttribute(a,y),_.fromBufferAttribute(a,M),h.sub(c),u.sub(c),p.sub(d),_.sub(d);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(U),o[R].add(v),o[y].add(v),o[M].add(v),l[R].add(g),l[y].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,y=T.length;R<y;++R){const M=T[R],U=M.start,W=M.count;for(let G=U,z=U+W;G<z;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const b=new X,S=new X,E=new X,A=new X;function C(R){E.fromBufferAttribute(i,R),A.copy(E);const y=o[R];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),S.crossVectors(A,y);const U=S.dot(l[R])<0?-1:1;r.setXYZW(R,b.x,b.y,b.z,U)}for(let R=0,y=T.length;R<y;++R){const M=T[R],U=M.start,W=M.count;for(let G=U,z=U+W;G<z;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new X,a=new X,r=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sl=new me,li=new Tc,$s=new Ca,al=new X,Xs=new X,qs=new X,js=new X,Ka=new X,Ys=new X,rl=new X,Ks=new X;class ln extends He{constructor(t=new un,e=new Co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Ys.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Ka.fromBufferAttribute(u,t),r?Ys.addScaledVector(Ka,h):Ys.addScaledVector(Ka.sub(e),h))}e.add(Ys)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(a),li.copy(t.ray).recast(t.near),!($s.containsPoint(li.origin)===!1&&(li.intersectSphere($s,al)===null||li.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(sl.copy(a).invert(),li.copy(t.ray).applyMatrix4(sl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,v=d.length;_<v;_++){const g=d[_],m=r[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,E=b;S<E;S+=3){const A=o.getX(S),C=o.getX(S+1),R=o.getX(S+2);i=Zs(this,m,t,n,c,h,u,A,C,R),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=_,m=v;g<m;g+=3){const T=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);i=Zs(this,r,t,n,c,h,u,T,b,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=d.length;_<v;_++){const g=d[_],m=r[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,E=b;S<E;S+=3){const A=S,C=S+1,R=S+2;i=Zs(this,m,t,n,c,h,u,A,C,R),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=_,m=v;g<m;g+=3){const T=g,b=g+1,S=g+2;i=Zs(this,r,t,n,c,h,u,T,b,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function bu(s,t,e,n,i,a,r,o){let l;if(t.side===ze?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===si,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:s}}function Zs(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Xs),s.getVertexPosition(l,qs),s.getVertexPosition(c,js);const h=bu(s,t,e,n,Xs,qs,js,rl);if(h){const u=new X;an.getBarycoord(rl,Xs,qs,js,u),i&&(h.uv=an.getInterpolatedAttribute(i,o,l,c,u,new Zt)),a&&(h.uv1=an.getInterpolatedAttribute(a,o,l,c,u,new Zt)),r&&(h.normal=an.getInterpolatedAttribute(r,o,l,c,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new X,materialIndex:0};an.getNormal(Xs,qs,js,d.normal),h.face=d,h.barycoord=u}return h}class Ls extends un{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,r,a,0),_("z","y","x",1,-1,n,e,-t,r,a,1),_("x","z","y",1,1,t,n,e,i,r,2),_("x","z","y",1,-1,t,n,-e,i,r,3),_("x","y","z",1,-1,t,e,n,i,a,4),_("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(u,2));function _(v,g,m,T,b,S,E,A,C,R,y){const M=S/C,U=E/R,W=S/2,G=E/2,z=A/2,O=C+1,H=R+1;let B=0,$=0;const rt=new X;for(let at=0;at<H;at++){const lt=at*U-G;for(let K=0;K<O;K++){const Vt=K*M-W;rt[v]=Vt*T,rt[g]=lt*b,rt[m]=z,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[m]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(K/C),u.push(1-at/R),B+=1}}for(let at=0;at<R;at++)for(let lt=0;lt<C;lt++){const K=d+lt+O*at,Vt=d+lt+O*(at+1),Z=d+(lt+1)+O*(at+1),ct=d+(lt+1)+O*at;l.push(K,Vt,ct),l.push(Vt,Z,ct),$+=6}o.addGroup(p,$,y),p+=$,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(s){const t={};for(let e=0;e<s.length;e++){const n=es(s[e]);for(const i in n)t[i]=n[i]}return t}function Eu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const As={clone:es,merge:Ne};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ee extends Ps{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Dc extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new X,ol=new Zt,ll=new Zt;class Ke extends Dc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,ol,ll),e.subVectors(ll,ol)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Ni=1;class Au extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Ui,Ni,t,e);i.layers=this.layers,this.add(i);const a=new Ke(Ui,Ni,t,e);a.layers=this.layers,this.add(a);const r=new Ke(Ui,Ni,t,e);r.layers=this.layers,this.add(r);const o=new Ke(Ui,Ni,t,e);o.layers=this.layers,this.add(o);const l=new Ke(Ui,Ni,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Ui,Ni,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ic extends ke{constructor(t,e,n,i,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cu extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ic(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ls(5,5,5),a=new Ee({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Un});a.uniforms.tEquirect.value=e;const r=new ln(i,a),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=rn),new Au(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Za=new X,Ru=new X,Pu=new Wt;class fi{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Za.subVectors(n,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Za),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pu.getNormalMatrix(t),i=this.coplanarPoint(Za).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Ca,Js=new X;class Uc{constructor(t=new fi,e=new fi,n=new fi,i=new fi,a=new fi,r=new fi){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],_=i[9],v=i[10],g=i[11],m=i[12],T=i[13],b=i[14],S=i[15];if(n[0].setComponents(l-a,d-c,g-p,S-m).normalize(),n[1].setComponents(l+a,d+c,g+p,S+m).normalize(),n[2].setComponents(l+r,d+h,g+_,S+T).normalize(),n[3].setComponents(l-r,d-h,g-_,S-T).normalize(),n[4].setComponents(l-o,d-u,g-v,S-b).normalize(),e===In)n[5].setComponents(l+o,d+u,g+v,S+b).normalize();else if(e===Ea)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Js.x=i.normal.x>0?t.max.x:t.min.x,Js.y=i.normal.y>0?t.max.y:t.min.y,Js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nc(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Lu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){const _=u[d],v=u[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){const v=u[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Ds extends un{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],_=[],v=[],g=[];for(let m=0;m<h;m++){const T=m*d-r;for(let b=0;b<c;b++){const S=b*u-a;_.push(S,-T,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){const b=T+c*m,S=T+c*(m+1),E=T+1+c*(m+1),A=T+1+c*m;p.push(b,S,A),p.push(S,E,A)}this.setIndex(p),this.setAttribute("position",new kn(_,3)),this.setAttribute("normal",new kn(v,3)),this.setAttribute("uv",new kn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.widthSegments,t.heightSegments)}}var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iu=`#ifdef USE_ALPHAHASH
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
#endif`,Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zu=`#ifdef USE_BATCHING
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
#endif`,Hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$u=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Pd=`struct PhysicalMaterial {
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
}`,Ld=`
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`#include <common>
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
}`,Bf=`#if DEPTH_PACKING == 3200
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
}`,zf=`#define DISTANCE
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
}`,Hf=`#define DISTANCE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`uniform float scale;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Xf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,jf=`#define LAMBERT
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
}`,Yf=`#define LAMBERT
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
}`,Kf=`#define MATCAP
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
}`,Zf=`#define MATCAP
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
}`,Jf=`#define NORMAL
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
}`,Qf=`#define NORMAL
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
}`,tp=`#define PHONG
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
}`,ep=`#define PHONG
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
}`,np=`#define STANDARD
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
}`,ip=`#define STANDARD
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
}`,sp=`#define TOON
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
}`,ap=`#define TOON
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
}`,rp=`uniform float size;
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,cp=`uniform vec3 color;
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
}`,hp=`uniform float rotation;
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
}`,up=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Du,alphahash_pars_fragment:Iu,alphamap_fragment:Uu,alphamap_pars_fragment:Nu,alphatest_fragment:Fu,alphatest_pars_fragment:Ou,aomap_fragment:ku,aomap_pars_fragment:Bu,batching_pars_vertex:zu,batching_vertex:Hu,begin_vertex:Gu,beginnormal_vertex:Vu,bsdfs:Wu,iridescence_fragment:$u,bumpmap_pars_fragment:Xu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:ju,clipping_planes_pars_vertex:Yu,clipping_planes_vertex:Ku,color_fragment:Zu,color_pars_fragment:Ju,color_pars_vertex:Qu,color_vertex:td,common:ed,cube_uv_reflection_fragment:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:ad,emissivemap_fragment:rd,emissivemap_pars_fragment:od,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:dd,envmap_pars_vertex:fd,envmap_physical_pars_fragment:Ed,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:_d,fog_pars_fragment:vd,gradientmap_pars_fragment:xd,lightmap_pars_fragment:Md,lights_lambert_fragment:yd,lights_lambert_pars_fragment:Sd,lights_pars_begin:bd,lights_toon_fragment:wd,lights_toon_pars_fragment:Td,lights_phong_fragment:Ad,lights_phong_pars_fragment:Cd,lights_physical_fragment:Rd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Ld,lights_fragment_maps:Dd,lights_fragment_end:Id,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:kd,map_pars_fragment:Bd,map_particle_fragment:zd,map_particle_pars_fragment:Hd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Wd,morphcolor_vertex:$d,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:jd,normal_fragment_begin:Yd,normal_fragment_maps:Kd,normal_pars_fragment:Zd,normal_pars_vertex:Jd,normal_vertex:Qd,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:sf,iridescence_pars_fragment:af,opaque_fragment:rf,packing:of,premultiplied_alpha_fragment:lf,project_vertex:cf,dithering_fragment:hf,dithering_pars_fragment:uf,roughnessmap_fragment:df,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:pf,shadowmap_pars_vertex:mf,shadowmap_vertex:gf,shadowmask_pars_fragment:_f,skinbase_vertex:vf,skinning_pars_vertex:xf,skinning_vertex:Mf,skinnormal_vertex:yf,specularmap_fragment:Sf,specularmap_pars_fragment:bf,tonemapping_fragment:Ef,tonemapping_pars_fragment:wf,transmission_fragment:Tf,transmission_pars_fragment:Af,uv_pars_fragment:Cf,uv_pars_vertex:Rf,uv_vertex:Pf,worldpos_vertex:Lf,background_vert:Df,background_frag:If,backgroundCube_vert:Uf,backgroundCube_frag:Nf,cube_vert:Ff,cube_frag:Of,depth_vert:kf,depth_frag:Bf,distanceRGBA_vert:zf,distanceRGBA_frag:Hf,equirect_vert:Gf,equirect_frag:Vf,linedashed_vert:Wf,linedashed_frag:$f,meshbasic_vert:Xf,meshbasic_frag:qf,meshlambert_vert:jf,meshlambert_frag:Yf,meshmatcap_vert:Kf,meshmatcap_frag:Zf,meshnormal_vert:Jf,meshnormal_frag:Qf,meshphong_vert:tp,meshphong_frag:ep,meshphysical_vert:np,meshphysical_frag:ip,meshtoon_vert:sp,meshtoon_frag:ap,points_vert:rp,points_frag:op,shadow_vert:lp,shadow_frag:cp,sprite_vert:hp,sprite_frag:up},xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},fn={basic:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([xt.common,xt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([xt.lights,xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};fn.physical={uniforms:Ne([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Qs={r:0,b:0,g:0},hi=new zn,dp=new me;function fp(s,t,e,n,i,a,r){const o=new Yt(0);let l=a===!0?0:1,c,h,u=null,d=0,p=null;function _(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function v(T){let b=!1;const S=_(T);S===null?m(o,l):S&&S.isColor&&(m(S,1),b=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(T,b){const S=_(b);S&&(S.isCubeTexture||S.mapping===Ta)?(h===void 0&&(h=new ln(new Ls(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:es(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(b.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dp.makeRotationFromEuler(hi)),h.material.toneMapped=ne.getTransfer(S.colorSpace)!==re,(u!==S||d!==S.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,p=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ln(new Ds(2,2),new Ee({name:"BackgroundMaterial",uniforms:es(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ne.getTransfer(S.colorSpace)!==re,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,b){T.getRGB(Qs,Lc(s)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),l=b,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:v,addToRenderList:g}}function pp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(M,U,W,G,z){let O=!1;const H=u(G,W,U);a!==H&&(a=H,c(a.object)),O=p(M,G,W,z),O&&_(M,G,W,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,S(M,U,W,G),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,U,W){const G=W.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let O=z[U.id];O===void 0&&(O={},z[U.id]=O);let H=O[G];return H===void 0&&(H=d(l()),O[G]=H),H}function d(M){const U=[],W=[],G=[];for(let z=0;z<e;z++)U[z]=0,W[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,U,W,G){const z=a.attributes,O=U.attributes;let H=0;const B=W.getAttributes();for(const $ in B)if(B[$].location>=0){const at=z[$];let lt=O[$];if(lt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;H++}return a.attributesNum!==H||a.index!==G}function _(M,U,W,G){const z={},O=U.attributes;let H=0;const B=W.getAttributes();for(const $ in B)if(B[$].location>=0){let at=O[$];at===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),z[$]=lt,H++}a.attributes=z,a.attributesNum=H,a.index=G}function v(){const M=a.newAttributes;for(let U=0,W=M.length;U<W;U++)M[U]=0}function g(M){m(M,0)}function m(M,U){const W=a.newAttributes,G=a.enabledAttributes,z=a.attributeDivisors;W[M]=1,G[M]===0&&(s.enableVertexAttribArray(M),G[M]=1),z[M]!==U&&(s.vertexAttribDivisor(M,U),z[M]=U)}function T(){const M=a.newAttributes,U=a.enabledAttributes;for(let W=0,G=U.length;W<G;W++)U[W]!==M[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function b(M,U,W,G,z,O,H){H===!0?s.vertexAttribIPointer(M,U,W,z,O):s.vertexAttribPointer(M,U,W,G,z,O)}function S(M,U,W,G){v();const z=G.attributes,O=W.getAttributes(),H=U.defaultAttributeValues;for(const B in O){const $=O[B];if($.location>=0){let rt=z[B];if(rt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const at=rt.normalized,lt=rt.itemSize,K=t.get(rt);if(K===void 0)continue;const Vt=K.buffer,Z=K.type,ct=K.bytesPerElement,Mt=Z===s.INT||Z===s.UNSIGNED_INT||rt.gpuType===yo;if(rt.isInterleavedBufferAttribute){const pt=rt.data,Rt=pt.stride,Ut=rt.offset;if(pt.isInstancedInterleavedBuffer){for(let kt=0;kt<$.locationSize;kt++)m($.location+kt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let kt=0;kt<$.locationSize;kt++)g($.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let kt=0;kt<$.locationSize;kt++)b($.location+kt,lt/$.locationSize,Z,at,Rt*ct,(Ut+lt/$.locationSize*kt)*ct,Mt)}else{if(rt.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)m($.location+pt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<$.locationSize;pt++)g($.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let pt=0;pt<$.locationSize;pt++)b($.location+pt,lt/$.locationSize,Z,at,lt*ct,lt/$.locationSize*pt*ct,Mt)}}else if(H!==void 0){const at=H[B];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv($.location,at);break;case 3:s.vertexAttrib3fv($.location,at);break;case 4:s.vertexAttrib4fv($.location,at);break;default:s.vertexAttrib1fv($.location,at)}}}}T()}function E(){R();for(const M in n){const U=n[M];for(const W in U){const G=U[W];for(const z in G)h(G[z].object),delete G[z];delete U[W]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const U=n[M.id];for(const W in U){const G=U[W];for(const z in G)h(G[z].object),delete G[z];delete U[W]}delete n[M.id]}function C(M){for(const U in n){const W=n[U];if(W[M.id]===void 0)continue;const G=W[M.id];for(const z in G)h(G[z].object),delete G[z];delete W[M.id]}}function R(){y(),r=!0,a!==i&&(a=i,c(a.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function mp(s,t,e){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)r(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*d[v];e.update(_,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gp(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==on&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Bn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Dn&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:E,maxSamples:A}}function _p(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new fi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||_===null||_.length===0||a&&!g)a?h(null):c();else{const T=a?0:n,b=T*4;let S=m.clippingState||null;l.value=S,S=h(_,d,b,p);for(let E=0;E!==b;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,_){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const m=p+v*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=p;b!==v;++b,S+=4)r.copy(u[b]).applyMatrix4(T,o),r.normal.toArray(g,S),g[S+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function vp(s){let t=new WeakMap;function e(r,o){return o===Ir?r.mapping=Zi:o===Ur&&(r.mapping=Ji),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ir||o===Ur)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Cu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Fc extends Dc{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Wi=4,cl=[.125,.215,.35,.446,.526,.582],mi=20,Ja=new Fc,hl=new Yt;let Qa=null,tr=0,er=0,nr=!1;const pi=(1+Math.sqrt(5))/2,Fi=1/pi,ul=[new X(-pi,Fi,0),new X(pi,Fi,0),new X(-Fi,0,pi),new X(Fi,0,pi),new X(0,pi,-Fi),new X(0,pi,Fi),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qa=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tr,er),this._renderer.xr.enabled=nr,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Fn,format:on,colorSpace:ss,depthBuffer:!1},i=fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xp(a)),this._blurMaterial=Mp(a,t,e)}return i}_compileMaterial(t){const e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,n,i){const o=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hl),h.toneMapping=Nn,h.autoClear=!1;const p=new Co({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),_=new ln(new Ls,p);let v=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(hl),v=!0);for(let m=0;m<6;m++){const T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const b=this._cubeSize;ta(i,T*b,m>2?b:0,b,b),h.setRenderTarget(i),v&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Zi||t.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new ln(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ja)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ul[(i-a-1)%ul.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ln(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*mi-1),v=a/_,g=isFinite(a)?1+Math.floor(h*v):mi;g>mi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mi}`);const m=[];let T=0;for(let C=0;C<mi;++C){const R=C/v,y=Math.exp(-R*R/2);m.push(y),C===0?T+=y:C<g&&(T+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=_,d.mipInt.value=b-n;const S=this._sizeLods[i],E=3*S*(i>b-Wi?i-b+Wi:0),A=4*(this._cubeSize-S);ta(e,E,A,3*S,2*S),l.setRenderTarget(e),l.render(u,Ja)}}function xp(s){const t=[],e=[],n=[];let i=s;const a=s-Wi+1+cl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Wi?l=cl[r-s+Wi-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,v=3,g=2,m=1,T=new Float32Array(v*_*p),b=new Float32Array(g*_*p),S=new Float32Array(m*_*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];T.set(y,v*_*A),b.set(d,g*_*A);const M=[A,A,A,A,A,A];S.set(M,m*_*A)}const E=new un;E.setAttribute("position",new Ge(T,v)),E.setAttribute("uv",new Ge(b,g)),E.setAttribute("faceIndex",new Ge(S,m)),t.push(E),i>Wi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fl(s,t,e){const n=new hn(s,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Mp(s,t,e){const n=new Float32Array(mi),i=new X(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function pl(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function ml(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function yp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ir||l===Ur,h=l===Zi||l===Ji;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new dl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new dl(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Sp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bp(s,t,e,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",r),delete i[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)t.update(d[_],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const _ in p){const v=p[_];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,_=u.attributes.position;let v=0;if(p!==null){const T=p.array;v=p.version;for(let b=0,S=T.length;b<S;b+=3){const E=T[b+0],A=T[b+1],C=T[b+2];d.push(E,A,A,C,C,E)}}else if(_!==void 0){const T=_.array;v=_.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const E=b+0,A=b+1,C=b+2;d.push(E,A,A,C,C,E)}}else return;const g=new(bc(d)?Pc:Rc)(d,1);g.version=v;const m=a.get(u);m&&t.remove(m),a.set(u,g)}function h(u){const d=a.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ep(s,t,e){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,p){s.drawElements(n,p,a,d*r),e.update(p,n,1)}function c(d,p,_){_!==0&&(s.drawElementsInstanced(n,p,a,d*r,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function u(d,p,_,v){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/r,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,v,0,_);let m=0;for(let T=0;T<_;T++)m+=p[T]*v[T];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tp(s,t,e){const n=new WeakMap,i=new pe;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let E=o.attributes.position.count*S,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*A*4*u),R=new wc(C,E,A,u);R.type=Dn,R.needsUpdate=!0;const y=S*4;for(let U=0;U<u;U++){const W=m[U],G=T[U],z=b[U],O=E*A*4*U;for(let H=0;H<W.count;H++){const B=H*y;_===!0&&(i.fromBufferAttribute(W,H),C[O+B+0]=i.x,C[O+B+1]=i.y,C[O+B+2]=i.z,C[O+B+3]=0),v===!0&&(i.fromBufferAttribute(G,H),C[O+B+4]=i.x,C[O+B+5]=i.y,C[O+B+6]=i.z,C[O+B+7]=0),g===!0&&(i.fromBufferAttribute(z,H),C[O+B+8]=i.x,C[O+B+9]=i.y,C[O+B+10]=i.z,C[O+B+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Zt(E,A)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Ap(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Oc extends ke{constructor(t,e,n,i,a,r,o,l,c,h=qi){if(h!==qi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=Mi),n===void 0&&h===ts&&(n=Qi),super(null,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const kc=new ke,gl=new Oc(1,1),Bc=new wc,zc=new fu,Hc=new Ic,_l=[],vl=[],xl=new Float32Array(16),Ml=new Float32Array(9),yl=new Float32Array(4);function os(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=_l[i];if(a===void 0&&(a=new Float32Array(i),_l[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Me(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ra(s,t){let e=vl[t];e===void 0&&(e=new Int32Array(t),vl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),Me(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),Me(e,t)}}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),Me(e,t)}}function Dp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;yl.set(n),s.uniformMatrix2fv(this.addr,!1,yl),Me(e,n)}}function Ip(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Ml.set(n),s.uniformMatrix3fv(this.addr,!1,Ml),Me(e,n)}}function Up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;xl.set(n),s.uniformMatrix4fv(this.addr,!1,xl),Me(e,n)}}function Np(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),Me(e,t)}}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),Me(e,t)}}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),Me(e,t)}}function Bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),Me(e,t)}}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),Me(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),Me(e,t)}}function Vp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(gl.compareFunction=yc,a=gl):a=kc,e.setTexture2D(t||a,i)}function Wp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zc,i)}function $p(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hc,i)}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bc,i)}function qp(s){switch(s){case 5126:return Cp;case 35664:return Rp;case 35665:return Pp;case 35666:return Lp;case 35674:return Dp;case 35675:return Ip;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return kp;case 5125:return Bp;case 36294:return zp;case 36295:return Hp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Xp}}function jp(s,t){s.uniform1fv(this.addr,t)}function Yp(s,t){const e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function Kp(s,t){const e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function Zp(s,t){const e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function Jp(s,t){const e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qp(s,t){const e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tm(s,t){const e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function em(s,t){s.uniform1iv(this.addr,t)}function nm(s,t){s.uniform2iv(this.addr,t)}function im(s,t){s.uniform3iv(this.addr,t)}function sm(s,t){s.uniform4iv(this.addr,t)}function am(s,t){s.uniform1uiv(this.addr,t)}function rm(s,t){s.uniform2uiv(this.addr,t)}function om(s,t){s.uniform3uiv(this.addr,t)}function lm(s,t){s.uniform4uiv(this.addr,t)}function cm(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),Me(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||kc,a[r])}function hm(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),Me(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||zc,a[r])}function um(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),Me(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Hc,a[r])}function dm(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),Me(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Bc,a[r])}function fm(s){switch(s){case 5126:return jp;case 35664:return Yp;case 35665:return Kp;case 35666:return Zp;case 35674:return Jp;case 35675:return Qp;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return am;case 36294:return rm;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const ir=/(\w+)(\])?(\[|\.)?/g;function Sl(s,t){s.seq.push(t),s.map[t.id]=t}function _m(s,t,e){const n=s.name,i=n.length;for(ir.lastIndex=0;;){const a=ir.exec(n),r=ir.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Sl(e,c===void 0?new pm(o,s,t):new mm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new gm(o),Sl(e,u)),e=u}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);_m(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function bl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const vm=37297;let xm=0;function Mm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const El=new Wt;function ym(s){ne._getMatrix(El,ne.workingColorSpace,s);const t=`mat3( ${El.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Aa:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Mm(s.getShaderSource(t),r)}else return i}function Sm(s,t){const e=ym(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bm(s,t){let e;switch(t){case sc:e="Linear";break;case ac:e="Reinhard";break;case rc:e="Cineon";break;case oc:e="ACESFilmic";break;case lc:e="AgX";break;case cc:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ea=new X;function Em(){ne.getLuminanceCoefficients(ea);const s=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Tm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ys(s){return s!==""}function Tl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Al(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(s){return s.replace(Cm,Pm)}const Rm=new Map;function Pm(s,t){let e=qt[t];if(e===void 0){const n=Rm.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return co(e)}const Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(s){return s.replace(Lm,Dm)}function Dm(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Rl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Im(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Um(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Fm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Rh:t="ENVMAP_BLENDING_ADD";break}return t}function Om(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function km(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Im(e),c=Um(e),h=Nm(e),u=Fm(e),d=Om(e),p=wm(e),_=Tm(a),v=i.createProgram();let g,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ys).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ys).join(`
`),m.length>0&&(m+=`
`)):(g=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),m=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),r=co(r),r=Tl(r,e),r=Al(r,e),o=co(o),o=Tl(o,e),o=Al(o,e),r=Cl(r),o=Cl(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=T+g+r,S=T+m+o,E=bl(i,i.VERTEX_SHADER,b),A=bl(i,i.FRAGMENT_SHADER,S);i.attachShader(v,E),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(U){if(s.debug.checkShaderErrors){const W=i.getProgramInfoLog(v).trim(),G=i.getShaderInfoLog(E).trim(),z=i.getShaderInfoLog(A).trim();let O=!0,H=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,A);else{const B=wl(i,E,"vertex"),$=wl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+B+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||z==="")&&(H=!1);H&&(U.diagnostics={runnable:O,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(E),i.deleteShader(A),R=new ma(i,v),y=Am(i,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,vm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=A,this}let Bm=0;class zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}}function Gm(s,t,e,n,i,a,r){const o=new Ac,l=new zm,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,U,W,G){const z=W.fog,O=G.geometry,H=y.isMeshStandardMaterial?W.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),$=B&&B.mapping===Ta?B.image.height:null,rt=_[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=at!==void 0?at.length:0;let K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let Vt,Z,ct,Mt;if(rt){const Ht=fn[rt];Vt=Ht.vertexShader,Z=Ht.fragmentShader}else Vt=y.vertexShader,Z=y.fragmentShader,l.update(y),ct=l.getVertexShaderID(y),Mt=l.getFragmentShaderID(y);const pt=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Ut=G.isInstancedMesh===!0,kt=G.isBatchedMesh===!0,ee=!!y.map,zt=!!y.matcap,P=!!B,F=!!y.aoMap,Kt=!!y.lightMap,Bt=!!y.bumpMap,$t=!!y.normalMap,wt=!!y.displacementMap,j=!!y.emissiveMap,St=!!y.metalnessMap,L=!!y.roughnessMap,w=y.anisotropy>0,V=y.clearcoat>0,tt=y.dispersion>0,st=y.iridescence>0,J=y.sheen>0,At=y.transmission>0,it=w&&!!y.anisotropyMap,Q=V&&!!y.clearcoatMap,dt=V&&!!y.clearcoatNormalMap,nt=V&&!!y.clearcoatRoughnessMap,ht=st&&!!y.iridescenceMap,Ct=st&&!!y.iridescenceThicknessMap,yt=J&&!!y.sheenColorMap,mt=J&&!!y.sheenRoughnessMap,It=!!y.specularMap,Nt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,k=At&&!!y.transmissionMap,ut=At&&!!y.thicknessMap,Y=!!y.gradientMap,et=!!y.alphaMap,gt=y.alphaTest>0,_t=!!y.alphaHash,Ot=!!y.extensions;let le=Nn;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(le=s.toneMapping);const he={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:Z,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:kt,batchingColor:kt&&G._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&G.instanceColor!==null,instancingMorph:Ut&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ss,alphaToCoverage:!!y.alphaToCoverage,map:ee,matcap:zt,envMap:P,envMapMode:P&&B.mapping,envMapCubeUVHeight:$,aoMap:F,lightMap:Kt,bumpMap:Bt,normalMap:$t,displacementMap:d&&wt,emissiveMap:j,normalMapObjectSpace:$t&&y.normalMapType===Nh,normalMapTangentSpace:$t&&y.normalMapType===Uh,metalnessMap:St,roughnessMap:L,anisotropy:w,anisotropyMap:it,clearcoat:V,clearcoatMap:Q,clearcoatNormalMap:dt,clearcoatRoughnessMap:nt,dispersion:tt,iridescence:st,iridescenceMap:ht,iridescenceThicknessMap:Ct,sheen:J,sheenColorMap:yt,sheenRoughnessMap:mt,specularMap:It,specularColorMap:Nt,specularIntensityMap:Jt,transmission:At,transmissionMap:k,thicknessMap:ut,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Xi&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:gt,alphaHash:_t,combine:y.combine,mapUv:ee&&v(y.map.channel),aoMapUv:F&&v(y.aoMap.channel),lightMapUv:Kt&&v(y.lightMap.channel),bumpMapUv:Bt&&v(y.bumpMap.channel),normalMapUv:$t&&v(y.normalMap.channel),displacementMapUv:wt&&v(y.displacementMap.channel),emissiveMapUv:j&&v(y.emissiveMap.channel),metalnessMapUv:St&&v(y.metalnessMap.channel),roughnessMapUv:L&&v(y.roughnessMap.channel),anisotropyMapUv:it&&v(y.anisotropyMap.channel),clearcoatMapUv:Q&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(y.sheenRoughnessMap.channel),specularMapUv:It&&v(y.specularMap.channel),specularColorMapUv:Nt&&v(y.specularColorMap.channel),specularIntensityMapUv:Jt&&v(y.specularIntensityMap.channel),transmissionMapUv:k&&v(y.transmissionMap.channel),thicknessMapUv:ut&&v(y.thicknessMap.channel),alphaMapUv:et&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($t||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(ee||et),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:G.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ee&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:j&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pn,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function m(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const U in y.defines)M.push(U),M.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(T(M,y),b(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function T(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const M=_[y.type];let U;if(M){const W=fn[M];U=As.clone(W.uniforms)}else U=y.uniforms;return U}function E(y,M){let U;for(let W=0,G=h.length;W<G;W++){const z=h[W];if(z.cacheKey===M){U=z,++U.usedTimes;break}}return U===void 0&&(U=new km(s,M,y,a),h.push(U)),U}function A(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Vm(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Wm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Pl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ll(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,p,_,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,d,p,_,v,g){const m=r(u,d,p,_,v,g);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function l(u,d,p,_,v,g){const m=r(u,d,p,_,v,g);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Wm),n.length>1&&n.sort(d||Pl),i.length>1&&i.sort(d||Pl)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function $m(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Ll,s.set(n,[r])):i>=a.length?(r=new Ll,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Yt};break;case"SpotLight":e={position:new X,direction:new X,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function qm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let jm=0;function Ym(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Km(s){const t=new Xm,e=qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const i=new X,a=new me,r=new me;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,v=0,g=0,m=0,T=0,b=0,S=0,E=0,A=0,C=0;c.sort(Ym);for(let y=0,M=c.length;y<M;y++){const U=c[y],W=U.color,G=U.intensity,z=U.distance,O=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=W.r*G,u+=W.g*G,d+=W.b*G;else if(U.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(U.sh.coefficients[H],G);C++}else if(U.isDirectionalLight){const H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const B=U.shadow,$=e.get(U);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=U.shadow.matrix,T++}n.directional[p]=H,p++}else if(U.isSpotLight){const H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(W).multiplyScalar(G),H.distance=z,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[v]=H;const B=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,B.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[v]=B.matrix,U.castShadow){const $=e.get(U);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=O,S++}v++}else if(U.isRectAreaLight){const H=t.get(U);H.color.copy(W).multiplyScalar(G),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=H,g++}else if(U.isPointLight){const H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){const B=U.shadow,$=e.get(U);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=U.shadow.matrix,b++}n.point[_]=H,_++}else if(U.isHemisphereLight){const H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(G),H.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[m]=H,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==S||R.numSpotMaps!==E||R.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=p,R.pointLength=_,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=S,R.numSpotMaps=E,R.numLightProbes=C,n.version=jm++)}function l(c,h){let u=0,d=0,p=0,_=0,v=0;const g=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){const b=c[m];if(b.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(b.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Dl(s){const t=new Km(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Zm(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Dl(s),t.set(i,[o])):a>=r.length?(o=new Dl(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Jm extends Ps{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qm extends Ps{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(s,t,e){let n=new Uc;const i=new Zt,a=new Zt,r=new pe,o=new Jm({depthPacking:Ih}),l=new Qm,c={},h=e.maxTextureSize,u={[si]:ze,[ze]:si,[Pn]:Pn},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new un;_.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ln(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let m=this.type;this.render=function(A,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Un),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=m!==An&&this.type===An,z=m===An&&this.type!==An;for(let O=0,H=A.length;O<H;O++){const B=A[O],$=B.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const rt=$.getFrameExtents();if(i.multiply(rt),a.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/rt.x),i.x=a.x*rt.x,$.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/rt.y),i.y=a.y*rt.y,$.mapSize.y=a.y)),$.map===null||G===!0||z===!0){const lt=this.type!==An?{minFilter:cn,magFilter:cn}:{};$.map!==null&&$.map.dispose(),$.map=new hn(i.x,i.y,lt),$.map.texture.name=B.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const at=$.getViewportCount();for(let lt=0;lt<at;lt++){const K=$.getViewport(lt);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),W.viewport(r),$.updateMatrices(B,lt),n=$.getFrustum(),S(C,R,$.camera,B,this.type)}$.isPointLightShadow!==!0&&this.type===An&&T($,R),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(y,M,U)};function T(A,C){const R=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,R,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,R,p,v,null)}function b(A,C,R,y){let M=null;const U=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)M=U;else if(M=R.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=M.uuid,G=C.uuid;let z=c[W];z===void 0&&(z={},c[W]=z);let O=z[G];O===void 0&&(O=M.clone(),z[G]=O,C.addEventListener("dispose",E)),M=O}if(M.visible=C.visible,M.wireframe=C.wireframe,y===An?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=s.properties.get(M);W.light=R}return M}function S(A,C,R,y,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===An)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const G=t.update(A),z=A.material;if(Array.isArray(z)){const O=G.groups;for(let H=0,B=O.length;H<B;H++){const $=O[H],rt=z[$.materialIndex];if(rt&&rt.visible){const at=b(A,rt,y,M);A.onBeforeShadow(s,A,C,R,G,at,$),s.renderBufferDirect(R,null,G,at,A,$),A.onAfterShadow(s,A,C,R,G,at,$)}}}else if(z.visible){const O=b(A,z,y,M);A.onBeforeShadow(s,A,C,R,G,O,null),s.renderBufferDirect(R,null,G,O,A,null),A.onAfterShadow(s,A,C,R,G,O,null)}}const W=A.children;for(let G=0,z=W.length;G<z;G++)S(W[G],C,R,y,M)}function E(A){A.target.removeEventListener("dispose",E);for(const R in c){const y=c[R],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const ig={[Tr]:Ar,[Cr]:Lr,[Rr]:Dr,[Ki]:Pr,[Ar]:Tr,[Lr]:Cr,[Dr]:Rr,[Pr]:Ki};function sg(s,t){function e(){let k=!1;const ut=new pe;let Y=null;const et=new pe(0,0,0,0);return{setMask:function(gt){Y!==gt&&!k&&(s.colorMask(gt,gt,gt,gt),Y=gt)},setLocked:function(gt){k=gt},setClear:function(gt,_t,Ot,le,he){he===!0&&(gt*=le,_t*=le,Ot*=le),ut.set(gt,_t,Ot,le),et.equals(ut)===!1&&(s.clearColor(gt,_t,Ot,le),et.copy(ut))},reset:function(){k=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,Y=null,et=null,gt=null;return{setReversed:function(_t){if(ut!==_t){const Ot=t.get("EXT_clip_control");ut?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const le=gt;gt=null,this.setClear(le)}ut=_t},getReversed:function(){return ut},setTest:function(_t){_t?pt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(_t){Y!==_t&&!k&&(s.depthMask(_t),Y=_t)},setFunc:function(_t){if(ut&&(_t=ig[_t]),et!==_t){switch(_t){case Tr:s.depthFunc(s.NEVER);break;case Ar:s.depthFunc(s.ALWAYS);break;case Cr:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case Rr:s.depthFunc(s.EQUAL);break;case Pr:s.depthFunc(s.GEQUAL);break;case Lr:s.depthFunc(s.GREATER);break;case Dr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=_t}},setLocked:function(_t){k=_t},setClear:function(_t){gt!==_t&&(ut&&(_t=1-_t),s.clearDepth(_t),gt=_t)},reset:function(){k=!1,Y=null,et=null,gt=null,ut=!1}}}function i(){let k=!1,ut=null,Y=null,et=null,gt=null,_t=null,Ot=null,le=null,he=null;return{setTest:function(Ht){k||(Ht?pt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Ht){ut!==Ht&&!k&&(s.stencilMask(Ht),ut=Ht)},setFunc:function(Ht,jt,De){(Y!==Ht||et!==jt||gt!==De)&&(s.stencilFunc(Ht,jt,De),Y=Ht,et=jt,gt=De)},setOp:function(Ht,jt,De){(_t!==Ht||Ot!==jt||le!==De)&&(s.stencilOp(Ht,jt,De),_t=Ht,Ot=jt,le=De)},setLocked:function(Ht){k=Ht},setClear:function(Ht){he!==Ht&&(s.clearStencil(Ht),he=Ht)},reset:function(){k=!1,ut=null,Y=null,et=null,gt=null,_t=null,Ot=null,le=null,he=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],_=null,v=!1,g=null,m=null,T=null,b=null,S=null,E=null,A=null,C=new Yt(0,0,0),R=0,y=!1,M=null,U=null,W=null,G=null,z=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,B=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),H=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=B>=2);let rt=null,at={};const lt=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),Vt=new pe().fromArray(lt),Z=new pe().fromArray(K);function ct(k,ut,Y,et){const gt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(k,_t),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<Y;Ot++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(ut+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return _t}const Mt={};Mt[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),r.setFunc(Ki),Bt(!1),$t(Fo),pt(s.CULL_FACE),F(Un);function pt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Rt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ut(k,ut){return u[k]!==ut?(s.bindFramebuffer(k,ut),u[k]=ut,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function kt(k,ut){let Y=p,et=!1;if(k){Y=d.get(ut),Y===void 0&&(Y=[],d.set(ut,Y));const gt=k.textures;if(Y.length!==gt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Ot=gt.length;_t<Ot;_t++)Y[_t]=s.COLOR_ATTACHMENT0+_t;Y.length=gt.length,et=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,et=!0);et&&s.drawBuffers(Y)}function ee(k){return _!==k?(s.useProgram(k),_=k,!0):!1}const zt={[ni]:s.FUNC_ADD,[dh]:s.FUNC_SUBTRACT,[fh]:s.FUNC_REVERSE_SUBTRACT};zt[ph]=s.MIN,zt[mh]=s.MAX;const P={[gh]:s.ZERO,[Es]:s.ONE,[_h]:s.SRC_COLOR,[Er]:s.SRC_ALPHA,[bh]:s.SRC_ALPHA_SATURATE,[yh]:s.DST_COLOR,[xh]:s.DST_ALPHA,[vh]:s.ONE_MINUS_SRC_COLOR,[wr]:s.ONE_MINUS_SRC_ALPHA,[Sh]:s.ONE_MINUS_DST_COLOR,[Mh]:s.ONE_MINUS_DST_ALPHA,[Eh]:s.CONSTANT_COLOR,[wh]:s.ONE_MINUS_CONSTANT_COLOR,[Th]:s.CONSTANT_ALPHA,[Ah]:s.ONE_MINUS_CONSTANT_ALPHA};function F(k,ut,Y,et,gt,_t,Ot,le,he,Ht){if(k===Un){v===!0&&(Rt(s.BLEND),v=!1);return}if(v===!1&&(pt(s.BLEND),v=!0),k!==Mo){if(k!==g||Ht!==y){if((m!==ni||S!==ni)&&(s.blendEquation(s.FUNC_ADD),m=ni,S=ni),Ht)switch(k){case Xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.ONE,s.ONE);break;case Oo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Oo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,b=null,E=null,A=null,C.set(0,0,0),R=0,g=k,y=Ht}return}gt=gt||ut,_t=_t||Y,Ot=Ot||et,(ut!==m||gt!==S)&&(s.blendEquationSeparate(zt[ut],zt[gt]),m=ut,S=gt),(Y!==T||et!==b||_t!==E||Ot!==A)&&(s.blendFuncSeparate(P[Y],P[et],P[_t],P[Ot]),T=Y,b=et,E=_t,A=Ot),(le.equals(C)===!1||he!==R)&&(s.blendColor(le.r,le.g,le.b,he),C.copy(le),R=he),g=k,y=!1}function Kt(k,ut){k.side===Pn?Rt(s.CULL_FACE):pt(s.CULL_FACE);let Y=k.side===ze;ut&&(Y=!Y),Bt(Y),k.blending===Xi&&k.transparent===!1?F(Un):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const et=k.stencilWrite;o.setTest(et),et&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function $t(k){k!==ch?(pt(s.CULL_FACE),k!==U&&(k===Fo?s.cullFace(s.BACK):k===hh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),U=k}function wt(k){k!==W&&(H&&s.lineWidth(k),W=k)}function j(k,ut,Y){k?(pt(s.POLYGON_OFFSET_FILL),(G!==ut||z!==Y)&&(s.polygonOffset(ut,Y),G=ut,z=Y)):Rt(s.POLYGON_OFFSET_FILL)}function St(k){k?pt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function L(k){k===void 0&&(k=s.TEXTURE0+O-1),rt!==k&&(s.activeTexture(k),rt=k)}function w(k,ut,Y){Y===void 0&&(rt===null?Y=s.TEXTURE0+O-1:Y=rt);let et=at[Y];et===void 0&&(et={type:void 0,texture:void 0},at[Y]=et),(et.type!==k||et.texture!==ut)&&(rt!==Y&&(s.activeTexture(Y),rt=Y),s.bindTexture(k,ut||Mt[k]),et.type=k,et.texture=ut)}function V(){const k=at[rt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(k){Vt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Vt.copy(k))}function mt(k){Z.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function It(k,ut){let Y=c.get(ut);Y===void 0&&(Y=new WeakMap,c.set(ut,Y));let et=Y.get(k);et===void 0&&(et=s.getUniformBlockIndex(ut,k.name),Y.set(k,et))}function Nt(k,ut){const et=c.get(ut).get(k);l.get(ut)!==et&&(s.uniformBlockBinding(ut,et,k.__bindingPointIndex),l.set(ut,et))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,at={},u={},d=new WeakMap,p=[],_=null,v=!1,g=null,m=null,T=null,b=null,S=null,E=null,A=null,C=new Yt(0,0,0),R=0,y=!1,M=null,U=null,W=null,G=null,z=null,Vt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:pt,disable:Rt,bindFramebuffer:Ut,drawBuffers:kt,useProgram:ee,setBlending:F,setMaterial:Kt,setFlipSided:Bt,setCullFace:$t,setLineWidth:wt,setPolygonOffset:j,setScissorTest:St,activeTexture:L,bindTexture:w,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:ht,texImage3D:Ct,updateUBOMapping:It,uniformBlockBinding:Nt,texStorage2D:dt,texStorage3D:nt,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:it,compressedTexSubImage3D:Q,scissor:yt,viewport:mt,reset:Jt}}function Il(s,t,e,n){const i=ag(n);switch(e){case pc:return s*t;case gc:return s*t;case _c:return s*t*2;case vc:return s*t/i.components*i.byteLength;case Eo:return s*t/i.components*i.byteLength;case xc:return s*t*2/i.components*i.byteLength;case wo:return s*t*2/i.components*i.byteLength;case mc:return s*t*3/i.components*i.byteLength;case on:return s*t*4/i.components*i.byteLength;case To:return s*t*4/i.components*i.byteLength;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kr:case zr:return Math.max(s,16)*Math.max(t,8)/4;case Or:case Br:return Math.max(s,8)*Math.max(t,8)/2;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case qr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Zr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case to:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case no:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case io:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case pa:case so:case ao:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mc:case ro:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oo:case lo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(s){switch(s){case Bn:case uc:return{byteLength:1,components:1};case ws:case dc:case Fn:return{byteLength:2,components:1};case So:case bo:return{byteLength:2,components:4};case Mi:case yo:case Dn:return{byteLength:4,components:1};case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function rg(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,w){return p?new OffscreenCanvas(L,w):wa("canvas")}function v(L,w,V){let tt=1;const st=St(L);if((st.width>V||st.height>V)&&(tt=V/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(tt*st.width),At=Math.floor(tt*st.height);u===void 0&&(u=_(J,At));const it=w?_(J,At):u;return it.width=J,it.height=At,it.getContext("2d").drawImage(L,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+At+")."),it}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,w,V,tt,st=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=w;if(w===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),w===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),w===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),w===s.RGBA){const At=st?Aa:ne.getTransfer(tt);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=At===re?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function S(L,w){let V;return L?w===null||w===Mi||w===Qi?V=s.DEPTH24_STENCIL8:w===Dn?V=s.DEPTH32F_STENCIL8:w===ws&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mi||w===Qi?V=s.DEPTH_COMPONENT24:w===Dn?V=s.DEPTH_COMPONENT32F:w===ws&&(V=s.DEPTH_COMPONENT16),V}function E(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){const w=L.target;w.removeEventListener("dispose",A),R(w),w.isVideoTexture&&h.delete(w)}function C(L){const w=L.target;w.removeEventListener("dispose",C),M(w)}function R(L){const w=n.get(L);if(w.__webglInit===void 0)return;const V=L.source,tt=d.get(V);if(tt){const st=tt[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(L),Object.keys(tt).length===0&&d.delete(V)}n.remove(L)}function y(L){const w=n.get(L);s.deleteTexture(w.__webglTexture);const V=L.source,tt=d.get(V);delete tt[w.__cacheKey],r.memory.textures--}function M(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let st=0;st<w.__webglFramebuffer[tt].length;st++)s.deleteFramebuffer(w.__webglFramebuffer[tt][st]);else s.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[tt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let tt=0,st=V.length;tt<st;tt++){const J=n.get(V[tt]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(V[tt])}n.remove(L)}let U=0;function W(){U=0}function G(){const L=U;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),U+=1,L}function z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){const V=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,L,w);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function H(L,w){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function B(L,w){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function $(L,w){const V=n.get(L);if(L.version>0&&V.__version!==L.version){ct(V,L,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}const rt={[Nr]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},at={[cn]:s.NEAREST,[Lh]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[La]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},lt={[Fh]:s.NEVER,[Gh]:s.ALWAYS,[Oh]:s.LESS,[yc]:s.LEQUAL,[kh]:s.EQUAL,[Hh]:s.GEQUAL,[Bh]:s.GREATER,[zh]:s.NOTEQUAL};function K(L,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===La||w.magFilter===Ns||w.magFilter===ii||w.minFilter===rn||w.minFilter===La||w.minFilter===Ns||w.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,rt[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,rt[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,rt[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,at[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ns&&w.minFilter!==ii||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));const tt=w.source;let st=d.get(tt);st===void 0&&(st={},d.set(tt,st));const J=z(w);if(J!==L.__cacheKey){st[J]===void 0&&(st[J]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),st[J].usedTimes++;const At=st[L.__cacheKey];At!==void 0&&(st[L.__cacheKey].usedTimes--,At.usedTimes===0&&y(w)),L.__cacheKey=J,L.__webglTexture=st[J].texture}return V}function Z(L,w,V){let tt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=s.TEXTURE_3D);const st=Vt(L,w),J=w.source;e.bindTexture(tt,L.__webglTexture,s.TEXTURE0+V);const At=n.get(J);if(J.version!==At.__version||st===!0){e.activeTexture(s.TEXTURE0+V);const it=ne.getPrimaries(ne.workingColorSpace),Q=w.colorSpace===Ln?null:ne.getPrimaries(w.colorSpace),dt=w.colorSpace===Ln||it===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let nt=v(w.image,!1,i.maxTextureSize);nt=j(w,nt);const ht=a.convert(w.format,w.colorSpace),Ct=a.convert(w.type);let yt=b(w.internalFormat,ht,Ct,w.colorSpace,w.isVideoTexture);K(tt,w);let mt;const It=w.mipmaps,Nt=w.isVideoTexture!==!0,Jt=At.__version===void 0||st===!0,k=J.dataReady,ut=E(w,nt);if(w.isDepthTexture)yt=S(w.format===ts,w.type),Jt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,yt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,yt,nt.width,nt.height,0,ht,Ct,null));else if(w.isDataTexture)if(It.length>0){Nt&&Jt&&e.texStorage2D(s.TEXTURE_2D,ut,yt,It[0].width,It[0].height);for(let Y=0,et=It.length;Y<et;Y++)mt=It[Y],Nt?k&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,mt.width,mt.height,ht,Ct,mt.data):e.texImage2D(s.TEXTURE_2D,Y,yt,mt.width,mt.height,0,ht,Ct,mt.data);w.generateMipmaps=!1}else Nt?(Jt&&e.texStorage2D(s.TEXTURE_2D,ut,yt,nt.width,nt.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,ht,Ct,nt.data)):e.texImage2D(s.TEXTURE_2D,0,yt,nt.width,nt.height,0,ht,Ct,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,yt,It[0].width,It[0].height,nt.depth);for(let Y=0,et=It.length;Y<et;Y++)if(mt=It[Y],w.format!==on)if(ht!==null)if(Nt){if(k)if(w.layerUpdates.size>0){const gt=Il(mt.width,mt.height,w.format,w.type);for(const _t of w.layerUpdates){const Ot=mt.data.subarray(_t*gt/mt.data.BYTES_PER_ELEMENT,(_t+1)*gt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,_t,mt.width,mt.height,1,ht,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,mt.width,mt.height,nt.depth,ht,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,yt,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,mt.width,mt.height,nt.depth,ht,Ct,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,yt,mt.width,mt.height,nt.depth,0,ht,Ct,mt.data)}else{Nt&&Jt&&e.texStorage2D(s.TEXTURE_2D,ut,yt,It[0].width,It[0].height);for(let Y=0,et=It.length;Y<et;Y++)mt=It[Y],w.format!==on?ht!==null?Nt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,mt.width,mt.height,ht,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?k&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,mt.width,mt.height,ht,Ct,mt.data):e.texImage2D(s.TEXTURE_2D,Y,yt,mt.width,mt.height,0,ht,Ct,mt.data)}else if(w.isDataArrayTexture)if(Nt){if(Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,yt,nt.width,nt.height,nt.depth),k)if(w.layerUpdates.size>0){const Y=Il(nt.width,nt.height,w.format,w.type);for(const et of w.layerUpdates){const gt=nt.data.subarray(et*Y/nt.data.BYTES_PER_ELEMENT,(et+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,nt.width,nt.height,1,ht,Ct,gt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ct,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,yt,nt.width,nt.height,nt.depth,0,ht,Ct,nt.data);else if(w.isData3DTexture)Nt?(Jt&&e.texStorage3D(s.TEXTURE_3D,ut,yt,nt.width,nt.height,nt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ct,nt.data)):e.texImage3D(s.TEXTURE_3D,0,yt,nt.width,nt.height,nt.depth,0,ht,Ct,nt.data);else if(w.isFramebufferTexture){if(Jt)if(Nt)e.texStorage2D(s.TEXTURE_2D,ut,yt,nt.width,nt.height);else{let Y=nt.width,et=nt.height;for(let gt=0;gt<ut;gt++)e.texImage2D(s.TEXTURE_2D,gt,yt,Y,et,0,ht,Ct,null),Y>>=1,et>>=1}}else if(It.length>0){if(Nt&&Jt){const Y=St(It[0]);e.texStorage2D(s.TEXTURE_2D,ut,yt,Y.width,Y.height)}for(let Y=0,et=It.length;Y<et;Y++)mt=It[Y],Nt?k&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,ht,Ct,mt):e.texImage2D(s.TEXTURE_2D,Y,yt,ht,Ct,mt);w.generateMipmaps=!1}else if(Nt){if(Jt){const Y=St(nt);e.texStorage2D(s.TEXTURE_2D,ut,yt,Y.width,Y.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Ct,nt)}else e.texImage2D(s.TEXTURE_2D,0,yt,ht,Ct,nt);g(w)&&m(tt),At.__version=J.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ct(L,w,V){if(w.image.length!==6)return;const tt=Vt(L,w),st=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const J=n.get(st);if(st.version!==J.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);const At=ne.getPrimaries(ne.workingColorSpace),it=w.colorSpace===Ln?null:ne.getPrimaries(w.colorSpace),Q=w.colorSpace===Ln||At===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const dt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,ht=[];for(let et=0;et<6;et++)!dt&&!nt?ht[et]=v(w.image[et],!0,i.maxCubemapSize):ht[et]=nt?w.image[et].image:w.image[et],ht[et]=j(w,ht[et]);const Ct=ht[0],yt=a.convert(w.format,w.colorSpace),mt=a.convert(w.type),It=b(w.internalFormat,yt,mt,w.colorSpace),Nt=w.isVideoTexture!==!0,Jt=J.__version===void 0||tt===!0,k=st.dataReady;let ut=E(w,Ct);K(s.TEXTURE_CUBE_MAP,w);let Y;if(dt){Nt&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,It,Ct.width,Ct.height);for(let et=0;et<6;et++){Y=ht[et].mipmaps;for(let gt=0;gt<Y.length;gt++){const _t=Y[gt];w.format!==on?yt!==null?Nt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,_t.width,_t.height,yt,mt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,It,_t.width,_t.height,0,yt,mt,_t.data)}}}else{if(Y=w.mipmaps,Nt&&Jt){Y.length>0&&ut++;const et=St(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,It,et.width,et.height)}for(let et=0;et<6;et++)if(nt){Nt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ht[et].width,ht[et].height,yt,mt,ht[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,It,ht[et].width,ht[et].height,0,yt,mt,ht[et].data);for(let gt=0;gt<Y.length;gt++){const Ot=Y[gt].image[et].image;Nt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Ot.width,Ot.height,yt,mt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,It,Ot.width,Ot.height,0,yt,mt,Ot.data)}}else{Nt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt,mt,ht[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,It,yt,mt,ht[et]);for(let gt=0;gt<Y.length;gt++){const _t=Y[gt];Nt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,yt,mt,_t.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,It,yt,mt,_t.image[et])}}}g(w)&&m(s.TEXTURE_CUBE_MAP),J.__version=st.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Mt(L,w,V,tt,st,J){const At=a.convert(V.format,V.colorSpace),it=a.convert(V.type),Q=b(V.internalFormat,At,it,V.colorSpace),dt=n.get(w),nt=n.get(V);if(nt.__renderTarget=w,!dt.__hasExternalTextures){const ht=Math.max(1,w.width>>J),Ct=Math.max(1,w.height>>J);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,J,Q,ht,Ct,w.depth,0,At,it,null):e.texImage2D(st,J,Q,ht,Ct,0,At,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),$t(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,st,nt.__webglTexture,0,Bt(w)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,st,nt.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(L,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){const tt=w.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,J=S(w.stencilBuffer,st),At=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=Bt(w);$t(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,J,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,L)}else{const tt=w.textures;for(let st=0;st<tt.length;st++){const J=tt[st],At=a.convert(J.format,J.colorSpace),it=a.convert(J.type),Q=b(J.internalFormat,At,it,J.colorSpace),dt=Bt(w);V&&$t(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Q,w.width,w.height):$t(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const st=tt.__webglTexture,J=Bt(w);if(w.depthTexture.format===qi)$t(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(w.depthTexture.format===ts)$t(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ut(L){const w=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=tt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Rt(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=s.createRenderbuffer(),pt(w.__webglDepthbuffer[tt],L,!1);else{const st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pt(w.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(L,w,V){const tt=n.get(L);w!==void 0&&Mt(tt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ut(L)}function ee(L){const w=L.texture,V=n.get(L),tt=n.get(w);L.addEventListener("dispose",C);const st=L.textures,J=L.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=w.version,r.memory.textures++),J){V.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[it]=[];for(let Q=0;Q<w.mipmaps.length;Q++)V.__webglFramebuffer[it][Q]=s.createFramebuffer()}else V.__webglFramebuffer[it]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)V.__webglFramebuffer[it]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(At)for(let it=0,Q=st.length;it<Q;it++){const dt=n.get(st[it]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),r.memory.textures++)}if(L.samples>0&&$t(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let it=0;it<st.length;it++){const Q=st[it];V.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[it]);const dt=a.convert(Q.format,Q.colorSpace),nt=a.convert(Q.type),ht=b(Q.internalFormat,dt,nt,Q.colorSpace,L.isXRRenderTarget===!0),Ct=Bt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,ht,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,V.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),K(s.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Mt(V.__webglFramebuffer[it][Q],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q);else Mt(V.__webglFramebuffer[it],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);g(w)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let it=0,Q=st.length;it<Q;it++){const dt=st[it],nt=n.get(dt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),K(s.TEXTURE_2D,dt),Mt(V.__webglFramebuffer,L,dt,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,0),g(dt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,tt.__webglTexture),K(it,w),w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Mt(V.__webglFramebuffer[Q],L,w,s.COLOR_ATTACHMENT0,it,Q);else Mt(V.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,it,0);g(w)&&m(it),e.unbindTexture()}L.depthBuffer&&Ut(L)}function zt(L){const w=L.textures;for(let V=0,tt=w.length;V<tt;V++){const st=w[V];if(g(st)){const J=T(L),At=n.get(st).__webglTexture;e.bindTexture(J,At),m(J),e.unbindTexture()}}}const P=[],F=[];function Kt(L){if(L.samples>0){if($t(L)===!1){const w=L.textures,V=L.width,tt=L.height;let st=s.COLOR_BUFFER_BIT;const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(L),it=w.length>1;if(it)for(let Q=0;Q<w.length;Q++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Q=0;Q<w.length;Q++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Q]);const dt=n.get(w[Q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,V,tt,0,0,V,tt,st,s.NEAREST),l===!0&&(P.length=0,F.length=0,P.push(s.COLOR_ATTACHMENT0+Q),L.depthBuffer&&L.resolveDepthBuffer===!1&&(P.push(J),F.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,P))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let Q=0;Q<w.length;Q++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,At.__webglColorRenderbuffer[Q]);const dt=n.get(w[Q]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Bt(L){return Math.min(i.maxSamples,L.samples)}function $t(L){const w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(L){const w=r.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function j(L,w){const V=L.colorSpace,tt=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==ss&&V!==Ln&&(ne.getTransfer(V)===re?(tt!==on||st!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function St(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=kt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=$t}function og(s,t){function e(n,i=Ln){let a;const r=ne.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===So)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return s.BYTE;if(n===dc)return s.SHORT;if(n===ws)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===pc)return s.ALPHA;if(n===mc)return s.RGB;if(n===on)return s.RGBA;if(n===gc)return s.LUMINANCE;if(n===_c)return s.LUMINANCE_ALPHA;if(n===qi)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===vc)return s.RED;if(n===Eo)return s.RED_INTEGER;if(n===xc)return s.RG;if(n===wo)return s.RG_INTEGER;if(n===To)return s.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(r===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Or||n===kr||n===Br||n===zr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Or)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Br)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hr||n===Gr||n===Vr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Hr||n===Gr)return r===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Vr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wr||n===$r||n===Xr||n===qr||n===jr||n===Yr||n===Kr||n===Zr||n===Jr||n===Qr||n===to||n===eo||n===no||n===io)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Wr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$r)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qr)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===so||n===ao)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===pa)return r===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===ro||n===oo||n===lo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===pa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class lg extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class na extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cg={type:"move"};class sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new na;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ee({vertexShader:hg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends as{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null;const v=new dg,g=e.getContextAttributes();let m=null,T=null;const b=[],S=[],E=new Zt;let A=null;const C=new Ke;C.viewport=new pe;const R=new Ke;R.viewport=new pe;const y=[C,R],M=new lg;let U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=b[Z];return ct===void 0&&(ct=new sr,b[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=b[Z];return ct===void 0&&(ct=new sr,b[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=b[Z];return ct===void 0&&(ct=new sr,b[Z]=ct),ct.getHandSpace()};function G(Z){const ct=S.indexOf(Z.inputSource);if(ct===-1)return;const Mt=b[ct];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||r),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",O);for(let Z=0;Z<b.length;Z++){const ct=S[Z];ct!==null&&(S[Z]=null,b[Z].disconnect(ct))}U=null,W=null,v.reset(),t.setRenderTarget(m),p=null,d=null,u=null,i=null,T=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new hn(p.framebufferWidth,p.framebufferHeight,{format:on,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ct=null,Mt=null,pt=null;g.depth&&(pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?ts:qi,Mt=g.stencil?Qi:Mi);const Rt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:a};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Rt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new hn(d.textureWidth,d.textureHeight,{format:on,type:Bn,depthTexture:new Oc(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(Z){for(let ct=0;ct<Z.removed.length;ct++){const Mt=Z.removed[ct],pt=S.indexOf(Mt);pt>=0&&(S[pt]=null,b[pt].disconnect(Mt))}for(let ct=0;ct<Z.added.length;ct++){const Mt=Z.added[ct];let pt=S.indexOf(Mt);if(pt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=S.length){S.push(Mt),pt=Ut;break}else if(S[Ut]===null){S[Ut]=Mt,pt=Ut;break}if(pt===-1)break}const Rt=b[pt];Rt&&Rt.connect(Mt)}}const H=new X,B=new X;function $(Z,ct,Mt){H.setFromMatrixPosition(ct.matrixWorld),B.setFromMatrixPosition(Mt.matrixWorld);const pt=H.distanceTo(B),Rt=ct.projectionMatrix.elements,Ut=Mt.projectionMatrix.elements,kt=Rt[14]/(Rt[10]-1),ee=Rt[14]/(Rt[10]+1),zt=(Rt[9]+1)/Rt[5],P=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],Kt=(Ut[8]+1)/Ut[0],Bt=kt*F,$t=kt*Kt,wt=pt/(-F+Kt),j=wt*-F;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(j),Z.translateZ(wt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const St=kt+wt,L=ee+wt,w=Bt-j,V=$t+(pt-j),tt=zt*ee/L*St,st=P*ee/L*St;Z.projectionMatrix.makePerspective(w,V,tt,st,St,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ct=Z.near,Mt=Z.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(Mt=v.depthFar)),M.near=R.near=C.near=ct,M.far=R.far=C.far=Mt,(U!==M.near||W!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,W=M.far),C.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;const pt=Z.parent,Rt=M.cameras;rt(M,pt);for(let Ut=0;Ut<Rt.length;Ut++)rt(Rt[Ut],pt);Rt.length===2?$(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),at(Z,M,pt)};function at(Z,ct,Mt){Mt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let lt=null;function K(Z,ct){if(h=ct.getViewerPose(c||r),_=ct,h!==null){const Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let pt=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let Ut=0;Ut<Mt.length;Ut++){const kt=Mt[Ut];let ee=null;if(p!==null)ee=p.getViewport(kt);else{const P=u.getViewSubImage(d,kt);ee=P.viewport,Ut===0&&(t.setRenderTargetTextures(T,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(T))}let zt=y[Ut];zt===void 0&&(zt=new Ke,zt.layers.enable(Ut),zt.viewport=new pe,y[Ut]=zt),zt.matrix.fromArray(kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ee.x,ee.y,ee.width,ee.height),Ut===0&&(M.matrix.copy(zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(zt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Ut=u.getDepthInformation(Mt[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,i.renderState)}}for(let Mt=0;Mt<b.length;Mt++){const pt=S[Mt],Rt=b[Mt];pt!==null&&Rt!==void 0&&Rt.update(pt,ct,c||r)}lt&&lt(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}const Vt=new Nc;Vt.setAnimationLoop(K),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}}const ui=new zn,pg=new me;function mg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Lc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,T,b,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(a(g,m),_(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const T=t.get(m),b=T.envMap,S=T.envMapRotation;b&&(g.envMap.value=b,ui.copy(S),ui.x*=-1,ui.y*=-1,ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(ui)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const T=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gg(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const S=b.program;n.uniformBlockBinding(T,S)}function c(T,b){let S=i[T.id];S===void 0&&(_(T),S=h(T),i[T.id]=S,T.addEventListener("dispose",g));const E=b.program;n.updateUBOMapping(T,E);const A=t.render.frame;a[T.id]!==A&&(d(T),a[T.id]=A)}function h(T){const b=u();T.__bindingPointIndex=b;const S=s.createBuffer(),E=T.__size,A=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function u(){for(let T=0;T<o;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const b=i[T.id],S=T.uniforms,E=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,C=S.length;A<C;A++){const R=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,M=R.length;y<M;y++){const U=R[y];if(p(U,A,y,E)===!0){const W=U.__offset,G=Array.isArray(U.value)?U.value:[U.value];let z=0;for(let O=0;O<G.length;O++){const H=G[O],B=v(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,W+z,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,z),z+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,W,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,b,S,E){const A=T.value,C=b+"_"+S;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{const R=E[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(T){const b=T.uniforms;let S=0;const E=16;for(let C=0,R=b.length;C<R;C++){const y=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,U=y.length;M<U;M++){const W=y[M],G=Array.isArray(W.value)?W.value:[W.value];for(let z=0,O=G.length;z<O;z++){const H=G[z],B=v(H),$=S%E,rt=$%B.boundary,at=$+rt;S+=rt,at!==0&&E-at<B.storage&&(S+=E-at),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=B.storage}}}const A=S%E;return A>0&&(S+=E-A),T.__size=S,T.__cache={},this}function v(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){const b=T.target;b.removeEventListener("dispose",g);const S=r.indexOf(b.__bindingPointIndex);r.splice(S,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function m(){for(const T in i)s.deleteBuffer(i[T]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}class _g{constructor(t={}){const{canvas:e=au(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Nn,this.toneMappingExposure=1;const S=this;let E=!1,A=0,C=0,R=null,y=-1,M=null;const U=new pe,W=new pe;let G=null;const z=new Yt(0);let O=0,H=e.width,B=e.height,$=1,rt=null,at=null;const lt=new pe(0,0,H,B),K=new pe(0,0,H,B);let Vt=!1;const Z=new Uc;let ct=!1,Mt=!1;const pt=new me,Rt=new me,Ut=new X,kt=new pe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function P(){return R===null?$:1}let F=n;function Kt(f,x){return e.getContext(f,x)}try{const f={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){const x="webgl2";if(F=Kt(x,f),F===null)throw Kt(x)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(f){throw console.error("THREE.WebGLRenderer: "+f.message),f}let Bt,$t,wt,j,St,L,w,V,tt,st,J,At,it,Q,dt,nt,ht,Ct,yt,mt,It,Nt,Jt,k;function ut(){Bt=new Sp(F),Bt.init(),Nt=new og(F,Bt),$t=new gp(F,Bt,t,Nt),wt=new sg(F,Bt),$t.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),j=new wp(F),St=new Vm,L=new rg(F,Bt,wt,St,$t,Nt,j),w=new vp(S),V=new yp(S),tt=new Lu(F),Jt=new pp(F,tt),st=new bp(F,tt,j,Jt),J=new Ap(F,st,tt,j),yt=new Tp(F,$t,L),nt=new _p(St),At=new Gm(S,w,V,Bt,$t,Jt,nt),it=new mg(S,St),Q=new $m,dt=new Zm(Bt),Ct=new fp(S,w,V,wt,J,p,l),ht=new ng(S,J,$t),k=new gg(F,j,$t,wt),mt=new mp(F,Bt,j),It=new Ep(F,Bt,j),j.programs=At.programs,S.capabilities=$t,S.extensions=Bt,S.properties=St,S.renderLists=Q,S.shadowMap=ht,S.state=wt,S.info=j}ut();const Y=new fg(S,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const f=Bt.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){const f=Bt.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(f){f!==void 0&&($=f,this.setSize(H,B,!1))},this.getSize=function(f){return f.set(H,B)},this.setSize=function(f,x,I=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=f,B=x,e.width=Math.floor(f*$),e.height=Math.floor(x*$),I===!0&&(e.style.width=f+"px",e.style.height=x+"px"),this.setViewport(0,0,f,x)},this.getDrawingBufferSize=function(f){return f.set(H*$,B*$).floor()},this.setDrawingBufferSize=function(f,x,I){H=f,B=x,$=I,e.width=Math.floor(f*I),e.height=Math.floor(x*I),this.setViewport(0,0,f,x)},this.getCurrentViewport=function(f){return f.copy(U)},this.getViewport=function(f){return f.copy(lt)},this.setViewport=function(f,x,I,D){f.isVector4?lt.set(f.x,f.y,f.z,f.w):lt.set(f,x,I,D),wt.viewport(U.copy(lt).multiplyScalar($).round())},this.getScissor=function(f){return f.copy(K)},this.setScissor=function(f,x,I,D){f.isVector4?K.set(f.x,f.y,f.z,f.w):K.set(f,x,I,D),wt.scissor(W.copy(K).multiplyScalar($).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(f){wt.setScissorTest(Vt=f)},this.setOpaqueSort=function(f){rt=f},this.setTransparentSort=function(f){at=f},this.getClearColor=function(f){return f.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(f=!0,x=!0,I=!0){let D=0;if(f){let N=!1;if(R!==null){const q=R.texture.format;N=q===To||q===wo||q===Eo}if(N){const q=R.texture.type,ot=q===Bn||q===Mi||q===ws||q===Qi||q===So||q===bo,ft=Ct.getClearColor(),bt=Ct.getClearAlpha(),Pt=ft.r,Lt=ft.g,Et=ft.b;ot?(_[0]=Pt,_[1]=Lt,_[2]=Et,_[3]=bt,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=Pt,v[1]=Lt,v[2]=Et,v[3]=bt,F.clearBufferiv(F.COLOR,0,v))}else D|=F.COLOR_BUFFER_BIT}x&&(D|=F.DEPTH_BUFFER_BIT),I&&(D|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Q.dispose(),dt.dispose(),St.dispose(),w.dispose(),V.dispose(),J.dispose(),Jt.dispose(),k.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Hn),Y.removeEventListener("sessionend",Xe),ge.stop()};function et(f){f.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const f=j.autoReset,x=ht.enabled,I=ht.autoUpdate,D=ht.needsUpdate,N=ht.type;ut(),j.autoReset=f,ht.enabled=x,ht.autoUpdate=I,ht.needsUpdate=D,ht.type=N}function _t(f){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ot(f){const x=f.target;x.removeEventListener("dispose",Ot),le(x)}function le(f){he(f),St.remove(f)}function he(f){const x=St.get(f).programs;x!==void 0&&(x.forEach(function(I){At.releaseProgram(I)}),f.isShaderMaterial&&At.releaseShaderCache(f))}this.renderBufferDirect=function(f,x,I,D,N,q){x===null&&(x=ee);const ot=N.isMesh&&N.matrixWorld.determinant()<0,ft=Is(f,x,I,D,N);wt.setMaterial(D,ot);let bt=I.index,Pt=1;if(D.wireframe===!0){if(bt=st.getWireframeAttribute(I),bt===void 0)return;Pt=2}const Lt=I.drawRange,Et=I.attributes.position;let Dt=Lt.start*Pt,Gt=(Lt.start+Lt.count)*Pt;q!==null&&(Dt=Math.max(Dt,q.start*Pt),Gt=Math.min(Gt,(q.start+q.count)*Pt)),bt!==null?(Dt=Math.max(Dt,0),Gt=Math.min(Gt,bt.count)):Et!=null&&(Dt=Math.max(Dt,0),Gt=Math.min(Gt,Et.count));const Ft=Gt-Dt;if(Ft<0||Ft===1/0)return;Jt.setup(N,D,ft,I,bt);let se,Qt=mt;if(bt!==null&&(se=tt.get(bt),Qt=It,Qt.setIndex(se)),N.isMesh)D.wireframe===!0?(wt.setLineWidth(D.wireframeLinewidth*P()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(N.isLine){let Tt=D.linewidth;Tt===void 0&&(Tt=1),wt.setLineWidth(Tt*P()),N.isLineSegments?Qt.setMode(F.LINES):N.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else N.isPoints?Qt.setMode(F.POINTS):N.isSprite&&Qt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Tt=N._multiDrawStarts,ce=N._multiDrawCounts,te=N._multiDrawCount,Ie=bt?tt.get(bt).bytesPerElement:1,qe=St.get(D).currentProgram.getUniforms();for(let we=0;we<te;we++)qe.setValue(F,"_gl_DrawID",we),Qt.render(Tt[we]/Ie,ce[we])}else if(N.isInstancedMesh)Qt.renderInstances(Dt,Ft,N.count);else if(I.isInstancedBufferGeometry){const Tt=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,ce=Math.min(I.instanceCount,Tt);Qt.renderInstances(Dt,Ft,ce)}else Qt.render(Dt,Ft)};function Ht(f,x,I){f.transparent===!0&&f.side===Pn&&f.forceSinglePass===!1?(f.side=ze,f.needsUpdate=!0,_n(f,x,I),f.side=si,f.needsUpdate=!0,_n(f,x,I),f.side=Pn):_n(f,x,I)}this.compile=function(f,x,I=null){I===null&&(I=f),m=dt.get(I),m.init(x),b.push(m),I.traverseVisible(function(N){N.isLight&&N.layers.test(x.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),f!==I&&f.traverseVisible(function(N){N.isLight&&N.layers.test(x.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const D=new Set;return f.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const q=N.material;if(q)if(Array.isArray(q))for(let ot=0;ot<q.length;ot++){const ft=q[ot];Ht(ft,I,N),D.add(ft)}else Ht(q,I,N),D.add(q)}),b.pop(),m=null,D},this.compileAsync=function(f,x,I=null){const D=this.compile(f,x,I);return new Promise(N=>{function q(){if(D.forEach(function(ot){St.get(ot).currentProgram.isReady()&&D.delete(ot)}),D.size===0){N(f);return}setTimeout(q,10)}Bt.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let jt=null;function De(f){jt&&jt(f)}function Hn(){ge.stop()}function Xe(){ge.start()}const ge=new Nc;ge.setAnimationLoop(De),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(f){jt=f,Y.setAnimationLoop(f),f===null?ge.stop():ge.start()},Y.addEventListener("sessionstart",Hn),Y.addEventListener("sessionend",Xe),this.render=function(f,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(x),x=Y.getCamera()),f.isScene===!0&&f.onBeforeRender(S,f,x,R),m=dt.get(f,b.length),m.init(x),b.push(m),Rt.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),Z.setFromProjectionMatrix(Rt),Mt=this.localClippingEnabled,ct=nt.init(this.clippingPlanes,Mt),g=Q.get(f,T.length),g.init(),T.push(g),Y.enabled===!0&&Y.isPresenting===!0){const q=S.xr.getDepthSensingMesh();q!==null&&Be(q,x,-1/0,S.sortObjects)}Be(f,x,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(rt,at),zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,zt&&Ct.addToRenderList(g,f),this.info.render.frame++,ct===!0&&nt.beginShadows();const I=m.state.shadowsArray;ht.render(I,f,x),ct===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const D=g.opaque,N=g.transmissive;if(m.setupLights(),x.isArrayCamera){const q=x.cameras;if(N.length>0)for(let ot=0,ft=q.length;ot<ft;ot++){const bt=q[ot];ai(D,N,f,bt)}zt&&Ct.render(f);for(let ot=0,ft=q.length;ot<ft;ot++){const bt=q[ot];Ze(g,f,bt,bt.viewport)}}else N.length>0&&ai(D,N,f,x),zt&&Ct.render(f),Ze(g,f,x);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),f.isScene===!0&&f.onAfterRender(S,f,x),Jt.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],ct===!0&&nt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Be(f,x,I,D){if(f.visible===!1)return;if(f.layers.test(x.layers)){if(f.isGroup)I=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(x);else if(f.isLight)m.pushLight(f),f.castShadow&&m.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||Z.intersectsSprite(f)){D&&kt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Rt);const ot=J.update(f),ft=f.material;ft.visible&&g.push(f,ot,ft,I,kt.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||Z.intersectsObject(f))){const ot=J.update(f),ft=f.material;if(D&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),kt.copy(f.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),kt.copy(ot.boundingSphere.center)),kt.applyMatrix4(f.matrixWorld).applyMatrix4(Rt)),Array.isArray(ft)){const bt=ot.groups;for(let Pt=0,Lt=bt.length;Pt<Lt;Pt++){const Et=bt[Pt],Dt=ft[Et.materialIndex];Dt&&Dt.visible&&g.push(f,ot,Dt,I,kt.z,Et)}}else ft.visible&&g.push(f,ot,ft,I,kt.z,null)}}const q=f.children;for(let ot=0,ft=q.length;ot<ft;ot++)Be(q[ot],x,I,D)}function Ze(f,x,I,D){const N=f.opaque,q=f.transmissive,ot=f.transparent;m.setupLightsView(I),ct===!0&&nt.setGlobalState(S.clippingPlanes,I),D&&wt.viewport(U.copy(D)),N.length>0&&gn(N,x,I),q.length>0&&gn(q,x,I),ot.length>0&&gn(ot,x,I),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ai(f,x,I,D){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[D.id]===void 0&&(m.state.transmissionRenderTarget[D.id]=new hn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Fn:Bn,minFilter:ii,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const q=m.state.transmissionRenderTarget[D.id],ot=D.viewport||U;q.setSize(ot.z,ot.w);const ft=S.getRenderTarget();S.setRenderTarget(q),S.getClearColor(z),O=S.getClearAlpha(),O<1&&S.setClearColor(16777215,.5),S.clear(),zt&&Ct.render(I);const bt=S.toneMapping;S.toneMapping=Nn;const Pt=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),m.setupLightsView(D),ct===!0&&nt.setGlobalState(S.clippingPlanes,D),gn(f,I,D),L.updateMultisampleRenderTarget(q),L.updateRenderTargetMipmap(q),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Et=0,Dt=x.length;Et<Dt;Et++){const Gt=x[Et],Ft=Gt.object,se=Gt.geometry,Qt=Gt.material,Tt=Gt.group;if(Qt.side===Pn&&Ft.layers.test(D.layers)){const ce=Qt.side;Qt.side=ze,Qt.needsUpdate=!0,yi(Ft,I,D,se,Qt,Tt),Qt.side=ce,Qt.needsUpdate=!0,Lt=!0}}Lt===!0&&(L.updateMultisampleRenderTarget(q),L.updateRenderTargetMipmap(q))}S.setRenderTarget(ft),S.setClearColor(z,O),Pt!==void 0&&(D.viewport=Pt),S.toneMapping=bt}function gn(f,x,I){const D=x.isScene===!0?x.overrideMaterial:null;for(let N=0,q=f.length;N<q;N++){const ot=f[N],ft=ot.object,bt=ot.geometry,Pt=D===null?ot.material:D,Lt=ot.group;ft.layers.test(I.layers)&&yi(ft,x,I,bt,Pt,Lt)}}function yi(f,x,I,D,N,q){f.onBeforeRender(S,x,I,D,N,q),f.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),N.onBeforeRender(S,x,I,D,f,q),N.transparent===!0&&N.side===Pn&&N.forceSinglePass===!1?(N.side=ze,N.needsUpdate=!0,S.renderBufferDirect(I,x,D,N,f,q),N.side=si,N.needsUpdate=!0,S.renderBufferDirect(I,x,D,N,f,q),N.side=Pn):S.renderBufferDirect(I,x,D,N,f,q),f.onAfterRender(S,x,I,D,N,q)}function _n(f,x,I){x.isScene!==!0&&(x=ee);const D=St.get(f),N=m.state.lights,q=m.state.shadowsArray,ot=N.state.version,ft=At.getParameters(f,N.state,q,x,I),bt=At.getProgramCacheKey(ft);let Pt=D.programs;D.environment=f.isMeshStandardMaterial?x.environment:null,D.fog=x.fog,D.envMap=(f.isMeshStandardMaterial?V:w).get(f.envMap||D.environment),D.envMapRotation=D.environment!==null&&f.envMap===null?x.environmentRotation:f.envMapRotation,Pt===void 0&&(f.addEventListener("dispose",Ot),Pt=new Map,D.programs=Pt);let Lt=Pt.get(bt);if(Lt!==void 0){if(D.currentProgram===Lt&&D.lightsStateVersion===ot)return cs(f,ft),Lt}else ft.uniforms=At.getUniforms(f),f.onBeforeCompile(ft,S),Lt=At.acquireProgram(ft,bt),Pt.set(bt,Lt),D.uniforms=ft.uniforms;const Et=D.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Et.clippingPlanes=nt.uniform),cs(f,ft),D.needsLights=hs(f),D.lightsStateVersion=ot,D.needsLights&&(Et.ambientLightColor.value=N.state.ambient,Et.lightProbe.value=N.state.probe,Et.directionalLights.value=N.state.directional,Et.directionalLightShadows.value=N.state.directionalShadow,Et.spotLights.value=N.state.spot,Et.spotLightShadows.value=N.state.spotShadow,Et.rectAreaLights.value=N.state.rectArea,Et.ltc_1.value=N.state.rectAreaLTC1,Et.ltc_2.value=N.state.rectAreaLTC2,Et.pointLights.value=N.state.point,Et.pointLightShadows.value=N.state.pointShadow,Et.hemisphereLights.value=N.state.hemi,Et.directionalShadowMap.value=N.state.directionalShadowMap,Et.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Et.spotShadowMap.value=N.state.spotShadowMap,Et.spotLightMatrix.value=N.state.spotLightMatrix,Et.spotLightMap.value=N.state.spotLightMap,Et.pointShadowMap.value=N.state.pointShadowMap,Et.pointShadowMatrix.value=N.state.pointShadowMatrix),D.currentProgram=Lt,D.uniformsList=null,Lt}function vn(f){if(f.uniformsList===null){const x=f.currentProgram.getUniforms();f.uniformsList=ma.seqWithValue(x.seq,f.uniforms)}return f.uniformsList}function cs(f,x){const I=St.get(f);I.outputColorSpace=x.outputColorSpace,I.batching=x.batching,I.batchingColor=x.batchingColor,I.instancing=x.instancing,I.instancingColor=x.instancingColor,I.instancingMorph=x.instancingMorph,I.skinning=x.skinning,I.morphTargets=x.morphTargets,I.morphNormals=x.morphNormals,I.morphColors=x.morphColors,I.morphTargetsCount=x.morphTargetsCount,I.numClippingPlanes=x.numClippingPlanes,I.numIntersection=x.numClipIntersection,I.vertexAlphas=x.vertexAlphas,I.vertexTangents=x.vertexTangents,I.toneMapping=x.toneMapping}function Is(f,x,I,D,N){x.isScene!==!0&&(x=ee),L.resetTextureUnits();const q=x.fog,ot=D.isMeshStandardMaterial?x.environment:null,ft=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ss,bt=(D.isMeshStandardMaterial?V:w).get(D.envMap||ot),Pt=D.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Lt=!!I.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Et=!!I.morphAttributes.position,Dt=!!I.morphAttributes.normal,Gt=!!I.morphAttributes.color;let Ft=Nn;D.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=S.toneMapping);const se=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Qt=se!==void 0?se.length:0,Tt=St.get(D),ce=m.state.lights;if(ct===!0&&(Mt===!0||f!==M)){const Te=f===M&&D.id===y;nt.setState(D,f,Te)}let te=!1;D.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ce.state.version||Tt.outputColorSpace!==ft||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==bt||D.fog===!0&&Tt.fog!==q||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Pt||Tt.vertexTangents!==Lt||Tt.morphTargets!==Et||Tt.morphNormals!==Dt||Tt.morphColors!==Gt||Tt.toneMapping!==Ft||Tt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Tt.__version=D.version);let Ie=Tt.currentProgram;te===!0&&(Ie=_n(D,x,N));let qe=!1,we=!1,xn=!1;const ae=Ie.getUniforms(),Ve=Tt.uniforms;if(wt.useProgram(Ie.program)&&(qe=!0,we=!0,xn=!0),D.id!==y&&(y=D.id,we=!0),qe||M!==f){wt.buffers.depth.getReversed()?(pt.copy(f.projectionMatrix),ou(pt),lu(pt),ae.setValue(F,"projectionMatrix",pt)):ae.setValue(F,"projectionMatrix",f.projectionMatrix),ae.setValue(F,"viewMatrix",f.matrixWorldInverse);const de=ae.map.cameraPosition;de!==void 0&&de.setValue(F,Ut.setFromMatrixPosition(f.matrixWorld)),$t.logarithmicDepthBuffer&&ae.setValue(F,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&ae.setValue(F,"isOrthographic",f.isOrthographicCamera===!0),M!==f&&(M=f,we=!0,xn=!0)}if(N.isSkinnedMesh){ae.setOptional(F,N,"bindMatrix"),ae.setOptional(F,N,"bindMatrixInverse");const Te=N.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ae.setValue(F,"boneTexture",Te.boneTexture,L))}N.isBatchedMesh&&(ae.setOptional(F,N,"batchingTexture"),ae.setValue(F,"batchingTexture",N._matricesTexture,L),ae.setOptional(F,N,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",N._indirectTexture,L),ae.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ae.setValue(F,"batchingColorTexture",N._colorsTexture,L));const Gn=I.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&yt.update(N,I,Ie),(we||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,ae.setValue(F,"receiveShadow",N.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(Ve.envMap.value=bt,Ve.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&x.environment!==null&&(Ve.envMapIntensity.value=x.environmentIntensity),we&&(ae.setValue(F,"toneMappingExposure",S.toneMappingExposure),Tt.needsLights&&Us(Ve,xn),q&&D.fog===!0&&it.refreshFogUniforms(Ve,q),it.refreshMaterialUniforms(Ve,D,$,B,m.state.transmissionRenderTarget[f.id]),ma.upload(F,vn(Tt),Ve,L)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(ma.upload(F,vn(Tt),Ve,L),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&ae.setValue(F,"center",N.center),ae.setValue(F,"modelViewMatrix",N.modelViewMatrix),ae.setValue(F,"normalMatrix",N.normalMatrix),ae.setValue(F,"modelMatrix",N.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){const Te=D.uniformsGroups;for(let de=0,Ae=Te.length;de<Ae;de++){const Uo=Te[de];k.update(Uo,Ie),k.bind(Uo,Ie)}}return Ie}function Us(f,x){f.ambientLightColor.needsUpdate=x,f.lightProbe.needsUpdate=x,f.directionalLights.needsUpdate=x,f.directionalLightShadows.needsUpdate=x,f.pointLights.needsUpdate=x,f.pointLightShadows.needsUpdate=x,f.spotLights.needsUpdate=x,f.spotLightShadows.needsUpdate=x,f.rectAreaLights.needsUpdate=x,f.hemisphereLights.needsUpdate=x}function hs(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(f,x,I){St.get(f.texture).__webglTexture=x,St.get(f.depthTexture).__webglTexture=I;const D=St.get(f);D.__hasExternalTextures=!0,D.__autoAllocateDepthBuffer=I===void 0,D.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),D.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(f,x){const I=St.get(f);I.__webglFramebuffer=x,I.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(f,x=0,I=0){R=f,A=x,C=I;let D=!0,N=null,q=!1,ot=!1;if(f){const bt=St.get(f);if(bt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),D=!1;else if(bt.__webglFramebuffer===void 0)L.setupRenderTarget(f);else if(bt.__hasExternalTextures)L.rebindTextures(f,St.get(f.texture).__webglTexture,St.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){const Et=f.depthTexture;if(bt.__boundDepthTexture!==Et){if(Et!==null&&St.has(Et)&&(f.width!==Et.image.width||f.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(f)}}const Pt=f.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ot=!0);const Lt=St.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Lt[x])?N=Lt[x][I]:N=Lt[x],q=!0):f.samples>0&&L.useMultisampledRTT(f)===!1?N=St.get(f).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[I]:N=Lt,U.copy(f.viewport),W.copy(f.scissor),G=f.scissorTest}else U.copy(lt).multiplyScalar($).floor(),W.copy(K).multiplyScalar($).floor(),G=Vt;if(wt.bindFramebuffer(F.FRAMEBUFFER,N)&&D&&wt.drawBuffers(f,N),wt.viewport(U),wt.scissor(W),wt.setScissorTest(G),q){const bt=St.get(f.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+x,bt.__webglTexture,I)}else if(ot){const bt=St.get(f.texture),Pt=x||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,I||0,Pt)}y=-1},this.readRenderTargetPixels=function(f,x,I,D,N,q,ot){if(!(f&&f.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=St.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){wt.bindFramebuffer(F.FRAMEBUFFER,ft);try{const bt=f.texture,Pt=bt.format,Lt=bt.type;if(!$t.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=f.width-D&&I>=0&&I<=f.height-N&&F.readPixels(x,I,D,N,Nt.convert(Pt),Nt.convert(Lt),q)}finally{const bt=R!==null?St.get(R).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(f,x,I,D,N,q,ot){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=St.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){const bt=f.texture,Pt=bt.format,Lt=bt.type;if(!$t.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=f.width-D&&I>=0&&I<=f.height-N){wt.bindFramebuffer(F.FRAMEBUFFER,ft);const Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,q.byteLength,F.STREAM_READ),F.readPixels(x,I,D,N,Nt.convert(Pt),Nt.convert(Lt),0);const Dt=R!==null?St.get(R).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Dt);const Gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ru(F,Gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,q),F.deleteBuffer(Et),F.deleteSync(Gt),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(f,x=null,I=0){f.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,f=arguments[1]);const D=Math.pow(2,-I),N=Math.floor(f.image.width*D),q=Math.floor(f.image.height*D),ot=x!==null?x.x:0,ft=x!==null?x.y:0;L.setTexture2D(f,0),F.copyTexSubImage2D(F.TEXTURE_2D,I,0,0,ot,ft,N,q),wt.unbindTexture()},this.copyTextureToTexture=function(f,x,I=null,D=null,N=0){f.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),D=arguments[0]||null,f=arguments[1],x=arguments[2],N=arguments[3]||0,I=null);let q,ot,ft,bt,Pt,Lt,Et,Dt,Gt;const Ft=f.isCompressedTexture?f.mipmaps[N]:f.image;I!==null?(q=I.max.x-I.min.x,ot=I.max.y-I.min.y,ft=I.isBox3?I.max.z-I.min.z:1,bt=I.min.x,Pt=I.min.y,Lt=I.isBox3?I.min.z:0):(q=Ft.width,ot=Ft.height,ft=Ft.depth||1,bt=0,Pt=0,Lt=0),D!==null?(Et=D.x,Dt=D.y,Gt=D.z):(Et=0,Dt=0,Gt=0);const se=Nt.convert(x.format),Qt=Nt.convert(x.type);let Tt;x.isData3DTexture?(L.setTexture3D(x,0),Tt=F.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(L.setTexture2DArray(x,0),Tt=F.TEXTURE_2D_ARRAY):(L.setTexture2D(x,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,x.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,x.unpackAlignment);const ce=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ie=F.getParameter(F.UNPACK_SKIP_PIXELS),qe=F.getParameter(F.UNPACK_SKIP_ROWS),we=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,bt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt);const xn=f.isDataArrayTexture||f.isData3DTexture,ae=x.isDataArrayTexture||x.isData3DTexture;if(f.isRenderTargetTexture||f.isDepthTexture){const Ve=St.get(f),Gn=St.get(x),Te=St.get(Ve.__renderTarget),de=St.get(Gn.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Te.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ae=0;Ae<ft;Ae++)xn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(f).__webglTexture,N,Lt+Ae),f.isDepthTexture?(ae&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(x).__webglTexture,N,Gt+Ae),F.blitFramebuffer(bt,Pt,q,ot,Et,Dt,q,ot,F.DEPTH_BUFFER_BIT,F.NEAREST)):ae?F.copyTexSubImage3D(Tt,N,Et,Dt,Gt+Ae,bt,Pt,q,ot):F.copyTexSubImage2D(Tt,N,Et,Dt,Gt+Ae,bt,Pt,q,ot);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ae?f.isDataTexture||f.isData3DTexture?F.texSubImage3D(Tt,N,Et,Dt,Gt,q,ot,ft,se,Qt,Ft.data):x.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,N,Et,Dt,Gt,q,ot,ft,se,Ft.data):F.texSubImage3D(Tt,N,Et,Dt,Gt,q,ot,ft,se,Qt,Ft):f.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Et,Dt,q,ot,se,Qt,Ft.data):f.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Et,Dt,Ft.width,Ft.height,se,Ft.data):F.texSubImage2D(F.TEXTURE_2D,N,Et,Dt,q,ot,se,Qt,Ft);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ie),F.pixelStorei(F.UNPACK_SKIP_ROWS,qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,we),N===0&&x.generateMipmaps&&F.generateMipmap(Tt),wt.unbindTexture()},this.copyTextureToTexture3D=function(f,x,I=null,D=null,N=0){return f.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),I=arguments[0]||null,D=arguments[1]||null,f=arguments[2],x=arguments[3],N=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(f,x,I,D,N)},this.initRenderTarget=function(f){St.get(f).__webglFramebuffer===void 0&&L.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?L.setTextureCube(f,0):f.isData3DTexture?L.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?L.setTexture2DArray(f,0):L.setTexture2D(f,0),wt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,wt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class vg extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ar extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class xg extends Ps{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ul=new me,ho=new Tc,ia=new Ca,sa=new X;class Mg extends He{constructor(t=new un,e=new xg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=a,t.ray.intersectsSphere(ia)===!1)return;Ul.copy(i).invert(),ho.copy(t.ray).applyMatrix4(Ul);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let _=d,v=p;_<v;_++){const g=c.getX(_);sa.fromBufferAttribute(u,g),Nl(sa,g,l,i,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let _=d,v=p;_<v;_++)sa.fromBufferAttribute(u,_),Nl(sa,_,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Nl(s,t,e,n,i,a,r){const o=ho.distanceSqToPoint(s);if(o<e){const l=new X;ho.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class yg extends ke{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sg extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class bg extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Gc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);const uo={serif:{family:'"Cormorant Garamond", "Bodoni Moda", "Bodoni 72", Georgia, serif',weight:500,em:.72},mono:{family:'"IBM Plex Mono", "JetBrains Mono", Consolas, monospace',weight:400,em:.56},brand:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:500,em:.56},brandText:{family:'"Roboto", "Helvetica Neue", Arial, sans-serif',weight:400,em:.62},bold:{family:'"Marca FLAT", "Geist Mono", "IBM Plex Mono", Consolas, monospace',weight:700,em:.56}},fo=".,:;!*+=%$&08QgZS2a@#",Eg=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúüñÁÉÍÓÚÜÑçÇàèìòù0123456789.,;:¡!¿?«»"'()-—–…·|/*`;class wg{constructor(t,{size:e=2048,cell:n=96}={}){this.size=e,this.cell=n,this.cols=Math.floor(e/n),this.rows=this.cols,this.capacity=this.cols*this.rows,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=e,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.ctx.clearRect(0,0,e,e),this.map=new Map,this.advance=new Float32Array(this.capacity),this.ink=new Float32Array(this.capacity),this.kindOf=[],this.charOf=[],this.next=0,this.dirty=!1,this.texture=new yg(this.canvas),this.texture.generateMipmaps=!0,this.texture.minFilter=ii,this.texture.magFilter=rn,this.texture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.texture.colorSpace=Ln;for(const i of["serif","mono"])for(const a of Eg)this.slot(a,i);for(const i of fo)this.slot(i,"mono");this.fallback={serif:this.slot("·","serif"),mono:this.slot("·","mono")},this.flush()}slot(t,e="serif"){const n=e+t,i=this.map.get(n);if(i!==void 0)return i;if(this.next>=this.capacity)return this.fallback?this.fallback[e]??this.fallback.mono:0;const a=this.next++;return this.kindOf[a]=e,this.charOf[a]=t,this._draw(a,t,e),this.map.set(n,a),this.dirty=!0,a}_draw(t,e,n){const{ctx:i,cell:a}=this,r=uo[n],o=Math.round(a*r.em),l=t%this.cols*a,c=Math.floor(t/this.cols)*a;i.save(),i.clearRect(l,c,a,a),i.beginPath(),i.rect(l+1,c+1,a-2,a-2),i.clip(),i.font=`${r.weight} ${o}px ${r.family}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillStyle="#ffffff",i.fillText(e,l+a/2,c+a*.7),i.restore();const h=i.getImageData(l,c,a,a).data;let u=0;for(let d=3;d<h.length;d+=4)u+=h[d];this.ink[t]=u/(255*a*a),i.font=`${r.weight} ${o}px ${r.family}`,this.advance[t]=Math.max(.18,i.measureText(e).width/a)}async setBrandFont(t){if(!t)return!1;try{const e=new FontFace("Marca FLAT",`url(${t})`);await e.load(),document.fonts.add(e);for(let n=0;n<this.next;n++)(this.kindOf[n]==="brand"||this.kindOf[n]==="bold")&&this._draw(n,this.charOf[n],this.kindOf[n]);return this.dirty=!0,!0}catch(e){return console.warn("[atlas] no pude cargar la tipografía de marca",e),!1}}adv(t){return this.advance[t]}flush(){this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1)}}async function Tg(){if(!document.fonts)return;const s=[`${uo.serif.weight} 64px "Cormorant Garamond"`,`${uo.mono.weight} 64px "IBM Plex Mono"`,'500 64px "Geist Mono"','700 64px "Geist Mono"','400 64px "Roboto"'];try{await Promise.race([Promise.all(s.map(t=>document.fonts.load(t,"AaÁñ¿"))),new Promise(t=>setTimeout(t,4e3))])}catch(t){console.warn("[atlas] fuentes no cargadas, uso las del sistema",t)}}const Ag=`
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
`,Cg=`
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
`,Rg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.055},uAberration:{value:.0022},uGlitch:{value:0},uGlitchSeed:{value:0},uResolution:{value:null}},vertexShader:`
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
  `},vt=512,Vc="http://www.w3.org/2000/svg",Pg=/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/;let wn=null;function Lg(){return wn||(wn=document.createElementNS(Vc,"svg"),wn.setAttribute("width","512"),wn.setAttribute("height","512"),wn.setAttribute("viewBox","0 0 512 512"),Object.assign(wn.style,{position:"fixed",left:"-10000px",top:"0",visibility:"hidden",pointerEvents:"none"}),document.body.appendChild(wn),wn)}function Dg(s){if(typeof s!="string")return!1;const t=s.trim();return t.length<6||t.length>12e3||!Pg.test(t)||!/^[Mm]/.test(t)?!1:(t.match(/-?\d*\.?\d+(?:[eE][-+]?\d+)?/g)||[]).length>=4}function Ol(s,t,e,n){let i=Float32Array.from(s),a=new Float32Array(i.length);const r=1/(2*e+1);for(let o=0;o<n;o++){for(let l=0;l<t;l++){const c=l*t;let h=0;for(let u=-e;u<=e;u++)h+=i[c+Math.min(t-1,Math.max(0,u))];for(let u=0;u<t;u++)a[c+u]=h*r,h+=i[c+Math.min(t-1,u+e+1)]-i[c+Math.max(0,u-e)]}for(let l=0;l<t;l++){let c=0;for(let h=-e;h<=e;h++)c+=a[Math.min(t-1,Math.max(0,h))*t+l];for(let h=0;h<t;h++)i[h*t+l]=c*r,c+=a[Math.min(t-1,h+e+1)*t+l]-a[Math.max(0,h-e)*t+l]}}return i}let rr=null;function Wc(){return rr||(rr=typeof OffscreenCanvas<"u"?new OffscreenCanvas(vt,vt):Object.assign(document.createElement("canvas"),{width:vt,height:vt})),rr}function aa(s,{interiorTarget:t=5e3}={}){const e=(s||[]).filter(a=>a&&Dg(a.d)).slice(0,24);if(!e.length)return null;const n=Lg(),i=e.map(a=>{const r=document.createElementNS(Vc,"path");return r.setAttribute("d",a.d.trim()),n.appendChild(r),r});try{let a=1/0,r=1/0,o=-1/0,l=-1/0;i.forEach((E,A)=>{let C;try{C=E.getBBox()}catch{return}if(!C||!isFinite(C.x)||!isFinite(C.width))return;const R=e[A].op==="stroke"?(e[A].width||12)/2:0;a=Math.min(a,C.x-R),r=Math.min(r,C.y-R),o=Math.max(o,C.x+C.width+R),l=Math.max(l,C.y+C.height+R)});const c=o-a,h=l-r;if(!isFinite(c)||!isFinite(h)||Math.max(c,h)<1)return null;const u=vt*.9/Math.max(c,h),d=vt/2-(a+c/2)*u,p=vt/2-(r+h/2)*u,v=Wc().getContext("2d",{willReadFrequently:!0});v.setTransform(1,0,0,1,0,0),v.globalCompositeOperation="source-over",v.clearRect(0,0,vt,vt),v.setTransform(u,0,0,u,d,p),v.fillStyle="#fff",v.strokeStyle="#fff",v.lineCap="round",v.lineJoin="round";for(const E of e){let A;try{A=new Path2D(E.d)}catch{continue}const C=E.op||"fill";v.globalCompositeOperation=C==="cut"?"destination-out":"source-over",C==="stroke"?(v.lineWidth=E.width||12,v.stroke(A)):v.fill(A,"nonzero")}v.globalCompositeOperation="source-over",v.setTransform(1,0,0,1,0,0);const g=v.getImageData(0,0,vt,vt).data,m=new Float32Array(vt*vt);for(let E=0;E<m.length;E++)m[E]=g[E*4+3]/255;const T=[];let S=9e3;for(const E of i){let A=0;try{A=E.getTotalLength()}catch{continue}if(!(A>0)||S<=0)continue;const C=Math.max(2,Math.min(S,Math.ceil(A*u/1.5)));S-=C;let R=[],y=[],M=NaN,U=NaN;const W=()=>{R.length>=4&&T.push(Ig(R,y)),R=[],y=[]};for(let G=0;G<=C;G++){const z=E.getPointAtLength(G/C*A),O=z.x*u+d,H=z.y*u+p;R.length&&Math.hypot(O-M,H-U)>7&&W(),R.push(O),y.push(H),M=O,U=H}W()}return Po(m,{interiorTarget:t,polylines:T})}finally{i.forEach(a=>a.remove())}}function Ig(s,t){const e=s.length,n=new Float32Array(e);for(let i=1;i<e;i++)n[i]=n[i-1]+Math.hypot(s[i]-s[i-1],t[i]-t[i-1]);return{xs:Float32Array.from(s),ys:Float32Array.from(t),cum:n,length:n[e-1]}}function Ug(s,t,e=0){const{xs:n,ys:i,cum:a}=s;let r=Math.max(0,Math.min(e,a.length-2));for(;r<a.length-2&&a[r+1]<t;)r++;for(;r>0&&a[r]>t;)r--;const o=a[r+1]-a[r]||1,l=Math.min(1,Math.max(0,(t-a[r])/o)),c=n[r]+(n[r+1]-n[r])*l,h=i[r]+(i[r+1]-i[r])*l,u=Math.max(0,r-3),d=Math.min(a.length-1,r+4);return{x:c,y:h,tx:n[d]-n[u],ty:i[d]-i[u],index:r}}function Po(s,{interiorTarget:t=5e3,polylines:e=[]}={}){const n=vt*vt;let i=0,a=0,r=0;for(let E=0;E<n;E++)s[E]>.5&&(i++,a+=E%vt,r+=E/vt|0);const o=i/n;if(o<.01||o>.88)return null;const l=Ol(s,vt,2,2),c=Ol(s,vt,11,3),h=[-.48,-.62,.62],u=new Float32Array(n);for(let E=1;E<vt-1;E++)for(let A=1;A<vt-1;A++){const C=E*vt+A;if(s[C]<.5)continue;const R=(c[C+1]-c[C-1])*9,y=(c[C+vt]-c[C-vt])*9,M=1/Math.hypot(R,y,1),U=Math.max(0,(-R*h[0]-y*h[1]+h[2])*M);u[C]=Math.min(1,.12+.5*c[C]*c[C]+.6*Math.pow(U,1.4))}const d=Math.min(18,Math.max(3.2,Math.sqrt(i/Math.max(200,t)))),p=[];let _=0;for(let E=d/2;E<vt;E+=d*.866,_++){const A=_%2?d/2:0;for(let C=A+d/2;C<vt;C+=d){const R=C+(Math.random()-.5)*d*.22,y=E+(Math.random()-.5)*d*.22,M=R|0,U=y|0;if(M<0||U<0||M>=vt||U>=vt)continue;const W=U*vt+M;l[W]>.9&&p.push(R,y,u[W])}}const v=new Int16Array(vt).fill(-1);for(let E=0;E<vt;E++)for(let A=0;A<vt;A++)if(s[A*vt+E]>.5){v[E]=A;break}const g=[];if(!e.length)for(let E=1;E<vt-1;E++)for(let A=1;A<vt-1;A++){const C=E*vt+A;if(s[C]<.5||s[C-1]>=.5&&s[C+1]>=.5&&s[C-vt]>=.5&&s[C+vt]>=.5)continue;const R=l[C+1]-l[C-1],y=l[C+vt]-l[C-vt];g.push(A,E,y,-R)}let m=vt,T=vt,b=0,S=0;for(let E=0;E<vt;E++)for(let A=0;A<vt;A++)s[E*vt+A]>.5&&(A<m&&(m=A),A>b&&(b=A),E<T&&(T=E),E>S&&(S=E));return{res:vt,coverage:o,spacing:d,interior:Float32Array.from(p),polylines:e,edges:Float32Array.from(g),mask:s,lum:u,top:v,centroid:{x:a/i,y:r/i},bbox:{x:m,y:T,w:Math.max(1,b-m),h:Math.max(1,S-T)}}}function $c(){const t=Wc().getContext("2d",{willReadFrequently:!0});return t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.clearRect(0,0,vt,vt),t}function Ng(s,{interiorTarget:t=4e3,font:e='"Cormorant Garamond", Georgia, serif',weight:n=500,aspect:i=0}={}){let a=String(s||"").split(/\n|\s[-–—]\s/).map(_=>_.trim()).filter(Boolean);if(!a.length)return null;const r=$c(),o=200;if(r.font=`${n} ${o}px ${e}`,i>0&&a.some(_=>_.includes(" "))){const _=(b,S)=>{const E=b.split(/\s+/),A=r.measureText(b).width,C=[];let R="";for(const y of E){const M=R?`${R} ${y}`:y;R&&r.measureText(M).width>A/S&&C.length<S-1?(C.push(R),R=y):R=M}return C.push(R),C},v=a.map(b=>[1,2,3].filter(S=>S<=b.split(/\s+/).length).map(S=>_(b,S)));let g=a,m=0;const T=(b,S)=>{if(b===v.length){const E=Math.max(...S.map(C=>r.measureText(C).width)),A=Math.min(.74/(S.length*1.02*o),.84*i/E);A>m*1.05&&(m=A,g=S);return}for(const E of v[b])T(b+1,S.concat(E))};T(0,[]),a=g}const l=Math.max(...a.map(_=>r.measureText(_).width)),c=1.02,h=Math.min(vt*.92*o/l,vt*.86/(a.length*c));r.font=`${n} ${h}px ${e}`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=r.strokeStyle="#fff",r.lineJoin="round",r.lineWidth=h*.07;const u=vt/2-(a.length-1)*h*c/2;a.forEach((_,v)=>{r.fillText(_,vt/2,u+v*h*c),r.strokeText(_,vt/2,u+v*h*c)});const d=r.getImageData(0,0,vt,vt).data,p=new Float32Array(vt*vt);for(let _=0;_<p.length;_++)p[_]=d[_*4+3]/255;return Po(p,{interiorTarget:t})}function kl(s,{interiorTarget:t=4e3}={}){const e=s.naturalWidth||s.width,n=s.naturalHeight||s.height;if(!e||!n)return null;const i=$c(),a=vt*.92/Math.max(e,n);i.drawImage(s,(vt-e*a)/2,(vt-n*a)/2,e*a,n*a);const r=i.getImageData(0,0,vt,vt).data,o=new Float32Array(vt*vt),l=Math.ceil((vt-e*a)/2)+1,c=Math.ceil((vt-n*a)/2)+1,h=Math.floor((vt+e*a)/2)-2,u=Math.floor((vt+n*a)/2)-2,d=[[l,c],[h,c],[l,u],[h,u]].map(([_,v])=>(v*vt+_)*4);if(d.some(_=>r[_+3]<128))for(let _=0;_<o.length;_++)o[_]=r[_*4+3]/255;else{const _=[0,1,2].map(v=>d.reduce((g,m)=>g+r[m+v],0)/4);for(let v=0;v<vt;v++)for(let g=0;g<vt;g++){const m=v*vt+g;if(g<l||g>h||v<c||v>u)continue;const T=m*4,b=Math.hypot(r[T]-_[0],r[T+1]-_[1],r[T+2]-_[2]);o[m]=Math.min(1,Math.max(0,(b-28)/60))}}return Po(o,{interiorTarget:t})}const Pe=0,ms=1,Yn=2,di=3,ve=4,Tn=5,or=9,ns=["lluvia_text_rain","enjambre_lozano","vortice_sandison","dispersion_ceniza"],Kn=0,lr=1,Oi=2,ki=3,gs=240,Zn=90,ga=Math.PI*2,cr=s=>s-Math.floor(s),Xt=(s,t,e)=>s<t?t:s>e?e:s,ra=(s,t)=>{let e=(s-t)%ga;return e>Math.PI?e-=ga:e<-Math.PI&&(e+=ga),e},oa=new Set("la el los las lo y o u e de del en se un una unos unas al que por con sin su sus mi mis tu tus a es no ni le les me te nos ya muy mas pero como para cuando donde entre sobre hasta desde este esta eso esa ese aqui alli hay fue era son".split(" ")),dn=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zñ0-9]/g,""),hr={x:0,y:0};function ur(s,t,e,n){const i=s*n,a=t*n,r=i+e*.31,o=a*1.3-e*.23,l=Math.sin(r),c=Math.cos(r),h=Math.sin(o),u=Math.cos(o),d=Math.cos(i*2.1+a*1.7+e*.47),p=Math.sin(i*4.3-a*3.9-e*.61),_=c*u+1.05*d-1.075*p,v=-1.3*l*h+.85*d+.975*p;return hr.x=v*.5,hr.y=-_*.5,hr}class Fg{constructor({atlas:t,count:e=12e3,aspect:n=16/9,worldH:i=1e3,idleText:a=""}){this.atlas=t,this.N=e,this.H=i,this.W=i*n,this.time=0;const r=e,o=()=>new Float32Array(r);this.px=o(),this.py=o(),this.pz=o(),this.vx=o(),this.vy=o(),this.vz=o(),this.rot=o(),this.size=o(),this.sizeT=o(),this.alpha=o(),this.alphaT=o(),this.slot=o(),this.tint=o(),this.accent=o(),this.birth=o(),this.seed=o(),this.seed2=o(),this.level=o(),this.tx=o(),this.ty=o(),this.tz=o(),this.trot=o(),this.tsize=o(),this.talpha=o(),this.delay=o(),this.life=o(),this.pslot=o().fill(-1),this.ptint=o(),this.paccent=o(),this.grp=o(),this.rest=o(),this.restY=o(),this.restH=o(),this.restCol=new Int16Array(r),this.state=new Uint8Array(r),this.corpus=(a||"la voz escribe en la oscuridad").trim(),this.corpusChars=0,this.cursorC=0,this.keywords=new Set,this.accentUse=0,this.phys={modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.35,densidad:.6},this.modeW=new Float32Array([1,0,0,0]),this.modeTarget=Kn,this.transitionBoost=0,this.floorBase=new Float32Array(gs),this.accum=new Float32Array(gs),this.restingActive=!1,this.shelf=null,this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.rms=0,this.freq=0,this.speaking=!1,this.speakingUntil=0,this.line=null,this.allocCursor=1,this.depth=220,this.onFigure=null,this.onRelease=null,this.cursorEnabled=!0,this.sceneDensity=1,this.title=null,this.words=[],this.wordRects=[],this.wordBufs=new Map,this.wallMode=!0,this.wordsToBackdrop=!1,this.brandAll=!1,this.brandUpper=!1,this.wallRows=34,this.wallUpper=!0,this.wall=null,this.wordSeen=new Set,this.backdrop=null,this.backdropOn=!1,this.backdropHoles=[],this.shape=null,this.bdFill=null,this.bdRows=40,this.edgeAccent=!0,this.wallFx=!1,this.bigWords=[],this.titleFade=null,this.artistWall=!1,this.artistCross=!1,this.sparseMax=12,this.sparseCfg={lineas:"figura",vida:13,tamanos:"media",aparecen:100},this.sparseSent=0,this.gainFondo=1,this.gainPalabras=1,this.gainCosas=1,this.reservedFrac=[],this.sparseKeep=0,this.flowMode=null,this.flow=[],this.sparsePara=0,this.backdropOnlyShape=!1,this.fxVer=0,this.fxNext=0,this.breaking=[],this.wmask=null,this.maskNext=0,this.flowLead=0,this.sparseMode=!1,this.sparse=[],this.sparseFig=null,this.glitchMoves=!0,this.ambientRain=!0,this.gph=new Int32Array(r).fill(-1),this.keepFall=new Uint8Array(r),this.cellOf=new Int32Array(r),this.onTransition=null,this.idleText=(a||"la voz escribe en la oscuridad").trim(),this._buildMesh(),this._seedParticles(),this.resize(n,i)}_buildMesh(){const t=this.N,e=new Ds(1,1),n=new bg;n.index=e.index,n.setAttribute("position",e.getAttribute("position")),n.setAttribute("uv",e.getAttribute("uv")),this.posRot=new Float32Array(t*4),this.data=new Float32Array(t*4),this.meta=new Float32Array(t*4),this.aPosRot=new ar(this.posRot,4).setUsage(ji),this.aData=new ar(this.data,4).setUsage(ji),this.aMeta=new ar(this.meta,4).setUsage(ji),n.setAttribute("iPosRot",this.aPosRot),n.setAttribute("iData",this.aData),n.setAttribute("iMeta",this.aMeta),n.instanceCount=t,this.uniforms={uAtlas:{value:this.atlas.texture},uCols:{value:this.atlas.cols},uRows:{value:this.atlas.rows},uCell:{value:this.atlas.cell/this.atlas.size},uTime:{value:0},uRms:{value:0},uFreq:{value:0},uFreshness:{value:.85},uGlitch:{value:0},uGlitchSeed:{value:0},uSlots:{value:1},uGlobalAlpha:{value:1},uBase:{value:new Yt("#F4F1EA")},uSecond:{value:new Yt("#8C8984")},uAccent:{value:new Yt("#C9C4BA")}},this.paletteTarget={base:this.uniforms.uBase.value.clone(),second:this.uniforms.uSecond.value.clone(),accent:this.uniforms.uAccent.value.clone()};const i=new Ee({uniforms:this.uniforms,vertexShader:Ag,fragmentShader:Cg,transparent:!0,depthWrite:!1,depthTest:!1,blending:Mo,blendEquation:ni,blendSrc:Es,blendDst:Es});this.mesh=new ln(n,i),this.mesh.frustumCulled=!1,this.metaDirty=!0}_seedParticles(){for(let t=0;t<this.N;t++){const e=Math.random();this.seed[t]=e,this.seed2[t]=Math.random(),this.px[t]=(Math.random()-.5)*this.W,this.py[t]=(Math.random()-.5)*this.H,this.pz[t]=(e-.5)*260,this.size[t]=this.sizeT[t]=this._ambientSize(t),this.birth[t]=-100,this.state[t]=Pe,this.life[t]=Math.random()*8,this._recycleGlyph(t)}this.state[0]=or,this.slot[0]=this.atlas.slot("|","serif"),this.tint[0]=0,this.accent[0]=0}_ambientSize(t){const e=this.seed[t];return this.H*(.013+.017*e*e+(this.seed2[t]>.985?.02:0))}resize(t,e=this.H){this.H=e,this.W=e*t,this.lineSize=Xt(this.H*.05,34,70),this.lineY=-this.lineSize*.5,this._applyWalls(),this.colW=this.W/gs,this.gridCols=Math.ceil(this.W/Zn)+2,this.gridRows=Math.ceil(this.H/Zn)+2;const n=this.gridCols*this.gridRows;this.gCount=new Float32Array(n),this.gSx=new Float32Array(n),this.gSy=new Float32Array(n),this.gVx=new Float32Array(n),this.gVy=new Float32Array(n),this._recomputeFloor(),this.line&&this._layoutLine(),this.backdrop&&this._bdClear()}setWalls(t=[{x0:0,x1:1}],e=0,n=[]){const i=JSON.stringify([t,e,n]);i!==this.wallsKey&&(this.wallsKey=i,this.wallFracs=t,this.wallFront=e,this.blockedFracs=n,this._applyWalls(),this.wall&&this._markSeams(this.wall))}_applyWalls(){const t=this.wallFracs&&this.wallFracs.length?this.wallFracs:[{x0:0,x1:1}];this.walls=t.map((a,r)=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W,wi:a.wi??r}));const e=this.walls[this.wallFront||0]||this.walls[0];this.focus={x0:e.x0,x1:e.x1,cx:(e.x0+e.x1)/2,w:e.x1-e.x0},this.blocked=(this.blockedFracs||[]).map(a=>({x0:(a.x0-.5)*this.W,x1:(a.x1-.5)*this.W}));const n=this.W/2-1e-6,i=[...this.walls.slice(1).map(a=>a.x0),...this.blocked.flatMap(a=>[a.x0,a.x1])];this.seams=[...new Set(i.filter(a=>Math.abs(a)<n))].sort((a,r)=>a-r),this.lineMaxW=this.focus.w*.78}_crossesSeam(t,e,n=0){return this.seams.some(i=>t-n<i&&e+n>i)||this.blocked.some(i=>t<i.x1&&e>i.x0)}_blockedEnd(t,e){const n=this.blocked.find(i=>t<i.x1&&e>i.x0);return n?n.x1:null}_markSeams(t){for(let n=0;n<t.occ.length;n++)t.occ[n]===-2&&(t.occ[n]=-1);const e=n=>{if(!(n<0||n>=t.colsN))for(let i=0;i<t.rowsN;i++)t.occ[i*t.colsN+n]===-1&&(t.occ[i*t.colsN+n]=-2)};for(const n of this.seams)e(Math.floor((n-t.x0)/t.cw));for(const n of this.blocked){const i=Math.floor((n.x0-t.x0)/t.cw),a=Math.ceil((n.x1-t.x0)/t.cw);for(let r=Math.max(0,i);r<Math.min(t.colsN,a);r++)e(r)}}setAudio(t,e){this.rms=t,this.freq=e,this.uniforms.uRms.value=t,this.uniforms.uFreq.value=e}setSpeaking(t){this.speaking=t,t?this.speakingUntil=this.time+30:this.speakingUntil=this.time+1.2}setPalette(t={}){const e=(n,i)=>/^#[0-9a-fA-F]{6}$/.test(n||"")?n:i;this.paletteTarget.base.set(e(t.base,"#F4F1EA")),this.paletteTarget.second.set(e(t.secundario,"#8C8984")),this.paletteTarget.accent.set(e(t.acento,"#C9C4BA")),this.accentUse=Xt(+t.uso_acento||0,0,.25)}setPhysics(t={}){const e=this.ambientRain?Kn:ns.indexOf(t.modo);e>=0&&(this.modeTarget=e);const n=(i,a)=>Number.isFinite(+i)?Xt(+i,0,1):a;this.phys={modo:ns[this.modeTarget],intensidad:n(t.intensidad,this.phys.intensidad),velocidad:n(t.velocidad,this.phys.velocidad),turbulencia:n(t.turbulencia,this.phys.turbulencia),densidad:n(t.densidad,this.phys.densidad)}}setKeywords(t=[]){this.keywords=new Set(t.map(dn).filter(Boolean))}addCorpus(t){const e=(t||"").replace(/\s+/g," ").trim();e&&(this.corpusChars===0&&(this.corpus=""),this.corpus=(this.corpus+"  "+e).slice(-6e3),this.corpusChars+=e.length,this.cursorC=Math.max(0,this.corpus.length-e.length-2))}_nextCorpusChar(){const t=this.corpus,e=Math.max(0,t.length-2400),n=t.length-e;for(let i=0;i<12;i++){const a=t[e+this.cursorC++%n];if(a&&a.trim())return a}return"·"}_recycleGlyph(t){const e=this._nextCorpusChar();this.slot[t]=this.atlas.slot(this._u(e),this._k(this.seed[t]<.64?"serif":"mono")),this.tint[t]=cr(this.seed[t]*7.31)*.85,this.accent[t]=Math.random()<this.accentUse*.22?1:0,this.metaDirty=!0}_k(t){return this.brandAll?t==="serif"?"brandText":"brand":t}_u(t){return this.brandUpper?String(t).toUpperCase():t}_allocParticle(t=!1){const e=this.N;let n=-1,i=-1;for(let a=0;a<900;a++){const r=1+(this.allocCursor+a)%(e-1),o=this.state[r];if(o===Pe){if(t?this.alpha[r]>.15:this.alpha[r]<.12){n=r;break}i<0&&(i=r)}else o===Yn&&i<0&&this.time<this.delay[r]&&(i=r)}if(n<0&&(n=i),n<0){let a=-1,r=-1,o=-1;for(let l=0;l<e-1;l++){const c=1+(this.allocCursor+l)%(e-1),h=this.state[c];if(h===Pe){n=c;break}h===Tn?a<0&&this.cellOf[c]>0&&(a=c):h===Yn?r<0&&(r=c):o<0&&h!==ms&&h!==or&&h!==di&&(o=c)}if(n<0&&a>=0){const l=this.backdrop?.cells[this.cellOf[a]-1];l&&l.i===a&&(l.i=-1,l.at=this.time+2),n=a}n<0&&(n=r>=0?r:o)}return n<0?-1:(this.cellOf[n]=0,this.allocCursor=n+1,this._unrest(n),this.state[n]=ms,n)}_newLine(t){return{itemId:t,rows:[[]],text:"",releaseAt:1/0,completed:!1}}typeDelta(t,e,{stagger:n=0,level:i=null}={}){if(!e)return;(!this.line||this.line.itemId!==t||this.line.completed)&&(this.line&&this.releaseLine(),this.line=this._newLine(t));const a=this.line,r=this.time,o=this.lineSize,l=Xt(i??Math.max(.18,this.rms),0,1),c=o*.26;let h=0;for(const u of e){let d=a.rows[a.rows.length-1];if(u===`
`){d.length&&a.rows.push([]);continue}if(!u.trim()){d.length&&d[d.length-1].i!==-1&&d.push({i:-1,adv:c});continue}const p=this._allocParticle();if(p<0)break;const _=this.atlas.slot(this._u(u),this._k("serif"));if(this.slot[p]=_,this.pslot[p]=-1,this.tint[p]=0,this.accent[p]=0,this.birth[p]=r+h*n,this.delay[p]=r+h*n,this.level[p]=l,this.tsize[p]=o,this.rot[p]=0,this.vx[p]=this.vy[p]=this.vz[p]=0,this.metaDirty=!0,d.push({i:p,adv:this.atlas.adv(_)*o*1.02,fresh:!0}),h++,d.reduce((g,m)=>g+m.adv,0)>this.lineMaxW){let g=d.length-1;for(;g>0&&d[g].i!==-1;)g--;const m=g>0?d.splice(g+1):d.splice(d.length-1);g>0&&d.pop(),a.rows.push(m)}}for(a.text+=e;a.rows.length>3;){const u=a.rows.shift();this._releaseEntries(u);for(const d of u)d.i>=0&&(this.py[d.i]+=o*.98)}this._layoutLine()}_layoutLine(){const t=this.line;if(!t)return;this.maskNext=0;const e=this.lineSize,n=t.rows;let i=0;for(const o of n)i=Math.max(i,o.reduce((l,c)=>l+c.adv,0));const a=e*.6,r=this.focus.cx;t.rect={x0:r-i/2-a,x1:r+i/2+a,y0:this.lineY-e*.5-a,y1:this.lineY+(n.length-.5)*e*.98+a};for(let o=0;o<n.length;o++){const l=n[o];let c=0;for(const d of l)c+=d.adv;let h=r-c/2;const u=this.lineY+(n.length-1-o)*e*.98;for(const d of l){const p=h+d.adv/2;h+=d.adv,!(d.i<0)&&(this.tx[d.i]=p,this.ty[d.i]=u,this.tz[d.i]=0,this.px[d.i]=p,this.py[d.i]=u,d.fresh&&(this.px[d.i]=p,this.py[d.i]=u,this.pz[d.i]=0,this.alpha[d.i]=this.delay[d.i]<=this.time?1:0,this.size[d.i]=e,d.fresh=!1))}}}completeLine(t,e){const n=(e||"").replace(/\s+/g," ").trim();if(!n)return;const i=a=>a.replace(/\s+/g,"").toLowerCase();if(!this.line||this.line.itemId!==t)this.typeDelta(t,n,{stagger:.022});else if(i(this.line.text)!==i(n)){const a=this.line;this.line=null;for(const r of a.rows)this._releaseEntries(r,!0,!0);this.typeDelta(t,n,{stagger:.008,level:.15})}this.line&&(this.line.completed=!0,this.line.releaseAt=this.time+Xt(1.8+n.length*.035,2.2,5.5)),this.addCorpus(n)}_releaseEntries(t,e=!1,n=!1){for(const i of t){if(i.i<0)continue;const a=i.i;this.state[a]=Pe,this.vx[a]=(Math.random()-.5)*24,this.vy[a]=e?0:12+Math.random()*30,this.vz[a]=(Math.random()-.5)*40,this.life[a]=0,e&&(this.alphaT[a]=0),n&&(this.alpha[a]=0)}}discardLine(t){if(this.line&&this.line.itemId===t){const e=this.line;this.line=null;for(const n of e.rows)this._releaseEntries(n,!0)}this.wordBufs.delete(t),this.wordSeen.delete(t)}releaseLine(){const t=this.line;if(!t)return;let e=1/0,n=-1/0,i=-1/0;for(const a of t.rows){for(const r of a)r.i<0||(e=Math.min(e,this.px[r.i]-r.adv/2),n=Math.max(n,this.px[r.i]+r.adv/2),i=Math.max(i,this.py[r.i]+this.lineSize*.3));this._releaseEntries(a)}this.line=null,isFinite(e)&&(this.shelf={x0:e,x1:n,y:i,until:this.time+14},this._recomputeFloor())}_stream(t,e){const n=(t&&t.trim()?t.trim():this.corpus.slice(-400)).replace(/\s+/g," ").replace(/ \/ /g,"  ")+"   ",i=new Uint8Array(n.length);if(this.keywords.size){const r=/[\p{L}\p{N}]+/gu;let o;for(;o=r.exec(n);)this.keywords.has(dn(o[0]))&&i.fill(1,o.index,o.index+o[0].length)}let a=0;return()=>{for(let r=0;r<n.length+1;r++){const o=a++%n.length,l=n[o];if(!(e&&l===" "))return[l,i[o]]}return["·",0]}}formFigure(t,e){const n=this.time;this.releaseFigure(!0);const i=this.atlas,a=t.bbox||{x:0,y:0,w:vt,h:vt},r=Math.min(this.H*.74/a.h,this.focus.w*.84/a.w)*Xt(+e.escala||1,.2,1.5),o=a.x+a.w/2,l=a.y+a.h/2,c=this.focus.cx,h=Number.isFinite(e.cy)?e.cy*this.H:this.H*.055,u=e.tipografia||"mixta",d=e.estilo==="marca"||this.brandAll;this.brandUpper&&(e={...e,mayusculas:!0});const p=d?"brandText":u==="mono"?"mono":"serif",_=d?"brand":u==="serif"?"serif":"mono";e.mayusculas&&(e={...e,verso:(e.verso||"").toUpperCase(),palabras_clave:(e.palabras_clave||[]).map(z=>z.toUpperCase())});const v=e.relleno||"ambos",g=this.accentUse>0;let m=0;if(this.line)for(const z of this.line.rows)for(const O of z)O.i>=0&&m++;const T=Math.max(0,this.N-1-m-Math.round(this.N*.06)),b=[];let S=0;if(e.estilo==="ascii"&&t.mask)S=this._asciiTargets(b,t,e,r,o,l,c,h,T);else if(v!=="volumen"||t.interior.length===0){const z=this._stream(e.verso,!1),O=Xt(this.H*.027,16,36),H=O*.28/r;for(const $ of t.polylines){let rt=0,at=0;for(;rt<$.length&&b.length/11<T;){const[lt,K]=z();if(lt===" "){rt+=H;continue}const Vt=i.slot(lt,p),Z=i.adv(Vt)*O/r,ct=rt+Z/2;if(ct>$.length)break;const Mt=Ug($,ct,at);at=Mt.index,b.push((Mt.x-o)*r+c,(l-Mt.y)*r+h,8,Math.atan2(-Mt.ty,Mt.tx),O,1,0,Vt,g&&K?1:0,0,S++),rt+=Z*1.04}}const B=t.edges;if(B&&B.length){const $=O*.8/r,rt=new Set;for(let at=0;at<B.length&&b.length/11<T;at+=4){const lt=(B[at]/$|0)*1e5+(B[at+1]/$|0);if(rt.has(lt))continue;rt.add(lt);let[K,Vt]=z();for(;K===" ";)[K,Vt]=z();let Z=Math.atan2(-B[at+3],B[at+2]);Z>Math.PI/2?Z-=Math.PI:Z<-Math.PI/2&&(Z+=Math.PI),b.push((B[at]-o)*r+c,(l-B[at+1])*r+h,8,Z,O*.9,1,0,i.slot(K,p),g&&Vt?1:0,0,S++)}}}const E=b.length/11;if(v!=="contorno"&&e.estilo!=="ascii"){const z=t.interior,O=z.length/3,H=T-E,B=O>H?H/O:1,$=this._stream((e.palabras_clave||[]).join(" ")+" "+(e.verso||""),!0),rt=t.spacing*r;for(let at=0;at<O;at++){if(B<1&&Math.random()>B)continue;const lt=z[at*3+2],[K,Vt]=$(),Z=i.slot(K,_);b.push((z[at*3]-o)*r+c,(l-z[at*3+1])*r+h,(lt-.5)*this.depth*.85,(Math.random()-.5)*.12,rt*(.95+1.45*lt),.16+.66*lt,(1-lt)*.9,Z,g&&Vt&&Math.random()<.5?1:0,1,at)}}let A=b.length/11;if(A===0)return;const C=[];for(let z=1;z<this.N;z++)(this.state[z]===Pe||this.state[z]===Yn)&&C.push(z);C.sort((z,O)=>this.alpha[O]-this.alpha[z]),A=Math.min(A,C.length);const R=C.slice(0,A),y=new Float32Array(this.N);for(const z of R)y[z]=Math.atan2(this.py[z]-h,this.px[z]-c);R.sort((z,O)=>y[z]-y[O]);const M=Array.from({length:b.length/11},(z,O)=>O).slice(0,A),U=new Float32Array(b.length/11);let W=1;for(const z of M)U[z]=Math.atan2(b[z*11+1]-h,b[z*11]-c),W=Math.max(W,Math.hypot(b[z*11]-c,b[z*11+1]-h));M.sort((z,O)=>U[z]-U[O]);for(let z=0;z<A;z++){const O=R[z],H=M[z]*11;this._unrest(O),this.state[O]=Yn,this.tx[O]=b[H],this.ty[O]=b[H+1],this.tz[O]=b[H+2],this.trot[O]=b[H+3],this.tsize[O]=b[H+4],this.talpha[O]=b[H+5],this.ptint[O]=b[H+6],this.pslot[O]=b[H+7],this.paccent[O]=b[H+8];const B=Math.hypot(b[H]-c,b[H+1]-h)/W;this.delay[O]=b[H+9]===2?n+.5+3.2*(b[H+10]/Math.max(1,S)):b[H+9]===0?n+.9+2.6*(b[H+10]/Math.max(1,S)):n+1.4+2.2*B+Math.random()*.4}this.metaDirty=!0;const G=e.modo_visual==="concreto";this.figureDensity=G?.18:.62,this.figureAlpha=G?1:.78,this.figure={k:r,cx:c,cy:h,ox:o,oy:l,top:t.top,mask:t.mask||null,rect:{x0:(a.x-o)*r+c,x1:(a.x+a.w-o)*r+c,y0:(l-a.y-a.h)*r+h,y1:(l-a.y)*r+h},until:e.permanente?1/0:n+Xt(+e.duracion_s||14,6,40)+3.5,name:e.figura||"",count:A},this._recomputeFloor(),this.onTransition?.(.7),this.onFigure?.(t,this.figure)}_asciiTargets(t,e,n,i,a,r,o,l,c){const h=this.atlas,u=n.estilo==="marca"||this.brandAll?"brand":"mono",p=[...new Set(((n.verso||"")+fo).replace(/\s/g,""))].map(R=>h.slot(R,u)).sort((R,y)=>h.ink[R]-h.ink[y]),_=e.res,v=e.bbox,g=Math.round(Xt(+n.ascii_filas||40,20,110)),m=v.h/g,T=m*.62,b=Math.max(1,Math.floor(v.w/T)),S=m*i*1.7,{mask:E,lum:A}=e;let C=0;for(let R=0;R<g;R++)for(let y=0;y<b;y++){if(t.length/11>=c)return C;const M=v.x+(v.w-b*T)/2+y*T,U=v.y+R*m;let W=0,G=0;for(const[H,B]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const $=Math.min(_-1,Math.max(0,Math.round(M+H*T))),rt=Math.min(_-1,Math.max(0,Math.round(U+B*m)));W+=E[rt*_+$]/4,G+=A[rt*_+$]/4}if(W<.12&&Math.random()>.015)continue;const z=Xt(W*(.3+.7*G)+(Math.random()-.5)*.08,0,1),O=p[Math.min(p.length-1,Math.floor(z*p.length))];t.push((M+T/2-a)*i+o,(r-(U+m/2))*i+l,0,0,S,.55+.45*z,0,O,0,2,C++)}return C}releaseFigure(t=!0){if(!this.figure)return;this.onRelease?.(this.figure);const{cx:e,cy:n}=this.figure;for(let i=1;i<this.N;i++)if(this.state[i]===Yn&&(this.state[i]=Pe,this.pslot[i]=-1,this.life[i]=Math.random()*2,t)){const a=this.px[i]-e,r=this.py[i]-n,o=Math.hypot(a,r)+1,l=30+Math.random()*90;this.vx[i]+=a/o*l,this.vy[i]+=r/o*l+15,this.vz[i]+=(Math.random()-.5)*140}this.figure=null,this.figureDensity=1,this.figureAlpha=1,this.transitionBoost=1,this.onTransition?.(.45),this._recomputeFloor()}_recomputeFloor(){const t=this.figure,e=this.shelf&&this.shelf.until>this.time?this.shelf:null;for(let n=0;n<gs;n++){const i=-this.W/2+(n+.5)*this.colW;let a=-this.H/2+4+5*Math.sin(n*.11)+3*Math.sin(n*.37);if(t){const r=Math.round((i-t.cx)/t.k+t.ox);r>=0&&r<vt&&t.top[r]>=0&&(a=Math.max(a,t.cy+(t.oy-t.top[r])*t.k))}e&&i>=e.x0&&i<=e.x1&&(a=Math.max(a,e.y)),this.floorBase[n]=a}this._releaseAllResting()}_releaseAllResting(){for(let t=0;t<this.N;t++)this.rest[t]>0&&(this.rest[t]=0);this.accum.fill(0),this.restingActive=!1}_unrest(t){if(this.rest[t]>0){const e=this.restCol[t];this.accum[e]=Math.max(0,this.accum[e]-this.restH[t]),this.rest[t]=0}}_respawn(t,e){const n=this.W,i=this.H;if(this._unrest(t),this.keepFall[t]=0,e===Kn)this.px[t]=(Math.random()-.5)*n*1.02,this.py[t]=i/2+20+Math.random()*i*.3,this.vx[t]=0,this.vy[t]=-40;else if(e===Oi){const a=Math.random()*ga,r=15+Math.random()*110;this.px[t]=Math.cos(a)*r,this.py[t]=-i*.08+Math.sin(a)*r,this.vx[t]=this.vy[t]=0}else this.px[t]=(Math.random()-.5)*n,this.py[t]=(Math.random()-.5)*i,this.vx[t]=this.vy[t]=0;this.pz[t]=(this.seed[t]-.5)*260,this.vz[t]=0,this.alpha[t]=0,this.life[t]=0,this._recycleGlyph(t)}update(t,e){t=Math.min(t,1/20),this.time=e;const n=this.uniforms;n.uTime.value=e,n.uSlots.value=this.atlas.next;const i=1-Math.exp(-t*.9);n.uBase.value.lerp(this.paletteTarget.base,i),n.uSecond.value.lerp(this.paletteTarget.second,i),n.uAccent.value.lerp(this.paletteTarget.accent,i);const a=1-Math.exp(-t*.8);let r=0;for(let P=0;P<4;P++)this.modeW[P]+=((P===this.modeTarget?1:0)-this.modeW[P])*a,this.modeW[P]>this.modeW[r]&&(r=P);const o=this.modeW[Kn],l=this.modeW[lr],c=this.modeW[Oi],h=this.modeW[ki];o<.45&&this.restingActive&&this._releaseAllResting(),this.transitionBoost*=Math.exp(-t*.7),this.figure&&e>this.figure.until&&this.releaseFigure(!0),this.shelf&&e>this.shelf.until&&(this.shelf=null,this._recomputeFloor()),this.line&&e>this.line.releaseAt&&this.releaseLine(),e>=this.maskNext&&(this.maskNext=e+.06,this._maskUpdate(e)),this._bdUpdate(t,e),this._breakingUpdate(e),this.flow.length&&this._flowUpdate(t,e),this.sparse.length&&this._sparseUpdate(e);const{intensidad:u,velocidad:d,turbulencia:p,densidad:_}=this.phys,g=Xt(.1+this.corpusChars/2600,.1,1)*(.3+.7*_)*this.figureDensity*this.sceneDensity*(o>.5?.75:1)*(this.shape?.12:1),m=.42+.4*u,T=this.W,b=this.H,S=T/2,E=b/2,A=this.wmask&&this.wmask.any?this.wmask:null,C=this.gridCols,R=this.gridRows;if(l>.02){this.gCount.fill(0),this.gSx.fill(0),this.gSy.fill(0),this.gVx.fill(0),this.gVy.fill(0);for(let P=1;P<this.N;P++){if(this.state[P]!==Pe||this.alpha[P]<.01)continue;const F=Xt(Math.floor((this.px[P]+S)/Zn+1),0,C-1)+Xt(Math.floor((this.py[P]+E)/Zn+1),0,R-1)*C;this.gCount[F]++,this.gSx[F]+=this.px[P],this.gSy[F]+=this.py[P],this.gVx[F]+=this.vx[P],this.gVy[F]+=this.vy[P]}}const y=[];for(let P=0;P<3;P++)y.push(T*.3*Math.sin(e*.07*(P+1)+P*2.1),b*.26*Math.cos(e*.09*(P+1.3)+P*1.7),P%2?1:-1);const M=0,U=-b*.08,W=.62*Math.max(T,b),{px:G,py:z,pz:O,vx:H,vy:B,vz:$,rot:rt,size:at,alpha:lt,alphaT:K,state:Vt,seed:Z,seed2:ct}=this,Mt=this.posRot,pt=this.data,Rt=1-Math.exp(-t*2.2),Ut=1-Math.exp(-t*3),kt=1-Math.exp(-t*3.5),ee=1-Math.exp(-t*11);let zt=0;for(let P=0;P<this.N;P++){const F=Vt[P],Kt=Z[P],Bt=P*4;if(F===or)this._updateCursor(t,e);else if(F===ms)G[P]+=(this.tx[P]-G[P])*ee,z[P]+=(this.ty[P]-z[P])*ee,O[P]+=(this.tz[P]-O[P])*ee,rt[P]+=ra(0,rt[P])*ee,at[P]+=(this.tsize[P]-at[P])*ee,e>=this.delay[P]?(lt[P]<.5&&this.delay[P]>e-t*1.5&&(lt[P]=1),K[P]=1):K[P]=0,lt[P]+=(K[P]-lt[P])*ee;else if(F===Yn&&e>=this.delay[P]){this.pslot[P]>=0&&(this.slot[P]=this.pslot[P],this.tint[P]=this.ptint[P],this.accent[P]=this.paccent[P],this.pslot[P]=-1,this.metaDirty=!0);const wt=Math.sin(e*.8+Kt*40)*1.6,j=Math.cos(e*.7+Kt*23)*1.6;let St=1;if(this.glitchMoves)St=this._glitchMove(P,e,wt,j);else{const L=3.6+Kt*2.6,w=L*L,V=2*L;H[P]+=(w*(this.tx[P]+wt-G[P])-V*H[P])*t,B[P]+=(w*(this.ty[P]+j-z[P])-V*B[P])*t,$[P]+=(w*(this.tz[P]-O[P])-V*$[P])*t,G[P]+=H[P]*t,z[P]+=B[P]*t,O[P]+=$[P]*t}rt[P]+=ra(this.trot[P],rt[P])*(St?kt:1),at[P]+=(this.tsize[P]-at[P])*(St?Ut:.5),K[P]=this.talpha[P]*this.figureAlpha,St?lt[P]+=(K[P]-lt[P])*Rt:lt[P]=K[P]*(Math.random()<.3?.15:1)}else if((F===di||F===ve||F===Tn)&&e>=this.delay[P]){this.pslot[P]>=0&&(this.slot[P]=this.pslot[P],this.tint[P]=this.ptint[P],this.accent[P]=this.paccent[P],this.pslot[P]=-1,this.metaDirty=!0);const wt=F===di,j=wt?.8:this.wallMode||F===Tn?0:2.5,St=this.grp[P],L=Math.sin(e*(wt?.6:.17)+St*40)*j,w=Math.cos(e*(wt?.5:.13)+St*23)*j;let V=1;if(this.glitchMoves)V=this._glitchMove(P,e,L,w);else{const tt=wt?3+Kt*1.4:2.6,st=tt*tt,J=2*tt;H[P]+=(st*(this.tx[P]+L-G[P])-J*H[P])*t,B[P]+=(st*(this.ty[P]+w-z[P])-J*B[P])*t,$[P]+=(st*(this.tz[P]-O[P])-J*$[P])*t,G[P]+=H[P]*t,z[P]+=B[P]*t,O[P]+=$[P]*t}rt[P]+=ra(this.trot[P],rt[P])*(V?kt:1),at[P]+=(this.tsize[P]-at[P])*(V?Ut:.5),K[P]=this.talpha[P],V?lt[P]+=(K[P]-lt[P])*(wt||F===Tn?Rt*2:1-Math.exp(-t*(this.sparseMode?1.75:1.4))):lt[P]=K[P]*(Math.random()<.3?.15:1)}else{const wt=F!==Pe,j=wt||ct[P]<g||this.keepFall[P]===1;if(!j&&lt[P]<.004){this.rest[P]>0&&this._unrest(P),lt[P]=0,pt[Bt+1]=0;continue}let St=0,L=0,w=0,V=rt[P];const tt=this.rest[P]>0;let st=1;if(!tt&&(this.transitionBoost>.02||p>.01)){const dt=ur(G[P],z[P],e*.6,.0042),nt=22*p+150*this.transitionBoost;St+=dt.x*nt,L+=dt.y*nt}if(o>.01){if(this.rest[P]>0)this.rest[P]-=t,z[P]=this.restY[P],H[P]*=.5,B[P]=0,this.rest[P]<=0&&(this.rest[P]=1e-6,this._respawn(P,Kn));else{const dt=-(26+70*Kt)*(.45+d*1.4);L+=(dt-B[P])*1.6*o,St+=(Math.sin(e*.6+Kt*40)*7-H[P])*.7*o}r===Kn&&(V=Math.sin(e*.7+Kt*30)*.05)}if(l>.01){const dt=(G[P]+S)/Zn+.5,nt=(z[P]+E)/Zn+.5,ht=Xt(Math.floor(dt),0,C-2),Ct=Xt(Math.floor(nt),0,R-2),yt=Xt(dt-ht,0,1),mt=Xt(nt-Ct,0,1),It=ht+Ct*C,Nt=It+1,Jt=It+C,k=Jt+1,ut=this.gCount,Y=this.gVx,et=this.gVy,gt=(1-yt)*(1-mt),_t=yt*(1-mt),Ot=(1-yt)*mt,le=yt*mt,he=ut[It]*gt+ut[Nt]*_t+ut[Jt]*Ot+ut[k]*le;let Ht=0,jt=0;if(he>.5){const ai=(Y[It]*gt+Y[Nt]*_t+Y[Jt]*Ot+Y[k]*le)/he,gn=(et[It]*gt+et[Nt]*_t+et[Jt]*Ot+et[k]*le)/he;Ht+=(ai-H[P])*.5,jt+=(gn-B[P])*.5;const yi=((ut[Nt]-ut[It])*(1-mt)+(ut[k]-ut[Jt])*mt)/Zn,_n=((ut[Jt]-ut[It])*(1-yt)+(ut[k]-ut[Nt])*yt)/Zn,vn=420*(.5+u);Ht-=Xt(yi*vn,-140,140),jt-=Xt(_n*vn,-140,140)}const De=ur(G[P]*1.7+Kt*500,z[P]*1.7,e*.8,.006);Ht+=De.x*45,jt+=De.y*45;const Hn=P%3*3,Xe=y[Hn]-G[P],ge=y[Hn+1]-z[P],Be=Math.hypot(Xe,ge)+30,Ze=(60+110*d)*y[Hn+2];Ht+=Xe/Be*(40+50*u)-ge/Be*Ze*.9,jt+=ge/Be*(40+50*u)+Xe/Be*Ze*.9,G[P]>S*.94&&(Ht-=(G[P]-S*.94)*3),G[P]<-S*.94&&(Ht-=(G[P]+S*.94)*3),z[P]>E*.92&&(jt-=(z[P]-E*.92)*3),z[P]<-E*.92&&(jt-=(z[P]+E*.92)*3),St+=Ht*l,L+=jt*l,r===lr&&Math.abs(H[P])+Math.abs(B[P])>8&&(V=Xt(Math.atan2(B[P],Math.abs(H[P])),-.6,.6))}if(c>.01){const dt=G[P]-M,nt=z[P]-U,ht=Math.hypot(dt,nt)+1,Ct=(50+150*d)*(.55+.45*Kt)*(1+120/(ht+60)),yt=-nt/ht*Ct+dt/ht*Ct*.17,mt=dt/ht*Ct+nt/ht*Ct*.17+16;St+=(yt-H[P])*2.2*c,L+=(mt-B[P])*2.2*c,w+=((Math.sin(Math.atan2(nt,dt)*2+e*.35+Kt*6)*ht*.28-O[P])*.7-$[P]*.6)*c,r===Oi&&(V=Math.atan2(B[P],H[P]))}if(h>.01){const dt=ur(G[P]+913,z[P]-377,e*.9,.0105),nt=50+140*p;St+=(dt.x*nt+(24+22*Math.sin(e*.05)-H[P])*.45)*h,L+=(dt.y*nt+(7-B[P])*.4)*h,this.life[P]+=t*h;const ht=5+Kt*9,Ct=this.life[P]/ht;st=1-h+h*Math.min(1,this.life[P]*1.2)*(1-Xt((Ct-.55)/.45,0,1)),r===ki&&(V=rt[P]+(Kt-.5)*1.4*t*20),r===ki&&Ct>1&&!wt&&this._respawn(P,ki)}r!==Oi&&(w+=((Kt-.5)*260-O[P])*.3-$[P]*.6),H[P]+=St*t,B[P]+=L*t,$[P]+=w*t;const J=Math.exp(-t*(.35+.5*l));H[P]*=J,B[P]*=J,$[P]*=J;const At=260+200*this.transitionBoost,it=H[P]*H[P]+B[P]*B[P];if(it>At*At){const dt=At/Math.sqrt(it);H[P]*=dt,B[P]*=dt}if(this.rest[P]>0?(H[P]=B[P]=0,z[P]=this.restY[P]):(G[P]+=H[P]*t,z[P]+=B[P]*t),O[P]+=$[P]*t,!wt)if(r===Kn){if(this.rest[P]<=0&&B[P]<0){const dt=Xt((G[P]+S)/this.colW|0,0,gs-1),nt=this.floorBase[dt]+this.accum[dt],ht=at[P]*.32;z[P]-ht<nt&&z[P]-ht>nt-40&&this.accum[dt]<b*.32&&(z[P]=nt+ht,this.rest[P]=2.5+Kt*9*(.5+u),this.restY[P]=z[P],this.restCol[P]=dt,this.restH[P]=at[P]*.55,this.accum[dt]+=this.restH[P],B[P]=0,this.restingActive=!0)}z[P]<-E-60&&this._respawn(P,Kn)}else r===Oi?(Math.hypot(G[P]-M,z[P]-U)>W||z[P]>E+120)&&this._respawn(P,Oi):(Math.abs(G[P])>S+160||Math.abs(z[P])>E+160)&&this._respawn(P,r===ki?ki:lr);rt[P]+=ra(V,rt[P])*kt;const Q=wt?at[P]:this._ambientSize(P);if(at[P]+=(Q-at[P])*Ut,K[P]=j?m*(.3+.7*cr(Kt*13.7))*st:0,A&&lt[P]+K[P]>.02){const dt=at[P]*.2,nt=at[P]*.15;for(let ht=0;ht<5;ht++){const Ct=G[P]+(ht===1?-dt:ht===2?dt:0),yt=z[P]+(ht===3?-nt:ht===4?nt:0),mt=Math.floor((Ct-A.x0)/A.cw),It=Math.floor((A.top-yt)/A.rh);if(mt>=0&&mt<A.colsN&&It>=0&&It<A.rowsN&&A.m[It*A.colsN+mt]){K[P]=0,lt[P]*=.3;break}}}lt[P]+=(K[P]-lt[P])*Rt}Mt[Bt]=G[P],Mt[Bt+1]=z[P],Mt[Bt+2]=O[P],Mt[Bt+3]=rt[P],pt[Bt]=at[P];const $t=this.state[P];pt[Bt+1]=lt[P]*($t===Pe||$t===Tn?this.gainFondo:$t===Yn?this.gainCosas:this.gainPalabras),pt[Bt+2]=this.slot[P],pt[Bt+3]=this.tint[P],lt[P]>.01&&zt++}if(this.metaDirty){const P=this.meta;for(let F=0;F<this.N;F++){const Kt=F*4;P[Kt]=this.birth[F],P[Kt+1]=this.seed[F],P[Kt+2]=this.accent[F],P[Kt+3]=this.level[F]}this.aMeta.needsUpdate=!0,this.metaDirty=!1}this.aPosRot.needsUpdate=!0,this.aData.needsUpdate=!0,this.atlas.flush(),this.visible=zt}_updateCursor(t,e){const i=this.line;let a=0,r=this.lineY;if(i){const h=i.rows[i.rows.length-1];let u=0;for(const d of h)u+=d.adv;a=u/2+this.lineSize*.18}const o=1-Math.exp(-t*14);this.px[0]+=(a-this.px[0])*o,this.py[0]+=(r-this.py[0])*o,this.pz[0]=0,this.rot[0]=0;const l=this.cursorEnabled&&(this.speaking||e<this.speakingUntil||i&&!i.completed),c=.5+.5*Math.sin(e*5.5);this.alphaT[0]=l?Xt(.18+c*.15+this.rms*1.3,0,.95):0,this.alpha[0]+=(this.alphaT[0]-this.alpha[0])*(1-Math.exp(-t*10)),this.size[0]=this.lineSize*(.92+this.rms*.5)}_glitchMove(t,e,n,i){const a=this.tx[t]+n-this.px[t],r=this.ty[t]+i-this.py[t],o=a*a+r*r;if(o<9)return this.px[t]+=a,this.py[t]+=r,this.pz[t]+=(this.tz[t]-this.pz[t])*.3,this.vx[t]=this.vy[t]=this.vz[t]=0,1;const l=Math.floor(e*12+this.seed[t]*5);if(l!==this.gph[t]){this.gph[t]=l;const c=Math.sqrt(o),h=c<30?1:.28+.45*Math.random(),u=Math.floor(this.py[t]/36),d=(cr(Math.sin(u*12.9898+l*78.233)*43758.5453)-.5)*Math.min(160,c*.7);this.px[t]+=a*h+(h<1?d:0),this.py[t]+=r*h,this.pz[t]+=(this.tz[t]-this.pz[t])*h,this.vx[t]=this.vy[t]=this.vz[t]=0}return 0}setBackdrop(t,{fall:e=!0}={}){this.backdropOn=!!t,t||(this.clearWallFx(),this._bdClear(e))}setBackdropHoles(t=[]){this.backdropHoles=t}setShape(t,{polaridad:e="negativo",duracion:n=20,chars:i=!1,glifos:a="brillo"}={}){if(!t||!t.tone&&!t.length){this.shape&&this.onTransition?.(.45),this.shape=null;return}const r=t.tone&&["rampa","hibrido","estructura"].includes(a)?a:null,o=i||r||e==="positivo"?"positivo":"negativo";this.shapeId=(this.shapeId||0)+1,t.tone?this.shape={tone:t.tone,accent:t.accent,gw:t.gw,gh:t.gh,pol:o,id:this.shapeId,until:this.time+n,glifos:r}:this.shape={grid:t,gw:Math.max(...t.map(l=>l.length)),gh:t.length,pol:o,chars:i,id:this.shapeId,until:this.time+n},this.bdFill=null,this.onTransition?.(r?.3:.75)}setBackdropFill(t){this.bdFill=t>0?{t0:this.time,dur:t}:null}_shapeGlyphPrep(t){const e=this.backdrop,n=this.atlas,i=new Set(fo);for(let a=0;a<e.cells.length&&i.size<70;a+=3)e.cells[a].ch!==" "&&i.add(e.cells[a].ch);if(t.ramp=[...i].sort((a,r)=>n.ink[n.slot(a,e.kind)]-n.ink[n.slot(r,e.kind)]),t.glifos==="estructura"){const{gw:a,gh:r,tone:o}=t;t.gx=new Float32Array(a*r),t.gy=new Float32Array(a*r);const l=(c,h)=>o[Xt(h,0,r-1)*a+Xt(c,0,a-1)];for(let c=0;c<r;c++)for(let h=0;h<a;h++)t.gx[c*a+h]=l(h+1,c)-l(h-1,c),t.gy[c*a+h]=(l(h,c+1)-l(h,c-1))*.5}}_shapeGlyph(t,e,n,i){const a=this.backdrop;t.ramp||this._shapeGlyphPrep(t);const r=o=>t.ramp[Math.min(t.ramp.length-1,Math.floor(Xt((o-.1)/.9,0,.999)*t.ramp.length))];if(e.gch=null,e.gcls=-1,e.gk=a.kind,e.acc=0,t.glifos==="hibrido"){e.gcls=i<.26?0:i<.46?1:i<.7?2:3,e.alpha=[.42,.55,.76,.92][e.gcls],e.gcls===3&&(e.gk="bold");return}if(t.glifos==="estructura"&&n>=0){const o=t.gx[n],l=t.gy[n];if(Math.hypot(o,l)>.2){const c=(Math.atan2(l,o)*180/Math.PI+180)%180;e.gch=c<22.5||c>=157.5?"|":c<67.5?"/":c<112.5?"_":"\\",e.gk="bold",e.alpha=1,e.acc=this.edgeAccent?1:0;return}e.gch=r(i),e.alpha=.4+.45*i;return}e.gch=r(i),e.alpha=.55+.45*i}_shapeEdge(t,e){const n=this.backdrop;return this._shapeHides(t+n.cw,e)||this._shapeHides(t-n.cw,e)||this._shapeHides(t,e+n.rh)||this._shapeHides(t,e-n.rh)}_shapeHides(t,e){if(this.shape.tone){const a=this._toneIndex(t,e),r=a<0?0:this.shape.tone[a];return this.shape.pol==="positivo"?r<.1:r>.5}const n=this._shapeChar(t,e),i=this.shape.chars?!!n&&n!==" ":n==="#";return this.shape.pol==="positivo"?!i:i}_toneIndex(t,e){const n=this.shape,i=this.backdrop,a=(i.top-i.bottom)/n.gh,r=a/2,o=Math.floor((t-(this.focus.cx-r*n.gw/2))/r),l=Math.floor((i.top-e)/a);return o>=0&&o<n.gw&&l>=0&&l<n.gh?l*n.gw+o:-1}_shapeChar(t,e){const n=this.shape,i=this.backdrop;let a,r;if(n.chars)a=Math.floor((t-(this.focus.cx-n.gw*i.cw/2))/i.cw),r=Math.floor((i.top-e)/i.rh-(i.rowsN-n.gh)/2);else{const o=(i.top-i.bottom)/n.gh,l=o/2;a=Math.floor((t-(this.focus.cx-l*n.gw/2))/l),r=Math.floor((i.top-e)/o)}return a>=0&&r>=0&&r<n.gh&&n.grid[r][a]||null}_bdGeom(){const t=Math.round(Xt(this.bdRows,10,60)),e=this.H*.45,n=-this.H*.45,i=(e-n)/t,a=i*1.12,r=this._k("mono"),o=this.atlas.adv(this.atlas.slot("M",r))*a,l=Math.max(8,Math.floor(this.W*.94/o));return{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:r,cw:o,colsN:l,x0:-(l*o)/2,x1:l*o/2}}_bdBuild(){const{rowsN:t,top:e,bottom:n,rh:i,size:a,kind:r,cw:o,colsN:l,x0:c,x1:h}=this._bdGeom(),u=[];for(let p=0;p<t;p++)for(let _=0;_<l;_++)u.push({x:c+(_+.5)*o,y:e-(p+.5)*i,ch:" ",i:-1,at:0,k:u.length});this.backdrop={rowsN:t,colsN:l,rh:i,size:a,cw:o,kind:r,cells:u,top:e,bottom:n,x0:c,x1:h,tick:0,ver:this.corpusChars,next:null,rw:0,fx:new Uint8Array(u.length),fxVer:-1};const d=this._bdText(u.length);u.forEach((p,_)=>p.ch=d[_]||" ")}_bdText(t){const e=this.corpus.slice(-1600).split(/\s+/).filter(Boolean).slice(-60);e.length||e.push("flat");let n="",i=Math.random()*e.length|0;for(;n.length<t;)n+=e[i++%e.length]+" ";return this._u(n)}_bdUpdate(t,e){if(!this.backdropOn)return;this.backdrop||this._bdBuild();const n=this.backdrop;if(n.tick+=t,n.tick<.06)return;const i=n.tick;if(n.tick=0,this.corpusChars!==n.ver&&!n.next&&(n.next=this._bdText(n.cells.length),n.rw=0,n.ver=this.corpusChars),n.next){for(let d=0,p=Math.max(70,Math.round(Math.max(1e3,n.cells.length/6)*i));d<p&&n.rw<n.cells.length;d++,n.rw++){const _=n.cells[n.rw];_.ch=n.next[n.rw]||" ",!(_.i<0||this.shape?.chars||this.shape?.glifos&&_.sid===this.shape.id&&(_.gch||_.ch!==" "))&&(_.ch===" "?this._bdDrop(_,e):(this.slot[_.i]=this.atlas.slot(_.ch,n.kind),this.birth[_.i]=e,_.shown=_.ch,_.sk=n.kind))}n.rw>=n.cells.length&&(n.next=null),this.metaDirty=!0}this.shape&&this.time>this.shape.until&&(this.setShape(null),this.refillSecs&&this.setBackdropFill(this.refillSecs));const a=this._bdHoles();this.wallFx?this._wallFxStep(e,a):this.bigWords.length&&this.clearWallFx(),this._fxRecompute(a);const r=n.fx,o=this.bdFill,l=o?Math.floor(n.cells.length*Xt((e-o.t0)/o.dur,.04,1)):n.cells.length;let c=Math.max(60,Math.round(Math.max(1400,n.cells.length/6)*i));for(let d=0;d<n.cells.length;d++){const p=n.cells[d];p.i>=0&&this.state[p.i]!==Tn&&(p.i=-1,p.at=e+1);const _=this.shape;if(_&&p.sid!==_.id)if(p.sid=_.id,p.hide=this._shapeHides(p.x,p.y),_.tone){const T=this._toneIndex(p.x,p.y),b=T<0?0:_.tone[T];_.glifos?(this._shapeGlyph(_,p,T,b),p.i>=0&&this.birth[p.i]>e-10&&(this.birth[p.i]=e-10,this.metaDirty=!0)):(p.gch=null,p.gcls=-1,p.alpha=_.pol==="positivo"?.22+.78*b:.82*(1-.75*Math.min(1,b/.5)),p.acc=this.edgeAccent&&T>=0&&_.accent&&_.accent[T]?1:0)}else p.gch=null,p.gcls=-1,p.acc=this.edgeAccent&&!p.hide&&this._shapeEdge(p.x,p.y)?1:0,p.alpha=p.acc?1:.82;else!_&&p.sid&&(p.sid=0,p.hide=!1,p.acc=0,p.alpha=.82,p.gch&&p.ch===" "&&p.i>=0&&this._bdDrop(p,e,!1),p.gch=null,p.gcls=-1);const v=r[d];if(v===2){p.i>=0&&(this._bdDrop(p,e,!1),p.at=e+.4+Math.random()*.8);continue}if(a.length&&this._inHoles(p.x,p.y,n.cw*.5,a)||_&&p.hide||v===1||this.backdropOnlyShape&&!_){p.i>=0&&this._bdDrop(p,e,Math.random()<.05);continue}if(p.i>=0){const T=_?p.acc:0,b=_?T?1:p.alpha:.82;(this.accent[p.i]!==T||Math.abs(this.talpha[p.i]-b)>.01)&&(this.accent[p.i]=T,this.talpha[p.i]=b,this.metaDirty=!0)}let g=this.shape?.chars?this._shapeChar(p.x,p.y)||" ":p.ch,m=n.kind;_&&_.glifos&&p.sid===_.id&&(p.gch?(g=p.gch,m=p.gk):p.gcls>=0&&g!==" "&&(g=p.gcls===0?"·":p.gcls===1?g.toLowerCase():g.toUpperCase(),m=p.gk)),p.i>=0&&(p.shown!==g||(p.sk||n.kind)!==m)&&g!==" "&&(this.slot[p.i]=this.atlas.slot(g,m),_&&_.glifos||(this.birth[p.i]=e),p.shown=g,p.sk=m,this.metaDirty=!0),p.i<0&&g!==" "&&(d<l||this.shape?.chars||_?.glifos)&&e>=p.at&&c-- >0&&this._bdPlace(p,e,g,m)}const h=(.8+5*this.phys.intensidad+14*this.rms)*i;let u=Math.floor(h)+(Math.random()<h%1?1:0);for(;u-- >0;){const d=n.cells[Math.random()*n.cells.length|0];d.i>=0&&this._bdDrop(d,e)}}_bdWrite(t){this.backdrop||this._bdBuild();const e=this.backdrop,n=this.time,i=[...this._u(t+" ")];let a=e.wc||0;a%e.colsN+i.length>e.colsN&&(a=(Math.floor(a/e.colsN)+1)*e.colsN);for(let r=0;r<8;r++){const o=a%e.colsN,l=e.x0+o*e.cw,c=e.x0+(o+i.length)*e.cw,h=this._blockedEnd(l,c)??this.seams.find(d=>d>l&&d<c);if(h==null)break;const u=Math.ceil((h-e.x0)/e.cw)+1;a=u+i.length>e.colsN?(Math.floor(a/e.colsN)+1)*e.colsN:Math.floor(a/e.colsN)*e.colsN+u}for(const r of i){a%=e.cells.length;const o=e.cells[a++];o.ch=r,!(o.i<0||this.shape?.glifos&&o.sid===this.shape.id&&(o.gch||r!==" "))&&(r===" "?this._bdDrop(o,n,!1):(this.slot[o.i]=this.atlas.slot(r,e.kind),this.birth[o.i]=n,o.shown=r,o.sk=e.kind,this.talpha[o.i]=1))}e.wc=a%e.cells.length,this.onTransition?.(.15),this.metaDirty=!0}_bdPlace(t,e,n=t.ch,i=this.backdrop.kind){const a=this.backdrop,r=this._allocParticle(!1);if(r<0)return;this.state[r]=Tn,this.grp[r]=0,this.px[r]=t.x+(Math.random()-.5)*a.cw*6,this.py[r]=t.y,this.pz[r]=0,this.alpha[r]=0,this.tx[r]=t.x,this.ty[r]=t.y,this.tz[r]=0,this.trot[r]=0,this.rot[r]=0,this.tsize[r]=a.size,this.size[r]=a.size,this.talpha[r]=.82,this.pslot[r]=this.atlas.slot(n,i),t.shown=n,t.sk=i,this.ptint[r]=0,this.paccent[r]=0,this.delay[r]=e+Math.random()*.4;const o=!!(this.shape&&this.shape.glifos&&t.sid===this.shape.id);this.birth[r]=o?this.delay[r]-10:this.delay[r],this.level[r]=.1,t.i=r,this.cellOf[r]=t.k+1,this.metaDirty=!0}_bdDrop(t,e,n=!0){const i=t.i;t.i=-1,t.at=e+1.5+Math.random()*5,!(i<0||this.state[i]!==Tn)&&(this.cellOf[i]=0,this.state[i]=Pe,this.pslot[i]=-1,this.keepFall[i]=n?1:0,n||(this.alpha[i]*=.4),this.vx[i]=(Math.random()-.5)*10,this.vy[i]=-5,this.life[i]=0)}_bdClear(t=!0){if(this.backdrop){for(const e of this.backdrop.cells)e.i>=0&&this._bdDrop(e,this.time,t);this.backdrop=null}}_bdHoles(){const t=this.backdropHoles.slice();return this.title?.rect&&t.push(this.title.rect),this.titleFade&&(this.time<this.titleFade.until?t.push(this.titleFade.rect):this.titleFade=null),this.line?.rect&&t.push(this.line.rect),this.figure&&t.push(this.figure),t}_inHoles(t,e,n,i){for(const a of i)if(a.k){const r=a.rect;if(t<r.x0-n||t>r.x1+n||e<r.y0-n||e>r.y1+n)continue;if(!a.mask)return!0;for(const[o,l]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const c=Math.round((t+o-a.cx)/a.k+a.ox),h=Math.round(a.oy-(e+l-a.cy)/a.k);if(c>=0&&c<vt&&h>=0&&h<vt&&a.mask[h*vt+c]>.5)return!0}}else if(t>a.x0&&t<a.x1&&e>a.y0&&e<a.y1)return!0;return!1}resetCorpus(t){this.corpus=(t||this.idleText).trim()||this.idleText,this.corpusChars=0,this.cursorC=0}setSceneDensity(t){this.sceneDensity=Xt(t,0,1)}clearScene(){if(this.backdropHoles=[],this.clearFlow(),this.setShape(null),this.titleFade=null,this.clearSparse(),this.clearWallFx(),this.line){const t=this.line;this.line=null;for(const e of t.rows)this._releaseEntries(e)}this.releaseFigure(!0),this.clearTitle(),this.clearWords(),this.speaking=!1,this.speakingUntil=0}showTitle(t,{cy:e=0,maxSize:n=.13}={}){this.clearTitle();const i=this._u(String(t||"")).split(/\s[-–—]\s|\n/).map(S=>S.trim().split(/\s+/).filter(Boolean)).filter(S=>S.length);if(!i.flat().length)return;const r=this.atlas,o=this.brandAll?"brand":"serif",l=S=>[...S].map(E=>r.slot(E,o)),c=(S,E)=>l(S).reduce((A,C)=>A+r.adv(C)*E,0);let h=Xt(this.H*n,40,200),u=[];for(let S=0;S<12;S++){const E=this.focus.w*.86,A=h*.3;u=[];let C=!0;for(const R of i){let y=[],M=0;for(const U of R){const W=c(U,h);W>E&&(C=!1),y.length&&M+A+W>E&&(u.push(y),y=[],M=0),M+=(y.length?A:0)+W,y.push(U)}y.length&&u.push(y)}if(C&&u.length*h*1.05<=this.H*.62)break;h*=.86}const d=this.time,p=[],_=Math.random(),v=h*1.02,g=e*this.H+(u.length-1)*v/2;let m=0;u.forEach((S,E)=>{const C=[...S.join(" ")].map(M=>M===" "?-1:r.slot(M,o)),R=C.reduce((M,U)=>M+(U<0?h*.3:r.adv(U)*h),0);let y=this.focus.cx-R/2;for(const M of C){const U=M<0?h*.3:r.adv(M)*h;if(M>=0){const W=this._allocParticle(!0);if(W<0)break;this.state[W]=di,this.grp[W]=_,this.tx[W]=y+U/2,this.ty[W]=g-E*v,this.tz[W]=0,this.trot[W]=0,this.tsize[W]=h,this.talpha[W]=1,this.pslot[W]=M,this.ptint[W]=0,this.paccent[W]=0,this.delay[W]=d+.15+m*.05,this.birth[W]=this.delay[W]+.7,this.level[W]=.35,p.push(W),m++}y+=U}});const T=Math.max(...u.map(S=>c(S.join(" "),h)+h*.3*(S.length-1)))/2,b=h*.35;this.title={text:t,idx:p,rect:{x0:this.focus.cx-T-b,x1:this.focus.cx+T+b,y0:g-(u.length-1)*v-h*.62-b,y1:g+h*.62+b}},this.metaDirty=!0,this.onTransition?.(.6)}dissolveTitle(t=2.4){if(!this.title)return;const e=this.time,n=this.title.idx.filter(i=>this.state[i]===di).sort(()=>Math.random()-.5);n.forEach((i,a)=>{this.state[i]=ve;const r=e+a/Math.max(1,n.length)*t+Math.random()*.15;this.breaking.push({i,jumpAt:r,at:r+.3+Math.random()*.3,span:this.H*.07})}),this.title.rect&&(this.titleFade={rect:this.title.rect,until:e+t+.5}),this.title=null,this.onTransition?.(.5)}crumbleCells(t,e){const n=[...this._u(String(e||"FLAT").replace(/\s+/g,""))];if(!n.length||!t.length)return;const i=this.time,a="brand",r=[...t].sort((l,c)=>c.y-l.y||l.x-c.x);let o=0;for(const l of r){const c=this._allocParticle(!1);if(c<0)break;const h=this.atlas.slot(n[o++%n.length],a),u=l.s*2.9;this.state[c]=ve,this.grp[c]=Math.random(),this.px[c]=this.tx[c]=l.x,this.py[c]=this.ty[c]=l.y,this.pz[c]=this.tz[c]=0,this.vx[c]=this.vy[c]=this.vz[c]=0,this.rot[c]=this.trot[c]=0,this.size[c]=this.tsize[c]=u,this.alpha[c]=this.talpha[c]=1,this.slot[c]=h,this.pslot[c]=-1,this.tint[c]=this.ptint[c]=0,this.accent[c]=this.paccent[c]=0,this.delay[c]=i,this.birth[c]=i-10,this.level[c]=.35;const d=i+l.at;this.breaking.push({i:c,jumpAt:d+.12+Math.random()*.25,at:d+.45+Math.random()*.4,span:l.s*5,fall:!0})}this.metaDirty=!0,this.onTransition?.(.5)}clearTitle(){if(this.title){for(const t of this.title.idx)this.state[t]===di&&(this.state[t]=Pe,this.pslot[t]=-1,this.vx[t]=(Math.random()-.5)*60,this.vy[t]=10+Math.random()*50,this.life[t]=0);this.title=null,this.onTransition?.(.4)}}wordsDelta(t,e){if(!e)return;this.wordSeen.add(t);const n=(this.wordBufs.get(t)||"")+e,i=n.split(/\s+/),a=/\s$/.test(n)?"":i.pop();for(const r of i)r&&this.placeWord(r);this.wordBufs.set(t,a)}completeWords(t,e){if(this.wordSeen.has(t)){const n=this.wordBufs.get(t);n&&this.placeWord(n)}else for(const n of String(e||"").split(/\s+/))n&&this.placeWord(n);this.wordBufs.delete(t),this.wordSeen.delete(t),this.addCorpus(e)}_wallInit(){const t=Math.round(Xt(this.wallRows,12,90)),e=this.H*.94/t,n=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*e*1.62,i=Math.floor(this.W*.96/n);this.wall={rowsN:t,colsN:i,rh:e,cw:n,x0:-(i*n)/2,y0:t*e/2,occ:new Int32Array(t*i).fill(-1),cursor:0,words:new Map,nextId:0},this._markSeams(this.wall)}_placeWallWord(t,e){this.wall||this._wallInit();const n=this.wall,i=this.wallUpper?t.toUpperCase():t,a=[...i].length,r=Math.random();let o=r<.72?1:r<.93?2:3;for(e&&(o=Math.max(o,this.rms>.6?3:2));o>1&&(a+1)*o>n.colsN;)o--;const l=Math.min(n.colsN,a*o),c=o,h=(C,R)=>{if(C+o>n.rowsN||R+l>n.colsN)return!1;for(let y=0;y<o;y++)for(let M=-1;M<l+c&&R+M<n.colsN;M++)if(!(R+M<0)&&n.occ[(C+y)*n.colsN+R+M]!==-1)return!1;return!0},u=n.rowsN*n.colsN;let d=-1;for(let C=0;C<u;C++){const R=(n.cursor+C)%u;if(h(R/n.colsN|0,R%n.colsN)){d=R;break}}if(d<0){let C=n.cursor/n.colsN|0,R=n.cursor%n.colsN;R+l>n.colsN&&(C++,R=0),C+o>n.rowsN&&(C=0),d=C*n.colsN+R}const p=d/n.colsN|0,_=d%n.colsN,v=new Set;for(let C=0;C<o;C++)for(let R=0;R<l+c&&_+R<n.colsN;R++){const y=n.occ[(p+C)*n.colsN+_+R];y!==-1&&v.add(y)}for(const C of v)this._wallEvict(C);const g=n.nextId++,m=[];for(let C=0;C<o;C++)for(let R=0;R<l&&_+R<n.colsN;R++){const y=(p+C)*n.colsN+_+R;n.occ[y]=g,m.push(y)}n.cursor=(d+l+c)%u;const T=this.time,b=.5+Math.random()*.5,S=Xt(Math.max(.15,this.rms),0,1),E=n.rh*o*1.62,A=[];[...i].forEach((C,R)=>{if(R*o>=l)return;const y=this._allocParticle();y<0||(this.state[y]=ve,this.grp[y]=0,this.slot[y]=this.atlas.slot(C,this._k("mono")),this.pslot[y]=-1,this.tint[y]=Math.random()*.3,this.accent[y]=0,this.tx[y]=n.x0+(_+R*o+o/2)*n.cw,this.ty[y]=n.y0-(p+o/2)*n.rh,this.tz[y]=0,this.trot[y]=0,this.tsize[y]=E,this.talpha[y]=b,this.px[y]=this.tx[y],this.py[y]=this.ty[y],this.pz[y]=0,this.vx[y]=this.vy[y]=this.vz[y]=0,this.rot[y]=0,this.size[y]=E,this.alpha[y]=0,this.delay[y]=T+R*.03,this.birth[y]=this.delay[y],this.level[y]=S*.5,this.words.push(y),A.push(y))}),n.words.set(g,{cells:m,idx:A}),this.metaDirty=!0}_placeArtistWord(t){this.wall||this._wallInit();const e=this.wall;e.order=e.order||[];const n=this.wallUpper?t.toUpperCase():t,i=[...n].length,a=Math.random();let r=a<.42?1:a<.64?2:a<.79?3:a<.89?5:a<.96?8:12;const o=dn(t);for((this.keywords.has(o)||this.rms>.7)&&(r=Math.max(r,5)),oa.has(o)||o.length<=2?r=Math.min(r,2):o.length<=3&&(r=Math.min(r,3));r>1&&(i*r>e.colsN*.92||r>e.rowsN*.4);)r--;const l=this.artistCross&&Math.random()<.5&&i*r<=e.rowsN,c=l?r:i*r,h=l?i*r:r,u=(R,y)=>{if(!this.shape||!this.backdrop)return!1;for(let M=0;M<i;M++){const U=e.x0+(y+(l?0:M*r)+r/2)*e.cw,W=e.y0-(R+(l?M*r:0)+r/2)*e.rh,G=e.rh*r*.5;for(const[z,O]of[[0,0],[-G,-G],[G,-G],[-G,G],[G,G]])if(!this._shapeHides(U+z,W+O))return!0}return!1},d=(R,y)=>{if(R<0||y<0||R+h>e.rowsN||y+c>e.colsN||u(R,y))return!1;for(let M=-1;M<=h;M++){const U=R+M;if(!(U<0||U>=e.rowsN))for(let W=-1;W<=c;W++){const G=y+W;if(!(G<0||G>=e.colsN)&&e.occ[U*e.colsN+G]!==-1)return!1}}return!0};let p=null;for(let R=0;R<4&&!p;R++){for(let y=0;y<160;y++){const M=Math.floor(Math.random()*(e.rowsN-h+1)),U=Math.floor(Math.random()*(e.colsN-c+1));if(d(M,U)){p=[M,U];break}}if(!p)for(let y=0;y<3&&e.order.length;y++)this._wallBreak(e.order.shift())}if(!p)return;const[_,v]=p,g=e.nextId++,m=[];for(let R=0;R<h;R++)for(let y=0;y<c;y++){const M=(_+R)*e.colsN+v+y;e.occ[M]=g,m.push(M)}const T=this.time,b=e.rh*r*1.62,S=[],E=r>=5&&(this.keywords.has(dn(t))||Math.random()<.35)?1:0;[...n].forEach((R,y)=>{const M=this._allocParticle();M<0||(this.state[M]=ve,this.grp[M]=0,this.pslot[M]=this.atlas.slot(R,this._k("mono")),this.ptint[M]=0,this.paccent[M]=E,this.tx[M]=e.x0+(v+(l?0:y*r)+r/2)*e.cw,this.ty[M]=e.y0-(_+(l?y*r:0)+r/2)*e.rh,this.tz[M]=0,this.trot[M]=this.rot[M]=0,this.tsize[M]=this.size[M]=b,this.talpha[M]=r>=5?1:.6+Math.random()*.4,this.px[M]=this.tx[M]+(Math.random()-.5)*e.cw*Math.min(10,r*2),this.py[M]=this.ty[M],this.pz[M]=0,this.vx[M]=this.vy[M]=this.vz[M]=0,this.alpha[M]=0,this.delay[M]=T+y*.03,this.birth[M]=this.delay[M],this.level[M]=.2,this.words.push(M),S.push(M))}),e.words.set(g,{cells:m,idx:S}),e.order.push(g),this.metaDirty=!0,this.onTransition?.(r>=5?.3:.1);let A=0,C=0;for(let R=0;R<e.occ.length;R++)e.occ[R]!==-2&&C++,e.occ[R]>=0&&A++;if(A/C>.45)for(;e.order.length>1&&A/C>.3;){const R=e.order.shift();A-=e.words.get(R)?.cells.length||0,this._wallBreak(R)}}_wordK(t,e=[.45,.68,.82,.92,.98]){const n=Math.random(),i=dn(t);let r=[1,2,3,5,8,12][e.findIndex(o=>n<o)]??12;return(this.keywords.has(i)||this.rms>.7)&&(r=Math.max(r,5)),oa.has(i)||i.length<=2?r=Math.min(r,2):i.length<=3&&(r=Math.min(r,3)),r}_spawnLetters(t,e,n,{accent:i=0,alpha:a=1}={}){const r=this.time,o=[];return[...t].forEach((l,c)=>{const h=this._allocParticle();if(h<0)return;const u=n(c);this.state[h]=ve,this.grp[h]=0,this.pslot[h]=this.atlas.slot(l,this._k("mono")),this.ptint[h]=0,this.paccent[h]=i,this.tx[h]=u.tx,this.ty[h]=u.ty,this.px[h]=u.px??u.tx,this.py[h]=u.py??u.ty,this.tz[h]=this.pz[h]=0,this.trot[h]=this.rot[h]=0,this.tsize[h]=this.size[h]=e,this.talpha[h]=a,this.alpha[h]=0,this.vx[h]=this.vy[h]=this.vz[h]=0,this.delay[h]=r+c*.03,this.birth[h]=this.delay[h],this.level[h]=.2,o.push(h)}),this.metaDirty=!0,o}_placeFlowWord(t){this.wall||this._wallInit();const e=this.wall,n=this.wallUpper?t.toUpperCase():t,i=[...n].length;return this.flowMode==="sedimento"?this._placeSediment(t,n,i,e):this._placeScore(t,n,i,e)}_placeSediment(t,e,n,i){let a=Math.min(5,this._wordK(t,[.42,.7,.88,1,1]));for(;a>1&&n*a>i.colsN*.9;)a--;const r=Math.min(i.colsN,n*a+(a>1?1:0));i.sky=i.sky||new Int32Array(i.colsN);let o=0,l=1/0;for(let d=0;d<48;d++){const p=Math.floor(Math.random()*(i.colsN-r+1));if(d<44&&this._crossesSeam(i.x0+p*i.cw,i.x0+(p+r)*i.cw,i.cw*.5))continue;let _=0;for(let g=p;g<p+r;g++)_=Math.max(_,i.sky[g]);const v=_+Math.random()*1.5;v<l&&(l=v,o=p)}const c={text:e,k:a,c0:o,wC:r,idx:[],accent:a>=5&&Math.random()<.4?1:0},h=i.rh*a*1.62;c.idx=this._spawnLetters(e,h,()=>({tx:0,ty:0}),{accent:c.accent,alpha:a>=5?1:.8}),this.flow.push(c),this._restack(!0,c);let u=0;for(let d=0;d<i.colsN;d++)u=Math.max(u,i.sky[d]);if(u>i.rowsN*.5){const d=Math.max(1,Math.ceil(this.flow.length*.25));for(const p of this.flow.splice(0,d))this._breakLetters(p.idx,this.time,i.cw*4);this._restack(!1),this.onTransition?.(.12)}}_restack(t,e=null){const n=this.wall;t||n.sky.fill(0);const i=t?[e]:this.flow;for(const a of i){let r=0;for(let l=a.c0;l<a.c0+a.wC;l++)r=Math.max(r,n.sky[l]);for(let l=a.c0;l<a.c0+a.wC;l++)n.sky[l]=r+a.k;const o=-n.y0+(r+a.k/2)*n.rh;a.idx.forEach((l,c)=>{this.tx[l]=n.x0+(a.c0+c*a.k+a.k/2)*n.cw,this.ty[l]=o,this.px[l]=this.tx[l],this.py[l]=t?Math.min(this.H/2,o+(5+a.k)*n.rh):o})}}_placeScore(t,e,n,i){if(!this.lanes){const p=[1,3,2,5,1];let _=(p.reduce((v,g)=>v+g*i.rh,0)+i.rh*2.6*(p.length-1))/2;this.lanes=p.map((v,g)=>{const m={k:v,y:_-v*i.rh/2,v:this.H*(.4/(.6+v*.3))*(g%2?1:1.15),cur:0,tail:-1/0};return _-=v*i.rh+i.rh*2.6,m})}const a=this._wordK(t,[.4,.62,.8,.95,1]),r=this.lanes.slice().sort((p,_)=>Math.abs(p.k-a)-Math.abs(_.k-a)||p.tail-_.tail)[0],o=r.k,l=i.rh*o*1.62,c=i.cw*o,h=c*n,u=Math.max(this.W*(-.1+Math.random()*.3),r.tail+c*1.2);r.tail=u+h;const d={lane:r,x:u,width:h,adv:c,idx:[]};d.idx=this._spawnLetters(e,l,p=>({tx:u+c*(p+.5),ty:r.y}),{accent:o>=5&&Math.random()<.5?1:0,alpha:o>=3?1:.8}),this.flow.push(d)}_flowUpdate(t){if(this.flowMode==="partitura"){this.flowLead=0;for(const e of this.lanes||[]){const n=Math.max(0,e.tail-this.W/2)/(this.W*.25);e.cur=e.v*(1+n),e.tail-=e.cur*t,this.flowLead=Math.max(this.flowLead,e.cur*.2)}for(let e=this.flow.length-1;e>=0;e--){const n=this.flow[e];if(n.x-=n.lane.cur*t,n.idx.forEach((i,a)=>{this.state[i]===ve&&(this.tx[i]=n.x+n.adv*(a+.5),this.px[i]=this.tx[i])}),n.x+n.width<-this.W/2-n.adv){for(const i of n.idx)this.state[i]===ve&&(this.state[i]=Pe,this.alpha[i]=0,this.pslot[i]=-1);this.flow.splice(e,1)}}}}clearFlow(){for(const t of this.flow)this._breakLetters(t.idx,this.time,(this.wall?.cw||10)*8);this.flow=[],this.lanes=null,this.wall&&(this.wall.sky=null)}_wallBreak(t){const e=this.wall,n=e&&e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);this._breakLetters(n.idx,this.time,e.cw*10),e.words.delete(t),e.order&&(e.order=e.order.filter(i=>i!==t))}}breakWordsOverShape(){const t=this.wall||{words:new Map};if(!this.shape||!this.backdrop)return;const e=n=>{const i=this.tsize[n]*.32;for(const[a,r]of[[0,0],[-i,-i],[i,-i],[-i,i],[i,i]])if(!this._shapeHides(this.tx[n]+a,this.ty[n]+r))return!0;return!1};for(const[n,i]of[...t.words])i.idx.some(a=>this.state[a]===ve&&e(a))&&this._wallBreak(n);for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].idx.some(i=>this.state[i]===ve&&e(i))&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}dissolveBackdrop(t=2.6){const e=this.backdrop,n=this.time;if(e){for(const i of e.cells){if(i.i<0)continue;const a=i.i;if(i.i=-1,this.state[a]!==Tn)continue;this.state[a]=ve;const r=n+Math.random()*t;this.breaking.push({i:a,jumpAt:r,at:r+.25+Math.random()*.3,span:e.cw*8})}this.clearWallFx()}}_wallEvict(t){const e=this.wall,n=e.words.get(t);if(n){for(const i of n.cells)e.occ[i]===t&&(e.occ[i]=-1);for(const i of n.idx)this.state[i]===ve&&(this.state[i]=Pe,this.vy[i]=-10-Math.random()*20,this.life[i]=0);e.words.delete(t)}}placeWord(t){const e=String(t).replace(/^[^\p{L}\p{N}¿¡]+|[^\p{L}\p{N}?!]+$/gu,"");if(!e)return;if(this.maskNext=0,this.sparseMode){this._placeSparse(e);return}if(this.artistWall){this._placeArtistWord(e);return}if(this.flowMode){this._placeFlowWord(e);return}if(this.wordsToBackdrop&&this.backdropOn){this._bdWrite(e);return}if(this.wallMode){const E=this.keywords.has(dn(e))||this.rms>.55||e.length>=9&&Math.random()<.3;this._placeWallWord(e,E);return}const n=this.atlas,a=Xt(this.H*.034,20,52)*(.72+Math.pow(Math.random(),1.8)*1.05),r=[...this._u(e)].map(E=>n.slot(E,this._k("serif"))),o=r.reduce((E,A)=>E+n.adv(A)*a,0),l=this.W*.05,c=this.H*.07,h=a*.35;let u=null,d=1/0;for(let E=0;E<56&&d>0;E++){const A=-this.W/2+l+o/2+Math.random()*Math.max(1,this.W-2*l-o),C=-this.H/2+c+Math.random()*(this.H-2*c),R={x0:A-o/2-h,x1:A+o/2+h,y0:C-a*.45-h,y1:C+a*.45+h};let y=0;for(const M of this.wordRects){const U=Math.min(R.x1,M.x1)-Math.max(R.x0,M.x0),W=Math.min(R.y1,M.y1)-Math.max(R.y0,M.y0);U>0&&W>0&&(y+=U*W*M.w)}y<d&&(d=y,u={x:A,y:C,r:R})}for(const E of this.wordRects)E.w*=.995;if(d>0){const E=u.r;this.wordRects=this.wordRects.filter(A=>{const C=Math.min(E.x1,A.x1)>Math.max(E.x0,A.x0)&&Math.min(E.y1,A.y1)>Math.max(E.y0,A.y0);return C&&this._breakLetters(A.idx||[],this.time,a),!C})}const p={...u.r,w:1,idx:[]};this.wordRects.push(p),this.wordRects.length>700&&this.wordRects.shift();const _=this.time,v=(Math.random()-.5)*.06,g=.42+Math.random()*.45,m=Xt(Math.max(.15,this.rms),0,1),T=Math.random(),b=(T-.5)*40;let S=u.x-o/2;r.forEach((E,A)=>{const C=n.adv(E)*a,R=this._allocParticle();if(R<0)return;this.state[R]=ve,this.grp[R]=T,this.slot[R]=E,this.pslot[R]=-1,this.tint[R]=Math.random()*.25,this.accent[R]=0;const y=S+C/2-u.x;this.tx[R]=u.x+y*Math.cos(v),this.ty[R]=u.y+y*Math.sin(v),this.tz[R]=b,this.trot[R]=v,this.tsize[R]=a,this.talpha[R]=g,this.px[R]=this.tx[R],this.py[R]=this.ty[R]-a*.25,this.pz[R]=this.tz[R],this.vx[R]=this.vy[R]=this.vz[R]=0,this.rot[R]=v,this.size[R]=a,this.alpha[R]=0,this.delay[R]=_+A*.035,this.birth[R]=this.delay[R],this.level[R]=m*.6,this.words.push(R),p.idx.push(R),S+=C}),this.metaDirty=!0}clearWords(){for(const t of this.words)this.state[t]===ve&&(this.state[t]=Pe,this.vx[t]=(Math.random()-.5)*40,this.vy[t]=(Math.random()-.5)*40,this.life[t]=0);this.words=[],this.wordRects=[],this.wall=null,this.wordBufs.clear(),this.wordSeen.clear()}_wallFxStep(t,e=[]){const n=this.backdrop;if(!n)return;let i=!1;for(let a=this.bigWords.length-1;a>=0;a--)t>this.bigWords[a].until&&(this._breakLetters(this.bigWords[a].idx,t,n.cw*6),this.bigWords.splice(a,1),i=!0);t>=this.fxNext&&(this.fxNext=t+2+Math.random()*2.5,this.bigWords.length<5&&this._spawnBigWord(t,e)&&(i=!0,this.onTransition?.(.25))),i&&this.fxVer++}_spawnBigWord(t,e=[]){const n=this.backdrop,i=this.corpus.slice(-1600).split(/\s+/).map(u=>u.replace(/[^\p{L}\p{N}]/gu,"")).filter(u=>u.length>=3&&u.length<=10);if(!i.length)return!1;const a=i.filter(u=>this.keywords.has(dn(u))),r=a.length&&Math.random()<.5?a:i.slice(-40),o=this._u(r[Math.floor(Math.random()*r.length)]),l=Math.random();let c=l<.55?2:l<.85?3:4;for(;c>1&&o.length*c>n.colsN*.6;)c--;if(c<2||c>n.rowsN/3)return!1;const h=[...o].length;for(let u=0;u<24;u++){const d=Math.floor(Math.random()*(n.rowsN-c+1)),p=Math.floor(Math.random()*(n.colsN-h*c+1));if(this.bigWords.some(m=>p<m.c0+m.len*m.k+2&&p+h*c+2>m.c0&&d<m.r0+m.k+1&&d+c+1>m.r0)||this._crossesSeam(n.x0+p*n.cw,n.x0+(p+h*c)*n.cw,n.cw)||this._bigWordBlocked(d-1,p-1,c+2,h*c+2,e))continue;const v=[],g=this.keywords.has(dn(o))||Math.random()<.18?1:0;return[...o].forEach((m,T)=>{const b=n.cells[d*n.colsN+p+T*c];if(!b)return;const S=this._allocParticle(!1);S<0||(this.state[S]=ve,this.grp[S]=0,this.tx[S]=b.x+(c-1)*n.cw/2,this.ty[S]=b.y-(c-1)*n.rh/2,this.tz[S]=0,this.px[S]=this.tx[S]+(Math.random()-.5)*n.cw*c*2,this.py[S]=this.ty[S],this.pz[S]=0,this.trot[S]=this.rot[S]=0,this.tsize[S]=this.size[S]=n.size*c,this.talpha[S]=1,this.alpha[S]=0,this.pslot[S]=this.atlas.slot(m,n.kind),this.ptint[S]=0,this.paccent[S]=g,this.delay[S]=t+T*.05,this.birth[S]=this.delay[S],this.level[S]=.1,v.push(S))}),this.bigWords.push({c0:p,r0:d,k:c,len:h,idx:v,until:t+9+Math.random()*10}),this.metaDirty=!0,!0}return!1}_bigWordBlocked(t,e,n,i,a){const r=this.backdrop,o=this.wmask,l=this.shape;for(let c=Math.max(0,t);c<Math.min(r.rowsN,t+n);c++)for(let h=Math.max(0,e);h<Math.min(r.colsN,e+i);h++){const u=c*r.colsN+h;if(o&&o.m.length===r.cells.length&&o.m[u]===1)return!0;const d=r.cells[u];if(a.length&&this._inHoles(d.x,d.y,r.cw*.5,a)||l&&l.pol==="positivo"!==this._shapeHides(d.x,d.y))return!0}return!1}_fxRecompute(t=[]){const e=this.backdrop,n=this.wmask;for(let i=this.bigWords.length-1;i>=0;i--){const a=this.bigWords[i];this._bigWordBlocked(a.r0,a.c0,a.k,a.len*a.k,t)&&(this._breakLetters(a.idx,this.time,e.cw*3),this.bigWords.splice(i,1))}if(e.fx.fill(0),n&&n.any&&n.m.length===e.fx.length)for(let i=0;i<n.m.length;i++)n.m[i]===1&&(e.fx[i]=2);for(const i of this.bigWords)for(let a=i.r0;a<Math.min(e.rowsN,i.r0+i.k);a++)for(let r=i.c0;r<Math.min(e.colsN,i.c0+i.len*i.k);r++)e.fx[a*e.colsN+r]=1;e.fxVer=this.fxVer}_maskUpdate(t){const e=this.backdrop||this._bdGeom();let n=this.wmask;(!n||n.colsN!==e.colsN||n.rowsN!==e.rowsN||n.cw!==e.cw||n.top!==e.top)&&(n=this.wmask={x0:e.x0,top:e.top,cw:e.cw,rh:e.rh,colsN:e.colsN,rowsN:e.rowsN,m:new Uint8Array(e.colsN*e.rowsN),any:!1}),n.m.fill(0),n.any=!1;const i=new Set;for(const h of this.breaking)i.add(h.i);const a=new Set;for(const h of this.bigWords)for(const u of h.idx)a.add(u);const r=(h,u,d,p,_,v=0)=>{const g=Math.max(0,Math.floor((h-d-v-n.x0)/n.cw)),m=Math.min(n.colsN-1,Math.floor((h+d-n.x0)/n.cw)),T=Math.max(0,Math.floor((n.top-u-p)/n.rh)),b=Math.min(n.rowsN-1,Math.floor((n.top-u+p)/n.rh));for(let S=T;S<=b;S++)for(let E=g;E<=m;E++)n.m[S*n.colsN+E]!==1&&(n.m[S*n.colsN+E]=_);T<=b&&g<=m&&(n.any=!0)},o=this.state,l=this.atlas,c=this.flowMode==="partitura";for(let h=1;h<this.N;h++)if(o[h]===ve){if(i.has(h)||this.talpha[h]<=.01)continue;const d=this.tsize[h],p=this.pslot[h]>=0?this.pslot[h]:this.slot[h],_=l.adv(p)*d/2+n.cw*.25,v=d*.31+n.rh*.25,g=a.has(h)?2:1;r(this.tx[h],this.ty[h],_,v,g,c?this.flowLead:0);const m=Math.abs(this.px[h]-this.tx[h]),T=Math.abs(this.py[h]-this.ty[h]);(m>n.cw*.5||T>n.rh*.5)&&r((this.px[h]+this.tx[h])/2,(this.py[h]+this.ty[h])/2,_+m/2,v+T/2,g)}if(this.line)for(const h of this.line.rows)for(const u of h){if(u.i<0||o[u.i]!==ms)continue;const d=this.tsize[u.i];r(this.tx[u.i],this.ty[u.i],l.adv(this.slot[u.i])*d/2+n.cw*.25,d*.36+n.rh*.25,1)}if(n.any)for(const h of this.breaking){const u=h.i;if(t>=h.at||a.has(u))continue;const d=Math.floor((this.px[u]-n.x0)/n.cw),p=Math.floor((n.top-this.py[u])/n.rh);d>=0&&d<n.colsN&&p>=0&&p<n.rowsN&&n.m[p*n.colsN+d]&&(h.jumped=!0,h.at=t)}}clearWallFx(){for(const t of this.bigWords)this._breakLetters(t.idx,this.time,(this.backdrop?.cw||10)*6);this.bigWords=[],this.fxVer++}_breakLetters(t,e,n){for(const i of t)this.state[i]===ve&&(this.tx[i]+=(Math.random()-.5)*n,this.ty[i]+=(Math.random()-.5)*n*.35,this.breaking.push({i,at:e+.25+Math.random()*.35}))}_breakingUpdate(t){if(!this.breaking.length)return;const e=[];for(const n of this.breaking){if(n.jumpAt!=null&&!n.jumped&&t>=n.jumpAt&&(n.jumped=!0,this.tx[n.i]+=(Math.random()-.5)*n.span,this.ty[n.i]+=(Math.random()-.5)*n.span*.35,this.onTransition?.(.12)),t<n.at){e.push(n);continue}if(this.state[n.i]===ve){if(this.state[n.i]=Pe,this.pslot[n.i]=-1,n.fall){this.keepFall[n.i]=1,this.life[n.i]=0,this.vx[n.i]=(Math.random()-.5)*50,this.vy[n.i]=-(10+Math.random()*60);continue}this.alpha[n.i]=0,this.keepFall[n.i]=0}}this.breaking=e}_sparseWallPick(){const t=this.sparseCfg?.reparto;if(!Array.isArray(t)||!this.walls.length)return-1;const e=this.H*1.2,n=this.walls.map((_,v)=>({..._,i:v})).filter(_=>_.x1-_.x0>=e),i=n.length?n:this.walls.map((_,v)=>({..._,i:v})),a=[...new Set(i.map(_=>_.wi))],r=a.map(_=>Math.max(0,+t[_]||0)),o=r.reduce((_,v)=>_+v,0);if(o<=0)return-1;const l=this.sparseWallN||(this.sparseWallN={}),c=a.reduce((_,v)=>_+(l[v]||0),0)+1;let h=-1,u=-1/0;a.forEach((_,v)=>{if(!r[v])return;const g=r[v]/o*c-(l[_]||0)+Math.random()*.01;g>u&&(u=g,h=_)}),l[h]=(l[h]||0)+1;const d=i.filter(_=>_.wi===h);let p=Math.random()*d.reduce((_,v)=>_+v.x1-v.x0,0);return(d.find(_=>(p-=_.x1-_.x0)<=0)||d[d.length-1]).i}_sparseFigure(){const t=["circulo","espiral","diagonal","onda","columna","constelacion"],e=t[Math.floor(Math.random()*t.length)];let n=this.wallFront||0;const i=this._sparseWallPick();if(i>=0)n=i;else if(this.walls.length>1&&Math.random()>=.5){const u=Math.max(...this.walls.map(v=>v.x1-v.x0))*.3,d=this.walls.map((v,g)=>g).filter(v=>v!==n&&this.walls[v].x1-this.walls[v].x0>=u);d.length||d.push(n);const p=d.reduce((v,g)=>v+(this.walls[g].x1-this.walls[g].x0),0);let _=Math.random()*p;n=d.find(v=>(_-=this.walls[v].x1-this.walls[v].x0)<=0)??d[d.length-1]}const a=this.walls[n],r=a.x1-a.x0,o=(a.x0+a.x1)/2,l=e==="circulo"||e==="espiral"?this.H*.75:e==="columna"?this.H*.35:r*.36,c=Math.max(r*.15,r/2-l),h={kind:e,n:0,total:7+Math.floor(Math.random()*4),wx:o,ww:r,cx:o+(Math.random()*2-1)*c,cy:(Math.random()-.5)*this.H*.2,rot:Math.random()*Math.PI*2,last:null,sc:1};if(this.sparseKeep){h.sc=.5;const u=[];for(const p of new Set(this.sparse.map(_=>_.para))){const _=this.sparse.filter(v=>v.para===p);u.push([_.reduce((v,g)=>v+g.x,0)/_.length,_.reduce((v,g)=>v+g.y,0)/_.length])}let d=-1;for(let p=0;p<40;p++){const _=(Math.random()-.5)*this.W*.7,v=(Math.random()-.5)*this.H*.6,g=u.length?Math.min(...u.map(([m,T])=>Math.hypot((m-_)/this.W,(T-v)/this.H))):Math.random();g>d&&(d=g,h.cx=_,h.cy=v)}}return h}_sparsePoint(t){const e=t.n,n=t.total,i=e/Math.max(1,n-1),a=(t.ww??this.W)*t.sc,r=this.H*t.sc;switch(t.kind){case"circulo":{const o=t.rot+e/n*Math.PI*2;return[t.cx+Math.cos(o)*r*.42,t.cy+Math.sin(o)*r*.3]}case"espiral":{const o=t.rot+e*.9,l=r*(.05+.04*e);return[t.cx+Math.cos(o)*l*1.4,t.cy+Math.sin(o)*l]}case"diagonal":return[t.cx+(i-.5)*a*.62,t.cy+(.5-i)*r*.6*(t.rot>Math.PI?1:-1)];case"onda":return[t.cx+(i-.5)*a*.66,t.cy+Math.sin(i*Math.PI*2+t.rot)*r*.22];case"columna":return[t.cx+(e%2?1:-1)*a*.04,t.cy*(1-t.sc)+(.42-i*.84)*r];default:{const o=t.last||[t.cx,t.cy];t.rot+=(Math.random()-.5)*1.4;let l=o[0]+Math.cos(t.rot)*a*.11,c=o[1]+Math.sin(t.rot)*r*.17;return(Math.abs(l-t.cx)>a*.34||Math.abs(c-t.cy)>r*.32||Math.abs(l-(t.wx??0))>(t.ww??this.W)*.42||Math.abs(c)>this.H*.4)&&(t.rot=Math.atan2(t.cy-o[1],t.cx-o[0])+(Math.random()-.5)*.8,l=o[0]+Math.cos(t.rot)*a*.11,c=o[1]+Math.sin(t.rot)*r*.17),[l,c]}}}_sparseLets(t){const e=Xt(+this.sparseCfg.aparecen||100,5,100);if(e>=100||this.sparseKeep)return!0;const n=dn(t);if(this.keywords.has(n))return!0;const i=oa.has(n)||n.length<=2,a=Xt(i?(e-50)/50:e/50,0,1),r=this.sparseAcc||(this.sparseAcc={enlace:0,peso:1}),o=i?"enlace":"peso";return r[o]+=a,r[o]<1?!1:(r[o]-=1,!0)}_placeSparse(t){const e=this.time;if(!this._sparseLets(t)){/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++;return}(!this.sparseFig||this.sparseFig.n>=this.sparseFig.total)&&(this.sparseFig=this._sparseFigure(),this.sparseFig.id=this.sparseFigN=(this.sparseFigN||0)+1,this.sparseKeep&&(this.sparseFig.total=14+Math.floor(Math.random()*8)));const n=this.sparseFig;let[i,a]=this._sparsePoint(n);n.n++,n.last=[i,a];const r=Xt(this.H*.034,18,48)*1.3,o=Math.random(),l=dn(t),c=this.keywords.has(l),h=this.sparseCfg.tamanos;let u;h==="iguales"?u=1:h==="poca"?u=c||o>.75?2:1:h==="mucha"?u=o>.95?5:c||o>.86?4:o>.7?3:o>.48?2:1:u=c||o>(this.sparseKeep?.93:.86)?3:o>(this.sparseKeep?.72:.6)?2:1,(oa.has(l)||l.length<=2)&&(u=1);const d=r*u,p=[...this._u(t)].map(O=>this.atlas.slot(O,this._k("mono"))),_=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*d,v=this.atlas.adv(this.atlas.slot("M",this._k("mono")))*r,g=r*1.1,m=_*p.length,T=(n.wx??0)-(n.ww??this.W)/2,b=(n.wx??0)+(n.ww??this.W)/2,S=O=>Math.round((Xt(O,T+m/2+v,Math.max(T+m/2+v,b-m/2-v))-m/2)/v)*v+m/2,E=O=>Math.round(Xt(O,-this.H/2+d,this.H/2-d)/g)*g;i=S(i),a=E(a);const A=(O,H,B)=>Math.abs(O.y-B)<(O.k*r+d)*.62&&Math.abs(O.x-H)<(O.w+m)/2+v,C=(O,H)=>{if(!this.shape||!this.backdrop||!this.backdropOnlyShape)return!1;const B=d*.32;for(let $=0;$<p.length;$++){const rt=O-m/2+_*($+.5);for(const[at,lt]of[[0,0],[-B,-B],[B,-B],[-B,B],[B,B]])if(!this._shapeHides(rt+at,H+lt))return!0}return!1},R=(O,H)=>this.reservedFrac.some(B=>(O+m/2)/this.W+.5>B.x0&&(O-m/2)/this.W+.5<B.x1&&(H+d/2)/this.H+.5>B.y0&&(H-d/2)/this.H+.5<B.y1),y=(O,H)=>!this.sparse.some(B=>A(B,O,H))&&!C(O,H)&&!R(O,H);let M=y(i,a);for(let O=1;O<=12&&!M;O++){const H=E(a+(O%2?1:-1)*Math.ceil(O/2)*g*Math.max(1,u));y(i,H)&&(a=H,M=!0)}if(!M){let O=null,H=1/0;for(let B=0;B<160;B++){const $=.15+B/160*.85,rt=S(i+(Math.random()-.5)*this.W*$),at=E(a+(Math.random()-.5)*this.H*$),lt=Math.hypot((rt-i)/this.W,(at-a)/this.H);lt<H&&y(rt,at)&&(H=lt,O=[rt,at])}O&&([i,a]=O,M=!0)}if(!M)for(let O=this.sparse.length-1;O>=0;O--)A(this.sparse[O],i,a)&&this._breakSparse(this.sparse.splice(O,1)[0],e);const U=[];p.forEach((O,H)=>{const B=this._allocParticle(!1);B<0||(this.state[B]=ve,this.grp[B]=0,this.tx[B]=i-m/2+_*(H+.5),this.ty[B]=a,this.tz[B]=0,this.px[B]=this.tx[B]+(Math.random()-.5)*v*2*u,this.py[B]=this.ty[B]+(Math.random()-.5)*g*.5,this.pz[B]=0,this.trot[B]=this.rot[B]=0,this.tsize[B]=this.size[B]=d,this.talpha[B]=1,this.alpha[B]=0,this.pslot[B]=O,this.ptint[B]=0,this.paccent[B]=u===3?1:0,this.delay[B]=e+H*.0225,this.birth[B]=this.delay[B],this.level[B]=.1,U.push(B))});const W=this.sparseKeep>0,G=Math.max(2,+this.sparseCfg.vida||13);this.sparse.push({idx:U,x:i,y:a,k:u,w:m,para:this.sparsePara,fig:n.id,sent:this.sparseSent,until:W?1/0:e+G*(.77+Math.random()*.46)}),/[.?!…]["»”)]?$/.test(t)&&this.sparseSent++,this.metaDirty=!0,this.onTransition?.(.18);const z=W?160:this.sparseMax;for(;this.sparse.length>z;)this._breakSparse(this.sparse.shift(),e)}newParagraph(){if(this.sparsePara++,this.sparseSent++,this.sparseFig=null,!this.sparseKeep)return;const t=[...new Set(this.sparse.map(e=>e.para))];for(;t.length>=this.sparseKeep;){const e=t.shift();for(let n=this.sparse.length-1;n>=0;n--)this.sparse[n].para===e&&this._breakSparse(this.sparse.splice(n,1)[0],this.time)}}_breakSparse(t,e){this._breakLetters(t.idx,e,this.H*.12),this.onTransition?.(.22)}_sparseUpdate(t){for(let e=this.sparse.length-1;e>=0;e--)t>this.sparse[e].until&&this._breakSparse(this.sparse.splice(e,1)[0],t)}wipe(){this.setBackdrop(!1,{fall:!1});for(let t=1;t<this.N;t++)this.keepFall[t]=0,this.state[t]===Pe&&this.rest[t]>0&&this._unrest(t);this.setSceneDensity(0)}clearSparse(){for(const t of this.sparse)this._breakLetters(t.idx,this.time,this.H*.12);this.sparse=[],this.sparseFig=null}stats(){let t=0,e=0,n=0;for(let i=0;i<this.N;i++)this.state[i]===ms?t++:this.state[i]===Yn?e++:(this.state[i]===di||this.state[i]===ve)&&n++;return{total:this.N,visible:this.visible||0,line:t,figure:e,words:n,mode:this.phys.modo,figureName:this.figure?.name||"—",atlas:`${this.atlas.next}/${this.atlas.capacity}`}}}const Xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Og=new Fc(-1,1,1,-1,0,1);class kg extends un{constructor(){super(),this.setAttribute("position",new kn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kn([0,2,0,0,2,0],2))}}const Bg=new kg;class Lo{constructor(t){this._mesh=new ln(Bg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Og)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qc extends ls{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=As.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Lo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Bl extends ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class zg extends ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Zt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qc(Xc),this.copyPass.material.blending=Un,this.clock=new Gc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bl!==void 0&&(r instanceof Bl?n=!0:r instanceof zg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gg extends ls{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Yt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Vg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class is extends ls{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Zt(t.x,t.y):new Zt(256,256),this.clearColor=new Yt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(a,r,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(a,r,{type:Fn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new hn(a,r,{type:Fn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),r=Math.round(r/2)}const o=Vg;this.highPassUniforms=As.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Zt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xc;this.copyUniforms=As.clone(h.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:br,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Yt,this.oldClearAlpha=1,this.basic=new Co,this.fsQuad=new Lo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Zt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Zt(.5,.5)},direction:{value:new Zt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}is.BlurDirectionX=new Zt(1,0);is.BlurDirectionY=new Zt(0,1);const Wg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $g extends ls{constructor(){super();const t=Wg;this.uniforms=As.clone(t.uniforms),this.material=new Sg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Lo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Xg(s,t,e,n={}){const i=s.getSize(new Zt),a=new Hg(s);a.addPass(new Gg(t,e));const r=new is(i,n.bloomStrength??.55,n.bloomRadius??.32,n.bloomThreshold??.9);a.addPass(r);const o=new qc(Rg);return o.uniforms.uGrain.value=n.grain??.055,o.uniforms.uAberration.value=n.aberration??.0022,a.addPass(o),a.addPass(new $g),{composer:a,bloom:r,film:o,setSize(l,c){a.setSize(l,c),r.setSize(l,c)},render(l){o.uniforms.uTime.value=l,a.render()}}}class qg{constructor(t,e={}){this.url=t,this.handlers=e,this.ws=null,this.backoff=500,this.open=!1,this.lastMessage=0,this._connect(),this._watch=setInterval(()=>{this.open&&performance.now()-this.lastMessage>15e3&&this.send({type:"ping",t:Date.now()}),this.open&&performance.now()-this.lastMessage>3e4&&this.ws?.close()},5e3)}_connect(){let t;try{t=new WebSocket(this.url)}catch{this._schedule();return}this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=500,this.lastMessage=performance.now(),this.handlers.open?.()},t.onmessage=e=>{this.lastMessage=performance.now();let n;try{n=JSON.parse(e.data)}catch{return}const i=this.handlers[n.type];if(i)try{i(n)}catch(a){console.error("[ws] handler",n.type,a)}},t.onclose=()=>{const e=this.open;this.open=!1,e&&this.handlers.close?.(),this._schedule()},t.onerror=()=>{}}_schedule(){clearTimeout(this._t),this._t=setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*1.7,5e3)}send(t){return this.open&&this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}}const dr="charlas-sys.pase";class jg{constructor(t,e={}){this.url=t,this.handlers=e,this.open=!1,this.desde=-1,this.ajustesN=-1,this.enVivo=null,this.pase="";try{this.pase=sessionStorage.getItem(dr)||""}catch{}this._ui(),this._start()}send(){return!0}async _post(t,e){const n=await fetch(`${this.url}${this.url.includes("?")?"&":"?"}a=${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),cache:"no-store"});let i={};try{i=await n.json()}catch{}return{status:n.status,j:i}}async _start(){try{const{status:t,j:e}=await this._post("estado",{});if(t===200&&e.configurado===!1)return this._gate("Falta configurar la página: en el servidor, copiar config.ejemplo.php como config.php y elegir las claves.",!1)}catch{}this.pase?this._poll():this._gate("")}_ui(){const t=document.createElement("form");t.id="ver-gate",t.innerHTML='<p data-msg></p><input type="password" autocomplete="current-password" placeholder="Contraseña" aria-label="Contraseña"><button type="submit">Entrar</button><p class="err" data-err></p>',t.addEventListener("submit",r=>{r.preventDefault(),this._login(t.querySelector("input").value)});const e=document.createElement("div");e.id="ver-chip";const n=new URLSearchParams(location.search),i=n.get("formato")==="pantalla",a=document.createElement("button");a.id="ver-vista",a.type="button",a.textContent=i?"Vista: mi pantalla · ver la sala completa":"Vista: sala completa · ajustar a mi pantalla",a.addEventListener("click",()=>{i?n.delete("formato"):n.set("formato","pantalla"),location.search=n.toString()}),document.body.append(t,e,a),this.gate=t,this.chip=e}_gate(t,e=!0){clearTimeout(this._t),this.gate.querySelector("[data-msg]").textContent=t||"Show en vivo. Escribí la contraseña para entrar.",this.gate.querySelector("input").style.display=e?"":"none",this.gate.querySelector("button").style.display=e?"":"none",this.gate.classList.add("on"),e&&this.gate.querySelector("input").focus()}async _login(t){const e=this.gate.querySelector("[data-err]");e.textContent="";try{const{status:n,j:i}=await this._post("entrar",{clave:t});if(n===200&&i.pase){this.pase=i.pase;try{sessionStorage.setItem(dr,i.pase)}catch{}this.gate.classList.remove("on"),this.gate.querySelector("input").value="",this._poll()}else e.textContent=i.error||`No pude entrar (${n}).`}catch{e.textContent="No pude conectarme. Revisá tu conexión y probá de nuevo."}}_deliver(t){const e=t&&this.handlers[t.type];if(e)try{e(t)}catch(n){console.error("[relé] manejador",t.type,n)}}async _poll(){clearTimeout(this._t);let t=500;try{const{status:e,j:n}=await this._post("sub",{pase:this.pase,desde:this.desde,ajustes_n:this.ajustesN});if(e===401){this.pase="";try{sessionStorage.removeItem(dr)}catch{}return this._setOpen(!1),this._gate("La sesión venció. Escribí la contraseña de nuevo.")}if(e!==200)throw new Error(n.error||`HTTP ${e}`);this._setOpen(!0);const i=n.instantanea,a=i?i.ajustes:n.ajustes;a&&this._deliver({type:"settings",settings:a}),i?.escena&&this._deliver(i.escena),this.ajustesN=n.ajustes_n??this.ajustesN;for(const r of n.eventos||[])this._deliver(r.m);this.desde=n.n??this.desde,this._live(!!n.en_vivo),n.en_vivo||(t=2500)}catch{this._setOpen(!1),this._live(!1,"Sin conexión con la página. Reintentando…"),t=3e3}this._t=setTimeout(()=>this._poll(),document.hidden?Math.max(t,2e3):t)}_setOpen(t){t!==this.open&&(this.open=t,(t?this.handlers.open:this.handlers.close)?.())}_live(t,e=""){const n=e||(t?"● EN VIVO":"La sala no está transmitiendo en este momento");this.chip.textContent!==n&&(this.chip.textContent=n),this.chip.classList.toggle("vivo",t),this.chip.classList.toggle("on",!0),t!==this.enVivo&&(this.enVivo=t,this.handlers.en_vivo?.({en_vivo:t}))}}let fr=null;async function Yg(s,t=new URL("api.php",location.href).href){fr||(fr=fetch(`${t}${t.includes("?")?"&":"?"}a=logos`,{method:"POST",body:"{}",cache:"no-store"}).then(n=>n.ok?n.json():{}).then(n=>n.logos||{}).catch(()=>({})));const e=String(s||"").replace(/^\/+|\/+$/g,"");return((await fr)[e]||[]).map(n=>new URL(n,t).href)}const be=s=>+s.toFixed(1);function Le(s,t,e){return`M ${be(s+e)} ${t} A ${e} ${e} 0 1 0 ${be(s-e)} ${t} A ${e} ${e} 0 1 0 ${be(s+e)} ${t} Z`}function Jn(s,t,e,n,i=0){const a=i*Math.PI/180,r=Math.cos(a)*e,o=Math.sin(a)*e;return`M ${be(s+r)} ${be(t+o)} A ${e} ${n} ${i} 1 0 ${be(s-r)} ${be(t-o)} A ${e} ${n} ${i} 1 0 ${be(s+r)} ${be(t+o)} Z`}function Cn(s){return"M "+s.map(([t,e])=>`${be(t)} ${be(e)}`).join(" L ")+" Z"}function jc(s){return"M "+s.map(([t,e])=>`${be(t)} ${be(e)}`).join(" L ")}function Kg(s,t,e,n,i,a=-Math.PI/2){const r=[];for(let o=0;o<e*2;o++){const l=o%2?i:n,c=a+o*Math.PI/e;r.push([s+Math.cos(c)*l,t+Math.sin(c)*l])}return Cn(r)}function Zg(s,t,e,n,i){const a=[],r=Math.round(e*90);for(let o=0;o<=r;o++){const l=o/r,c=l*e*Math.PI*2,h=n+(i-n)*l;a.push([s+Math.cos(c)*h,t+Math.sin(c)*h])}return jc(a)}function pr(s,t,e,n,i=30,a=482){const r=[];for(let o=0;o<=120;o++){const l=o/120,c=i+(a-i)*l;r.push([c,s+Math.sin(l*e*Math.PI*2+n)*t*(.55+.45*Math.sin(l*Math.PI))])}return jc(r)}function Jg(){const s=[];for(let t=0;t<16;t++){const e=t/16*Math.PI*2,n=128,i=t%2?196:232;s.push({d:`M ${be(256+Math.cos(e)*n)} ${be(256+Math.sin(e)*n)} L ${be(256+Math.cos(e)*i)} ${be(256+Math.sin(e)*i)}`,op:"stroke",width:16})}return s}function Qg(){const s=[];for(let t=0;t<7;t++){const e=t/7*Math.PI*2-Math.PI/2;s.push({d:Jn(256+Math.cos(e)*82,196+Math.sin(e)*82,70,38,e*180/Math.PI),op:"fill"})}return s}const _a={luna:[{d:"M 330 78 A 180 180 0 1 0 330 434 A 220 220 0 0 1 330 78 Z",op:"fill"}],corazon:[{d:"M 256 446 C 120 344 40 262 40 170 C 40 100 95 58 155 58 C 200 58 235 84 256 124 C 277 84 312 58 357 58 C 417 58 472 100 472 170 C 472 262 392 344 256 446 Z",op:"fill"}],gota:[{d:"M 256 42 C 256 42 384 214 384 318 C 384 394 326 456 256 456 C 186 456 128 394 128 318 C 128 214 256 42 256 42 Z",op:"fill"}],ojo:[{d:"M 30 256 Q 256 52 482 256 Q 256 460 30 256 Z",op:"fill"},{d:Le(256,256,92),op:"cut"},{d:Le(256,256,54),op:"fill"}],sol:[{d:Le(256,256,98),op:"fill"},...Jg()],estrella:[{d:Kg(256,268,5,232,94),op:"fill"}],espiral:[{d:Zg(256,256,4.2,10,222),op:"stroke",width:22}],ola:[{d:pr(150,46,1.6,0),op:"stroke",width:20},{d:pr(250,56,1.6,.9),op:"stroke",width:24},{d:pr(352,46,1.6,1.8),op:"stroke",width:20}],arbol:[{d:Cn([[236,470],[242,300],[210,250],[226,244],[252,282],[286,228],[300,236],[270,300],[276,470]]),op:"fill"},{d:Le(256,170,96),op:"fill"},{d:Le(170,214,70),op:"fill"},{d:Le(342,214,70),op:"fill"},{d:Le(196,124,62),op:"fill"},{d:Le(318,124,62),op:"fill"}],pajaro:[{d:"M 34 232 C 116 146 200 156 256 252 C 312 156 396 146 478 232 C 394 202 322 216 272 292 L 256 312 L 240 292 C 190 216 118 202 34 232 Z",op:"fill"}],pez:[{d:"M 70 256 C 150 140 316 140 382 256 C 316 372 150 372 70 256 Z",op:"fill"},{d:"M 376 256 L 474 168 L 446 256 L 474 344 Z",op:"fill"},{d:Le(148,236,13),op:"cut"}],hoja:[{d:"M 256 36 C 384 120 426 300 256 476 C 86 300 128 120 256 36 Z",op:"fill"},{d:"M 256 80 L 256 450",op:"stroke",width:8}],flor:[...Qg(),{d:Le(256,196,46),op:"fill"},{d:"M 256 260 C 250 330 266 400 252 480",op:"stroke",width:14},{d:Jn(300,390,46,18,-30),op:"fill"}],montana:[{d:Cn([[16,452],[168,168],[236,286],[330,104],[496,452]]),op:"fill"},{d:Cn([[330,104],[362,166],[342,158],[326,178],[306,152],[300,162]]),op:"cut"}],llama:[{d:"M 256 28 C 302 118 392 170 382 300 C 374 400 312 472 256 472 C 190 472 130 410 132 320 C 134 250 180 220 190 158 C 220 200 226 240 240 250 C 250 180 230 100 256 28 Z",op:"fill"},{d:"M 256 300 C 286 340 300 380 290 414 C 280 444 232 444 222 414 C 212 380 236 350 256 300 Z",op:"cut"}],mariposa:[{d:Jn(166,190,110,76,-28),op:"fill"},{d:Jn(346,190,110,76,28),op:"fill"},{d:Jn(186,330,74,52,34),op:"fill"},{d:Jn(326,330,74,52,-34),op:"fill"},{d:Jn(256,262,14,120,0),op:"fill"},{d:"M 252 150 C 240 110 214 86 190 76 M 260 150 C 272 110 298 86 322 76",op:"stroke",width:6}],reloj:[{d:Le(256,256,214),op:"fill"},{d:Le(256,256,184),op:"cut"},{d:"M 256 256 L 256 104",op:"stroke",width:18},{d:"M 256 256 L 362 316",op:"stroke",width:22},{d:Le(256,256,20),op:"fill"}],casa:[{d:Cn([[92,472],[92,250],[256,96],[420,250],[420,472]]),op:"fill"},{d:Cn([[220,472],[220,352],[292,352],[292,472]]),op:"cut"},{d:Cn([[138,286],[138,236],[190,236],[190,286]]),op:"cut"},{d:Cn([[322,286],[322,236],[374,236],[374,286]]),op:"cut"}],mano:[{d:Jn(262,340,106,120,0),op:"fill"},{d:"M 196 300 L 176 106",op:"stroke",width:48},{d:"M 244 290 L 238 70",op:"stroke",width:50},{d:"M 290 290 L 302 84",op:"stroke",width:48},{d:"M 330 310 L 362 138",op:"stroke",width:44},{d:"M 172 370 L 90 270",op:"stroke",width:46}],nube:[{d:Le(190,280,82),op:"fill"},{d:Le(282,226,106),op:"fill"},{d:Le(372,290,74),op:"fill"},{d:Cn([[110,300],[446,300],[446,364],[110,364]]),op:"fill"},{d:"M 150 412 L 130 470 M 230 412 L 210 470 M 310 412 L 290 470 M 390 412 L 370 470",op:"stroke",width:6}]},vi=Object.keys(_a),t0=["La luna se quiebra sobre el agua negra","y cada letra cae como una lluvia lenta","somos un enjambre de voces en la ciudad","el tiempo gira y nos lleva en su remolino","un pájaro de tinta abre sus alas en mi pecho","tus ojos son dos lámparas encendidas en la noche","de tu nombre sólo queda ceniza y polvo"].join(`
`),e0={lluvia_text_rain:"Lluvia · Utterback",enjambre_lozano:"Enjambre · Lozano-Hemmer",vortice_sandison:"Vórtice · Sandison",dispersion_ceniza:"Ceniza"};class n0{constructor(t){this.actions=t;const e=document.createElement("div");e.id="debug",e.innerHTML=`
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
        <select data-fig>${vi.map(i=>`<option>${i}</option>`).join("")}</select>
        <select data-mode><option>concreto</option><option>hibrido</option></select>
        <select data-fill><option>ambos</option><option>contorno</option><option>volumen</option></select>
        <button data-act="figure">Formar</button>
        <button data-act="release">Disolver</button>
      </div>
      <h2>Última dirección de arte</h2>
      <pre data-dir>—</pre>
    `,document.body.appendChild(e),this.el=e,this.text=e.querySelector("[data-text]"),this.text.value=t0,this.statusEl=e.querySelector("[data-status]"),this.meter=e.querySelector("[data-meter]"),this.dirEl=e.querySelector("[data-dir]"),this.lineIndex=0,this.status={},this.stats={};const n=e.querySelector("[data-phys]");this.physButtons=ns.map((i,a)=>{const r=document.createElement("button");return r.textContent=`${a+1} ${e0[i]}`,r.onclick=()=>t.physics(i),n.appendChild(r),r}),e.addEventListener("click",i=>{const a=i.target?.dataset?.act;a&&(a==="verse"&&this.nextVerse(),a==="poem"&&t.poem(this.lines()),a==="stop"&&t.stop(),a==="figure"&&t.figure(e.querySelector("[data-fig]").value,e.querySelector("[data-mode]").value,e.querySelector("[data-fill]").value),a==="release"&&t.release())}),t.startOpen&&this.toggle(!0)}lines(){return this.text.value.split(`
`).map(t=>t.trim()).filter(Boolean)}nextVerse(){const t=this.lines();if(!t.length)return;const e=t[this.lineIndex%t.length];this.lineIndex++,this.actions.verse(e)}get isOpen(){return this.el.classList.contains("open")}isTyping(){return this.isOpen&&document.activeElement===this.text}toggle(t){this.el.classList.toggle("open",t??!this.isOpen)}setStatus(t){Object.assign(this.status,t),this._renderStatus()}setStats(t){this.stats=t,this.isOpen&&this._renderStatus(),this.physButtons.forEach((e,n)=>e.classList.toggle("on",ns[n]===t.mode))}setLevel(t){this.isOpen&&(this.meter.style.width=`${Math.round(Math.min(1,t)*100)}%`)}setDirection(t){const{verso:e,modo_visual:n,figura:i,fisica:a,relleno:r,tipografia:o,palabras_clave:l,paleta:c,provider:h,latencia_ms:u}=t;this.dirEl.textContent=JSON.stringify({verso:e,modo_visual:n,figura:i,relleno:r,tipografia:o,fisica:a,paleta:c,palabras_clave:l,provider:h,latencia_ms:u},null,1)}_renderStatus(){const t={...this.status,...this.stats},e=i=>["ok","connected","ollama","deepseek"].includes(i)?"ok":["error","reconnecting","offline","unavailable","silencio"].includes(i)?"bad":"",n=[["backend",t.backend],["micrófono",t.mic],["",t.mic_device],["openai",t.openai],["",t.openai_detail],["llm",t.llm],["fps",t.fps],["calidad",t.calidad],["glifos",t.total?`${t.visible} visibles / ${t.total}`:""],["verso vivo",t.line],["figura",t.figure?`${t.figureName} (${t.figure})`:t.figureName],["física",t.mode],["atlas",t.atlas]];this.statusEl.innerHTML=n.map(([i,a])=>`<b>${i}</b><span class="${e(a)}">${a??"—"}</span>`).join("")}}const Yc=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),i0={luna:["luna","lunar","noche","nocturno","eclipse"],corazon:["corazon","amor","latido","pecho","amar","amada","amado","beso"],gota:["lagrima","lagrimas","gota","llorar","llanto","rocio"],ojo:["ojo","ojos","mirada","mirar","pupila","ver","veo"],sol:["sol","luz","dia","amanecer","alba","mediodia","verano"],estrella:["estrella","estrellas","astro","constelacion","cielo"],espiral:["espiral","remolino","vertigo","laberinto","caracol"],ola:["mar","ola","olas","oceano","agua","rio","marea","orilla"],arbol:["arbol","arboles","bosque","raiz","raices","rama","ramas","tronco"],pajaro:["pajaro","pajaros","ave","aves","vuelo","volar","alas","golondrina"],pez:["pez","peces","escama","anzuelo"],hoja:["hoja","hojas","otono"],flor:["flor","flores","rosa","petalo","petalos","jardin","primavera"],montana:["montana","montanas","piedra","cumbre","cerro","volcan"],llama:["fuego","llama","llamas","arder","arde","quemar","hoguera","incendio","vela"],mariposa:["mariposa","mariposas","crisalida","polilla"],reloj:["reloj","hora","horas","minuto","espera","esperar"],casa:["casa","hogar","puerta","ventana","techo","habitacion"],mano:["mano","manos","dedos","tocar","caricia","palma"],nube:["nube","nubes","niebla","bruma","tormenta"]},s0={lluvia_text_rain:["lluvia","llueve","caer","cae","caen","caida","llanto","lagrimas","peso","descender"],enjambre_lozano:["nosotros","multitud","voces","gente","ciudad","pajaros","abejas","todos","juntos"],vortice_sandison:["tiempo","viento","remolino","girar","gira","vertigo","eterno","universo","cosmos","infinito"],dispersion_ceniza:["ceniza","cenizas","polvo","olvido","olvidar","muerte","morir","humo","ruina","adios","nada"]},Kc={ambar:"#E3A14B",carmin:"#B3122E",ninguno:"#C9C4BA"},a0={carmin:["sangre","herida","corazon","rojo","beso","fuego","amor","rosa"],ambar:["sol","luz","oro","dorado","fuego","vela","otono","miel","amanecer"]},r0=new Set("el la los las un una unos unas de del al a en y o u que se su sus mi mis tu tus me te le lo nos es son fue como con por para sin sobre entre hasta desde cuando donde quien ya no si mas pero muy tan este esta eso ese esa hay ha he yo el ella ellos todo toda".split(" ")),Bi=[];function o0(s){const t=(s.toLowerCase().match(/[a-záéíóúüñ]+/g)||[]).filter(e=>e.length>2&&!r0.has(Yc(e)));return[...new Set(t)].sort((e,n)=>n.length-e.length).slice(0,6)}function mr(s){const t=new Set(Yc(s).match(/[a-zñü]+/g)||[]),e=c=>{let h=null,u=0;for(const[d,p]of Object.entries(c)){const _=p.filter(v=>t.has(v)).length;_>u&&([h,u]=[d,_])}return[h,u]};let[n]=e(i0),[i,a]=e(s0);i||(i=ns[Math.random()*4|0]);let r=n&&a>0?"hibrido":n?"concreto":"simbolico";const o=Bi.length;o>=2&&Bi[o-1]===r&&Bi[o-2]===r&&(r==="simbolico"?(r="hibrido",n=n||vi[Math.random()*vi.length|0]):r="simbolico"),Bi.push(r),Bi.length>4&&Bi.shift();let l="ninguno";for(const[c,h]of Object.entries(a0))if(h.some(u=>t.has(u))){l=c;break}return Zc({modo_visual:r,figura:n||vi[Math.random()*vi.length|0],svg_paths:[],relleno:"ambos",fisica:{modo:i,intensidad:Math.min(1,.35+.08*t.size),velocidad:.45,turbulencia:i==="dispersion_ceniza"?.7:.4,densidad:.6},paleta:{base:"#F4F1EA",secundario:"#8C8984",acento:Kc[l],uso_acento:l==="ninguno"?0:.12},tipografia:"mixta",palabras_clave:o0(s),emocion:"contemplacion",duracion_s:14,verso:s,provider:"local"})}function Zc(s={}){const t=(a,r,o)=>r.includes(a)?a:o,e=(a,r)=>Number.isFinite(+a)?Math.min(1,Math.max(0,+a)):r,n=typeof s.fisica=="object"&&s.fisica?s.fisica:{},i=typeof s.paleta=="object"&&s.paleta?s.paleta:{};return{...s,modo_visual:t(s.modo_visual,["concreto","simbolico","hibrido"],"simbolico"),figura:t(s.figura,vi,vi[0]),svg_paths:Array.isArray(s.svg_paths)?s.svg_paths.filter(a=>typeof a=="string").slice(0,3):[],relleno:t(s.relleno,["contorno","volumen","ambos"],"ambos"),fisica:{modo:t(n.modo,ns,"lluvia_text_rain"),intensidad:e(n.intensidad,.5),velocidad:e(n.velocidad,.45),turbulencia:e(n.turbulencia,.4),densidad:e(n.densidad,.6)},paleta:{base:/^#[0-9a-f]{6}$/i.test(i.base)?i.base:"#F4F1EA",secundario:/^#[0-9a-f]{6}$/i.test(i.secundario)?i.secundario:"#8C8984",acento:/^#[0-9a-f]{6}$/i.test(i.acento)?i.acento:Kc[i.acento]||"#C9C4BA",uso_acento:Math.min(.25,e(i.uso_acento,.06))},tipografia:t(s.tipografia,["serif","mono","mixta"],"mixta"),palabras_clave:Array.isArray(s.palabras_clave)?s.palabras_clave.map(String).slice(0,6):[],duracion_s:Math.min(40,Math.max(6,+s.duracion_s||14)),verso:typeof s.verso=="string"?s.verso:""}}const va=[244,241,234],_s=(s,t)=>(.2126*s[t]+.7152*s[t+1]+.0722*s[t+2])/255;function gr(s,{monocromo:t=!0,maxSide:e=900}={}){const n=s.naturalWidth||s.width,i=s.naturalHeight||s.height,a=Math.min(1,e/Math.max(n,i)),r=Math.max(1,Math.round(n*a)),o=Math.max(1,Math.round(i*a)),l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,o);const h=c.getImageData(0,0,r,o),u=h.data,d=[0,(r-1)*4,(o-1)*r*4,((o-1)*r+r-1)*4],p=d.every(m=>u[m+3]>200),_=[0,1,2].map(m=>d.reduce((T,b)=>T+u[b+m],0)/4);let v=0,g=!1;if(t&&!p){let m=0,T=0;for(let b=0;b<u.length;b+=4)u[b+3]>128&&(m+=_s(u,b),T++);g=T>0&&m/T<.45;for(let b=0;b<u.length;b+=4)u[b+3]>128&&(v=Math.max(v,g?1-_s(u,b):_s(u,b)))}for(let m=0;m<u.length;m+=4){let T=u[m+3]/255;if(p){const b=Math.hypot(u[m]-_[0],u[m+1]-_[1],u[m+2]-_[2]);T*=Math.min(1,Math.max(0,(b-24)/56))}else if(v>0){const b=g?1-_s(u,m):_s(u,m);T*=Math.min(1,Math.max(0,(b/v-.18)/.5))}t&&(u[m]=va[0],u[m+1]=va[1],u[m+2]=va[2]),u[m+3]=Math.round(T*255)}return c.putImageData(h,0,0),Jc(l)}function Jc(s){const t=s.getContext("2d",{willReadFrequently:!0}),{width:e,height:n}=s,i=t.getImageData(0,0,e,n).data;let a=e,r=n,o=-1,l=-1;for(let h=0;h<n;h++)for(let u=0;u<e;u++)i[(h*e+u)*4+3]>16&&(u<a&&(a=u),u>o&&(o=u),h<r&&(r=h),h>l&&(l=h));if(o<0)return s;const c=document.createElement("canvas");return c.width=o-a+1,c.height=l-r+1,c.getContext("2d").drawImage(s,a,r,c.width,c.height,0,0,c.width,c.height),c}function Qc(s,t,e,{gap:n=.22}={}){const i=s.length;if(!i)return[];let a=null;for(let d=1;d<=i;d++){const p=Math.ceil(i/d),_=t/d,v=e/p;let g=1/0;for(const T of s){const b=_*(1-n),S=v*(1-n),E=Math.min(b,S*T);g=Math.min(g,E*(E/T))}const m=g*(1-.04*Math.abs(d-p));(!a||m>a.score)&&(a={cols:d,rows:p,cw:_,ch:v,area:g,score:m})}const{cols:r,rows:o,cw:l,ch:c,area:h}=a,u=[];for(let d=0;d<i;d++){const p=Math.floor(d/r),_=p===o-1?i-p*r:r,v=d-p*r,g=(r-_)*l/2,m=s[d];let T=Math.sqrt(h*m),b=T/m;const S=Math.min(1,l*(1-n)/T,c*(1-n)/b);T*=S,b*=S,u.push({x:g+v*l+(l-T)/2,y:p*c+(c-b)/2,w:T,h:b})}return u}function l0(s,t=8){const e=Math.max(1,t|0),n=Math.ceil(s.length/e);if(n<=1)return[s];const i=Math.ceil(s.length/n),a=[];for(let r=0;r<s.length;r+=i)a.push(s.slice(r,r+i));return a}function c0(s,t=1600,e=900){const n=Qc(s.map(r=>r.width/r.height),t,e),i=document.createElement("canvas");i.width=t,i.height=e;const a=i.getContext("2d");return s.forEach((r,o)=>a.drawImage(r,n[o].x,n[o].y,n[o].w,n[o].h)),i}class zl{constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="logostage",document.body.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.cur=null,this.anim=0,this.visible=!1,this.resize(),window.addEventListener("resize",()=>{this.resize(),this.cur&&this.page&&(this.cur=this._render(this.page)),!this.anim&&this.cur&&this._blit(this.cur)})}resize(){const t=Math.min(window.devicePixelRatio||1,2),e=Rn();this.canvas.width=Math.round(e.w*t),this.canvas.height=Math.round(e.h*t)}_render(t){const e=this.canvas.width,n=this.canvas.height,i=document.createElement("canvas");i.width=e,i.height=n;const a=i.getContext("2d"),r=this.area||{w:.8,h:.62},o=Yl(),l=e*o.x0,c=e*(o.x1-o.x0),h=c*r.w,u=n*r.h,d=Qc(t.map(p=>p.width/p.height),h,u);return this.rects=d.map(p=>({x:l+(c-h)/2+p.x,y:(n-u)/2+p.y,w:p.w,h:p.h})),t.forEach((p,_)=>a.drawImage(p,this.rects[_].x,this.rects[_].y,this.rects[_].w,this.rects[_].h)),i}_tint(t,e){const n=document.createElement("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");return i.drawImage(t,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,n.width,n.height),n}_blit(t){const{ctx:e,canvas:n}=this;e.globalCompositeOperation="source-over",e.clearRect(0,0,n.width,n.height),t&&e.drawImage(t,0,0)}show(t,{duration:e=.75,intensity:n=1,area:i=null}={}){this.page=t,this.area=i;const a=this._render(t),r=this.cur;this.cur=a,this.visible=!0,this.canvas.classList.add("on"),this._transition(r,a,e,n)}hide({duration:t=.5}={}){if(!this.visible)return;this.visible=!1;const e=this.cur;this.cur=null,this.page=null,this._transition(e,null,t,1,()=>this.canvas.classList.remove("on"))}crumble({cell:t=20,secs:e=1.6,cover:n=.55}={}){if(!this.visible||!this.cur)return[];const i=this.canvas.width,a=this.canvas.height,r=this.rects?.[0]||{x:0,y:0,w:i,h:a},o=Math.max(0,Math.floor(r.x)),l=Math.max(0,Math.floor(r.y)),c=Math.min(i-o,Math.ceil(r.w)),h=Math.min(a-l,Math.ceil(r.h));if(c<2||h<2)return[];const u=this.cur.getContext("2d",{willReadFrequently:!0}).getImageData(o,l,c,h).data,d=[],p=Math.max(4,Math.round(t));for(let E=0;E<h;E+=p)for(let A=0;A<c;A+=p){let C=0,R=0;for(let M=E+1;M<Math.min(h,E+p);M+=3)for(let U=A+1;U<Math.min(c,A+p);U+=3)R++,u[(M*c+U)*4+3]>120&&C++;if(!C)continue;const y=e*(.55*(A/c)+.45*Math.random());d.push({x:o+A,y:l+E,s:p,at:y,letter:R>0&&C/R>=n})}const _=document.createElement("canvas");_.width=i,_.height=a;const v=_.getContext("2d");v.drawImage(this.cur,0,0);const g=[...d].sort((E,A)=>E.at-A.at),m=this.animTok=(this.animTok||0)+1;this.anim=m,this.visible=!1,this.cur=null,this.page=null;const T=performance.now();let b=0;const S=()=>{if(m!==this.animTok)return;const E=(performance.now()-T)/1e3;for(;b<g.length&&g[b].at<=E;){const A=g[b++];v.clearRect(A.x-1,A.y-1,A.s+2,A.s+2)}this._blit(_),b<g.length?Vi(S):(this.anim=0,this._blit(null),this.canvas.classList.remove("on"))};return Vi(S),d}_transition(t,e,n,i,a){const r=this.animTok=(this.animTok||0)+1;this.anim=r;const{ctx:o,canvas:l}=this,c=l.width,h=l.height,[u,d]=this.colors||["#ff9898","#9999ff"],p=[t,e].map(T=>T?{b:T,r:this._tint(T,u),c:this._tint(T,d)}:null),_=performance.now();let v=0,g=[];const m=()=>{if(r!==this.animTok)return;const T=performance.now(),b=Math.min(1,(T-_)/(n*1e3)),S=Math.sin(Math.PI*b)*i;if(T-v>45){v=T,g=[];let E=0;for(;E<h;){const A=Math.max(2,Math.round(Math.random()**2*h*.09));g.push({y:E,h:A,dx:(Math.random()-.5)*c*.18*S*(Math.random()<.35?2.2:1),src:Math.random()<b?1:0,split:Math.random()<.6}),E+=A}}o.globalCompositeOperation="source-over",o.clearRect(0,0,c,h),o.globalCompositeOperation="lighter";for(const E of g){const A=p[E.src]||p[1-E.src];if(!A)continue;const C=E.split?c*.012*S:0;C?(o.drawImage(A.r,0,E.y,c,E.h,E.dx+C,E.y,c,E.h),o.drawImage(A.c,0,E.y,c,E.h,E.dx-C,E.y,c,E.h)):o.drawImage(A.b,0,E.y,c,E.h,E.dx,E.y,c,E.h)}if(S>.4)for(let E=0;E<6;E++){const A=p[Math.random()<b?1:0];if(!A)continue;const C=c*(.05+Math.random()*.25),R=h*(.01+Math.random()*.05),y=Math.random()*(c-C),M=Math.random()*(h-R);o.drawImage(A.b,y,M,C,R,y+(Math.random()-.5)*c*.2,M,C,R)}b<1?Vi(m):(this.anim=0,this._blit(e),a?.())};Vi(m)}}function h0(s,{aspect:t=4,upper:e=!0}={}){const n=String(s||"").trim().replace(/\s+/g," "),i=e?n.toUpperCase():n,a=i.split(" "),r=480,o=`700 ${r}px "Marca FLAT", "Geist Mono", "IBM Plex Mono", monospace`,l=document.createElement("canvas").getContext("2d");l.font=o;const c=_=>l.measureText(_).width,h=r*1.04;let u=null;for(let _=1;_<=Math.min(4,a.length);_++){const v=c(i)/_,g=[];let m="";for(const E of a){const A=m?`${m} ${E}`:E;m&&c(A)>v*1.08&&g.length<_-1?(g.push(m),m=E):m=A}g.push(m);const T=Math.max(...g.map(c)),b=g.length*h,S=Math.min(t/T,1/b);(!u||S>u.scale*1.02)&&(u={lines:g,bw:T,bh:b,scale:S})}const d=document.createElement("canvas");d.width=Math.ceil(u.bw+r*.1),d.height=Math.ceil(u.bh+r*.1);const p=d.getContext("2d");return p.font=o,p.fillStyle=`rgb(${va.join(",")})`,p.textAlign="center",p.textBaseline="middle",u.lines.forEach((_,v)=>p.fillText(_,d.width/2,r*.05+h*(v+.5))),Jc(d)}const _r=["clasica","muro","cruce","constelacion","sedimento","partitura"],Hl={1:"clasica",2:"muro",3:"cruce",4:"constelacion",5:"clasica",6:"sedimento",7:"partitura",8:"muro",9:"constelacion"},xa=new Set(["c","d","f","s","p","t","l","z","0"," "]);function xi(s,t){const e=String(s?.tecla||"").trim().toLowerCase().slice(0,1);return e||(t<9?String(t+1):"")}function th(s,t){if(_r.includes(s?.animacion))return s.animacion;const e=xi(s,t);return Hl[e]?Hl[e]:_r[t%_r.length]}const sn="UMBRAL",Fe={umbral:"UMBRAL",charlas:"Ciclo de charlas y talleres FLAT",vertice:"Vértice - Laboratorio de Blockchain"},Ma=s=>Fe[s?.presentacion]||sn,vr=(s,t,e,n)=>Number.isFinite(s)?Math.min(e,Math.max(t,s)):n,pn={artists:[{name:"Nombre del artista 1"},{name:"Nombre del artista 2"},{name:"Nombre del artista 3"},{name:"Nombre del artista 4"}],loop:[{tipo:"logos",carpeta:"logos/flat",imagenes:[],render:"imagen",duracion:10,por_pagina:1,de_a_uno:!0,monocromo:!0,letras:"",alt:"FLAT",fondo:!0},{tipo:"texto",contenido:sn,render:"solido",duracion:12,letras:sn.toUpperCase()},{tipo:"logos",carpeta:"logos/organizadores",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"ORGANIZAN"},{tipo:"logos",carpeta:"logos/socio-cultural",imagenes:[],render:"imagen",duracion:16,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"SOCIO CULTURAL"},{tipo:"logos",carpeta:"logos/patrocinadores",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"PATROCINAN"},{tipo:"logos",carpeta:"logos/acompanan",imagenes:[],render:"imagen",duracion:8,por_pagina:10,de_a_uno:!1,monocromo:!0,letras:"",alt:"ACOMPAÑAN"},{tipo:"logos",carpeta:"logos/embajadas",imagenes:[],render:"imagen",duracion:8,por_pagina:8,de_a_uno:!1,monocromo:!0,letras:"",alt:"EMBAJADAS"},{tipo:"logos",carpeta:"logos/media-partner",imagenes:[],render:"imagen",duracion:6,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"MEDIA PARTNER"},{tipo:"logos",carpeta:"logos/apoyan",imagenes:[],render:"imagen",duracion:8,por_pagina:6,de_a_uno:!1,monocromo:!0,letras:"",alt:"APOYAN"}],prompt_estetica:"",curaduria:"",imagenes:"grilla",polaridad:"alternar",presentacion:"umbral",formato:"8400x690/3175,1775,3450",inicio_por_voz:!0,umbral_voz:.35,forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",tratamiento:"azar",prompt_grilla:"",director:"openai",cadencia:{preset:"estrofa"},estilos:{activos:["caligrama","ascii","glitch"],modo:"llm"},glitch_ambiente:0,ascii_filas:40,marca:{base:"#FFFFFF",secundario:"#CCCCCC",acento:"#FF9898",fuente:"",fuente_nombre:"",mayusculas:!0,global:!0},muro:{tipo:"grilla",filas:34,mayusculas:!0},cero:{palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100},brillo:{fondo:1,palabras:1,cosas:1},franjas:[],pointcloud:!0,profundidad:.45,nube:1,orbita:.6,device:""},la=new Map;function ca(s){return la.has(s)||la.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>{la.delete(s),e(new Error(`no se pudo cargar ${String(s).slice(0,60)}`))},n.src=s})),la.get(s)}class u0{constructor({field:t,onSession:e,notify:n,fetchLogos:i,onPrerollReset:a,interiorTarget:r=4e3}){this.field=t,this.onPrerollReset=a,this.recToken=0,this.fetchLogos=i,this.pageTimers=[],this.logoCache=new Map,this.onSession=e,this.notify=n,this.interiorTarget=r,this.settings=structuredClone(pn),this.state="loop",this.mode="poema",this.recording=!1,this.artistIdx=-1,this.loopIndex=-1,this.loopTimer=0,this.loopToken=0,this.overlay=document.createElement("div"),this.overlay.id="overlay",this.overlayImg=document.createElement("img"),this.overlay.appendChild(this.overlayImg),document.body.appendChild(this.overlay),this.stage=new zl,this.titleStage=new zl,this.solidText="",this.corner=document.createElement("div"),this.corner.id="corner",this.cornerImg=document.createElement("img"),this.corner.appendChild(this.cornerImg),document.body.appendChild(this.corner)}async _showCorner(){const t=this.field,e=.14,n=.03,i=t.focus.x0/t.W+.5,a=t.focus.w/t.W,r=o=>t.reservedFrac=[{x0:i+a*(1-n-e-.02),x1:i+a,y0:0,y1:n+e*(t.focus.w/t.H)/Math.max(.3,o)+.02}];if(r(2.5),!this.cornerSrc)try{const o=this._loopSteps().find(c=>c.tipo==="logos"&&/flat/i.test(c.carpeta||""))||{carpeta:"logos/flat"},l=this.fetchLogos?await this.fetchLogos(o.carpeta):[];if(l.length){const c=gr(await ca(l[0]),{monocromo:!0});this.cornerSrc=typeof c.toDataURL=="function"?c.toDataURL():l[0],this.cornerAr=(c.width||1)/(c.height||1)}}catch(o){console.warn("[corner]",o.message)}this.state!=="perform"||this.mode!=="pocas"||this.cornerSrc&&(this.cornerImg.src=this.cornerSrc,r(this.cornerAr||2.5),this.corner.classList.add("on"))}_hideCorner(){this.corner.classList.remove("on"),this.field.reservedFrac=[]}basePalette(){const t=this.settings.marca||{};return t.global?{base:t.base,secundario:t.secundario,acento:t.acento,uso_acento:.08}:{}}setSettings(t){this.settings={...structuredClone(pn),...t},this._addNewLogoGroups(),this._addFlatStep(),this._flatLogoCentered(),this._titleAfterFlat()}_titleAfterFlat(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_titulo_v7)return;const e=t.findIndex(n=>n&&n.tipo==="texto");if(e>=0){const[n]=t.splice(e,1),i=t.findIndex(a=>a&&a.carpeta==="logos/flat");t.splice(i+1,0,n)}this.settings.loop_titulo_v7=!0}_flatLogoCentered(){const t=this.settings.loop;if(!(!Array.isArray(t)||this.settings.loop_flat_v4)){for(const e of t)e&&e.carpeta==="logos/flat"&&(e.fondo=!0,delete e.si_vacia);this.settings.loop_flat_v4=!0}}_addFlatStep(){const t=this.settings.loop;!Array.isArray(t)||this.settings.loop_flat_v3||(t.some(e=>e&&e.carpeta==="logos/flat")||t.unshift(structuredClone(pn.loop[0])),this.settings.loop_flat_v3=!0)}_addNewLogoGroups(){const t=this.settings.loop;if(!Array.isArray(t)||this.settings.loop_grupos_v2)return;const e=n=>t.some(i=>i&&i.carpeta===n);if(e("logos/organizadores")||e("logos/patrocinadores")){const n=pn.loop.filter(a=>a.tipo==="logos"&&!e(a.carpeta));let i=t.reduce((a,r,o)=>r&&r.tipo==="logos"?o+1:a,0);for(const a of n)t.splice(i++,0,structuredClone(a))}this.settings.loop_grupos_v2=!0}get artists(){return(this.settings.artists||[]).map(t=>t&&typeof t=="object"?t:{})}artistForKey(t){return t=String(t||"").toLowerCase(),!t||xa.has(t)?-1:this.artists.findIndex((e,n)=>e.name&&e.name.trim()&&xi(e,n)===t)}label(){return this.state==="loop"?"loop":this.state==="title"?"título (T para comenzar)":this.state==="artist"?`artista: ${this.artists[this.artistIdx]?.name||""} (tecla ${xi(this.artists[this.artistIdx],this.artistIdx).toUpperCase()})`:this.state==="flat"?"cierre: logo de FLAT (glitch cada 4 s)":`${this.mode} · ${this.recording?"grabando":"detenido"}`}toggleRecord(){this.recording?this.stop():this.start(...this.nextRecording())}artistAnim(t){return th(this.artists[t-1],t-1)}nextRecording(){if(this.state==="artist"){const t=this.artistAnim(this.artistIdx+1);return t==="clasica"?["poema",{dissolve:!0}]:["muro",{dissolve:!0,variante:t}]}return[this.state==="perform"?this.mode:"poema",{variante:this.variant}]}stop(){this.recording&&(this._setRecording(!1),this.field.cursorEnabled=!1,this.field.setSpeaking(!1),this.notify("detenido"))}goLoop(t=-1){this._setRecording(!1),Je(this.loopTimer);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearScene(),e.resetCorpus(this._loopCorpus()),e.cursorEnabled=!1,e.setSceneDensity(.06),e.setPalette(this.basePalette()),e.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),this.state="loop",this.loopIndex=t,this.notify("LOOP"),this._nextLoop()}_loopCorpus(){const t=(this.settings.loop||[]).filter(n=>n.tipo==="texto").map(n=>n.letras||n.contenido||"");t.push("FLAT");const e=String(this.settings.curaduria||"").replace(/\s+/g," ").trim().slice(0,500);return e&&t.push(e),t.filter(Boolean).join("  ")||sn}_loopSteps(){return(this.settings.loop||[]).filter(t=>t&&(t.contenido||t.tipo==="logos"))}step(t=1){const e=this._loopSteps(),n=e.findIndex(o=>o.tipo==="logos"&&/flat/i.test(o.carpeta||"")),i=e.findIndex(o=>o.tipo==="texto"),r=this.state==="loop"&&this.loopIndex===n&&i>=0?i:Math.max(0,n);if(this.state!=="loop"){this.goLoop(r-1);return}this.loopIndex=r-1,this._nextLoop()}async _nextLoop(){if(Je(this.loopTimer),this.state!=="loop")return;const t=this._loopSteps();if(!t.length)return;this.loopIndex=(this.loopIndex+1)%t.length;const e=t[this.loopIndex],n=++this.loopToken;let i=Math.min(600,Math.max(2,+e.duracion||10));try{const a=await this._playStep(e,n);a===-1?(this.emptySkips=(this.emptySkips||0)+1,i=this.emptySkips>=t.length?4:.05):(this.emptySkips=0,Number.isFinite(a)&&a>0&&(i=a))}catch(a){console.warn("[loop]",a)}n!==this.loopToken||this.state!=="loop"||(this.loopTimer=ti(()=>this._nextLoop(),i*1e3))}async _playStep(t,e){const n=this.field;if(this._hideImage(t.tipo==="logos"),n.clearTitle(),t.tipo==="logos"){n.setBackdrop(!!t.fondo),n.setBackdropHoles([]);const h=await this._playLogos(t,e);if(h===null&&t.si_vacia==="texto"&&e===this.loopToken){this.stage.hide(),n.releaseFigure(!0),n.setBackdrop(!0),n.showTitle(t.alt||"FLAT",{maxSize:.2});return}return h===null?-1:h}this.stage.hide(),n.setBackdrop(!0),n.setBackdropHoles([]);let i=t.tipo==="imagen"?"imagen":"texto",a=String(t.contenido||""),r=null;if(i==="imagen")try{r=await ca(a)}catch(h){console.warn("[loop]",h.message,"→ uso el texto alternativo"),i="texto",a=t.alt||t.letras||a.split("/").pop().replace(/\.[a-z0-9]+$/i,"").toUpperCase()}if(e!==this.loopToken)return;const l={modo_visual:"concreto",relleno:"ambos",tipografia:"mixta",verso:t.letras||(i==="texto"?a:this._loopCorpus()),permanente:!0,figura:a.slice(0,40)};if(i==="imagen"&&t.render==="imagen"){n.releaseFigure(!0),this._showImage(r.src);return}if(i==="texto"&&t.imagen){n.releaseFigure(!0),this._showImage(t.imagen,!0);return}if(i==="texto"&&t.render==="solido"){n.releaseFigure(!0),await this._showSolidTitle(a);return}if(i==="texto"&&t.render==="titulo"){n.releaseFigure(!0),n.showTitle(a);return}const c=i==="imagen"?kl(r,{interiorTarget:this.interiorTarget}):Ng(a,{interiorTarget:this.interiorTarget,aspect:n.focus.w/n.H});c?n.formFigure(c,l):i==="imagen"?this._showImage(r.src):n.showTitle(a)}async _playLogos(t,e){const n=[];if(t.carpeta&&this.fetchLogos)try{n.push(...await this.fetchLogos(t.carpeta))}catch(c){console.warn("[logos]",c.message)}n.push(...(t.imagenes||[]).filter(Boolean));const i=await Promise.allSettled(n.map(c=>ca(c)));if(e!==this.loopToken)return 0;const a=t.monocromo!==!1,r=[];if(i.forEach((c,h)=>{if(c.status!=="fulfilled")return;const u=`${a?"m":"c"}|${n[h].length}|${n[h].slice(0,80)}|${n[h].slice(-80)}`;this.logoCache.has(u)||this.logoCache.set(u,gr(c.value,{monocromo:a})),r.push(this.logoCache.get(u))}),!r.length)return null;const o=t.de_a_uno?r.map(c=>[c]):l0(r,+t.por_pagina||8),l=Math.min(600,Math.max(2,+t.duracion||8));return o.forEach((c,h)=>{const u=ti(()=>e===this.loopToken&&this._showLogoPage(c,t),h*l*1e3);this.pageTimers.push(u)}),l*o.length}_showLogoPage(t,e){const n=this.field;if(e.render==="letras"){this.stage.hide();const i=kl(c0(t),{interiorTarget:this.interiorTarget});if(i){n.formFigure(i,{modo_visual:"concreto",relleno:"volumen",tipografia:"mono",verso:e.letras||e.alt||"LOGOS",permanente:!0,figura:"logos"});return}}if(n.releaseFigure(!0),e.fondo&&t.length){const i={w:.42,h:.4},a=t[0].width/t[0].height,r=Math.min(n.focus.w*i.w,n.H*i.h*a),o=r/a,l=n.H*.05,c=n.focus.cx;n.setBackdropHoles([{x0:c-r/2-l,x1:c+r/2+l,y0:-o/2-l,y1:o/2+l}]),this.stage.show(t,{area:i});return}this.stage.show(t)}_showImage(t,e=!1){this.overlayImg.src=t,this.overlay.classList.toggle("pleno",e),this.overlay.classList.add("on")}async _showSolidTitle(t){const e=this.field,n={w:.86,h:.5},i=String(t||"").trim();if(!i)return;if(!(this.titleStage.visible&&this.solidText===i)){try{await document.fonts.load('700 100px "Geist Mono"')}catch{}const c=h0(i,{aspect:e.focus.w*n.w/(e.H*n.h),upper:this.settings.marca?.mayusculas!==!1});this.solidText=i,this.solidAspect=c.width/c.height,this.titleStage.show([c],{area:n,duration:.9,intensity:1.2})}const a=this.solidAspect||4,r=Math.min(e.focus.w*n.w,e.H*n.h*a),o=r/a,l=e.H*.04;e.setBackdropHoles([{x0:e.focus.cx-r/2-l,x1:e.focus.cx+r/2+l,y0:-o/2-l,y1:o/2+l}])}_crumbleTitle(){const t=this.titleStage;if(!t.visible)return;const e=this.field,n=t.canvas.width,i=t.canvas.height,a=Math.max(5,i*.017),r=t.crumble({cell:a,secs:1.7}),o=this.solidText;this.solidText="";const l=e.H/i,c=r.filter(h=>h.letter).map(h=>({x:((h.x+h.s/2)/n-.5)*e.W,y:(.5-(h.y+h.s/2)/i)*e.H,s:h.s*l,at:h.at}));queueMicrotask(()=>e.crumbleCells(c,o))}_hideImage(t=!1,e=!1){e||this._crumbleTitle(),this._hideCorner(),Je(this.flatTimer),this.flatTimer=0,this.overlay.classList.remove("on"),t||this.stage.hide(),this.pageTimers.forEach(Je),this.pageTimers=[]}async goFlatFinal(){this._setRecording(!1),Je(this.loopTimer);const t=++this.loopToken;this._hideImage(!0);const e=this.field;e.wallFx=!1,e.sparseMode=!1,e.artistWall=!1,e.flowMode=null,e.backdropOnlyShape=!1,e.clearSparse(),e.clearFlow(),e.clearWords(),e.cursorEnabled=!1,e.releaseFigure(!0),e.clearTitle(),e.setShape(null),e.setBackdropHoles([]),e.setBackdrop(!1),e.setSceneDensity(.03),e.onTransition?.(.9),this.state="flat",this.notify("FLAT");const n=this._loopSteps().find(r=>r.tipo==="logos"&&/flat/i.test(r.carpeta||""))||{carpeta:"logos/flat",monocromo:!0};let i=null;try{const r=this.fetchLogos?await this.fetchLogos(n.carpeta):[];r.length&&(i=gr(await ca(r[0]),{monocromo:n.monocromo!==!1}))}catch(r){console.warn("[flat]",r.message)}if(t!==this.loopToken||this.state!=="flat")return;if(!i){e.showTitle(n.alt||"FLAT",{maxSize:.2});return}const a={w:.5,h:.46};ti(()=>t===this.loopToken&&this.stage.show([i],{area:a,duration:1.1,intensity:1.3}),900),this.flatTimer=lh(()=>{if(t!==this.loopToken||this.state!=="flat")return Je(this.flatTimer);this.stage.hide({duration:.45}),e.onTransition?.(.8),ti(()=>t===this.loopToken&&this.state==="flat"&&this.stage.show([i],{area:a,duration:.9,intensity:1.4}),550)},4e3)}_holdTitle(t){Je(this.loopTimer),this.loopToken++;for(const e of this.pageTimers)Je(e);this.pageTimers=[],this.state="title",this.notify(`${t} — T para comenzar`)}goTitle(){this._setRecording(!1),Je(this.loopTimer),this.loopToken++;const t=this._loopSteps().find(a=>a.tipo==="texto"),e=t&&t.contenido||sn,n=t?.render==="solido";this._hideImage(!1,n&&this.titleStage.visible&&this.solidText===e.trim());const i=this.field;i.wallFx=!1,i.sparseMode=!1,i.artistWall=!1,i.flowMode=null,i.backdropOnlyShape=!1,i.clearScene(),i.resetCorpus(this._loopCorpus()),i.cursorEnabled=!1,i.setSceneDensity(.06),i.setPalette(this.basePalette()),i.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),i.setBackdrop(!0),t?.imagen?this._showImage(t.imagen,!0):n?this._showSolidTitle(e):i.showTitle(e),this.state="title",this.notify(`${e} — T para comenzar`)}goArtist(t){const e=this.artists[t-1];if(!e?.name?.trim())return this.notify(`No hay artista ${t} (configúralo con C)`,!0),!1;this._setRecording(!1),Je(this.loopTimer),this.loopToken++,this._hideImage();const n=this.field;n.clearScene(),n.resetCorpus(e.name),n.cursorEnabled=!1,n.setSceneDensity(.06),n.setPalette(this.basePalette()),n.setPhysics({modo:"lluvia_text_rain",intensidad:.3,velocidad:.35,turbulencia:.15,densidad:.4}),n.setBackdrop(!0),n.showTitle(e.name),n.sparseMode=!1,n.artistWall=!1,n.flowMode=null,n.backdropOnlyShape=!1,n.wallFx=!0,this.state="artist",this.artistIdx=t-1,this.artistAt=performance.now();const i=this.loopToken;return ti(()=>i===this.loopToken&&this.state==="artist"&&this.onPrerollReset?.(),3e3),this.notify(`${xi(e,t-1).toUpperCase()} · ${e.name} — S para comenzar`),!0}start(t="poema",{dissolve:e=!1,variante:n=null}={}){const i=this.state==="artist",a=t==="muro"?n||"muro":null;Je(this.loopTimer),this.loopToken++,this._hideImage();const r=this.field;r.setBackdropHoles([]),this.state!=="perform"&&(r.releaseFigure(!0),e?r.dissolveTitle(2.6):r.clearTitle());const o=a==="sedimento"||a==="partitura"?a:null;r.flowMode!==o&&r.clearFlow(),!(this.state==="perform"&&this.mode===t&&this.variant===a)&&t!=="muro"&&r.clearSparse(),r.sparseMode=t==="pocas"||a==="constelacion";const c={...pn.cero,...this.settings.cero||{}};r.sparseMax=t==="pocas"?Math.round(vr(+c.palabras,2,80,12)):14,r.sparseCfg=t==="pocas"?{lineas:c.lineas,vida:vr(+c.vida,2,120,13),tamanos:c.tamanos,aparecen:vr(+c.aparecen,5,100,100),reparto:Array.isArray(c.reparto)?c.reparto:null}:{lineas:"figura",vida:13,tamanos:"media",aparecen:100,reparto:null},r.sparseKeep=0,r.artistWall=a==="muro"||a==="cruce",r.flowMode=a==="sedimento"||a==="partitura"?a:null,r.artistCross=a==="cruce",r.backdropOnlyShape=t==="muro",r.wallFx=t==="poema"||t==="palabras",t==="pocas"?(r.releaseFigure(!0),r.clearTitle(),r.setShape(null),r.clearWords(),r.wipe(),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setPhysics({modo:"lluvia_text_rain",intensidad:.15,velocidad:.3,turbulencia:.1,densidad:.3}),r.onTransition?.(.9)):t==="muro"?((this.state!=="perform"||e)&&r.dissolveBackdrop(2.6),r.setShape(null),r.clearWords(),r.clearSparse(),r.clearFlow(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!1,r.setSceneDensity(0),r.setPhysics({modo:"lluvia_text_rain",intensidad:.2,velocidad:.3,turbulencia:.1,densidad:.3})):t==="palabras"?(r.releaseFigure(!0),r.setBackdrop(!0),r.wordsToBackdrop=!0,r.cursorEnabled=!1,r.setSceneDensity(.05),r.setPhysics({modo:"lluvia_text_rain",intensidad:.25,velocidad:.3,turbulencia:.1,densidad:.4})):(r.clearWords(),r.setBackdrop(!0),r.wordsToBackdrop=!1,r.cursorEnabled=!0,r.setSceneDensity(.18),r.setPhysics({modo:"lluvia_text_rain",intensidad:.5,velocidad:.45,turbulencia:.2,densidad:.6})),this.state="perform",this.mode=t,this.variant=a,t==="pocas"&&this._showCorner();const h=i&&this.artistAt?3e3-(performance.now()-this.artistAt):0;if(h>0){const u=++this.recToken;this.recording=!1,ti(()=>u===this.recToken&&this.state==="perform"&&this._setRecording(!0),h)}else this._setRecording(!0);this.notify(`● GRABANDO · ${{palabras:"palabras",pocas:"pocas palabras",muro:"artista"}[t]||"poema"}`)}goSparse(){this.start("pocas")}startWords(){this.state==="perform"&&this.mode==="palabras"&&this.recording||this.start("palabras")}_setRecording(t){t||(this.recToken=(this.recToken||0)+1),this.recording=t,this.onSession({recording:t,mode:this.mode})}resync(){this.onSession({recording:this.recording,mode:this.mode})}}const d0=[["C","abrir / cerrar este panel"],["→ / ←","loop: alterna FLAT ↔ título del ciclo (desde otro paso vuelve a FLAT). Los logos pasan solos en el loop automático"],["T","desde el título (o cuando sea): empieza a grabar en modo palabras, hasta elegir artista"],["tecla del artista","la que tiene cada uno en «Artistas» (por defecto 1 … 9): su placa; cuando empieza a hablar el nombre se borra y arranca la animación (o con S)"],["0","sólo transcripción: se borra todo; pocas palabras que arman figuras entre ellas y se rompen con glitch"],["Z","cierre: todo se desarma y queda el logo de FLAT, que cada 4 s se rompe con glitch y se vuelve a armar"],["S","grabar / dejar de grabar (el poema dibuja; lo dibujado queda en pantalla)"],["P","detener la grabación (igual que S cuando está grabando)"],["L","volver al loop (deja de grabar)"],["F","pantalla completa"],["D","panel técnico / simulación sin micrófono"]],xr={verso:{min_s:0,palabras:1,pausa_s:0,max_s:0},estrofa:{min_s:14,palabras:10,pausa_s:1.8,max_s:45},contemplativa:{min_s:25,palabras:20,pausa_s:2.5,max_s:70}},f0={clasica:"clásica",muro:"muro",cruce:"cruce",constelacion:"constelación",sedimento:"sedimento",partitura:"partitura"},fe=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);class p0{constructor({getSettings:t,onChange:e,onDevice:n,onChannel:i,onChannel2:a,onSetRec:r,onShowPrompt:o,requestDevices:l,onScanLogos:c,onSaveKey:h,onRecord:u,onStop:d,onPreviewStyle:p,defaultPrompt:_}){this.onPreviewStyle=p,this.onOpenFolder=arguments[0].onOpenFolder,this.onTestGrid=arguments[0].onTestGrid,this.onRecord=u,this.onStop=d,this.onSaveKey=h,this.onScanLogos=c,this.getSettings=t,this.onChange=e,this.onDevice=n,this.onChannel=i,this.onSetRec=r,this.onCronograma=arguments[0].onCronograma,this.onOpenPage=arguments[0].onOpenPage,this.crono=null,this.onShowPrompt=o,this.requestDevices=l,this.defaultPrompt=_||"",this.devices=[],this.currentDevice="",this.peak=0,this.lastAudio=0,this.backend=!1;const v=document.createElement("div");v.id="config",v.innerHTML=`
      <header><h1><span data-pres-title>UMBRAL</span> · operación</h1><span class="saved" data-saved></span><button data-act="close">Cerrar (C)</button></header>
      <section>
        <h2>Atajos</h2>
        <dl class="keys">${d0.map(([g,m])=>`<dt>${g}</dt><dd>${m}</dd>`).join("")}</dl>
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
          ${[["#ff9898","Rosa"],["#9999ff","Ciclo Refracción"],["#3333cb","Cinema Liminal"],["#cccccc","Talleres y charlas"],["#9900cc","Espacio Inmersivo"],["#30d618","Blockchain"],["#0074ff","Hackatón"],["#ccff00","Conexión Sonora"],["#e6005c","Exposición"],["#8ecddd","Órbita Performer"]].map(([g,m])=>`<button data-act="swatch" data-color="${g}" title="${m} ${g}" style="background:${g}"></button>`).join("")}
        </div>
        <p class="hint">Manual de marca FLAT: Geist Mono (títulos, nombres, muro, figuras) y Roboto (texto). Acento por
        defecto: rosa (#ff9898); el gris de «Talleres y charlas» es #cccccc. Clic en un color = acento.</p>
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
          <select data-presentacion>${Object.entries(Fe).map(([g,m])=>`<option value="${g}">${fe(m)}</option>`).join("")}</select>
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
    `,document.body.appendChild(v),this.el=v,this.$=g=>v.querySelector(g),this.fileInput=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"}),v.addEventListener("click",g=>this._click(g)),v.addEventListener("input",g=>this._input(g)),v.addEventListener("change",g=>this._input(g))}get isOpen(){return this.el.classList.contains("open")}toggle(t){const e=t??!this.isOpen;if(this.el.classList.toggle("open",e),e){this.render(),this.requestDevices();for(const n of this.getSettings().loop||[])n.tipo==="logos"&&n.carpeta&&this.onScanLogos?.(n.carpeta)}else document.activeElement&&this.el.contains(document.activeElement)&&document.activeElement.blur()}render(){const t=this.getSettings(),e=t.artists||[],n=E=>{const A=xi(e[E],E);if(!A)return"sin tecla: elegí una letra o un número";const C=e.findIndex((R,y)=>y<E&&R?.name?.trim()&&xi(R,y)===A);return C>=0?`la tecla ${A.toUpperCase()} ya es de «${e[C].name}»: este no se activa`:""},i=e.map((E,A)=>E?.name?.trim()?n(A):"").filter(Boolean);this.$("[data-artists-msg]").textContent=this._keyMsg||i[0]||"",this._keyMsg="",this.$("[data-artists]").innerHTML=e.map((E,A)=>`<div class="item" data-i="${A}">
          <input data-field="tecla" class="tecla${n(A)?" bad":""}" maxlength="1" value="${fe(E.tecla||"")}" placeholder="${fe(xi({},A).toUpperCase()||"–")}" title="${fe(n(A)||"tecla que muestra su placa (letra o número)")}">
          <input data-field="artist" value="${fe(E.name)}" placeholder="Nombre del disertante">
          <select data-field="animacion" title="animación al hablar">${[["",`animación: automática (${f0[th({tecla:E.tecla},A)]})`],["clasica","clásica (muro + transcripción)"],["muro","muro de tamaños + dibujo"],["cruce","cruce (horizontal/vertical) + dibujo"],["constelacion","constelación + dibujo"],["sedimento","sedimento (caen y se apilan) + dibujo"],["partitura","partitura (carriles que se deslizan) + dibujo"]].map(([C,R])=>`<option value="${C}"${(E.animacion||"")===C?" selected":""}>${R}</option>`).join("")}</select>
          <button data-act="up" title="subir">↑</button><button data-act="down" title="bajar">↓</button>
          <button data-act="del" title="quitar">✕</button></div>`).join("");const a=t.loop||[];this.$("[data-loop]").innerHTML=a.map((E,A)=>{if(E.tipo==="logos")return this._logosStep(E,A);const C=String(E.contenido||"").startsWith("data:");return`<div class="item step" data-i="${A}">
          <span class="num">${A+1}</span>
          ${this._tipoSelect(E)}
          <input data-field="contenido" value="${C?"(archivo subido)":fe(E.contenido)}" ${C?"readonly":""} placeholder="${E.tipo==="imagen"?"loop/logo.png":"UMBRAL"}">
          ${E.tipo==="imagen"?'<button data-act="upload">Subir…</button>':""}
          <select data-field="render">
            ${E.tipo==="imagen"?"":`<option value="solido"${E.render==="solido"?" selected":""}>sólido (tipografía FLAT)</option>`}
            <option value="letras"${E.render==="letras"?" selected":""}>letras</option>
            ${E.tipo==="imagen"?`<option value="imagen"${E.render==="imagen"?" selected":""}>imagen</option>`:`<option value="titulo"${E.render==="titulo"?" selected":""}>título</option>`}
          </select>
          <input data-field="duracion" type="number" min="2" max="600" value="${+E.duracion||10}" title="segundos"><span class="unit">s</span>
          <input data-field="letras" value="${fe(E.letras)}" placeholder="texto de las letras" title="con qué texto se forman las letras">
          <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button></div>`}).join("");const r=this.$("[data-prompt]");document.activeElement!==r&&(r.value=t.prompt_estetica||this.defaultPrompt);const o=this.$("[data-curaduria]");document.activeElement!==o&&(o.value=t.curaduria||"");for(const E of this.el.querySelectorAll('input[data-sopt="imagenes"]'))E.checked=E.value===(t.imagenes||"grilla");this.$('select[data-sopt="polaridad"]').value=t.polaridad||"alternar";const l=["emoji","llm","letras"].includes(t.forma_grilla)?t.forma_grilla:"llm";this.$('select[data-sopt="tratamiento"]').value=t.tratamiento||"azar",this.$('select[data-sopt="dibujo_letras"]').value=["rampa","hibrido","estructura","brillo"].includes(t.dibujo_letras)?t.dibujo_letras:"hibrido",this.$('select[data-sopt="tratamiento"]').disabled=(t.dibujo_letras||"hibrido")!=="brillo",this.$('select[data-sopt="forma_grilla"]').value=l,this._renderPresets(t,l),this.$("[data-voz]").checked=t.inicio_por_voz!==!1,this.$("[data-umbral-voz]").value=t.umbral_voz??.35,this.$("[data-presentacion]").value=Fe[t.presentacion]?t.presentacion:"umbral",this.$("[data-pres-title]").textContent=Ma(t),this.$("[data-umbral-val]").textContent=Number(t.umbral_voz??.35).toFixed(2);const c=t.formato||"1822x737",h=this.$("select[data-formato]");h.value=[...h.options].some(E=>E.value===c)?c:"otro";const u=this.$("[data-formato-otro]");document.activeElement!==u&&(u.value=h.value==="otro"?c:""),u.style.display=h.value==="otro"?"":"none";const d=window.devicePixelRatio||1;this.$("[data-ventana]").textContent=`Esta ventana mide ${Math.round(innerWidth*d)} × ${Math.round(innerHeight*d)} px · se usa ${rh()}.`;const p=this.$("[data-formato-url]");p.style.display=No()?"":"none",p.textContent=No()?"Formato fijado por el lanzador (p. ej. start_instalacion_13480.bat): lo de abajo no se usa mientras tanto.":"",this._renderFranjas(t);const _=this.$("[data-prompt-grilla]");document.activeElement!==_&&(_.value=t.prompt_grilla||this.defaultPromptGrid||""),this.$('select[data-sopt="director"]').value=t.director||"openai";const v=t.estilos||{activos:["caligrama"],modo:"llm"};for(const E of this.el.querySelectorAll("[data-style]"))E.checked=(v.activos||[]).includes(E.dataset.style);this.$("[data-estmodo]").value=v.modo||"llm";const g=t.marca||{};for(const E of this.el.querySelectorAll("[data-marca]"))E.type==="checkbox"?E.checked=E.dataset.marca==="global"?g.global===!0:g[E.dataset.marca]!==!1:E.value=g[E.dataset.marca]||"#F4F1EA";this.$("[data-brand-font]").textContent=g.fuente_nombre||"(sin cargar: usa la mono)";const m=t.muro||{};for(const E of this.el.querySelectorAll("[data-muro]")){const A=E.dataset.muro;E.type==="checkbox"?E.checked=m[A]!==!1:(E.value=m[A]??(A==="filas"?34:"grilla"),E.type==="range"&&(E.nextElementSibling.textContent=E.value))}const T=this._cadence(t);for(const E of this.el.querySelectorAll("[data-cad]"))document.activeElement!==E&&(E.value=T[E.dataset.cad]),E.type==="number"&&(E.disabled=T.preset!=="personalizada");const b={palabras:12,lineas:"figura",vida:13,tamanos:"media",aparecen:100,...t.cero||{}};this._renderReparto(t);const S={fondo:1,palabras:1,cosas:1,...t.brillo||{}};for(const E of this.el.querySelectorAll("[data-cero], [data-brillo]")){const A=E.dataset.cero?b[E.dataset.cero]:S[E.dataset.brillo];document.activeElement!==E&&(E.value=A),E.type==="range"&&(E.nextElementSibling.textContent=E.dataset.brillo?(+A).toFixed(2):String(A))}for(const E of this.el.querySelectorAll("[data-opt]")){const A=E.dataset.opt;E.type==="checkbox"?E.checked=t[A]!==!1:(E.value=t[A],E.nextElementSibling.textContent=(+t[A]).toFixed(2))}this._renderDevices()}_tipoSelect(t){const e=(n,i)=>`<option value="${n}"${t.tipo===n?" selected":""}>${i}</option>`;return`<select data-field="tipo">${e("texto","texto")}${e("imagen","imagen")}${e("logos","logos")}</select>`}_logosStep(t,e){const n=t.imagenes||[],i=this.logoCounts?.[t.carpeta],a=n.map((r,o)=>`<span class="thumb"><img src="${fe(r)}" alt=""><button data-act="del-logo" data-k="${o}" title="quitar">✕</button></span>`).join("");return`<div class="item step logos" data-i="${e}">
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
      <button data-act="up">↑</button><button data-act="down">↓</button><button data-act="del">✕</button>
      <div class="thumbs">${a}</div>
    </div>`}setLogoCount(t,e){this.logoCounts={...this.logoCounts||{},[t]:e},this.isOpen&&document.activeElement?.dataset?.field!=="carpeta"&&this.render()}_renderDevices(){const t=this.$("[data-device]"),e=['<option value="">(micrófono por defecto del sistema)</option>'].concat(this.devices.map(n=>`<option value="${n.index}">[${n.index}] ${fe(n.name)} — ${fe(n.hostapi)}${n.default?" ★":""}${n.virtual?"  (virtual: NO es un micrófono)":""}</option>`));t.innerHTML=e.join(""),t.value=String(this.currentDevice??""),this._renderChannels(),t.value!==String(this.currentDevice??"")&&this.currentDevice&&(t.insertAdjacentHTML("beforeend",`<option value="${fe(this.currentDevice)}">${fe(this.currentDevice)}</option>`),t.value=this.currentDevice)}_renderChannels(){const t=this.$("[data-channel]");if(!t||this.inputsN>1)return;const e=this.devices.find(a=>String(a.index)===String(this.currentDevice))||this.devices.find(a=>a.default),n=Math.max(1,Math.min(32,e?.channels||1)),i=Math.min(n,Math.max(1,+this.currentChannel||1));t.innerHTML=Array.from({length:n},(a,r)=>`<option value="${r+1}">${r+1}</option>`).join(""),t.value=String(i),t.disabled=n<=1,this.$("[data-channel-hint]").textContent=n>1?`${n} entradas en este dispositivo`:"una sola entrada"}setInputs(t){const e=this.$("[data-inputs]");if(!e||!this.isOpen)return;const n=t.n||0,i=t.current||1;if(this.inputsN=n,n<=1){e.innerHTML="",this.inputsCur=this.inputsSec=void 0;return}e.childElementCount!==n&&(e.innerHTML=Array.from({length:n},(l,c)=>`<button class="in" data-act="pick-input" data-ch="${c+1}" title="entrada ${c+1}"><i></i><b></b><span>${c+1}</span></button>`).join(""),this.inputsN=n);const a=this.$("[data-channel]"),r=this.$("[data-channel2]"),o=t.second||0;a&&a.options.length!==n&&(a.innerHTML=Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),a.disabled=!1,a.value=String(Math.min(n,i))),r&&r.options.length!==n+1&&(r.innerHTML='<option value="0">(ninguna)</option>'+Array.from({length:n},(l,c)=>`<option value="${c+1}">${c+1}</option>`).join(""),r.value=String(o)),(this.inputsCur!==i||this.inputsSec!==o)&&(this.inputsCur=i,this.inputsSec=o,this.currentChannel=i,a&&(a.value=String(i)),r&&(r.value=String(o)),this.$("[data-channel-hint]").textContent=`${n} entradas · va al show la ${i}${o?` + la ${o}`:""}`),this.inputsHold=this.inputsHold||new Float32Array(32),e.querySelectorAll("button.in").forEach((l,c)=>{const h=t.db?.[c]??-90,u=Math.max(0,Math.min(1,(h+60)/60));l.firstElementChild.style.height=`${Math.round(u*100)}%`;const d=Math.max(u,(this.inputsHold[c]||0)*.92);this.inputsHold[c]=d,l.children[1].style.bottom=`${Math.round(d*100)}%`,l.classList.toggle("cur",c+1===i),l.classList.toggle("sec",c+1===o),l.classList.toggle("hot",h>-40)})}setDevices(t,e,n){this.devices=t||[],this.currentDevice=e??"",n&&(this.currentChannel=n),this.isOpen&&this._renderDevices()}setGridTest(t){const e=this.$("[data-grid-preview]");if(!e)return;if(t.error){e.textContent=`Error: ${t.error}`;return}const n=t.direction||{},i=t.usada,a=this.getSettings().imagenes||"grilla",r=a!=="grilla"?`
⚠ «Imágenes» está en «${a}»: en vivo NO se usa la grilla. Elige «Grilla de texto» arriba.`:"",o=t.provider==="heuristic"?`
(No respondió ningún LLM: revisa la clave de OpenAI con el diagnóstico.)`:"",l=`${n.figura_libre||n.figura||""}${n.emoji?" "+n.emoji:""} · director: ${t.provider||"?"}${t.ms?` · ${t.ms} ms`:""}`,c=t.problema?`
Aviso del modelo: ${t.problema}.`:"";e.textContent=i?`${l}
Forma: ${i.origen} · ${i.pol}${c}${o}${r}

${i.grid.join(`
`)}`:`${l}
Sin forma.${c}${o}${r}`}setGridPresets(t){this.gridPresets=t||[],this.isOpen&&this._renderPresets(this.getSettings())}_renderPresets(t,e=t.forma_grilla||"emoji"){const n=this.$('select[data-sopt="grilla_preset"]');if(!n)return;const i=this.gridPresets||[];n.options.length!==i.length&&(n.innerHTML=i.map(o=>`<option value="${fe(o.id)}">${fe(o.nombre)}</option>`).join(""));const a=i.some(o=>o.id===t.grilla_preset)?t.grilla_preset:"composicion";n.value=a,this.$("[data-preset-row]").style.display=e==="llm"?"":"none";const r=i.find(o=>o.id===a);this.$("[data-preset-desc]").textContent=e==="llm"&&r?r.desc:e==="letras"?"El modelo dibuja la figura en arte ASCII usando sólo las letras de lo que se dijo; se muestra tal cual, en positivo, sobre negro.":e==="emoji"?"El modelo elige un emoji para el concepto y el programa calca su silueta (después pasa por el tratamiento).":""}setPromptPreview(t){const e=this.$("[data-prompt-preview]");e&&(e.textContent=t.error?`Error: ${t.error}`:`── SISTEMA (max_tokens ${t.max_tokens}) ──
${t.system}

── USUARIO ──
${t.user}`)}setDefaultPromptGrid(t){this.defaultPromptGrid=t||this.defaultPromptGrid,this.isOpen&&this.render()}setDefaultPrompt(t){this.defaultPrompt=t||this.defaultPrompt,this.isOpen&&this.render()}setState(t){this.$("[data-state]").textContent=t}setNotice(t){const e=this.$("[data-notice]");e&&(e.textContent=t||"")}setMicStatus(t){this.micStatus=t.mic,this.micDetail=t.mic_device||"";const e=this.$("[data-openai]");if(t.openai!==void 0){const n=t.openai;e.textContent=n==="connected"?`conectada · ${t.openai_detail||""}`:`${n}${t.openai_detail?` — ${t.openai_detail}`:""}`,e.className=n==="connected"?"ok":n==="error"||n==="reconnecting"?"bad":""}}setKeyStatus(t={}){const e=this.$("[data-key-status]");if(t.ok===!1){e.textContent=t.error||"clave no válida",e.className="bad";return}e.textContent=t.has_key?`guardada ✓ ${t.masked} · ${t.source||""}`:"sin clave: pégala arriba",e.className=t.has_key?"ok":"bad"}setLastDirection(t){const e=this.$("[data-last]"),n=Number.isFinite(t.latencia_ms)?`${(t.latencia_ms/1e3).toFixed(1)} s`:"—",i=t.origen==="llm"?`dibujada por el LLM («${t.figura_libre||t.figura}»)`:t.origen==="biblioteca"?t.pidio==="llm"?`biblioteca (el dibujo del LLM no sirvió) · ${t.figura}`:`biblioteca · ${t.figura}`:t.pidio==="grilla"&&t.origen?t.origen:"sin figura (modo simbólico)";e.textContent=`${n} · ${t.estiloVisto?t.estiloVisto+" · ":""}${i} · ${t.provider||""}`,e.className=t.latencia_ms>6e3?"bad":"ok"}_cadence(t){const e=t.cadencia||{},n=e.preset||"estrofa";return{preset:n,...xr[n]||xr.estrofa,...n==="personalizada"?e:{}}}setCadence(t){const e=this.$("[data-cadence]");if(t.disparo){e.textContent=`pedida (${t.disparo}) · dibujando…`,e.className="ok";return}const n=Math.max(0,(t.min_s||0)-(t.desde_imagen||0));e.textContent=`${t.palabras}/${t.objetivo} palabras`+(n>.5?` · faltan ${Math.ceil(n)} s de mínimo`:" · al cerrar la estrofa"),e.className=""}setCronograma(t){if(!t)return;this.crono={...t,umbral:(t.umbral||[]).map(n=>({...n})),charlas:(t.charlas||[]).map(n=>({...n}))},this._cronoConfirm="";const e=this.$("[data-crono-fecha]");e&&document.activeElement!==e&&t.fecha&&(e.value=t.fecha),this._renderCrono()}_cronoKeys(t){const e=[..."123456789abeghijkmnoqruvwxy"].filter(i=>!xa.has(i));let n=0;return t.map(i=>i.usar&&e[n++]||"")}_renderCrono(){const t=this.crono,e=this.$("[data-crono-info]"),n=this.$("[data-crono]");if(!t||!e||!n)return;const i=t.error?`No pude leer el cronograma: ${t.error}`:"";e.textContent=i||`${t.dia} · ${t.fuente||""} · leído a las ${t.actualizado||""}${t.aviso?` · ${t.aviso}`:""}`,e.classList.toggle("warn",!!i);const a=this.getSettings().presentacion||"umbral";let o=[["umbral",`Ciclo Umbral — ${Fe.umbral}`],["charlas",`Charlas y talleres — ${Fe.charlas}`]].sort((l,c)=>(c[0]===a)-(l[0]===a)).filter(([l])=>t[l]?.length).map(([l,c])=>{const h=this._cronoKeys(t[l]),u=h.filter(Boolean).length,d=this._cronoConfirm===l;return`<div class="crono" data-g="${l}">
          <h3>${fe(c)}${t.sugerida===l?' <span class="sug">· sugerida hoy</span>':""}</h3>
          ${t[l].map((p,_)=>`<label class="item crono-item${p.usar?"":" off"}">
            <input type="checkbox" data-crono-i="${_}"${p.usar?" checked":""}>
            <b class="k">${fe((h[_]||"·").toUpperCase())}</b>
            <span class="n">${fe(p.nombre)}</span><span class="d">${fe(p.detalle)}</span></label>`).join("")}
          <button data-act="crono-usar" data-g="${l}"${u?"":" disabled"}>${d?"¿Seguro? Reemplaza los artistas cargados — apretá de nuevo":`Usar estas ${u} placas (presentación ${fe(Fe[l])})`}</button>
        </div>`}).join("");!o&&!i&&(o='<p class="hint">Ese día no hay Umbral ni charlas o talleres con nombres en el cronograma.</p>'),t.otras?.length&&(o+=`<p class="hint">También ese día: ${t.otras.map(fe).join(" · ")}</p>`),n.innerHTML=o}_useCrono(t){const n=this.crono?.[t]||[],i=this._cronoKeys(n),a=n.map((h,u)=>({name:h.nombre,tecla:i[u]})).filter(h=>h.tecla);if(!a.length)return;const r=(this.getSettings().artists||[]).map(h=>h?.name?.trim()).filter(h=>h&&!/^Nombre del artista \d+$/.test(h)),o=r.length===a.length&&r.every((h,u)=>h===a[u].name);if(r.length&&!o&&this._cronoConfirm!==t){this._cronoConfirm=t,this._renderCrono();return}this._cronoConfirm="";const l=Object.values(Fe).map(h=>h.toLowerCase()),c=Fe[t];this._commit(h=>{h.artists=a,h.presentacion=t;const u=h.loop||[],d=u.findIndex(p=>p&&p.tipo==="texto"&&l.includes(String(p.contenido||"").trim().toLowerCase()));d>=0&&(u[d]={...u[d],contenido:c,letras:c.toUpperCase()})}),this._keyMsg="",this._renderCrono()}setRecInfo(t,e=null){if(e)this.recText=`RE-PROYECTANDO ${e.carpeta} (${Math.round(e.duracion/60)} min). Nada se graba.`;else if(t&&t.carpeta){const i=Math.round(t.segundos||0),a=/(\d\d)-(\d\d)-\d\d$/.exec(t.carpeta);this.recText=`● Grabando la sesión${a?` desde las ${a[1]}:${a[2]}`:""}: ${t.carpeta} · ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} de audio · ${t.eventos||0} eventos`}else t===null&&(this.recText="La sesión no se está grabando (backend con --no-record o sin permiso de escritura).");if(t&&!e){t.carpeta?t.error&&(this.recText+=` · ${t.error}`):this.recText=t.pedida===!1?`○ Grabación apagada (carpeta: ${t.raiz}).`:`✗ No se está grabando${t.error?`: ${t.error}`:""}.`;const i=this.$("[data-rec-on]"),a=this.$("[data-rec-dir]");i&&(i.checked=t.pedida!==!1),a&&document.activeElement!==a&&t.raiz&&(a.value=t.raiz)}const n=this.$("[data-recinfo]");n&&this.recText&&(n.textContent=this.recText,n.classList.toggle("warn",!!(t&&(t.error||!t.carpeta&&t.pedida!==!1))))}setUserDir(t){t&&(this.$("[data-userdir]").textContent=`${t}/logos  (organizadores · socio-cultural · patrocinadores · acompanan · embajadas · media-partner)`)}setBackend(t){this.backend=t}setLevel(t,e){if(this.lastAudio=performance.now(),this.peak=Math.max(t,this.peak*.97),!this.isOpen)return;const n=this.$("[data-vu]");if(n.style.width=`${Math.round(Math.min(1,t)*100)}%`,n.className=t>.95?"hot":t>.08?"ok":"",this.$("[data-peak]").style.left=`${Math.round(Math.min(1,this.peak)*100)}%`,this.$("[data-db]").textContent=Number.isFinite(e)?`${e.toFixed(1)} dBFS`:"—",this.micStatus==="silencio"||this.micStatus==="error")return;const i=this.$("[data-signal]");i.textContent=t>.95?"saturando: baja la ganancia":this.peak>.08?"señal OK":"silencio / sin señal",i.className=t>.95?"bad":this.peak>.08?"ok":""}tick(){if(this.isOpen)if(!this.backend)this.$("[data-signal]").textContent="backend desconectado",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%";else if(this.micStatus==="silencio"||this.micStatus==="error"){const t=this.$("[data-signal]");t.textContent=this.micStatus==="silencio"?`silencio absoluto: ${this.micDetail}`:`error: ${this.micDetail}`,t.className="bad"}else performance.now()-this.lastAudio>1200&&(this.$("[data-signal]").textContent="el micrófono no entrega audio",this.$("[data-signal]").className="bad",this.$("[data-vu]").style.width="0%")}flashSaved(){const t=this.$("[data-saved]");t.textContent="guardado ✓",clearTimeout(this._savedT),this._savedT=setTimeout(()=>t.textContent="",1500)}_repartoValues(t){const{walls:e,front:n}=xs(),i=t.cero?.reparto;if(Array.isArray(i)&&i.length===e.length)return i.map(r=>Math.max(0,Math.min(100,+r||0)));if(e.length<2)return[100];const a=e.reduce((r,o,l)=>r+(l===n?0:o.x1-o.x0),0)||1;return e.map((r,o)=>o===n?50:Math.round(50*(r.x1-r.x0)/a))}_renderReparto(t,e=!1){const n=this.$("[data-reparto]");if(!n)return;const{walls:i,front:a}=xs(),r=this._repartoValues(t),o=h=>i.length<2?"Pantalla":h===a?"Frente":h<a?a-h>1?`Izquierda ${a-h}`:"Izquierda":h-a>1?`Derecha ${h-a}`:"Derecha";(e||n.childElementCount!==i.length)&&(n.innerHTML=i.map((h,u)=>`<div class="slider"><span>${o(u)}${h.px?` (${h.px} px)`:""}</span><input type="range" min="0" max="100" step="5" data-reparto="${u}"><output></output></div>`).join("")),n.querySelectorAll("[data-reparto]").forEach(h=>{const u=r[+h.dataset.reparto]??0;document.activeElement!==h&&(h.value=u),h.nextElementSibling.textContent=String(u)});const l=r.reduce((h,u)=>h+u,0),c=!Array.isArray(t.cero?.reparto);this.$("[data-reparto-info]").innerHTML=i.length<2?"Con una sola pantalla no hay reparto.":l<=0?"Todas en 0: se usa el reparto automático.":`${c?"<b>Automático</b> (como antes). ":""}Qué parte de las figuras de la tecla 0 va a cada pared: `+i.map((h,u)=>`${o(u).toLowerCase()} ${Math.round(r[u]/l*100)} %`).join(" · ")+". Los valores se toman como proporción (no hace falta que sumen 100). En 0, esa pared queda sin palabras. Cada figura va entera en una pared y puede caer en cualquier parte de ella."}_setFranjas(t){this._commit(e=>e.franjas=zi(t),!1),this._renderFranjas(this.getSettings())}_renderFranjas(t){const e=this.$("[data-franjas-bar]");if(!e)return;const n=Math.max(1,vs()),i=zi(t.franjas||[]).filter(v=>v.desde<n),a=this.$("[data-franjas]");document.activeElement!==a&&(a.value=i.map(v=>`${v.desde}-${Math.min(n,v.hasta)}`).join(", "));const r=i.reduce((v,g)=>v+Math.min(n,g.hasta)-g.desde,0);this.$("[data-franjas-info]").textContent=i.length?`${i.length} franja${i.length>1?"s":""} · ${r} px en negro de ${n} (${Math.round(r/n*100)} %).`:`Sin franjas: se escribe en los ${n} px.`;const o=v=>`${Math.min(n,Math.max(0,v))/n*100}%`,l=(v,g="",m="")=>{const T=document.createElement("div");return T.style.cssText=`position:absolute;top:0;height:100%;box-sizing:border-box;${v}`,T.textContent=g,m&&(T.title=m),T},c=[],h=xs();if(h.walls.forEach((v,g)=>c.push(l(`left:${v.x0*100}%;width:${(v.x1-v.x0)*100}%;border-right:1px solid #55524c;color:#77736b;font-size:10px;line-height:32px;text-align:center;pointer-events:none;overflow:hidden;white-space:nowrap`,h.walls.length>1?`${g===h.front?"frente · ":""}${v.px??""}`:""))),i.forEach((v,g)=>{const m=l(`left:${o(v.desde)};width:calc(${o(v.hasta)} - ${o(v.desde)});background:#000;border:1px dashed #b05050;cursor:pointer`,"",`${v.desde}-${Math.min(n,v.hasta)} px · clic para sacarla`);m.dataset.franja=String(g),c.push(m)}),e.replaceChildren(...c),e.dataset.listo)return;e.dataset.listo="1";let u=null,d=null;const p=v=>{const g=e.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(v.clientX-g.left)/Math.max(1,g.width)))*Math.max(1,vs())/5)*5};e.addEventListener("pointerdown",v=>{if(v.target.dataset.franja!=null){const g=zi(this.getSettings().franjas||[]).filter(m=>m.desde<vs());g.splice(+v.target.dataset.franja,1),this._setFranjas(g);return}u=p(v),e.setPointerCapture(v.pointerId),d=document.createElement("div"),d.style.cssText="position:absolute;top:0;height:100%;background:rgba(0,0,0,.75);border:1px dashed #b05050;pointer-events:none;color:#cfcac0;font-size:10px;line-height:32px;text-align:center;white-space:nowrap;overflow:visible",e.appendChild(d)}),e.addEventListener("pointermove",v=>{if(u==null||!d)return;const g=Math.max(1,vs()),m=Math.min(u,p(v)),T=Math.max(u,p(v));d.style.left=`${m/g*100}%`,d.style.width=`${(T-m)/g*100}%`,d.textContent=`${m}-${T}`});const _=v=>{if(u==null)return;const g=Math.min(u,p(v)),m=Math.max(u,p(v));u=null,d?.remove(),d=null,m-g>=20&&this._setFranjas([...zi(this.getSettings().franjas||[]),{desde:g,hasta:m}])};e.addEventListener("pointerup",_),e.addEventListener("pointercancel",()=>{u=null,d?.remove(),d=null})}_commit(t,e=!0){const n=structuredClone(this.getSettings());t(n),this.onChange(n),e&&this.render(),this.flashSaved()}_click(t){const e=t.target?.closest?.("[data-act]")?.dataset?.act;if(!e)return;const n=t.target.closest(".item"),i=n?+n.dataset.i:-1,a=n?.parentElement?.matches("[data-artists]")?"artists":"loop",r=(o,l)=>{const c=i+l;c<0||c>=o.length||([o[i],o[c]]=[o[c],o[i]])};if(e==="close")this.toggle(!1);else if(e==="pick-input"&&t.shiftKey){const o=+t.target.closest("button").dataset.ch,l=o===this.inputsSec||o===this.currentChannel?0:o;this.inputsSec=l;const c=this.$("[data-channel2]");c&&(c.value=String(l)),this.onChannel2?.(l),this.flashSaved()}else if(e==="pick-input"){const o=+t.target.closest("button").dataset.ch;this.currentChannel=o,this.inputsCur=o;const l=this.$("[data-channel]");l&&l.options.length>=o&&(l.value=String(o)),this.peak=0,this.onChannel?.(o),this.flashSaved()}else if(e==="devices")this.requestDevices();else if(e==="show-prompt")this.onShowPrompt?.(this.$("[data-grid-text]")?.value||"");else if(e==="reparto-parejo"||e==="reparto-auto"){const o=xs().walls,l=o.reduce((h,u)=>h+(u.x1-u.x0),0)||1,c=e==="reparto-auto"?null:o.map(h=>Math.round((h.x1-h.x0)/l*100));this._commit(h=>h.cero={...h.cero||{},reparto:c},!1),this._renderReparto(this.getSettings(),!0)}else if(e==="franjas-clear")this._setFranjas([]);else if(e==="add-artist")this._commit(o=>o.artists=[...o.artists||[],{name:""}]);else if(e==="add-step")this._commit(o=>o.loop=[...o.loop||[],{tipo:"texto",contenido:"",render:"letras",duracion:10,letras:""}]);else if(e==="up")this._commit(o=>r(o[a],-1));else if(e==="down")this._commit(o=>r(o[a],1));else if(e==="del")this._commit(o=>o[a].splice(i,1));else if(e==="reset-prompt")this._commit(o=>o.prompt_estetica="");else if(e==="swatch")this._commit(o=>o.marca={...o.marca||{},acento:t.target.dataset.color.toUpperCase()});else if(e==="open-logos")this.onOpenFolder?.("logos");else if(e==="open-rec")this.onOpenFolder?.("grabaciones");else if(e==="crono-hoy"){const o=this.$("[data-crono-fecha]");o&&(o.value=""),this.onCronograma?.("")}else if(e==="crono-refresh")this.onCronograma?.(this.$("[data-crono-fecha]")?.value||"");else if(e==="acreditaciones")this.onOpenPage?.("acreditaciones","https://www.flatfestival.org/acreditaciones");else if(e==="crono-usar")this._useCrono(t.target.closest("[data-g]").dataset.g);else if(e==="rec-dir")this.onSetRec?.(this.$("[data-rec-on]").checked,this.$("[data-rec-dir]").value.trim());else if(e==="reset-prompt-grilla")this._commit(o=>o.prompt_grilla="");else if(e==="test-grid")this.$("[data-grid-preview]").textContent="Pidiendo la grilla…",this.onTestGrid?.(this.$("[data-grid-text]").value.trim());else if(e==="preview")this.onPreviewStyle?.(t.target.dataset.stylePreview);else if(e==="brand-font"){const o=Object.assign(document.createElement("input"),{type:"file",accept:".woff2,.woff,.ttf,.otf"});o.onchange=()=>{const l=o.files?.[0];if(!l)return;const c=new FileReader;c.onload=()=>this._commit(h=>h.marca={...h.marca||{},fuente:c.result,fuente_nombre:l.name}),c.readAsDataURL(l)},o.click()}else if(e==="record")this.onRecord?.();else if(e==="stop")this.onStop?.();else if(e==="save-key"){const o=this.$("[data-key]"),l=o.value.trim();if(!l)return;this.onSaveKey(l)?(o.value="",this.$("[data-key-status]").textContent="guardando…"):this.setKeyStatus({ok:!1,error:"backend desconectado: abre start_mac.command"})}else if(e==="scan")this.onScanLogos?.(this.getSettings().loop[i].carpeta);else if(e==="del-logo")this._commit(o=>o.loop[i].imagenes.splice(+t.target.dataset.k,1));else if(e==="upload-logos"){const o=Object.assign(document.createElement("input"),{type:"file",accept:"image/*",multiple:!0});o.onchange=async()=>{const l=[...o.files||[]],c=await Promise.all(l.map(h=>new Promise(u=>{const d=new FileReader;d.onload=()=>u(d.result),d.readAsDataURL(h)})));this._commit(h=>h.loop[i].imagenes=[...h.loop[i].imagenes||[],...c])},o.click()}else e==="upload"&&(this.fileInput.value="",this.fileInput.onchange=()=>{const o=this.fileInput.files?.[0];if(!o)return;const l=new FileReader;l.onload=()=>this._commit(c=>c.loop[i].contenido=l.result),l.readAsDataURL(o)},this.fileInput.click())}_input(t){const e=t.target;if(e.matches("[data-channel2]")){t.type==="change"&&(this.inputsSec=+e.value,this.onChannel2?.(+e.value),this.flashSaved());return}if(e.matches("[data-channel]")){t.type==="change"&&(this.currentChannel=+e.value,this.peak=0,this.onChannel?.(+e.value),this.flashSaved());return}if(e.matches("[data-device]")){t.type==="change"&&(this.currentDevice=e.value,this._renderChannels(),this.peak=0,this.onDevice(e.value),this.flashSaved());return}if(e.matches("[data-prompt-grilla]")){clearTimeout(this._promptGT),this._promptGT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_grilla=o===(this.defaultPromptGrid||"").trim()?"":o,!1)},500);return}if(e.matches("[data-prompt]")){clearTimeout(this._promptT),this._promptT=setTimeout(()=>{const o=e.value.trim();this._commit(l=>l.prompt_estetica=o===this.defaultPrompt.trim()?"":o,!1)},500);return}if(e.dataset.opt){const o=e.dataset.opt;e.type!=="checkbox"&&(e.nextElementSibling.textContent=(+e.value).toFixed(2)),this._commit(l=>l[o]=e.type==="checkbox"?e.checked:+e.value,!1);return}if(e.dataset.style){this._commit(o=>{const l={activos:[],modo:"llm",...o.estilos||{}},c=new Set(l.activos);e.checked?c.add(e.dataset.style):c.delete(e.dataset.style),o.estilos={...l,activos:[...c]}},!1);return}if(e.matches("[data-estmodo]")){if(t.type==="input")return;this._commit(o=>o.estilos={...o.estilos||{},modo:e.value},!1);return}if(e.dataset.marca){if(t.type==="input"&&e.type==="checkbox")return;this._commit(o=>o.marca={...o.marca||{},[e.dataset.marca]:e.type==="checkbox"?e.checked:e.value},!1);return}if(e.dataset.reparto!=null){const o=this._repartoValues(this.getSettings());o[+e.dataset.reparto]=+e.value,e.nextElementSibling.textContent=e.value,this._commit(l=>l.cero={...l.cero||{},reparto:o},!1),this._renderReparto(this.getSettings());return}if(e.dataset.cero||e.dataset.brillo){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cero?"cero":"brillo",l=e.dataset.cero||e.dataset.brillo;e.type==="range"&&(e.nextElementSibling.textContent=o==="brillo"?(+e.value).toFixed(2):e.value),this._commit(c=>c[o]={...c[o]||{},[l]:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.muro){const o=e.dataset.muro;if(e.type==="range"&&(e.nextElementSibling.textContent=e.value),t.type==="input"&&e.tagName==="SELECT")return;this._commit(l=>l.muro={...l.muro||{},[o]:e.type==="checkbox"?e.checked:e.type==="range"?+e.value:e.value},!1);return}if(e.dataset.cad){if(t.type==="input"&&e.tagName==="SELECT")return;const o=e.dataset.cad;this._commit(l=>{const c=this._cadence(l);o==="preset"?Object.assign(c,{preset:e.value},xr[e.value]||{}):c[o]=Math.max(0,+e.value||0),l.cadencia=c},o==="preset");return}if(e.matches("[data-voz]")){this._commit(o=>o.inicio_por_voz=e.checked,!1);return}if(e.matches("[data-umbral-voz]")){this.$("[data-umbral-val]").textContent=Number(e.value).toFixed(2),this._commit(o=>o.umbral_voz=+e.value,!1);return}if(e.matches("select[data-formato]")){e.value==="otro"?(this.$("[data-formato-otro]").style.display="",this.$("[data-formato-otro]").focus()):this._commit(o=>o.formato=e.value,!1);return}if(e.matches("[data-franjas]")){if(t.type==="input")return;this._setFranjas(zi(e.value));return}if(e.matches("[data-formato-otro]")){/^\s*\d{3,5}\s*[x×X*]\s*\d{3,5}\s*(@\s*\d{1,5}\s*)?(\/\s*\*?\d{2,5}(\s*,\s*\*?\d{2,5})+\s*)?$/.test(e.value)&&this._commit(o=>o.formato=e.value.replace(/\s/g,"").replace(/^(\d+)[×*X]+(\d+)/,"$1x$2"),!1);return}if(e.dataset.sopt){if(e.type==="radio"&&!e.checked)return;const o=e.dataset.sopt;this._commit(l=>l[o]=e.value,!1),(o==="forma_grilla"||o==="grilla_preset")&&this._renderPresets(this.getSettings()),o==="dibujo_letras"&&(this.$('select[data-sopt="tratamiento"]').disabled=e.value!=="brillo");return}if(e.matches("[data-rec-on]")){t.type==="change"&&this.onSetRec?.(e.checked,this.$("[data-rec-dir]").value.trim());return}if(e.matches("[data-rec-dir]"))return;if(e.matches("[data-crono-fecha]")){t.type==="change"&&e.value&&(this.$("[data-crono-info]").textContent="Leyendo el cronograma…",this.onCronograma?.(e.value));return}if(e.matches("[data-crono-i]")){if(t.type!=="change")return;const o=e.closest("[data-g]").dataset.g;this.crono[o][+e.dataset.cronoI].usar=e.checked,this._cronoConfirm="",this._renderCrono();return}if(e.matches("[data-presentacion]")){if(t.type!=="change")return;const o=Object.values(Fe).map(c=>c.toLowerCase()),l=Fe[e.value]||Fe.umbral;this._commit(c=>{c.presentacion=e.value;const h=c.loop||[];let u=h.findIndex(d=>d&&d.tipo==="texto"&&o.includes(String(d.contenido||"").trim().toLowerCase()));u<0&&(u=h.findIndex(d=>d&&d.tipo==="texto")),u>=0&&(h[u]={...h[u],contenido:l,letras:l.toUpperCase()})});return}if(e.matches("[data-curaduria]")){clearTimeout(this._curT),this._curT=setTimeout(()=>this._commit(o=>o.curaduria=e.value.trim(),!1),500);return}const n=e.dataset.field,i=e.closest(".item");if(!n||!i)return;const a=+i.dataset.i;if(n==="artist"){this._commit(o=>o.artists[a].name=e.value,!1);return}if(n==="tecla"){if(t.type!=="input")return;const o=e.value.trim().toLowerCase().slice(0,1);if(o&&(xa.has(o)||!/^[\p{L}\p{N}]$/u.test(o))){this._keyMsg=xa.has(o)?`La tecla ${o.toUpperCase()} es del show (C, D, F, S, P, T, L, 0, 5): elegí otra.`:"Sólo una letra o un número.",this.render();return}this._commit(l=>l.artists[a].tecla=o||void 0);return}if(n==="animacion"){t.type==="change"&&this._commit(o=>o.artists[a].animacion=e.value||void 0,!1);return}if(t.type==="input"&&(n==="tipo"||n==="render"))return;const r=n==="tipo";this._commit(o=>{const l=o.loop[a];if(n==="duracion")l.duracion=Math.max(2,+e.value||10);else if(n==="por_pagina")l.por_pagina=Math.max(1,+e.value||8);else if(n==="monocromo")l.monocromo=e.checked;else{if(n==="contenido"&&e.readOnly)return;l[n]=e.value}n==="tipo"&&(l.render=l.tipo==="logos"?"imagen":"letras",l.tipo==="logos"&&Object.assign(l,{carpeta:l.carpeta||"logos/otros",imagenes:l.imagenes||[],por_pagina:l.por_pagina||8,monocromo:l.monocromo??!0}))},r)}}const m0=`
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
`,g0=`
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
`;class _0{constructor({count:t=8e4,W:e=1778,H:n=1e3}={}){this.N=t,this.W=e,this.H=n,this.start=new Float32Array(t*3),this.target=new Float32Array(t*3),this.data=new Float32Array(t*4);for(let a=0;a<t;a++)this._ambient(this.target,a),this.start.set(this.target.subarray(a*3,a*3+3),a*3),this.data[a*4]=Math.random(),this.data[a*4+1]=Math.random()*.4;const i=new un;this.aStart=new Ge(this.start,3).setUsage(ji),this.aTarget=new Ge(this.target,3).setUsage(ji),this.aData=new Ge(this.data,4).setUsage(ji),i.setAttribute("position",this.aTarget),i.setAttribute("aStart",this.aStart),i.setAttribute("aTarget",this.aTarget),i.setAttribute("aData",this.aData),this.uniforms={uTime:{value:0},uT0:{value:-100},uDur:{value:2.6},uRms:{value:0},uSize:{value:2.3},uScale:{value:1e3},uNoise:{value:2.5},uCamDist:{value:1866},uOpacity:{value:0},uDensity:{value:1},uBase:{value:new Yt("#F4F1EA")},uSecond:{value:new Yt("#8C8984")}},this.points=new Mg(i,new Ee({uniforms:this.uniforms,vertexShader:m0,fragmentShader:g0,transparent:!0,depthWrite:!1,depthTest:!1,blending:Mo,blendSrc:Es,blendDst:Es})),this.points.frustumCulled=!1,this.points.renderOrder=-1,this.opacity=0,this.opacityTarget=.12,this.noiseTarget=2.5,this.time=0}_ambient(t,e){t[e*3]=(Math.random()-.5)*this.W*1.1,t[e*3+1]=(Math.random()-.5)*this.H*1.1,t[e*3+2]=(Math.random()-.5)*700}resize(t,e,n,i,a){this.W=t,this.H=e,this.uniforms.uScale.value=n/(2*Math.tan(Sc.degToRad(i/2))),this.uniforms.uCamDist.value=a}_freezeCurrent(){const t=Math.min(1,Math.max(0,(this.time-this.uniforms.uT0.value)/this.uniforms.uDur.value));if(t>=1)this.start.set(this.target);else for(let e=0;e<this.start.length;e++)this.start[e]+=(this.target[e]-this.start[e])*t}_commit(t){this.uniforms.uT0.value=this.time,this.uniforms.uDur.value=t,this.aStart.needsUpdate=!0,this.aTarget.needsUpdate=!0,this.aData.needsUpdate=!0}setFigure(t,e,n=220){if(!t?.mask||!t?.lum)return;this._freezeCurrent();const i=t.res,{mask:a,lum:r}=t,o=[];for(let v=0;v<a.length;v++)a[v]>.5&&o.push(v);if(!o.length)return;const l=v=>{const g=v%i;return g===0||g===i-1||a[v-1]<.5||a[v+1]<.5||a[v-i]<.5||a[v+i]<.5},{k:c,cx:h,cy:u,ox:d,oy:p}=e;let _=1;for(let v=0;v<this.N;v++){let g,m=0,T=0;for(let y=0;y<12&&(g=o[Math.random()*o.length|0],m=l(g)?1:0,T=r[g],!(Math.random()<(m?1:.25+.75*T)));y++);const b=g%i+Math.random()-.5,S=(g/i|0)+Math.random()-.5,E=(b-d)*c+h,A=(p-S)*c+u,C=(T-.5)*n+(Math.random()-.5)*n*.18;this.target[v*3]=E,this.target[v*3+1]=A,this.target[v*3+2]=C;const R=Math.hypot(E-h,A-u);R>_&&(_=R),this.data[v*4+1]=T,this.data[v*4+3]=m}for(let v=0;v<this.N;v++){const g=Math.hypot(this.target[v*3]-h,this.target[v*3+1]-u)/_;this.data[v*4+2]=g*1.4+Math.random()*.9}this.uniforms.uDensity.value=Math.min(1.6,Math.max(.35,o.length*1.6/this.N)),this._commit(2.6),this.opacityTarget=1,this.noiseTarget=2.2}scatter(){this._freezeCurrent();for(let t=0;t<this.N;t++){const e=t*3,n=this.start[e],i=this.start[e+1],a=Math.hypot(n,i)+1,r=120+Math.random()*420;this.target[e]=n+n/a*r+(Math.random()-.5)*260,this.target[e+1]=i+i/a*r+Math.random()*220,this.target[e+2]=this.start[e+2]+(Math.random()-.5)*600,this.data[t*4+2]=Math.random()*.8,this.data[t*4+3]=0}this._commit(4.5),this.opacityTarget=.16,this.noiseTarget=9}setPalette(t,e){this.uniforms.uBase.value.copy(t),this.uniforms.uSecond.value.copy(e)}update(t,e,n,{visible:i=!0,intensity:a=1}={}){this.time=e;const r=this.uniforms;r.uTime.value=e,r.uRms.value=n;const o=i?this.opacityTarget*a:0;this.opacity+=(o-this.opacity)*(1-Math.exp(-t*1.2)),r.uOpacity.value=this.opacity,r.uNoise.value+=(this.noiseTarget-r.uNoise.value)*(1-Math.exp(-t*.8)),this.points.visible=this.opacity>.002}}class v0{constructor(t){this.field=t,this.canvas=document.createElement("canvas"),this.canvas.id="overlay-lines",document.body.appendChild(this.canvas),this.g=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){const t=Rn(),e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(t.w*e),this.canvas.height=Math.round(t.h*e),this.dpr=e}sx(t){return(t/this.field.W+.5)*this.canvas.width}sy(t){return(.5-t/this.field.H)*this.canvas.height}draw(t){const e=this.g,n=this.field,i=this.canvas.width,a=this.canvas.height;e.clearRect(0,0,i,a);const r=this.dpr,o=n.sparseCfg?.lineas||"figura";if(n.sparse.length>1&&o!=="no"){const l=Math.min(3,n.gainPalabras??1);e.lineWidth=r*1.2,e.strokeStyle=`rgba(220,220,220,${Math.min(1,(n.sparse.length>40?.12:.22)*l)})`,e.beginPath();const c=(h,u)=>h.para===u.para&&h.fig===u.fig&&(o!=="oracion"||h.sent===u.sent);n.sparse.forEach((h,u)=>u&&c(n.sparse[u-1],h)?e.lineTo(this.sx(h.x),this.sy(h.y)):e.moveTo(this.sx(h.x),this.sy(h.y))),e.stroke(),e.fillStyle=`rgba(255,152,152,${Math.min(1,.9*l)})`;for(const h of n.sparse)e.fillRect(this.sx(h.x)-r*1.5,this.sy(h.y)-r*1.5,r*3,r*3)}}}const po=["topografia","trama","erosion","eco","silueta"],x0={topografia:.3,trama:.24,erosion:.2,eco:.14,silueta:.12},oe=512;function M0(s){let t=2166136261;for(const e of String(s))t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function Do(s){let t=s>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Gl(s){const t=Do(s),e=new Float32Array(512);for(let r=0;r<512;r++)e[r]=t();const n=(r,o)=>e[((r*73856093^o*19349663)>>>0)%512],i=r=>r*r*(3-2*r),a=(r,o)=>{const l=Math.floor(r),c=Math.floor(o),h=i(r-l),u=i(o-c),d=n(l,c),p=n(l+1,c),_=n(l,c+1),v=n(l+1,c+1);return d+(p-d)*h+(_-d)*u+(d-p-_+v)*h*u};return(r,o)=>a(r,o)*.55+a(r*2.03+7.1,o*2.03+3.3)*.3+a(r*4.1+1.7,o*4.1+9.2)*.15}function y0(s){const t=Do(s^2654435769)();let e=0;for(const n of po)if(e+=x0[n],t<e)return n;return"topografia"}const ue=(s,t=0)=>Number.isFinite(+s)?+s:t;function Vl(s){if(!Array.isArray(s)||!s.length)return null;const t=document.createElement("canvas");t.width=t.height=oe;const e=t.getContext("2d",{willReadFrequently:!0}),n=oe/100;e.lineCap="round",e.lineJoin="round";let i=0;for(const a of s.slice(0,60)){if(!a||typeof a!="object")continue;const r=String(a.tipo||"").toLowerCase(),o=Math.min(1,Math.max(.08,ue(a.tono,1)));e.globalCompositeOperation=a.restar?"destination-out":"source-over",e.globalAlpha=a.restar?1:o,e.fillStyle=e.strokeStyle="#fff",e.save();try{if(r.startsWith("elip")||r.startsWith("circ")){const l=Math.max(.3,ue(a.rx,ue(a.r,5))),c=Math.max(.3,ue(a.ry,ue(a.r,l)));e.beginPath(),e.ellipse(ue(a.cx,50)*n,ue(a.cy,50)*n,l*n,c*n,ue(a.giro)*Math.PI/180,0,Math.PI*2),e.fill()}else if(r.startsWith("anil")||r.startsWith("ring"))e.lineWidth=Math.max(.5,ue(a.grosor,2))*n,e.beginPath(),e.arc(ue(a.cx,50)*n,ue(a.cy,50)*n,Math.max(.5,ue(a.r,10))*n,0,Math.PI*2),e.stroke();else if(r.startsWith("arc"))e.lineWidth=Math.max(.5,ue(a.grosor,2))*n,e.beginPath(),e.arc(ue(a.cx,50)*n,ue(a.cy,50)*n,Math.max(.5,ue(a.r,10))*n,ue(a.desde)*Math.PI/180,ue(a.hasta,180)*Math.PI/180),e.stroke();else if(r.startsWith("rect")){const l=ue(a.w,10),c=ue(a.h,10),h=ue(a.x,45),u=ue(a.y,45);e.translate((h+l/2)*n,(u+c/2)*n),e.rotate(ue(a.giro)*Math.PI/180),e.fillRect(-l/2*n,-c/2*n,l*n,c*n)}else{const l=(Array.isArray(a.puntos)?a.puntos:[]).filter(c=>Array.isArray(c)&&c.length>=2).map(c=>[ue(c[0])*n,ue(c[1])*n]);if(l.length<2)throw 0;if(e.beginPath(),e.moveTo(...l[0]),r.startsWith("pol")&&l.length>=3){for(const c of l.slice(1))e.lineTo(...c);e.closePath(),e.fill()}else{for(let c=1;c<l.length-1;c++)e.quadraticCurveTo(l[c][0],l[c][1],(l[c][0]+l[c+1][0])/2,(l[c][1]+l[c+1][1])/2);e.lineTo(...l[l.length-1]),e.lineWidth=Math.max(.5,ue(a.grosor,2))*n,e.stroke()}}i++}catch{}e.restore()}return i<2?null:Io(e.getImageData(0,0,oe,oe).data,.04)}function Io(s,t=.43){const e=new Float32Array(oe*oe);let n=oe,i=oe,a=-1,r=-1,o=0;for(let l=0;l<oe*oe;l++){const c=s[l*4+3]/255;if(c<t)continue;e[l]=c,o++;const h=l%oe,u=l/oe|0;h<n&&(n=h),h>a&&(a=h),u<i&&(i=u),u>r&&(r=u)}return o<oe*oe*.004?null:{mask:e,bbox:{x:n,y:i,w:a-n+1,h:r-i+1},res:oe}}function gi(s,t,e,n=.84){if(!s||!s.mask)return null;const i=s.bbox||{x:0,y:0,w:oe,h:oe},a=Math.max(i.h/(e*n),2*i.w/(t*.9)),r=i.x+i.w/2,o=i.y+i.h/2,l=new Float32Array(t*e),c=(h,u)=>h>=0&&h<oe&&u>=0&&u<oe?s.mask[(u|0)*oe+(h|0)]:0;for(let h=0;h<e;h++)for(let u=0;u<t;u++){const d=r+(u-t/2)*(a/2),p=o+(h-e/2)*a;let _=0,v=0;for(const g of[.17,.5,.83])for(const m of[.25,.75]){const T=c(d+m*(a/2),p+g*a);_+=T,T>v&&(v=T)}l[h*t+u]=.55*(_/6)+.45*v}return l}function S0(s,t,e){const n=document.createElement("canvas");n.width=n.height=oe;const i=n.getContext("2d"),a=s.length,r=Math.max(...s.map(l=>l.length)),o=oe/Math.max(a,r/2);return i.fillStyle="#fff",s.forEach((l,c)=>[...l].forEach((h,u)=>h==="#"&&i.fillRect(u*o/2,c*o,o/2+.6,o+.6))),gi(Io(i.getImageData(0,0,oe,oe).data),t,e)}function b0(s,t,e){if(!Array.isArray(s)||!s.length)return null;const n=s.length,i=Math.max(...s.map(h=>h.length)),a=oe/Math.max(n,i/2),r=document.createElement("canvas");r.width=r.height=oe;const o=r.getContext("2d");o.fillStyle="#fff",s.forEach((h,u)=>[...h].forEach((d,p)=>{const _=+d;_>0&&(o.globalAlpha=.14+.86*(Math.min(9,_)/9),o.fillRect(p*a/2,u*a,a/2+.6,a+.6))}));const l=document.createElement("canvas");l.width=l.height=oe;const c=l.getContext("2d",{willReadFrequently:!0});try{c.filter=`blur(${(a*.28).toFixed(1)}px)`}catch{}return c.drawImage(r,0,0),gi(Io(c.getImageData(0,0,oe,oe).data,.06),t,e,.88)}function E0(s,t,e){const n=[];for(let a=0;a<e;a++)for(let r=0;r<t;r++){const o=s[a*t+r];(r>0&&s[a*t+r-1]!==o||a>0&&s[(a-1)*t+r]!==o)&&n.push(r*.5,a)}const i=new Float32Array(t*e);for(let a=0;a<e;a++)for(let r=0;r<t;r++){let o=1e9;const l=r*.5;for(let h=0;h<n.length;h+=2){const u=n[h]-l,d=n[h+1]-a,p=u*u+d*d;p<o&&(o=p)}const c=Math.sqrt(o);i[a*t+r]=s[a*t+r]?-c:c}return i}function Wl(s,t,e,n,i){const a=t*e,r=new Float32Array(a),o=new Uint8Array(a),l=new Uint8Array(a);for(let _=0;_<a;_++)l[_]=s[_]>.22?1:0;const c=E0(l,t,e),h=Gl(i),u=Gl(i^1540483477),d=Do(i),p=(_,v)=>v*t+_;if(n==="topografia"){const _=1.7+d()*.6,v=.9+d()*1.1,g=2+Math.floor(d()*2);for(let m=0;m<e;m++)for(let T=0;T<t;T++){const b=p(T,m),S=c[b];if(S>_*(g+.5))continue;const A=(S+(h(T*.07,m*.14)-.5)*2*v*Math.min(1,Math.abs(S)/3+.15))/_,C=Math.round(A),R=Math.abs(A-C),y=C===0?.3:S<=0?.17+.12*s[b]:.16;R>y||(C===0?(r[b]=1,o[b]=1):S<=0?r[b]=.45+.55*Math.min(1,s[b]*1.3):r[b]=.75*Math.pow(.6,C-1))}}else if(n==="trama")for(let _=0;_<e;_++)for(let v=0;v<t;v++){const g=p(v,_),m=c[g],T=(h(v*.23,_*.46)-.5)*.5+(d()-.5)*.18;if(m<=0){const b=Math.min(1,.35+-m/3.2);r[g]=Math.max(.16,Math.min(1,b*(.55+.45*Math.min(1,s[g]*1.4))+T)),b>.95&&d()<.05&&(o[g]=1)}else if(m<3.5){const b=.3*Math.exp(-m/1.2)+T*.5;b>.12&&d()<.7&&(r[g]=b)}}else if(n==="erosion"){const _=d()<.5?-1:1,v=6+d()*10;for(let g=0;g<e;g++)for(let m=0;m<t;m++){const T=p(m,g),b=c[T],S=h(m*.09,g*.18),E=u(m*.16,g*.32);b<=0&&(-b>S*2.2-.3&&E<.8?r[T]=.6+.4*Math.min(1,s[T]*1.3):d()<.35&&(r[T]=.3))}for(let g=0;g<e;g++)for(let m=0;m<t;m++){const T=p(m,g);if(!l[T]||c[T]<-2.2||d()>.4)continue;const b=1+Math.floor(d()*v),S=m+_*b*2,E=g+Math.round((d()-.65)*b*.4);if(S<0||S>=t||E<0||E>=e)continue;const A=p(S,E);l[A]||(r[A]=Math.max(r[A],.85*(1-b/(v+2))),d()<.3&&(o[A]=1))}}else if(n==="eco"){const _=(d()<.5?-1:1)*(9+Math.floor(d()*7)),v=Math.round((d()-.5)*3),g=[1,.62,.38,.2];for(let m=g.length-1;m>=0;m--)for(let T=0;T<e;T++){const b=m>0&&u(.5,T*.35)>.62?Math.round((u(3.3,T*.35)-.5)*8):0;for(let S=0;S<t;S++){const E=S-_*m-b,A=T-v*m;if(E<0||E>=t||A<0||A>=e)continue;const C=p(E,A);if(!l[C])continue;const R=p(S,T),y=g[m]*(.6+.4*s[C]);y>r[R]&&(r[R]=y),m===0&&c[C]>-.6?o[R]=1:m===0&&(o[R]=0)}}}else for(let _=0;_<a;_++)s[_]<.12||(r[_]=.35+.65*Math.min(1,s[_]*1.2),c[_]>-.6&&s[_]>.5&&(o[_]=1));return{tone:r,accent:o}}function $l(s,t,e,n){const i=" .:-=+*#%@",a=[];for(let r=0;r<n;r++){let o="";for(let l=0;l<e;l++){const c=r*e+l;o+=t&&t[c]&&s[c]>0?"▒":i[Math.min(9,Math.round(s[c]*9))]}a.push(o.replace(/\s+$/,""))}return a}const mn=new URLSearchParams(location.search),ei=(s,t)=>mn.has(s)&&Number.isFinite(+mn.get(s))?+mn.get(s):t,ya="poesia.settings.v1",Mr="poesia.resume";function w0(){let s=mo;try{s=JSON.parse(localStorage.getItem(ya)||"null")?.formato||s}catch{}return Math.round(18e3*Math.max(1,Zl(s)/2.47))}const eh=typeof window<"u"&&(!!window.obsstudio||mn.get("obs")==="1"),nn=mn.get("control")==="1",T0=!0,Qn=!nn&&T0,Xl=nn||Qn,ql=mn.get("rele")||new URL("api.php",location.href).href,Se={pool:Math.round(Math.min(1e5,Math.max(2e3,ei("pool",w0())))),points:Math.round(Math.min(3e5,Math.max(0,ei("points",8e4)))),ws:mn.get("ws")||"ws://localhost:8765",worldH:1e3,bloom:ei("bloom",.55),grain:ei("grain",.055),dpr:eh?Math.max(.5,ei("dpr",1)):Math.min(window.devicePixelRatio||1,ei("dpr",/Macintosh|Mac OS X/.test(navigator.userAgent)?1.25:1.5)),idleText:"FLAT"};async function A0(){await Tg();const s=document.getElementById("stage"),t=new _g({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),e=Math.min(t.capabilities.maxTextureSize||16384,16384),n=(f,x=Rn().w,I=Rn().h)=>Math.min(f,e/Math.max(1,x),e/Math.max(1,I));t.setPixelRatio(n(Se.dpr));const i=Rn();t.setSize(i.w,i.h),t.setClearColor(0,1),t.toneMapping=Nn,s.appendChild(t.domElement);const a=new vg;a.background=new Yt(0);const r=30,o=new Ke(r,i.w/i.h,10,8e3),l=Se.worldH/2/Math.tan(Sc.degToRad(r/2));o.position.set(0,0,l);const c=e>=8192&&ei("atlas",4096)>=4096,h=new wg(t,c?{size:4096,cell:160}:{size:2048,cell:80}),u=new Fg({atlas:h,count:Se.pool,aspect:o.aspect,worldH:Se.worldH,idleText:Se.idleText});a.add(u.mesh);const d=new v0(u),p=new _0({count:Se.points,W:u.W,H:u.H});a.add(p.points),u.onFigure=(f,x)=>{K.pointcloud!==!1&&Se.points>0&&p.setFigure(f,x,u.depth)},u.onRelease=()=>p.scatter();const _=Xg(t,a,o,{bloomStrength:Se.bloom,grain:Se.grain});let v=null;const g=["caligrama","ascii","glitch","marca"];let m=0,T="",b="caligrama";function S(f){const x=K.estilos||{},I=(x.activos||[]).filter(q=>g.includes(q)),D=I.length?I:["caligrama"];let N;if(x.modo==="secuencia")N=D[m++%D.length];else if(x.modo!=="azar"&&D.includes(f))N=f;else{const q=D.length>1?D.filter(ot=>ot!==T):D;N=q[Math.random()*q.length|0]}return T=N,N}const E=f=>Math.min(f*3,Math.round(f*2*(u.focus.w/u.H)*.85));function A(f){clearTimeout(v);let x=Zc(f);const I=S(f.estilo);b=I;const D=K.marca||{};if(I==="glitch"?x={...x,estilo:Math.random()<.5?"ascii":"caligrama"}:I==="marca"?x={...x,estilo:"marca",mayusculas:D.mayusculas!==!1,paleta:{base:D.base||"#F4F1EA",secundario:D.secundario||"#8C8984",acento:D.acento||"#E3A14B",uso_acento:.18}}:x={...x,estilo:I},D.global&&(x.paleta={base:D.base||"#F4F1EA",secundario:D.secundario||"#8C8984",acento:D.acento||"#E3A14B",uso_acento:x.paleta?.uso_acento??.08}),x.ascii_filas=K.ascii_filas||40,u.setKeywords(x.palabras_clave),u.setPalette(x.paleta),u.setPhysics(x.fisica),x.modo_visual==="simbolico"&&f.source!=="forzar-simbolico"&&(x={...x,modo_visual:"hibrido"}),(K.imagenes||"grilla")==="grilla"||f.forzar_grilla){const N=u.bdRows,q=E(N),ot=f.grilla_origen==="reintento"?" (2.º intento)":"",ft=(de,Ae)=>de?{tone:de,origen:Ae}:null,bt=()=>Array.isArray(f.formas)&&f.formas.length?ft(gi(Vl(f.formas),q,N),`composición del LLM (${f.formas.length} formas)${ot}`):null,Pt=()=>x.grilla?ft(S0(x.grilla,q,N),`grilla del LLM${ot}`):null,Lt=()=>Array.isArray(f.grilla_tonos)&&f.grilla_tonos.length?ft(b0(f.grilla_tonos,q,N),`imagen ASCII del modelo${ot}`):null,Et=()=>{const de=x.svg_paths?.length&&aa(x.svg_paths.map(Ae=>({d:Ae,op:"fill"})),{});return de?ft(gi(de,q,N),"silueta SVG del LLM"):null},Dt=(de,Ae)=>de?ft(gi(W(de),q,N),Ae):null,Gt=()=>Dt(f.emoji,`emoji ${f.emoji||""}`),Ft=_a[x.figura]?x.figura:"luna",se=()=>Dt(G[Ft],`biblioteca (${Ft})`)||ft(gi(aa(_a[Ft],{}),q,N),`biblioteca (${Ft})`),Qt=Array.isArray(f.grilla_letras)&&f.grilla_letras.length?{grid:f.grilla_letras,origen:`letras transcriptas (ASCII)${ot}`,chars:!0}:null,Tt=K.forma_grilla==="emoji"?[Gt,bt,Pt,Et]:[Lt,bt,Pt,Et,Gt],ce=[()=>Qt,...Tt].reduce((de,Ae)=>de||Ae(),null)||se(),te=M0(JSON.stringify([x.figura,f.emoji,f.formas,f.grilla,f.verso||x.verso,x.palabras_clave])),Ie=K.tratamiento||"azar",qe=!ce.chars&&["rampa","hibrido","estructura"].includes(K.dibujo_letras)?K.dibujo_letras:null,we=ce.chars?"letras":qe||(po.includes(Ie)?Ie:Ie==="llm"&&po.includes(f.tratamiento)?f.tratamiento:y0(te));let xn=ce.grid,ae=ce.grid;if(qe)xn={tone:ce.tone,accent:null,gw:q,gh:N},ae=$l(ce.tone,null,q,N);else if(!ce.chars){const de=Wl(ce.tone,q,N,we,te);xn={tone:de.tone,accent:de.accent,gw:q,gh:N},ae=$l(de.tone,de.accent,q,N)}const Ve=`${ce.origen} · ${we}`,Gn=j.mode==="muro"&&j.state==="perform",Te=ce.chars||qe||Gn?"positivo":y(x);R={grid:ae,origen:Ve,pol:Te},u.edgeAccent=K.contorno_acento!==!1,u.setPalette({...x.paleta||{},acento:K.marca&&K.marca.acento||"#ff9898"}),u.releaseFigure(!0),u.setBackdrop(!0),u.refillSecs=K.cadencia&&K.cadencia.min_s||14,u.setShape(xn,{polaridad:Te,duracion:Math.max(8,+x.duracion_s||16),chars:!!ce.chars,glifos:qe||"brillo"}),Gn&&u.breakWordsOverShape(),Q.setLastDirection({...x,origen:`${Ve} · ${Te}`,pidio:"grilla",estiloVisto:"grilla"}),yt.setDirection(x);return}if(x.modo_visual==="concreto"||x.modo_visual==="hibrido"){const N=Math.min(4200,Se.pool*.32);let q=null,ot="biblioteca";x.svg_paths.length&&(q=aa(x.svg_paths.map(ft=>({d:ft,op:"fill"})),{interiorTarget:N}),q&&(ot="llm")),q||(q=aa(_a[x.figura],{interiorTarget:N})),q&&u.formFigure(q,{...x,figura:x.figura_libre||x.figura}),Q.setLastDirection({...x,origen:ot,pidio:x.imagenes,estiloVisto:I})}else u.releaseFigure(!0),Q.setLastDirection({...x,origen:"sin figura"});yt.setDirection(x)}let C=!1,R=null;function y(f){const x=K.polaridad||"alternar";return x==="positivo"||x==="negativo"?x:x==="llm"&&(f.polaridad==="positivo"||f.polaridad==="negativo")?f.polaridad:(C=!C,C?"negativo":"positivo")}function M(f,x=E(u.bdRows),I=u.bdRows,D=.8){if(!f||!f.mask)return null;const N=512,q=f.bbox||{x:0,y:0,w:N,h:N},ot=Math.max(q.h/(I*D),2*q.w/(x*.92)),ft=q.x+q.w/2,bt=q.y+q.h/2,Pt=(Dt,Gt)=>Dt>=0&&Dt<N&&Gt>=0&&Gt<N?f.mask[(Gt|0)*N+(Dt|0)]:0,Lt=[];for(let Dt=0;Dt<I;Dt++){const Gt=new Uint8Array(x);for(let Ft=0;Ft<x;Ft++){const se=ft+(Ft-x/2)*(ot/2),Qt=bt+(Dt-I/2)*ot;let Tt=0;for(const ce of[.2,.5,.8])for(const te of[.25,.75])Tt+=Pt(se+te*(ot/2),Qt+ce*ot)>.5?1:0;Gt[Ft]=Tt>=3?1:0}Lt.push(Gt)}const Et=[];for(let Dt=0;Dt<I;Dt++){let Gt="";for(let Ft=0;Ft<x;Ft++){let se=0;for(let Tt=-1;Tt<=1;Tt++)for(let ce=-1;ce<=1;ce++)(ce||Tt)&&Lt[Dt+Tt]?.[Ft+ce]&&se++;const Qt=Lt[Dt][Ft]?se>=2:se>=6;Gt+=Qt?"#":"."}Et.push(Gt)}return Et.some(Dt=>Dt.includes("#"))?Et:null}const U=new Map;function W(f){if(!f)return null;if(U.has(f))return U.get(f);const x=512,I=document.createElement("canvas");I.width=I.height=x;const D=I.getContext("2d",{willReadFrequently:!0});D.font=`${Math.round(x*.74)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif`,D.textAlign="center",D.textBaseline="middle",D.fillStyle="#fff",D.fillText(f,x/2,x/2);const N=D.getImageData(0,0,x,x).data,q=new Float32Array(x*x);let ot=x,ft=x,bt=-1,Pt=-1,Lt=0;for(let Ft=0;Ft<x;Ft++)for(let se=0;se<x;se++)N[(Ft*x+se)*4+3]>110&&(q[Ft*x+se]=1,Lt++,se<ot&&(ot=se),se>bt&&(bt=se),Ft<ft&&(ft=Ft),Ft>Pt&&(Pt=Ft));let Et=null;const Dt=bt-ot+1,Gt=Pt-ft+1;return Lt>x*x*.01&&!(Lt/(Dt*Gt)>.93&&Math.abs(Dt/Gt-1)<.35)&&(Et={mask:q,bbox:{x:ot,y:ft,w:Dt,h:Gt},res:x}),U.set(f,Et),Et}const G={luna:"🌙",corazon:"❤",gota:"💧",ojo:"👁",sol:"☀",estrella:"⭐",espiral:"🌀",ola:"🌊",arbol:"🌳",pajaro:"🐦",pez:"🐟",hoja:"🍃",flor:"🌷",montana:"⛰",llama:"🔥",mariposa:"🦋",reloj:"⌛",casa:"🏠",mano:"✋",nube:"☁"};function z(f,x){clearTimeout(v),it.send({type:"inject_verse",text:f,item_id:x})||(v=setTimeout(()=>A(mr(f)),300))}function O(f,x,I=!1){!j.recording&&!I||(j.mode==="palabras"||j.mode==="pocas"||j.mode==="muro"?u.wordsDelta(f,x):u.typeDelta(f,x))}function H(f,x,I=!1){!j.recording&&!I||(j.mode==="palabras"||j.mode==="pocas"||j.mode==="muro"?u.completeWords(f,x):u.completeLine(f,x))}let B=-1e9,$=0,rt=0;function at(f){const x=performance.now(),I=Math.min(.1,(x-rt)/1e3);if(rt=x,L||Qn||j.state!=="artist"||K.inicio_por_voz===!1||x-(j.artistAt||0)<3e3){$=0;return}f>(K.umbral_voz??.35)?$+=I:$=Math.max(0,$-I*.5),$>.35&&($=0,V({action:"voz"}),j.start(...j.nextRecording()),Q.setState(j.label()))}function lt(f,x,I){if(I)B=performance.now(),at(f);else if(performance.now()-B<500)return;u.setAudio(f,x),yt.setLevel(f)}let K=structuredClone(pn);try{const f=JSON.parse(localStorage.getItem(ya)||"null");f&&typeof f=="object"&&(K={...K,...f})}catch{}K=Mt(K);let Vt=0,Z="";function ct(){ah(K.formato||mo),nh(K.franjas),document.title=Ma(K);const f=jl();u.setWalls(f.walls,f.front,vo()),u.wallMode=(K.muro?.tipo||"grilla")==="grilla",u.brandAll=K.marca?.global===!0,u.brandUpper=u.brandAll&&K.marca?.mayusculas!==!1,u.wallRows=K.muro?.filas||34;const x={fondo:1,palabras:1,cosas:1,...K.brillo||{}};if(u.gainFondo=+x.fondo,u.gainPalabras=+x.palabras,u.gainCosas=+x.cosas,document.documentElement.style.setProperty("--brillo-cosas",String(+x.cosas)),j.mode==="pocas"&&j.state==="perform"){const D={...pn.cero,...K.cero||{}};u.sparseMax=Math.round(Math.min(80,Math.max(2,+D.palabras||12))),u.sparseCfg={lineas:D.lineas,vida:Math.min(120,Math.max(2,+D.vida||13)),tamanos:D.tamanos,aparecen:Math.min(100,Math.max(5,+D.aparecen||100)),reparto:Array.isArray(D.reparto)?D.reparto:null}}u.wallUpper=K.muro?.mayusculas!==!1;const I=K.marca?.fuente||"";I&&I!==Z&&(Z=I,h.setBrandFont(I))}function Mt(f){const x=mn.get("presentacion");if(!Fe[x])return f;const I=Object.values(Fe).map(q=>q.toLowerCase()),D=Fe[x],N=(f.loop||[]).map(q=>q&&q.tipo==="texto"&&I.includes(String(q.contenido||"").trim().toLowerCase())?{...q,contenido:D,letras:D.toUpperCase()}:q);return{...f,presentacion:x,loop:N}}function pt(f){if(!f.loop_viejo_v13){const x=(f.loop||[]).some(I=>I&&(I.contenido==="loop/flat.png"||I.carpeta==="public/loop/sponsors"));f={...f,loop:x?structuredClone(pn.loop):f.loop,loop_viejo_v13:!0}}if(f.imagenes_v5||(f={...f,imagenes:"grilla",imagenes_v4:!0,imagenes_v5:!0}),f.imagenes_v7||(f={...f,forma_grilla:"llm",grilla_preset:"composicion",tratamiento:f.tratamiento||"azar",imagenes_v7:!0}),!f.titulo_flat_v8){const x=D=>/^\s*umbral\s*$/i.test(String(D||"")),I=(f.loop||[]).map(D=>D&&D.tipo==="texto"&&(x(D.contenido)||x(D.letras))?{...D,contenido:sn,letras:sn.toUpperCase()}:D);f={...f,loop:I,titulo_flat_v8:!0}}if(!f.titulo_v9){const x=D=>/^\s*(umbral|ciclo de charlas y talleres flat)\s*$/i.test(String(D||"")),I=(f.loop||[]).map(D=>D&&D.tipo==="texto"&&(x(D.contenido)||x(D.letras))?{...D,contenido:sn,letras:sn.toUpperCase()}:D);f={...f,loop:I,titulo_v9:!0}}if(f.formato_v9||(f={...f,formato:f.formato==="1822x737"?"1024x768":f.formato,formato_v9:!0}),!f.titulo_v11){const x=D=>/^\s*(encuentro con martel - futuridades|ciclo de charlas y talleres flat)\s*$/i.test(String(D||"")),I=(f.loop||[]).map(D=>D&&D.tipo==="texto"&&(x(D.contenido)||x(D.letras))?{...D,contenido:sn,letras:sn.toUpperCase()}:D);f={...f,loop:I,titulo_v11:!0}}if(!f.titulo_solido_v12){const x=Object.values(Fe).map(D=>D.toLowerCase()),I=(f.loop||[]).map(D=>D&&D.tipo==="texto"&&D.render==="letras"&&x.includes(String(D.contenido||"").trim().toLowerCase())?{...D,render:"solido"}:D);f={...f,loop:I,titulo_solido_v12:!0}}if(f.formato_v10||(f={...f,formato:["1024x768","1822x737","",void 0].includes(f.formato)?"8400x690/3175,1775,3450":f.formato,formato_v10:!0}),!f.loop_apoyan_v14){const x=[...f.loop||[]],I=x.reduce((D,N,q)=>N&&N.tipo==="logos"?q:D,-1);I>=0&&!x.some(D=>D&&D.carpeta==="logos/apoyan")&&x.splice(I+1,0,structuredClone(pn.loop.find(D=>D.carpeta==="logos/apoyan"))),f={...f,loop:x,loop_apoyan_v14:!0}}return f.ascii_v13||(f={...f,imagenes:"grilla",forma_grilla:"llm",grilla_preset:"densidad",dibujo_letras:"hibrido",ascii_v13:!0}),f}function Rt(f,{persist:x=!0}={}){if(K=Mt(pt({...structuredClone(pn),...f})),j.setSettings(K),ct(),!!x){try{localStorage.setItem(ya,JSON.stringify(K))}catch{}clearTimeout(Vt),Vt=setTimeout(()=>it.send({type:"save_settings",settings:K}),400),Ut()}}function Ut(){if(!(mn.has("pool")||18e3*Math.max(1,Zl(K.formato)/2.47)<=u.N*1.05)){try{const f="poesia.poolReload",x=String(K.formato);if(sessionStorage.getItem(f)===x)return;sessionStorage.setItem(f,x),localStorage.setItem(ya,JSON.stringify(K))}catch{return}clearTimeout(Vt),it.send({type:"save_settings",settings:K}),setTimeout(()=>location.reload(),300)}}let kt={};function ee(f){kt={...kt,...f};const x=kt.openai,I=kt.mic;let D="";I==="error"||I==="unavailable"?D="micrófono sin señal":x&&x!=="connected"&&(D=x==="reconnecting"||x==="connecting"?"transcripción reconectando":"sin transcripción");const N=Ma(K);document.title=[D&&`⚠ ${D}`,zt&&`● ${zt}`,N].filter(Boolean).join(" · ")}let zt="",P=0;function F(f,x=!1){Q?.setState(j?.label?.()||f),!(!x||!f)&&(zt=String(f),Q?.setNotice(zt),console.info("[aviso]",zt),ee({}),clearTimeout(P),P=setTimeout(()=>{zt="",Q?.setNotice(""),ee({})},8e3))}const Kt=new Map;let Bt=0;const $t=(f=5e3)=>new Promise(x=>{const I=performance.now(),D=()=>it?.open||performance.now()-I>f?x():setTimeout(D,100);D()});async function wt(f){return Qn?Yg(f,ql):(await $t(),new Promise((x,I)=>{const D=++Bt;if(!it?.send({type:"list_logos",carpeta:f,id:D}))return I(new Error("backend desconectado"));const N=setTimeout(()=>{Kt.delete(D),I(new Error("el backend no respondió la lista de logos"))},5e3);Kt.set(D,q=>{clearTimeout(N),x(q.map(ot=>ot.src))})}))}const j=new u0({field:u,fetchLogos:wt,notify:(f,x)=>F(f,x),interiorTarget:Math.min(4200,Se.pool*.32),onSession:f=>it?.send({type:"session",...f}),onPrerollReset:()=>it?.send({type:"preroll_reset"})});j.setSettings(K),ct();let St=!1,L=!1,w=!1;const V=f=>!L&&it?.send({type:"ui",...f});let tt=0,st=0,J=0,At="";const it=new(Qn?jg:qg)(Qn?ql:Se.ws,{en_vivo:f=>{!f.en_vivo&&j.state!=="loop"&&j.goLoop()},open:()=>{yt.setStatus({backend:"connected"}),Q.setBackend(!0),j.resync(),Q.isOpen&&it.send({type:"list_devices"})},close:()=>{yt.setStatus({backend:"offline",mic:"—",openai:"—"}),Q.setBackend(!1)},hello:f=>{L=!!f.replay,f.replay?F(`RE-PROYECCIÓN · ${String(f.replay.carpeta||"").split(/[\\/]/).pop()}`,!0):w||(w=!0,V({action:"arranque"})),Q.setRecInfo(f.grabacion,f.replay),Us(f.grabacion),f.replay||it.send({type:"cronograma"}),yt.setStatus({backend:"connected",...f.status||{}}),Q.setMicStatus(f.status||{}),Q.setDefaultPrompt(f.default_prompt),Q.setDefaultPromptGrid(f.default_prompt_grilla),f.grid_presets&&Q.setGridPresets(f.grid_presets),Q.setUserDir(f.user_dir),f.key&&(Q.setKeyStatus(f.key),f.key.has_key||Q.toggle(!0));const x=f.settings||{};!St&&Object.keys(x).length?(St=!0,Rt({...K,...x},{persist:!1}),!f.replay&&Object.keys(K).some(I=>JSON.stringify(K[I])!==JSON.stringify(x[I]))&&it.send({type:"save_settings",settings:K}),f.replay||Ut(),Q.isOpen&&Q.render(),j.state==="loop"&&j.goLoop()):Object.keys(x).length||it.send({type:"save_settings",settings:K})},key_status:f=>Q.setKeyStatus(f),cronograma:f=>Q.setCronograma(f),grabacion:f=>{Q.setRecInfo(f),Us(f)},replay_ui:f=>{f.action==="arranque"?(u.clearScene(),j.goLoop()):f.action==="grabar"?j.start(...j.nextRecording()):f.action==="voz"?j.start(...j.nextRecording()):f.action==="detener"?j.stop():f.action==="reanudar"&&f.escena?!f.escena.state||f.escena.state==="loop"?(u.clearScene(),j.goLoop()):hs(f.escena):f.key&&It(f.key),Q.setState(j.label())},replay_settings:f=>Rt({...K,...f.settings||{}},{persist:!1}),mando:f=>{if(L)return;if(f.action==="grabar"||f.action==="detener"){nn||V({action:f.action}),f.action==="grabar"?j.start(...j.nextRecording()):j.stop(),Q.setState(j.label());return}const x=String(f.key||"").toLowerCase();!mt.test(x)&&j.artistForKey(x)<0||(nn||V({key:x}),st=performance.now(),It(x))},estado:f=>{if(!Xl||L||!f.escena)return;J=performance.now();const x=vn(),I=f.escena;Qn&&I.state==="loop"&&x.state==="loop"&&Number.isInteger(I.loop)&&I.loop!==j.loopIndex&&j.goLoop(I.loop-1);const D=x.state===I.state&&x.mode===I.mode&&(x.variant||null)===(I.variant||null)&&x.artist===I.artist&&!!x.recording==!!I.recording,N=JSON.stringify(I);!D&&N!==At&&performance.now()-st>2500?(At=N,I.state==="loop"?j.goLoop():hs({...I})):D&&(At=""),nn&&Q.setState(`pared · ${f.label||j.label()}`)},replay_end:()=>F("Fin de la re-proyección",!0),prompt_preview:f=>Q.setPromptPreview(f),grid_test:f=>{R=null,f.direction&&A({...f.direction,verso:f.text,forzar_grilla:!0}),Q.setGridTest({...f,usada:R})},cadence:f=>Q.setCadence(f),status:f=>{yt.setStatus(f.status||{}),Q.setMicStatus(f.status||{}),ee(f.status||{})},devices:f=>Q.setDevices(f.devices,f.current,f.channel),inputs:f=>Q.setInputs(f),settings:f=>{if(Qn&&f.settings){const x=JSON.stringify([K.loop,K.presentacion]);Rt({...K,...f.settings},{persist:!1}),j.state==="loop"&&JSON.stringify([K.loop,K.presentacion])!==x&&j.goLoop();return}nn||L||!St||!f.settings||(Rt({...K,...f.settings},{persist:!1}),Q.isOpen&&Q.render())},logos:f=>{Kt.get(f.id)?.(f.logos||[]),Kt.delete(f.id),Q.setLogoCount(f.carpeta,(f.logos||[]).length)},audio_reactive:f=>{lt(+f.rms||0,+f.freq||0,!0),Q.setLevel(+f.level||0,+f.db)},speech:f=>{if(j.recording&&j.mode==="poema"&&u.setSpeaking(f.state==="started"),j.mode==="pocas"){const x=performance.now();f.state==="started"&&u.sparseKeep>0&&x-tt>1e3?u.newParagraph():f.state==="started"&&x-tt>700&&u.sparseSent++,f.state==="stopped"&&(tt=x)}},word_delta:f=>O(f.item_id||"voz",f.delta||""),verse_completed:f=>H(f.item_id||"voz",f.text||""),verse_discard:f=>u.discardLine(f.item_id||"voz"),art_direction:f=>{const x=f.data||f;(x.source==="debug"||j.recording&&j.mode!=="pocas")&&A(x)}});if(nn){const f=it.send.bind(it),x=new Set(["session","ui","preroll_reset","inject_verse"]);it.send=I=>x.has(I?.type)?!0:f(I),document.title=`CONTROL · ${document.title}`}const Q=new p0({getSettings:()=>K,onChange:f=>Rt(f),onDevice:f=>it.send({type:"set_device",device:f}),onChannel:f=>it.send({type:"set_channel",channel:f}),onChannel2:f=>it.send({type:"set_channel2",channel:f}),requestDevices:()=>it.send({type:"list_devices"}),onSaveKey:f=>it.send({type:"set_api_key",key:f}),onOpenFolder:f=>it.send({type:"open_folder",que:f}),onSetRec:(f,x)=>it.send({type:"set_rec",activa:f,carpeta:x}),onCronograma:f=>it.send({type:"cronograma",fecha:f}),onOpenPage:(f,x)=>it?.open?it.send({type:"open_page",que:f}):window.open(x,"_blank","noopener"),onTestGrid:f=>{it.send({type:"save_settings",settings:K}),it.send({type:"test_grid",text:f})||Q.setGridTest({ok:!1,error:"sin conexión con el backend"})},onPreviewStyle:f=>{const x=K.estilos;K={...K,estilos:{activos:[f],modo:"azar"}},A({...mr(u.corpus.slice(-120)||"flat"),modo_visual:"concreto",verso:u.corpus.slice(-160)}),K={...K,estilos:x}},onRecord:()=>{if(nn)return void it.send({type:"mando",action:"grabar"});V({action:"grabar"}),j.start(...j.nextRecording()),Q.setState(j.label())},onStop:()=>{if(nn)return void it.send({type:"mando",action:"detener"});V({action:"detener"}),j.stop(),Q.setState(j.label())},onShowPrompt:f=>(it.send({type:"save_settings",settings:K}),it.send({type:"get_prompt",text:f})||Q.setPromptPreview({error:"sin conexión con el backend"})),onScanLogos:f=>wt(f).catch(()=>Q.setLogoCount(f,0))});setInterval(()=>Q.tick(),400),nn&&Q.toggle(!0);const dt={token:0,level:0,target:0,timer:setInterval(()=>{dt.level+=(dt.target-dt.level)*(dt.target>dt.level?.6:.15),(dt.level>.002||dt.target>0)&&lt(dt.level,160+dt.level*140+Math.random()*30,!1)},16)},nt=f=>new Promise(x=>setTimeout(x,f));async function ht(f,x=++dt.token){const I=`sim-${Date.now()}`;j.mode==="poema"&&u.setSpeaking(!0);const D=f.split(/(\s+)/);for(const N of D){if(x!==dt.token)return;if(!N.trim()){dt.target=.05,O(I,N,!0),await nt(70+Math.random()*90);continue}for(let q=0;q<N.length;){if(x!==dt.token)return;const ot=2+(Math.random()*3|0);dt.target=.35+Math.random()*.5,O(I,N.slice(q,q+ot),!0),q+=ot,await nt(55+Math.random()*60)}}dt.target=0,u.setSpeaking(!1),await nt(350),x===dt.token&&(H(I,f,!0),z(f,I))}async function Ct(f){const x=++dt.token;for(const I of f){if(x!==dt.token)return;await ht(I,x),await nt((j.mode==="palabras"?900:4200)+I.length*60)}}const yt=new n0({startOpen:mn.has("debug"),verse:f=>ht(f),poem:f=>Ct(f),stop:()=>{dt.token++,dt.target=0,u.setSpeaking(!1)},physics:f=>u.setPhysics({modo:f}),figure:(f,x,I)=>A({...mr(f),modo_visual:x,figura:f,relleno:I,svg_paths:[],fisica:{...u.phys},verso:u.corpus.slice(-160)}),release:()=>u.releaseFigure(!0)});yt.setStatus({backend:"offline"});const mt=/^(arrowright|arrowleft|[0-9]|s|p|t|l|z)$/;window.addEventListener("keydown",f=>{const x=document.activeElement?.tagName;if(x==="INPUT"||x==="TEXTAREA"||x==="SELECT"){f.key==="Escape"&&document.activeElement.blur();return}if(f.ctrlKey||f.metaKey||f.altKey)return;const I=f.key.toLowerCase();if(!(Qn&&I!=="f")){if(mt.test(I)||j.artistForKey(I)>=0){if(L)return;if(f.preventDefault(),nn)return void it.send({type:"mando",key:I});V({key:I})}It(I,f)}});function It(f,x=null){if(f==="arrowright"||f==="arrowleft"){j.step(f==="arrowright"?1:-1),Q.setState(j.label());return}if(f==="c")Q.toggle();else if(f==="d")yt.toggle();else if(f==="f")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});else if(f==="z")j.goFlatFinal();else if(f==="5"&&L&&j.artistForKey("5")<0)j.goFlatFinal();else if(f==="0")j.goSparse();else if(f==="s")j.toggleRecord();else if(f==="p")j.stop();else if(f==="t")j.startWords();else if(f==="l")j.goLoop();else if(j.artistForKey(f)>=0)j.goArtist(j.artistForKey(f)+1);else if(/^[1-9]$/.test(f))j.notify(`Ningún artista tiene la tecla ${f} (panel C → Artistas)`,!0);else if(f==="escape")Q.toggle(!1),yt.toggle(!1);else if(f===" "&&yt.isOpen)x?.preventDefault(),yt.nextVerse();else return;Q.setState(j.label())}let Nt=0;const Jt=()=>{document.body.classList.remove("hide-cursor"),clearTimeout(Nt),Nt=setTimeout(()=>!yt.isOpen&&!Q.isOpen&&document.body.classList.add("hide-cursor"),2500)};window.addEventListener("mousemove",Jt),Jt();let k=1;function ut(){const{w:f,h:x}=Rn();t.setPixelRatio(n(Se.dpr*k,f,x)),t.setSize(f,x),o.aspect=f/x,o.updateProjectionMatrix(),u.resize(o.aspect,Se.worldH),_.setSize(f,x),p.resize(u.W,u.H,t.domElement.height,r,l)}window.addEventListener("resize",ut),ut();const Y=new Gc;let et=0,gt=0,_t=0,Ot=0;function le(f,x=1/60){const I=Y.elapsedTime+_t,D=Math.round(f/x);for(let N=1;N<=D;N++)u.update(x,I+N*x);_t+=D*x}let he=0,Ht=0;const jt={level:0,burst:0,amp:0,wait:1,frame:0};let De=0;u.onTransition=f=>{if((K.glitch_transiciones??1)<=0)return;const x=performance.now();if(f<.4){if(x-De<1500)return;De=x}f*=K.glitch_transiciones??1,jt.amp=Math.max(jt.burst>0?jt.amp:0,f),jt.burst=Math.max(jt.burst,.18+f*.4)};function Hn(f){const x=b==="glitch"&&u.figure,I=K.glitch_ambiente??0,D=x?1:I*.25;if(jt.wait-=f,jt.burst>0)jt.burst-=f,jt.level=jt.amp*(.6+.4*Math.random()),++jt.frame%2===0&&(u.uniforms.uGlitchSeed.value=Math.random()*1e3,_.film.uniforms.uGlitchSeed.value=Math.random()*1e3);else{jt.level=0;const N=u.rms>.55&&Math.random()<f*4*D;D>0&&(jt.wait<=0||N)&&(jt.burst=.05+Math.random()**2*(x?.7:.25),jt.amp=(x?.35:.15)+Math.random()*(x?.65:.3),jt.wait=-Math.log(1-Math.random())*(x?1.4:9)/Math.max(D,.05))}u.uniforms.uGlitch.value=jt.level,_.film.uniforms.uGlitch.value=jt.level}const Xe=[{name:"alta",dpr:1,points:1},{name:"media",dpr:.85,points:.72},{name:"baja",dpr:.7,points:.5},{name:"mínima",dpr:.6,points:.3}];let ge=0,Be=0,Ze=0;const ai=ei("adaptativo",eh?0:1)!==0;function gn(){const f=Xe[ge];k=f.dpr,t.setPixelRatio(n(Se.dpr*f.dpr)),_.setSize(Rn().w,Rn().h),p.points.geometry.setDrawRange(0,Math.round(Se.points*f.points)),p.resize(u.W,u.H,t.domElement.height,r,l)}function yi(f){!ai||document.hidden||(f<48?(Be+=.5,Ze=0):f>58?(Ze+=.5,Be=0):Be=Ze=0,Be>=4&&ge<Xe.length-1?(ge++,Be=0,gn(),console.info("[calidad] baja a",Xe[ge].name)):Ze>=45&&ge>0&&(ge--,Ze=0,gn(),console.info("[calidad] sube a",Xe[ge].name)))}p.resize(u.W,u.H,t.domElement.height,r,l);function _n(){const f=Y.getDelta(),x=Y.elapsedTime+_t,I=K.pointcloud!==!1;u.depth=80+380*(K.profundidad??.45);const D=I&&u.figure?K.orbita??.6:0;he+=(D-he)*(1-Math.exp(-f*.35));const N=Math.min(1,2.5/o.aspect),q=j.state==="loop"||j.state==="title"||j.state==="flat";Ht+=((q?0:1)-Ht)*(1-Math.exp(-f*1.2));const ot=(Math.sin(x*.055)*.55*he+Math.sin(x*.043)*.015)*N*Ht,ft=(Math.sin(x*.037)*.16*he+Math.sin(x*.031)*.008)*Ht;o.position.set(Math.sin(ot)*Math.cos(ft)*l,Math.sin(ft)*l,Math.cos(ot)*Math.cos(ft)*l),o.lookAt(0,u.figure?u.figure.cy*he*Ht:0,0),Hn(f),u.update(f,x),p.setPalette(u.uniforms.uBase.value,u.uniforms.uSecond.value);const bt=j.state==="artist"||j.state==="perform"&&j.mode==="palabras"||j.stage.visible||j.titleStage.visible,Pt=u.figure?b==="ascii"?.1:b==="marca"?.5:1:1;if(p.update(f,x,u.rms,{visible:I&&!bt,intensity:(K.nube??1)*Pt}),_.render(x),d.draw(u.time),et++,gt+=f,gt>.5){const Lt=et/gt;Ot=Lt,yi(Lt),yt.setStats({fps:Math.round(Lt),calidad:Xe[ge].name,...u.stats()}),et=0,gt=0}Vi(_n)}Vi(_n),requestAnimationFrame(()=>document.getElementById("boot")?.classList.add("gone")),window.poesia={field:u,show:j,config:Q,applyDirection:A,simulateVerse:ht,simulatePoem:Ct,advance:le,CONFIG:Se,emojiFigure:W,maskToGrid:M,treat:Wl,composeFigure:Vl,figureToTone:gi,setTestSettings:f=>K={...K,...f},feedAudio:f=>lt(f,150,!0),setStyleForTest:f=>K={...K,estilos:{activos:[f],modo:"azar"}},glitchNow:(f=.6,x=.9)=>Object.assign(jt,{burst:f,amp:x})},j.goLoop(),hs(),t.domElement.addEventListener("webglcontextlost",f=>{f.preventDefault();let x=[];try{x=JSON.parse(sessionStorage.getItem("poesia.gpu")||"[]").filter(I=>Date.now()-I<12e4),x.push(Date.now()),sessionStorage.setItem("poesia.gpu",JSON.stringify(x))}catch{}if(x.length>3){console.error("[gpu] la placa perdió el dibujo 4 veces en 2 minutos: no recargo más"),document.title="⚠ placa de video: recargar (F5) · "+Ma(K);return}console.warn("[gpu] se perdió el contexto WebGL: recargo y vuelvo a la escena");try{sessionStorage.setItem(Mr,JSON.stringify({at:Date.now(),state:j.state,mode:j.mode,variant:j.variant,artist:j.artistIdx,recording:j.recording}))}catch{}ti(()=>location.reload(),1200)});const vn=()=>({state:j.state,mode:j.mode,variant:j.variant,artist:j.artistIdx,recording:j.recording});if(Xl)setInterval(()=>{performance.now()-J>9e3&&Q.setState("pared · SIN SEÑAL de la salida (¿OBS abierto y la fuente visible?)")},2e3);else{let f="",x=0,I={...Gi};setInterval(()=>{if(L||!it?.open)return;const D={...vn(),...j.state==="loop"?{loop:j.loopIndex}:{}},N=JSON.stringify(D);if(N===f&&++x<5)return;f=N,x=0;const q=Gi.raf-I.raf,ot=Gi.respaldo-I.respaldo;I={...Gi};const ft=`${Math.round(Ot)} c/s${ot>q?" · SIN cuadros del navegador (respaldo)":""}`;it.send({type:"estado",escena:D,label:`${j.label()} · ${ft}`})},1e3)}let cs,Is=!1;function Us(f){if(L)return;const x=f&&f.activa!==!1&&f.carpeta?f.carpeta:null;x&&x!==cs&&Is&&V({action:"reanudar",escena:vn()}),cs=x,Is=!0}function hs(f=null){let x=f;if(!x){try{x=JSON.parse(sessionStorage.getItem(Mr)||"null"),sessionStorage.removeItem(Mr)}catch{return}if(!x||Date.now()-x.at>12e4||L)return;const D={action:"reanudar",escena:{state:x.state,mode:x.mode,variant:x.variant,artist:x.artist,recording:x.recording}};let N=0;const q=()=>it?.open?V(D):++N<40&&ti(q,250);q()}const I=D=>D>=0&&j.artists[D]?.name?.trim();x.state==="artist"&&I(x.artist)?j.goArtist(x.artist+1):x.state==="title"?j.goTitle():x.state==="flat"?j.goFlatFinal():x.state==="perform"&&((x.mode==="muro"||x.mode==="poema")&&I(x.artist)&&(j.goArtist(x.artist+1),j.artistAt=0),j.start(x.mode||"poema",{variante:x.variant||null}),x.recording||j.stop()),Q.setState(j.label())}}A0().catch(s=>{console.error(s),document.body.insertAdjacentHTML("beforeend",`<pre style="position:fixed;bottom:8px;left:8px;color:#8c8984;font:12px monospace">${String(s)}</pre>`)});
