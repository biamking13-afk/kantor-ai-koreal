// Mesin gambar 3D maskot di atas Three.js (hanya bagian layar yang dipakai yang digambar, latarnya bening): banyak contoh per gambar (bayangan lembut, langit, blur lensa, blur gerak) lalu kulit tembus cahaya.
import * as T from './three.module.js'
export const W = 1080, H = 1920
const NOISE = `
vec3 h33(vec3 p){uvec3 q=uvec3(ivec3(p))*uvec3(1597334673U,3812015801U,2798796415U);uint n=q.x^q.y^q.z;uvec3 u=n*uvec3(1597334673U,3812015801U,2798796415U);return -1.+2.*vec3(u)*(1./float(0xffffffffU));}
vec4 nd(vec3 x){vec3 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
 vec3 ga=h33(i),gb=h33(i+vec3(1,0,0)),gc=h33(i+vec3(0,1,0)),gd=h33(i+vec3(1,1,0)),ge=h33(i+vec3(0,0,1)),gf=h33(i+vec3(1,0,1)),gg=h33(i+vec3(0,1,1)),gh=h33(i+vec3(1,1,1));
 float a=dot(ga,f),b=dot(gb,f-vec3(1,0,0)),c=dot(gc,f-vec3(0,1,0)),d=dot(gd,f-vec3(1,1,0)),e=dot(ge,f-vec3(0,0,1)),g=dot(gf,f-vec3(1,0,1)),h=dot(gg,f-vec3(0,1,1)),k=dot(gh,f-1.);
 float v=a+u.x*(b-a)+u.y*(c-a)+u.z*(e-a)+u.x*u.y*(a-b-c+d)+u.y*u.z*(a-c-e+h)+u.z*u.x*(a-b-e+g)+(-a+b+c-d+e-g-h+k)*u.x*u.y*u.z;
 vec3 q=ga+u.x*(gb-ga)+u.y*(gc-ga)+u.z*(ge-ga)+u.x*u.y*(ga-gb-gc+gd)+u.y*u.z*(ga-gc-ge+gg)+u.z*u.x*(ga-gb-ge+gf)+(-ga+gb+gc-gd+ge-gf-gg+gh)*u.x*u.y*u.z+du*(vec3(b,c,e)-a+u.yzx*vec3(a-b-c+d,a-c-e+h,a-b-e+g)+u.zxy*vec3(a-b-e+g,a-b-c+d,a-c-e+h)+u.yzx*u.zxy*(-a+b+c-d+e-g-h+k));
 return vec4(v,q);}
vec4 fbm(vec3 p,float jejak,int n){vec4 s=vec4(0);float a=1.,t=0.,f=1.;for(int i=0;i<n;i++){float k=smoothstep(.9,.3,jejak*f);if(k>0.){vec4 q=nd(p*f);s+=a*k*vec4(q.x,q.yzw*f);}t+=a;a*=.5;f*=2.;}return s/t;}`
const GESER = `uniform float uBenjol,uRongga;uniform vec3 uDepo,uPusat;
vec3 geser(vec3 p){float G=exp(-pow((p.x-uDepo.x)/1.25,2.)-pow(max(0.,p.y)/1.7,2.)),h=(p.z-uDepo.z)/.45,a=tanh(h);p.z+=uBenjol*G*(a>0.?.8*a:.5*a*exp(-pow((p.z-uDepo.z)/1.3,2.)));
 vec2 q=(p.xz-uPusat.xz)/vec2(2.3,1.45);float R=exp(-dot(q,q)*dot(q,q)*.9)*uRongga;p.y+=R*(.35+max(0.,p.y+.05)*5.2);return p;}`
const LANGIT = `uniform vec4 uLg[4];uniform vec3 uLs;vec3 langit(vec3 d){float x=clamp((d.z-uLs.y)/(uLs.z-uLs.y),0.,1.);vec3 c=uLg[0].yzw;for(int i=1;i<4;i++)c=mix(c,uLg[i].yzw,clamp((x-uLg[i-1].x)/(uLg[i].x-uLg[i-1].x),0.,1.));return c*uLs.x;}`
const VERT = `
#ifdef WARNA
attribute vec3 warna;varying vec3 vC;
#endif
varying vec3 vP,vN,vO;varying vec3 k0,k1,k2;varying float vH;uniform float uMontok;uniform vec2 uFront;
#ifdef SERAT
attribute vec4 aS;attribute vec3 aT;varying vec4 vS;varying vec3 vT;
#endif
#ifdef ASAL
attribute vec3 aA;varying vec3 vA;
#endif
#ifdef JAR
${GESER}
#endif
#ifdef BOLA
varying vec3 vPus;varying float vR;
#endif
void main(){
#ifdef USE_INSTANCING
 mat4 M=modelMatrix*instanceMatrix;
#else
 mat4 M=modelMatrix;
#endif
#ifdef WARNA
 vC=warna;
#endif
 vec4 w=M*vec4(position,1.);vO=position;mat3 q=transpose(inverse(mat3(M)));vN=q*normal;vH=smoothstep(uFront.x-uFront.y,uFront.x+uFront.y,w.z);w.xyz+=normalize(vN)*uMontok*vH;
#ifdef JAR
 {vec3 p0=w.xyz,n=normalize(vN),t1=normalize(cross(n,abs(n.z)<.8?vec3(0,0,1):vec3(1,0,0))),t2=cross(n,t1);vec3 a=geser(p0),b=geser(p0+t1*.012),c=geser(p0+t2*.012);w.xyz=a;vec3 m=cross(b-a,c-a);vN=dot(m,m)>0.?normalize(m):n;}
#endif
#ifdef SERAT
 vS=aS;vT=mat3(M)*aT;
#endif
#ifdef ASAL
 vA=aA;
#endif
 vP=w.xyz;
#ifdef BOLA
 vPus=M[3].xyz;vR=(length(M[0].xyz)+length(M[1].xyz)+length(M[2].xyz))/3.;
#endif
 k0=q[0];k1=q[1];k2=q[2];gl_Position=projectionMatrix*viewMatrix*w;}`
const FRAG = `
layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;
#ifdef WARNA
varying vec3 vC;
#endif
varying vec3 vP,vN,vO;varying vec3 k0,k1,k2;varying float vH;
#ifdef SERAT
varying vec4 vS;varying vec3 vT;
#endif
#ifdef ASAL
varying vec3 vA;
#endif
uniform vec4 uA1,uA2,uA3;uniform vec4 uPijarDlm;uniform sampler2D uTeks;
uniform vec3 uTarik;uniform vec4 uBasah;uniform float uBias,uLembap;
uniform vec3 uCam,uArah,uDasar,uTepi,uPancar,uTint,uPantul;uniform float uKasar,uLapis,uSss,uRad,uVar,uVs,uBump,uBs,uIor,uPakaiKaca;uniform vec2 uKaca;
uniform vec3 uLP,uLN,uLU,uLV,uLW,uLC;uniform float uLh,uLbobot,uDalam;uniform mat4 uMA,uMB;uniform sampler2D uTA,uTB;uniform vec3 uDB;uniform vec2 uJit;
${LANGIT}${NOISE}
vec2 h22(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334673U,3812015801U);uint n=(q.x^q.y)*1597334673U;return vec2(uvec2(n,n*3812015801U))*(1./float(0xffffffffU));}
float retak(vec2 x){vec2 n=floor(x),f=fract(x);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),r=g+h22(n+g)*.9-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
float alur(vec2 p,float k){vec2 w=p+.05*sin(p.yx*7.+vec2(0.,2.));float a=smoothstep(0.,.34,retak(w*vec2(3.1,4.3))),b=smoothstep(0.,.4,retak(w*vec2(8.2,10.6)+3.));vec2 q=p*1.9,i=floor(q);float po=smoothstep(.02,.13,length(fract(q)-.2-.6*h22(i)));return a*.62+b*.3*k+po*.5;}
float phi(float x){return .5+.5*tanh(1.2*x+.18*x*x*x);}
float bayang(sampler2D t,mat4 m,float bias,float batas){vec4 q=m*vec4(vP,1.);vec3 s=q.xyz/q.w*.5+.5;if(any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998))))return 1.;vec2 jt=fract(sin(vec2(dot(gl_FragCoord.xy,vec2(12.99,78.23)),dot(gl_FragCoord.xy,vec2(39.35,11.13))))*43758.5+uJit*vec2(977.,613.))-.5;float d=texture2D(t,s.xy+jt*.0022).r,z=q.w>1.0001||q.w<.9999?q.w:s.z*200.;float g=z-d;return g>bias&&g<batas?0.:1.;}
void main(){
 vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 Ng=N;float nv0=min(abs(dot(N,V)),1.);
 vec3 A=uDasar;
#ifdef WARNA
 A=vC;
#endif
#ifdef TETES
 A=mix(uDasar,uTepi,clamp((1.-pow(nv0,.84))/.8,0.,1.));
#endif
 float jj=length(fwidth(vO));vec3 pO=vO*uTarik;float basah=0.;
#ifdef KULIT
 basah=uBasah.w*smoothstep(uBasah.z+.05,uBasah.z-.12,length(vP.xy-uBasah.xy));{float e=max(.004,jj*.5),k=smoothstep(.05,.012,jj),z=smoothstep(.16,.03,jj)*(1.-.45*basah);if(z>0.){float h0=alur(vO.xy,k),hx=alur(vO.xy+vec2(e,0),k),hy=alur(vO.xy+vec2(0,e),k);vec3 gk=vec3(hx-h0,hy-h0,0.)/e*.021*z;gk-=N*dot(gk,N);N=normalize(N-gk);A*=mix(1.,.80+.2*h0,z);}}
#endif
 
float tambahLapis=0.,ubahKasar=0.,kurangSss=0.;vec3 pijar=vec3(0);
#ifdef SERAT
 {float ph=vS.y,R=vS.z,b=.55/R,k=smoothstep(.030,.006,length(fwidth(vP)));vec3 q=vec3(cos(ph)*6.5,sin(ph)*6.5,vS.x*b+vS.w*13.);vec4 a=nd(q),c=nd(q*vec3(2.1,2.1,1.5)+5.),d=nd(q*vec3(4.3,4.3,2.4)+11.);vec3 gq=a.yzw+.55*c.yzw*vec3(2.1,2.1,1.5)+.30*d.yzw*vec3(4.3,4.3,2.4);float h=a.x+.55*c.x+.3*d.x;
  vec3 es=normalize(vT),ep=normalize(cross(es,N));float dp=dot(gq.xy,vec2(-sin(ph),cos(ph))*6.5)/R,ds=gq.z*b;vec3 gr=ep*dp+es*ds;N=normalize(N-gr*R*uA1.x*k*.030);
  {float k2=smoothstep(.016,.003,length(fwidth(vP)));vec3 qh=vec3(cos(ph)*26.,sin(ph)*26.,vS.x*b*2.2+vS.w*7.);vec4 e=nd(qh),g2=nd(qh*vec3(2.3,2.3,1.6)+3.);h+=.45*e.x*k2;vec3 gz=e.yzw+.6*g2.yzw*vec3(2.3,2.3,1.6);N=normalize(N-(ep*dot(gz.xy,vec2(-sin(ph),cos(ph))*26.)/R+es*gz.z*b*2.2)*R*uA1.x*k2*.0085);A*=1.+.34*(e.x+.5*g2.x)*k2;}
  float alur_=pow(1.-abs(cos(ph*uA1.y*.5)),3.);A*=mix(1.,.72+.5*(h*.5+.5),.75*k);A=mix(A,A*vec3(.90,.56,.52),alur_*uA1.z);float kil=smoothstep(.34,.62,nd(q*vec3(1.6,1.6,.9)+31.).x+.12*d.x)*k;A=mix(A,uA2.rgb,kil*uA2.w);tambahLapis=kil*.5;}
#endif
#ifdef SEL
 {float z=smoothstep(.02,.006,jj);A=mix(A,A*vec3(1.05,.86,.82)+vec3(.05,.015,.01),pow(1.-nv0,2.2)*.8);if(z>0.){vec2 p=vO.xz*15.,n=floor(p),f=fract(p);float b=0.,c=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=vec2(i,j),h=h22(n+q);float d=length(q+h-f),r=.10+.2*fract(h.x*7.3+h.y*3.1);if(h.y>.42)b=max(b,smoothstep(r,r*.45,d));else c=max(c,smoothstep(r*.7,r*.2,d));}A*=mix(vec3(1),vec3(.95,.70,.74),b*z*.42);A+=vec3(.16,.11,.07)*c*z*.8;float mt=nd(vec3(p*vec2(.55,1.3),1.)).x;A=mix(A,A*vec3(.93,.62,.55),smoothstep(.30,.46,mt)*z*.55);vec4 sr=nd(vec3(vO.xz*vec2(9.,30.),4.));A*=1.+.10*sr.x*z;}{float r=pow(1.-nv0,3.5);pijar+=A*vec3(1.,.72,.62)*r*.22;}}
#endif
/*SISIP*/
 if(uVar>0.)A*=1.-uVar+2.*uVar*clamp((.5+.5*fbm(pO*uVs,jj*uVs,5).x*1.0-.3)/.4,0.,1.);
 if(uBump>0.){vec3 g=mat3(k0,k1,k2)*(fbm(pO*uBs+7.3,jj*uBs,6).yzw*uTarik*uBs*.5);g-=N*dot(g,N);N=normalize(mix(N,normalize(N-.06*g),uBump));}

#if defined(JAR) && !defined(KULIT)
 {float dl=smoothstep(.12,1.9,vP.y-.0);A*=mix(vec3(1.),vec3(.62,.40,.40),dl);}
#endif
 A*=uTint;float lb=vH*uLembap,kasar=mix(uKasar+ubahKasar,.16,max(basah,lb*.6)),lapis=max(clamp(uLapis+tambahLapis,0.,1.),max(basah*.5,lb*.7));A=mix(A,A*vec3(1.06,.99,.98)+vec3(.015,.012,.02),lb);A*=1.-.05*basah;float gn=min(length(fwidth(N)),.6);kasar=clamp(sqrt(kasar*kasar+gn*gn*.35),0.,1.);float nv=clamp(dot(N,V),0.,1.),f0=pow((uIor-1.)/(uIor+1.),2.);
 // lampu bidang: arah dan bayangan dicontoh, pantulannya dihitung sebagai jendela cahaya
 vec3 L=uLP-vP;float d2=dot(L,L);L/=sqrt(d2);float nl=dot(N,L),va=bayang(uTA,uMA,(.035+.05*(1.-max(dot(Ng,L),0.)))*uBias,1e4);vec3 E=uLC*uLbobot*max(dot(-L,uLN),0.)/d2;
 vec3 dif=E*max(nl,0.)*va;
#ifdef TEMBUS
 vec3 lm=clamp((nl+vec3(.34,.13,.08))/(1.+vec3(.34,.13,.08)),0.,1.);dif=mix(dif,E*lm*mix(va,1.,.10),TEMBUS);
#endif
 // langit: satu arah per contoh, penghalang dekat memantulkan warna jaringan
 float nb=dot(N,uDB),vb=bayang(uTB,uMB,.05*uBias,3.2);vec3 lg=langit(uDB);dif+=max(nb,0.)*12.566*mix(uPantul,lg,vb);dif*=.31831;
 vec3 R=reflect(-V,N),Nc=Ng;
#ifdef KULIT
 Nc=normalize(mix(N,Ng,.45));
#endif
 vec3 Rc=reflect(-V,Nc);float gc=min(length(fwidth(Nc)),.6);vec2 kl=vec2(0);for(int i=0;i<2;i++){vec3 r=i==0?R:Rc;float rn=dot(r,uLN);if(rn>-.02)continue;float t=dot(uLP-vP,uLN)/rn;if(t<=0.)continue;vec3 h=vP+r*t-uLW;vec2 p=vec2(dot(h,uLU),dot(h,uLV));float a=t*(i==0?kasar*kasar*1.5+.004:.022+gc*.5),q=(phi((uLh-p.x)/a)-phi((-uLh-p.x)/a))*(phi((uLh-p.y)/a)-phi((-uLh-p.y)/a));if(i==0)kl.x=q;else kl.y=q;}
 vec3 rad=uLC*uLbobot/(4.*uLh*uLh)*va;float fr=pow(1.-nv,5.),fc=pow(1.-clamp(dot(Nc,V),0.,1.),5.),F=f0+(max(1.-kasar,f0)-f0)*fr,Fc=(.04+.96*fc)*lapis,oks=nb>0.?vb:.5;oks*=mix(1.,.55,pow(1.-nv,3.))*(1.-.5*uDalam);vec3 sk=mix(uPantul*.55,langit(R),oks),sc=mix(uPantul*.55,langit(Rc),oks);
 vec3 sp=(rad*kl.x+sk)*F*(1.-Fc)+(rad*kl.y+sc)*Fc;dif*=(1.-F)*(1.-Fc);
 float a=1.;if(uPakaiKaca>0.)a=clamp(mix(uKaca.x,uKaca.y,1.-pow(nv0,.7)),0.,1.);
#ifdef LOGAM
 {vec3 rr=R;float pt=.5+.5*rr.z;vec3 studio=mix(vec3(.10,.10,.12),vec3(.95,.97,1.),smoothstep(.42,.58,pt))*mix(1.,.35,smoothstep(.62,.80,pt))+vec3(1.4)*smoothstep(.80,.92,pt)+vec3(.55,.42,.38)*smoothstep(.30,.12,pt);sp=(rad*kl.x*.8+studio*mix(vec3(.75),langit(R),.35)*oks)*A*(.75+.25*fr)+rad*kl.y*.03;dif*=.06;}
#endif
 {vec2 q=(vP.xz-uPijarDlm.xy)/vec2(1.9,1.5);pijar+=A*vec3(1.,.50,.34)*uPijarDlm.z*exp(-dot(q,q))*smoothstep(uPijarDlm.w,uPijarDlm.w+1.6,vP.y);}
 vec3 lain=sp+uPancar+pijar;
#ifdef BENING
 o0=vec4(dif*A+lain,a);o1=vec4(0,0,0,a);o2=vec4(0);
#else
 float sssK=uSss*(1.-kurangSss);o0=vec4(dif*A*(1.-sssK)+lain,1.);o1=vec4(dif*sssK,dot(vP-uCam,uArah));o2=vec4(A,uRad);
#endif
 o0.rgb=min(o0.rgb,vec3(9.));if(any(isnan(o0))||any(isinf(o0)))o0=vec4(0.,0.,0.,1.);if(any(isnan(o1))||any(isinf(o1)))o1=vec4(0.);}`
const CAIR = `
layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;
varying vec3 vP,vN,vO;varying vec3 k0,k1,k2;varying float vH;
#ifdef BOLA
varying vec3 vPus;varying float vR;
#endif
uniform vec3 uCam,uArah,uLP,uLN,uLU,uLV,uLW,uLC,uSerap,uPijar;uniform float uLh,uLbobot,uTebal,uJauh,uPudar,uTepian;uniform mat4 uVP;uniform sampler2D s0,s1,s2;
${LANGIT}float phi(float x){return .5+.5*tanh(1.2*x+.18*x*x*x);}
float jendela(vec3 P,vec3 D,float a){float rn=dot(D,uLN);if(rn>-.02)return 0.;float t=dot(uLP-P,uLN)/rn;if(t<0.)return 0.;vec3 h=P+D*t-uLW;vec2 p=vec2(dot(h,uLU),dot(h,uLV));a*=t;return (phi((uLh-p.x)/a)-phi((-uLh-p.x)/a))*(phi((uLh-p.y)/a)-phi((-uLh-p.y)/a));}
void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=clamp(dot(N,V),0.,1.),fr=.02+.98*pow(1.-nv,5.),gn=min(length(fwidth(N)),.5);
 vec3 t1=refract(-V,N,1./1.33),P2,t2;float th;
#ifdef BOLA
 th=2.*vR*max(dot(-N,t1),0.);P2=vP+t1*th;vec3 n2=normalize(P2-vPus);t2=refract(t1,-n2,1.33);if(dot(t2,t2)<.1)t2=reflect(t1,-n2);
#else
 th=uTebal*(1.+1.5*(1.-nv));P2=vP+t1*th;t2=t1;
#endif
 vec4 q=uVP*vec4(P2+t2*uJauh,1.);vec2 uv=q.xy/max(q.w,.01)*.5+.5,u0=gl_FragCoord.xy/vec2(textureSize(s0,0));float D=dot(vP-uCam,uArah);
 bool luar=q.w<.01||any(lessThan(uv,vec2(.002)))||any(greaterThan(uv,vec2(.998)));uv=clamp(uv,.002,.998);if(!luar&&texture(s1,uv).a<D-.05)uv=mix(u0,uv,.15);
 
#ifdef LENSA
 luar=false;uv=.5-(mat3(viewMatrix)*N).xy*vec2(.40,.34);
#endif
 vec4 a=texture(s0,uv),b=texture(s1,uv),c=texture(s2,uv);vec3 tr=exp(-uSerap*th)*(1.-fr);if(luar){vec3 l=langit(t2);a.rgb=mix(a.rgb,l,.55);b.rgb*=.45;}
 vec3 rad=uLC*uLbobot/(4.*uLh*uLh),sp=(rad*jendela(vP,reflect(-V,N),.016+gn*.5)+langit(reflect(-V,N)))*fr+rad*jendela(P2,t2,.10)*.05*(1.-fr)+uPijar*th*(.6+.8*(1.-nv)+uTepian*pow(1.-nv,3.));
 o0=vec4(min(a.rgb*tr+sp,vec3(9.)),1.);o1=vec4(b.rgb,b.a);o2=vec4(c.rgb*tr,c.a);if(uPudar<1.){vec4 a0=texture(s0,u0),b0=texture(s1,u0),c0=texture(s2,u0);o0=mix(a0,o0,uPudar);o1=mix(b0,o1,uPudar);o2=mix(c0,o2,uPudar);}}`
export class Mesin {
  constructor(kanvas, jendela = [0, 0, W, H]) { // jendela: [kiri, atas, lebar, tinggi] dari layar 1080x1920
    const [, , LB, TG] = this.jendela = jendela, R = this.R = new T.WebGLRenderer({ canvas: kanvas, alpha: true, premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(LB, TG, false); R.autoClear = false; R.info.autoReset = false; R.toneMapping = T.NoToneMapping
    const rt = (w, h, o) => new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false, ...o })
    this.satu = rt(LB, TG, { count: 3, type: T.HalfFloatType }); this.jumlah = rt(LB, TG, { count: 3, type: T.FloatType, depthBuffer: false }); this.lembut = rt(LB, TG, { type: T.HalfFloatType, depthBuffer: false }); this.kilau = [0, 1].map(() => rt(LB / 4 | 0, TG / 4 | 0, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }))
    this.bA = rt(2048, 2048, { type: T.FloatType, format: T.RedFormat }); this.bB = rt(1536, 1536, { type: T.FloatType, format: T.RedFormat })
    this.salin = rt(LB, TG, { count: 3, type: T.HalfFloatType, depthBuffer: false }); this.C = new T.Scene(); this.S = new T.Scene(); this.S.matrixWorldAutoUpdate = true; this.K = new T.PerspectiveCamera(40, W / H, .02, 120); this.K.matrixAutoUpdate = false; this.kA = new T.PerspectiveCamera(50, 1, .5, 80); this.kB = new T.OrthographicCamera(-9, 9, 9, -9, 0, 200)
    const v = () => new T.Vector3
    this.u = { uCam: { value: v() }, uArah: { value: v() }, uPantul: { value: new T.Vector3(.56, .22, .19) }, uBias: { value: 1 }, uDalam: { value: 0 }, uBenjol: { value: 0 }, uRongga: { value: 0 }, uDepo: { value: new T.Vector3(.85, -.3, -1.6) }, uPusat: { value: new T.Vector3(1.5, 0, -2.7) }, uPijarDlm: { value: new T.Vector4(1.5, -2.6, 0, .2) }, uFront: { value: new T.Vector2(9, .2) }, uBasah: { value: new T.Vector4(0, 0, 0, 0) }, uVP: { value: new T.Matrix4 }, uLP: { value: v() }, uLN: { value: v() }, uLU: { value: v() }, uLV: { value: v() }, uLW: { value: v() }, uLC: { value: v() }, uLh: { value: 1 }, uLbobot: { value: 1 }, uMA: { value: new T.Matrix4 }, uMB: { value: new T.Matrix4 }, uTA: { value: this.bA.texture }, uTB: { value: this.bB.texture }, uDB: { value: v() }, uJit: { value: new T.Vector2 }, uLg: { value: [0, 1, 2, 3].map(() => new T.Vector4) }, uLs: { value: v() } }
    const jarak = `varying float vZ;uniform float uJar;${GESER}void main(){
#ifdef USE_INSTANCING
 vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
#else
 vec4 p=modelMatrix*vec4(position,1.);
#endif
 if(uJar>.5)p.xyz=geser(p.xyz);p=viewMatrix*p;
 vZ=-p.z;gl_Position=projectionMatrix*p;}`
    this.mJ = new T.ShaderMaterial({ uniforms: { uJar: { value: 0 }, uBenjol: this.u.uBenjol, uRongga: this.u.uRongga, uDepo: this.u.uDepo, uPusat: this.u.uPusat }, vertexShader: jarak, fragmentShader: 'varying float vZ;void main(){gl_FragColor=vec4(vZ,0.,0.,1.);}', side: T.DoubleSide, blending: T.NoBlending })
    const Q = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}'
    this.latar = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...this.u, uBalik: { value: new T.Matrix4 }, uPolos: { value: new T.Vector4 } }, vertexShader: 'varying vec3 r;uniform mat4 uBalik;void main(){vec4 q=uBalik*vec4(position.xy,1.,1.);r=q.xyz/q.w;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;varying vec3 r;uniform vec3 uCam;uniform vec4 uPolos;${LANGIT}void main(){o0=uPolos.a>1.5?vec4(0.):vec4(mix(langit(normalize(r-uCam)),uPolos.rgb,uPolos.a),1.);o1=vec4(0,0,0,60.);o2=vec4(0);}`, depthTest: false, depthWrite: false, blending: T.NoBlending })); this.latar.frustumCulled = false; this.latar.renderOrder = -10; this.S.add(this.latar)
    this.ls = new T.Scene; this.oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.kd = new T.Mesh(new T.PlaneGeometry(2, 2)); this.kd.frustumCulled = false; this.ls.add(this.kd)
    const q3 = (u, f, o = {}) => new T.ShaderMaterial({ uniforms: u, vertexShader: Q, fragmentShader: f, depthTest: false, depthWrite: false, blending: T.NoBlending, toneMapped: false, ...o }), [a, b, c] = this.satu.textures, [x, y, z] = this.jumlah.textures
    this.mTambah = q3({ a: { value: a }, b: { value: b }, c: { value: c } }, 'layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;varying vec2 v;uniform sampler2D a,b,c;void main(){o0=texture(a,v);o1=texture(b,v);o2=texture(c,v);}', { glslVersion: T.GLSL3, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, transparent: true })
    this.mSss = q3({ x: { value: x }, y: { value: y }, z: { value: z }, n: { value: 1 }, fpx: { value: 1 } }, `varying vec2 v;uniform sampler2D x,y,z;uniform float n,fpx;
void main(){vec4 I=texture2D(y,v)/n,B=texture2D(z,v)/n;vec3 c=I.rgb;if(B.a>.004){float D=max(I.a,.1),pr=B.a*fpx/D;vec3 d=max(B.a*vec3(1.,.38,.24),1e-3),s=vec3(0),w=vec3(0);float mx=min(pr*2.2,150.),an=6.2831*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.99,78.23)))*43758.5);
 if(mx>1.){for(int i=0;i<42;i++){float q=(float(i)+.5)/42.,r=mx*q*q,t=an+float(i)*2.39996;vec2 o=v+vec2(cos(t),sin(t))*r/vec2(${LB}.,${TG}.);vec4 J=texture2D(y,o)/n;float zz=J.a-D,rr=sqrt(pow(r*D/fpx,2.)+zz*zz*4.);float luas=q*q*q*mx*mx;float ada=step(.0001,J.r+J.g+J.b);vec3 k=(exp(-rr/d)+exp(-rr/(3.*d)))/(d*max(rr,.15*B.a))*luas*ada;s+=J.rgb*k;w+=k;}c=mix(c,s/max(w,vec3(1e-5)),.9);}}
 vec4 X=texture2D(x,v)/n;gl_FragColor=vec4(X.rgb+c*B.rgb,X.a);}`)
    this.mTerang = q3({ x: { value: null }, s: { value: new T.Vector2 }, p: { value: 0 } }, 'varying vec2 v;uniform sampler2D x;uniform vec2 s;uniform float p;void main(){vec3 c=vec3(0);float w=0.;for(int i=-8;i<=8;i++){float k=exp(-float(i*i)/22.);vec3 q=texture2D(x,v+s*float(i)).rgb;if(p>0.)q=max(q-.85,0.);c+=min(q,vec3(4.))*k;w+=k;}gl_FragColor=vec4(c/w,1.);}')
    this.warna = { terang: 1.057, jenuh: 1, kontras: 0, hangat: 0, kilau: .10, tepi: .10 }
    this.mAkhir = q3({ x: { value: this.lembut.texture }, k: { value: this.kilau[1].texture }, g: { value: new T.Vector4 }, h: { value: new T.Vector4 }, gelap: { value: 0 }, putar: { value: 0 } }, `varying vec2 v;uniform sampler2D x,k;uniform vec4 g,h;uniform float gelap,putar;
vec3 netral(vec3 c){const float S=.8-.04,D=.15;float m=min(c.r,min(c.g,c.b)),o=m<.08?m-6.25*m*m:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<S)return c;float d=1.-S,q=1.-d*d/(p+d-S);c*=q/p;float w=1.-1./(D*(p-q)+1.);return mix(c,vec3(q),w);}
void main(){vec4 X=texture2D(x,v);float al=clamp(X.a,0.,1.);if(al<.004){gl_FragColor=vec4(0.);return;}vec3 c=X.rgb/al;c+=texture2D(k,v).rgb*h.x;c*=g.x;c*=vec3(1.+.06*g.w,1.,1.-.06*g.w);c=netral(c);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,g.y),0.);vec3 s=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));s=mix(s,s*s*(3.-2.*s),g.z);vec2 e=v-.5;s*=1.-h.y*smoothstep(.25,.75,dot(e,e)*1.6);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(mix(s,vec3(1.,.93,.9),gelap)+(n-.5)/255.,al);}`)
    this.mSalin = q3(this.mTambah.uniforms, this.mTambah.fragmentShader, { glslVersion: T.GLSL3 })
    this.fokus = rt(LB, TG, { type: T.HalfFloatType, depthBuffer: false }); this.mFokus = q3({ x: { value: this.lembut.texture }, y: { value: y }, n: { value: 1 }, p: { value: new T.Vector3 } }, `varying vec2 v;uniform sampler2D x,y;uniform float n;uniform vec3 p;float coc(vec2 u){float D=max(texture2D(y,u).a/n,.05);return min(p.x*abs(1./p.y-1./D),90.);}
void main(){vec4 c=texture2D(x,v);float r=coc(v)*2.1/sqrt(n);if(r>.7){vec3 s=c.rgb;float w=1.,a0=6.2831*fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))));for(int i=0;i<20;i++){float q=sqrt((float(i)+.5)/20.)*r,a=a0+float(i)*2.39996;vec2 o=v+vec2(cos(a),sin(a))*q/vec2(${LB}.,${TG}.);float k=smoothstep(q*.5,q,coc(o)*2.1/sqrt(n)+.01);s+=texture2D(x,o).rgb*k;w+=k;}c.rgb=s/w;}gl_FragColor=c;}`); this.mAkhir.uniforms.x.value = this.fokus.texture
    this.M = {}
  }
  bahan(nama, d, warna, opsi = {}) {
    const id = nama + (warna ? '+' : ''); if (this.M[id]) return this.M[id]; const bening = !!d.kaca, C = a => new T.Vector3(...a), f = {}; if (warna) f.WARNA = 1; if (nama === 'permukaan') f.KULIT = 1; if (nama === 'sel') f.SEL = 1; if (opsi.jar) f.JAR = 1; Object.assign(f, opsi.def ?? {}); if (d.tetes) f.TETES = 1; if (bening) f.BENING = 1; if (d.sss > 0 && !bening) f.TEMBUS = Math.min(1, d.sss * 1.4).toFixed(2)
    const m = this.M[id] = new T.ShaderMaterial({ glslVersion: T.GLSL3, defines: f, vertexShader: VERT.replace(/attribute /g, 'in ').replace(/varying /g, 'out '), fragmentShader: FRAG.replace('/*SISIP*/', opsi.sisip ?? '').replace(/varying /g, 'in ').replace(/texture2D/g, 'texture'), side: bening ? T.FrontSide : T.DoubleSide, depthWrite: !bening, transparent: bening, ...(bening ? { blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor } : { blending: T.NoBlending }),
      uniforms: { ...this.u, uDasar: { value: C(d.tetes ? d.tetes[0] : d.dasar) }, uTepi: { value: C(d.tetes ? d.tetes[1] : [0, 0, 0]) }, uPancar: { value: C(d.pancar).multiplyScalar(d.kuat) }, uTint: { value: new T.Vector3(1, 1, 1) }, uMontok: { value: 0 }, uLembap: { value: d.lembap ?? 0 }, uTarik: { value: C(nama === 'tanduk' ? [.3, 1, 1.6] : [1, 1, 1]) }, uKasar: { value: d.kasar }, uLapis: { value: d.lapis }, uSss: { value: bening ? 0 : d.sss }, uRad: { value: d.sss > 0 ? d.skala : 0 }, uVar: { value: d.variasi }, uVs: { value: d.vs }, uBump: { value: d.bump }, uBs: { value: d.bs }, uIor: { value: d.ior }, uTeks: { value: opsi.teks ?? null }, uPakaiKaca: { value: bening ? 1 : 0 }, uA1: { value: new T.Vector4(...(opsi.a1 ?? [0, 0, 0, 0])) }, uA2: { value: new T.Vector4(...(opsi.a2 ?? [0, 0, 0, 0])) }, uA3: { value: new T.Vector4(...(opsi.a3 ?? [0, 0, 0, 0])) }, uKaca: { value: new T.Vector2(...(d.kaca ?? [1, 1])) } } }); m.nama = nama; return m
  }
  cairan(geo, n = 1, { bola = true, tebal = .1, jauh = .5, serap = [1.1, .32, .12], pijar = [.02, .05, .07], lensa = false, tepian = 0 } = {}) { const [x, y, z] = this.salin.textures
    const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, defines: { ...(bola ? { BOLA: 1 } : {}), ...(lensa ? { LENSA: 1 } : {}) }, vertexShader: VERT.replace(/attribute /g, 'in ').replace(/varying /g, 'out '), fragmentShader: CAIR.replace(/varying /g, 'in '), side: bola ? T.FrontSide : T.DoubleSide, blending: T.NoBlending, uniforms: { ...this.u, s0: { value: x }, s1: { value: y }, s2: { value: z }, uTebal: { value: tebal }, uJauh: { value: jauh }, uSerap: { value: new T.Vector3(...serap) }, uPijar: { value: new T.Vector3(...pijar) }, uPudar: { value: 1 }, uTepian: { value: tepian }, uMontok: { value: 0 } } })
    const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; o.layers.enable(1); o.instanceMatrix.setUsage(T.DynamicDrawUsage); const mJ = this.mJ; o.onBeforeRender = (r, s, c, g, mt) => { if (mt === mJ && mJ.uniforms.uJar.value !== 0) { mJ.uniforms.uJar.value = 0; mJ.uniformsNeedUpdate = true } }; this.C.add(o); return o }
  benda(geo, mat, n) { const m = new T.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); if (!mat.transparent && mat.nama !== 'debu') m.layers.enable(1); if (mat.transparent) m.renderOrder = mat.nama === 'gel' ? 3 : 2; const jar = mat.defines.JAR ? 1 : 0, mJ = this.mJ; m.onBeforeRender = (r, s, c, g, mt) => { if (mt === mJ && mJ.uniforms.uJar.value !== jar) { mJ.uniforms.uJar.value = jar; mJ.uniformsNeedUpdate = true } }; this.S.add(m); return m }
  async muat(dasar) { // aset dari Blender
    const D = this.D = await (await fetch(dasar + '.json')).json(), B = await (await fetch(dasar + '.bin')).arrayBuffer(), G = {}, a = (q, C, n) => new T.BufferAttribute(new C(B, q[0], q[1]), n)
    for (const [k, e] of Object.entries(D.geo)) { const g = G[k] = new T.BufferGeometry; g.setAttribute('position', a(e.p, Float32Array, 3)); g.setAttribute('normal', a(e.n, Float32Array, 3)); if (e.c) g.setAttribute('warna', a(e.c, Float32Array, 3)); g.setIndex(a(e.i, Uint32Array, 1)) }
    const JAR = ['sel', 'inti', 'tanduk', 'permukaan', 'membran', 'dermis', 'kolagen', 'elastin']; this.G = G; this.grup = D.grup.filter(q => !(q.g.startsWith('o:') && D.grup.some(p => p.g === q.g.slice(2)))).map(q => { const m = this.benda(G[q.g], this.bahan(q.m, { ...D.bahan[q.m], ...(this.ubah?.[q.m] ?? {}) }, !!D.geo[q.g].c, { jar: JAR.includes(q.m), sisip: this.sisipan?.[q.m] }), q.x.length), M = new T.Matrix4; q.x.forEach((x, i) => m.setMatrixAt(i, M.set(...x))); m.instanceMatrix.needsUpdate = true; m.nama = q.m; m.geo = q.g; return m })
    this.L = D.lampu.map(l => { const m = new T.Matrix4().set(...l.m), x = new T.Vector3, y = new T.Vector3, z = new T.Vector3; m.extractBasis(x, y, z); return { m, C: new T.Vector3().setFromMatrixPosition(m), U: x.normalize(), V: y.normalize(), N: z.normalize().negate(), h: l.s / 2, c: new T.Vector3(...l.w).multiplyScalar(l.e * .25), e: l.e } })
    D.langit.warna.forEach((w, i) => this.u.uLg.value[i].set(...w)); this.u.uLs.value.set(D.langit.kuat, D.langit.dari, D.langit.sampai); const k = D.kam; this.kamera({ m: new T.Matrix4().set(...k.m), fov: k.fov, fokus: k.fokus, lensa: k.lensa }); return D.grup.length
  }
  kamera(c) { this.c = c } // { m: matriks dunia, fov (radian, tegak), fokus, lensa: jari-jari bukaan }
  gambar(N, { cakup = 9.5, saat } = {}) { // saat(u): pindahkan benda ke waktu ke-u (0..1) selama rana terbuka
    const { R, K, u, L } = this, [X0, Y0, LB, TG] = this.jendela, V = (n, b) => { let f = 1, r = 0; while (n > 0) { f /= b; r += f * (n % b); n = Math.floor(n / b) } return r }, X = new T.Vector3, Y = new T.Vector3, Z = new T.Vector3, P = new T.Vector3, p = new T.Vector3, S = []
    const e = L.map(l => Math.sqrt(l.e)), te = e.reduce((a, b) => a + b), nL = e.map(x => Math.max(2, Math.round(N * x / te))); nL[0] += N - nL.reduce((a, b) => a + b); nL.forEach((n, j) => { for (let i = 0; i < n; i++) S.push([(i + .5) / n, j, i]) }); S.sort((a, b) => a[0] - b[0]); let blok = -1; const adaCair = this.C.children.some(o => o.visible && o.count); u.uBias.value = cakup / 9.5
    R.setRenderTarget(this.jumlah); R.setClearColor(0, 0); R.clear()
    for (let i = 0; i < N; i++) {
      const [, j, ii] = S[i], l = L[j], b = Math.floor(i * Math.min(N, 16) / N); if (saat && b !== blok) { blok = b; saat((b + .5) / Math.min(N, 16)) }
      const c = this.c; c.m.extractBasis(X, Y, Z); P.setFromMatrixPosition(c.m); const r = c.lensa * Math.sqrt(V(i + 1, 2)), th = 2 * Math.PI * V(i + 1, 3), lx = r * Math.cos(th), ly = r * Math.sin(th), fpx = H / 2 / Math.tan(c.fov / 2); u.uArah.value.copy(Z).negate(); const pusat = P.clone().addScaledVector(Z, -c.fokus)
      K.matrix.copy(c.m); K.matrix.setPosition(P.addScaledVector(X, lx).addScaledVector(Y, ly)); K.matrixWorld.copy(K.matrix); K.matrixWorldInverse.copy(K.matrix).invert(); K.matrixWorldAutoUpdate = false; K.fov = c.fov * 180 / Math.PI; K.setViewOffset(W, H, X0 - lx * fpx / c.fokus + V(i + 1, 5) - .5, Y0 + ly * fpx / c.fokus + V(i + 1, 7) - .5, LB, TG); K.updateProjectionMatrix(); u.uCam.value.copy(P); u.uVP.value.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse); this.latar.material.uniforms.uBalik.value.multiplyMatrices(K.matrixWorld, K.projectionMatrixInverse)
      const s1 = (ii + .5) / nL[j] * 7.13 % 1, s2 = V(ii + 1, 2); p.copy(l.C).addScaledVector(l.U, (s1 - .5) * 2 * l.h).addScaledVector(l.V, (s2 - .5) * 2 * l.h); u.uLP.value.copy(p); u.uLN.value.copy(l.N); u.uLU.value.copy(l.U); u.uLV.value.copy(l.V); u.uLW.value.copy(l.C); u.uLC.value.copy(l.c); u.uLh.value = l.h; u.uLbobot.value = N / nL[j]
      const A = this.kA, dA = p.distanceTo(pusat); A.position.copy(p); A.up.set(.01, .02, 1); A.lookAt(pusat); A.fov = Math.min(100, 2 * Math.atan(cakup / dA) * 180 / Math.PI); A.near = Math.max(.5, dA - 26); A.far = dA + 30; A.updateProjectionMatrix(); A.updateMatrixWorld(); u.uMA.value.multiplyMatrices(A.projectionMatrix, A.matrixWorldInverse)
      const O = this.kB, z = 1 - 2 * V(i + 1, 11), q = Math.sqrt(Math.max(0, 1 - z * z)), f = 2 * Math.PI * V(i + 1, 13); u.uDB.value.set(q * Math.cos(f), q * Math.sin(f), z); O.left = O.bottom = -cakup; O.right = O.top = cakup; O.position.copy(pusat).addScaledVector(u.uDB.value, 60); O.up.set(.02, .01, 1); O.lookAt(pusat); O.updateProjectionMatrix(); O.updateMatrixWorld(); u.uMB.value.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse)
      u.uJit.value.set((V(i + 1, 17) - .5) * 2 / 1536, (V(i + 1, 19) - .5) * 2 / 1536)
      this.S.overrideMaterial = this.mJ; this.latar.visible = false; for (const [k, t] of [[A, this.bA], [O, this.bB]]) { k.layers.set(1); R.setRenderTarget(t); R.setClearColor(0xffffff, 1); R.clear(); R.render(this.S, k); if (adaCair && i % 3 === 0) { this.C.overrideMaterial = this.mJ; k.layers.set(1); R.render(this.C, k); this.C.overrideMaterial = null } } this.S.overrideMaterial = null; this.latar.visible = true
      R.setRenderTarget(this.satu); R.setClearColor(0, 0); R.clear(); R.render(this.S, K); if (adaCair) { this.kd.material = this.mSalin; R.setRenderTarget(this.salin); R.render(this.ls, this.oc); R.setRenderTarget(this.satu); R.render(this.C, K) } this.kd.material = this.mTambah; R.setRenderTarget(this.jumlah); R.render(this.ls, this.oc)
      if (i % 3 === 2) { const g = R.getContext(); R.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, this.px ??= new Uint8Array(4)) } // tunggu kartu grafis, jangan menumpuk kerja
    }
    const kirim = (m, t) => { this.kd.material = m; R.setRenderTarget(t); R.render(this.ls, this.oc) }; this.mSss.uniforms.n.value = N; this.mSss.uniforms.fpx.value = H / 2 / Math.tan(this.c.fov / 2); kirim(this.mSss, this.lembut); const mf = this.mFokus.uniforms; mf.n.value = N; mf.p.value.set(this.c.lensa * H / 2 / Math.tan(this.c.fov / 2), this.c.fokus, 0); kirim(this.mFokus, this.fokus)
    if (this.warna.kilau) { const k = this.mTerang.uniforms; k.x.value = this.fokus.texture; k.s.value.set(4 / LB, 0); k.p.value = 1; kirim(this.mTerang, this.kilau[0]); k.x.value = this.kilau[0].texture; k.s.value.set(0, 4 / TG); k.p.value = 0; kirim(this.mTerang, this.kilau[1]) }
    const w = this.warna; this.mAkhir.uniforms.g.value.set(w.terang, w.jenuh, w.kontras, w.hangat); this.mAkhir.uniforms.h.value.set(w.kilau, w.tepi, 0, 0); kirim(this.mAkhir, null)
  }
}
export { T }
