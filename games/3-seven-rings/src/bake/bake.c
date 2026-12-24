// Turns the plain boxes of a chapter into cut stone, then works out all of its light once.
// in: scene.txt (from dump.js)   out: boxes.bin faces.bin ind.rgb sun.gray probes.bin meta.txt
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}static inline V ml(V a,float s){return v(a.x*s,a.y*s,a.z*s);}static inline V mm(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}static inline V nz(V a){return ml(a,1/sqrtf(dt(a,a)+1e-20f));}static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
#define AX(q,i) (((float*)&(q))[i])
// 0 stone 1 green stone 2 metal 3 white paint 4 light 5 red cloth 6 wood 7 linen
typedef struct{V c,h;V ax[3];int rot,mat,seed;V lo,hi;}B;
#define MB 60000
static B b[MB];static int nb;typedef struct{V lo,hi;int l,r,s,n;}N;static N nd[MB*2];static int nn,ix[MB];
static unsigned rs=7;static float rn(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
static float rr2(float a,float c){return a+(c-a)*rn();}
static B*box(const float*q,int m){if(nb>=MB){fprintf(stderr,"too many\n");exit(1);}B*p=&b[nb];p->c=v((q[0]+q[3])/2,(q[1]+q[4])/2,(q[2]+q[5])/2);p->h=v((q[3]-q[0])/2,(q[4]-q[1])/2,(q[5]-q[2])/2);p->rot=0;p->mat=m;p->seed=(int)(rn()*65535);p->lo=v(q[0],q[1],q[2]);p->hi=v(q[3],q[4],q[5]);p->ax[0]=v(1,0,0);p->ax[1]=v(0,1,0);p->ax[2]=v(0,0,1);nb++;return p;}
static void chunk(V c,V h,V r,int m){B*q=&b[nb++];q->c=c;q->h=h;q->rot=1;q->mat=m;q->seed=(int)(rn()*65535);float a=r.x,e=r.y,g=r.z;V x=nz(v(cosf(e)*cosf(g),sinf(g),-sinf(e))),t=nz(v(sinf(a),cosf(a),.2f)),z=nz(cr(x,t)),y=cr(z,x);q->ax[0]=x;q->ax[1]=y;q->ax[2]=z;
 V e2=v(fabsf(x.x)*h.x+fabsf(y.x)*h.y+fabsf(z.x)*h.z,fabsf(x.y)*h.x+fabsf(y.y)*h.y+fabsf(z.y)*h.z,fabsf(x.z)*h.x+fabsf(y.z)*h.y+fabsf(z.z)*h.z);q->lo=sb(c,e2);q->hi=ad(c,e2);}
static int bld(int s,int n);static int cax;static int cmp(const void*a,const void*c){float x=AX(b[*(int*)a].c,cax),y=AX(b[*(int*)c].c,cax);return x<y?-1:x>y;}
static int bld(int s,int n){int k=nn++;N*q=&nd[k];q->lo=v(1e9,1e9,1e9);q->hi=v(-1e9,-1e9,-1e9);for(int i=s;i<s+n;i++)for(int a=0;a<3;a++){AX(q->lo,a)=fminf(AX(q->lo,a),AX(b[ix[i]].lo,a));AX(q->hi,a)=fmaxf(AX(q->hi,a),AX(b[ix[i]].hi,a));}
 q->s=s;q->n=n;q->l=-1;if(n<=3)return k;V d=sb(q->hi,q->lo);cax=d.x>d.y&&d.x>d.z?0:d.y>d.z?1:2;qsort(ix+s,n,4,cmp);int m=n/2,l=bld(s,m),r=bld(s+m,n-m);nd[k].l=l;nd[k].r=r;return k;}
typedef struct{float t;V n;int id;}H;
static H hit(V o,V d,float mx,int any){H h;h.t=mx;h.id=-1;V iv=v(1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z));int st[80],sp=0;st[sp++]=0;
 while(sp){N*q=&nd[st[--sp]];float t0=0,t1=h.t;for(int k=0;k<3;k++){float a=(AX(q->lo,k)-AX(o,k))*AX(iv,k),e=(AX(q->hi,k)-AX(o,k))*AX(iv,k);if(a>e){float s=a;a=e;e=s;}if(a>t0)t0=a;if(e<t1)t1=e;}if(t0>t1)continue;
  if(q->l>=0){st[sp++]=q->l;st[sp++]=q->r;continue;}
  for(int i=q->s;i<q->s+q->n;i++){B*p=&b[ix[i]];V po=sb(o,p->c),dd=d;if(p->rot){po=v(dt(po,p->ax[0]),dt(po,p->ax[1]),dt(po,p->ax[2]));dd=v(dt(d,p->ax[0]),dt(d,p->ax[1]),dt(d,p->ax[2]));}
   float n=-1e9,f=1e9;int ax=0;for(int k=0;k<3;k++){float D=AX(dd,k);if(fabsf(D)<1e-9f)D=1e-9f;float u=(-AX(p->h,k)-AX(po,k))/D,w=(AX(p->h,k)-AX(po,k))/D;if(u>w){float s=u;u=w;w=s;}if(u>n){n=u;ax=k;}if(w<f)f=w;}
   if(n>f||n<1e-4f||n>=h.t)continue;h.t=n;h.id=ix[i];if(any)return h;h.n=ml(p->ax[ax],AX(dd,ax)>0?-1:1);}}
 return h;}
static int inside(V p){int st[80],sp=0;st[sp++]=0;while(sp){N*q=&nd[st[--sp]];if(p.x<q->lo.x||p.y<q->lo.y||p.z<q->lo.z||p.x>q->hi.x||p.y>q->hi.y||p.z>q->hi.z)continue;if(q->l>=0){st[sp++]=q->l;st[sp++]=q->r;continue;}for(int i=q->s;i<q->s+q->n;i++){B*z=&b[ix[i]];V d=sb(p,z->c);if(fabsf(dt(d,z->ax[0]))<z->h.x-1e-4f&&fabsf(dt(d,z->ax[1]))<z->h.y-1e-4f&&fabsf(dt(d,z->ax[2]))<z->h.z-1e-4f)return 1;}}return 0;}
typedef struct{unsigned s;}R;static inline float rr(R*r){r->s^=r->s<<13;r->s^=r->s>>17;r->s^=r->s<<5;return (r->s>>8)/16777216.f;}
static V L;static const V SUN={13,12.2f,11},EM={7.5f,8.4f,9.2f};
static V sky(V d){float k=.5f+.5f*d.y;return v(.10f+.24f*k,.16f+.36f*k,.26f+.50f*k);}
static V hemi(V n,float u,float w){float a=6.28318f*u,q=sqrtf(w);V t=nz(fabsf(n.x)>.5f?cr(n,v(0,1,0)):cr(n,v(1,0,0))),s=cr(n,t);return nz(ad(ad(ml(t,q*cosf(a)),ml(s,q*sinf(a))),ml(n,sqrtf(1-w))));}
static V sund(R*r,float sp){float a=6.28318f*rr(r),q=sqrtf(rr(r))*sp;V t=nz(cr(L,v(0,0,1))),w=cr(L,t);return nz(ad(L,ad(ml(t,q*cosf(a)),ml(w,q*sinf(a)))));}
static V alb(int m){static const V A[8]={{.50f,.50f,.51f},{.05f,.46f,.17f},{.20f,.21f,.24f},{.85f,.85f,.83f},{.8f,.8f,.8f},{.50f,.025f,.025f},{.30f,.18f,.10f},{.60f,.58f,.53f}};return A[m];}
static V rad(V o,V d,int dep,R*r){H h=hit(o,d,120,0);if(h.id<0)return sky(d);int m=b[h.id].mat;if(m==4)return EM;V p=ad(ad(o,ml(d,h.t)),ml(h.n,.002f)),a=alb(m),c=v(0,0,0);V sd=sund(r,.03f);float nl=dt(h.n,sd);if(nl>0&&hit(p,sd,90,1).id<0)c=ml(SUN,nl*.62f);if(dep>0)c=ad(c,rad(p,hemi(h.n,rr(r),rr(r)),dep-1,r));return mm(a,c);}
static float doors[64][3];static int ndoor;static float rooms[64][6];static int nr;
// cut one block into uneven pieces, finer near a door, and push their faces back by different amounts. Never forward: what you see is never outside what you touch
static void cut(const float*o,const float*q,int m,int dep,float jit){float s[3]={q[3]-q[0],q[4]-q[1],q[5]-q[2]};int a=s[0]*rr2(.8,1.2)>s[1]*rr2(.8,1.2)?(s[0]>s[2]?0:2):(s[1]>s[2]?1:2);
 float dd=1e9;for(int i=0;i<ndoor;i++){float e=0;for(int k=0;k<3;k++){float t=fmaxf(0,fabsf((q[k]+q[k+3])/2-doors[i][k])-s[k]/2);e+=t*t;}dd=fminf(dd,sqrtf(e));}
 float mn=dd<3.5f?.50f:dd<7?.75f:1.1f;if(jit>9){mn=9;}
 if(s[a]>mn*1.75f&&(s[a]>mn*2.7f||rn()<.72f)){float f=q[a]+s[a]*rr2(.3,.7);float p[6],w[6];memcpy(p,q,24);memcpy(w,q,24);p[a+3]=f;w[a]=f;cut(o,p,m,dep+1,jit);cut(o,w,m,dep+1,jit);return;}
 float k[6];memcpy(k,q,24);int sf=0,top=fabsf(q[4]-o[4])<1e-3f;float R0=powf(rn(),1.7f);for(int i=0;i<3;i++){float th=o[i+3]-o[i];for(int e=0;e<2;e++)if(fabsf(q[i+e*3]-o[i+e*3])<1e-3f){sf=1;float r=i==1&&e?powf(rn(),2.6f)*.045f:(i==1?R0*.42f:R0*.40f);if(top&&i!=1)r=fminf(r,.035f);{int mi=1;for(int z=0;z<3;z++)if(o[z+3]-o[z]<th-.01f)mi=0;if(!mi&&!(i==1&&e))r=fminf(r,th>2&&o[4]-o[1]>1.5f&&o[3]-o[0]>1.5f&&o[5]-o[2]>1.5f&&!(i==1)?.16f:.03f);}r=fminf(r,th*.42f);if(jit>9)r=0;k[i+e*3]+=e?-r:r;}else k[i+e*3]+=e?-.006f:.006f;}
 if(!sf)return;if(m==0&&rn()<.05f)m=2;box(k,m);}
static float floorAt(float x,float y,float z){H h=hit(v(x,y,z),v(1e-6f,-1,1e-6f),60,0);return h.id<0||h.n.y<.9f?-1e9:y-h.t;}
int main(int ac,char**av){const char*dir=av[1];int SP=atoi(av[2]);char fn[256];sprintf(fn,"%s/scene.txt",dir);FILE*F=fopen(fn,"r");int n;L=nz(v(-.26f,.93f,-.25f));
 fscanf(F,"%d",&n);float(*S)[9]=malloc(n*36);for(int i=0;i<n;i++)for(int k=0;k<9;k++)fscanf(F,"%f",&S[i][k]);
 for(int i=0;i<n;i++)if(S[i][6]==4&&S[i][4]>1&&ndoor<64){doors[ndoor][0]=S[i][0];doors[ndoor][1]=S[i][1];doors[ndoor++][2]=S[i][2];}
 int nh;fscanf(F,"%d",&nh);float hl[64][5];for(int i=0;i<nh;i++)for(int k=0;k<5;k++)fscanf(F,"%f",&hl[i][k]);fscanf(F,"%d",&nr);for(int i=0;i<nr;i++)for(int k=0;k<6;k++)fscanf(F,"%f",&rooms[i][k]);fclose(F);
 for(int i=0;i<n;i++){float*q=S[i];float k[6]={q[0]-q[3]/2,q[1]-q[4]/2,q[2]-q[5]/2,q[0]+q[3]/2,q[1]+q[4]/2,q[2]+q[5]/2};if(q[7]){box(k,(int)q[6]);continue;}if(q[8]){k[0]-=.0f;}
  cut(k,k,(int)q[6],0,q[2]<-300?10:0);}
 // walls that close a room reach into the side walls, so no light slips past where the sides are cut back
 for(int i=0;i<n;i++){float*q=S[i];if(q[7]||q[5]>1.2f||q[3]<3||q[4]<3)continue;float k[6]={q[0]-q[3]/2-.42f,q[1]-q[4]/2-.42f,q[2]-.03f,q[0]+q[3]/2+.42f,q[1]+q[4]/2+.42f,q[2]+.03f};
  // only outwards, never into the opening
  for(int j=0;j<n;j++){float*p=S[j];if(j==i||!p[8]||fabsf(p[2]-q[2])>.01f)continue;}
  int s[4]={1,1,1,1};float e=.3f;V t[4]={v(k[0]+.1f,q[1],q[2]),v(k[3]-.1f,q[1],q[2]),v(q[0],k[1]+.1f,q[2]),v(q[0],k[4]-.1f,q[2])};for(int a=0;a<4;a++){int in=0;in=1;for(int j=0;j<nr;j++){float*p=rooms[j];if(t[a].x>p[0]&&t[a].x<p[1]&&t[a].y>p[2]&&t[a].y<p[3]&&t[a].z>p[4]-1.2f&&t[a].z<p[5]+1.2f)in=0;}s[a]=in;}(void)e;
  float x0=q[0]-q[3]/2,x1=q[0]+q[3]/2,y0=q[1]-q[4]/2,y1=q[1]+q[4]/2,za=q[2]-q[5]/2-.38f,zb=q[2]+q[5]/2+.38f;
  float st4[4][6]={{x0-.42f,y0,za,x0-.30f,y1,zb},{x1+.30f,y0,za,x1+.42f,y1,zb},{x0-.42f,y0-.42f,za,x1+.42f,y0-.30f,zb},{x0-.42f,y1+.30f,za,x1+.42f,y1+.42f,zb}};for(int a=0;a<4;a++)if(s[a])box(st4[a],0);}
 for(int i=0;i<nb;i++)ix[i]=i;nn=0;bld(0,nb);
 // what fell from the holes: pieces that never landed, and small rubble along the walls
 int base=nb;for(int i=0;i<nh;i++){float*h=hl[i],cx=(h[0]+h[1])/2,cz=(h[2]+h[3])/2,w=h[1]-h[0],d=h[2]-h[3],y=h[4];float fl=floorAt(cx,y-.5f,cz);float room=y-fl;int K=room>8?26:7;for(int j=0;j<K;j++){float u=rn(),s=(room>8?.06f:.04f)+.30f*powf(rn(),2.6f)*(room>8?1:.5f);float yy=y+.5f-u*u*(room>8?room*.52f:.9f);chunk(v(cx+(rn()-.5f)*w*1.15f-(yy-y)*.28f*.5f,yy,cz+(rn()-.5f)*d*1.15f-(yy-y)*.27f*.5f),v(s,s*(.5f+.6f*rn()),s*(.4f+.6f*rn())),v(rn()*3,rn()*3,rn()*3),rn()<.15f?2:0);}
  for(int j=0;j<46;j++){float x=cx+(rn()-.5f)*11-(fl-y)*.28f,z=cz+(rn()-.5f)*7-(fl-y)*.27f;float t=floorAt(x,y-1.5f,z);if(t<-1e8||fabsf(t-fl)>.3f)continue;
   float s=.025f+.085f*powf(rn(),2.4f);chunk(v(x,t+s*.45f,z),v(s,s*.6f,s*.8f),v(rn()*.4f,rn()*3,rn()*.3f),0);}}
 for(int i=0;i<nb;i++)ix[i]=i;nn=0;bld(0,nb);fprintf(stderr,"%d pieces, %d chunks\n",nb,nb-base);
 // which faces can ever be seen from inside a room
 unsigned char*vis=calloc(nb,6);
 #pragma omp parallel for schedule(dynamic,64)
 for(int i=0;i<nb;i++){R r={(unsigned)(i*2654435761u)|1u};for(int k=0;k<6;k++)rr(&r);B*p=&b[i];for(int f=0;f<6;f++){int a=f/2,u=(a+1)%3,w=(a+2)%3;V N0=ml(p->ax[a],f&1?1:-1);int seen=0;
   for(int k=0;k<420&&!seen;k++){V q=ad(ad(ad(p->c,ml(N0,AX(p->h,a)+.002f)),ml(p->ax[u],(rr(&r)*2-1)*AX(p->h,u)*.995f)),ml(p->ax[w],(rr(&r)*2-1)*AX(p->h,w)*.995f));
    float*m=0;float bd=1e9;int pick=k&1;if(pick){for(int j=0;j<nr;j++){float e=0;for(int t=0;t<3;t++){float lo=rooms[j][t*2],hi=rooms[j][t*2+1],x=AX(q,t);float z=x<lo?lo-x:x>hi?x-hi:0;e+=z*z;}e+=rr(&r)*.5f;if(e<bd){bd=e;m=rooms[j];}}}else m=rooms[(int)(rr(&r)*nr)%nr];
    V t=v(m[0]+(m[1]-m[0])*rr(&r),m[2]+(m[3]-m[2])*rr(&r),m[4]+(m[5]-m[4])*rr(&r));V d=sb(t,q);float l=sqrtf(dt(d,d));if(l>90&&p->c.z>-300)continue;d=ml(d,1/l);if(dt(d,N0)<=.001f)continue;if(hit(q,d,l,1).id<0)seen=1;}
   vis[i*6+f]=seen;}}
 // lay the faces out on one sheet
 typedef struct{int i,f,w,h,x,y;}Fc;Fc*fc=malloc(nb*6*sizeof(Fc));int nf=0;for(int i=0;i<nb;i++)for(int f=0;f<6;f++)if(vis[i*6+f]){B*p=&b[i];int a=f/2,u=(a+1)%3,w=(a+2)%3;float D=p->c.z<-300?4:p->mat==4?.5f:p->rot?.16f:.15f;Fc*q=&fc[nf++];q->i=i;q->f=f;q->w=(int)cl(ceilf(2*AX(p->h,u)/D)+1,2,64);q->h=(int)cl(ceilf(2*AX(p->h,w)/D)+1,2,64);}
 int W=1024,HH=0;for(;;W+=128){int x=0,y=0,sh=0;for(int s=64;s>=2;s--)for(int i=0;i<nf;i++)if(fc[i].h==s){if(x+fc[i].w>W){x=0;y+=sh;sh=0;}if(!sh)sh=s;fc[i].x=x;fc[i].y=y;x+=fc[i].w;}HH=y+sh;if(HH<=W)break;}HH=(HH+7)/8*8;
 fprintf(stderr,"%d faces, sheet %dx%d\n",nf,W,HH);
 float*ind=calloc(W*HH,12),*sun=calloc(W*HH,4);
 #pragma omp parallel for schedule(dynamic,32)
 for(int i=0;i<nf;i++){Fc*q=&fc[i];B*p=&b[q->i];int a=q->f/2,u=(a+1)%3,w=(a+2)%3;V N0=ml(p->ax[a],q->f&1?1:-1);R r={(unsigned)((i+77)*2654435761u)|1u};for(int k=0;k<6;k++)rr(&r);char ok[64*64];V*g=calloc(q->w*q->h,sizeof(V));float*sv=calloc(q->w*q->h,4);
  for(int y=0;y<q->h;y++)for(int x=0;x<q->w;x++){int k=y*q->w+x;ok[k]=0;float su=0;V c=v(0,0,0);int got=0;int S1=p->mat==4?1:SP;int gs=(int)ceilf(sqrtf(S1));
    for(int s=0;s<S1;s++){float ju=(rr(&r)-.5f)*.9f,jw=(rr(&r)-.5f)*.9f;float fu=cl((x+ju)/(q->w-1),.004f,.996f)*2-1,fw=cl((y+jw)/(q->h-1),.004f,.996f)*2-1;V o=ad(ad(ad(p->c,ml(N0,AX(p->h,a)+.003f)),ml(p->ax[u],fu*AX(p->h,u))),ml(p->ax[w],fw*AX(p->h,w)));if(inside(o))continue;got++;
     if(!(s&3)){if(dt(N0,L)>0)su+=hit(o,sund(&r,.03f),90,1).id<0;}
     V z=rad(o,hemi(N0,(s%gs+rr(&r))/gs,cl((s/gs+rr(&r))/gs,0,.9999f)),2,&r);float m=fmaxf(z.x,fmaxf(z.y,z.z));if(m>5)z=ml(z,5/m);c=ad(c,z);}
    if(got>S1/12||p->mat==4&&got){ok[k]=1;g[k]=ml(c,1.f/got);sv[k]=cl(su*4/got,0,1);}}
  for(int it=0;it<64;it++){int ch=0;char o2[64*64];memcpy(o2,ok,q->w*q->h);for(int y=0;y<q->h;y++)for(int x=0;x<q->w;x++){int k=y*q->w+x;if(ok[k])continue;V c=v(0,0,0);float s=0;int m=0;for(int e=0;e<4;e++){int X=x+(e==0)-(e==1),Y=y+(e==2)-(e==3);if(X<0||Y<0||X>=q->w||Y>=q->h||!ok[Y*q->w+X])continue;c=ad(c,g[Y*q->w+X]);s+=sv[Y*q->w+X];m++;}if(m){g[k]=ml(c,1.f/m);sv[k]=s/m;o2[k]=1;ch=1;}}memcpy(ok,o2,q->w*q->h);if(!ch)break;}
  // smooth the noise of the indirect light inside its own face only
  V*t=malloc(q->w*q->h*sizeof(V));for(int it=0;it<4;it++){int st=it==0||it==3?1:it==1?2:4;for(int y=0;y<q->h;y++)for(int x=0;x<q->w;x++){V c=v(0,0,0);float s=0;V m=g[y*q->w+x];float lm=m.x+m.y+m.z;for(int Y=y-st;Y<=y+st;Y+=st)for(int X=x-st;X<=x+st;X+=st){if(X<0||Y<0||X>=q->w||Y>=q->h)continue;V z=g[Y*q->w+X];float lz=z.x+z.y+z.z,k=(X==x?2:1)*(Y==y?2:1)*expf(-fabsf(lz-lm)/(.7f*(lm<lz?lm:lz)+.12f));c=ad(c,ml(z,k));s+=k;}t[y*q->w+x]=ml(c,1/s);}memcpy(g,t,q->w*q->h*sizeof(V));}
  for(int y=0;y<q->h;y++)for(int x=0;x<q->w;x++){int k=((q->y+y)*W+q->x+x);V c=g[y*q->w+x];ind[k*3]=c.x;ind[k*3+1]=c.y;ind[k*3+2]=c.z;sun[k]=sv[y*q->w+x];}free(g);free(sv);free(t);}
 sprintf(fn,"%s/ind.f32",dir);F=fopen(fn,"wb");fwrite(ind,12,W*HH,F);fclose(F);sprintf(fn,"%s/sun.f32",dir);F=fopen(fn,"wb");fwrite(sun,4,W*HH,F);fclose(F);
 sprintf(fn,"%s/boxes.bin",dir);F=fopen(fn,"wb");for(int i=0;i<nb;i++){fwrite(&b[i].c,12,1,F);fwrite(&b[i].h,12,1,F);V X=b[i].ax[0],Y=b[i].ax[1];short s[8]={X.x*32767,X.y*32767,X.z*32767,Y.x*32767,Y.y*32767,Y.z*32767,b[i].mat+(b[i].rot<<8),(short)(b[i].seed-32768)};fwrite(s,16,1,F);}fclose(F);
 sprintf(fn,"%s/faces.bin",dir);F=fopen(fn,"wb");for(int i=0;i<nf;i++){unsigned short s[6]={fc[i].i,fc[i].f,fc[i].x,fc[i].y,fc[i].w,fc[i].h};fwrite(s,12,1,F);}fclose(F);
 // light in the air, for everything that moves: six directions in a coarse grid along each room
 sprintf(fn,"%s/probes.bin",dir);F=fopen(fn,"wb");int np=0;char mt[8192]="";
 for(int j=0;j<nr;j++){float*m=rooms[j];int nx=(int)cl((m[1]-m[0])/2.2f+1,2,8),ny=(int)cl((m[3]-m[2])/2.6f+1,2,6),nzz=(int)cl((m[5]-m[4])/2.2f+1,2,14);sprintf(mt+strlen(mt),"%s[%d,%d,%d,%d]",j?",":"",np,nx,ny,nzz);int T=nx*ny*nzz;float*o=calloc(T*18,4);
  #pragma omp parallel for schedule(dynamic,4)
  for(int k=0;k<T;k++){int x=k%nx,y=k/nx%ny,z=k/nx/ny;V p=v(m[0]+.35f+(m[1]-m[0]-.7f)*x/(nx-1),m[2]+.35f+(m[3]-m[2]-.7f)*y/(ny-1),m[4]+.35f+(m[5]-m[4]-.7f)*z/(nzz-1));R r={(unsigned)((k+j*999+5)*2654435761u)|1u};for(int e=0;e<6;e++)rr(&r);
   for(int f=0;f<6;f++){V N0=v(0,0,0);AX(N0,f/2)=f&1?1:-1;V c=v(0,0,0);for(int s=0;s<160;s++){V z=rad(p,hemi(N0,rr(&r),rr(&r)),2,&r);float q=fmaxf(z.x,fmaxf(z.y,z.z));if(q>5)z=ml(z,5/q);c=ad(c,z);}for(int e=0;e<3;e++)o[k*18+f*3+e]=AX(c,e)/160;}}
  for(int k=0;k<T*18;k++){unsigned char c=(unsigned char)(255*sqrtf(cl(o[k]/6,0,1))+.5f);fwrite(&c,1,1,F);}np+=T;free(o);}
 fclose(F);sprintf(fn,"%s/meta.txt",dir);F=fopen(fn,"w");fprintf(F,"{\"W\":%d,\"H\":%d,\"probes\":[%s]}",W,HH,mt);fclose(F);fprintf(stderr,"%d probes\n",np);return 0;}
