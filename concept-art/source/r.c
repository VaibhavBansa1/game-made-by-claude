#include <math.h>
#include <stdlib.h>
#include <stdint.h>
static uint32_t S=12345;static inline float rnd(){S^=S<<13;S^=S>>17;S^=S<<5;return (S&0xffffff)/16777216.f;}
void tris(float*z,int W,int H,const float*v,int n){for(int t=0;t<n;t++,v+=9){
 float x0=v[0],y0=v[1],x1=v[3],y1=v[4],x2=v[6],y2=v[7];float A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(A)<1e-6f)continue;
 int a=fmaxf(0,floorf(fminf(x0,fminf(x1,x2)))),b=fminf(W-1,ceilf(fmaxf(x0,fmaxf(x1,x2)))),c=fmaxf(0,floorf(fminf(y0,fminf(y1,y2)))),d=fminf(H-1,ceilf(fmaxf(y0,fmaxf(y1,y2))));
 for(int y=c;y<=d;y++)for(int x=a;x<=b;x++){float w1=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/A,w2=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/A,w0=1-w1-w2;
  if(w0<-1e-4f||w1<-1e-4f||w2<-1e-4f)continue;float k=w0*v[2]+w1*v[5]+w2*v[8];float*q=z+y*W+x;if(k>*q)*q=k;}}}
static inline void put(float*B,int W,int H,float x,float y,float r,float R,float G,float Bl){
 if(!(x>-60&&y>-60&&x<W+60&&y<H+60))return;
 if(r<.8f){int i=floorf(x),j=floorf(y);if(i<0||j<0||i>=W-1||j>=H-1)return;float fx=x-i,fy=y-j;float w[4]={(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy};int o[4]={0,1,W,W+1};
  for(int q=0;q<4;q++){float*p=B+3*(j*W+i+o[q]);p[0]+=R*w[q];p[1]+=G*w[q];p[2]+=Bl*w[q];}return;}
 if(r>40)r=40;int a=floorf(x-r),b=ceilf(x+r),c=floorf(y-r),d=ceilf(y+r);float n=1.f/(1.75f*r*r);if(a<0)a=0;if(c<0)c=0;if(b>W-1)b=W-1;if(d>H-1)d=H-1;
 for(int j=c;j<=d;j++)for(int i=a;i<=b;i++){float e=((i-x)*(i-x)+(j-y)*(j-y))/(r*r);if(e>=1)continue;float w=(1-e*e)*n;w*=.85f;float*p=B+3*(j*W+i);p[0]+=R*w;p[1]+=G*w;p[2]+=Bl*w;}}
// pts: x,y,k,rad,r,g,b,bias
void pts(float*B,const float*z,int W,int H,const float*p,int n){for(int i=0;i<n;i++,p+=8){int x=p[0],y=p[1];if(x>=0&&y>=0&&x<W&&y<H&&z[y*W+x]>p[2]+p[7])continue;put(B,W,H,p[0],p[1],p[3],p[4],p[5],p[6]);}}
// seg: x0 y0 k0 x1 y1 k1 rad r g b bias rough
void segs(float*B,const float*z,int W,int H,const float*p,int n){for(int i=0;i<n;i++,p+=12){float dx=p[3]-p[0],dy=p[4]-p[1],L=sqrtf(dx*dx+dy*dy);if(L>6000)continue;float st=p[6]>2?p[6]*.45f:.7f;int m=L/st+1;float rr=p[11];
 for(int q=0;q<m;q++){float t=(q+rnd())/m,x=p[0]+dx*t,y=p[1]+dy*t,k=p[2]+(p[5]-p[2])*t;int X=x,Y=y;if(X<0||Y<0||X>=W||Y>=H){if(p[6]<2)continue;}else if(z[Y*W+X]>k+p[10])continue;
  float u=rnd(),g=(1-rr)+rr*3.2f*u*u*u*1.25f;float j=rr*1.5f*(rnd()+rnd()-1);float il=L>0?1/L:0;g*=st;put(B,W,H,x-dy*il*j,y+dx*il*j,p[6],p[7]*g,p[8]*g,p[9]*g);}}}
static void bx(float*s,float*d,int n,int st,int r){double a=0;float iv=1.f/(2*r+1);for(int i=-r;i<=r;i++)a+=s[(i<0?0:i>=n?n-1:i)*st];for(int i=0;i<n;i++){d[i]=a*iv;int o=i-r,e=i+r+1;a+=s[(e>=n?n-1:e)*st]-s[(o<0?0:o)*st];}for(int i=0;i<n;i++)s[i*st]=d[i];}
void blur(float*B,int W,int H,int r){float*d=malloc(sizeof(float)*(W+H));for(int k=0;k<3;k++)for(int c=0;c<3;c++){for(int y=0;y<H;y++)bx(B+3*y*W+c,d,W,3,r);for(int x=0;x<W;x++)bx(B+3*x+c,d,H,3*W,r);}free(d);}
static float GT[64*64*64];static int gi=0;
static float vn1(float x,float y,float z){int X=floorf(x),Y=floorf(y),Z=floorf(z);float f=x-X,g=y-Y,h=z-Z;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);float o=0;
 for(int k=0;k<8;k++){int a=k&1,b=k>>1&1,c=k>>2;o+=GT[(((X+a)&63)*64+((Y+b)&63))*64+((Z+c)&63)]*(a?f:1-f)*(b?g:1-g)*(c?h:1-h);}return o;}
void setg(const float*g){for(int i=0;i<64*64*64;i++)GT[i]=g[i];}
void cvn(const float*p,float*o,int n){for(int i=0;i<n;i++)o[i]=vn1(p[3*i],p[3*i+1],p[3*i+2]);}
void cfbm(const float*p,float*o,int n){for(int i=0;i<n;i++){float x=p[3*i],y=p[3*i+1],z=p[3*i+2];o[i]=.55f*vn1(x,y,z)+.28f*vn1(x*2.1f+7,y*2.1f+7,z*2.1f+7)+.17f*vn1(x*4.3f+3,y*4.3f+3,z*4.3f+3);}}
