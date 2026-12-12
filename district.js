import {PI,sin,cos,abs,box,ball,pole,patch,local,wood,wall,road,cartway,shadow,rand,pick} from './craft.js'
import {block,house,flag,eaves,stall,lantern,ground,pagoda,pennant} from './town.js'
import {person} from './life.js'
import {tree} from './grove.js'
import {teaSet,supper,jar} from './wares.js'
import {board} from './gate.js'

const red=0x903a27,dark=0x513222,oak=0x815537,green=0x3f625b,plaster=0xdac9ab
export const lodges=[{x:-86,z:-13,name:'孙家酒楼'},{x:-101,z:13,name:'汴京客栈'}]

function lodge({x,z,name}){
 const s=-Math.sign(z)
 const at=(u,v,w,d)=>block(x+s*u,z+s*v,w,d)
 at(0,-4.93,12,.24);at(0,-3.7,4.26,1.15)
 for(const a of [-1,1]){
  at(a*5.93,0,.22,10)
  at(a*3.8,4.96,4.5,.33)
  at(a*5.59,6.13,.38,.38)
  at(a*3.48,1.96,2.41,2.29)
  at(a*3.48,-1.79,2.41,2.29)
 }
 local(x,ground,z,s===1?0:PI,()=>{
  box(0,.04,0,12,.08,10,0x896747,wood)
  box(0,3.66,-4.98,12,7.32,.22,plaster,wall)
  for(const a of [-1,1]){
   box(a*5.94,3.66,0,.21,7.32,10,plaster,wall)
   for(let i=-2;i<=2;i++){
    box(a*5.8,3.6,i*2.37,.25,7.2,.24,dark,wood)
    if(i||a<0)box(i*2.8,1.92,a*4.88,.21,3.94,.26,dark,wood)
   }
   box(3.79*a,.6,4.91,4.46,1.19,.19,oak,wood)
   box(3.79*a,1.22,4.91,4.58,.083,.42,dark)
   for(let i=0;i<20;i++)box((1.63+i*.219)*a,2.23,4.91,.043,2.15,.06,oak)
   for(let i=0;i<5;i++)box(a*3.79,1.37+i*.46,4.91,4.49,.041,.081,oak)
   box(a*1.53,1.76,4.96,.24,3.51,.28,red,wood)
   for(const v of [-1.79,1.96]){
    const X=a*3.48
    box(X,.89,v,1.71,.107,1.28,oak,wood)
    for(const b of [-1,1]){
     box(X,.445,v+b*.922,1.63,.121,.37,dark,wood)
     for(const c of [-1,1]){
      box(X+.68*c,.458,v+b*.48,.123,.78,.127,dark)
      box(X+.53*c,.249,v+b*.922,.093,.39,.27,oak)
     }
    }
    if(z<0&&a>0&&v>0)supper(X,.945,v)
    else teaSet(X,.945,v)
    lantern(X,2.74,v)
   }
   for(let i=0;i<3;i++){
    box(a*3.69,.72+i*.776,-4.29,3.2,.12,1.04,oak,wood)
    for(let k=-2;k<=2;k++){
     const X=a*3.69+.57*k,y=.986+i*.776
     ball(X,y,-4.19,.217,.24,.205,z<0?dark:green)
     pole([X,y+.17,-4.19],[X,y+.32,-4.19],.115,red)
     box(X,y,-3.989,.135,.135,.012,0xbd5536,wall,0,0,PI/4)
    }
   }
  }
  box(0,.69,-3.7,4.13,1.19,1.25,oak,wood)
  box(0,1.32,-3.7,4.33,.097,1.4,dark,wood)
  for(let k=-3;k<=3;k++)box(k*.519,.69,-3.059,.424,.793,.066,red,wood)
  board(0,2.62,-4.78,name,.62)
  for(let j=-2;j<=2;j++){
   const X=2.8*j
   if(j!==0){
    box(X,3.72,6.14,.257,7.43,.254,red,wood)
    box(X,.22,6.14,.462,.44,.48,0x888075)
    box(X,3.189,6.14,.65,.4,.51,green)
    at(X,6.14,.47,.47)
   }
   for(let i=0;i<3;i++)box(X,6.78+i*.2,5.99+i*.28,.699+i*.39,.174,.7+i*.25,i===1?green:dark,wood)
   if(j!==0)lantern(X,2.66,6.47)
  }
  box(0,3.58,.67,12.68,.28,11.65,dark,wood)
  box(0,3.42,6.421,12.73,.28,.27,green)
  box(0,6.61,6.16,12.34,.31,.28,red)
  for(let i=-5;i<=5;i++){
   const X=i*1.068
   if(abs(i)>=2)box(X,5.21,3.24,1.047,3.22,.21,oak,wood)
   box(X,4.16,6.31,.103,.999,.095,red)
   pole([X-.499,3.86,6.32],[X+.499,4.4,6.32],.039,red,true)
   pole([X+.499,3.86,6.32],[X-.499,4.4,6.32],.039,red,true)
   if(i%2===0)lantern(X,6.04,6.21)
  }
  box(0,4.62,6.31,11.95,.11,.14,dark,wood)
  board(0,3.264,6.71,name,.691)
  for(const a of [-1,1]){
   box(5.7*a,4.59,4.6,.1,.12,3.51,dark)
   box(a*5.74,5.36,-.86,.25,3.72,8.36,plaster,wall)
   box(a*3,4.49,.58,1.62,.11,1.02,oak,wood)
   for(const j of [-1,1])box(a*3+j*.58,4.09,.58,.166,.77,.69,dark)
   if(z<0&&a>0)supper(3,4.552,.58)
   else teaSet(a*3,4.552,.58)
  }
  eaves(15.7,15,7.59,2.64)
  shadow(0,0,5.74,8,1.92)
 })
 person(x+.85,ground+.08,z-2.47*s,s>0?0:PI,0)
 at(.85*s,-2.47,.46,.46)
 person(x-3.6,ground+3.72,z+5.6*s,s>0?0:PI,2)
}

function streetArch(x){
 local(x,ground,0,PI/2,()=>{
  for(const s of [-1,1]){
   box(s*4,3.46,0,.457,6.92,.48,red,wood)
   box(s*4,.56,0,.84,1.12,.84,0x8f8471,wall)
   pole([s*4,4,0],[s*2.67,5.31,0],.13,dark,true)
   for(let k=0;k<3;k++)box(s*4,5.92+k*.25,0,1.06+k*.38,.218,1.42+k*.26,k===1?green:dark,wood)
   lantern(s*3.33,4.346,.63)
   local(0,0,0,s>0?0:PI,()=>board(0,5.77,.372,'汴京大街',.741))
   block(x,4*s,.88,.88)
  }
  for(const h of [5.17,6.28])box(0,h,0,10.25,.33,.62,green,wood)
  box(0,5.74,0,8.21,1,.31,red,wood)
  eaves(12.2,3.56,6.96,1.66)
 })
}
export function district(){
 // Main thoroughfare, two cross lanes and the back streets.
 const y=ground+.024
 patch(road,0xead5b4,[[-141,y-.01,61],[-46,y-.01,61],[-46,y-.01,-61],[-141,y-.01,-61]],[0,0,20,0,20,25,0,25])
 patch(cartway,0xffe7bd,[[-119,y,3.25],[-45,y,3.25],[-45,y,-3.25],[-119,y,-3.25]],[0,0,6,0,6,1,0,1])
 for(let i=0;i<59;i++)for(let j=-2;j<=2;j++){
  const stone=pick([0xab9275,0xc2ad91,0xb29f86,0xb6a68b])
  const x=-45-i*1.244+j*.217,z=(j<0?-1:1)*(2.81+.25*sin(i*34+j*13)+.37*cos(i*7))
  ball(x,y,z,.061,.026,.052,stone,true)
  if(abs(j)===2)box(x,y,Math.sign(j)*3.53,1.22,.048,.536,stone,road)
 }
 streetArch(-71)
 for(const hall of lodges)lodge(hall)
 for(const s of [-1,1]){
  for(const x of [-71,-86,-101,-113]){
   if(s>0&&x===-71||lodges.some(o=>o.x===x&&o.z*s>0))continue
   const w=x===-113?9.4:11.32
   local(x,ground,s*13,s<0?0:PI,()=>house(w,9,x===-113?1:2,false))
   block(x,s*12.31,w,10.54)
  }
  for(let i=0;i<5;i++){
   const x=-67.9-11.31*i
   local(x,ground,s*31,s<0?0:PI,()=>house(11.18,8,i%2+1,false))
   block(x,s*30.32,11.26,9.39)
   tree(x-2,21.38*s,5.68,false,true)
   stall(x+1.88,ground,23.67*s,s<0?0:PI,['布','酒','食','茶','花'][i])
  }
  for(const x of [-81,-91,-96,-106,-112]){
   const kind=pick(['布','茶','鱼','酒','果','食','花'])
   stall(x,ground,s*5.02,s<0?0:PI,kind)
  }
  for(const x of [-68.27,-76.44,-94.1,-109]){
   const z=s*5.94
   local(x,ground,z,s<0?0:PI,()=>{
    box(0,2.26,0,.101,4.52,.11,dark)
    flag(.04,4.4,0,pick(['酒','茶','正店','布庄']),red,.92)
   })
   block(x,z,.25,.23)
   pennant(x,z,s>0?1.26:-1.13,x<-96?0xb85d37:x<-91?0x435f63:0xc18d42)
   jar(x+.54,ground+.02,z,.36)
   jar(x+.96,ground+.02,z-s*.46,.24)
   block(x+.71,z-s*.17,1.044,1.05)
  }
  for(let j=0;j<14;j++){
   let x=rand(-115,-63)
   const z=s*rand(2.78,3.359)
   for(const path of [-79,-86,-101])if(Math.abs(x-path)<1.34)x=path+1.45+Math.abs(x-path)
   person(x,ground,z,s>0?PI:0,j%3)
   block(x,z,.29,.29)
  }
  for(let j=0;j<7;j++)person(-70-j*6.6,ground,19.64*s,rand(0,6),j%3)
  person(-50.25,ground,s*3.18,PI/2)
  person(-62.59,ground,s*3.44,-PI/2)
  for(const i of [-1,1])person(-56+i*2.1,ground+8,s*8,.64*s,2)
 }
 pagoda(-123,0)
 for(const s of [-1,1])for(let i=0;i<4;i++){
  tree(-117-i%2,6.8*s*(i+1),rand(6,10),i%2===1,true)
  local(-123,ground,(11+10*i)*s,PI/2,()=>house(10,7,2,true))
 }
}
export function skyline(){
 for(const s of [-1,1])for(let i=0;i<7;i++){
  local(-69-11*i,ground,s*rand(43,49),0,()=>house(11,10,pick([1,2,3]),true))
  local(-139,ground,s*(3+i*10),PI/2,()=>house(10,10,pick([1,2,3]),true))
 }
}
