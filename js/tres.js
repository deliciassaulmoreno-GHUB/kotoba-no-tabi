'use strict';
// ============================================================
//  VISTA 3D (beta): los mismos mapas, como una maqueta con luz y sombras.
//  WebGL2 sin librerías. Las piezas están en js/modelos.js; aquí van cámara, luz y dibujo.
//  Unidades: 1 casilla = 1. x hacia el este, z hacia el sur, y hacia arriba.
// ============================================================
const TRES = (() => {
  let gl = null, cvs = null, P = {}, map = null, mapId = null, dead = false, lost = false, q = 1, chars = new Map(), quad = null, T = {}, F = {}, size = [0, 0], slow = 0, frames = 0, lastDraw = 0;
  const SH = 2048, GTYPES = '.,lnfoZ=pcwaxytBkbe~';

  // ---------- matrices (por columnas) ----------
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const ortho = (w, h, n, f) => new Float32Array([2 / w, 0, 0, 0, 0, 2 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);
  const norm = v => { const l = Math.hypot(...v) || 1; return v.map(c => c / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const look = (e, t) => { const z = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };

  // ---------- programas ----------
  const HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
  const VS = HEAD + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aC; layout(location=3) in vec2 aU;
uniform mat4 uVP; uniform vec4 uPos; uniform float uPart[6]; uniform float uT; uniform float uChar; uniform float uYaw; uniform float uRun;
out vec3 vW; out vec3 vL; out vec3 vN; out vec4 vC; out vec2 vU; flat out int vM; out float vD;
void main(){
  vec3 p=aP, n=aN.xyz/127.; vM=int(aN.w); vC=aC; vU=aU*64.-8.;
  if(uChar>.5){
    int k=int(aC.a*255.+.5); float a=k<6?uPart[k]:0.; float y0=k>=4?.34:k>=2?.68:0.;
    if(k>=2){ float s=sin(a),c=cos(a); p.y-=y0;
      if(k<4&&p.y<-.12){ float e=-1.5*uRun,es=sin(e),ec=cos(e); p.y+=.12; p=vec3(p.x,p.y*ec-p.z*es-.12,p.y*es+p.z*ec); n=vec3(n.x,n.y*ec-n.z*es,n.y*es+n.z*ec); } // codos doblados
      if(k>=4&&p.y<-.1){ p.y+=uRun*max(0.,a)*.1; p.z-=uRun*max(0.,a)*.07; } // el pie de atrás se levanta
      p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c); p.y+=y0; }
    else p.y+=a;
    if(k<4) p.z+=uRun*.17*max(0.,p.y-.34); // el cuerpo se echa hacia delante
    float s=sin(uYaw),c=cos(uYaw); p*=uPos.w; p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+uPos.xyz; n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); vC.a=1.;
  } else if(vM==1||vM==18){ float w=max(0.,p.y-(vM==18?0.:.7)); vec2 g=vec2(sin(uT*1.5+p.x*.7+p.z*.5),cos(uT*1.1+p.z*.8))*(vM==18?.12:.022)*w;
    if(vM==18){ vec2 d=p.xz-uPos.xz; float r=length(d); g+=d/max(r,.05)*smoothstep(.75,.1,r)*w*.9; } p.xz+=g; }
  vW=p; vL=uChar>.5?aP:p; vN=n; gl_Position=uVP*vec4(p,1.); vD=gl_Position.w;
}`;
  const NOISE = `
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
`;
  const FS = HEAD + `
in vec3 vW; in vec3 vL; in vec3 vN; in vec4 vC; in vec2 vU; flat in int vM; in float vD; out vec4 oC;
uniform vec3 uEye,uSun,uSunC,uSky,uGndC,uFog; uniform mat4 uSM; uniform sampler2DShadow uShadow; uniform sampler2D uTiles,uAO,uText; uniform vec4 uGrid; uniform float uT,uNight,uSnow,uChar; uniform vec4 uMe; uniform vec2 uRes; uniform vec4 uL[8]; uniform vec3 uLC[8]; uniform float uSea,uSil; uniform vec2 uFogR;
${NOISE}
int tile(ivec2 t){ ivec2 s=textureSize(uTiles,0); return int(texelFetch(uTiles,clamp(t,ivec2(0),s-1),0).r*255.+.5); }
bool soft(int t){ return t<8||t==19; }
vec3 tcol(int t, vec2 p){
  float n=vn(p*1.1),m=vn(p*6.),h=h1(floor(p)); vec3 c;
  if(t==0||t==4||t==5){ c=mix(vec3(.42,.63,.29),vec3(.56,.74,.36),smoothstep(.25,.75,n)); c*=.94+.1*m; float s=vn(p*vec2(26.,9.)); c*=.95+.08*s; }
  else if(t==1){ c=mix(vec3(.25,.46,.21),vec3(.35,.57,.26),n); }
  else if(t==2){ c=mix(vec3(.50,.76,.33),vec3(.57,.82,.38),step(1.,mod(floor(p.x)+floor(p.y),2.))); c*=.97+.05*m; }
  else if(t==3){ c=vec3(.90,.94,.99)*(.95+.06*n); c+=.05*step(.985,h1(floor(p*40.))); }
  else if(t==6){ c=mix(vec3(.93,.82,.60),vec3(.98,.89,.69),n); c*=.97+.05*sin(p.y*9.+sin(p.x*2.3)*1.4); }
  else if(t==7){ c=mix(vec3(.78,.62,.41),vec3(.87,.72,.49),n); c*=.94+.1*m; float g=length(fract(p*3.+h)-.5); c=mix(c,vec3(.72,.66,.56),step(g,.1)*step(.72,h1(floor(p*3.+h)))); }
  else if(t==8){ float r=floor(p.y*2.); vec2 b=vec2(p.x+mod(r,2.)*.5,p.y*2.),f=abs(fract(b)-.5); float e=max(f.x-.455,(f.y-.41)*.5); float k=h1(floor(b)); c=mix(vec3(.70,.69,.66),vec3(.82,.80,.75),k); c*=.95+.08*m; c=mix(c,vec3(.50,.49,.48),smoothstep(-.012,.012,e)); }
  else if(t==9){ vec2 f=abs(fract(p)-.5); float e=max(f.x,f.y); c=vec3(.77,.755,.72)*(.96+.05*h+.03*m); c=mix(c,vec3(.62,.61,.60),smoothstep(.475,.49,e)); }
  else if(t==10){ float g=h1(floor(p*17.)); c=mix(vec3(.72,.71,.68),vec3(.90,.89,.85),g); c*=.96+.06*n; }
  else if(t==11){ c=vec3(.37,.38,.42)*(.93+.1*m+.06*n); c+=.05*step(.93,h1(floor(p*30.))); }
  else if(t==12||t==13){ float u=t==12?p.x:p.y; c=vec3(.37,.38,.42); float s=smoothstep(.18,.2,fract(u))-smoothstep(.70,.72,fract(u)); c=mix(c,vec3(.93,.93,.92),s*(.86+.14*m)); }
  else if(t==14){ c=vec3(.62,.60,.58)*(.94+.08*m); c*=1.-.18*step(.88,fract(p.x*2.)); }
  else if(t==15||t==16){ float u=t==15?p.x:p.y; float k=h1(vec2(floor(u*4.),floor((t==15?p.y:p.x)*.5+h1(vec2(floor(u*4.),3.))))); c=mix(vec3(.60,.42,.27),vec3(.75,.55,.36),k); c*=.93+.1*vn(p*vec2(t==15?22.:3.,t==15?3.:22.)); c*=1.-.45*smoothstep(.42,.49,abs(fract(u*4.)-.5)); }
  else if(t==17){ c=vec3(.80,.79,.76)*(.95+.06*m); vec2 f=abs(fract(p)-.5); c*=1.-.2*smoothstep(.46,.49,max(f.x,f.y)); }
  else if(t==18){ float u=fract(p.y*4.); c=mix(vec3(.62,.61,.59),vec3(.86,.85,.81),smoothstep(0.,.35,u)); }
  else { c=mix(vec3(.72,.63,.45),vec3(.60,.56,.44),n); }
  return c;
}
vec3 ground(vec2 p, vec3 N){
  vec2 w=p+(vec2(vn(p*2.7),vn(p*2.7+9.))-.5)*.34; int t=tile(ivec2(floor(p)));
  ivec2 b=ivec2(floor(w-.5)); vec2 f=smoothstep(0.,1.,fract(w-.5)); int a[4]; a[0]=tile(b); a[1]=tile(b+ivec2(1,0)); a[2]=tile(b+ivec2(0,1)); a[3]=tile(b+ivec2(1,1));
  float g[4]; g[0]=(1.-f.x)*(1.-f.y); g[1]=f.x*(1.-f.y); g[2]=(1.-f.x)*f.y; g[3]=f.x*f.y; float edge=1.;
  if((soft(a[0])||soft(a[1])||soft(a[2])||soft(a[3]))){ float best=-1.; int bi=0; for(int i=0;i<4;i++){ float s=0.; for(int j=0;j<4;j++) if(a[j]==a[i]) s+=g[j]; if(s>best){best=s;bi=i;} } t=a[bi]; edge=best; }
  vec3 c=tcol(t,p);
  if(edge<.999){ float e=smoothstep(.5,.62,edge); if(t<6) c*=mix(1.10,1.,e); else if(t!=19) c*=mix(.80,1.,e); }
  if(N.y<.9){ float k=smoothstep(.93,.75,N.y); vec3 r=mix(vec3(.55,.47,.36),vec3(.70,.62,.47),vn(vW.xz*5.+vW.y*7.)); if(!soft(t)||t==19&&false) r=vec3(.62,.61,.59)*(.8+.3*step(.12,fract(vW.y*7.))); c=mix(c,r,k); }
  return c;
}
float shadow(vec3 w, vec3 N){
  vec4 s=uSM*vec4(w+N*.05,1.); s.xyz=s.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float r=0.; float a=h1(gl_FragCoord.xy)*6.28; vec2 d=vec2(cos(a),sin(a));
  for(int i=0;i<6;i++){ float k=(float(i)+.5)/6.; float t=float(i)*2.4; vec2 o=vec2(cos(t),sin(t))*sqrt(k); o=vec2(o.x*d.x-o.y*d.y,o.x*d.y+o.y*d.x); r+=texture(uShadow,vec3(s.xy+o*.0016,s.z-.0012)); }
  return r/6.;
}
void main(){
  if(uSil>.5){ oC=vec4(vec3(.20,.17,.42)*.34,.34); return; }
  vec3 N=normalize(vN),V=normalize(uEye-vW),c=vC.rgb; float gloss=.10,emi=0.,wrap=.25,ao=1.; vec2 u=vU;
  if(uChar<.5&&vM<20&&vW.y>.6&&uMe.w>.02&&vD<uMe.z-.7){ vec2 d=(gl_FragCoord.xy/uRes*2.-1.-uMe.xy)*vec2(uRes.x/uRes.y,1.); float k=smoothstep(.20*uMe.w,.38*uMe.w,length(d)); oC.a=mix(.06,1.,k); } else oC.a=1.;
  if(vM==20){ c=ground(vW.xz,N); gloss=.02; wrap=.1; ao=mix(.52,1.,texture(uAO,(vW.xz-uGrid.xy)/uGrid.zw).r); }
  else if(vM==1||vM==18){ float n=vn(vL.xz*5.+vL.y*4.),m=vn(vec2(vL.x+vL.y,vL.z-vL.y)*11.); c*=.74+.24*n+.18*m; wrap=.45; gloss=.03; if(vM==18) c*=.62+.75*clamp(vW.y*1.7,0.,1.); }
  else if(vM==2){ float a=abs(fract(u.x*3.6)-.5)*2.; float r=fract(u.y*3.6); c*=.74+.34*smoothstep(.0,.55,a)+.05*h1(floor(u*3.6)); c*=.86+.16*smoothstep(0.,.25,r); N=normalize(N+vec3(1,0,0)*(fract(u.x*3.6)-.5)*.5*step(abs(N.x),abs(N.z)+.3)); gloss=.28; }
  else if(vM==3){ float a=fract(u.x*3.2); c*=.88+.16*h1(vec2(floor(u.x*3.2),1.)); c*=1.-.35*smoothstep(.07,.0,min(a,1.-a)); c*=.94+.1*vn(u*vec2(30.,3.)); gloss=.05; }
  else if(vM==4){ float k=dot(reflect(-V,N),normalize(vec3(.2,.7,.5))); c=mix(c*.65,vec3(.75,.90,1.),smoothstep(.0,1.,fract((u.x+u.y)*.45)>.72?.55:.18)); gloss=.8; emi=uNight*.8*step(.35,h1(floor(u*1.4)+vC.rg*9.)); if(uNight>.5) c=mix(c,vec3(1.,.82,.48),emi); }
  else if(vM==5){ emi=1.; }
  else if(vM==6){ float r=floor(u.y*3.4); vec2 b=vec2(u.x*1.9+mod(r,2.)*.5,u.y*3.4),f=abs(fract(b)-.5); c*=.88+.2*h1(floor(b)); c*=1.-.34*smoothstep(.43,.49,max(f.x,f.y)); gloss=.05; }
  else if(vM==7){ gloss=1.1; c*=.92+.1*vn(u*5.); }
  else if(vM==8){ float r=floor(u.y*7.); vec2 b=vec2(u.x*3.2+mod(r,2.)*.5,u.y*7.),f=abs(fract(b)-.5); c*=.84+.24*h1(floor(b)); c=mix(c,vec3(.80,.74,.68),smoothstep(.42,.47,max(f.x-.03,f.y))*.7); gloss=.04; }
  else if(vM==10){ c*=.78+.34*vn(u*vec2(16.,2.2)); c*=.86+.16*smoothstep(0.,.5,fract(u.y*1.6)); gloss=.0; wrap=.4; }
  else if(vM==12){ vec2 b=u*vec2(1.5,1.55)+vec2(.0,.05),i=floor(b),f=fract(b); float in_=step(.16,f.x)*step(f.x,.84)*step(.24,f.y)*step(f.y,.80);
    if(abs(N.y)<.3&&in_>.5){ float lit=step(.42,h1(i+vC.rg*7.)); vec3 g=mix(vec3(.24,.40,.56),vec3(.55,.76,.90),smoothstep(.2,.9,f.y+(f.x-.5)*.6)); g*=mix(.55,1.,smoothstep(.80,.70,f.y)); g*=1.-.5*smoothstep(.03,.0,abs(f.x-.5)); c=mix(g,vec3(1.,.80,.45),uNight*lit); emi=uNight*lit*.8; gloss=.7; }
    else if(abs(N.y)<.3) c*=1.-.12*smoothstep(.86,.98,f.y); }
  else if(vM==14){ vec2 b=u*vec2(5.5,1.6); float k=min(abs(fract(b.x)-.5)*2.,1.); vec3 g=vec3(1.,.86,.58)*(.86+.2*uNight); float bar=max(smoothstep(.45,.6,k),smoothstep(.44,.47,abs(fract(b.y)-.5))); c=mix(g,c,bar); emi=(1.-bar)*(.18+.6*uNight); }
  else if(vM==16){ c=mix(c,vec3(.97,.95,.90),step(.5,fract(u.x*1.5))); gloss=.05; }
  else if(vM==17){ float n=vn(vec2(u.x*7.,u.y*2.4+uT*4.)); c=mix(vec3(.45,.72,.88),vec3(1.),smoothstep(.35,.8,n)); gloss=.3; emi=.15; }
  else if(vM==19){ vec4 t=texture(uText,vU/16.); c=t.rgb; emi=vC.r*.5+uNight*.5; if(t.a<.4) discard; }
  else if(vM==21){
    vec2 p=vW.xz; ivec2 i=ivec2(floor(p-.5)); vec2 f=fract(p-.5); float a=float(tile(i)==19),b=float(tile(i+ivec2(1,0))==19),d=float(tile(i+ivec2(0,1))==19),e=float(tile(i+ivec2(1,1))==19); float sh=mix(mix(a,b,f.x),mix(d,e,f.x),f.y);
    float t=uT; vec2 r=vec2(vn(p*1.7+vec2(t*.35,t*.2))-vn(p*1.7+vec2(3.-t*.3,t*.25)),vn(p*1.7+vec2(7.+t*.2,-t*.3))-vn(p*1.7+vec2(5.,t*.36)));
    N=normalize(vec3(r.x*.35,1.,r.y*.35)); vec3 deep=mix(vec3(.16,.50,.68),vec3(.07,.40,.70),uSea),shal=mix(vec3(.42,.80,.80),vec3(.34,.82,.86),uSea);
    c=mix(shal,deep,smoothstep(.5,1.,sh)); float fr=pow(1.-max(dot(N,V),0.),3.); c=mix(c,vec3(.75,.90,1.),fr*.6+.05);
    float caus=vn(p*3.2+r*2.+t*.2); c+=.07*smoothstep(.62,.8,caus); float w=sh+.05*sin(t*1.6+p.x*2.+p.y*1.4)+.05*r.x; c=mix(c,vec3(1.),.85*smoothstep(.60,.53,w)+.35*smoothstep(.025,.0,abs(w-.70)));
    vec3 H=normalize(V+uSun); emi=pow(max(dot(N,H),0.),180.)*1.4; gloss=0.; wrap=.6; }
  c=pow(max(c,0.),vec3(2.2)); float nl=dot(N,uSun),dif=max(0.,(nl+wrap)/(1.+wrap)); float sh=nl>-wrap?shadow(vW,N):1.; if(vM==1) sh=mix(sh,1.,.25);
  if(uChar<.5&&vM<20&&vM!=18) ao*=mix(.72,1.,smoothstep(.0,.7,vW.y));
  vec3 amb=mix(uGndC,uSky,N.y*.5+.5); vec3 L=amb*ao+uSunC*dif*sh;
  for(int i=0;i<8;i++){ vec3 d=uL[i].xyz-vW; float r=uL[i].w; if(r>0.){ float k=max(0.,1.-length(d)/r); L+=uLC[i]*k*k*(.45+.55*max(0.,dot(N,normalize(d)))); } }
  vec3 o=c*L; vec3 H=normalize(V+uSun); o+=uSunC*gloss*pow(max(dot(N,H),0.),36.)*sh*.35;
  float rim=pow(1.-max(dot(N,V),0.),3.); if(uChar>.5) o+=uSky*rim*.30; else if(vM!=20&&vM!=21) o+=uSky*rim*.07;
  o=mix(o,c*1.35,clamp(emi,0.,1.)*(vM==21?.0:1.)); if(vM==21) o+=emi*uSunC*sh;
  o=mix(o,uFog,smoothstep(uFogR.x,uFogR.y,vD)*.85);
  if(!(o.r+o.g+o.b<1e4)) o=uFog; oC.rgb=o;
}`;
  const VSD = VS.replace('uVP*vec4(p,1.)', 'uVP*vec4(p,1.)');
  const FSD = HEAD + 'in vec3 vW; flat in int vM; void main(){ if(vM==21) discard; }';
  const VQ = HEAD + 'out vec2 u; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); u=p*.5+.5; gl_Position=vec4(p,0.,1.); }';
  const FB = HEAD + 'in vec2 u; out vec4 o; uniform sampler2D uA; uniform vec2 uD; uniform float uHi; vec3 s(vec2 p){ vec3 c=texture(uA,p).rgb; return uHi>.5?c+max(c-.80,0.)*1.6:c; } void main(){ vec3 c=s(u)*.204; c+=(s(u+uD*1.41)+s(u-uD*1.41))*.304*.66+(s(u+uD*3.29)+s(u-uD*3.29))*.094*2.1; o=vec4(c,1.); }';
  const FC = HEAD + `in vec2 u; out vec4 o; uniform sampler2D uA,uB; uniform vec4 uFx; uniform vec2 uRes; uniform float uNight,uLow;
vec3 tone(vec3 x){ x*=1.02; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec3 a=texture(uA,u).rgb,b=texture(uB,u).rgb; float d=abs(u.y-.47); float k=smoothstep(.27,.56,d-(u.y>.47?uFx.w:uLow)); vec3 c=mix(a,b,k*.95)+max(b-.55,0.)*(.16+.45*uNight);
  c=tone(c); c=pow(c,vec3(1./2.2)); float g=dot(c,vec3(.3,.59,.11)); c=mix(vec3(g),c,1.02); vec2 v=(u-.5)*vec2(1.,.9); c*=1.-dot(v,v)*.42;
  c=mix(c,vec3(0.),uFx.x); o=vec4(c,1.); }`;
  const VP = HEAD + 'layout(location=0) in vec4 aP; layout(location=1) in vec4 aC; uniform mat4 uVP; uniform float uS; out vec4 c; void main(){ gl_Position=uVP*vec4(aP.xyz,1.); gl_PointSize=aP.w*uS/gl_Position.w; c=aC; }';
  const FP = HEAD + 'in vec4 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.35,r)*c.a; if(a<.01) discard; o=vec4(c.rgb*a,a); }';
  const VB = HEAD + 'layout(location=0) in vec2 aQ; uniform mat4 uVP; uniform vec4 uB; uniform vec4 uUV; out vec2 u; void main(){ gl_Position=uVP*vec4(uB.xyz,1.); gl_Position.xy+=aQ*vec2(uB.w,uB.w*uUV.w)*gl_Position.w; u=vec2(uUV.x+(aQ.x*.5+.5)*uUV.z,.5-aQ.y*.5); }';
  const FBB = HEAD + 'in vec2 u; out vec4 o; uniform sampler2D uA; void main(){ vec4 t=texture(uA,u); if(t.a<.05) discard; o=vec4(pow(t.rgb,vec3(2.2))*1.1*t.a,t.a); }';

  function prog(v, f) {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('3D: ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('3D: ' + gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const k = gl.getActiveUniform(p, i).name; u[k.replace('[0]', '')] = gl.getUniformLocation(p, k); } return { p, u };
  }
  function tex(w, h, int, fmt, type, data, filter, wrap) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (data && data.getContext) gl.texImage2D(gl.TEXTURE_2D, 0, int, fmt, type, data); else gl.texImage2D(gl.TEXTURE_2D, 0, int, w, h, 0, fmt, type, data || null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap || gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap || gl.CLAMP_TO_EDGE); return t;
  }
  function init() {
    cvs = document.getElementById('screen3'); if (!cvs) return false;
    gl = cvs.getContext('webgl2', { antialias: false, alpha: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return false;
    cvs.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; cvs.classList.add('hidden'); });
    cvs.addEventListener('webglcontextrestored', () => { lost = false; map = null; stage = stageKey = null; T = {}; F = {}; chars.clear(); size = [0, 0]; try { setup(); } catch (e) { fail(e); } });
    cvs.addEventListener('pointerdown', e => { if (G.scene === 'map' && !G.stage && !modals.length) { drag = { x: e.clientX, y: e.clientY, a: 0, p: pitch, w: cvs.getBoundingClientRect().width }; try { cvs.setPointerCapture(e.pointerId); } catch (x) { } } });
    cvs.addEventListener('pointermove', e => { if (!drag) return; drag.a = -(e.clientX - drag.x) / drag.w * Math.PI; pitch = Math.max(-.34, Math.min(.5, drag.p + (e.clientY - drag.y) / drag.w * 1.6)); });
    ['pointerup', 'pointercancel'].forEach(k => cvs.addEventListener(k, () => { if (!drag) return; turns += Math.abs(drag.a) > .35 ? Math.sign(drag.a) * Math.max(1, Math.round(Math.abs(drag.a) / (Math.PI / 2))) : 0; if (Math.abs(pitch) < .06) pitch = 0; drag = null; }));
    setup(); return true;
  }
  function setup() {
    P = { main: prog(VS, FS), sh: prog(VSD, FSD), blur: prog(VQ, FB), comp: prog(VQ, FC), pts: prog(VP, FP), bb: prog(VB, FBB) };
    T.sh = tex(SH, SH, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    F.sh = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, F.sh); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T.sh, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    quad = gl.createVertexArray(); T.empty = gl.createVertexArray();
    gl.bindVertexArray(quad); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    T.pv = gl.createVertexArray(); T.pb = gl.createBuffer(); gl.bindVertexArray(T.pv); gl.bindBuffer(gl.ARRAY_BUFFER, T.pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
    // señales de misión: roja (historia), azul (nivel), amarilla y celeste
    const c = mkCanvas(704, 72), g = c.getContext('2d'); [['!', '#f8d048', '#b02418'], ['?', '#88d0f8', '#b02418'], ['!', '#d8322c', '#fff'], ['?', '#d8322c', '#fff'], ['!', '#2f6fd0', '#fff'], ['?', '#2f6fd0', '#fff'], ['!', '#2f9a4a', '#fff'], ['?', '#2f9a4a', '#fff'], ['…', '#fff', '#3f6fc4'], ['!', '#e87a20', '#fff'], ['?', '#e87a20', '#fff']].forEach(([k, bg, fg], i) => { const x = i * 64 + 32; g.fillStyle = '#282838'; g.beginPath(); g.arc(x, 31, 28, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 9, 54); g.lineTo(x + 9, 54); g.lineTo(x, 70); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(x, 31, 23, 0, 7); g.fill(); g.fillStyle = fg; g.font = '900 40px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k, x, 33); });
    T.marks = tex(0, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c, gl.LINEAR);
  }
  function fail(e) { console.error(e); dead = true; if (cvs) cvs.classList.add('hidden'); if (S && S.opts) S.opts.v3d = false; toast('⚠️ La vista 3D no funciona en este dispositivo. Sigues en la vista de siempre.', 5000); }

  function targets(w, h) {
    if (size[0] === w && size[1] === h) return; size = [w, h]; cvs.width = w; cvs.height = h;
    for (const k of ['a', 'b1', 'b2']) if (T[k]) gl.deleteTexture(T[k]); for (const k of ['ms', 'a', 'b1', 'b2']) if (F[k]) gl.deleteFramebuffer(F[k]); for (const k of ['rc', 'rd']) if (T[k]) gl.deleteRenderbuffer(T[k]);
    F.hdr = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float'); const fmt = F.hdr ? gl.RGBA16F : gl.RGBA8, type = F.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    const sm = gl.getInternalformatParameter(gl.RENDERBUFFER, fmt, gl.SAMPLES), smp = sm && sm.length ? Math.min(4, sm[0]) : 0;
    F.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, F.ms); T.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, smp, fmt, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, T.rc);
    T.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, smp, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, T.rd);
    const hw = Math.ceil(w / 3), hh = Math.ceil(h / 3); F.half = [hw, hh];
    for (const [k, a, b] of [['a', w, h], ['b1', hw, hh], ['b2', hw, hh]]) { T[k] = tex(a, b, fmt, gl.RGBA, type, null, gl.LINEAR); F[k] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, F[k]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, T[k], 0); }
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('3D: sin destino de dibujo');
  }

  // ---------- mallas en la tarjeta ----------
  function upload(m) {
    const n = m.p.length / 3; if (!n) return null; const buf = new ArrayBuffer(n * 24), f = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf), u16 = new Uint16Array(buf), box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) { const v = m.p[i * 3 + k]; f[i * 6 + k] = v; if (v < box[k]) box[k] = v; if (v > box[k + 3]) box[k + 3] = v; i8[i * 24 + 12 + k] = Math.round(m.n[i * 3 + k] * 127); }
      i8[i * 24 + 15] = m.m[i]; for (let k = 0; k < 4; k++) u8[i * 24 + 16 + k] = m.c[i * 4 + k];
      u16[i * 12 + 10] = Math.max(0, Math.min(65535, (m.u[i * 2] + 8) / 64 * 65535)); u16[i * 12 + 11] = Math.max(0, Math.min(65535, (m.u[i * 2 + 1] + 8) / 64 * 65535));
    }
    const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, false, 24, 12); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 24, 16); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.UNSIGNED_SHORT, true, 24, 20);
    const big = n > 65535, idx = big ? new Uint32Array(m.i) : new Uint16Array(m.i); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); gl.bindVertexArray(null);
    return { vao, vb, ib, n: m.i.length, type: big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, box };
  }
  const drop = b => { if (b) { gl.deleteVertexArray(b.vao); gl.deleteBuffer(b.vb); gl.deleteBuffer(b.ib); } };
  const dropW = w => { if (w) { w.chunks.forEach(drop); [w.tiles, w.ao, w.text].forEach(t => gl.deleteTexture(t)); } };
  function dropMap() { dropW(map); map = null; }

  // casilla de agua a efectos del terreno: también la que pasa bajo un puente
  function wetGrid(m) {
    const h = m.gnd.length, w = m.gnd[0].length, wet = m.gnd.map(r => [...r].map(c => c === '~')), seen = {};
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if ('Bkb'.includes(m.gnd[y][x]) && !seen[y * w + x]) {
      const reg = [], st = [[x, y]]; let touch = false; seen[y * w + x] = 1;
      while (st.length) { const [a, b] = st.pop(); reg.push([a, b]); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = a + i, Y = b + j, c = (m.gnd[Y] || [])[X]; if (c === '~') touch = true; else if (c && 'Bkb'.includes(c) && !seen[Y * w + X]) { seen[Y * w + X] = 1; st.push([X, Y]); } } }
      if (touch) reg.forEach(([a, b]) => { wet[b][a] = true; });
    }
    return wet;
  }
  function build(id) {
    dropMap(); const m = MAPS[id], wet = wetGrid(m), text = MODELOS.atlas(); map = world(m, wet, text, MODELOS.scene(m, id, wet, text)); mapId = id;
  }
  function world(m, wet, text, parts) {
    const h = m.gnd.length, w = m.gnd[0].length;
    const tb = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let c = m.gnd[y][x]; if (wet[y][x]) c = '~'; tb[y * w + x] = Math.max(0, GTYPES.indexOf(c)); }
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); const tiles = tex(w, h, gl.R8, gl.RED, gl.UNSIGNED_BYTE, tb, gl.NEAREST); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    // sombra de contacto: huella de lo que se apoya en el suelo, difuminada
    const M = 12, k = 6, c = mkCanvas((w + M * 2) * k, (h + M * 2) * k), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); const c2 = mkCanvas(c.width, c.height), g2 = c2.getContext('2d'); g2.fillStyle = '#fff'; g2.fillRect(0, 0, c.width, c.height); g2.fillStyle = '#000'; parts.foot.forEach(([x, y, a, b, r]) => { if (r) { g2.beginPath(); g2.arc((x + M) * k, (y + M) * k, a * k, 0, 7); g2.fill(); } else g2.fillRect((x + M) * k, (y + M) * k, a * k, b * k); });
    g.globalAlpha = 1 / 24; for (let i = 0; i < 24; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / 24) * k * .85; g.globalAlpha = 1 / (i + 1); g.drawImage(c2, Math.cos(a) * r, Math.sin(a) * r); }
    return { chunks: parts.chunks.map(upload).filter(Boolean), tiles, ao: tex(0, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c, gl.LINEAR), text: tex(0, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, text.canvas(), gl.LINEAR), grid: [-M, -M, w + M * 2, h + M * 2], w, h, night: !!m.lights, snow: !!m.snow, sea: m.sea ? 1 : 0, fx: parts.fx, tall: parts.tall, hide: parts.hide, wet, m };
  }
  function charMesh(look) { if (!chars.has(look)) chars.set(look, upload(look[0] === '#' ? MODELOS.thing(look.slice(1)) : MODELOS.person(look))); return chars.get(look); }

  // ---------- un fotograma ----------
  const yaw = new Map(), YAW = { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 };
  let cam = null, tilt = 0, occ = 0;
  function people(t) {
    const m = G.map, out = [], add = (key, look, dir, x, z, walk, run, me) => {
      const to = YAW[dir]; let a = yaw.get(key) ?? to, d = to - a; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; a += d * .28; yaw.set(key, a);
      const L = LOOKS[look] || LOOKS.player, s = walk === null ? 0 : Math.sin(walk), amp = run ? 1.05 : .62, bob = walk === null ? Math.sin(t * 2.2 + x * 3) * .006 : run ? 0 : Math.abs(Math.cos(walk)) * .035, hop = run ? Math.abs(s) * .07 : 0;
      const tx = Math.floor(x), tz = Math.floor(z), deck = map.wet[tz] && map.wet[tz][tx] ? .06 : 0;
      out.push({ mesh: charMesh(look), pos: [x, deck + hop, z, look === 'deer' ? 1 : (L.k || 1) * 1.02], yaw: a, part: [bob, bob * 1.25, s * amp, -s * amp, -s * amp, s * amp], run, me, who: true });
    };
    m.npcs.forEach((n, i) => { const b = n.mv ? 1 - n.mv.p / 16 : 0; add(mapId + (n.id || i), n.look, n.dir, n.x + .5 - (n.mv ? n.mv.dx * b : 0), n.y + .55 - (n.mv ? n.mv.dy * b : 0), n.mv ? (n.mv.p / 16 + n.steps) * Math.PI : null); });
    if (G.door && G.door.k) out.push({ mesh: charMesh('#puerta'), pos: [G.door.x + .5, 0, G.door.y + .94, Math.max(.05, G.door.k)], yaw: 0, part: [0, 0, 0, 0, 0, 0] });
    let x = S.x, z = S.y, w = null; if (G.mv) { x += G.mv.dx * G.mv.p / 16; z += G.mv.dy * G.mv.p / 16; w = (G.mv.p / 16 + G.stepN) * Math.PI; } else if (G.bump) w = G.bump / BUMP_MS * Math.PI * 2;
    const q = passing(); if (q) { x += q.x / 16; z += q.y / 16; if (q.p) w = (q.p / 16 + G.stepN) * Math.PI; }
    add('yo', myLook(), S.dir, x + .5, z + .55, w, G.mv && G.mv.run, true); if (q && q.hid) out[out.length - 1].pos[3] = .001; return out;
  }
  // ---------- cámara: vueltas de 90° y arrastre con el dedo ----------
  let rot = 0, turns = 0, pitch = 0, drag = null, stage = null, stageKey = null, scam = null;
  const RING = ['up', 'left', 'down', 'right'], wrapA = a => ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  const turn = n => { if (!on() || G.scene !== 'map' || G.stage) return; turns += n; sfx('sel'); };
  // lo que se pulsa es «hacia arriba en la pantalla»: se traduce a la dirección del mapa
  const dir = d => d && on() && !lost && turns ? RING[((RING.indexOf(d) + turns) % 4 + 4) % 4] : d;
  function calm(now) { // calidad según lo que aguante el dispositivo
    if (lastDraw && now - lastDraw < 200) { slow += now - lastDraw; if (++frames === 45) { if (slow / 45 > 25 && q > .5) q *= .82; slow = frames = 0; } } lastDraw = now;
  }
  function draw() {
    if (lost) return false;
    if (mapId !== G.mapId || !map) { build(G.mapId); cam = null; yaw.clear(); }
    const now = performance.now(), t = now / 1000; calm(now);
    rot += (turns * Math.PI / 2 + (drag ? drag.a : 0) - rot) * (drag ? .5 : .16); if (!drag && Math.abs(turns * Math.PI / 2 - rot) < .002) rot = turns * Math.PI / 2;
    const folk = people(t), me = folk[folk.length - 1], cl = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)), sr = Math.sin(rot), cr = Math.cos(rot), side = sr * sr;
    // cerca de un monumento alto la cámara se inclina para que se vea entero
    let want = 0; for (const [a, b, z1, top, max = 1.5] of map.tall) { const dx = Math.max(0, a - me.pos[0], me.pos[0] - b), dz = me.pos[2] - z1; if (dz > -.6 && dz < 9) want = Math.max(want, Math.min(max, (top - 2.6) / 3) * Math.max(0, 1 - dx / 5) * (dz < 5 ? 1 : (9 - dz) / 4)); } want *= Math.max(0, cr);
    const mx = 6 - side * 1.4, tx = cl(me.pos[0] - sr * .35, mx, map.w - mx), tz = cl(me.pos[2] - cr * .35, 5 + side, map.h - 4.2 - side * 1.8);
    if (!cam || Math.hypot(tx - cam[0], tz - cam[1]) > 6) { cam = [tx, tz]; tilt = want; } else cam = [cam[0] + (tx - cam[0]) * .2, cam[1] + (tz - cam[1]) * .2]; tilt += (want - tilt) * .05;
    const D = 23.5 + tilt * 2.5, pit = Math.max(.34, Math.min(1.35, .82 - tilt * .27 + pitch)), ay = .5 + tilt * 1.3, cp = Math.cos(pit), eye = [cam[0] + D * cp * sr, D * Math.sin(pit) + ay, cam[1] + D * cp * cr];
    // ¿hay algo entre la cámara y el personaje? solo entonces se abre un hueco para verlo
    const o = [me.pos[0], .75, me.pos[2]], d = [cp * sr, Math.sin(pit), cp * cr]; let hid = false;
    if (!G.pass) for (const [x0, x1, z0, z1, top] of map.hide) { let a = .25, b = 9; for (const [p, v, lo, hi] of [[o[0], d[0], x0, x1], [o[1], d[1], 0, top * .8], [o[2], d[2], z0, z1]]) { if (Math.abs(v) < 1e-5) { if (p < lo || p > hi) b = -1; continue; } const u = (lo - p) / v, w = (hi - p) / v; a = Math.max(a, Math.min(u, w)); b = Math.min(b, Math.max(u, w)); } if (a < b) { hid = true; break; } }
    occ += ((hid ? 1 : 0) - occ) * .14;
    render(map, { eye, tgt: [cam[0], ay, cam[1]], fov: .465, near: 4, far: 74, focus: [cam[0] - sr * 2, cam[1] - cr * 2], folk, me, occ, high: tilt * .16, low: 0, marks: true, t }); return true;
  }
  // un escenario aparte (combate, estación, vagón, interior): lo describe js/escenas.js
  function drawStage(def) {
    if (lost) return false;
    const now = performance.now(), t = now / 1000; calm(now);
    if (stageKey !== def.key || !stage) { dropW(stage); stage = null; const text = MODELOS.atlas(), [m, parts] = def.build(text), wet = wetGrid(m); stage = world(m, wet, text, parts || MODELOS.scene(m, def.key, wet, text)); stageKey = def.key; scam = null; }
    const v = def.view(t), k = scam && !v.cut ? .07 : 1; scam = scam || { eye: v.eye, tgt: v.tgt }; for (const p of ['eye', 'tgt']) scam[p] = scam[p].map((a, i) => a + (v[p][i] - a) * k);
    const folk = v.folk.map(c => { const w = c.walk, s = w === undefined || w === null ? 0 : Math.sin(w), idle = Math.sin(t * 2.2 + c.x * 3), bob = c.still ? 0 : w === undefined || w === null ? idle * .008 : Math.abs(Math.cos(w)) * .035; const amp = c.run ? 1.05 : .62, hop = c.run ? Math.abs(s) * .07 : 0, arm = c.arm || 0, leg = c.sit ? -1.35 : 0; return { mesh: charMesh(c.look), pos: [c.x, (c.y || 0) + hop, c.z, (c.k || 1) * (LOOKS[c.look] && c.look !== 'deer' ? LOOKS[c.look].k || 1 : 1)], yaw: c.yaw || 0, run: c.run, part: [bob, bob * 1.4, s * amp - arm, -s * amp - arm, -s * amp + leg, s * amp + leg] }; });
    const sh = v.shake || 0, eye = scam.eye.map((a, i) => a + Math.sin(t * (41 + i * 9)) * sh);
    render(stage, { eye, tgt: scam.tgt, fov: v.fov || .5, near: v.near || 1, far: v.far || 90, focus: v.focus || [scam.tgt[0], scam.tgt[2]], folk, me: null, occ: 0, high: v.high || 0, low: v.low === undefined ? .3 : v.low, fog: v.fog, fogR: v.fogR, light: v.light, extra: v.extra, signs: v.signs, all: true, t }); return true;
  }
  function render(w, v) {
    const { eye, folk, t } = v, fc = v.focus, r = cvs.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const W3 = Math.max(240, Math.round(Math.min(1500, r.width * dpr) * q)), H3 = Math.round(W3 * 2 / 3); targets(W3, H3);
    const VPm = mul(persp(v.fov, 1.5, v.near, v.far), look(eye, v.tgt)), px = v.me ? v.me.pos[0] : -99, pz = v.me ? v.me.pos[2] : -99;
    const sun = norm(v.light && v.light.dir || [-.52, .74, .42]), sz = 27, tex1 = sz / SH; // el mapa de sombras avanza de téxel en téxel, para que no vibre
    const sv = look([sun[0] * 30, sun[1] * 30, sun[2] * 30], [0, 0, 0]), at3 = i => sv[i] * fc[0] + sv[i + 8] * fc[1], snap3 = i => Math.round(at3(i) / tex1) * tex1; sv[12] = -snap3(0); sv[13] = -snap3(1); sv[14] = -at3(2) - 30; const SM = mul(ortho(sz, sz, 1, 62), sv);
    // solo se dibujan las zonas que caen dentro de la vista
    const row = i => [VPm[i], VPm[i + 4], VPm[i + 8], VPm[i + 12]], rw = row(3), planes = [0, 1].flatMap(i => [1, -1].map(s => row(i).map((c, j) => rw[j] + s * c)));
    const inside = ({ box: b }) => planes.every(p => p[0] * (p[0] > 0 ? b[3] : b[0]) + p[1] * (p[1] > 0 ? b[4] : b[1]) + p[2] * (p[2] > 0 ? b[5] : b[2]) + p[3] > 0);
    const vis = w.chunks.filter(inside), visS = w.chunks.filter(({ box: b }) => b[3] > fc[0] - 17 && b[0] < fc[0] + 15 && b[5] > fc[1] - 16 && b[2] < fc[1] + 16);

    const crowd = (u, list) => { gl.uniform1f(u.uChar, 1); for (const c of list) { gl.uniform4fv(u.uPos, c.pos); gl.uniform1f(u.uYaw, c.yaw); gl.uniform1f(u.uRun, c.run ? 1 : 0); gl.uniform1fv(u.uPart, c.part); gl.bindVertexArray(c.mesh.vao); gl.drawElements(gl.TRIANGLES, c.mesh.n, c.mesh.type, 0); } };
    const ground = (u, list) => { gl.uniform1f(u.uT, t); gl.uniform1f(u.uChar, 0); gl.uniform4f(u.uPos, px, 0, pz, 1); for (const c of list) { gl.bindVertexArray(c.vao); gl.drawElements(gl.TRIANGLES, c.n, c.type, 0); } };
    const near = folk.filter(c => c.mesh && (v.all || Math.abs(c.pos[0] - fc[0]) < 19 && Math.abs(c.pos[2] - fc[1]) < 19));
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, F.sh); gl.viewport(0, 0, SH, SH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.useProgram(P.sh.p); gl.uniformMatrix4fv(P.sh.u.uVP, false, SM); ground(P.sh.u, visS); crowd(P.sh.u, near); gl.disable(gl.POLYGON_OFFSET_FILL);

    const N = w.night, fog = v.fog || (N ? [.03, .03, .10] : w.snow ? [.62, .74, .88] : [.50, .74, .88]), li = v.light || {}, fr = v.fogR || [28, 56];
    gl.bindFramebuffer(gl.FRAMEBUFFER, F.ms); gl.viewport(0, 0, W3, H3); gl.clearColor(...fog, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(P.main.p); const u = P.main.u;
    gl.uniformMatrix4fv(u.uVP, false, VPm); gl.uniformMatrix4fv(u.uSM, false, SM); gl.uniform3fv(u.uEye, eye); gl.uniform3fv(u.uSun, sun); gl.uniform3fv(u.uFog, fog); gl.uniform2fv(u.uFogR, fr); gl.uniform1f(u.uNight, N ? 1 : 0); gl.uniform1f(u.uSea, w.sea); gl.uniform4fv(u.uGrid, w.grid); gl.uniform2f(u.uRes, W3, H3); gl.uniform1f(u.uSil, 0);
    gl.uniform3fv(u.uSunC, li.sun || (N ? [.15, .19, .42] : w.snow ? [1.28, 1.20, 1.10] : [1.42, 1.22, .94])); gl.uniform3fv(u.uSky, li.sky || (N ? [.10, .12, .27] : [.36, .45, .62])); gl.uniform3fv(u.uGndC, li.gnd || (N ? [.10, .07, .13] : [.27, .24, .22]));
    if (v.me) { const pm = [px, v.me.pos[1] + .7, pz], cw = k => VPm[k] * pm[0] + VPm[k + 4] * pm[1] + VPm[k + 8] * pm[2] + VPm[k + 12], mw = cw(3); gl.uniform4f(u.uMe, cw(0) / mw, cw(1) / mw, mw, v.occ); } else gl.uniform4f(u.uMe, 0, 0, 0, 0);
    const ls = N && w.m.lights ? w.m.lights.map(([x, y, r2, c]) => ({ x: x / 16, z: y / 16 + .6, r: Math.max(3, r2 / 9), c })).sort((a, b) => Math.hypot(a.x - fc[0], a.z - fc[1]) - Math.hypot(b.x - fc[0], b.z - fc[1])).slice(0, 8) : [], LP = new Float32Array(32), LC = new Float32Array(24);
    ls.forEach((l, i) => { LP.set([l.x, 1.7, l.z, l.r], i * 4); LC.set(hex3(l.c.slice(1)).map(v => Math.pow(v / 255, 2.2) * 2.7), i * 3); }); gl.uniform4fv(u.uL, LP); gl.uniform3fv(u.uLC, LC);
    [[T.sh, 'uShadow'], [w.tiles, 'uTiles'], [w.ao, 'uAO'], [w.text, 'uText']].forEach(([x, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[n], i); }); gl.activeTexture(gl.TEXTURE0);
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); ground(u, vis); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    // quien queda detrás de un edificio se adivina como una sombra de color
    if (v.me) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.depthFunc(gl.GREATER); gl.uniform1f(u.uSil, 1); crowd(u, near.filter(c => c.who)); gl.uniform1f(u.uSil, 0); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); }
    crowd(u, near);

    // señales, humo, nieve, pétalos
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); if (v.marks || v.signs) marks(VPm, t, v.signs); points(w, v, VPm, t, H3); gl.depthMask(true); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, F.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, F.a); gl.blitFramebuffer(0, 0, W3, H3, 0, 0, W3, H3, gl.COLOR_BUFFER_BIT, gl.NEAREST);

    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(T.empty); const [hw, hh] = F.half; gl.useProgram(P.blur.p); gl.uniform1i(P.blur.u.uA, 0); gl.viewport(0, 0, hw, hh); let src = T.a;
    for (let i = 0; i < 4; i++) { const d = i & 1 ? 'b2' : 'b1', s = i < 2 ? 1 : 1.7; gl.bindFramebuffer(gl.FRAMEBUFFER, F[d]); gl.bindTexture(gl.TEXTURE_2D, src); gl.uniform1f(P.blur.u.uHi, i ? 0 : 1); gl.uniform2f(P.blur.u.uD, i & 1 ? 0 : s / hw, i & 1 ? s / hh : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); src = T[d]; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W3, H3); gl.useProgram(P.comp.p); const c = P.comp.u; gl.uniform1i(c.uA, 0); gl.uniform1i(c.uB, 1); gl.uniform1f(c.uNight, N ? 1 : 0); gl.uniform1f(c.uLow, v.low || 0); gl.uniform4f(c.uFx, G.fade || 0, 0, 0, v.high || 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, src); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.a); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
  }
  function marks(VPm, t, signs) {
    const m = G.map, list = [], add = (x, y, z, k) => list.push([x, y + Math.sin(t * 3.8) * .06, z, k[1] === 'C' ? 8 : (k[0] === '?' ? 1 : 0) + (k[1] === 'M' ? 2 : k[1] === 'N' ? 4 : k[1] === 'V' ? 6 : k[1] === 'R' ? 9 : 0)]);
    if (signs) signs.forEach(s => add(...s)); else {
    m.npcs.forEach(n => { const k = markOf(n.id); if (k) { const b = n.mv ? 1 - n.mv.p / 16 : 0; add(n.x + .5 - (n.mv ? n.mv.dx * b : 0), 1.95, n.y + .5 - (n.mv ? n.mv.dy * b : 0), k); } });
    const ek = EKIS[G.mapId]; if (ek && !ekiHas(G.mapId)) add(ek.at[0] + .5, 1.6, ek.at[1] + .5, (S.eki || {})[G.mapId] === 0 ? '?' : '!');
    for (const key in m.doors) { const d = m.doors[key], k = d.id && markOf(d.id); if (k) { const [x, y] = key.split(',').map(Number); add(x + .5, 1.9, y + 1.25, k); } }
    }
    if (!list.length) return; gl.disable(gl.DEPTH_TEST); gl.useProgram(P.bb.p); const u = P.bb.u; gl.uniformMatrix4fv(u.uVP, false, VPm); gl.uniform1i(u.uA, 0); gl.bindTexture(gl.TEXTURE_2D, T.marks); gl.bindVertexArray(quad);
    for (const [x, y, z, i] of list) { gl.uniform4f(u.uB, x, y, z, .036); gl.uniform4f(u.uUV, i / 11, 0, 1 / 11, 1.5 * 72 / 64); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.enable(gl.DEPTH_TEST);
  }
  function points(w, v, VPm, t, H3) {
    const fc = v.focus;
    const o = [], add = (x, y, z, s, r, g, b, a) => o.push(x, y, z, s, r, g, b, a), fr = v => v - Math.floor(v);
    for (const f of w.fx) { if (Math.abs(f.x - fc[0]) > 14 || Math.abs(f.z - fc[1]) > 14) continue;
      if (f.k === 'smoke') for (let i = 0; i < 9; i++) { const k = fr(t / 3.4 + i / 9); add(f.x + Math.sin(k * 5 + i) * .22 * k, f.y + k * 1.7, f.z, .35 + k * .75, .9, .9, .92, .34 * (1 - k)); }
      if (f.k === 'fire') for (let i = 0; i < 12; i++) { const k = fr(t * 1.3 + i / 12); add(f.x + Math.sin(i * 2.4 + t * 3) * .16 * (1 - k), f.y + k * .75, f.z, .46 * (1 - k * .75), 2.2, .9 - k * .5, .16, .8 * (1 - k)); }
      if (f.k === 'spray') for (let i = 0; i < 40; i++) { const k = fr(t * .75 + i / 40), a = i * 2.4; add(f.x + Math.cos(a) * k * .75, f.y + 5.4 * k * (1 - k) * (.75 + (i % 5) * .07), f.z + Math.sin(a) * k * .55, .13, .85, .95, 1, .8); }
      if (f.k === 'petal') for (let i = 0; i < 5; i++) { const k = fr(t * .11 + f.s + i / 5); add(f.x + Math.sin(t * .9 + i * 2 + f.s * 9) * .7 + k * 1.1, 2.3 * (1 - k) + .05, f.z + .6 + Math.cos(t * .7 + i) * .4, .11, f.c[0], f.c[1], f.c[2], Math.min(1, k * 8, (1 - k) * 8)); } }
    if (w.snow && !v.noSnow) for (let i = 0; i < 220; i++) { const k = fr(t * (.09 + (i % 5) * .02) + i * .618), x = fc[0] - 13 + fr(i * .377 + Math.sin(t * .4 + i) * .012 - fc[0] / 26) * 26, z = fc[1] - 13 + fr(i * .733 - fc[1] / 26) * 26; add(x, 8 * (1 - k), z, .12 + (i % 3) * .035, 1.2, 1.25, 1.3, .9); }
    if (v.extra) v.extra(add, t);
    if (v.me) for (const f of G.fx) if (f.k === 'foot') add(f.x + .5, .02, f.y + .7, .2, .5, .4, .25, .4 * (1 - f.t / f.ms)); else if (f.k === 'grass') for (let i = 0; i < 6; i++) { const k = f.t / f.ms; add(f.x + .5 + Math.cos(i) * k * .6, .4 + Math.sin(k * 3.1) * .4, f.y + .6 + Math.sin(i) * k * .3, .12, .3, .62, .16, 1 - k); }
    if (v.me && G.mv && G.mv.run) for (let i = 0; i < 3; i++) { const k = fr(t * 3 + i / 3); add(S.x + .5 + G.mv.dx * (G.mv.p / 16 - .35 - k * .3), .08 + k * .18, S.y + .75 + G.mv.dy * (G.mv.p / 16 - .35 - k * .3), .18 + k * .2, .95, .92, .85, .35 * (1 - k)); }
    if (!o.length) return; gl.useProgram(P.pts.p); gl.uniformMatrix4fv(P.pts.u.uVP, false, VPm); gl.uniform1f(P.pts.u.uS, H3 / (2 * Math.tan(v.fov / 2))); gl.bindVertexArray(T.pv); gl.bindBuffer(gl.ARRAY_BUFFER, T.pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(o), gl.DYNAMIC_DRAW); gl.drawArrays(gl.POINTS, 0, o.length / 8);
  }

  const on = () => !!(S && S.opts ? S.opts.v3d : G.scene === 'title' && G.cover) && !dead;
  // Dibuja en 3D lo que toque; si algo va mal, se vuelve a la vista de siempre sin parar el juego
  function show(def) {
    if (!on()) { hide(); return false; }
    try { if (!gl && !init()) throw new Error('3D: sin WebGL2'); cvs.classList.toggle('hidden', lost); document.body.classList.toggle('v3d', !def && G.scene === 'map' && !lost); document.body.classList.toggle('b3d', G.scene === 'battle' && !lost); return def ? drawStage(def) : draw(); } catch (e) { fail(e); return false; }
  }
  const map3D = () => show(G.stage ? ESCENAS.stage(G.stage) : null), battle3D = () => show(on() && ESCENAS.battle(G.battle)), trip3D = () => show(on() && ESCENAS.trip(G.trip)), title3D = () => show(on() && ESCENAS.title(G.cover));
  function hide() { if (cvs && !cvs.classList.contains('hidden')) cvs.classList.add('hidden'); document.body.classList.remove('v3d', 'b3d'); }
  const free3 = () => { if (gl && !lost) { dropMap(); dropW(stage); stage = stageKey = null; mapId = null; } turns = rot = pitch = 0; };
  return { map3D, battle3D, trip3D, title3D, turn, dir, look: () => [turns, rot, pitch], hide, on, clear: free3, stats: () => ({ q, size, chunks: map && map.chunks.length, tris: map && map.chunks.reduce((n, c) => n + c.n / 3, 0), dead, lost }), retry: () => { dead = false; } };
})();
async function toggle3D() {
  S.opts.v3d = !S.opts.v3d;
  if (S.opts.v3d) { TRES.retry(); if (!document.createElement('canvas').getContext('webgl2')) { S.opts.v3d = false; await say({ es: 'Este dispositivo no puede mostrar la vista 3D. Seguimos con la de siempre.' }); } }
  else TRES.clear();
  save(); if (S.opts.v3d && !S.flags.giro) { S.flags.giro = true; await say({ es: `Puedes girar la cámara para ver lo que tapan los edificios: ${TOUCH ? 'toca ⟲ ⟳ o arrastra el dedo sobre el mapa' : 'teclas Q y E, botones ⟲ ⟳ o arrastra el ratón'}. Arrastrando arriba y abajo cambia la inclinación.` }); }
}
