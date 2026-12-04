// ─────────────────────────────────────────────────────────────────────────────
//  orbital.js — Fondo del loop: la nube de puntos de flatfestival.org.
//
//  Es el «Fondo 1» del sitio, portado: una figura matemática hecha de puntos grises (botella de Klein, teseracto,
//  cinta de Möbius, toro…) con anillos alrededor. Cada 2 minutos se dispersa, vibra, vuelve y se transforma en la
//  siguiente. Las figuras, el sombreado y el ciclo son los del sitio; cambia cómo se proyecta:
//
//  · El show usa una sola cámara para un cuadro muy ancho (tres paredes): una figura 3D lejos del centro saldría
//    estirada. Por eso cada pared tiene su propia figura con perspectiva propia alrededor de su centro.
//  · La figura y su momento del ciclo salen del reloj (no del azar): la sala y quien mira por internet ven la misma.
// ─────────────────────────────────────────────────────────────────────────────
import * as THREE from 'three';

// ── figuras (las del sitio) ─────────────────────────────────────────────────
function generateSphere(count, p) { for (let i=0;i<count;i++){const u=Math.random(),v=Math.random();const t=2*Math.PI*u;const ph=Math.acos(2*v-1);const r=1.2+(Math.random()-0.5)*0.04;p[i*3]=r*Math.sin(ph)*Math.cos(t);p[i*3+1]=r*Math.sin(ph)*Math.sin(t);p[i*3+2]=r*Math.cos(ph);} }
function generateKleinBottle(count, p) { for (let i=0;i<count;i++){const u=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2,r0=0.8;const x=(r0+Math.cos(u/2)*Math.sin(v)-Math.sin(u/2)*Math.sin(2*v))*Math.cos(u);const y=(r0+Math.cos(u/2)*Math.sin(v)-Math.sin(u/2)*Math.sin(2*v))*Math.sin(u);const z=Math.sin(u/2)*Math.sin(v)+Math.cos(u/2)*Math.sin(2*v);const s=0.95+(Math.random()-0.5)*0.03;p[i*3]=x*s;p[i*3+1]=y*s;p[i*3+2]=z*s;} }
function generateMobiusStrip(count, p) { for (let i=0;i<count;i++){const u=Math.random()*Math.PI*2,v=(Math.random()-0.5)*1.0,R=1.15;const x=(R+v*Math.cos(u/2))*Math.cos(u);const y=(R+v*Math.cos(u/2))*Math.sin(u);const z=v*Math.sin(u/2);const s=1.0+(Math.random()-0.5)*0.02;p[i*3]=x*s;p[i*3+1]=z*s;p[i*3+2]=y*s;} }
function generateTorusKnot(count, p) { for (let i=0;i<count;i++){const t=Math.random()*Math.PI*2,phi=Math.random()*Math.PI*2;const tr=0.28+(Math.random()-0.5)*0.06;const kx=(Math.sin(t)+2*Math.sin(2*t))*0.42;const ky=(Math.cos(t)-2*Math.cos(2*t))*0.42;const kz=-Math.sin(3*t)*0.42;p[i*3]=kx+tr*Math.cos(phi)*Math.cos(t);p[i*3+1]=ky+tr*Math.sin(phi);p[i*3+2]=kz+tr*Math.cos(phi)*Math.sin(t);} }
function generateBoySurface(count, p) { for (let i=0;i<count;i++){const u=Math.random()*Math.PI,v=Math.random()*Math.PI,s=1.25;const x=s*Math.sin(2*u)*Math.pow(Math.sin(v),2);const y=s*Math.sin(u)*Math.sin(2*v);const z=s*Math.cos(u)*Math.sin(2*v);const n=(Math.random()-0.5)*0.03;p[i*3]=x+n;p[i*3+1]=y+n;p[i*3+2]=z+n;} }
function generateEnneperSurface(count, p) { for (let i=0;i<count;i++){const u=(Math.random()-0.5)*2.2,v=(Math.random()-0.5)*2.2;const x=u-(u*u*u)/3+u*v*v;const y=v-(v*v*v)/3+v*u*u;const z=u*u-v*v;const s=0.55+(Math.random()-0.5)*0.02;p[i*3]=x*s;p[i*3+1]=z*s;p[i*3+2]=y*s;} }
function generateTesseract(count, p) { const V=[];for(let a=-1;a<=1;a+=2)for(let b=-1;b<=1;b+=2)for(let c=-1;c<=1;c+=2)for(let d=-1;d<=1;d+=2)V.push([a,b,c,d]);const E=[];for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){let df=0;for(let k=0;k<4;k++)if(V[i][k]!==V[j][k])df++;if(df===1)E.push([V[i],V[j]]);}const rxw=0.6,ryw=0.4;for(let i=0;i<count;i++){const e=E[i%E.length],t=Math.random();const x4=e[0][0]*(1-t)+e[1][0]*t,y4=e[0][1]*(1-t)+e[1][1]*t,z4=e[0][2]*(1-t)+e[1][2]*t,w4=e[0][3]*(1-t)+e[1][3]*t;const x4r=x4*Math.cos(rxw)-w4*Math.sin(rxw);const w4r=x4*Math.sin(rxw)+w4*Math.cos(rxw);const y4r=y4*Math.cos(ryw)-w4r*Math.sin(ryw);const w4f=y4*Math.sin(ryw)+w4r*Math.cos(ryw);const dist=2.4;const fov=dist/(dist-w4f*0.4);const j=(Math.random()-0.5)*0.06;p[i*3]=x4r*fov*0.75+j;p[i*3+1]=y4r*fov*0.75+j;p[i*3+2]=z4*fov*0.75+j;} }
function generateTorus(count, p) { for (let i=0;i<count;i++){const u=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2,R=1.1;const r=0.45+(Math.random()-0.5)*0.04;p[i*3]=(R+r*Math.cos(v))*Math.cos(u);p[i*3+1]=r*Math.sin(v);p[i*3+2]=(R+r*Math.cos(v))*Math.sin(u);} }
function generateDiniSurface(count, p) { for (let i=0;i<count;i++){const u=0.05+Math.random()*1.95,v=Math.random()*Math.PI*4,a=0.9,b=0.18;const su=Math.sin(u),cu=Math.cos(u);const x=a*Math.cos(v)*su;const y=a*Math.sin(v)*su;const z=a*(cu+Math.log(Math.tan(u/2)))+b*v-1.1;const s=0.65,n=(Math.random()-0.5)*0.03;p[i*3]=x*s+n;p[i*3+1]=z*s+n;p[i*3+2]=y*s+n;} }
function generateGyroid(count, p) { let f=0;while(f<count){const x=(Math.random()-0.5)*3.0,y=(Math.random()-0.5)*3.0,z=(Math.random()-0.5)*3.0;const d=Math.sqrt(x*x+y*y+z*z);if(d>1.45)continue;const g=Math.sin(x*2.5)*Math.cos(y*2.5)+Math.sin(y*2.5)*Math.cos(z*2.5)+Math.sin(z*2.5)*Math.cos(x*2.5);if(Math.abs(g)<0.4){p[f*3]=x*0.85;p[f*3+1]=y*0.85;p[f*3+2]=z*0.85;f++;}} }
function generatePenroseTriangle(count, p) { const n=[[-1.1,-0.6,0.2],[1.1,-0.6,-0.2],[0.0,1.2,0.4]];for(let i=0;i<count;i++){const ei=i%3,s=n[ei],e=n[(ei+1)%3],t=Math.random(),an=Math.random()*Math.PI*2,rb=0.18+(Math.random()-0.5)*0.05;const bx=s[0]*(1-t)+e[0]*t,by=s[1]*(1-t)+e[1]*t,bz=s[2]*(1-t)+e[2]*t;p[i*3]=bx+rb*Math.cos(an);p[i*3+1]=by+rb*Math.sin(an);p[i*3+2]=bz+rb*Math.cos(an*2.0);} }
function generateHelicoidCatenoid(count, p) { const al=0.8;for(let i=0;i<count;i++){const u=(Math.random()-0.5)*2.2,v=(Math.random()-0.5)*Math.PI*2;const sh=Math.sinh(u),ch=Math.cosh(u);const x=Math.cos(al)*ch*Math.sin(v)+Math.sin(al)*sh*Math.cos(v);const y=Math.cos(al)*ch*Math.cos(v)-Math.sin(al)*sh*Math.sin(v);const z=Math.cos(al)*u+Math.sin(al)*v;const s=0.5,n=(Math.random()-0.5)*0.03;p[i*3]=x*s+n;p[i*3+1]=(z-0.5)*s+n;p[i*3+2]=y*s+n;} }

const SHAPES = [
    { generate: generateKleinBottle }, { generate: generatePenroseTriangle }, { generate: generateTesseract },
    { generate: generateBoySurface }, { generate: generateMobiusStrip }, { generate: generateDiniSurface },
    { generate: generateGyroid }, { generate: generateTorusKnot }, { generate: generateEnneperSurface },
    { generate: generateHelicoidCatenoid }, { generate: generateTorus }, { generate: generateSphere }
];

function applyEulerRotation(x,y,z,rx,ry,rz){let cx=Math.cos(rx),sx=Math.sin(rx);let y1=y*cx-z*sx,z1=y*sx+z*cx,x1=x;let cy=Math.cos(ry),sy=Math.sin(ry);let x2=x1*cy+z1*sy,z2=-x1*sy+z1*cy,y2=y1;let cz=Math.cos(rz),sz=Math.sin(rz);let x3=x2*cz-y2*sz,y3=x2*sz+y2*cz,z3=z2;return [x3,y3,z3];}

const ringConfigs = [
    { minR:1.28,maxR:1.52,rx:0.2,ry:0.1,rz:0.0,vSpread:0.064,waveAmp:0.20 },
    { minR:1.68,maxR:2.24,rx:-0.65,ry:0.4,rz:0.3,vSpread:0.28,waveAmp:0.36 },
    { minR:2.48,maxR:2.64,rx:0.85,ry:-0.5,rz:-0.2,vSpread:0.04,waveAmp:0.12 },
    { minR:2.88,maxR:3.60,rx:-0.2,ry:-0.9,rz:0.6,vSpread:0.36,waveAmp:0.44 },
    { minR:1.44,maxR:1.92,rx:1.25,ry:0.8,rz:-0.7,vSpread:0.16,waveAmp:0.24 },
    { minR:3.84,maxR:4.16,rx:-0.1,ry:0.2,rz:-0.1,vSpread:0.08,waveAmp:0.16 }
];
function generateRingWaves(count, startIndex, p) {
    for (let i=0;i<count;i++){const idx=startIndex+i;const ri=i%ringConfigs.length;const c=ringConfigs[ri];const an=Math.random()*Math.PI*2;const r=c.minR+Math.random()*(c.maxR-c.minR);const h=Math.sin(an*3.0+ri*1.5)*c.waveAmp+(Math.random()-0.5)*c.vSpread;const x0=r*Math.cos(an),y0=h,z0=r*Math.sin(an);const [rx,ry,rz]=applyEulerRotation(x0,y0,z0,c.rx,c.ry,c.rz);p[idx*3]=rx;p[idx*3+1]=ry;p[idx*3+2]=rz;}
}

const PLANET_COUNT = 26000, RING_COUNT = 9000, TOTAL_COUNT = PLANET_COUNT + RING_COUNT;
const TOTAL_CYCLE = 120.0, P1_TIME = 42.0, P2_TIME = 54.0; // segundos: quieta y soltándose · dispersión · vibración y vuelta

function rngDe(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// los generadores usan Math.random: con una semilla dan siempre las mismas partículas
function conSemilla(seed, fn) {
  const r = Math.random;
  Math.random = rngDe(seed);
  try {
    fn();
  } finally {
    Math.random = r;
  }
}
// figura del ciclo n: sale del número de ciclo (mismo reloj → misma figura en todas las pantallas), sin repetir la anterior
function figuraDe(n) {
  const h = (k) => Math.floor(rngDe(k * 2654435761)() * SHAPES.length);
  let i = h(n);
  if (i === h(n - 1)) i = (i + 1) % SHAPES.length;
  return i;
}
function generarFigura(n, arr) {
  conSemilla((n + 1) * 7919, () => {
    SHAPES[figuraDe(n)].generate(PLANET_COUNT, arr);
    generateRingWaves(RING_COUNT, PLANET_COUNT, arr);
  });
}

const vertexShader = /* glsl */ `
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
`;
const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float core=smoothstep(0.5,0.4,d);gl_FragColor=vec4(vColor*core,1.0);}
`;

export class FondoOrbital {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);
    this.geo = null; // se arma recién cuando hace falta (35 000 puntos)
    this.clouds = [];
    this.fade = 0;
    this.tint = new THREE.Color(1, 1, 1); // color de las partículas (panel C → Partículas)
    this.tint2 = new THREE.Color(1, 1, 1); // el segundo color de la gama (mezcla de verdes)
    this.contraste = 1;
    this.progress = 0;
    this.cycleN = -1;
    this.baked = false;
    this.reloj = null;
  }

  _build() {
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(TOTAL_COUNT * 3);
    this.target = new Float32Array(TOTAL_COUNT * 3);
    const rnd = new Float32Array(TOTAL_COUNT), type = new Float32Array(TOTAL_COUNT);
    conSemilla(7, () => {
      for (let i = 0; i < TOTAL_COUNT; i++) {
        rnd[i] = Math.random();
        type[i] = i < PLANET_COUNT ? 0 : 1;
      }
    });
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aTargetPosition', new THREE.BufferAttribute(this.target, 3));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(rnd, 1));
    geo.setAttribute('aType', new THREE.BufferAttribute(type, 1));
    this.geo = geo;
  }

  _cloud() {
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 }, uProgress: { value: 0 }, uVibration: { value: 0 }, uMorphProgress: { value: 0 }, uRingReveal: { value: 1 },
        uFade: { value: 0 }, uGain: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uTint2: { value: new THREE.Color(1, 1, 1) }, uContrast: { value: 1 }, uK: { value: 160 }, uD: { value: 1200 }, uPx: { value: 1 },
        uCenter: { value: new THREE.Vector3() }, uRot: { value: new THREE.Matrix3() },
      },
      transparent: false,
      depthWrite: true,
      depthTest: true,
    });
    const pts = new THREE.Points(this.geo, mat);
    pts.frustumCulled = false;
    pts.renderOrder = -10; // antes que las letras (que no miran la profundidad): quedan encima
    this.group.add(pts);
    return pts;
  }

  /** Carga la figura del ciclo n (y la siguiente como destino de la transformación). */
  _load(n, baked) {
    generarFigura(baked ? n + 1 : n, this.pos);
    generarFigura(n + 1, this.target);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aTargetPosition.needsUpdate = true;
    this.cycleN = n;
    this.baked = baked;
  }

  /**
   * @param on      si tiene que verse (aparece y se va con un fundido)
   * @param walls   paredes en unidades del mundo: [{x0, x1}]
   * @param H       alto del mundo · bufH: alto del lienzo en px · gain: brillo · size: tamaño de la figura (1 = como el sitio)
   * @param color   color de las partículas ('#ffffff' = como en flatfestival.org)
   */
  update(dt, { on, walls, H, bufH, gain = 1, size = 1, color = '#ffffff', color2 = color, contraste = 1 }) {
    if (color !== this._color || color2 !== this._color2) {
      this._color = color;
      this._color2 = color2;
      try {
        this.tint.set(color);
        this.tint2.set(color2);
      } catch {
        this.tint.set('#ffffff');
        this.tint2.set('#ffffff');
      }
    }
    this.contraste = contraste;
    this.fade += ((on ? 1 : 0) - this.fade) * (1 - Math.exp(-dt * (on ? 1.2 : 2.5)));
    if (this.fade < 0.004 && !on) {
      this.group.visible = false;
      return;
    }
    if (!this.geo) this._build();
    while (this.clouds.length < walls.length) this.clouds.push(this._cloud());
    this.clouds.forEach((c, i) => (c.visible = i < walls.length));
    this.group.visible = true;

    // el momento del ciclo sale del reloj: todas las pantallas (sala y espectadores) van juntas
    const now = this.reloj ? this.reloj() : Date.now() / 1000; // (reloj: sólo para pruebas)
    const n = Math.floor(now / TOTAL_CYCLE), cycleTime = now - n * TOTAL_CYCLE;
    let target = 0, vib = 0, morph = 0, bake = false;
    if (cycleTime < P1_TIME) target = cycleTime < 15 ? 0 : ((cycleTime - 15) / (P1_TIME - 15)) * 0.2;
    else if (cycleTime < P1_TIME + P2_TIME) target = 0.2 + Math.pow((cycleTime - P1_TIME) / P2_TIME, 1.8) * 0.75;
    else {
      const phase3 = cycleTime - (P1_TIME + P2_TIME);
      if (phase3 < 12) {
        target = 1;
        vib = Math.sin((phase3 / 12) * Math.PI);
      } else {
        const r = (phase3 - 12) / 12;
        target = 1 - Math.pow(r, 1.5);
        vib = (1 - r) * 0.5;
        // vuelve transformándose en la figura siguiente; al 90 % ya es la nueva
        if (r >= 0.9) bake = true;
        else morph = THREE.MathUtils.smoothstep(Math.min(1, r / 0.9), 0, 1);
      }
    }
    if (n !== this.cycleN || bake !== this.baked) this._load(n, bake);
    this.progress += (target - this.progress) * (1 - Math.exp(-dt * 5));

    const t = now % 7200; // acotado: un número chico conserva la precisión dentro del shader
    const e = new THREE.Euler(), m4 = new THREE.Matrix4();
    walls.forEach((w, i) => {
      const u = this.clouds[i].material.uniforms;
      const ww = w.x1 - w.x0;
      const k = Math.min(H / 6.21, ww / 9.0) * size; // el sitio: 6,21 unidades de alto visibles; los anillos miden ~8,5
      u.uTime.value = t;
      u.uProgress.value = this.progress;
      u.uVibration.value = vib;
      u.uMorphProgress.value = morph;
      u.uFade.value = this.fade;
      u.uGain.value = gain;
      u.uTint.value.copy(this.tint);
      u.uTint2.value.copy(this.tint2);
      u.uContrast.value = this.contraste;
      u.uK.value = k;
      u.uD.value = 7.5 * k;
      u.uPx.value = bufH / 810;
      u.uCenter.value.set((w.x0 + w.x1) / 2, 0, 0);
      // cada pared, la misma figura vista desde otro ángulo
      e.set(0, now * 0.048 + i * 2.1, now * 0.018 + i * 0.9);
      u.uRot.value.setFromMatrix4(m4.makeRotationFromEuler(e));
    });
  }
}
