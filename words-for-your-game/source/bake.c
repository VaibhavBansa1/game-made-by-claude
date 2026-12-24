// Path-traces one room and writes every ingredient of the picture as its own layer.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V ml(V a,float s){return v(a.x*s,a.y*s,a.z*s);}
static inline V mm(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline V nz(V a){return ml(a,1/sqrtf(dt(a,a)));}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
typedef struct{V c,h;V ax[3];int rot,mat;V lo,hi;}B;   // mat 0 concrete 1 green 2 metal 3 light 4 coat
static B b[4000];static int nb;
typedef struct{V lo,hi;int l,r,s,n;}N;static N nd[9000];static int nn;static int ix[4000];
static unsigned rs=7;static float rn(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
static void box(float x0,float y0,float z0,float x1,float y1,float z1,int m){B*q=&b[nb++];q->c=v((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);q->h=v((x1-x0)/2,(y1-y0)/2,(z1-z0)/2);q->rot=0;q->mat=m;q->lo=v(x0,y0,z0);q->hi=v(x1,y1,z1);q->ax[0]=v(1,0,0);q->ax[1]=v(0,1,0);q->ax[2]=v(0,0,1);}
static void chunk(V c,V h,V r,int m){B*q=&b[nb++];q->c=c;q->h=h;q->rot=1;q->mat=m;float a=r.x,e=r.y,g=r.z;
 V x=v(cosf(e)*cosf(g),sinf(g),-sinf(e));x=nz(x);V t=nz(v(sinf(a),cosf(a),.2f));V z=nz(cr(x,t));V y=cr(z,x);q->ax[0]=x;q->ax[1]=y;q->ax[2]=z;
 V e2=v(fabsf(x.x)*h.x+fabsf(y.x)*h.y+fabsf(z.x)*h.z,fabsf(x.y)*h.x+fabsf(y.y)*h.y+fabsf(z.y)*h.z,fabsf(x.z)*h.x+fabsf(y.z)*h.y+fabsf(z.z)*h.z);q->lo=sb(c,e2);q->hi=ad(c,e2);}
// split a rectangle into uneven pieces
static void split(float a0,float b0,float a1,float b1,float mn,int pl,float at,float jit,int m){float w=a1-a0,h=b1-b0;
 if((w>mn&&w>=h&&(w>mn*2.6f||rn()<.72f))||(h>mn&&h>w&&(h>mn*2.6f||rn()<.72f))){float f=.3f+.4f*rn();if(w>=h){split(a0,b0,a0+w*f,b1,mn,pl,at,jit,m);split(a0+w*f,b0,a1,b1,mn,pl,at,jit,m);}else{split(a0,b0,a1,b0+h*f,mn,pl,at,jit,m);split(a0,b0+h*f,a1,b1,mn,pl,at,jit,m);}return;}
 float j=powf(rn(),2.2f)*jit,g=.008f;int mt=m;if(m==0&&rn()<.07f)mt=2;
 if(pl==0){float cx=(a0+a1)/2,cz=(b0+b1)/2;if(fabsf(cx)<1.5f&&cz<6)j*=.35f;box(a0+g,at-1,b0+g,a1-g,at+j,b1-g,mt);}
 if(pl==1)box(at-1,b0+g,a0+g,at+j*2,b1-g,a1-g,mt);          // left wall, a=z b=y
 if(pl==2)box(at-j*2,b0+g,a0+g,at+1,b1-g,a1-g,mt);          // right wall
 if(pl==3)box(a0+g,b0+g,at-1,a1-g,b1-g,at+j*2.4f,mt);       // back wall, a=x b=y
 if(pl==4)box(a0+g,at-j*2,b0+g,a1-g,at+1,b1-g,mt);          // ceiling
}
static int bld(int s,int n){int k=nn++;N*q=&nd[k];q->lo=v(1e9,1e9,1e9);q->hi=v(-1e9,-1e9,-1e9);for(int i=s;i<s+n;i++){B*p=&b[ix[i]];q->lo=v(fminf(q->lo.x,p->lo.x),fminf(q->lo.y,p->lo.y),fminf(q->lo.z,p->lo.z));q->hi=v(fmaxf(q->hi.x,p->hi.x),fmaxf(q->hi.y,p->hi.y),fmaxf(q->hi.z,p->hi.z));}
 q->s=s;q->n=n;q->l=-1;if(n<=3)return k;V d=sb(q->hi,q->lo);int a=d.x>d.y&&d.x>d.z?0:d.y>d.z?1:2;
 #define K(i) (((float*)&b[ix[i]].c)[a])
 for(int i=s+1;i<s+n;i++){int t=ix[i];float kt=((float*)&b[t].c)[a];int j=i-1;while(j>=s&&K(j)>kt){ix[j+1]=ix[j];j--;}ix[j+1]=t;}
 int m=n/2;int l=bld(s,m),r=bld(s+m,n-m);nd[k].l=l;nd[k].r=r;return k;}
typedef struct{float t;V n;int id,mat;float ed;}H;
static V FP={-.75f,.1f,2.3f};
static float smn(float a,float c,float k){float h=cl(.5f+.5f*(c-a)/k,0,1);return c+(a-c)*h-k*h*(1-h);}
static float cap(V p,V a,V c,float r0,float r1){V pa=sb(p,a),ba=sb(c,a);float h=cl(dt(pa,ba)/dt(ba,ba),0,1);V q=sb(pa,ml(ba,h));return sqrtf(dt(q,q))-(r0+(r1-r0)*h);}
static float fig(V p){p=sb(p,FP);
 float h=cl((p.y-.22f)/1.2f,0,1),k=1-h;float ox=.20f*k*k,oz=-.05f*k;float x=p.x-ox,z=p.z-oz;float an=atan2f(z,x);
 float r=.17f+.24f*powf(k,1.25f)+.028f*k*sinf(an*8+h*3)+.02f*k*sinf(an*13-h*5+1);r-=.035f*expf(-powf((h-.62f)/.13f,2));
 float d=(sqrtf(x*x+z*z*1.45f)-r)*.62f;float hem=.22f+.05f*sinf(an*5)+.05f*sinf(an*3+2);d=fmaxf(d,hem-p.y);d=fmaxf(d,p.y-1.42f);
 V s=v(p.x/.255f,(p.y-1.37f)/.115f,p.z/.15f);d=smn(d,(sqrtf(dt(s,s))-1)*.115f,.07f);
 V hd=v(p.x/.128f,(p.y-1.63f)/.17f,(p.z+.01f)/.145f);d=smn(d,(sqrtf(dt(hd,hd))-1)*.125f,.07f);
 d=smn(d,cap(p,v(-.22f,1.34f,0),v(-.33f,1.02f,.03f),.07f,.06f),.04f);d=smn(d,cap(p,v(-.33f,1.02f,.03f),v(-.36f,.74f,-.04f),.062f,.05f),.03f);
 d=smn(d,cap(p,v(.22f,1.34f,0),v(.31f,1.02f,.04f),.07f,.06f),.04f);d=smn(d,cap(p,v(.31f,1.02f,.04f),v(.33f,.74f,-.02f),.062f,.05f),.03f);
 d=fminf(d,cap(p,v(-.09f,.5f,0),v(-.11f,.05f,.06f),.075f,.05f));d=fminf(d,cap(p,v(.09f,.5f,0),v(.10f,.05f,-.12f),.075f,.05f));return d;}
static H hit(V o,V d,float mx,int any){H h;h.t=mx;h.id=-1;h.ed=1;V iv=v(1/d.x,1/d.y,1/d.z);int st[64],sp=0;st[sp++]=0;
 while(sp){N*q=&nd[st[--sp]];float a=(q->lo.x-o.x)*iv.x,e=(q->hi.x-o.x)*iv.x,t0=fminf(a,e),t1=fmaxf(a,e);a=(q->lo.y-o.y)*iv.y;e=(q->hi.y-o.y)*iv.y;t0=fmaxf(t0,fminf(a,e));t1=fminf(t1,fmaxf(a,e));a=(q->lo.z-o.z)*iv.z;e=(q->hi.z-o.z)*iv.z;t0=fmaxf(t0,fminf(a,e));t1=fminf(t1,fmaxf(a,e));if(t0>t1||t1<0||t0>h.t)continue;
  if(q->l>=0){st[sp++]=q->l;st[sp++]=q->r;continue;}
  for(int i=q->s;i<q->s+q->n;i++){B*p=&b[ix[i]];V po=sb(o,p->c),dd=d;if(p->rot){po=v(dt(po,p->ax[0]),dt(po,p->ax[1]),dt(po,p->ax[2]));dd=v(dt(d,p->ax[0]),dt(d,p->ax[1]),dt(d,p->ax[2]));}
   float O[3]={po.x,po.y,po.z},D[3]={dd.x,dd.y,dd.z},Q[3]={p->h.x,p->h.y,p->h.z};float n=-1e9,f=1e9;int ax=0;for(int k=0;k<3;k++){float u=(-Q[k]-O[k])/D[k],w=(Q[k]-O[k])/D[k];if(u>w){float s=u;u=w;w=s;}if(u>n){n=u;ax=k;}if(w<f)f=w;}
   if(n>f||n<1e-4f||n>=h.t)continue;h.t=n;h.id=ix[i];h.mat=p->mat;if(any)return h;h.n=ml(p->ax[ax],D[ax]>0?-1:1);float m=9;for(int k=0;k<3;k++)if(k!=ax)m=fminf(m,Q[k]-fabsf(O[k]+D[k]*n));h.ed=m;}}
 // the person
 V lo=v(FP.x-.6f,FP.y,FP.z-.5f),hi=v(FP.x+.75f,FP.y+1.9f,FP.z+.5f);float t0=1e-3f,t1=h.t;for(int k=0;k<3;k++){float u=(((float*)&lo)[k]-((float*)&o)[k])*((float*)&iv)[k],w=(((float*)&hi)[k]-((float*)&o)[k])*((float*)&iv)[k];if(u>w){float s=u;u=w;w=s;}t0=fmaxf(t0,u);t1=fminf(t1,w);}
 float t=t0;for(int i=0;i<90&&t<t1;i++){float s=fig(ad(o,ml(d,t)));if(s<.0008f){h.t=t;h.id=5000;h.mat=4;h.ed=1;if(any)return h;V p=ad(o,ml(d,t));float e=.002f,c=fig(p);h.n=nz(v(fig(ad(p,v(e,0,0)))-c,fig(ad(p,v(0,e,0)))-c,fig(ad(p,v(0,0,e)))-c));break;}t+=s*.8f+.0002f;}
 return h;}
typedef struct{unsigned s;}R;static inline float rr(R*r){r->s^=r->s<<13;r->s^=r->s>>17;r->s^=r->s<<5;return (r->s>>8)/16777216.f;}
static V L;static const V SUN={13,12.2f,11},EM={7.5f,8.6f,9.5f};
static V hemi(V n,R*r){float a=6.28318f*rr(r),u=rr(r),q=sqrtf(u);V t=nz(fabsf(n.x)>.5f?cr(n,v(0,1,0)):cr(n,v(1,0,0))),w=cr(n,t);return nz(ad(ad(ml(t,q*cosf(a)),ml(w,q*sinf(a))),ml(n,sqrtf(1-u))));}
static V sund(R*r,float sp){float a=6.28318f*rr(r),q=sqrtf(rr(r))*sp;V t=nz(cr(L,v(0,1,0))),w=cr(L,t);return nz(ad(L,ad(ml(t,q*cosf(a)),ml(w,q*sinf(a)))));}
static V alb(int m){return m==0?v(.50f,.50f,.51f):m==1?v(.05f,.46f,.17f):m==2?v(.20f,.21f,.24f):m==4?v(.62f,.022f,.022f):v(.8f,.8f,.8f);}
static V rad(V o,V d,int dep,R*r){H h=hit(o,d,60,0);if(h.id<0)return v(.25f,.33f,.42f);if(h.mat==3)return EM;V p=ad(ad(o,ml(d,h.t)),ml(h.n,.002f));V a=alb(h.mat);V c=v(0,0,0);V sd=sund(r,.04f);float nl=dt(h.n,sd);if(nl>0&&hit(p,sd,60,1).id<0)c=ml(SUN,nl);if(dep>0)c=ad(c,rad(p,hemi(h.n,r),dep-1,r));return mm(a,c);}
static float hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777216.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,c=p.y-y,e=p.z-z;a=a*a*(3-2*a);c=c*c*(3-2*c);e=e*e*(3-2*e);float s=0;for(int i=0;i<8;i++)s+=hs(x+(i&1),y+(i>>1&1),z+(i>>2))*((i&1)?a:1-a)*((i>>1&1)?c:1-c)*((i>>2)?e:1-e);return s;}
static float fb(V p,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*ns(p);p=ad(ml(p,2.03f),v(7.1f,3.3f,5.7f));a*=.5f;}return s;}
static float ridge(V p,float w){float n=fabsf(fb(p,4)-.47f);return cl(1-n/w,0,1);}
static float hgt(V p,int m){if(m==4)return .012f*sinf(p.y*260)*.03f+.02f*fb(ml(p,30),3);if(m==3)return 0;float c=ridge(ml(p,1.5f),.012f);float pit=powf(cl(ns(ml(p,34))*1.5f-.85f,0,1),1.2f);return .035f*fb(ml(p,11),4)-.02f*c-.028f*pit;}
int main(int ac,char**av){int W=atoi(av[1]),Hh=W*5/8;L=nz(v(-.50f,.92f,-.42f));
 split(-5,-8,5,9,.62f,0,0,.17f,0);split(-8,0,2,6.4f,1.0f,1,-4.6f,.32f,0);split(2,0,9,6.4f,1.0f,1,-4.6f,.32f,0);
 split(-8,0,9,6.4f,1.05f,2,4.4f,.34f,1);
 split(-5,3.25f,5,6.4f,.8f,3,-6.8f,.34f,0);split(-5,0,-.95f,3.25f,.8f,3,-6.8f,.34f,0);split(.95f,0,5,3.25f,.8f,3,-6.8f,.34f,0);
 // door
 box(-.95f,.5f,-6.72f,-.78f,3.2f,-6.45f,3);box(.78f,.5f,-6.72f,.95f,3.2f,-6.45f,3);box(-.95f,3.03f,-6.72f,.95f,3.25f,-6.45f,3);box(-.8f,0,-8.4f,.8f,3.1f,-8.2f,2);
 for(int i=0;i<4;i++)box(-1.7f+i*.13f,0,-6.8f,1.7f-i*.17f,.16f+i*.13f,-4.6f-i*.42f,0);
 // ceiling with a broken gap
 split(-2.1f,-8,2.2f,9,1.1f,4,6.0f,.3f,0);split(2.2f,-8,5,-3.6f,1.1f,4,6.0f,.3f,0);split(2.2f,-1.7f,5,9,1.1f,4,6.0f,.3f,0);split(3.8f,-3.6f,5,-1.7f,1.1f,4,6.0f,.3f,0);split(-5,-8,-2.1f,-4.4f,1.1f,4,6.0f,.3f,0);split(-5,2.2f,-2.1f,9,1.1f,4,6,.3f,0);box(-5,6.0f,-2.9f,-2,6.7f,-2.4f,0);box(-5,6.0f,-.9f,-2,6.6f,-.35f,0);box(-3.6f,6.1f,-5,-3.25f,6.6f,3,2);
 // columns and broken blocks
 split(2.35f,-3.6f,3.7f,-2.1f,.5f,0,1.9f,1.5f,0);split(2.7f,.6f,3.9f,1.9f,.42f,0,.6f,.8f,0);split(-4.4f,-4.6f,-3.1f,-3.2f,.5f,0,1.2f,1.7f,0);split(-4.5f,2.4f,-3.5f,3.8f,.4f,0,.35f,.6f,0);
 for(int i=0;i<44;i++){float u=rn(),w=rn();float s=.05f+.24f*powf(rn(),2.3f);chunk(v(1.0f+2.7f*u-.8f*w,1.3f+3.4f*w,-2.6f+3.2f*rn()),v(s,s*(.5f+.6f*rn()),s*(.4f+.6f*rn())),v(rn()*3,rn()*3,rn()*3),rn()<.2f?2:0);}
 for(int i=0;i<40;i++){float s=.03f+.09f*powf(rn(),2);chunk(v(1.2f+2.2f*rn(),.17f,-1.8f+4.8f*rn()),v(s,s*.6f,s*.8f),v(rn()*.4f,rn()*3,rn()*.3f),0);}
 for(int i=0;i<nb;i++)ix[i]=i;bld(0,nb);fprintf(stderr,"%d blocks\n",nb);
 V eye=v(.55f,1.75f,6.9f),ta=v(.1f,1.72f,0);V f=nz(sb(ta,eye)),rt=nz(cr(f,v(0,1,0))),up=cr(rt,f);float fl=1.0f/tanf(.5f*50*3.14159f/180);
 int NL=9;int n=W*Hh;float*o[9];for(int i=0;i<NL;i++)o[i]=calloc(n*3,4);int*id=calloc(n,4);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){int k=y*W+x;R r={(unsigned)(k*2654435761u)|1u};for(int i=0;i<4;i++)rr(&r);
  V d=nz(ad(ad(ml(f,fl),ml(rt,(2.f*(x+.5f)/W-1)*1.6f)),ml(up,1-2.f*(y+.5f)/Hh)));H h=hit(eye,d,60,0);
  // shafts
  {float vs=0;int S=18;float T=fminf(h.id<0?20:h.t,20);for(int i=0;i<S;i++){float t=T*(i+rr(&r))/S;V p=ad(eye,ml(d,t));if(hit(p,L,60,1).id<0)vs+=T/S;}o[8][k*3]=vs/9;}
  if(h.id<0){o[5][k*3]=1;id[k]=-1;o[0][k*3]=.05f;o[0][k*3+1]=.07f;o[0][k*3+2]=.09f;continue;}
  V p0=ad(eye,ml(d,h.t)),p=ad(p0,ml(h.n,.002f));V n0=h.n;V a=alb(h.mat);id[k]=h.id*8+(int)(n0.x*1.4f+n0.y*2.6f+n0.z*3.7f+4);if(h.id==5000)id[k]=40001;
  o[0][k*3]=a.x;o[0][k*3+1]=a.y;o[0][k*3+2]=a.z;
  // surface
  float big=fb(ml(p0,.9f),4),fine=fb(ml(p0,9),4);float blk=hs(h.id,3,1);float tx=cl(.52f+.55f*(fine-.47f)+.55f*(big-.47f)+(h.mat==4?0:.30f*(blk-.5f)),0,1);
  float streak=0;if(fabsf(n0.y)<.5f)streak=cl(fb(v(p0.x*4+p0.z*4,p0.y*.45f,2),4)*2.6f-1.15f,0,1);float crack=ridge(ml(p0,1.5f),.012f),st=cl(fb(ad(ml(p0,1.6f),v(9,2,4)),4)*4-2.05f,0,1);
  float wear=h.mat==4?.35f*st:h.mat==3?0:cl(.75f*streak+crack*.9f+.6f*st+cl(1-h.ed/.05f,0,1)*cl(fine*3-1.1f,0,1)*.6f,0,1);
  float wet=(n0.y>.9f&&p0.y<.6f)?cl((fb(ad(ml(v(p0.x,0,p0.z),.75f),v(3.2f,0,1.4f)),4)-.44f)*9,0,1):0;
  float ro=h.mat==4?.8f:h.mat==2?.32f:cl(.62f+.5f*(fine-.47f),0,1);ro=ro*(1-wet)+.03f*wet;
  o[1][k*3]=tx;o[1][k*3+1]=wear;o[1][k*3+2]=ro;
  // bumps
  V t=nz(fabsf(n0.x)>.5f?cr(n0,v(0,1,0)):cr(n0,v(1,0,0))),w=cr(n0,t);float e=.004f,h0=hgt(p0,h.mat);float gx=(hgt(ad(p0,ml(t,e)),h.mat)-h0)/e,gy=(hgt(ad(p0,ml(w,e)),h.mat)-h0)/e;float kk=(1-wet)*1.0f;V nm=nz(sb(n0,ad(ml(t,gx*kk),ml(w,gy*kk))));
  o[3][k*3]=n0.x*.5f+.5f;o[3][k*3+1]=n0.y*.5f+.5f;o[3][k*3+2]=n0.z*.5f+.5f;o[4][k*3]=nm.x*.5f+.5f;o[4][k*3+1]=nm.y*.5f+.5f;o[4][k*3+2]=nm.z*.5f+.5f;
  o[2][k*3]=hit(p,L,60,1).id<0;int S=12;float s=0;for(int i=0;i<S;i++)s+=hit(p,sund(&r,.07f),60,1).id<0;o[2][k*3+1]=s/S;
  S=18;s=0;for(int i=0;i<S;i++){H q=hit(p,hemi(n0,&r),1.1f,1);s+=q.id<0?1:0;}o[2][k*3+2]=s/S;
  o[5][k*3]=cl(h.t/16,0,1);o[5][k*3+2]=h.mat==3?1:h.mat==4?.5f:0;
  S=44;V g=v(0,0,0);for(int i=0;i<S;i++){V q=rad(p,hemi(n0,&r),2,&r);float m=fmaxf(q.x,fmaxf(q.y,q.z));if(m>6)q=ml(q,6/m);g=ad(g,q);}g=ml(g,1.f/S);o[6][k*3]=g.x;o[6][k*3+1]=g.y;o[6][k*3+2]=g.z;
  V rd=sb(d,ml(n0,2*dt(d,n0)));S=12;g=v(0,0,0);for(int i=0;i<S;i++)g=ad(g,rad(p,rd,2,&r));g=ml(g,1.f/S);o[7][k*3]=g.x;o[7][k*3+1]=g.y;o[7][k*3+2]=g.z;
  o[8][k*3+1]=(h.mat==4||h.mat==3)?0:cl(1-h.ed/(.010f+.0016f*h.t),0,1);o[8][k*3+2]=wet;}
 int lw=W/960;if(lw<1)lw=1;for(int y=0;y<Hh-lw;y++)for(int x=0;x<W-lw;x++){int k=y*W+x,q=id[k];if(id[k+lw]!=q||id[k+lw*W]!=q)o[5][k*3+1]=1;}
 for(int i=0;i<NL;i++){char s[64];sprintf(s,"%s/l%d.f32",av[2],i);FILE*F=fopen(s,"wb");fwrite(o[i],4,n*3,F);fclose(F);}return 0;}
