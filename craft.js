import * as T from './package/build/three.module.min.js'
export {T}
export const {sin,cos,PI,sqrt,abs,max,min,pow}=Math, V=(...p)=>new T.Vector3(...p)
let seed=4137
export function rand(a=0,b=1){seed=seed*16807%2147483647;return a+(b-a)*seed/2147483647}
export const pick=a=>a[Math.floor(rand(0,a.length))]

export function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function grain(type){
 return texture(512,512,(c,w,h)=>{
  c.fillStyle='#faf6ec';c.fillRect(0,0,w,h)
  for(let i=0;i<35000;i++){
   c.fillStyle=pick(['#4c321612','#90735422','#34281413','#fff8'])
   c.fillRect(rand(0,w),rand(0,h),rand(1,4),rand(1,3))
  }
  if(type==='wood')for(let i=0;i<1600;i++){
   c.fillStyle=pick(['#4d220720','#431a0a13','#75472218','#fff5'])
   c.fillRect(rand(-120,w),rand(0,h),rand(12,220),rand(.35,2.5))
  }
  if(type==='wood'){
   const saved=seed
   const grain=(x,y)=>y+3*sin(x*.024+y*.042)+1.2*sin(x*.062+y*.08)+9*sin(x*.0123+y*.006)
   for(let i=0;i<2300;i++){
    const x=rand(-170,w),y=rand(-15,h+15),len=rand(13,215)
    c.strokeStyle=pick(['#4a290f44','#40190129','#481f0b52','#ffffe581'])
    c.lineWidth=rand(.25,1.62);c.beginPath()
    for(let j=0;j<=len;j+=4)c.lineTo(x+j,grain(x+j,y)+rand(-.25,.25))
    c.stroke()
   }
   for(let i=0;i<8;i++){
    const x=rand(34,w-34),y=rand(14,h-14)
    for(let j=0;j<7;j++){
     c.strokeStyle=j?'#613f273e':'#33170784';c.lineWidth=j?1:4
     c.beginPath();c.ellipse(x,y,6+j*4,2+j*1.23,.062,0,2*PI);c.stroke()
    }
   }
   seed=saved
  }
  if(type==='tile')for(let j=0;j<8;j++){
   for(let i=0;i<12;i++){
    const x=i*w/12,y=j*64,g=c.createLinearGradient(x,y,x+w/12,y)
    ;['#88867c','#c6c4be','#e9e8e0','#928f85','#686762','#d7d4cf'].forEach((v,k)=>g.addColorStop([0,.26,.68,.78,.91,1][k],v))
    c.fillStyle=g;c.fillRect(x,y,44,64)
    c.fillStyle='rgba(17,18,16,'+rand(.0,.17)+')';c.fillRect(x,y,43,64)
    c.fillStyle='#292b287a';c.fillRect(x,y,43,4)
    c.fillStyle='#fafafa6a';c.fillRect(x,y+60,43,4)
   }
  }
  if(type==='road')for(let i=0;i<1700;i++){
   const x=rand(0,w),y=rand(0,h)
   c.fillStyle=pick(['#8a66401b','#82522f13','#fff7','#533b1e30']);c.beginPath();c.ellipse(x,y,rand(.3,6),rand(.3,3.5),rand(0,4),0,7);c.fill()
  }
  if(type==='road'||type==='wall'){
   const saved=seed
   for(const size of [128,64,24,9]){
    const g=document.createElement('canvas');g.width=g.height=size
    const gc=g.getContext('2d')
    for(let i=0;i<size;i++)for(let j=0;j<size;j++){
     gc.fillStyle='rgba(79,53,27,'+rand(0,type==='road'?.187:.124)+')'
     gc.fillRect(i,j,1,1)
    }
    c.drawImage(g,0,0,w,h)
   }
   seed=saved
  }
 })
}
function mat(map,extra={}){return new T.MeshLambertMaterial({map,side:T.DoubleSide,...extra})}
export const basic=mat(null),wood=mat(grain('wood')),roof=mat(grain('tile')),road=mat(grain('road')),wall=mat(grain('wall'))
export const cartway=mat(texture(1536,768,(c,w,h)=>{
 const saved=seed
 c.drawImage(road.map.image,0,0,w,h)
 for(let j=0;j<4;j++){
  const offset=[-71,18,63,-7][j]
  for(const s of [-1,1])for(let i=0;i<65;i++){
   const x0=rand(-295,w),l=rand(41,320),a=rand(-9,9)
   c.strokeStyle=i%3?'#603c2014':'#fff2c224'
   c.lineWidth=rand(1.3,5);c.beginPath()
   for(let x=x0;x<x0+l;x+=6){
    const phase=x*2*PI/w
    c.lineTo(x,h/2+offset+s*91+a+11*sin(phase+j)+4*cos(phase*3-j)+rand(-.6,.6))
   }
   c.stroke()
  }
 }
 for(let i=0;i<10400;i++){
  const x=rand(0,w),y=rand(0,h),r=rand(.34,1.85)*(1+abs(y-h/2)*.003)
  c.fillStyle='#67492352';c.fillRect(x-1,y,r*1.5,r)
  c.fillStyle=pick(['#fff3c987','#84624167','#f6d4a875']);c.fillRect(x,y-1,r,r)
 }
 seed=saved
}))
// Follow the longest axis of each timber. Keep knots and worn edges at world scale.
wood.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec2 plankEdge;\n'+shader.vertexShader.replace('#include <map_vertex>',`
  #include <map_vertex>
  vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 size=abs(normal.x)>.5?dim.zy:abs(normal.y)>.5?dim.xz:dim.xy;
  vec2 board=uv*size;
  plankEdge=min(board,size-board);
  vMapUv=(size.x>size.y?board:board.yx)*vec2(.36,1.5)+instanceMatrix[3].xy*.41;`)
 shader.fragmentShader='varying vec2 plankEdge;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  float edge=min(plankEdge.x,plankEdge.y);
  diffuseColor.rgb*=.95+.42*(1.-smoothstep(.001,.011,edge))-.17*(1.-smoothstep(.012,.035,edge));`)
}
export const smudge=new T.MeshBasicMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,0,32,32,32)
 g.addColorStop(0,'#2a160ddb');g.addColorStop(.55,'#281d185a');g.addColorStop(1,'#30221400');c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
const signs=new Map()
export function label(word){
 if(!signs.has(word))signs.set(word,mat(texture(192,192*word.length,(c,w,h)=>{
  c.fillStyle='#fff7df';c.fillRect(0,0,w,h);c.lineWidth=5;c.strokeStyle='#973722';c.strokeRect(9,9,w-18,h-18)
  c.fillStyle='#2a2219';c.textAlign='center';c.textBaseline='middle';c.font='156px Brush,STXingkai,KaiTi,serif'
  Array.from(word).forEach((v,i)=>c.fillText(v,96,192*(i+.51)))
 })))
 return signs.get(word)
}

const block=new T.BoxGeometry(),orb=new T.SphereGeometry(1,9,6),rough=new T.DodecahedronGeometry(1),rod=new T.CylinderGeometry(1,1,1,8),up=V(0,1,0)
const color=new T.Color(),m=new T.Matrix4(),s=V(),q=new T.Quaternion(),e=new T.Euler()
let batch,frame=new T.Matrix4()
export function begin(){batch={items:new Map(),skins:new Map()};frame.identity()}
export function local(x,y,z,turn,fn){
 const parent=frame
 frame=new T.Matrix4().makeRotationY(turn).setPosition(x,y,z).premultiply(parent)
 fn();frame=parent
}
function item(geo,material,c,x,y,z,w,h,d,rot){
 let types=batch.items.get(material)
 if(!types)batch.items.set(material,types=new Map())
 let a=types.get(geo)
 if(!a)types.set(geo,a=[])
 m.compose(s.set(x,y,z),rot,s2.set(w,h,d)).premultiply(frame)
 a.push(...m.elements);color.set(c).toArray(a,a.length)
}
const s2=V()
export function box(x,y,z,w,h,d,c,material=basic,rx=0,ry=0,rz=0){item(block,material,c,x,y,z,w,h,d,q.setFromEuler(e.set(rx,ry,rz,'YXZ')))}
export function ball(x,y,z,w,h,d,c,low=false,rz=0,material=basic){item(low?rough:orb,material,c,x,y,z,w,h,d,q.setFromAxisAngle(zDir,rz))}
const zDir=V(0,0,1)
const limb=new T.CylinderGeometry(.55,1,1,7,1,true)
export function branch(a,b,r,c){
 const v=V(...b).sub(V(...a)),h=v.length()
 item(limb,basic,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,h*1.085,r,q.setFromUnitVectors(up,v.normalize()))
}
const loop=new T.TorusGeometry(1,.085,5,20)
export function hoop(x,y,z,r,c,horizontal=false){
 item(loop,basic,c,x,y,z,r,r,r,q.setFromEuler(e.set(horizontal?PI/2:0,0,0)))
}
export function pole(a,b,r,c,square=false,depth=r){
 const v=V(...b).sub(V(...a)),l=v.length()
 q.setFromUnitVectors(up,v.normalize())
 item(square?block:rod,square?wood:basic,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,(square?2:1)*r,l,(square?2:1)*depth,q)
}
export function patch(material,c,points,uv=[0,0,1,0,1,1,0,1]){
 let a=batch.skins.get(material)
 if(!a)batch.skins.set(material,a={p:[],u:[],color:[],index:[]})
 const k=a.p.length/3
 color.set(c)
 for(let i=0;i<points.length;i++){
  s.fromArray(points[i]).applyMatrix4(frame).toArray(a.p,a.p.length)
  a.u.push(uv[2*i],uv[2*i+1]);color.toArray(a.color,a.color.length)
 }
 a.index.push(k,k+1,k+2)
 if(points.length===4)a.index.push(k,k+2,k+3)
}
export function shadow(x,y,z,w,d){
 patch(smudge,0xffffff,[[x-w,y+.018,z+d],[x+w,y+.018,z+d],[x+w,y+.018,z-d],[x-w,y+.018,z-d]])
}
export function finish(parent,cast=true){
 const group=new T.Group();parent.add(group)
 function add(mesh){
  mesh.castShadow=cast&&!mesh.material.transparent;mesh.receiveShadow=!mesh.material.transparent
  group.add(mesh)
 }
 for(const [material,types] of batch.items)for(const [geo,a] of types){
  const obj=new T.InstancedMesh(geo,material,a.length/19)
  for(let i=0;i<a.length;i+=19){obj.setMatrixAt(i/19,m.fromArray(a,i));obj.setColorAt(i/19,color.fromArray(a,i+16))}
  add(obj)
 }
 for(const [material,a] of batch.skins){
  const g=new T.BufferGeometry()
  for(const [n,v,stride] of [['position',a.p,3],['uv',a.u,2],['color',a.color,3]])g.setAttribute(n,new T.Float32BufferAttribute(v,stride))
  g.setIndex(a.index);g.computeVertexNormals()
  const mat=material.clone();mat.vertexColors=true
  if(material!==wood)mat.onBeforeCompile=material.onBeforeCompile
  add(new T.Mesh(g,mat))
 }
 batch=null;return group
}
