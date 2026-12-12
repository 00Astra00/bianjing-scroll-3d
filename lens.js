import {T,min,max} from './craft.js'
const $=id=>document.getElementById(id)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let capture=false,blend=0,lastMode,from,transition=1
export const photo={ink:false,fov:52,active:false}
$('inkMode').onclick=()=>{
 photo.ink=!photo.ink
 $('inkMode').setAttribute('aria-pressed',photo.ink)
}
$('save').onclick=()=>capture=true
$('zoom').oninput=()=>photo.fov=Number($('zoom').value)
export function compose(cam,dt){
 const mode=document.body.dataset.mode
 const enter=mode==='map',drawing=enter||photo.active&&photo.ink||document.body.hasAttribute('data-finale')
 if(lastMode!==mode){
  if(!reduced&&((lastMode==='walk'&&enter)||(lastMode==='map'&&mode==='walk'))){
   transition=0
  }else transition=1
  lastMode=mode
 }
 if(transition<1){
  transition=min(1,transition+dt*1.27)
  const k=transition*transition*(3-2*transition)
  cam.position.lerp(from.position,1-k)
  cam.position.y+=Math.sin(k*Math.PI)*6
  cam.quaternion.slerp(from.quaternion,1-k)
  cam.fov+=(from.fov-cam.fov)*(1-k)
  cam.updateProjectionMatrix()
 }else{
  from??=new T.PerspectiveCamera()
  from.position.copy(cam.position);from.quaternion.copy(cam.quaternion);from.fov=cam.fov
 }
 blend=transition===1?Number(drawing):min(1,max(0,blend+(drawing?1:-1)*dt*1.5))
}
export function lens(renderer,scene,cam){
 const rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:2})
 rt.texture.colorSpace=T.SRGBColorSpace
 const contact=!matchMedia('(pointer:coarse)').matches
 const pixel=new T.Vector2(),size=new T.Vector2()
 const sheet=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const shader=new T.ShaderMaterial({
  uniforms:{picture:{value:rt.texture},depthMap:{value:rt.depthTexture},pixel:{value:pixel},ink:{value:0},blur:{value:0},clip:{value:new T.Vector2(cam.near,cam.far)}},
  vertexShader:`varying vec2 v;
   void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 v;
   uniform sampler2D picture,depthMap;
   uniform float ink,blur;
   uniform vec2 pixel,clip;
   float noise(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   vec3 paint(vec2 p){return texture2D(picture,p).rgb;}
   float distanceAt(vec2 p){
    float d=texture2D(depthMap,p).r;
    return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
   }
   float slope(vec2 p,float z,float span){
    float h=z-distanceAt(p);
    return h*inversesqrt(h*h+span*span)*(1.-smoothstep(.23,1.5,abs(h)));
   }
   float contact(vec2 p,float grain){
    float z=distanceAt(p);
    if(z>65.)return 1.;
    float occlusion=0.;
    for(int i=0;i<6;i++){
     float angle=2.4*float(i)+grain*.81;
     float span=(float(i)+1.)*min(.074,.012*z);
     vec2 offset=pixel*vec2(cos(angle),sin(angle))*span/(pixel.y*z);
     occlusion+=max(0.,slope(p+offset,z,span)+slope(p-offset,z,span)-.085);
    }
    return 1.-min(.54,.135*occlusion)*(1.-smoothstep(25.,65.,z));
   }
   float light(vec3 c){return dot(c,vec3(.29,.6,.11));}
   void main(){
    vec2 p=v;
    float grain=noise(floor(gl_FragCoord.xy))-.5;
    p+=ink*pixel*grain*.65;
    vec3 c=paint(p);
    if(blur>.0){
     float focus=texture2D(depthMap,vec2(.5)).x;
     float diff=abs(texture2D(depthMap,p).x-focus);
     float radius=blur*smoothstep(.00022,.003,diff);
     for(int i=1;i<=16;i++){
      float a=float(i)*2.39996;
      c+=paint(p+pixel*vec2(cos(a),sin(a))*sqrt(float(i))*(radius*.25));
     }
     c/=17.;
    }
    c*=contact(p,grain);
    c=sRGBTransferOETF(vec4(c,1.)).rgb;
    c+=.011*grain+.058*c*(1.-c)*(2.*c-1.);
    if(ink>.0){
     vec2 r=pixel*1.1;
     vec3 e=sqrt(paint(p+vec2(r.x,0.))),w=sqrt(paint(p-vec2(r.x,0.)));
     vec3 n=sqrt(paint(p+vec2(0.,r.y))),s=sqrt(paint(p-vec2(0.,r.y)));
     float edge=length(vec2(light(e-w),light(n-s)));
     vec3 wash=(c*4.+e+w+n+s)/8.;
     float y=light(wash);
     vec3 silk=vec3(.941,.865,.707);
     vec3 pigment=mix(vec3(.25,.203,.152),silk,smoothstep(.015,.89,y));
     pigment+=.58*(wash-y);
     pigment=mix(pigment,vec3(.182,.126,.087),smoothstep(.06,.46,edge)*.72);
     float weave=sin(gl_FragCoord.y*2.7)+sin(gl_FragCoord.x*2.7);
     pigment+=.041*grain+.006*weave-.17*dot(p-.5,p-.5);
     c=mix(c,pigment,ink);
    }
    gl_FragColor=vec4(c,1.);
   }`
 })
 sheet.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 return ()=>{
  const blur=photo.active?Number($('depth').value):0
  if(contact||blend||blur){
   renderer.getDrawingBufferSize(size)
   rt.setSize(size.x,size.y)
   pixel.set(1/size.x,1/size.y)
   shader.uniforms.ink.value=blend;shader.uniforms.blur.value=blur
   renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null)
   renderer.render(sheet,ortho)
  }else renderer.render(scene,cam)
  if(capture){
   capture=false
   renderer.domElement.toBlob(blob=>{
    const a=document.createElement('a')
    a.download='汴京入画-'+Date.now()+'.png'
    a.href=URL.createObjectURL(blob);a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   })
  }
 }
}
