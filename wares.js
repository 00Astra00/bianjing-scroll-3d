import {PI,sin,cos,local,box,ball,pole,patch,wood,basic} from './craft.js'
const bamboo=0xc39556,rim=0x86562f,clay=0x804429,jade=0xb4cfc0
function disc(x,y,z,r,h,c){
 pole([x,y,z],[x,y+h,z],r,c)
}
function vessel(x,y,z,rings){
 const pt=(i,[r,h])=>[x+r*cos(i*PI/12),y+h,z+r*sin(i*PI/12)]
 for(let j=1;j<rings.length;j++){
  const a=rings[j-1],b=rings[j]
  for(let i=0;i<24;i++)patch(basic,b[2],[pt(i,a),pt(i,b),pt(i+1,b),pt(i+1,a)])
 }
}
export function jar(x,y,z,r){
 const glaze=0x84452c
 vessel(x,y,z,[[.58,0],[.64,.09,0x492c23],[.91,.61,0x603727],[1,1.23,glaze],[.97,1.44,0x9f5e3a],
  [.78,1.72,glaze],[.52,1.82,0xa66844],[.51,1.91,0x4c3023],[.61,1.94,glaze],[.61,2.03,0x633421],
  [.46,2.06,0xc38759],[.46,1.87,0x5a3925],[.016,1.78,0x221b14]].map(([w,h,c])=>[w*r,h*r,c]))
 for(const a of [0,PI]){
  const p=t=>[x+r*(.93+.13*sin(t))*cos(a),y+r*(1.49+.16*cos(t)),z+.09*r*sin(t)]
  for(let j=0;j<6;j++)pole(p(j*PI/6),p((j+1)*PI/6),r*.066,0x7b4024)
 }
}
function bowl(x,y,z){
 disc(x,y,z,.083,.009,0x719389)
 vessel(x,y,z,[[.082,.006],[.102,.019,jade],[.098,.022,0xd8dabe],[.033,.009,0xc6d3bc],
  [.034,.024,0x88a59f],[.05,.028,0xb1ccb1],[.064,.05,jade],[.076,.09,0xcfdfcb],
  [.078,.095,0x557771],[.081,.107,jade],[.075,.108,0xf3ecd9],[.069,.086,0xa7bc9f],[.001,.086,0xb27325]])
}
function pot(x,y,z,c){
 vessel(x,y,z,[[.082,0],[.083,.021,rim],[.125,.043,c],[.151,.089,c],[.155,.154,c],[.14,.186,c],
  [.092,.216,c],[.098,.229,rim],[.101,.241,c],[.073,.254,c],[.012,.265,c]])
 ball(x,y+.285,z,.031,.03,.031,rim)
 pole([x+.089,y+.114,z],[x+.192,y+.168,z],.038,c)
 pole([x+.179,y+.161,z],[x+.23,y+.222,z],.026,c)
 const p=a=>[x-.127-.096*sin(a),y+.136+.083*cos(a),z]
 for(let j=0;j<7;j++)pole(p(j*PI/7),p((j+1)*PI/7),.018,c)
}
export function teaSet(x,y,z){
 local(x,y,z,0,()=>{
  box(0,.005,0,.63,.008,.995,0x3b6265)
  for(const s of [-1,1]){
   box(.28*s,.01,0,.019,.006,.99,0xe4c188)
   for(const a of [-1,1])bowl(.435*s,0,.256*a)
  }
  box(0,.026,0,.575,.044,.36,0x502818,wood)
  pot(0,.049,0,clay)
  disc(0,.018,-.333,.129,.016,jade)
  for(let j=0;j<3;j++)ball(.068*cos(j*2.094),.064,-.333+.064*sin(j*2.094),.051,.036,.051,0xd9b778)
 })
}
export function supper(x,y,z){
 local(x,y,z,0,()=>{
  box(0,.006,0,1.51,.012,.88,0x395452)
  for(const a of [-1,1])box(.715*a,.013,0,.018,.009,.88,0xdcb16a)
  pot(-.47,.015,.18,clay);bowl(-.476,.015,-.189)
  for(const a of [-1,1]){
   const X=a*.237+.121
   vessel(X,.014,-.07,[[0,0],[.091,.002,0x638a87],[.1,.029,jade],[.154,.063,jade],
    [.2,.136,0xd5e0ca],[.204,.145,0x487577],[.198,.15,jade],[.179,.117,0xdee9d0],[0,.117,a<0?0xe1bb7a:0x976832]])
   for(let i=0;i<13;i++){
    const u=i*2.4,r=.036*Math.sqrt(i)
    ball(X+r*sin(u),.149-r*.066,-.07+r*cos(u),.036,.021,.049,a<0?0xffe7b2:0xe8b759,true,u)
    ball(X+.14*sin(u),.142,-.07+.13*cos(u),.021,.012,.009,0x67823d,true)
   }
  }
  for(const v of [-.39,-.36])pole([-.19,.029,v],[.29,.029,v],.009,0xd8a953)
  disc(.251,.018,.268,.114,.012,jade)
  for(let j=0;j<5;j++)ball(.25+.065*cos(j*1.257),.067,.27+.061*sin(j*1.257),.044,.041,.044,0xf0d4a0)
 })
}
function basket(x,y,z,r,h){
 vessel(x,y,z,[[r,0],[r,h*.16,rim],[r,h*.66,bamboo],[r,h*.72,0xa6713a],[r,h*.91,bamboo],[r,h,rim],[r*.93,h,0xe4ba77],[r*.93,h*.87,rim],[.001,h*.87,0x855f38]])
 for(let i=0;i<12;i++){
  const a=i*PI/6
  box(x+r*cos(a),y+h*.52,z+r*sin(a),.012,h,.032,0xd5b072,basic,0,-a)
 }
}
export function goods(kind,w){
 for(const k of [-1,0,1])local(k*w*.3,1.005,.08,0,()=>{
  if(kind==='果'){
   const r=w*.131
   basket(0,0,0,r,.16)
   const color=[0xc45329,0xe5a937,0x95a73c][k+1]
   for(let n=0;n<3;n++){
    const count=[10,6,1][n]
    for(let j=0;j<count;j++){
     const a=j*PI*2/count+n*.48,x=cos(a)*r*(.72-.36*n),z=sin(a)*r*(.72-.36*n),y=.18+n*r*.27
     ball(x,y,z,r*.22,r*.216,r*.22,color)
     if(j%2===0)ball(x+.023,y+r*.22,z,.052,.014,.022,0x536730,false,.45)
    }
   }
  }else if(kind==='茶'){
   pot(0,0,-.035,[clay,jade,0x495b58][k+1])
   for(const s of [-1,1])bowl(.156*s,0,.245)
  }else if(kind==='食'){
   const h=.15*(2+k)
   for(let i=0;i<=k+1;i++)basket(0,.15*i,0,.365,.145)
   for(let i=0;i<7;i++){
    const a=i*PI/3,x=i===6?0:.213*cos(a),z=i===6?0:.213*sin(a)
    ball(x,h+.048,z,.099,.075,.099,0xf7deb0)
    for(let j=0;j<5;j++)ball(x+.026*cos(j*1.257),h+.113,z+.026*sin(j*1.257),.024,.021,.024,0xf2d4a3)
   }
  }else if(kind==='鱼'){
   box(0,.054,0,.91,.1,1.01,0xab8053,wood)
   for(let j=-1;j<=1;j++){
    const z=j*.286
    ball(.042,.16,z,.276,.059,.103,0x859da2)
    ball(.047,.202,z,.232,.023,.061,0x638188)
    ball(.24,.202,z+.033,.016,.013,.016,0x232021)
    patch(basic,0x4b6975,[[-.16,.17,z],[-.376,.17,z+.102],[-.376,.17,z-.102]])
   }
  }else if(kind==='布'){
   const colors=[0x536378,0xd39e59,0xa74431,0x82a286,0xe6ceb0]
   for(let j=0;j<4;j++){
    const c=colors[(k+j+1)%5],y=.063+j*.125
    box(0,y,0,.79,.121,.88,c)
    for(const s of [-1,1])box(.29*s,y,.445,.023,.118,.014,0xead09e)
   }
   pole([-.38,.62,0],[.38,.62,0],.116,colors[1-k])
  }else if(kind==='酒'){
   for(const z of [-.26,.26]){
    ball(0,.246,z,.263,.267,.263,0x614535)
    disc(0,.423,z,.145,.1,0x3a3027)
    disc(0,.505,z,.169,.056,0x9e301d)
    box(0,.26,z+.255,.149,.149,.018,0xb33f23,basic,0,0,PI/4)
   }
  }else{
   basket(0,0,0,.23,.27)
   for(let j=0;j<13;j++){
    const a=j*2.4,x=.1*(j%5)*sin(a),z=.1*(j%5)*cos(a),y=.92-(j%5)*.081
    pole([0,.22,0],[x,y,z],.012,0x557142)
    ball(x*.65,y*.74,z*.72,.12,.031,.043,0x768f50,false,sin(a))
    for(let p=0;p<5;p++)ball(x+.058*cos(p*1.26),y+.035*sin(p*1.26),z+.045*sin(p*1.26),.056,.046,.051,[0xf3ddb3,0xd27f72,0xa93435][k+1],true)
    ball(x,y+.03,z+.04,.035,.035,.035,0xffc244)
   }
  }
 })
}
