import {PI,sin,cos,abs,min,max} from './craft.js'
import {deck,ground,edge,half,rail,blocks,stalls} from './town.js'
import {soundscape} from './sound.js'
import {lodges} from './district.js'
import {bridgeRise} from './fields.js'
import {weather,skyTime,setSky} from './weather.js'
import {photo} from './lens.js'
import {album,meet} from './album.js'
import {previous,remember,itinerary,guide,marks,ready,finishScroll} from './journey.js'
const $=id=>document.getElementById(id),canvas=$('world'),state=document.body.dataset,keys=new Set(),help=$('help')
const touch=matchMedia('(pointer:coarse)').matches
const clamp=(x,a,b)=>min(b,max(a,x))
let x,z,yaw,pitch,bob,altitude,speedY,eye,audio
let vx=0,vz=0,sway=0
let trip
export let story=-1
export let rider=null,sheltered=false
let cash=12,cake=false
export let fishing=null,finale=-1
let tale=-1,choice,saveTimer=0
let seat,action
let loft,wallHeight=0,region=1
const regions=[
 {center:75,orbit:-1.03,x:60,yaw:-1.3,pitch:.03},
 {center:0,orbit:-.64,x:24,yaw:PI/2,pitch:.213},
 {center:-56,orbit:1.09,x:-38,yaw:PI/2,pitch:.25},
 {center:-90,orbit:1.11,x:-64,yaw:PI/2,pitch:.1}
]
const tabs=[...$('regions').querySelectorAll('[data-region]')]
let orbit=-.64,lift=.54,radius=51,drag,joyX=0,joyZ=0,stickId,tipTimer
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let currentCam,photoFrom,scrollX=0
function saveWalk(){
 if(x===undefined||state.mode==='home')return
 const facing=trip||seat||{yaw,pitch}
 remember({x,z,yaw:facing.yaw,pitch:facing.pitch,cash,cake,sky:skyTime(),wallHeight,loft})
 saveTimer=0
}
window.addEventListener('pagehide',saveWalk)
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveWalk()})
$('continue').hidden=!previous()
$('continue').onclick=()=>{
 const p=previous()
 resetWalk()
 x=p.x;z=p.z;yaw=p.yaw;pitch=p.pitch;wallHeight=p.wallHeight;loft=p.loft
 setSky(p.sky)
 hint('已接续上次的游程')
}
if(previous()){
 cash=previous().cash;cake=previous().cake
}
$('trail').onclick=$('route').onclick=()=>{
 clearInput()
 if(document.pointerLockElement)document.exitPointerLock()
 itinerary(cash,cake,([X,Z,heading,tilt])=>{
  photo.active=false
  resetWalk()
  x=X;z=Z;yaw=heading;pitch=tilt
  hint(touch?'轻触下方提示互动':'按 E 互动　F 使用第二项操作　L 打开游记')
  saveWalk()
 })
}
$('journey').onclose=saveWalk
function focusScroll(){
 const center=[.873,.504,.18,.104][state.mode==='map'?region:trip||story>=0?1:x>45?0:x< -66?3:x< -38?2:1]
 slide(center)
}
function slide(fraction){
 const img=$('scroll'),width=img.clientHeight*14400/675
 scrollX=clamp(fraction,0,1)
 img.style.objectPosition=clamp((scrollX*width-img.clientWidth*.5)/max(1,width-img.clientWidth),0,1)*100+'% 50%'
}
function original(on){
 $('original').hidden=!on;$('compare').setAttribute('aria-pressed',on)
 if(on){
  clearInput()
  if(document.pointerLockElement)document.exitPointerLock()
  focusScroll()
 }
}
$('compare').onclick=()=>original($('original').hidden)
$('roll').onclick=()=>original(false)
$('scroll').onpointerdown=e=>$('scroll').setPointerCapture(e.pointerId)
$('scroll').onpointermove=e=>{
 if($('scroll').hasPointerCapture(e.pointerId))slide(scrollX-e.movementX/($('scroll').clientHeight*14400/675))
}
$('camera').onclick=()=>{
 if(photo.active){
  photo.active=false;mode(photoFrom);return
 }
 if(!currentCam||state.mode==='home')return
 photoFrom=state.mode
 photo.active=true
 $('zoom').value=currentCam.fov;photo.fov=Number($('zoom').value)
 photo.ink=photoFrom==='map'
 $('inkMode').setAttribute('aria-pressed',photo.ink)
 currentCam.rotation.reorder('YXZ')
 mode('photo')
 stick.hidden=false
 hint(touch?'滑动环顾　摇杆沿视线飞行':'拖动环顾　 WASD 飞行　 E / Q 升降　 I 水墨　 K 保存　 P 返回')
}
$('return').onclick=$('camera').onclick
function clearInput(){
 vx=vz=sway=0
 keys.clear();joyX=joyZ=0;drag=stickId=null;$('stick').firstElementChild.style.transform=''
}
function hint(str){
 clearTimeout(tipTimer);$('tips').textContent=str;$('tips').style.opacity=1
 tipTimer=setTimeout(()=>$('tips').style.opacity=0,5200)
}
function mode(name){
 original(false)
 if(name==='home'){
  saveWalk();$('continue').hidden=!previous()
  leaveView();trip=null
 }
 $('act').hidden=$('buy').hidden=$('purse').hidden=true
 clearInput();state.mode=name;delete state.hide
 if(name!=='walk'&&document.pointerLockElement)document.exitPointerLock()
 if(name==='walk')hint(touch?'左侧摇杆行走　滑动转向':'WASD 行走　 Shift 加速　 L 游记　 Tab 俯瞰　 Esc 释放鼠标')
 if(name==='map')hint(touch?'拖动旋转　点击地图图标返回':'拖动旋转　 滚轮缩放　 1–4 选景　 Tab 回到原地')
}
function lock(){
 if(!touch&&!document.pointerLockElement&&canvas.requestPointerLock)canvas.requestPointerLock()?.catch(()=>hint('按住鼠标拖动转向'))
}
function changeView(){
 if(state.mode==='home'||help.open)return
 if(state.mode==='map'){mode('walk');lock();return}
 select(trip||story>=0?1:x>=46?0:x<-66?3:x<-38?2:1)
 mode('map')
}
function select(i){
 region=i;orbit=regions[i].orbit;lift=.54;radius=i===2?43:51
 tabs.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
 if(!$('original').hidden)focusScroll()
}
tabs.forEach((btn,i)=>btn.onclick=()=>select(i))
$('arrive').onclick=()=>resetWalk(region)
function resetWalk(i=1){
 leaveView()
 trip=seat=loft=rider=null;story=-1;wallHeight=0
 const dest=regions[i]
 x=dest.x;z=0;yaw=dest.yaw;pitch=dest.pitch;bob=0;altitude=0;speedY=0;eye=1.62
 mode('walk');lock()
 if(i===3)hint('沿街可进酒楼与客栈，城门内侧有石阶登楼。')
}
function sail(){
 if(state.mode!=='walk')return
 rider=null
 leaveView()
 clearInput()
 if(trip){
  yaw=trip.yaw;pitch=trip.pitch;trip=null
  hint('已回到原地')
 }else{
  trip={yaw,pitch,z:-28}
  yaw=PI;pitch=.065
  hint(touch?'滑动环顾　再次轻触船形图标返回':'移动鼠标环顾　按 B 返回原地')
 }
}
function look(dx,dy){
 if(photo.active){
  currentCam.rotation.y-=dx*.00255
  currentCam.rotation.x=clamp(currentCam.rotation.x-dy*.00255,-1.56,1.56)
 }else if(state.mode==='walk'&&story<0&&!fishing&&tale<0&&finale<0){
  yaw-=dx*.00255;pitch=clamp(pitch-dy*.00255,-1.43,1.43)
 }else if(state.mode==='map'){
  orbit-=dx*.005;lift=clamp(lift+dy*.004,.35,1.42)
 }
}
canvas.onpointerdown=e=>{
 if(document.pointerLockElement||state.mode==='home')return
 canvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,d:0}
}
canvas.onpointermove=e=>{
 if(drag?.id!==e.pointerId||document.pointerLockElement)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.d+=abs(dx)+abs(dy);drag.x=e.clientX;drag.y=e.clientY
 look(dx,dy)
}
canvas.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 if(drag.d<5&&state.mode==='walk'&&e.pointerType==='mouse')lock()
 drag=null
}
canvas.onpointercancel=()=>drag=null
document.onmousemove=e=>{if(document.pointerLockElement===canvas)look(e.movementX,e.movementY)}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&state.mode==='walk'){delete state.hide;clearInput();hint('点击画面继续环顾　或按住拖动转向')}}
canvas.onwheel=e=>{
 if(state.mode==='map')radius=clamp(radius+e.deltaY*.035,23,83)
 if(photo.active)$('zoom').value=photo.fov=clamp(photo.fov+e.deltaY*.04,20,95)
}
const stick=$('stick')
if(touch)stick.className='touch'
stick.onpointerdown=e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);stick.onpointermove(e)}
stick.onpointermove=e=>{
 if(stickId!==e.pointerId)return
 const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-54,dz=e.clientY-b.top-54,l=max(36,Math.hypot(dx,dz))
 joyX=dx/l;joyZ=dz/l;stick.firstElementChild.style.transform='translate('+joyX*33+'px,'+joyZ*33+'px)'
}
stick.onpointerup=stick.onpointercancel=()=>{stickId=null;joyX=joyZ=0;stick.firstElementChild.style.transform=''}
window.onblur=clearInput
window.addEventListener('keydown',e=>{
 if($('ending').open)return
 if($('journey').open){
  if(e.code==='KeyL'&&!e.repeat)$('journey').close()
  return
 }
 if($('book').open){
  if(e.code==='KeyJ'&&!e.repeat)$('book').close()
  return
 }
 if(help.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(state.mode==='home'){
  if(e.code==='Enter'&&document.activeElement===document.body)$('enter').click()
  return
 }
 if(e.code==='KeyL'&&!e.repeat){$('route').click();return}
 if(e.code==='KeyP'&&!e.repeat){$('camera').click();return}
 if(e.code==='KeyJ'&&!e.repeat){$('journal').click();return}
 if(e.code==='KeyG'&&!e.repeat){$('compare').click();return}
 if(e.code==='KeyH'&&!e.repeat){if('hide' in state)delete state.hide;else state.hide='';return}
 if(e.code==='KeyT'&&!e.repeat)$('time').click()
 if(e.code==='KeyY'&&!e.repeat)$('climate').click()
 if(photo.active){
  if(e.code==='KeyI'&&!e.repeat)$('inkMode').click()
  if(e.code==='KeyK'&&!e.repeat)$('save').click()
  if(e.code==='Escape')$('camera').click()
  else keys.add(e.code)
  return
 }
 if(e.code==='Tab'){e.preventDefault();if(!e.repeat)changeView();return}
 if(state.mode==='map'){
  if(/^Digit[1-4]$/.test(e.code))select(Number(e.code.slice(-1))-1)
  if(e.code==='Enter'){e.preventDefault();if(!e.repeat)resetWalk(region);return}
 }
 if(e.code==='KeyR'){resetWalk();return}
 if(e.code==='KeyB'&&!e.repeat)sail()
 if(e.code==='Escape')delete state.hide
 if(state.mode!=='walk')return
 if(e.code==='KeyE'&&!e.repeat){interact();return}
 if(e.code==='KeyF'&&!e.repeat){buy();return}
 if(!e.repeat&&(seat||story>=0||fishing||finale>=0)&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(e.code))leaveView()
 if(fishing||finale>=0)return
 if(trip||seat||story>=0)return
 if(e.code==='Space'){
  e.preventDefault()
  if(!rider&&altitude===0&&!e.repeat)speedY=4
 }
 keys.add(e.code)
})
window.onkeyup=e=>keys.delete(e.code)
$('enter').onclick=()=>resetWalk()
$('back').onclick=()=>mode('home')
$('view').onclick=changeView
$('sail').onclick=sail
$('act').onclick=interact
$('journal').onclick=()=>{
 clearInput()
 if(document.pointerLockElement)document.exitPointerLock()
 album()
}
$('buy').onclick=buy
$('info').onclick=()=>{
 clearInput()
 if(document.pointerLockElement)document.exitPointerLock()
 help.showModal()
}
$('close').onclick=()=>help.close()
$('full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen()
 else await document.documentElement.requestFullscreen()
}
if(!document.fullscreenEnabled)$('full').style.display='none'
$('sound').onclick=()=>{
 audio??=soundscape()
 const on=$('sound').classList.toggle('on')
 $('sound').title=on?'关闭环境音':'开启环境音';$('sound').setAttribute('aria-pressed',String(on))
 audio.toggle(on)
}
function tea(X,Z){return abs(X)>27.25&&abs(X)<37.1&&abs(Z+Math.sign(X)*9)<3.92}
function hall(){return lodges.find(o=>abs(x-o.x)<5.76&&abs(z-o.z)<5)}
const calls={
 果:'果贩　这筐梨是今早才从船上卸下的，尝一片吧！',
 茶:'茶商　新焙的春茶，您闻闻这香气。',
 食:'蒸饼铺　刚揭笼，趁热吃，小心烫手！',
 鱼:'鱼贩　这尾鲤鱼活蹦乱跳，清蒸正好。',
 布:'布商　这匹青绢，裁件春衫最合适。',
 酒:'酒家　桥上风大，来碗温酒暖暖身？',
 花:'花娘　挑一枝海棠，簪在鬓边可好？'
}
function leaveView(){
 if(seat){yaw=seat.yaw;pitch=seat.pitch;seat=null}
 fishing=null;tale=finale=-1;delete state.finale
 $('sceneText').hidden=true;$('buy').hidden=true
 story=-1;action=null;$('act').hidden=true;$('tips').style.opacity=0
}
const taleLines=[
 '说书人　有个画师来画虹桥，水也画了，桥也画了，偏说还差一笔。',
 '说书人　忽然桥下一艘满载的船顺流而来，桅杆高过桥顶！要是你在桥头，先做什么？',
 '',
 '说书人　船过了桥，桥上的人齐齐松了口气。画师却笑了，提笔只画那一双双伸出去的手。',
 '说书人　你猜他差的是什么？正是这满桥素不相识、却肯搭把手的人。'
]
function cast(){
 fishing={stage:'waiting',t:0,wait:2.5+Math.random()*2.4}
}
function reel(){
 const f=fishing
 if(f.stage==='bite'){
  f.stage='caught';f.t=0;cash+=3;marks.add('fish');audio?.bell();saveWalk()
 }else if(f.stage==='waiting'){
  f.stage='early';f.t=0
 }else if(f.stage!=='caught'||f.t>1.12)cast()
}
function hear(other){
 if(tale===1)choice=other?'说书人　你抓住长绳往岸上一抛。岸上的脚夫接住，十几双手一齐拉住了船。':'说书人　你喊了一声「放桅！」船工立刻回身松索，众人托着长桅慢慢放倒。'
 if(tale===4){
  tale=-1;marks.add('tale');audio?.bell();saveWalk()
  hint('一回听罢，茶还温着。')
 }else tale++
}
function buy(){
 if($('buy').hidden||state.mode!=='walk')return
 if(fishing){leaveView();return}
 if(tale>=0){if(tale===1)hear(true);else tale=-1;return}
 if(seat&&!seat.meal){tale=0;return}
 if(finale>=0||seat)return
 const food=action?.kind==='食'
 if(food&&cake){hint('已有蒸饼，带去东郊送给溪桥西边的农夫吧。');return}
 if(cash<(food?2:3)){hint('铜钱不够了。');return}
 if(food){
  cash-=2;cake=true;meet('vendor')
  hint('蒸饼铺　劳烦送到东郊，溪桥西边篱笆旁的农夫正等着呢。')
 }else{
  clearInput();seat={yaw,pitch,meal:true}
  yaw=PI;pitch=-.43
  cash-=3;meet('diner');hint('店小二　鲫鱼羹和春笋都上齐了，客官慢用。')
 }
 audio?.bell()
 saveWalk()
}
function interact(){
 if(!action||trip||state.mode!=='walk')return
 if(fishing){reel();return}
 if(tale>=0){hear(false);return}
 if(finale>=0){finale=7;return}
 if(seat||story>=0){leaveView();return}
 if(action==='fish'){
  clearInput();cast()
 }else if(action==='paint'){
  if(!ready()){$('route').click();return}
  clearInput();finale=0;audio?.bell()
 }else if(action==='ride'){
  clearInput()
  if(rider){rider=null;hint('已下马')}
  else{
   yaw=sin(yaw)>0?PI/2:-PI/2;pitch=-.065
   rider={yaw,step:0,weight:0}
   hint(touch?'沿路骑行　轻触下马':'沿大路骑行　 Shift 疾驰　 E 下马')
  }
 }else if(action==='farmer'){
  if(!cake&&cash<2){cash+=2;hint('农夫　这两文钱先给你，劳烦捎个蒸饼。');return}
  if(!cake){hint('农夫　若是路过虹桥，可否捎个蒸饼来？');return}
  cash+=5;cake=false;audio?.bell();meet('farmer')
  hint('农夫　正好赶上歇晌，这五文钱请收下！')
 }else if(action==='floor'){
  clearInput()
  if(loft){
   x=loft.x;z=loft.z;yaw=loft.yaw;pitch=loft.pitch;loft=null
  }else{
   const o=hall()
   loft={o,x,z,yaw,pitch}
   x=o.x;z=o.z-Math.sign(o.z)*4.6;yaw=o.z<0?PI:0;pitch=-.23
  }
 }else if(action==='bridge'){
  clearInput();story=0;audio?.bell();meet('boat')
 }else if(action==='tea'){
  clearInput();seat={yaw,pitch};meet('tea')
  yaw=Math.sign(x)*PI/2+.38;pitch=-.32
  hint('茶博士　客官，请慢用。')
 }else{meet('vendor');hint(calls[action.kind])}
 saveWalk()
}
function prompt(){
 const scene=!!fishing||tale>=0||finale>=0
 const viewing=!!trip||!!seat||story>=0||scene
 guide(x,z,yaw,wallHeight,cake,!viewing&&!rider)
 if(stick.hidden!==viewing)stick.hidden=viewing
 if($('reticle').hidden!==viewing)$('reticle').hidden=viewing
 const host=scene?$('storyTools'):$('hud')
 if($('act').parentElement!==host)host.append($('act'),$('buy'))
 if($('sceneText').hidden===scene)$('sceneText').hidden=!scene
 $('act').classList.toggle('bite',fishing?.stage==='bite')
 if(trip||altitude>0){action=null;$('buy').hidden=$('purse').hidden=$('act').hidden=true;return}
 let title,second,line
 if(fishing){
  action='fish';second='收竿返回'
  const stage=fishing.stage
  title=stage==='waiting'||stage==='bite'?'提竿':'再抛一竿'
  line=stage==='waiting'?'等红漂沉下再提竿。':stage==='bite'?'鱼咬钩了！快提竿！':stage==='caught'?'钓得一尾鲤鱼，鱼贩付了三文。':stage==='early'?'提早了，等红漂沉下再试。':'鱼脱钩了，再试一次。'
 }else if(tale>=0){
  action='tale';line=tale===2?choice:taleLines[tale]
  title=tale===1?'喊船工放桅':tale===4?'谢过先生':'听下去'
  second=tale===1?'抛绳给岸上':'回茶座'
 }else if(finale>=0){
  action='paint';title='收卷';line=finale<3?'提笔落印，将今日所见收入画卷。':'桥上桥下，都是画中人。'
 }else if(story>=0){title='返回步行';action='bridge'}
 else if(seat){title='起身';action='tea';if(!seat.meal)second='听书'}
 else if(rider){title='下马';action='ride'}
 else if(wallHeight===8&&Math.hypot(x+54.27,z-1.84)<3.34){title=ready()?'登楼题卷':'查看题卷条件';action='paint'}
 else if(Math.hypot(x-16.8,z+21.95)<3.37){title='汴河垂钓';action='fish'}
 else if(Math.hypot(x-61,z-5.22)<3.1){title=cake?'送上蒸饼':'招呼农夫';action='farmer'}
 else if(x>48&&abs(z)<1.68){title='骑马游郊';action='ride'}
 else if(loft||hall()){title=loft?'回到厅堂':'登上二楼';action='floor'}
 else if(tea(x,z)){title='坐下品茶';action='tea'}
 else if(abs(x)<4.35&&abs(z)<rail){title='凭栏看船过桥';action='bridge'}
 else if(wallHeight){action=null}
 else{
  action=stalls.find(o=>{
   const dx=o.x-x,dz=o.z-z,r=Math.hypot(dx,dz)
   return r<3.45&&-(dx*sin(yaw)+dz*cos(yaw))>r*.37
  })
  title='招呼摊主'
 }
 const btn=$('act')
 if(line&&$('sceneText').textContent!==line)$('sceneText').textContent=line
 const sale=!!second||action?.kind==='食'||action==='floor'&&(loft?.o||hall())===lodges[0]
 if($('buy').hidden===sale)$('buy').hidden=!sale
 if(sale){
  const text=(touch?'':'F　')+(second||(action.kind==='食'?'买蒸饼 · 二文':'点一席菜 · 三文'))
  if($('buy').textContent!==text)$('buy').textContent=text
 }
 const show=cake||action==='farmer'||sale&&!seat
 if($('purse').hidden===show)$('purse').hidden=!show
 if(show){
  const text=cash+' 文'+(cake?' · 蒸饼':'')
  if($('purse').textContent!==text)$('purse').textContent=text
 }
 btn.hidden=!action
 if(action&&btn.lastElementChild.textContent!==title)btn.lastElementChild.textContent=title
}
function inside(b,X,Z){return X>b[0]&&X<b[1]&&Z>b[2]&&Z<b[3]}
export function occupied(bounds){return state.mode!=='home'&&inside(bounds,x,z)}
function gateHeight(X,Z){
 if(X>=-77&&X< -60.39&&abs(Z-11)<1.32)return min(8,(X+77)*.5)
 if(wallHeight>7.6&&X>=-60.39&&X<=-51.61&&abs(Z)<20.28)return 8
 return 0
}
function allowed(X,Z){
 if(rider&&(X<47.5||abs(Z)>1.72))return false
 const u=abs(X),v=abs(Z),onSpan=v<=rail-.38
 if(loft){
  const dx=abs(X-loft.o.x),dz=(Z-loft.o.z)*-Math.sign(loft.o.z)
  return dx<5.24&&dz> -4.4&&dz<5.78&&!(abs(dz-3.24)<.46&&dx>1.32)&&!(abs(dx-3)<1.5&&abs(dz-.58)<1.6)
 }
 const h=gateHeight(X,Z)
 if(abs(h-wallHeight)>.26)return false
 if(h>0)return !(abs(X+54.27)<.97&&abs(Z-1.84)<1.63||abs(abs(X+56)-3.31)<.58&&abs(Z)<8&&abs(Z-Math.round(Z/3.66)*3.66)<.58)
 if(v>46||X< -115.5||X>112.4)return false
 if(X< -61.35){
  if(v>25.1||X> -77&&abs(Z-11)<1.98)return false
 }else if(X< -50.65){
  if(v>3.1)return false
 }else if(X< -45.7){
  if(v>8.8)return false
 }else if(X>45.7){
  if(v>29.5||abs(X-75)<4.96&&v>1.9)return false
 }else if(u>27.25&&v>(u<37.2?4.16:3.25)&&!tea(X,Z))return false
 if(u<edge+.4&&!onSpan)return false
 if(u<half&&onSpan!==(abs(z)<=rail-.38))return false
 return !blocks.some(b=>inside(b,X,Z))
}
const down=(...codes)=>Number(codes.some(k=>keys.has(k)))
function walking(cam,dt){
 const f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-joyZ,r=down('KeyD')-down('KeyA')+joyX
 yaw+=dt*1.83*(down('ArrowLeft')-down('ArrowRight'))
 const low=!rider&&down('KeyC'),fast=down('ShiftLeft','ShiftRight')
 const pace=(rider?(fast?10.4:5.4):low?1.24:fast?5.55:2.4)/max(1,Math.hypot(f,r))
 const targetX=pace*(cos(yaw)*r-sin(yaw)*f),targetZ=-pace*(cos(yaw)*f+sin(yaw)*r)
 // Integrate the same exponential response at any render rate.
 const k=f||r?12:22,blend=1-Math.exp(-k*dt)
 const X=x+targetX*dt+(vx-targetX)*blend/k,Z=z+targetZ*dt+(vz-targetZ)*blend/k
 vx+=(targetX-vx)*blend;vz+=(targetZ-vz)*blend
 const oldX=x,oldZ=z
 if(allowed(X,z))x=X;else vx=0
 if(allowed(x,Z))z=Z;else vz=0
 wallHeight=gateHeight(x,z)
 const speed=Math.hypot(x-oldX,z-oldZ)/max(dt,.0001)
 const onBridge=abs(x)<=half&&abs(z)<=rail-.38
 eye+=((rider?2.47:low?1.05:1.62)-eye)*(1-Math.exp(-11*dt))
 altitude=max(0,altitude+speedY*dt-6*dt*dt);speedY=altitude?speedY-12*dt:0
 const cadence=rider?min(speed*1.12,2.24+.17*speed):min(speed*1.12,1.14+.355*speed)
 const step=bob
 if(!altitude&&speed>.08)bob+=dt*PI*cadence
 if(Math.floor(step/PI)!==Math.floor(bob/PI))audio?.step(onBridge||abs(x-75)<4.83,!!rider)
 const weight=altitude||reduced?0:min(1,speed/2.4)+max(0,speed-2.4)*.16
 sway+=(weight-sway)*(1-Math.exp(-14*dt))
 if(rider){rider.step=bob;rider.yaw=yaw;rider.weight=sway}
 const side=sin(bob)*sway*.013
 const rise=(-cos(2*bob)*.012+sin(4*bob)*.0014)*sway
 const lodge=loft?.o||hall()
 let level=onBridge?deck(x):ground+(loft?3.72:lodge ? .08 : wallHeight||bridgeRise(x))
 // Blend over the lip of the bridge without filtering the player's look direction.
 const slope=(half-abs(x))*.589
 if(abs(z)<rail-.38&&abs(slope)<.24)level=ground+(slope+.24)**2/.96
 if(tea(x,z)){
  const stepUp=clamp((abs(x)-27.36)*1.6,0,1)
  level+=.28*stepUp*stepUp*(3-2*stepUp)
 }
 cam.position.set(x+cos(yaw)*side,level+eye+altitude+rise,z-sin(yaw)*side)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 const place=onBridge?'虹桥':tea(x,z)?'张家茶庄':lodge?lodge.name+(loft?' · 二楼':''):
  wallHeight>0?(wallHeight===8?'汴京城楼':'登城石阶'):x< -61.35?(abs(z)>18?'城内后街':'汴京大街'):
  x< -50.65?'汴京城门':x>45.7?(abs(x-75)<4.96?'水车溪桥':'东郊田野'):
  abs(x)>27?'城门街':abs(x)<19.5?'汴河埠头':x>0?'东岸街市':'西岸街市'
 if($('where').textContent!==place){
  $('where').textContent=place
  if(place==='汴京城门')meet('gate')
 }
}
export function position(cam,dt,elapsed){
 currentCam=cam
 let angle=46
 if(photo.active){
  const v=dt*(down('ShiftLeft','ShiftRight')?23:7)
  cam.translateZ(v*(down('KeyS')-down('KeyW')+joyZ))
  cam.translateX(v*(down('KeyD')-down('KeyA')+joyX))
  cam.position.x=clamp(cam.position.x,-133,130)
  cam.position.z=clamp(cam.position.z,-85,85)
  cam.position.y=clamp(cam.position.y+v*(down('KeyE')-down('KeyQ')),.45,89)
  angle=photo.fov
  if($('where').textContent!=='自由摄影')$('where').textContent='自由摄影'
 }else if(state.mode==='home'){
  cam.position.set(-.52+(reduced?0:.37*sin(elapsed*.124)),3.34,30.1+max(0,1.41-cam.aspect)*17)
  cam.lookAt(-.78,5.23,0)
  angle=clamp(46/max(.68,cam.aspect/1.52),46,68)
 }else if(state.mode==='map'){
  const cx=regions[region].center
  cam.position.set(cx+radius*cos(lift)*sin(orbit),4+radius*sin(lift),radius*cos(lift)*cos(orbit));cam.lookAt(cx,4,0)
  angle=55
  const name=tabs[region].textContent+'全景'
  if($('where').textContent!==name)$('where').textContent=name
 }else if(fishing){
  const f=fishing
  f.t+=dt
  if(f.stage==='waiting'&&f.t>=f.wait){f.stage='bite';f.t=0;audio?.bell()}
  else if(f.stage==='bite'&&f.t>1.72){f.stage='missed';f.t=0}
  cam.position.set(12.23,3.64,-21.93)
  cam.lookAt(7.65,1.69,-19.51);angle=68
  if($('where').textContent!=='汴河钓台')$('where').textContent='汴河钓台'
 }else if(tale>=0){
  const s=Math.sign(x)
  cam.position.set(32.09*s,ground+1.65,-8.45*s)
  cam.lookAt(34.54*s,ground+1.52,-7.93*s);angle=48
  if($('where').textContent!=='茶肆听书')$('where').textContent='茶肆听书'
 }else if(finale>=0){
  const before=finale
  finale+=dt
  if(before<1.65&&finale>=1.65)audio?.bell()
  if(finale<3){
   cam.position.set(-55.99,12.18,1.84)
   cam.lookAt(-54.27,11.25,1.84);angle=49
  }else{
   state.finale=''
   cam.position.set(11+(reduced?0:(finale-3)*.79),14.44,37)
   cam.lookAt(-1,5.7,0);angle=finale>=7?34:48
  }
 }else if(trip){
  if(!help.open&&!$('book').open)trip.z+=dt*2.12
  cam.position.set(.79,2.19+.054*sin(elapsed*1.44-12),trip.z+2.16)
  cam.rotation.set(pitch,yaw,0,'YXZ')
  if($('where').textContent!=='汴河泛舟')$('where').textContent='汴河泛舟'
  angle=73
  if(trip.z>32)sail()
 }else if(story>=0){
  const prev=story
  if(!help.open&&!$('book').open)story+=dt
  if(prev===0)hint('桥上行人　船来得好快，桅杆还没放下！')
  if(prev<3.05&&story>=3.05){audio?.bell();hint('船工　收篷！放桅！')}
  if(prev<8&&story>=8)hint('船工　稳住，顺水过桥！')
  if(prev<14.5&&story>=14.5)hint('桥上行人　过去了！')
  const ship=story*2-24
  if(story<7.8){
   cam.position.set(-.84,deck(-.84)+1.62,-4.38)
   cam.lookAt(1,5.4-2.35*clamp((story-3.05)/4.75,0,1),ship)
   angle=68
  }else if(story<14.5){
   cam.position.set(10.62,3.32,-9.42)
   cam.lookAt(1,3.65,ship*.52)
   angle=61
  }else{
   cam.position.set(-1.08,deck(-1.08)+1.68,4.41)
   cam.lookAt(1,2.2,max(9.35,ship))
   angle=72
  }
  if($('where').textContent!=='虹桥观船')$('where').textContent='虹桥观船'
  if(story>20){leaveView();hint('漕船已过虹桥')}
 }else if(seat){
  const s=Math.sign(x)
  if(seat.meal)cam.position.set(loft?-83:-82.52,ground+(loft?5.08:1.48),loft?-13.44:-12.06)
  else cam.position.set(33.04*s,ground+1.656,-6.67*s)
  cam.rotation.set(pitch,yaw,0,'YXZ')
  const name=seat.meal?'孙家酒楼':'张家茶庄'
  if($('where').textContent!==name)$('where').textContent=name
  angle=66
 }else{
  if(!help.open&&!$('book').open)walking(cam,dt)
  angle=70
 }
 if(cam.fov!==angle){cam.fov=angle;cam.updateProjectionMatrix()}
 sheltered=state.mode==='walk'&&!trip&&story<0&&(!!seat||tea(x,z)||!!loft||!!hall()||abs(x+56)<5&&abs(z)<8)
 if(audio)audio.listen(cam,sheltered,weather.rain.value)
 if(state.mode==='walk')prompt()
 return story>=0?story*2-24:trip?.z
}
export function afterFrame(dt){
 if(state.mode!=='walk')return
 if(finale>=7){
  marks.add('paint')
  leaveView();saveWalk()
  if(document.pointerLockElement)document.exitPointerLock()
  finishScroll()
 }
 saveTimer+=dt
 if(saveTimer>=2)saveWalk()
}

