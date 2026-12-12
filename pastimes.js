import {T,V,PI,sin,cos,begin,finish,box,pole,ball,patch,local,wood,basic} from './craft.js'
import {ground,lantern,flag} from './town.js'
const oak=0x825534,dark=0x493229,tan=0xd5af67,jade=0x668878,red=0xab3725
function pier(){
 local(13.65,ground,-21.95,0,()=>{
  for(let i=-7;i<=7;i++)box(.344*i,-.092,0,.34,.184,3.2,i%3?oak:0x95633c,wood)
  for(const s of [-1,1]){
   box(0,-.23,s*1.26,5.44,.24,.18,dark,wood)
   for(const x of [-2.36,0,2.36]){
    pole([x,-2.54,1.42*s],[x,.49,s*1.42],.109,dark)
    for(let j=0;j<4;j++)pole([x,.19+j*.05,s*1.42],[x,.23+j*.05,s*1.42],.12,tan)
   }
   pole([-2.36,.29,1.42*s],[2.36,.29,1.42*s],.033,tan)
  }
  pole([2.2,0,-1.36],[2.2,3.1,-1.36],.06,dark,true)
  flag(2.22,2.87,-1.36,'垂钓',red,.6)
  box(-.55,.31,0,.6,.122,1.22,oak,wood)
  for(const s of [-1,1])box(-.55,.14,.5*s,.52,.28,.073,dark,wood)
  for(const x of [-1.62,.47]){
   pole([x,0,-.83],[x,.48,-.83],.26,oak)
   for(let i=0;i<7;i++)pole([x,.046+i*.07,-.83],[x,.064+i*.07,-.83],.267,tan)
   pole([x,.476,-.83],[x,.485,-.83],.214,dark)
  }
 })
}
function studio(){
 local(-54.27,ground+8,1.84,-PI/2,()=>{
  box(0,.89,0,2.72,.106,1.27,oak,wood)
  box(0,.793,0,2.54,.09,1.13,dark,wood)
  for(const s of [-1,1]){
   for(const a of [-1,1])box(s*1.14,.41,a*.476,.114,.82,.114,dark,wood)
   box(s*1.14,.21,0,.072,.083,.95,oak,wood)
   pole([.72*s,.984,-.457],[.72*s,.984,.457],.051,0xd0b57c)
   for(const a of [-1,1])pole([.72*s,.984,.435*a],[.72*s,.984,.518*a],.024,dark)
  }
  box(0,.956,0,1.455,.021,.85,0xdbc496)
  const map=new T.Texture(document.getElementById('scroll'))
  map.colorSpace=T.SRGBColorSpace
  if(map.image.naturalWidth)map.needsUpdate=true
  else map.image.addEventListener('load',()=>map.needsUpdate=true)
  patch(new T.MeshLambertMaterial({map,side:T.DoubleSide}),0xffffff,
   [[-.68,.972,.364],[.68,.972,.364],[.68,.972,-.364],[-.68,.972,-.364]],[.456,0,.545,0,.545,1,.456,1])
  box(1,.977,.16,.32,.067,.26,0x33322a)
  ball(1,1.003,.16,.118,.022,.093,0x161917)
  pole([1,.95,-.24],[1,1.19,-.24],.117,jade)
  for(let i=-1;i<=1;i++){
   pole([1,.98,-.24],[1+i*.16,1.52+i*.06,-.18],.017,tan)
   pole([1+i*.16,1.52+i*.06,-.18],[1+i*.16,1.63+i*.06,-.18],.017,dark)
  }
  pole([-.43,1.016,.47],[.12,.987,.423],.019,tan)
  pole([.11,.987,.423],[.21,.984,.42],.018,dark)
  lantern(-1.16,1.39,-.246)
 })
}
export function pastimes(scene){
 begin();pier();studio();finish(scene)
 begin()
 box(0,.071,0,.135,.143,.135,red)
 ball(0,.17,0,.068,.04,.068,jade)
 const stamp=finish(scene,false)
 begin()
 const skin=0xc78d64
 pole([-.13,.21,.29],[-.71,.035,1.12],.179,0x365866)
 pole([-.128,.211,.287],[-.182,.198,.356],.184,0x9d7541)
 pole([-.083,.213,.225],[-.14,.209,.301],.125,0xeadcb4)
 pole([-.012,.211,.065],[-.097,.214,.258],.067,skin)
 ball(-.002,.235,.063,.102,.063,.105,skin)
 for(let i=0;i<4;i++){
  const x=.069-.041*i
  pole([x,.248,.018],[x,.202,-.069],.022,skin)
  pole([x,.206,-.066],[x,.151,-.068],.021,skin)
 }
 pole([-.071,.222,.101],[-.09,.155,.042],.027,skin)
 const hand=finish(scene,false)
 begin()
 box(0,0,0,.121,.002,.121,red)
 for(const a of [-1,1]){
  box(.041*a,.002,0,.006,.002,.092,tan)
  box(0,.002,.041*a,.092,.002,.006,tan)
  box(.015*a,.002,.009*a,.007,.002,.05,tan)
 }
 const mark=finish(scene,false)
 mark.position.set(-54.53,ground+8.974,2.373)
 const tackle=new T.Group()
 scene.add(tackle)
 begin()
 for(let i=0;i<9;i++){
  const a=i*.455
  pole([0,0,-a],[0,0,-a-.456],.034-i*.003,0xbe934b)
  pole([0,0,-a],[0,0,-a-.045],.037-i*.003,dark)
 }
 const rod=finish(tackle,false)
 rod.position.set(11.93,3.085,-22.28);rod.rotation.order='YXZ';rod.rotation.y=2.03
 begin()
 ball(0,.033,0,.077,.109,.077,0xfabd39)
 pole([0,0,0],[0,.36,0],.029,0xc62c18)
 pole([0,.17,0],[0,.249,0],.032,0xfcebd4)
 const float=finish(tackle,false)
 const line=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xeadbbe,transparent:true,opacity:.74}))
 line.frustumCulled=false;tackle.add(line)
 const ring=new T.Mesh(new T.RingGeometry(.96,1,56),new T.MeshBasicMaterial({color:0xffefd1,transparent:true,side:T.DoubleSide,depthWrite:false}))
 ring.rotation.x=-PI/2;tackle.add(ring)
 begin()
 ball(0,-.28,0,.093,.294,.157,0x9aa488)
 ball(-.023,-.142,0,.091,.15,.124,0x798979)
 for(const a of [-1,1]){
  ball(-.014,-.116,a*.115,.026,.027,.019,0xf7d49b)
  ball(-.017,-.115,a*.132,.015,.018,.009,0x25221a)
  patch(basic,0xa65634,[[0,-.47,0],[.021,-.68,a*.169],[0,-.649,0],[0,-.56,0]])
  ball(.065,-.33,a*.097,.042,.097,.051,0xb27745,true,.76)
 }
 const fish=finish(tackle,false),tip=V()
 return (f,time)=>{
  const reach=T.MathUtils.smoothstep(time,.52,1.65)-T.MathUtils.smoothstep(time,2,2.65)
  stamp.position.set(-54.7+.17*reach,ground+8.944+.033*reach+.316*sin(PI*reach),2.75-.377*reach)
  const grip=T.MathUtils.smoothstep(time,0,.52)-T.MathUtils.smoothstep(time,2.65,3)
  hand.visible=grip>0
  hand.position.copy(stamp.position).add(V(-.26,.29,1.26).multiplyScalar(1-grip))
  mark.visible=time>1.65
  tackle.visible=!!f
  if(!f)return
  const t=f.t,bite=f.stage==='bite',up=f.stage==='caught'
  const lift=up?T.MathUtils.smoothstep(t,0,1.13):0
  rod.rotation.x=-.124+sin(t*2.6)*.008+.34*Math.max(0,1-t*2.6)*(up?0:1)+lift*.71
  tip.set(0,0,-4.095).applyQuaternion(rod.quaternion).add(rod.position)
  const drift=sin(2.47*t)
  float.position.set(7.65+.035*drift,.03*drift-(bite ? .28 : 0),-19.51+.05*cos(3*t))
  float.position.lerp(V(10.53,3.09,-20.81),lift)
  fish.visible=up
  fish.position.copy(float.position);fish.rotation.x=.25*sin(t*14);fish.rotation.y=sin(t*8)*.39
  float.visible=!up
  const vertices=line.geometry.attributes.position
  vertices.setXYZ(0,tip.x,tip.y,tip.z);vertices.setXYZ(1,float.position.x,float.position.y+(up?0:.333),float.position.z)
  vertices.needsUpdate=true
  const u=(t*(bite?2:.85))%1
  ring.position.set(7.65,.034,-19.51)
  ring.material.opacity=up?0:(1-u)*(bite ? .94 : .54)
  ring.scale.setScalar(.12+u*(bite?1.51:.81))
 }
}
