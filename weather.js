import {T,V,rand} from './craft.js'
import {lamp,pane} from './town.js'
const $=id=>document.getElementById(id)
const labels=['晴','阴','薄雾','小雨','雨霁']
const hours=[6,12,18,22]
let hour=9,kind=0,age=0
export function skyTime(){return {hour,kind}}
export function setSky(time){
 hour=time.hour;kind=time.kind;age=0;readout()
}
export const weather={tint:{value:new T.Color()},dusk:{value:0},cloud:{value:0},rain:{value:0},clock:{value:0}}
function readout(){
 const stamp=String(Math.floor(hour)).padStart(2,'0')+'∶'+String(Math.floor(hour%1*60)).padStart(2,'0')
 if($('time').textContent!==stamp)$('time').textContent=stamp
 $('climate').textContent=labels[kind]
}
$('time').onclick=()=>{hour=hours.find(h=>h>hour)??6;readout()}
$('climate').onclick=()=>{kind=(kind+1)%labels.length;age=0;readout()}
export function environment(scene,sun,hemi,cam){
 const {tint,dusk,cloud,rain,clock}=weather
 const day=new T.Color(0xffe7cd),evening=new T.Color(0xff9450),night=new T.Color(0x779ace)
 const white=new T.Color(),amber=new T.Color(0xffbd86),blue=new T.Color(0x486185),grey=new T.Color(0xbacbd3)
 const sky=new T.Color(0xd2e3ff),mist=new T.Color(0xe8e2d9)
 const smooth=T.MathUtils.smoothstep
 const lines=[],offsets=[]
 for(let i=0;i<2400;i++){
  const x=rand(-15,15),y=rand(0,16),z=rand(-15,15)
  lines.push(x,y,z,x+.027,y-.27,z+.017)
  offsets.push(y,y)
 }
 const drops=new T.BufferGeometry()
 drops.setAttribute('position',new T.Float32BufferAttribute(lines,3))
 drops.setAttribute('startY',new T.Float32BufferAttribute(offsets,1))
 const shower=new T.LineSegments(drops,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{clock,rain},
  vertexShader:`attribute float startY;uniform float clock;varying float fade;
   void main(){
    vec3 p=position;
    p.y+=mod(startY-clock*11.,16.)-startY;
    p.x-=p.y*.1;
    p.xz+=floor(cameraPosition.xz/10.+.5)*10.;
    p.y+=max(0.,cameraPosition.y-9.);
    vec4 mv=viewMatrix*vec4(p,1.);
    fade=smoothstep(.7,2.,-mv.z)*(1.-smoothstep(7.,16.,-mv.z));
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`uniform float rain;varying float fade;
   void main(){gl_FragColor=vec4(.82,.88,.93,.41*rain*fade);}`
 }))
 shower.frustumCulled=false;scene.add(shower)
 lamp.emissive.setHex(0xff7f24);pane.emissive.setHex(0xffa04e)
 const spots=new T.BufferGeometry()
 const halos=new T.Points(spots,new T.ShaderMaterial({
  uniforms:{dusk},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`varying float fade;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    fade=1.-smoothstep(34.,95.,-v.z);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp(2200./max(1.,-v.z),2.,350.);
    gl_Position.z-=.65*projectionMatrix[3].z/v.z;
   }`,
  fragmentShader:`varying float fade;uniform float dusk;
   void main(){float w=max(0.,1.-length(gl_PointCoord-.5)*2.);
    gl_FragColor=vec4(1.,.47,.12,fade*dusk*w*w*w*.55);}`
 }))
 scene.add(halos)
 function findLamps(){
  const points=[],m=new T.Matrix4(),p=V()
  scene.updateMatrixWorld()
  scene.traverse(obj=>{
   if(obj.material!==lamp)return
   for(let j=0;j<obj.count;j++){
    obj.getMatrixAt(j,m);p.setFromMatrixPosition(m.premultiply(obj.matrixWorld))
    points.push(p.x,p.y,p.z)
   }
  })
  spots.setAttribute('position',new T.Float32BufferAttribute(points,3))
 }
 return (t,dt,shelter)=>{
  if(!spots.attributes.position)findLamps()
  if(['walk','map'].includes(document.body.dataset.mode)){
   hour=(hour+dt/30)%24
   age+=dt
   if(age>92){kind=(kind+1+Math.floor(Math.random()*4))%5;age=0;readout()}
  }
  clock.value=t
  if(Math.floor(hour*60)!==Math.floor((hour-dt/30)*60))readout()
  const sunTime=Math.abs(hour-12),k=1-Math.exp(-2.6*dt)
  const gold=smooth(sunTime,3,6)*(1-smooth(sunTime,6,7.7))
  dusk.value+=(smooth(sunTime,5.64,7.62)-dusk.value)*k
  const dark=dusk.value
  cloud.value+=([0,.86,.71,.96,.31][kind]-cloud.value)*k
  rain.value+=((kind===3?1:0)-rain.value)*k
  const over=cloud.value
  tint.value.copy(white).lerp(amber,gold).lerp(grey,over*.8).lerp(blue,dark)
  sun.color.copy(day).lerp(evening,gold).lerp(night,dark)
  sun.intensity=(4.28-gold*1.63-dark*3.65)*(1-over*.89)
  hemi.color.copy(sky).lerp(amber,gold*.49).lerp(night,dark*.87)
  hemi.intensity=1.76-dark*.96-gold*.21-over*.18
  scene.fog.color.copy(mist).multiply(tint.value)
  scene.fog.density+=([.0096,.014,.04,.022,.014][kind]-scene.fog.density)*k
  lamp.emissiveIntensity=(dark+.14*over+.18*gold)*(1.2+.05*Math.sin(t*3.7))
  pane.emissiveIntensity=dark*.69+gold*.14
  halos.visible=dark>.01
  shower.visible=rain.value>.01&&!shelter
 }
}
