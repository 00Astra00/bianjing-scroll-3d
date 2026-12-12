import {T,PI,sin,cos,rand,pick,texture,local,branch,shadow,patch,ball,basic} from './craft.js'
import {ground,block} from './town.js'
import {weather} from './weather.js'

const clump=new T.MeshLambertMaterial({map:texture(192,192,(c,w,h)=>{
 for(let i=0;i<390;i++){
  const t=rand(0,2*PI),r=rand(0,89)
  c.fillStyle=pick(['#cfd4ae','#fbffd4','#dee5ba','#abb782','#eff1c3'])
  c.beginPath();c.ellipse(96+r*cos(t),96+r*sin(t),rand(2.8,7.5),rand(1.5,3.5),t+.76,0,2*PI);c.fill()
 }
}),alphaTest:.44,side:T.DoubleSide})
const leaves=clump.clone()
leaves.onBeforeCompile=shader=>{
 shader.uniforms.windTime=weather.clock
 shader.uniforms.rain=weather.rain
 shader.vertexShader='uniform float windTime,rain;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  vec3 transformed=position;
  float a=windTime*1.51+position.x*.41+position.z*.27;
  transformed.x+=(1.-uv.y)*(.13*sin(a)+.042*cos(a*2.7)+rain*.16);
  transformed.z+=(1.-uv.y)*.08*sin(a*.84);`)
}
leaves.map=texture(128,512,c=>{
 for(let j=0;j<8;j++){
  const x=rand(11,118),h=rand(265,504)
  c.strokeStyle='#887247';c.lineWidth=1.2;c.beginPath();c.moveTo(64,0)
  for(let i=0;i<h;i+=7){
   const u=64+(x-64)*(i/h)**.8+sin(i*.047+j)*5
   c.lineTo(u,i)
   c.save();c.translate(u,i);c.rotate((i%2?1:-1)*rand(.13,.74));c.fillStyle=pick(['#ffffdc','#c5cd8d','#cad6a4','#ebf2bb'])
   const l=rand(10,29)
   const leaf=new Path2D()
   leaf.moveTo(0,0);leaf.quadraticCurveTo(-4,l*.55,1,l);leaf.quadraticCurveTo(3,l*.28,0,0);c.fill(leaf);c.restore()
  }
  c.stroke()
 }
})
function crown(x,y,z,r,c){
 for(let i=0;i<6;i++){
  const u=rand(0,PI*2),dx=cos(u)*r,dz=sin(u)*r,a=rand(-.88,.88)*r
  patch(clump,c,[[x-dx,y-r*.64+a,z-dz],[x+dx,y-r*.64-a,z+dz],[x+dx,y+r*.64-a,z+dz],[x-dx,y+r*.64+a,z-dz]])
 }
}
function spray(a,b,col){
 const angle=b[0]*13+b[1]*3.1,r=.29+.19*sin(angle)
 const u=cos(angle)*r,v=sin(angle)*r
 patch(clump,col,[[a[0]-u,a[1]-.22,a[2]-v],[b[0]+u,b[1]-.28,b[2]+v],[b[0]+u,b[1]+.27,b[2]+v],[a[0]-u,a[1]+.22,a[2]-v]])
}
export function tree(x,z,h,willow,near){
 const col=pick(willow?[0xbac464,0xc1bc62,0x9eaf54,0xb5b661,0xa8b662]:[0x98a45b,0xa4aa6b,0x899f63,0x7a9457,0x6b9056,0x668560]),bark=0x5c4332
 local(x,ground,z,0,()=>{
  if(willow)h*=1.21
  let a=[0,-.12,0]
  if(near)for(let j=0;j<8;j++){
   const u=j*PI/4
   branch([.09*cos(u),.38,.09*sin(u)],[.88*cos(u),-.09,.88*sin(u)],h*.021,bark)
  }
  for(let i=1;i<=4;i++){
   const b=[a[0]*.64+rand(-.33,.33),h*i*.168,a[2]*.65+rand(-.34,.34)]
   branch(a,b,h*(.043-i*.007),bark)
   if(near)for(let k=0;k<8;k++){
    const angle=k*PI/4,r=h*(.043-i*.007)
    const offset=(p,d)=>[p[0]+r*d*cos(angle),p[1],p[2]+r*d*sin(angle)]
    branch(offset(a,.91),offset(b,.53),r*.122,k%2?0x473022:0x845e41)
   }
   a=b
   if(i<2)continue
   for(let j=0;j<4;j++){
    const u=(j+i/3)*1.571,r=rand(.245,.43)*h,X=cos(u)*r,Z=sin(u)*r,Y=h*(.33+i*.155)+rand(-.6,.65)
    const mid=[X*.51,Y-.95,Z*.51]
    branch(a,mid,h*.016,bark);branch(mid,[X,Y,Z],h*.009,bark)
    if(!willow)crown(X,Y,Z,h*(near?.181:.224),col)
    else spray(mid,[X,Y,Z],col)
    if(!near)continue
    const fork=[X*.68-.46*sin(u),Y+.41,Z*.68+.46*cos(u)]
    branch(mid,fork,.041,bark)
    if(!willow)crown(...fork,h*.146,col)
    for(const d of [-1,1]){
     const end=[fork[0]+d*.62*cos(u),Y+.79+.19*cos(X+d),fork[2]+.68*sin(u)]
     branch(fork,end,.018,0x755134)
     if(willow){
      spray(fork,end,col)
      patch(leaves,col,[[end[0]-.33,Y-.7,end[2]],[end[0]+.36,Y-.7,end[2]],[end[0]+.37,end[1],end[2]],[end[0]-.37,end[1],end[2]]])
     }
    }
    if(willow)for(let k=0;k<8;k++){
     const p=X+rand(-1.14,1.14),q=Z+rand(-1.14,1.14),y=Y+rand(-.39,.5),l=rand(1.4,4.2),w=rand(.25,.62),d=rand(-.43,.42)
     const elbow=[X+(p-X)*.51,(Y+y)*.5+.22,Z+(q-Z)*.51]
     const tip=[p*.83+X*.17,y+.14,q*.83+Z*.17]
     branch([X,Y,Z],elbow,.018,bark)
     branch(elbow,tip,.012,bark)
     branch(tip,[p,y,q],.008,bark)
     spray(elbow,tip,col)
     if(k%2===0)spray([X,Y,Z],elbow,col)
     patch(leaves,k%3?col:0xd8c878,[[p-w+.14,y-l,q-d],[p+w+.14,y-l,q+d],[p+w,y,q+d],[p-w,y,q-d]])
    }
   }
  }
  if(near){
   shadow(0,0,0,2.42,2.86)
   for(let i=0;i<18;i++)ball(rand(-.82,.82),.038,rand(-.77,.77),rand(.1,.32),rand(.11,.32),.27,pick([0x999277,0x887d69,0x828158]),true)
  }
 })
 if(near)block(x,z,1.22,1.22)
}
export function grove(){
 for(const s of [-1,1]){
  for(const z of [-43,-33,-17,-6.4,7.5,21,32,44])tree(s*16.96,z,rand(5.3,7.5),true,true)
  for(const z of [-24,16,37])tree(s*23.65,z,rand(5.4,7.6),false,true)
  for(let i=0;i<32;i++)tree(s*rand(14,37),pick([-1,1])*rand(49,113),rand(7,16),false,false)
  for(let i=0;i<340;i++){
   const z=rand(-58,58),x=s*rand(15.36,15.96)
   ball(x,.045,z,rand(.27,.69),rand(.17,.61),rand(.25,.66),pick([0x716e56,0x717669,0x848060,0x535949]),true)
   for(let j=0;j<4;j++){
    const X=x+rand(-.44,.44)
    const c=pick([0xb2a651,0x819344]),h=rand(.52,1.2)
    for(let k=-2;k<=2;k++){
     const d=k*.11+.06*sin(z*4)
     patch(basic,c,[[X-.033,.12,z],[X+.037,.12,z+.041],[X+d,h-.08*Math.abs(k),z+.11*cos(i+k)]])
    }
   }
  }
 }
}
