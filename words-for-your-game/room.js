/* One room, baked once into nine layers, mixed live. Every graphics word on the page is a number in here,
   so "with" and "without" are the same picture with one thing changed. */
const ROOM = (() => {
  const BASE = { real:1, spec:1, rough:-1, tex:1, wear:1, bump:1, shadow:2, ao:1, gi:1, refl:1, vol:1, fog:0, rim:0, bevel:0, emis:1, sun:1, fill:1, lines:0,
    bloom:.5, dof:0, grade:1, tone:1, grain:.35, vig:.6, ca:0, mblur:0, aa:1, expo:1, lamp:0, lx:.7, ly:.5 };
  const KEYS = Object.keys(BASE), W = 1200, H = 750;
  const VS = `#version 300 es
in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0,1);}`;
  const HEAD = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform float ${KEYS.join(',')};
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`;
  // pass 1: light and surfaces
  const LIT = HEAD + `uniform sampler2D t0,t1,t2,t3,t4,t5,t6,t7,t8;
const vec3 E=vec3(.55,1.75,6.9),L=vec3(-.4433,.8157,-.3724);
vec3 lin(vec3 c,float k){return c*c*k;}
float lobe(vec3 N,vec3 V,vec3 l,float r){vec3 h=normalize(V+l);float a=max(r*r,.02),n=max(dot(N,h),0.),d=n*n*(a*a-1.)+1.;return min(a*a/(3.14*d*d)*.25,6.);}
void main(){vec2 u=vec2(q.x,1.-q.y);
 vec3 F=normalize(vec3(.1,1.72,0)-E),R=normalize(cross(F,vec3(0,1,0))),U=cross(R,F);vec3 d=normalize(F*2.1445+R*(q.x*2.-1.)*1.6+U*(q.y*2.-1.));
 float line,shaft,em;vec3 s1=texture(t1,u).rgb,s2=texture(t2,u).rgb,s5=texture(t5,u).rgb,s8=texture(t8,u).rgb;float dep=s5.r*16.,fig=smoothstep(.3,.7,s8.b);line=smoothstep(.12,.9,s8.r);shaft=s5.g;em=smoothstep(.3,.7,s5.b);vec3 P=E+d*dep,V=-d;
 vec3 Ng=normalize(texture(t3,u).rgb*2.-1.),N=normalize(mix(Ng,normalize(texture(t4,u).rgb*2.-1.),bump));
 vec3 a=texture(t0,u).rgb*(1.-.45*fig);a*=mix(vec3(1),vec3(.35+1.25*s1.r),tex);a*=mix(vec3(1),vec3(.42,.38,.33),wear*s1.g*(1.-fig*.5));
 float r=rough<0.?mix(.62,s1.b,spec):rough;
 float vis=shadow<.5?1.:shadow<1.5?s2.r:s2.g;vec3 S=vec3(13.,12.2,11.)*sun*vis;float nl=max(dot(N,L),0.);
 vec3 amb=mix(vec3(.30,.32,.35)*mix(1.,s2.b,ao),lin(texture(t6,u).rgb,6.)*mix(1.,.45+.55*s2.b,ao)*(1.+.6*dot(N-Ng,vec3(-.3,.8,.5))),gi)*fill;
 vec3 c=a*(S*nl*.62+amb);
 float nv=max(dot(N,V),0.),fr=.045+.955*pow(1.-nv,5.);
 c+=spec*S*nl*lobe(N,V,L,r)*.25;
 fr*=mix(.25,1.,smoothstep(.3,.8,Ng.y));
 if(rough>=0.)fr=.10+.9*pow(1.-nv,4.);
 vec2 off=(N-Ng).xy*.03;vec3 m=lin(textureLod(t7,u+off,r*7.).rgb,10.);
 c+=refl*m*fr*pow(1.-r,1.5)*(1.-fig)*2.2;
 if(lamp>0.){float ld=textureLod(t5,vec2(lx,1.-ly),3.).r*16.;vec3 l0=normalize(F*2.1445+R*(lx*2.-1.)*1.6+U*(ly*2.-1.));vec3 Q=E+l0*max(ld-.7,1.),k=Q-P;float dd=dot(k,k);k/=sqrt(dd);
  c+=lamp*vec3(3.2,2.3,1.5)*(a*max(dot(N,k),0.)+spec*lobe(N,V,k,r)*.4)/(dd+.25)*mix(1.,s2.b,ao);}
 c+=bevel*s8.g*(1.-fig)*(a*(S*.35*max(dot(Ng,L)+.35,0.)+amb*1.9)+.012);
 c+=rim*fig*pow(1.-max(dot(Ng,V),0.),2.2)*vec3(2.2,2.5,2.9);
 c=mix(c,vec3(7.5,8.6,9.5),em*emis);
 c=mix(c,vec3(.34,.42,.50),(1.-exp(-max(dep-2.5,0.)*.16))*fog*(1.-em*.7));
 c+=vol*shaft*vec3(1.,.95,.86)*.26;
 // the way the games look today: lines and dots on black
 float g=.35+.65*exp(-dep*.13),dots=step(1.-.42*(s2.b*.35+s2.g*nl)*g*(1.-em),hash(floor(q*vec2(1200.,750.))));
 vec3 ln=vec3(.62,.78,.86)*(line*(1.-fig)*.85*g+dots*.22*(1.-fig))+vec3(5.)*em+fig*vec3(.75,.02,.02)*(.25+pow(1.-max(dot(Ng,V),0.),1.5)*1.6);
 c=mix(ln,c,real);c+=lines*line*(1.-fig)*vec3(.7,.85,.95)*g;
 o=vec4(sqrt(clamp(c/12.,0.,1.)),1);}`;
  // pass 2: camera and picture
  const POST = HEAD + `uniform sampler2D a,t5,t8;uniform vec4 view;
vec3 tap(vec2 u,float l){vec3 c=textureLod(a,u,l).rgb;return c*c*12.;}
float coc(vec2 u){float z=textureLod(t5,vec2(u.x,1.-u.y),0.).r*16.;return abs(z-4.75)/max(z,.6)*dof;}
vec3 look(vec2 u){if(aa<.5){vec2 g=vec2(210.,131.);return tap((floor(u*g)+.5)/g,0.);}
 if(dof>0.){float r0=coc(u);vec3 s=tap(u,0.);float w=1.;for(int i=1;i<44;i++){float f=float(i),r=sqrt(f/44.)*.030*dof;vec2 v=u+r*vec2(cos(f*2.4),sin(f*2.4)*1.6);float k=smoothstep(r*.7,r,min(coc(v),max(r0,.0))*.030+.0004)*1.;s+=tap(v,1.)*k;w+=k;}return s/w;}
 if(mblur>0.){float f=textureLod(t8,vec2(u.x,1.-u.y),0.).b;vec2 k=(u-vec2(.52,.55))*.16*mblur*(1.-f);vec3 s=vec3(0);float w=0.;for(int i=0;i<24;i++){vec2 v=u-k*(float(i)+hash(q*900.)-.5)/24.;float g=1.-textureLod(t8,vec2(v.x,1.-v.y),0.).b*(1.-f);s+=tap(v,0.)*g;w+=g;}return s/max(w,.01);}
 if(ca>0.){vec2 k=(u-.5)*.014*ca;return vec3(tap(u+k,0.).r,tap(u,0.).g,tap(u-k,0.).b);}
 return tap(u,0.);}
void main(){vec2 u=view.xy+(q-.5)*view.zw;vec3 c=look(u);
 if(bloom>0.){vec3 s=vec3(0);for(int i=0;i<36;i++){float f=float(i)+.5,r=f/36.;r=r*r*.19;vec2 v=u+r*vec2(cos(f*2.4),sin(f*2.4)*1.6);s+=max(tap(v,3.+r*14.)-.9,0.)*(1.-f/40.);}c+=s/18.*bloom*.62;}
 c*=1.0*expo;
 if(tone>.5){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);}
 c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float y=dot(c,vec3(.3,.59,.11));vec3 k=mix(vec3(y),c,1.12);k=k*k*(3.-2.*k)*.45+k*.55;k+=vec3(-.028,.006,.022)*(1.-y)*(1.-y)+vec3(.035,.014,-.03)*y;c=mix(c,k,grade);
 vec2 e=q-.5;c*=1.-vig*smoothstep(.12,.62,dot(e,e)*1.25)*1.1;
 c+=(hash(q*vec2(913.,571.)+3.)-.5)*.14*grain*(1.-y*.6);
 o=vec4(c,1);}`;

  let gl, A, B, tex = [], fbo, ft, cv;
  const prog = (f) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, f]]) {
      const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) };
  };
  const setup = async () => {
    cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
    if (!gl) throw Error('no webgl2');
    A = prog(LIT); B = prog(POST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const wrap = () => { for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); };
    const im = await Promise.all(window.LAYERS.map(s => new Promise((y, n) => { const i = new Image(); i.onload = () => y(i); i.onerror = n; i.src = s; })));
    im.forEach((i, k) => { tex[k] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex[k]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); wrap(); });
    ft = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ft); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); wrap();
    fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft, 0);
  };
  const bind = (P, n, unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u(n), unit); };
  // view = [centre x, centre y, width] of the part to show, 0..1 with y from the bottom
  const draw = (state, w, h, view = [.5, .5, 1]) => {
    const s = { ...BASE, ...state };
    if (gl.isContextLost()) return null;
    gl.useProgram(A.p); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, W, H);
    KEYS.forEach(k => gl.uniform1f(A.u(k), s[k])); tex.forEach((t, i) => bind(A, 't' + i, i, t)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft); gl.generateMipmap(gl.TEXTURE_2D);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.useProgram(B.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);
    KEYS.forEach(k => gl.uniform1f(B.u(k), s[k])); bind(B, 'a', 0, ft); bind(B, 't5', 1, tex[5]); bind(B, 't8', 2, tex[8]);
    let vw = view[2], vh = vw * (h / w) * 1.6; if (vh > 1) { vw /= vh; vh = 1; }
    const cx = Math.min(Math.max(view[0], vw / 2), 1 - vw / 2), cy = Math.min(Math.max(view[1], vh / 2), 1 - vh / 2);
    gl.uniform4f(B.u('view'), cx, cy, vw, vh); gl.drawArrays(gl.TRIANGLES, 0, 3);
    cv.rect = [cx, cy, vw, vh]; return cv;
  };
  return { ready: null, start() { return this.ready ??= setup(); }, draw };
})();
