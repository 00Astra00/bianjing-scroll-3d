import {T,PI,sin,cos,abs,rand,pick,texture,begin,finish,local,box,pole,patch,ball,shadow,wall,wood,road,cartway,basic} from './craft.js'
import {ground,block,house,lantern} from './town.js'
import {tree} from './grove.js'
import {person} from './life.js'

const oak=0x805533,dark=0x55412b,straw=0xd7ae64
function sprouts(blossom){
 return new T.MeshLambertMaterial({side:T.DoubleSide,alphaTest:.44,map:texture(256,128,c=>{
  for(let i=0;i<98;i++){
   const x=rand(0,256),y=rand(9,66),dx=rand(-17,17)
   c.strokeStyle=pick(['#657731','#899438','#899d52','#9caa45'])
   c.lineWidth=2;c.beginPath();c.moveTo(x,128);c.quadraticCurveTo(x,89,x+dx,y);c.stroke()
   for(let j=0;j<3;j++){
    c.fillStyle=pick(['#728135','#809442','#a7b353'])
    c.beginPath();c.ellipse(x+dx*.77,y+25+j*17,4,13,j%2?.71:-.7,0,PI*2);c.fill()
   }
   c.fillStyle=blossom?pick(['#f4c831','#ffe147','#f6ed8a']):'#b3b95c'
   c.beginPath();c.ellipse(x+dx,y,blossom?5:2.8,blossom?5:10,dx/60,0,PI*2);c.fill()
  }
 })})
}
function field(x,z,w,d,crop){
 local(x,ground,z,0,()=>{
  box(0,.037,0,w,.07,d,0x798037,road)
  for(const s of [-1,1]){
   box(s*w/2,.083,0,.34,.17,d+.25,0x887242,road)
   box(0,.083,s*d/2,w,.17,.32,0x9a8154,road)
  }
  for(let i=-w/2+.32;i<w/2;i+=.62){
   const h=rand(.53,.88)
   patch(crop,0xffffff,[[i,0,-d/2],[i,0,d/2],[i+.13,h,d/2],[i+.13,h,-d/2]],[0,0,d/1.64,0,d/1.64,1,0,1])
  }
  for(let i=-d/2+.22;i<d/2;i+=.68){
   const h=rand(.52,.78)
   patch(crop,0xffffff,[[-w/2,0,i],[w/2,0,i],[w/2,h,i+.165],[-w/2,h,i+.165]],[0,0,w/1.71,0,w/1.71,1,0,1])
  }
 })
}
function fence(x,z,n){
 for(let j=0;j<=n;j++){
  const X=x+j*1.44
  pole([X,ground,z],[X+rand(-.064,.064),ground+rand(.84,1.13),z],.061,dark)
  if(j===n)continue
  for(const y of [.3,.69]){
   pole([X-.061,ground+y,z],[X+1.51,ground+y,z],.048,oak)
   for(const k of [-1,1])pole([X-.098,ground+y+k*.08,z+.059],[X+.098,ground+y-k*.08,z+.059],.014,straw)
  }
  for(let i=1;i<6;i++)pole([X+i*.24,ground+.21,z],[X+i*.24+.13,ground+.8,z],.018,oak)
 }
 block(x+n*.72,z,n*1.44,.13)
}
function cottage(x,z,s){
 local(x,ground,z,s<0?0:PI,()=>{
  house(7.72,5.7,1,true)
  box(0,2.94,3.65,6.66,.15,2.26,straw,wood,.19)
  for(let i=-34;i<=34;i++){
   const x=i*.096
   pole([x,3.24,2.58],[x,2.77,4.86+.09*sin(i*21)],.049,i%3?straw:0xc8a86b)
  }
  for(const d of [-1,1]){
   box(2.96*d,1.41,4.48,.14,2.82,.14,oak)
   box(d*.52,1.31,2.99,.98,2.62,.16,oak,wood)
   for(const k of [-1,1])box(d*.52,1.31+k*.73,3.12,.98,.127,.08,dark)
   lantern(2.41*d,2.254,4.25)
   for(let n=0;n<4;n++)pole([d*4.45,.09+n*.181,-.42],[d*4.45,.09+n*.181,2.49],.094,oak)
  }
  shadow(0,0,3.18,5,2.4)
 })
 block(x,z-.79*s,9.45,7.48)
}
function millBridge(){
 for(let i=0;i<32;i++){
  const X=70.35+i*.3
  box(X,ground+bridgeRise(X)-.084,0,.3,.166,4.71,pick([oak,0x996942,0x8b633e]),wood,0,0,Math.atan((75-X)*.05))
 }
 for(const s of [-1,1]){
  const point=(i,h)=>[70.2+i*1.2,ground+bridgeRise(70.2+i*1.2)+h,s*2.22]
  for(let i=0;i<=8;i++){
   pole(point(i,-.47),point(i,1.03),.092,dark,true)
   if(i<8)for(const h of [-.22,.41,.921])pole(point(i,h),point(i+1,h),.064,oak,true)
  }
  for(let j=0;j<90;j++)ball(75+3.32*s,ground+.075,rand(-40,40),rand(.19,.42),rand(.13,.32),.51,pick([0x777360,0x83816b,0x969373]),true)
 }
}
export function bridgeRise(x){
 return Math.max(0,.576-.025*(x-75)**2)
}
const blossom=new T.MeshLambertMaterial({side:T.DoubleSide,alphaTest:.33,map:texture(128,128,c=>{
 for(let j=0;j<94;j++){
  const r=55*Math.sqrt(j/94),x=64+r*cos(2.4*j),y=64+r*sin(2.4*j)
  c.fillStyle=['#f8cfc2','#fff6db','#ffecdb','#c87e78'][j%4]
  for(let k=0;k<5;k++){
   c.beginPath();c.arc(x+3*cos(k*1.257),y+3*sin(k*1.257),3,0,2*PI);c.fill()
  }
  c.fillStyle='#e89857';c.fillRect(x-1,y-1,2,2)
 }
})})
function blossomTree(x,z){
 tree(x,z,4.7,false,true)
 let b
 for(let k=0;k<148;k++){
  const t=rand(0,PI*2),r=rand(.63,2.6)
  const h=ground+rand(3.25,5.75)-r*.29
  if(k%6===0){
   b=[x+cos(t)*r,h,z+sin(t)*r]
   pole([x,ground+2.44,z],b,.036,dark,true)
  }
  const X=b[0]+cos(t)*r*.235,Y=b[1]+(h-ground-4)*.29,Z=b[2]+sin(t)*r*.235
  const w=rand(.19,.45),c=pick([0xedc9bb,0xfff0df,0xf3dbcf,0xffe2ce])
  pole(b,[X,Y,Z],.012,oak,true)
  for(const a of [t,t+PI/2]){
   const dx=cos(a)*w,dz=sin(a)*w
   patch(blossom,c,[[X-dx,Y-w,Z-dz],[X+dx,Y-w,Z+dz],[X+dx,Y+w,Z+dz],[X-dx,Y+w,Z-dz]])
  }
 }
}
export function countryside(scene){
 begin()
 const green=sprouts(false),yellow=sprouts(true)
 box(105,ground+.012,0,118,.022,180,0x8c995c,road)
 patch(cartway,0xf3d5a1,[[45,ground+.039,3.53],[124,ground+.039,2.4],[124,ground+.039,-2.4],[45,ground+.039,-3.53]],[0,0,7,0,7,1,0,1])
 for(const s of [-1,1]){
  for(let i=0;i<130;i++){
   const X=rand(46,119),Z=s*rand(2.34,3.73)
   if(abs(X-75)>5.25)ball(X,ground+.035,Z,.189,.083,.126,pick([0xb7a779,0x8e8a57,0xb09b65]),true)
  }
  for(const x of [53,67,96,108])tree(x,4.76*s,rand(5.2,7.55),x===67,true)
  for(const x of [57,89,106])for(let j=0;j<3;j++){
   if(j===0&&(x===57&&s>0||x===89&&s<0))continue
   field(x,s*(10.06+j*12.3),x===57?18.3:14,9,j%2===(s+1)/2?green:yellow)
  }
  for(const x of [50,60.4,82.4,100.85]){
   if(x===50&&s>0||x===82.4&&s<0)continue
   fence(x,4.73*s,4)
  }
  for(let k=0;k<16;k++){
   tree(49+k*5,s*rand(38,52),rand(6,13),false,false)
   tree(rand(117,127),s*rand(.7,36),rand(6,11),false,false)
  }
  for(const x of [82,113])blossomTree(x,4.61*s)
  for(const x of [51,92,104]){
   for(let j=0;j<5;j++)pole([x,ground+1.37,-15.91*s],[x+.43*cos(j*1.257),ground,-15.91*s+.43*sin(j*1.257)],.149,straw)
   person(x+.76,ground,-16.02*s,1.7,1)
  }
 }
 cottage(57,11,1);cottage(87,-11,-1);cottage(118,0,1)
 for(const x of [55,65,89,103])for(const s of [-1,1])cottage(x,rand(38,44)*s,s)
 for(const x of [61,92]){
  const a=x===61?1:-1
  person(x,ground,a*5.22,a<0?0:PI,1)
  block(x,a*5.22,.36,.36)
  for(let j=0;j<3;j++)ball(x-1+j*.45,ground+.205,a*5.3,.24,.28,.239,0xb28b54,true)
 }
 const stream=texture(128,256,c=>{
  c.fillStyle='#659390';c.fillRect(0,0,128,256)
  for(let i=0;i<870;i++){
   c.fillStyle=pick(['#fff8cc38','#cee7dd42','#233f522e','#fdebb821'])
   c.fillRect(rand(0,128),rand(0,256),rand(1,11),rand(1,2.3))
  }
 })
 const water=new T.MeshLambertMaterial({map:stream,side:T.DoubleSide})
 patch(water,0xffffff,[[71.67,ground+.057,50],[78.33,ground+.057,50],[78.33,ground+.057,-50],[71.67,ground+.057,-50]],[0,0,1,0,1,17,0,17])
 millBridge()
 for(const s of [-1,1]){
  const X=75+s*1.08
  for(const k of [-1,1])pole([X,ground, -8+k*1.58],[X,ground+2.5,-8],.119,oak,true)
  pole([X,ground+.4,-8],[X,ground+2.46,-8],.127,dark,true)
 }
 pole([71.6,ground+2.52,-8],[78.7,ground+2.52,-8],.181,dark)
 finish(scene)
 begin()
 for(let j=0;j<24;j++){
  const t=j*PI/12
  const point=(u,r,s)=>[s*.675,r*cos(u),r*sin(u)]
  for(const s of [-1,1]){
   for(const r of [2.21,2.51])pole(point(t,r,s),point(t+PI/12,r,s),.068,dark,true)
   if(j%2===0)pole(point(t,0,s),point(t,2.47,s),.059,oak,true)
  }
  box(0,2.385*cos(t),2.385*sin(t),1.58,.411,.084,0xad7b47,wood,t)
  pole(point(t,2.29,1),point(t,2.29,-1),.044,dark)
 }
 const wheel=finish(scene,false);wheel.position.set(75,ground+2.52,-8)
 return t=>{wheel.rotation.x=t*.382;stream.offset.y=-t*.137}
}
