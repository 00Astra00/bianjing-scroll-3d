import {T,begin,finish,box,pole,ball,shadow,sin,cos,PI,wood} from './craft.js'
import {ground,blocks} from './town.js'
import {occupied} from './controls.js'

export function oxCart(scene){
 const brown=0x764732,hide=0x593a29,horn=0xd6b994,hoof=0x30221c,rope=0xb18c55
 const cart=new T.Group()
 scene.add(cart)
 begin()
 shadow(0,0,0,1.35,1.7);shadow(0,0,2.32,1.04,1.58)
 box(0,.78,0,1.34,.16,2.02,hide,wood)
 pole([-.96,.661,0],[.96,.661,0],.098,hoof)
 for(const s of [-1,1]){
  for(let i=0;i<4;i++)box(.647*s,.942+i*.154,0,.086,.135,2.12,brown,wood)
  for(const a of [-1,1])box(.66*s,1.11,a*.97,.126,.798,.119,hide,wood)
  pole([.53*s,.68,-.76],[.53*s,1.32,2.93],.058,brown,true)
  for(let j=0;j<3;j++){
   box(.305*s,1.194,j*.62-.62,.575,.681,.577,rope,wood)
   for(const k of [-1,1])box(.305*s+k*.159,1.195,j*.62-.62,.036,.698,.586,hide)
  }
  ball(.236*s,1.691,-.014,.294,.242,.83,0xd1b485)
 }
 // Shoulder yoke, leather straps and the two shafts move with the cart.
 ball(0,1.035,2.32,.367,.429,.864,brown)
 ball(0,1.028,1.86,.392,.424,.453,brown)
 ball(0,1.169,2.78,.362,.427,.472,brown)
 pole([-.674,1.536,2.777],[.674,1.536,2.777],.066,hide)
 for(const s of [-1,1]){
  pole([s*.53,1.307,2.92],[s*.54,1.569,2.773],.041,rope)
  pole([s*.304,1.53,2.777],[s*.277,.917,2.963],.043,hoof)
 }
 pole([0,1.26,1.499],[.11,.662,1.371],.028,hide)
 ball(.118,.572,1.376,.052,.142,.064,hoof)
 finish(cart,false)
 begin()
 ball(0,-.073,.19,.204,.263,.266,brown)
 ball(0,-.243,.335,.181,.158,.203,hide)
 ball(0,-.322,.47,.184,.11,.135,0xb38465)
 for(const s of [-1,1]){
  ball(.154*s,-.059,.331,.036,.039,.038,hoof)
  ball(.074*s,-.303,.584,.023,.017,.017,hoof)
  ball(.226*s,.017,.119,.15,.052,.07,brown,false,.28*s)
  pole([.121*s,.089,.191],[.314*s,.186,.128],.056,horn)
  pole([.314*s,.186,.128],[.388*s,.313,.048],.03,horn)
  pole([.158*s,-.261,.393],[.201*s,.003,.181],.017,hoof)
 }
 pole([-.165,-.219,.49],[.165,-.219,.49],.019,hoof)
 const head=finish(cart,false)
 const legs=[],wheels=[]
 for(const s of [-1,1]){
  begin()
  const point=a=>[0,.625*cos(a),.625*sin(a)]
  for(let i=0;i<24;i++){
   const p=point(i*PI/12)
   pole(p,point((i+1)*PI/12),.055,hoof)
   if(i%2===0)pole([0,0,0],p,.035,brown,true)
  }
  pole([-.135,0,0],[.135,0,0],.14,hide)
  const wheel=finish(cart,false);wheel.position.set(s*.826,.66,0);wheels.push(wheel)
  for(const end of [-1,1]){
   begin()
   ball(0,-.12,0,.133,.241,.148,brown)
   pole([0,-.2,0],[0,-.457,.059*end],.084,brown)
   pole([0,-.457,.059*end],[0,-.813,0],.061,hide)
   ball(0,-.824,.034,.08,.074,.102,hoof)
   const leg=finish(cart,false)
   leg.position.set(s*.228,.897,2.32+end*.444);legs.push(leg)
  }
 }
 let travel=36,last=0
 const bounds=[]
 blocks.push(bounds)
 return t=>{
  // Reserve clearance for the yoke and stop before reaching a pedestrian.
  const r=1.04,l=94,half=l+PI*r,dist=travel+1.18*(t-last)
  last=t
  const dir=dist%(2*half)<half?1:-1,u=dist%half,a=Math.max(0,u-l)/r
  const x=21.58-dir*r*cos(a),z=dir*(Math.min(u,l)-l/2+r*sin(a))
  const cx=x+dir*1.84*sin(a),cz=z+dir*1.84*cos(a)
  const w=1.12+3.12*Math.abs(sin(a)),d=1.12+2.27*Math.abs(cos(a))
  const next=[cx-w,cx+w,cz-d,cz+d]
  if(occupied(next))return
  travel=dist
  for(let i=0;i<4;i++)bounds[i]=next[i]
  cart.position.set(x,ground,z)
  cart.rotation.y=a+(dir>0?0:PI)
  head.position.set(0,1.253+.043*sin(dist*7.6),3.048)
  head.rotation.x=.084*sin(dist*3.8)
  wheels.forEach(w=>w.rotation.x=dist/.666)
  legs.forEach((leg,i)=>{
   const angle=dist*3.8+[0,1.82,PI,PI+1.82][i]
   leg.rotation.x=.341*sin(angle)
   leg.position.y=.897+.066*Math.max(0,-cos(angle))
  })
 }
}

