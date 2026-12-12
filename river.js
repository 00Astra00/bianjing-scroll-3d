import {T,PI,rand,V,sin,cos,pow,texture} from './craft.js'
import {environment,weather} from './weather.js'
import {lens} from './lens.js'
export function river(scene,renderer,cam){
 scene.fog=new T.FogExp2(0xe6e7df,.0101)
 scene.background=new T.Color(0xffefd6)
 const hemi=new T.HemisphereLight(0xe5f0ff,0xd2c1b0,1.92)
 const sun=new T.DirectionalLight(0xffefd8,2.66)
 sun.position.set(-115,111,138)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-68,right:68,top:68,bottom:-68,near:1,far:358})
 const size=Math.min(matchMedia('(pointer:coarse)').matches?2048:4096,renderer.capabilities.maxTextureSize)
 sun.shadow.mapSize.set(size,size);sun.shadow.normalBias=.016;sun.shadow.bias=-.00018;sun.shadow.radius=2
 scene.add(sun,sun.target,hemi)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 const noise=texture(512,512,(c,w,h)=>{
  const p=c.createImageData(w,h)
  for(let i=0;i<w*h;i++)p.data.set([rand(0,256),rand(0,256),rand(0,256),255],i*4)
  c.putImageData(p,0,0)
 })
 noise.colorSpace=T.NoColorSpace
 const sky=new T.Mesh(new T.SphereGeometry(345,48,32),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{noise:{value:noise},tint:weather.tint,dusk:weather.dusk,cloud:weather.cloud,clock:weather.clock},
  vertexShader:`varying vec3 d;
  void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D noise;
  uniform vec3 tint;
  uniform float dusk,cloud,clock;
  varying vec3 d;
  float n(vec2 p){return texture2D(noise,p/512.).r;}
  void main(){
   vec3 v=normalize(d);
   float y=max(v.y,0.);
   vec3 col=mix(vec3(.99,.951,.907),vec3(.404,.581,.73),1.-exp(-3.65*y));
   vec2 p=v.xz/(y+.11)*4.15+vec2(clock*.026,0.);
   p+=.138*vec2(n(p*5.),n(p*4.+4.));
   float clouds=n(p)*.48+n(p*2.)*.24+n(p*4.)*.15+n(p*8.)*.08+n(p*17.)*.05;
   vec3 cloudLight=mix(vec3(.769,.773,.811),vec3(1.,.95,.881),smoothstep(.39,.66,clouds));
   col=mix(col,cloudLight,smoothstep(.545,.747,clouds)*smoothstep(.025,.2,y)*.87);
   float glow=distance(v,normalize(vec3(-.84,.75,1.)));
   col*=mix(vec3(1.),vec3(.24,.38,.61),dusk*smoothstep(.02,.7,y));
   col=mix(col,vec3(.9,.94,.98)-.28*y+.12*(clouds-.5),cloud);
   vec3 rgb=pow(col,vec3(2.2))*tint;
   rgb+=mix(vec3(1.,.61,.23),vec3(.85,.89,1.),dusk)*(1.-cloud)*
    (.25*exp(-glow*8.)+.92*(1.-smoothstep(.024,.027,glow)));
   gl_FragColor=vec4(rgb,1.);
   #include <colorspace_fragment>
  }`
 }))
 sky.renderOrder=-2;scene.add(sky)
 for(let k=0;k<3;k++){
  const points=[],cols=[],idx=[],tint=new T.Color([0xb1c4b7,0x95afa4,0x839d91][k])
  let f=0
  for(let i=0;i<=900;i++){
   const a=2*PI*i/900,r=258-k*29
   f=f*.79+rand(-.008,.008)
   const ht=r*(.115-.034*k+.032*sin(a*13+k*3)+.023*sin(a*21+k)+.011*cos(a*48)+f)*(.23+.77*Math.abs(cos(a)))
   points.push(r*cos(a),ht,r*sin(a),r*cos(a),-1,r*sin(a))
   cols.push(...tint.clone().lerp(new T.Color(0xe4e3da),.61).toArray(),...new T.Color(0xe5e4da).toArray())
   if(i)idx.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setIndex(idx)
  const mountain=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
  mountain.color=weather.tint.value
  scene.add(new T.Mesh(geo,mountain))
 }
 const mirror=new T.PerspectiveCamera(),ref=new T.WebGLRenderTarget(768,448,{depthBuffer:true}),vp=new T.Matrix4()
 const water=new T.Mesh(new T.PlaneGeometry(32.5,310),new T.ShaderMaterial({
  uniforms:{reflection:{value:ref.texture},noise:{value:noise},time:{value:0},wakeZ:{value:0},vp:{value:vp},tint:weather.tint,rain:weather.rain},
  vertexShader:`varying vec3 pos;
  void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`varying vec3 pos;
  uniform sampler2D reflection,noise;
  uniform float time,wakeZ;
  uniform vec3 tint;
  uniform float rain;
  uniform mat4 vp;
  void main(){
   vec2 p=pos.xz;
   float t=time;
   vec2 wave=texture2D(noise,(p*vec2(.97,4.8)+vec2(t,t*1.8))/512.).rg-.5;
   wave+=.46*(texture2D(noise,(p*vec2(3.,12.)+vec2(-t,t*3.))/512.).gr-.5);
   wave+=.38*(texture2D(noise,(p*vec2(8.,31.)-vec2(t*2.,t*5.))/512.).rg-.5);
   wave+=.22*(texture2D(noise,(p*vec2(24.,53.)+vec2(t*3.,t*6.))/512.).gr-.5);
   float trail=wakeZ+4.-p.y;
   float line=abs(p.x-1.)-.68-trail*.21;
   float wake=smoothstep(0.,1.7,trail)*(1.-smoothstep(4.,17.,trail))*exp(-3.*abs(line));
   wave.y+=.23*wake*sin(line*18.+t*3.);
   vec4 proj=vp*vec4(pos,1.);
   vec2 uv=proj.xy/proj.w*.5+.5;
   uv+=wave*vec2(.016,.078);
   vec3 reflected=texture2D(reflection,clamp(uv,.001,.999)).rgb;
   vec3 eye=normalize(cameraPosition-pos);
   float fresnel=.24+.5*pow(1.-abs(eye.y),3.);
   float ao=smoothstep(0.,2.,16.-abs(p.x))*(.56+.44*smoothstep(1.,7.,abs(p.y+1.)));
   vec3 base=vec3(.086,.165,.137)*(.83+.67*wave.x+.46*wave.y);
   vec3 color=mix(base*tint,reflected,fresnel)*(.29+.71*ao);
   float spec=pow(max(0.,dot(normalize(eye+normalize(vec3(-.82,.76,1.))),normalize(vec3(wave.x*.38,1.,wave.y*.72)))),130.);
   vec2 drop=p*2.2;
   float phase=fract(t*1.67+texture2D(noise,floor(drop)/512.).r);
   float ring=abs(length(fract(drop)-.5)-phase*.43);
   color+=tint*(vec3(1.,.88,.54)*spec*1.55+smoothstep(.42,.83,wave.y)*.28*ao+
    wake*(.12+.17*wave.x)+rain*(1.-smoothstep(.01,.05,ring))*(1.-phase)*.28);
   color=mix(color,vec3(.78,.8,.76)*tint,smoothstep(42.,131.,length(cameraPosition-pos)));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`
 }))
 water.rotation.x=-PI/2;scene.add(water)
 const dir=V(),target=V(),skyLight=environment(scene,sun,hemi,cam),output=lens(renderer,scene,cam)
 const frustum=new T.Frustum(),clip=new T.Matrix4(),surface=new T.Box3(V(-16.25,-.02,-155),V(16.25,.02,155))
 let visible=false
 return function draw(t,wakeZ,refresh,dt,shelter){
  skyLight(t,dt,shelter)
  if(Math.abs(cam.position.x-sun.target.position.x)>36){
   const x=Math.round(cam.position.x/44)*44
   sun.target.position.x=x;sun.position.x=x-115
   renderer.shadowMap.needsUpdate=true
  }
  sky.position.copy(cam.position)
  water.material.uniforms.wakeZ.value=wakeZ
  water.material.uniforms.time.value=t
  cam.updateMatrixWorld()
  const inView=frustum.setFromProjectionMatrix(clip.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)).intersectsBox(surface)
  if(inView&&(refresh||!visible)){
   mirror.position.copy(cam.position);mirror.position.y*=-1
   cam.getWorldDirection(dir);dir.y*=-1
   mirror.up.set(0,-1,0);mirror.lookAt(target.copy(mirror.position).add(dir))
   mirror.projectionMatrix.copy(cam.projectionMatrix)
   mirror.updateMatrixWorld();vp.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   water.visible=false;renderer.setRenderTarget(ref);renderer.render(scene,mirror);renderer.setRenderTarget(null);water.visible=true
  }
  visible=inView
  output()
 }
}
