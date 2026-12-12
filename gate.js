import {T,PI,abs,sin,cos,box,patch,local,pole,shadow,texture,wood,wall,road} from './craft.js'
import {eaves,lantern,ground} from './town.js'

const timber=0x693723,cinnabar=0x973c25,gold=0xc89b56,stone=0x857e70,trim=0xb7a789
const brick=new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(512,512,c=>{
 c.fillStyle='#786d60';c.fillRect(0,0,512,512)
 for(let i=0;i<16;i++)for(let j=-1;j<9;j++){
  const x=64*j+i%2*32,y=i*32
  const light=52+6*sin(i*72+j*29)
  c.fillStyle='hsl(34,10%,'+light+'%)';c.fillRect(x+1,y+1,62,30)
  c.fillStyle='#dcd3be80';c.fillRect(x+1,y+1,62,2)
  c.fillStyle='#31251848';c.fillRect(x+1,y+29,63,2)
  for(let k=0;k<68;k++){
   c.fillStyle=k%2?'#46352325':'#f3ead21f'
   c.fillRect(x+30+30*sin(k*93+i+j),y+15+13*cos(k*7+j),2+k%4,1+k%3)
  }
 }
})})

export function board(x,y,z,word,h){
 const w=h*(word.length+.45)
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(160*word.length+72,192,(c,W,H)=>{
  c.fillStyle='#282724';c.fillRect(0,0,W,H)
  c.strokeStyle='#c49b5d';c.lineWidth=5;c.strokeRect(6,6,W-12,H-12)
  c.lineWidth=2;c.strokeRect(16,16,W-32,H-32)
  c.font='139px Brush,STXingkai,KaiTi,serif';c.fillStyle='#f8d89a';c.textAlign='center';c.textBaseline='middle'
  Array.from(word).forEach((v,i)=>c.fillText(v,116+i*160,102))
 })})
 box(x,y,z,w+.17,1.2*h+.17,.145,timber,wood)
 patch(mat,0xffffff,[[x-w/2,y-.6*h,z+.08],[x+w/2,y-.6*h,z+.08],[x+w/2,y+.6*h,z+.08],[x-w/2,y+.6*h,z+.08]])
}
function arch(){
 const r=3.65,Y=2.64
 for(let i=0;i<30;i++){
  const a=i*PI/30,b=a+PI/30
  const p=(t,s,z)=>[s*cos(t),Y+s*sin(t),z]
  patch(brick,0xffffff,[p(a,r,-5),p(b,r,-5),p(b,r,5),p(a,r,5)],[0,0,.115,0,.115,3.6,0,3.6])
  for(const s of [-1,1]){
   const z=5*s,u=p(a,r,z),v=p(b,r,z)
   patch(brick,0xffffff,[u,v,[v[0],8,z],[u[0],8,z]],[u[0]/4,u[1]/4,v[0]/4,v[1]/4,v[0]/4,2,u[0]/4,2])
   const front=z+s*.13
   patch(wall,i%2?trim:0xa8987a,[p(a,r,front),p(b-.003,r,front),p(b-.003,r+.49,front),p(a,r+.49,front)])
   pole(p(a,r+.51,front),p(b,r+.51,front),.065,stone,true)
  }
 }
 box(0,7.16,0,2*r,1.64,9.98,stone,wall)
 for(const s of [-1,1]){
  // The clear span continues through the wall. Both gate leaves are open.
  box(s*r,1.32,0,.04,Y,10,stone,wall)
  for(const f of [-1,1]){
   box(s*(r+.22),1.32,f*5,.52,Y,.49,trim,wall)
   box(s*(r+.23),2.59,f*5,.76,.26,.62,stone)
  }
  for(let j=0;j<12;j++){
   const z=3.37-.294*j
   box(3.44*s,1.87,z,.219,3.74,.287,0x632c20,wood)
   for(let k=0;k<6;k++)box(3.31*s,.38+.56*k,z,.073,.089,.085,gold)
  }
  for(let j=0;j<3;j++)box(3.31*s,.55+j*1.35,1.72,.125,.116,3.65,timber)
  for(const z of [-3.95,-1.24,4.28])lantern(s*2.98,3.69,z)
 }
 shadow(0,.02,0,6.4,10)
}
export function gate(){
 local(-56,ground,0,PI/2,()=>{
  for(const s of [-1,1]){
   box(s*47.825,4,0,88.35,8,10,stone,wall)
   for(const f of [-1,1]){
    const a=s*3.65,b=s*92,z=f*5.023
    patch(brick,0xffffff,[[a,0,z],[b,0,z],[b,8,z],[a,8,z]],[a/4,0,b/4,0,b/4,2,a/4,2])
    box(s*48,.33,z,87.86,.66,.64,stone,wall)
    box(s*48,7.77,z,87.86,.34,.68,trim,wall)
   }
  }
  arch()
  box(0,7.96,0,184,.08,10,0xb7aa94,road)
  for(const s of [-1,1]){
   local(0,0,0,s===1?0:PI,()=>{
    board(0,7.35,5.28,'汴京',.92)
    for(const k of [-1,1]){
     for(const z of [5.05,5.3])box(k*5.8,3.97,z,.47,8,.55,timber,wood)
     box(k*5.8,6.6,5.97,.29,.24,2.11,0x46301f,wood)
     pole([k*5.8,5.48,5.47],[k*5.8,6.51,6.83],.091,timber,true)
     for(let j=0;j<3;j++)lantern(k*5.8,6.13-j*.91,6.83)
    }
   })
   for(let i=-45;i<=45;i++){
    if(s<0&&i>=-6&&i<=-5)continue
    const u=i*2
    box(u,8.32,4.84*s,2,.64,.31,stone,wall)
    box(u,8.671,4.84*s,2,.081,.399,trim)
    if(abs(i)>4){
     box(u,8.915,4.84*s,1.02,.556,.32,stone,wall)
     box(u,9.18,4.84*s,1.12,.09,.45,trim)
    }
   }
   for(let i=-2;i<=2;i++){
    const x=3.66*i
    pole([x,8,3.31*s],[x,12.79,3.31*s],.227,cinnabar)
    box(x,8.2,3.31*s,.65,.4,.65,trim)
    box(x,8.49,3.31*s,.559,.18,.559,stone,wall)
    for(const k of [-1,1]){
     pole([x,10.93,3.31*s],[x+k*.89,11.81,3.31*s],.087,timber,true)
     box(x+k*.51,11.61,3.31*s,.49,.14,.54,0x477365,wood)
    }
    for(let j=0;j<4;j++)box(x,11.85+j*.212,(3.31+j*.18)*s,.71+j*.37,.19,.82+j*.21,j%2?timber:0x42716b,wood)
    if(i%2===0)lantern(x,11.36,4.34*s)
   }
   box(0,11.78,3.31*s,16,.35,.49,timber,wood)
   box(0,12.58,5.21*s,18.37,.21,.24,cinnabar)
   for(let j=-18;j<=18;j++)box(j*.5,12.72,4.66*s,.132,.149,2.92,timber,wood)
   box(7.4*s,11.82,0,.36,.29,7.44,timber)
   box(0,13.98,2.98*s,13.91,2.81,.36,0x884735,wood)
   for(let i=-8;i<=8;i++){
    box(i*.79,14.75,3.21*s,.58,1.72,.13,0x39261f,wood)
    for(const k of [-1,0,1])box(i*.79+k*.177,14.75,3.31*s,.033,1.72,.062,k?timber:gold)
    for(let k=-3;k<=3;k++)box(i*.79,14.75+k*.22,3.31*s,.58,.031,.058,timber,wood)
   }
   box(0,15.68,3.23*s,14.66,.31,.44,cinnabar)
   box(s*6.83,14.07,0,.45,3.25,6.13,timber,wood)
  }
  eaves(20,12.6,12.94,2.02)
  eaves(17.46,10.99,15.94,3.89)
  for(const s of [-1,1])local(s*45,8,0,0,()=>houseTower())
 })
 // Forty treads meet the eight-metre wall walk on the inside of the gate.
 for(let j=0;j<40;j++){
  const h=(j+1)*.2,x=-76.8+j*.4
  box(x,ground+h/2,11,.401,h,3.54,stone,wall)
  box(x,ground+h-.038,11,.405,.076,3.62,trim,road)
  if(j%4===0)for(const s of [-1,1])box(x,ground+h+.39,11+s*1.62,.161,1.04,.161,timber,wood)
 }
 for(const s of [-1,1]){
  const z=11+s*1.62
  for(const y of [.49,1.08])pole([-77,ground+y,z],[-61,ground+y+8,z],.069,timber,true)
  box(-61,ground+8.47,z,.2,1.06,.2,timber)
  box(-56,ground+8.46,s*21,10,.93,.29,stone,wall)
 }
}
function houseTower(){
 box(0,1.67,0,8,3.34,6,0x8f5d3c,wood)
 for(let i=-3;i<=3;i++)box(i,2,3,.57,1.41,.15,0x42342a)
 eaves(11,9,3.6,2.9,true)
}
