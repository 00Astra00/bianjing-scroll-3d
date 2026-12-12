import {T,PI,sin,cos,abs,max,rand,pick,local,begin,finish,box,ball,pole,hoop,patch,shadow,wood,wall,basic,texture} from './craft.js'
import {ground,deck,stalls,block} from './town.js'
import {oxCart} from './oxcart.js'
import {weather} from './weather.js'
const oak=0x925838,dark=0x51321f,straw=0xc0975c,skin=0xd6a377,hair=0x2f2622,rope=0xcaac75
const robes=[0x4c7380,0x8d4d35,0x865549,0x354e62,0x5c736d,0xd3bb93,0xb38a53,0x6c7775,0xbcb193]
function cone(y,r1,r2,h,c,shift=0,n=10){
 const p=(i,r,Y,z)=>[r*cos(i*2*PI/n),Y,z+r*sin(i*2*PI/n)]
 for(let i=0;i<n;i++)patch(basic,c,[p(i,r1,y,0),p(i+1,r1,y,0),p(i+1,r2,y+h,shift),p(i,r2,y+h,shift)])
}
function tunic(hem,color,coat){
 const shape=[[.263,hem],[.261,hem+.033],[.22,.69],[.153,.947],[.179,1.138],[.211,1.28],[.104,1.35]]
 const point=(i,j)=>{
  const a=2*PI*i/32,[r,h]=shape[j]
  const dr=(i%2?.013:-.004)*(j<2?1:j<4?.45:.32)
  return [(r+dr)*cos(a),h+(j<2?.01*cos(5*a):0),(r+dr)*sin(a)*(j===5?.787:.882)]
 }
 for(let j=0;j<shape.length-1;j++)for(let i=0;i<32;i++){
  const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1)
  patch(wall,j?color:coat,[a,b,c,d],[i*.08,j*.3,(i+1)*.08,j*.3,(i+1)*.08,(j+1)*.3,i*.08,(j+1)*.3])
 }
 for(const s of [-1,1]){
  const seam=(x,y,z,w)=>[x*s+w,y,z]
  patch(basic,coat,[seam(.102,hem+.033,.236,0),seam(.01,.944,.153,0),seam(.01,.944,.153,.012),seam(.102,hem+.033,.236,.013)])
  const p=(u,v)=>[s*(.079-u*.102+v*.028),1.357-.237*u,.087+.108*sin(Math.min(1,u*1.79)*1.57)-.011*v+.005*s]
  for(let k=0;k<5;k++){
   const a=k*.2,b=a+.2
   patch(basic,0xefe1c6,[p(a,0),p(a,1),p(b,1),p(b,0)])
   patch(basic,coat,[p(a,1),p(a,1.57),p(b,1.57),p(b,1)])
  }
 }
 for(const j of [0,1]){
  const p=(u,v)=>[-.023+.133*u+.028*v,1.126-.14*u,.205-.069*u*u-.01*v]
  patch(basic,0xebd6b6,[p(j*.5,0),p(j*.5,1),p((j+1)*.5,1),p((j+1)*.5,0)])
 }
}
export function person(x,y,z,turn,style=0,walking=false,gesture=false){
 const color=pick(robes),coat=pick(robes)
 const stride=.072
 local(x,y,z,turn,()=>{
  shadow(0,0,0,.48,.38)
  for(const s of [-1,1]){
   if(!walking){
    pole([s*.102,.74,0],[s*.111,.078,s*stride],.082,coat)
    ball(s*.111,.069,s*stride+.055,.087,.071,.157,hair)
   }
   if(gesture&&s===1)continue
   ball(s*.195,1.19,-.01,.101,.164,.114,color,false,s*.27)
   pole([s*.197,1.2,0],[s*.282,.963,-s*stride],.101,color)
   ball(s*.268,.973,-s*stride,.114,.133,.115,color)
   pole([s*.279,.978,-s*stride],[s*.185,.976,.175-s*stride],.116,color)
   pole([s*.206,.976,.138-s*stride],[s*.19,.976,.169-s*stride],.12,coat)
   pole([s*.194,.976,.169-s*stride],[s*.184,.976,.194-s*stride],.086,0xe6d6b8)
   ball(s*.161,.988,.209-s*stride,.055,.047,.068,skin)
   ball(s*.137,1.016,.23-s*stride,.029,.024,.051,skin)
   for(let i=0;i<3;i++)ball(s*.154,.953+.018*i,.256-s*stride,.039,.014,.036,skin,true)
  }
  const hem=style===2?.181:style===1?.518:.352
  tunic(hem,color,coat)
  cone(.92,.176,.171,.078,dark)
  for(const y of [.919,.991])cone(y,.179,.178,.007,0xb2804e)
  box(.02,.96,.171,.062,.052,.016,0xd0aa5f)
  ball(-.156,.838,.132,.075,.087,.051,coat)
  pole([-.156,.858,.132],[-.134,.97,.112],.012,rope)
  pole([0,1.3,0],[0,1.46,0],.069,skin)
  ball(0,1.534,.015,.121,.164,.131,skin)
  ball(0,1.477,.043,.101,.103,.108,skin)
  ball(0,1.581,-.021,.135,.145,.145,hair)
  ball(0,1.637,.024,.126,.084,.123,hair)
  for(const s of [-1,1]){
   ball(s*.046,1.525,.137,.018,.006,.006,hair)
   ball(s*.045,1.524,.14,.007,.008,.006,0x39281b)
   box(s*.047,1.548,.135,.044,.006,.01,hair,basic,0,s*.26,s*.1)
   ball(s*.12,1.502,.008,.018,.032,.028,skin)
   ball(s*.101,1.571,.04,.025,.068,.047,hair,false,-s*.16)
  }
  ball(0,1.436,.146,.022,.006,.005,style===2?0x964f40:0x965439)
  ball(0,1.489,.141,.014,.031,.017,skin)
  if(style===0){
   for(const s of [-1,1])ball(s*.025,1.453,.149,.029,.007,.006,hair,false,-s*.23)
   ball(0,1.392,.117,.04,.039,.019,hair)
  }
  if(style===1){
   cone(1.618,.354,.023,.209,straw,0,24)
   cone(1.608,.355,.354,.012,0x775533,0,24)
   for(let k=0;k<24;k++)pole([0,1.83,0],[.354*cos(k*PI/12),1.621,.354*sin(k*PI/12)],.004,0x987143,true)
   for(const s of [-1,1])pole([s*.158,1.632,0],[0,1.367,.115],.006,dark)
  }else if(style===2){
   ball(0,1.705,-.073,.105,.095,.099,hair);box(0,1.691,-.075,.29,.025,.034,straw)
   for(let i=0;i<5;i++)ball(.106+.04*sin(i*1.257),1.687+.04*cos(i*1.257),.032,.031,.032,.033,0xc14432)
   ball(.106,1.687,.063,.023,.023,.02,0xeec575)
  }else{
   ball(0,1.666,0,.142,.103,.147,hair)
   cone(1.616,.149,.143,.042,0x242426,0,20)
   for(const s of [-1,1])pole([0,1.642,-.104],[.228*s,1.628,-.178],.018,hair,true)
  }
 })
 return color
}
function cargo(x,y,z){
 for(let i=-1;i<=1;i++){
  const h=rand(.32,.68),X=x+i*.67
  box(X,y+h/2,z,.632,h,.735,straw,wood)
  for(const s of [-1,1]){
   box(X+s*.19,y+h/2,z,.033,h+.022,.75,dark)
   box(X,y+h*.7,z+.359*s,.65,.028,.044,rope)
   box(X,y+h+.005,z+.31*s,.62,.021,.047,oak,wood)
  }
  box(X,y+h*.52,z+.374,.179,.179,.015,0xe5cda2)
  box(X,y+h*.52,z+.384,.041,.118,.013,oak)
 }
}
const matting=new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(256,256,c=>{
 c.fillStyle='#bda17b';c.fillRect(0,0,256,256)
 for(let j=0;j<32;j++)for(let k=0;k<8;k++){
  const x=k*32+j%2*16,y=j*8
  c.fillStyle=['#eddfbb','#f4dfb4','#f6e8cb','#fcedce'][(k*7+j*j+Math.floor(j/4))%4]
  c.fillRect(x,y,30,7);if(x>226)c.fillRect(0,y,14,7)
  c.fillStyle='#8869414b';c.fillRect(x,y+4,30,1)
 }
})})
function boat(length,w,sail){
 const L=length/2
 const pos=(i,s,h)=>[s*w*(.5-.29*i**4)*(.76+.24*h),-.23+.46*i**4+h*(.98+.27*i**4),i*L]
 shadow(0,.021,0,w*.91,L*1.24)
 for(let j=0;j<16;j++){
  const u=j/8-1,v=u+.125
  for(const s of [-1,1]){
   for(let k=0;k<5;k++){
    const a=pos(u,s,k/5),b=pos(v,s,k/5)
    patch(wood,[dark,0x472b1f,0x87512f,0xb37949,0x93603d][k],[a,b,pos(v,s,k/5+.2),pos(u,s,k/5+.2)])
    if(k>1){
     pole(a,b,.013,0x402717,true)
     if(j%2===0){
      const [x,y,z]=pos(u,s,k/5+.08)
      pole([x,y,z],[x+s*.081,y,z],.023,hair)
     }
    }
   }
   pole(pos(u,s,1),pos(v,s,1),.068,dark,true)
   pole(pos(u,s,.75),pos(v,s,.75),.026,straw)
   if(j%2===0){
    pole(pos(u,s,.34),pos(u,s,1.19),.056,oak,true)
    pole(pos(u,s,1.14),pos(u+.25,s,1.14),.039,0xa9774b,true)
    for(let k=0;k<3;k++)pole(pos(u,s,1.03+k*.032),pos(u,s,1.057+k*.032),.082,rope)
   }
  }
  for(let k=0;k<3;k++){
   const a=u+k/24,b=a+.04
   patch(wood,[0xb08159,0x997251,0xac7e58][(j+k)%3],[pos(a,1,.94),pos(a,-1,.94),pos(b,-1,.94),pos(b,1,.94)])
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<6;j++){
   const h=j/6
   patch(wood,j%2?0x896045:0x9a7251,[pos(s,-1,h),pos(s,1,h),pos(s,1,h+.161),pos(s,-1,h+.161)])
  }
  pole(pos(s,-1,1),pos(s,1,1),.076,dark,true)
  for(const k of [-1,1]){
   const [x,y,z]=pos(.908*s,k,1)
   pole([x,y-.11,z],[x,y+.27,z],.069,0x6e412d,true)
   pole([x-.154,y+.216,z],[x+.154,y+.216,z],.04,dark,true)
   for(let i=0;i<3;i++)hoop(x,y+.075+i*.028,z,.099,rope,true)
   pole([x,y+.122,z],pos(.64*s,k,1.15),.018,rope)
   box(k*w*.152,1.029,L*s,.097,.916,.099,dark,wood)
   for(const h of [.84,1.19,1.37])pole([k*w*.152,h,L*s],[k*w*.152,h,(L+.07)*s],.025,0xbd9257)
  }
 }
 const stop=length===10?-.07:.2
 const pt=(a,k)=>[cos(a)*w*.441,1.22+sin(a)*1.32,L*k]
 for(let j=0;j<16;j++){
  const a=j*PI/16,b=a+PI/16
  patch(matting,j%3?0xd7b179:0xc49768,[pt(a,-.61),pt(a,stop),pt(b,stop),pt(b,-.61)],[0,0,L,.0,L,.32,0,.32])
  for(let n=0;n<=5;n++){
   const k=-.61+(stop+.61)*n/5
   pole(pt(a,k),pt(b,k),.036,n%5?0x926240:dark,true)
  }
  if(j%2===0)pole(pt(a,-.63),pt(a,stop+.02),.018,rope)
 }
 for(const s of [-1,1]){
  const x=s*w*.44
  for(const k of [-.61,-.34,stop])pole([x,.65,L*k],[x,1.39,L*k],.061,oak,true)
  for(const y of [.84,1.22])pole([x,y,-.63*L],[x,y,(stop+.02)*L],.058,dark,true)
  if(length===12){
   pole([x,1.49,-.57*L],[x,1.49,.16*L],.135,0x365767)
   for(const k of [-.53,-.21,.11])pole([x,1.49,L*k],[x,1.49,L*k+.069],.146,rope)
  }
 }
 // Two framed cabin ends with a rolled reed blind above the passage.
 for(const k of [-.61,stop]){
  const z=k*L
  for(const s of [-1,1]){
   for(let i=0;i<6;i++){
    const x=w*(.172+.047*i),h=.53+1.27*Math.sqrt(1-(x/(w*.44))**2)
    box(s*x,.707+h/2,z,.045*w,h,.059,i%2?0x805132:0x97643f,wood)
   }
   box(s*w*.146,1.509,z,.081,1.58,.101,dark,wood)
   for(const y of [1.03,1.68])box(s*w*.284,y,z,w*.243,.073,.096,oak,wood)
   for(const y of [1.04,1.68])for(const d of [-1,1])
    box(s*w*.192,y,z+d*.053,.069,.069,.028,0xb49254,basic,0,0,.79)
  }
  box(0,2.24,z,.475*w,.108,.14,dark,wood)
  pole([-.155*w,2.124,z],[.155*w,2.124,z],.093,straw)
  for(const s of [-1,1])pole([s*w*.091,2.124,z],[s*w*.091+.04,2.124,z],.104,dark)
  for(let j=0;j<5;j++)box(0,2.29+.043*j,z,w*(.42-.042*j),.04,.061,0x825733,wood)
 }
 for(let j=0;j<2;j++){
  const z=L*(-.39+j*.22)
  box(0,.892,z,w*.83,.078,.315,0x845234,wood)
 }
 if(length===13||length===12){
  const mast=[0,3.32,L*.38]
  pole([0,2.64,-L*.74],mast,.097,0xaa7544,true)
  for(const s of [-1,1]){
   pole(mast,[s*w*.29,.74,L*.33],.06,oak)
   pole(mast,pos(.93,s,1.09),.023,rope)
   pole(mast,pos(-.84,s,1.09),.019,rope)
  }
  for(let i=0;i<6;i++)hoop(0,3.3,L*.37-.038*i,.124,rope)
  box(0,1.16,L*1.025,.168,1.81,.24,oak,wood,.18)
  box(0,.39,L*1.06,.124,.92,.58,dark,wood,.18)
 }
 cargo(0,.72,L*.35)
 if(length===10){
  box(.38,1.061,4.23,.72,.12,.81,oak,wood,-.32)
  for(let i=0;i<6;i++)hoop(.38,1.206+i*.026,4.21,.174+.034*(i%3),i%2?rope:0xb49054,true)
  pole([.35,1.361,4.449],pos(.93,1,1.12),.024,rope)
 }
 const end=length===10?-1:1
 person(0,.95,L*.695*end,PI*.43,1)
 pole([-.37,2.52,L*.63*end],[w*.72,-.16,L*.81*end],.043,oak)
 if(!sail)return
 person(.51,.78,-L*.69,PI*.18)
 pole([0,.63,0],[0,10.9,0],.104,oak)
 for(const k of [-1,1]){
  pole([0,10,0],[0,1.29,L*k*.91],.017,rope)
  pole([0,8.7,0],[k*w*.44,.81,-1.5],.017,rope)
 }
 const cloth=pick([0xf1d6a1,0xdfba83,0xc99465])
 local(0,0,0,-.69,()=>{
  const pt=(u,v)=>[(u-.36)*(5.7-v*1.35),2.69+v*(6+u*1.38),.18+sin(PI*v)*.69+sin(PI*u)*.33]
  for(let j=0;j<=8;j++){
   const v=j/8
   for(let k=0;k<6;k++){
    const u=k/6,l=u+1/6
    if(j<8)patch(wall,cloth,[pt(u,v),pt(l,v),pt(l,v+.125),pt(u,v+.125)])
    pole(pt(u,v),pt(l,v),.042,bark)
    if(j<8&&(k===0||k===5))pole(pt(k?1:0,v),pt(k?1:0,v+.125),.036,bark)
   }
  }
  patch(basic,0xb3361e,[[0,10.84,0],[2,10.56,.34],[3,10.62,.16],[0,10.18,0]])
 })
}
const bark=0x755031
export function riverside(){
 for(const s of [-1,1]){
  for(const z of [-33,-16,16,34]){
   local(s*14.2,0,z,0,()=>{
    for(let j=-8;j<=8;j++)box(0,1.48,j*.48,4,.21,.466,pick([oak,0x986c49,0x966240]),wood)
    for(const k of [-1,1])for(const i of [-3.8,0,3.8]){
     pole([k*1.8,-.23,i],[k*1.8,1.96,i],.127,dark)
     for(let n=0;n<4;n++)pole([k*1.8,1.63+.044*n,i],[k*1.8,1.67+.044*n,i],.142,rope)
    }
    cargo(0,1.59,-1.85);cargo(.5,1.59,2.96)
    person(-s,1.59,1.2,-s*PI/2,1)
   })
  }
  for(const z of [-44,-36,-23,-16,-9,7,14,20,26,33,42]){
   const x=s*rand(19.12,19.44)
   person(x,ground,z,rand(0,6),pick([0,1,2]))
   block(x,z,.31,.31)
   if(rand()>.55){
    person(x-.16*s,ground,z+.85,PI,2)
    block(x-.16*s,z+.85,.31,.31)
   }
  }
  for(const x of [-14,-9,-4,-1.2,2.1,6.4,11,14.8]){
   const z=s*rand(1.43,1.98)
   person(x,deck(x),z,rand(-1.2,2.3),pick([0,1,2]))
   block(x,z,.34,.34)
  }
 }
 for(const x of [-2.7,.35,2.96]){
  person(x,deck(x),3.66,rand(-.45,.45),pick([0,1]))
  block(x,3.66,.33,.33)
 }
}
function waterfowl(scene){
 begin()
 for(let i=0;i<5;i++)local((i%2)*.81,0,(i-2)*.87,PI+(i%2-.5)*.6,()=>{
  const head=i%2?0x3e6352:0x98744e
  ball(0,.113,0,.163,.146,.323,0xd7c5a3)
  for(const s of [-1,1])ball(s*.102,.154,-.066,.081,.096,.258,0x886749)
  pole([0,.17,.16],[0,.326,.197],.062,head)
  ball(0,.344,.212,.092,.095,.107,head)
  ball(0,.328,.332,.055,.022,.086,0xdba143)
  for(const s of [-1,1])ball(s*.081,.366,.245,.012,.013,.012,hair)
 })
 const ducks=finish(scene,false)
 const wings=[]
 for(const s of [-1,1]){
  begin()
  patch(basic,0x35332f,[[0,0,-.11],[0,0,.1],[s*.35,.095,.05],[s*.64,.036,-.19]])
  patch(basic,0x35332f,[[0,0,.12],[s*.05,0,-.08],[s*.094,0,-.26]])
  wings.push(finish(scene,false))
 }
 const birds=[]
 for(let i=0;i<7;i++){
  const bird=new T.Group()
  for(const wing of wings)bird.add(i?wing.clone():wing)
  birds.push(bird);scene.add(bird)
 }
 return t=>{
  ducks.position.set(10+.6*cos(t*.21),.016*sin(t*3),-17+4*cos(t*.18))
  ducks.rotation.y=.24*sin(t*.51)+PI*(1-Math.tanh(9*sin(t*.18)))/2
  birds.forEach((bird,i)=>{
   const a=t*.22+i*.134+.22
   bird.position.set(27*sin(a),16+sin(a*3+i)*1.23,-28+(13+i%3*3)*cos(a))
   bird.rotation.y=PI/2+a
   const flap=.56*sin(10*t+i*2)*max(0,sin(t*2+i))
   bird.children[0].rotation.z=-flap;bird.children[1].rotation.z=flap
  })
 }
}
function traders(scene){
 const hands=[],vapor=[]
 function speaker(x,y,z,angle,style,watching,teller=false){
  begin()
  const color=person(0,0,0,0,style,false,true)
  const p=finish(scene,false)
  p.position.set(x,y,z);p.rotation.y=angle
  block(x,z,.34,.34)
  begin()
  pole([0,0,0],[.095,-.28,.02],.105,color)
  pole([.095,-.28,.02],[.12,-.33,.281],.112,color)
  pole([.12,-.33,.252],[.12,-.33,.291],.115,straw)
  ball(.12,-.33,.33,.052,.067,.076,skin)
  if(teller){
   pole([.12,-.38,.33],[.12,-.039,.33],.017,dark)
   ball(.12,-.045,.33,.161,.15,.019,0xe1c38a)
   for(let i=-3;i<=3;i++)pole([.12,-.177,.354],[.12+i*.041,.083-.009*i*i,.354],.005,oak)
  }
  const arm=finish(p,false);arm.position.set(.165,1.28,0)
  hands.push({arm,watching})
 }
 for(const {x,y,z,angle,kind,bridgeSide} of stalls){
  if(!bridgeSide)speaker(x-1.195*sin(angle)-.46*cos(angle),y,z+.46*sin(angle)-1.195*cos(angle),angle,kind==='鱼'?1:kind==='花'?2:0,false)
  if(kind==='食'||kind==='茶'){
   for(const s of [-1,0,1])vapor.push([x+s*cos(angle),y+(kind==='食'?1.43+s*.15:1.29),z-s*sin(angle)])
  }
 }
 for(const x of [-3.25,2.53,3.46])speaker(x,deck(x),-3.51,PI,x===2.53?1:0,true)
 for(const s of [-1,1])speaker(34.54*s,ground+.28,-7.93*s,-s*PI/2+.25,0,false,true)
 for(const s of [-1,1])for(const i of [-1,1])for(const j of [1,-1.87])vapor.push([s*(33-j),ground+1.45,s*(-9+2.75*i)])
 const cloud=new T.SpriteMaterial({map:texture(48,48,c=>{
  const g=c.createRadialGradient(24,24,0,24,24,24)
  g.addColorStop(0,'#fffaf1');g.addColorStop(1,'#fffaf100')
  c.fillStyle=g;c.fillRect(0,0,48,48)
 }),transparent:true,depthWrite:false})
 const puffs=vapor.flatMap((p,i)=>[0,1,2].map(j=>{
  const sprite=new T.Sprite(cloud.clone());scene.add(sprite)
  return {sprite,p,offset:i*.46+j/3}
 }))
 return (t,alert)=>{
  hands.forEach(({arm,watching},i)=>{
   const wave=watching?alert:Math.max(0,sin(t*1.34+i*2.68))**4
   arm.rotation.x=-.16-wave*(1.66+.28*sin(t*8+i))
   arm.rotation.z=.085+wave*.39
  })
  for(const {sprite,p,offset} of puffs){
   const u=(t*.66+offset)%1
   sprite.position.set(p[0]+.1*u*sin(t*3+offset),p[1]+.62*u,p[2]+.07*u*cos(t*4+offset))
   const w=.11+u*.37
   sprite.scale.set(w,w*1.48,1);sprite.material.opacity=.29*sin(PI*u)
  }
 }
}
function porter(){
 pole([-.2,1.38,-1.14],[-.2,1.38,1.14],.029,straw)
 for(const s of [-1,1]){
  for(const k of [-1,1])pole([-.2,1.38,s*.905],[-.2+k*.263,.663,s*.905],.012,rope)
  pole([-.2,.328,s*.905],[-.2,.657,s*.905],.272,straw)
  for(let i=0;i<3;i++)pole([-.2,.332+i*.147,s*.905],[-.2,.361+i*.147,s*.905],.281,oak)
  for(let i=-1;i<=1;i++)ball(-.2+.126*i,.692,s*.91,.089,.099,.155,0x859040,true)
 }
}
function foldingMast(ship){
 begin()
 for(const s of [-1,1])pole([s*.17,.74,0],[s*.17,2.69,0],.08,dark,true)
 pole([-.34,2.55,0],[.34,2.55,0],.11,oak)
 person(-.78,.69,.23,.31,1)
 finish(ship,false)
 begin()
 pole([0,0,0],[0,7.7,0],.098,oak)
 patch(basic,0xa33323,[[0,7.68,0],[1.48,7.34,0],[0,7.12,0]])
 const mast=finish(ship,false);mast.position.y=2.55
 begin()
 for(let j=0;j<=7;j++){
  const y=.53+j*.855,w=2.53-j*.081
  pole([-w,y,.12],[w,y,.12],.042,dark)
  if(j===7)break
  patch(wall,j%2?0xe2ba83:0xefcb92,[[-w,y,.11],[w,y,.11],[w-.081,y+.855,.11],[.081-w,y+.855,.11]])
  for(const s of [-1,1])pole([s*w,y,.12],[s*(w-.081),y+.855,.12],.034,rope)
 }
 const sail=finish(mast,false)
 return {mast,sail}
}
export function animateLife(scene){
 const fly=waterfowl(scene)
 const ox=oxCart(scene)
 const trade=traders(scene)
 const boats=[],people=[]
 for(const [x,z,l,w,sail,turn] of [[-4.61,10.99,13,3.45,false,-.09],[7.15,20.96,12,3.25,false,-.18],[1,-12,10,2.67,false,0],[8.5,-37,14,3.8,true,2.88],[-8.3,-49,14,3.42,true,.08],[5,69,15,3.4,true,-.19],[-9,40,8,2.3,false,3.23],[-9.2,-11.82,12,3.1,false,3.06],[7.52,-18.85,13,3.42,false,3.34],[2.6,-58,9,2.65,false,.26]]){
  begin();boat(l,w,sail)
  const obj=finish(scene,false);obj.position.set(x,0,z);obj.rotation.y=turn
  boats.push({obj,z})
 }
 const {mast,sail}=foldingMast(boats[2].obj)
 let drift=-12,last=0
 for(let j=0;j<17;j++){
  begin();person(0,0,0,0,j%3,true)
  if(j===7||j===4||j===10||j===15)porter()
  const obj=finish(scene,false),legs=[]
  for(const s of [-1,1]){
   begin()
   pole([0,0,0],[0,-.608,0],.08,0x494845)
   ball(0,-.621,.056,.083,.073,.156,hair)
   const leg=finish(obj,false)
   leg.position.set(s*.099,.69,0);legs.push(leg)
  }
  let umbrella
  if(j%2===1&&j!==7&&j!==15){
   begin()
   pole([.22,.91,.103],[.08,2.28,0],.018,dark)
   local(.08,0,0,0,()=>{
    cone(1.965,.708,.39,.17,[0xaa5034,0xc79d61,0x4e726c][j%3],0,14)
    cone(2.135,.39,.017,.072,[0xaa5034,0xc79d61,0x4e726c][j%3],0,14)
    for(let i=0;i<14;i++){
     const t=i*PI/7
     pole([0,2.191,0],[.71*cos(t),1.96,.71*sin(t)],.009,straw)
    }
   })
   umbrella=finish(obj,false)
  }
  people.push({obj,legs,umbrella})
 }
 return (t,boatZ,story)=>{
  fly(t);ox(t)
  const lower=T.MathUtils.smoothstep(story,4.8,8)
  sail.scale.y=1-.88*T.MathUtils.smoothstep(story,3.05,5.95)
  mast.visible=story>=0
  mast.rotation.x=-lower*1.445
  drift=boatZ??(drift+.83*(t-last))
  if(document.body.dataset.mode==='home'&&drift>8&&drift<46)drift=-34
  if(drift>75)drift=-75
  last=t
  trade(t,story>=2&&story<8?1:0)
  boats.forEach(({obj,z},i)=>{
   obj.position.y=.054*sin(t*1.44+z)
   obj.rotation.z=.022*sin(t*.89+z)
   obj.position.z=i===2?drift:z+sin(t*.24+i)*.45
  })
  people.forEach(({obj:p,legs,umbrella},i)=>{
   if(umbrella)umbrella.visible=weather.rain.value>.18
   const along=i<4||i>=10,r=t*(.89+.048*(i%10))+i*18
   const len=i<4?49:i<10?80:i<15?79:22,step=r%(2*len)
   const v=step<len?step-len/2:len*1.5-step
   const x=along?v+(i<4?0:i<15?-72:58):[-21.29,23.72,-22.19,-20.16,-23.01,-24.01][i-4]
   const z=i<4?(i-1.5)*.71:i<10?v:[-2.06,1.18,2.13,-1.19,.54,1.47,-1.53][i-10]
   legs[0].rotation.x=.32*sin(r*5);legs[1].rotation.x=-legs[0].rotation.x
   p.position.set(x,deck(x)+abs(sin(r*5))*.027,z)
   p.rotation.y=(along?PI/2:0)+(step<len?0:PI);p.rotation.z=.021*sin(r*5)
  })
  return boats[2].obj.position.z
 }
}
