import {T,PI,sin,cos,abs,max,min,rand,pick,local,box,ball,pole,hoop,patch,shadow,wood,wall,roof,road,basic,label} from './craft.js'
import {goods,teaSet,jar} from './wares.js'
import {weather} from './weather.js'
export const ground=2.25,edge=16,half=18,rail=4.1
export function deck(x){return ground+5.3*max(0,1-x*x/(half*half))}
const oak=0x795640,elm=0x533e31,dark=0x3e3028,linen=0xe4d6b3,coal=0x414b54
const boards=[0x977a5d,0x957659,0x87694f,0xa3896c,0x9c8067],slate=[0x5d6061,0x6f7271,0x626b70,0x717674,0x5e6264]
export const blocks=[]
export const lamp=basic.clone(),pane=wood.clone()
export function block(x,z,w,d){blocks.push([x-w/2-.29,x+w/2+.29,z-d/2-.29,z+d/2+.29])}
export function lantern(x,y,z){
 pole([x,y+.46,z],[x,y-.42,z],.025,dark)
 ball(x,y,z,.245,.34,.245,x<0?0xe6ab5b:0xc04424,false,0,lamp)
 for(let i=0;i<10;i++){
  const a=i*PI/5,p=t=>[x+.249*cos(t)*cos(a),y+.344*sin(t),z+.249*cos(t)*sin(a)]
  for(let j=-2;j<2;j++)pole(p(.55*j),p(.55*(j+1)),.006,0x8b411c,true)
 }
 for(let k=-1;k<=1;k++){
  const r=k?.176:.246
  pole([x,y+k*.245-.009,z],[x,y+k*.245+.009,z],r,0xe2a556)
 }
 for(const k of [-1,1])pole([x,y+k*.316-.032,z],[x,y+k*.316+.032,z],.118,dark)
 for(let i=0;i<5;i++)pole([x,y-.28,z],[x+rand(-.045,.045),y-.54,z],.016,0xa92a18)
}
const silk=wall.clone()
silk.onBeforeCompile=shader=>{
 shader.uniforms.breeze=weather.clock
 shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  vec3 transformed=position;
  float phase=uv.x*8.-breeze*3.+position.x;
  transformed.z+=uv.x*(.18*sin(phase)+.063*sin(phase*2.+uv.y));
  transformed.y+=uv.x*.094*cos(phase);`)
}
export function pennant(x,z,turn,c){
 local(x,ground,z,turn,()=>{
  pole([0,0,0],[0,5.78,0],.057,oak)
  pole([0,4.72,0],[1.1,5.56,0],.023,elm)
  pole([-.23,5.56,0],[1.12,5.56,0],.041,elm)
  ball(0,5.84,0,.091,.12,.091,0xc49655)
  const p=(u,v)=>[.06+u*2.86,5.51-v*.73-.24*sin(PI*u)+.09*u,.045+.095*sin(u*11)]
  const rows=[0,.074,.146,.85,.93,1]
  for(let j=0;j<5;j++)for(let i=0;i<18;i++){
   const a=i/18,b=(i+1)/18,t=rows[j],l=rows[j+1]
   patch(silk,j%2?linen:c,[p(a,t),p(b,t),p(b,l),p(a,l)],[a,t,b,t,b,l,a,l])
  }
 })
}
export function flag(x,y,z,text,c,w=.69){
 const h=w*text.length
 pole([x-.15,y+.07,z],[x+w+.15,y+.07,z],.04,elm)
 box(x+w/2,y-h/2,z,w+.1,h+.11,.048,c)
 patch(label(text),0xffffff,[[x,y-h,z+.028],[x+w,y-h,z+.028],[x+w,y,z+.028],[x,y,z+.028]])
}
export function bridge(){
 const cinnabar=0xa44125,oxblood=0x722817,iron=0x372f2a,hemp=0xd2a46a
 for(let i=0;i<144;i++){
  const x=-half+.125+i*.25,ang=Math.atan(-x*10.6/(half*half))
  box(x,deck(x)-.132,0,.25/cos(ang)-.009,.263,8.6,pick(boards),wood,0,0,ang)
  if(i%2===0)for(const s of [-1,1])for(const k of [1.24,3.66])
   box(x,deck(x)+.002,s*k,.036,.007,.036,iron,basic,0,0,ang)
 }
 // Each pair of crossing beams spans the river without a central pier.
 for(let j=-4;j<=4;j++){
  const z=j*1.01
  for(let k=0;k<2;k++){
   const a=k?[-16,-12,-5,5,12,16]:[-16,-9,0,9,16]
   const point=x=>[x,deck(x)-.69-.009*x*x,z+k*.39-.195]
   for(let i=1;i<a.length;i++)pole(point(a[i-1]),point(a[i]),.225,k?oak:elm,true,.184)
   for(const x of a.slice(1,-1)){
    const [,y]=point(x)
    if(j===0)box(x,y+.12,0,.51,.43,9.52,dark,wood)
    pole(point(x),[x,deck(x)-.17,z+k*.39-.195],.14,oak,true)
   }
  }
  for(let i=-18;i<18;i+=3)pole([i,deck(i)-.39,z],[i+3,deck(i+3)-.39,z],.15,elm,true)
 }
 for(let x=-15;x<=15;x+=1.5){
  const y=deck(x)-.54
  box(x,y,0,.21,.235,8.91,elm,wood)
  if(x%3===0){
   const h=y-.72-.009*x*x
   box(x,h,0,.231,.14,8.58,0x684730,wood)
   for(let z=-4;z<=4;z++){
    box(x,h+.124,z,.409,.18,.323,0x98633e,wood)
    for(const s of [-1,1])box(x+s*.079,h,z,.034,.195,.409,0x47312a)
   }
  }
  if(x%3===0)for(const k of [-1,1])
   pole([x,y,-3.91*k],[x-3*Math.sign(x||1),deck(x-3*Math.sign(x||1))-.56,3.91*k],.088,oak,true)
 }
 for(const s of [-1,1]){
  const z=s*rail
  for(let i=-18;i<=18;i+=1.5){
   const y=deck(i)
   box(i,y+.435,z,.163,1.53,.163,cinnabar,wood)
   box(i,y+1.19,z,.189,.086,.19,oxblood,wood)
   box(i,y+1.24,z,.15,.022,.15,0xc28a4e)
   for(const dy of [-.17,.09,1.08]){
    box(i,y+dy,z,.175,.068,.183,iron)
    for(const k of [-1,1])ball(i,y+dy,z+k*.093,.019,.019,.01,hemp,true)
   }
   if(i===18)break
   for(const offset of [.18,.45,.69,1.01])
    pole([i,y+offset,z],[i+1.5,deck(i+1.5)+offset,z],offset===1.01?.068:.043,offset<.4?oxblood:cinnabar,true)
   for(const [dy,r,col] of [[-.025,.066,elm],[-.21,.132,0xc48b53],[-.415,.065,0x8c5835]])
    pole([i,y+dy,z+s*.23],[i+1.5,deck(i+1.5)+dy,z+s*.23],r,col,true)
   for(const dx of [.105,1.395])pole([i+dx,deck(i+dx)-.21,z+s*.35],[i+dx,deck(i+dx)-.21,z+s*.39],.034,iron)
  }
  // Alternating scarfed timbers and exposed transverse ties.
  const ties=[-15,-12,-9,-5,0,5,9,12,15]
  for(const [k,x] of ties.entries()){
   const y=deck(x)-.86-.009*x*x
   if(x<15){
    const b=ties[k+1]
    const next=deck(b)-.86-.009*b*b
    pole([x,y,z+s*.24],[b,next,z+s*.24],.15,k%2?0x805335:0x986440,true)
    pole([x,y+.18,z+s*.23],[b,deck(b)-.44,z+s*.23],.088,oak,true)
    pole([x,deck(x)-.44,z+s*.16],[b,next,z+s*.16],.079,elm,true)
   }
   pole([x,y,z-s*.35],[x,y,z+s*.85],.207,0x956843)
   pole([x,y,z+s*.848],[x,y,z+s*.862],.178,0xd8a36b)
   for(let i=0;i<5;i++)hoop(x,y,z+s*(.59+i*.04),.214,i%2?hemp:0xac7a48)
   for(const r of [.063,.122])hoop(x+.014,y,z+s*.865,r,0x98603e)
   for(const k of [-1,1])pole([x,y-.23,z+s*.49],[x+k*.19,y+.245,z+s*.49],.02,hemp)
   box(x,y-.245,z+s*.32,.34,.111,.48,elm,wood)
   for(const k of [-1,1]){
    const u=x+k*.31
    box(u,y+.126,z+s*.26,.096,.35,.388,iron,wood,0,0,-k*.34)
    pole([u,y+.147,z+s*.448],[u,y+.147,z+s*.475],.023,hemp)
   }
  }
  for(let i=-15;i<=15;i+=3){
   const y=deck(i)
   box(i,y-.49,z,.23,.89,.23,elm,wood)
   pole([i,y-.72,z],[i,y-.16,z+s*.63],.105,oak,true)
   box(i,y-.17,z+s*.29,.235,.18,.93,dark,wood)
   for(let j=0;j<4;j++)box(i-.077+j*.05,y-.17,z+s*.44,.028,.202,.23,0xd0a570)
  }
  for(const i of [-16,16]){
   box(i,1.19,z-s*1.4,2,2.7,3.38,0x857763,wall)
   box(i,2.51,z-s*1.4,2.25,.28,3.54,0xb4a083)
  }
 }
}
export function bridgeLights(){
 for(const s of [-1,1])for(const x of [-15,-9,9,15]){
  const y=deck(x),z=s*rail
  pole([x,y+1.11,z],[x,y+2.19,z],.045,elm,true)
  pole([x,y+2.11,z],[x,y+2.11,z+.62*s],.044,elm,true)
  lantern(x,y+1.65,z+.43*s)
 }
}
function parasol(x,y,z,r,cloth){
 const tip=y+2.88
 pole([x,y-.12,z],[x,tip+.14,z],.038,oak)
 pole([x,tip-.71,z],[x,tip-.54,z],.076,dark)
 const p=(i,t)=>[x+cos(i*PI/16)*r*t,tip-r*(.204*t+.134*t*t),z+sin(i*PI/16)*r*t]
 for(let i=0;i<32;i++){
  for(const t of [0,.5]){
   const a=p(i,t),b=p(i,t+.5)
   patch(wall,i%2?cloth:new T.Color(cloth).multiplyScalar(.92),[a,b,p(i+1,t+.5),p(i+1,t)])
   pole(a,b,.011,0x986338)
  }
  if(i%2===0)pole([x,tip-.65,z],p(i,.52),.013,0x976540)
  const a=p(i,1),b=p(i+1,1)
  patch(wall,0xc39b66,[a,b,[b[0],b[1]-.055,b[2]],[a[0],a[1]-.057,a[2]]])
 }
 ball(x,tip+.033,z,.121,.044,.121,elm)
}
export function eaves(w,d,y,h,far=false,tower=false){
 const color=pick(slate),W=w/2,D=d/2,R=tower?.04:W*.66
 const steps=far?3:6, across=far?4:10
 for(const side of [-1,1]){
  for(let end=0;end<2;end++){
   function point(u,t){
    const l=1-t
    const height=y+h*(.62*t+.38*t*t)+(.09+.53*l*l)*pow4(u)*min(1,W/4)
    return end?[side*(W*l+R*t),height,u*D*l]:[u*(W*l+R*t),height,side*D*l]
   }
   if(!far&&!end){
    const count=Math.round(w/.235)
    for(let i=0;i<count;i++){
     const u=(i+.5)*2/count-1
     const tile=(k,j)=>{
      const a=point(u,k/steps),ang=j*PI/4
      a[0]+=.065*cos(ang);a[1]+=.027+.077*sin(ang)
      return a
     }
     for(let j=0;j<4;j++)for(let k=0;k<steps;k++)
      patch(basic,i%4?color:0x595b5c,[tile(k,j),tile(k+1,j),tile(k+1,j+1),tile(k,j+1)])
     const [x,H,z]=point(u,0)
     pole([x,H,z],[x,H,z+side*.141],.089,coal)
     pole([x,H,z+side*.142],[x,H,z+side*.155],.059,0x777975)
     if(i%2===0)box(x,H-.23,z-side*.35,.125,.122,.956,0x8b6143,wood,-.14*side)
    }
   }
   for(let j=0;j<across;j++){
    const u=j*2/across-1,v=u+2/across
    const uv=(u,t)=>[u*(end?D:W)/2.12,t*D/1.6]
    for(let k=0;k<steps;k++){
     const t=k/steps,f=(k+1)/steps
     patch(roof,color,[point(u,t),point(v,t),point(v,f),point(u,f)],[...uv(u,t),...uv(v,t),...uv(v,f),...uv(u,f)])
    }
    const a=point(u,0),b=point(v,0)
    pole(a,b,.105,coal,true)
    a[1]-=.155;b[1]-=.155;pole(a,b,.085,elm,true)
   }
  }
  for(const s of [-1,1]){
   const p=t=>[s*(W*(1-t)+R*t),y+h*(.62*t+.38*t*t)+(.09+.53*(1-t)**2)*min(1,W/4)+.07,side*D*(1-t)]
   for(let j=0;j<steps;j++)pole(p(j/steps),p((j+1)/steps),.11,coal)
   const a=p(0)
   pole(a,[a[0]+s*.2,a[1]+.26,a[2]+side*.2],.1,coal)
  }
  if(!tower)pole([side*R,y+h,0],[side*(R+.13),y+h+.48,0],.13,coal,true)
 }
 box(0,y+h,0,2*R,.29,.27,coal,wood)
 if(!far)for(const s of [-1,1]){
  box(0,y+h+.161,s*.095,2*R+.19,.073,.131,0x85847b)
  if(!tower)for(let j=0;j<4;j++)
   box(s*(R-.14+j*.062),y+h+.16+j*.081,0,.4-j*.048,.096,.32-j*.031,0x656560)
 }
}
function pow4(t){return t*t*t*t}
function teaHouse(){
 // Open shopfront and a gabled roof with individually raised tile courses.
 box(0,.12,0,9,.24,10.8,0x797872,road)
 box(0,2,-3.85,8.8,4,.24,dark,wood)
 for(let i=-7;i<=7;i++)for(let k=-2;k<=8;k++)
  box(i*.59,.25,k*.59,.573,.055,.57,pick([0x928e83,0xa7a39a,0x9d9a8d]),wall)
 for(const s of [-1,1]){
  box(s*4.29,2,0,.19,4,8,elm,wood)
  patch(wood,elm,[[s*4.29,3.97,-4.7],[s*4.29,3.97,4.7],[s*4.29,6.75,0]])
  for(let i=0;i<10;i++)box(s*4.43,2,i*.8-3.6,.16,4.1,.12,dark)
  for(let i=0;i<5;i++){
   const p=(x,t)=>[x,3.91+2.95*t**1.58+pow4(x/4.82)*.22,s*5.09*(1-t)]
   const a=i/5,b=a+.2
   patch(roof,0x617486,[p(-4.82,a),p(4.82,a),p(4.82,b),p(-4.82,b)],[0,a*3,4.5,a*3,4.5,b*3,0,b*3])
   for(let k=-27;k<=27;k++)pole(p(k*.178,a),p(k*.178,b),.046,0x66788a)
  }
  for(let j=0;j<4;j++)box(s*2.5,3.7+j*.1,4.7+j*.12,4.58,.14,.29,elm,wood)
 }
 box(0,6.89,0,9.87,.23,.33,coal)
 for(let k=-3;k<=3;k++){
  const x=k*1.4
  if(k!==0){
   box(x,2.09,3.56,.15,3.7,.2,elm,wood)
   box(x,.44,3.56,.26,.34,.29,0x817967)
  }
  if(k===3||k===0||k===-1)continue
  for(let i=0;i<3;i++)local(x+.27+i*.43,.3,3.65,.46,()=>{
   for(const s of [-1,1])box(s*.21,1.51,0,.045,3,.071,elm,wood)
   box(0,.56,0,.39,1.1,.063,oak,wood)
   for(let j=0;j<4;j++)box(-.125+j*.083,2.04,0,.018,1.84,.028,oak)
   for(let j=0;j<=9;j++)box(0,1.1+j*.21,0,.42,.023,.051,oak)
  })
 }
 box(0,3.43,3.61,8.95,.36,.32,elm,wood)
 for(const s of [-1,1]){
  box(s*2.67,2.26,-3.61,2.24,3.76,.15,0x302420,wood)
  for(let i=0;i<4;i++)box(s*2.67+(i-1.5)*.71,2.26,-3.37,.07,3.72,.49,oak,wood)
  for(let i=0;i<5;i++){
   const h=.52+i*.69
   box(s*2.67,h,-3.37,2.22,.066,.5,oak,wood)
   for(let j=-1;j<=1;j++){
    const x=s*2.67+j*.71,c=[0x97b6a2,0x70523a,0xcea974,0x466566,0xd8c298][(i+2*j+5)%5]
    ball(x,h+.264,-3.33,.21,.251,.21,c)
    pole([x,h+.44,-3.33],[x,h+.514,-3.33],.132,elm)
    box(x,h+.263,-3.125,.142,.19,.016,linen)
    box(x,h+.263,-3.11,.019,.115,.015,elm)
   }
  }
  for(let i=-2;i<=2;i++){
   box(s*4.09,2.5,i*1.6,.25,4.5,.21,oak,wood)
   if(s===1)box(0,4.04,i*1.6,8.57,.21,.16,elm,wood)
  }
  for(const z of [-1.84,1.32]){
   pole([s*2.68,3.33,z],[s*2.68,4.04,z],.019,dark)
   lantern(s*2.68,3.09,z)
  }
 }
 for(let j=0;j<7;j++)box(0,3.26+j*.091,-3.15,8.52,.046,.055,oak,wood)
 for(let j=0;j<6;j++){
  box(j*1.4-3.5,3.06,4.52,1.397,.085,2.17,0xe1d8bc,wall,.121)
  box(j*1.4-3.5,2.79,5.59,1.397,.29,.04,0xdad0b3)
 }
 for(const s of [-1,1]){
  box(s*4.15,1.56,5.45,.09,3.09,.09,oak)
  box(s*1.86,2.66,5.66,.16,5.3,.16,dark,wood)
  for(let i=0;i<3;i++)box(s*1.86,4.1+i*.48,4.63,.1,.12,2.3,elm,wood)
  pole([s*1.86,5.08,5.66],[0,6.07,5.66],.075,elm,true)
  lantern(s*1.86,2.31,5.81)
 }
 for(let i=0;i<3;i++)box(0,4.06+i*.49,5.66,4.27,.13,.16,dark,wood)
 for(let k=0;k<4;k++)flag(k*.76-1.46,4.91,5.79,'张家茶庄'[k],dark,.68)
 box(0,.83,-3.13,3.18,1.12,.82,elm,wood)
 box(0,1.44,-3.13,3.33,.13,.95,oak,wood)
 flag(-.61,3.61,-3.62,'茶',elm,1.22)
 for(let j=-2;j<=2;j++){
  const c=j%2?0x86978b:0xcfbb94
  ball(j*.5,1.69,-3.12,.18,.206,.18,c)
  pole([j*.5,1.86,-3.12],[j*.5,1.93,-3.12],.115,oak)
 }
 for(const x of [-2.75,2.75]){
  for(const z of [1,-1.87]){
   box(x,1.1,z,1.52,.092,1,oak,wood)
   for(const a of [-1,1])for(const b of [-1,1]){
    box(x+a*.62,.69,z+b*.37,.08,.8,.08,elm)
    box(x+a*.42,.702,z+b*.83,.42,.078,.39,oak,wood)
    for(const s of [-1,1])box(x+a*.42+s*.14,.465,z+b*.83,.058,.421,.32,elm,wood)
   }
   teaSet(x,1.15,z)
  }
 }
}
function handcart(x,z){
 block(x,z,2.22,3.32)
 local(x,ground,z,0,()=>{
  shadow(0,0,0,1.54,1.78)
  box(0,.84,0,1.35,.18,2.07,oak,wood)
  for(const s of [-1,1]){
   for(let j=0;j<4;j++)box(s*.67,1+j*.12,0,.081,.11,2.04,oak,wood)
   box(s*.54,.68,1.1,.08,.09,3.99,elm,wood,.24)
   const rim=a=>[s*.83,.685+.65*cos(a),.65*sin(a)]
   for(let k=0;k<20;k++){
    const p=rim(k*PI/10)
    pole(p,rim((k+1)*PI/10),.062,dark)
    if(k%2===0)pole([s*.83,.685,0],p,.029,oak)
   }
   pole([s*.45,.685,0],[s*.98,.685,0],.125,elm)
  }
  for(let i=0;i<5;i++)ball((i%2-.5)*.6,1.15+.32*Number(i===4),i===4?0:(i<2?.42:-.42),.334,.295,.483,0xc7aa76)
 })
}
export function house(w,d,levels,far){
 const W=w/2,D=d/2,h=3.5
 const beam=pick([elm,0x633e2a,0x6f5139,0x513821]),plaster=pick([0xd3c7b3,0xbfae98,0xd5c4aa,0xc9b89e])
 box(0,h*levels/2,0,w,h*levels,d,plaster,wall)
 box(0,.16,0,w+.36,.32,d+.38,0x877566,road)
 const n=Math.round(w/2.6),b=w/n
 for(let l=0;l<levels;l++){
  const y=l*h
  for(const s of [-1,1]){
   box(0,y+3.16,s*D,w+.3,.33,.28,beam,wood)
   box(s*W,y+3.16,0,.23,.29,d,beam,wood)
   for(let i=0;i<=n;i++){
    const x=i*b-W
    box(x,y+1.7,s*D,.19,3.5,.28,beam,wood)
    if(i===n)continue
    const X=x+b/2
    box(X,y+1.71,s*(D+.018),b-.26,l?1.95:2.85,.12,0x32251d,s>0&&i%3!==2&&(l||i!==Math.floor(n/2))?pane:wood)
    if(far||s===-1)continue
    if(l||i!==Math.floor(n/2)){
     for(let j=0;j<=12;j++)box(x+.174+j*(b-.348)/12,y+1.99,D+.11,j%4?.028:.064,1.52,.085,oak,wood)
     for(let j=0;j<9;j++)box(X,y+1.27+j*.178,D+.112,b-.17,j%4?.024:.051,.06,oak)
     box(X,y+.73,D+.105,b-.18,.9,.13,beam,wood)
     for(let k=-1;k<=1;k++){
      box(X+k*(b-.24)/3,y+.733,D+.176,(b-.47)/3,.676,.038,oak,wood)
      box(X+k*(b-.24)/3,y+.733,D+.2,(b-.73)/3,.527,.014,beam,wood)
     }
     box(X,y+1.19,D+.16,b-.12,.1,.22,elm)
    }else{
     for(const dir of [-1,1]){
      local(X+dir*b*.41,y+1.6,D+.34,dir*.42,()=>{
       box(0,0,0,.14,2.58,.75,oak,wood)
       for(const dy of [-.97,0,.97])box(0,dy,0,.17,.089,.76,dark,wood)
       for(const v of [-.28,0,.28])box(0,0,v,.153,2.58,.023,elm)
       ball(-dir*.1,-.12,.27,.049,.053,.051,0xcba472)
      })
     }
     box(X,.16,D+.34,b,.3,.55,0xaca290)
    }
   }
   for(let j=-1;j<=1;j++){
    box(s*W,y+1.7,j*D*.62,.18,3.4,.19,beam,wood)
    if(!far)box(s*W,y+1.8,(j+.5)*D*.62,.1,1.1,1.24,dark,wood)
   }
  }
  if(l&&!far){
   box(0,y-.13,D+.5,w+.73,.22,1.7,elm,wood)
   for(let i=0;i<=n*6;i++)box(i*b/6-W,y+.48,D+1.19,.061,1,.07,beam)
   for(const Y of [.32,.94])box(0,y+Y,D+1.19,w+.5,.11,.12,beam)
  }
  if(!far)for(let i=0;i<=n;i++){
   const x=i*b-W
   for(let j=0;j<3;j++)box(x,y+2.96+j*.17,D+j*.18,.31+j*.24,.18,.36+j*.23,beam,wood)
  }
 }
 if(!far){
  for(let i=0;i<=n;i++){
   const x=i*b-W
   box(x,1.59,D+1.33,.18,3.18,.18,beam,wood)
   box(x,.17,D+1.33,.33,.34,.34,0x9e907c)
   for(const dy of [.31,.39,2.83])box(x,dy,D+1.33,.272,.074,.27,dy>1?oak:0xb6a188,wood)
   for(const k of [-1,1])pole([x,2.45,D+1.33],[x+k*.52,3,D+1.33],.049,beam,true)
   if(i%2===1)lantern(x,2.54,D+1.56)
  }
  box(0,3.03,D+1.33,w+.9,.21,.24,elm)
  box(0,3.28,D+.9,w+1.33,.19,2.52,0x515454,roof,.22)
  for(let i=-W-.5;i<W+.6;i+=.214){
   pole([i,3.652,D-.34],[i,3.099,D+2.21],.065,coal)
   pole([i,3.099,D+2.21],[i,3.083,D+2.25],.081,0x73736a)
  }
  box(0,2.923,D+2.062,w+1.3,.126,.126,elm,wood)
  flag(-W+.18,2.9,D+1.6,pick(['茶','酒','布庄','客栈','张记','孙家','药','米','面']),0x982f1c,.78)
  shadow(0,0,D,w*.8,2.1)
 }
 eaves(w+2.15,d+2.6,levels*h+.04,rand(1.75,2.6),far)
}
export function pagoda(x,z){
 local(x,ground,z,.3,()=>{
  for(let i=0;i<7;i++){
   const w=7.6-i*.68,y=i*3.24
   box(0,y+1.35,0,w,2.7,w,0xc9a479,wall)
   for(const s of [-1,1])for(let j=-2;j<=2;j++){
    box(j*w*.237,y+1.53,s*w/2,.18,2.38,.24,elm)
    box(s*w/2,y+1.53,j*w*.237,.24,2.38,.18,elm)
    if(j%2){
     box(j*w*.237,y+1.5,s*w/2,w*.175,1.48,.16,dark)
     box(s*w/2,y+1.5,j*w*.237,.16,1.48,w*.175,dark)
    }
   }
   eaves(w+3.7,w+3.7,y+2.56,i===6?2.6:1.36,true,true)
  }
  pole([0,24,0],[0,28,0],.14,elm)
  for(let i=0;i<6;i++)ball(0,24.7+i*.42,0,.55-i*.07,.18,.55-i*.07,dark,true)
 })
}
export function city(far){
 for(const side of [-1,1]){
  if(far){
   for(let row=0;row<2;row++)for(let z=-100;z<90;z+=11){
    if(!row&&abs(z)<51||row===1&&abs(z)<15)continue
    local(side*(34+row*11),ground,z, -side*PI/2,()=>house(rand(9.4,11),9,pick([1,2,2,3]),true))
   }
   continue
  }
  box(side*98,ground-2,0,164,4,340,0xc8ac82,road)
  patch(road,0xe4cba4,[[side*16,ground+.006,side*58],[side*46,ground+.006,side*58],[side*46,ground+.006,-side*58],[side*16,ground+.006,-side*58]],[0,0,6,0,6,23,0,23])
  for(let i=-65;i<65;i++){
   for(let j=0;j<3;j++)box(side*(edge+rand(.16,.26)),.36+j*.73,2*i+j%2, .55,.71,1.98,pick([0x90806b,0x9f8a6e,0x887960,0xab9677]),wall)
   box(side*(edge+.16),ground-.09,2*i,.73,.18,1.985,0xbaaa8c,wall)
  }
  for(let i=-5;i<=5;i++){
   if(!i)continue
   const x=side*33,z=i*9
   local(x,ground,z,-side*PI/2,()=>{
    if(i===-side)teaHouse()
    else house(8.86,8,abs(i)===1?2:pick([1,1,2]),false)
   })
   if(i!==-side)block(side*32.25,z,9.76,8.94)
   else{
    block(36.95*side,z,.35,8.58)
    block(36.13*side,z,.85,3.4)
    for(const s of [-1,1]){
     block(27.34*side,z+s*1.86,.16,.16)
     block(29.43*side,z+s*2.89,.53,3.04)
     block(32*side,z+s*2.75,2.2,1.54)
    block(34.87*side,z+s*2.75,2.2,1.54)
    }
   }
  }
  for(const z of [-1,1]){
   local(side*41.35,ground,z*9,z<0?0:PI,()=>house(8,8,2,false))
   block(side*41.35,z*9,8,8)
  }
  for(let j=0;j<2;j++)for(let i=-42;i<=42;i++)
   box(side*(19.2+j*.53),ground+.008,i*1.18,.513,.018,1.15,pick([0xb7a689,0xc1ae8f,0xcab79b]),road)
 }
}
const cloth=[0xab7351,0x8e4833,0xcbb690,0x778686,0xe6d9bb,0xc4ad87,0x586a77]
export const stalls=[]
export function stall(x,y,z,angle,kind,bridgeSide=false){
 const w=bridgeSide?2.36:3.25,d=bridgeSide?1.03:1.72
 const c=cloth['茶酒食鱼果布花'.indexOf(kind)]
 stalls.push({x,y,z,angle,kind,bridgeSide})
 local(x,y,z,angle,()=>{
  if(!bridgeSide)shadow(0,0,0,w,.95*d)
  const round=bridgeSide||kind==='茶'||kind==='酒'
  for(const s of [-1,1])for(const a of [-1,1])pole([s*w*.46,-.4,a*d*.46],[s*w*.46,round?.91:2.48,a*d*.46],.051,elm)
  box(0,.62,0,w,.62,d,oak,wood)
  box(0,.94,0,w+.15,.13,d+.19,elm,wood)
  box(0,.67,d/2,w-.2,.5,.03,c)
  for(const s of [-1,1]){
   box(s*(w*.5-.095),.58,d/2+.029,.123,.64,.058,elm,wood)
   for(let i=0;i<2;i++)box(0,.661+s*(.166+i*.041),d/2+.021,w-.22,.015,.023,linen)
   for(let i=0;i<7;i++)box(s*w*.5,.58,-d*.426+i*d*.143,.032,.589,d*.136,i%2?oak:elm,wood)
  }
  goods(kind,w)
  if(round){
   parasol(0,0,-d*.36,bridgeSide?1.42:1.98,kind==='酒'?0xe1b474:0xf1d297)
   flag(-w*.42,.87,d*.51,kind,elm,.42)
   if(!bridgeSide)lantern(w*.31,1.92,-d*.37)
   return
  }
  for(const a of [-1,1]){
   const b=d*.68
   for(let i=0;i<8;i++){
    const L=(i/8-.5)*(w+.52),R=L+(w+.52)/8
    const shade=i%2?c:new T.Color(c).multiplyScalar(.86)
    patch(wall,shade,[[L,2.95,0],[R,2.95,0],[R,2.42,b*a],[L,2.42,b*a]])
    patch(wall,shade,[[L,2.43,b*a],[R,2.43,b*a],[R-.01,2.22,b*a],[L+.01,2.19,b*a]])
   }
   box(0,2.26,b*a,w+.53,.026,.03,linen)
  }
  box(0,2.96,0,w+.68,.073,.08,elm)
  flag(-w/2,2.29,d*.74,kind,elm,.46)
  for(const s of [-1,1]){
   box(0,.45,s*(d*.5+.027),w-.18,.036,.03,linen)
   box(0,2.425,s*d*.68,w+.62,.065,.081,elm,wood)
  }
  if(!bridgeSide)lantern(w*.45,2,d*.74)
 })
 const along=abs(sin(angle))<.5
 block(x,z,along?w:d,along?d:w)
}
export function markets(){
 for(const side of [-1,1]){
  for(const z of [-39,-21,25,39])handcart(17.97*side,z)
  for(const [z,kind] of [[-37,'酒'],[-29,'茶'],[-19,'花'],[-7.5,'布'],[10,'食'],[18,'果'],[29,'酒'],[42,'布']])
   if(abs(z+9*side)>3)stall(side*25.35,ground,z,-side*PI/2,kind)
  for(const [z,kind] of [[-25,'鱼'],[-10,'果'],[12,'鱼'],[34,'食']])stall(side*17.45,ground,z,side*PI/2,kind)
  const x=side*5.75
  stall(x,deck(x),side*3.23,side>0?PI:0,side>0?'茶':'果',true)
  for(const u of [-12.2,11.62]){
   const a=u*side
   parasol(a,deck(a),side*3.77,1.29,0xe2b979)
   block(a,side*3.77,.115,.115)
  }
  for(const z of [-32,-14,14,23]){
   const x=side*24.45
   block(x,z,.3,.3)
   pole([x,ground,z],[x,ground+5.34,z],.075,elm)
   local(x,ground,z,side>0?PI:0,()=>flag(0,5.1,.03,pick(['酒','茶','正店']),0xab341e,1))
  }
  for(const z of [-36,-15,15,34]){
   const x=side*18.9
   pennant(x,z,side>0?PI*.63:-PI*.44,z<0?0x99603c:0x51736b)
   block(x,z,.1,.1)
  }
  for(const z of [-25,34]){
   const x=side*25.41
   local(x,ground,z,-side*PI/2,()=>{
    parasol(0,0,-.71,1.69,0xf5dba3)
    box(0,.81,0,1.72,.094,1.07,0x946343,wood)
    for(const k of [-1,1]){
     box(k*1.073,.441,0,.34,.09,1.17,oak,wood)
     for(const d of [-1,1]){
      box(k*1.073,.202,d*.41,.264,.4,.085,elm,wood)
      box(k*.66,.402,d*.4,.095,.8,.091,elm,wood)
     }
    }
    teaSet(0,.863,0)
    jar(1.69,0,.05,.38)
    jar(1.68,0,-.63,.278)
    shadow(0,0,0,2.11,1.31)
   })
   block(x,z,1.93,2.54)
   block(x,z+1.69*side,.84,.72)
  }
 }
}
