import {found} from './album.js'
const $=id=>document.getElementById(id)
const visits=[
 ['vendor','桥头问市','在蒸饼铺前招呼摊主，再买一份蒸饼带去东郊。',[23,10,-1.57,-.13],.48],
 ['farmer','东郊送饼','沿溪桥西头的篱笆走近农夫，把蒸饼交给他。',[60.2,2.95,-2.83,-.05],.87],
 ['tea','茶庄小坐','走进张家茶庄，坐在临街的茶桌旁歇歇脚。',[30,-9,-1.57,0],.31],
 ['tale','茶肆听书','先进茶庄坐下，再选「听书」。替桥上的人拿个主意，听完这一回。',[30,-9,-1.57,0],.5],
 ['fish','汴水垂钓','在东岸钓台抛竿。看准红漂下沉的瞬间提竿，钓得一尾鱼。',[18,-21.85,1.57,-.13],.66],
 ['boat','虹桥观船','在虹桥中央凭栏，看看船工怎样让高桅大船钻过桥洞。',[.4,0,.04,-.2],.507],
 ['gate','行过城门','沿着正前方的大路进城，穿过高高的城门洞。',[-48,0,1.57,.13],.18],
 ['diner','酒楼赴宴','走进孙家酒楼，花三文钱点一席菜。钱不够时，可以去汴河钓鱼。',[-86,-9.3,0,-.1],.097],
 ['paint','登楼题卷','集齐前八印，沿石阶登上城楼。上楼后左转，靠近城门正上方的画案题卷。',[-79,11,-1.57,.31],.18]
]
const digits='壹贰叁肆伍陆柒捌玖'
const slot='bianjing.walk.1'
let guided=true,selected=0,stored,available=true
export const marks=new Set()
try{
 stored=JSON.parse(localStorage.getItem(slot))
 if(stored){
  guided=stored.guided
  for(const id of stored.marks)marks.add(id)
 }
}catch{stored=null;available=false}
export function previous(){return stored}
export function remember(state){
 stored={...state,guided,marks:[...marks]}
 if(available)try{localStorage.setItem(slot,JSON.stringify(stored))}catch{available=false}
}
const done=id=>found.has(id)||marks.has(id)
const count=()=>found.size+marks.size
export function ready(){return visits.slice(0,8).every(([id])=>done(id))}
function first(){return visits.findIndex(([id])=>!done(id))}
function drawStrip(){
 if(!$('scroll').naturalWidth)return
 const c=$('brocade'),ctx=c.getContext('2d'),center=visits[selected][4]
 ctx.drawImage($('scroll'),Math.max(0,Math.min(9260,center*14400-2570)),0,5140,675,0,0,c.width,c.height)
}
function choose(i,cake,travel){
 selected=i
 Array.from($('chapters').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const [id,,,dest]=visits[i]
 const needCake=id==='farmer'&&!cake
 $('clue').textContent=needCake?'先到东岸蒸饼铺买一份蒸饼，再来找农夫。':visits[i][2]
 if(id==='paint'&&ready())$('clue').textContent='沿石阶登上城楼。上楼后左转往城门正上方走，在画案前落下最后一印。'
 $('depart').textContent=needCake?'前往蒸饼铺':'前往附近'
 $('depart').onclick=()=>{
  $('journey').close()
  travel(needCake?visits[0][3]:dest)
 }
 drawStrip()
}
export function itinerary(cash,cake,travel){
 $('marks').textContent='已集 '+count()+' / 9 印'
 $('wallet').textContent=available?cash+' 文'+(cake?' · 蒸饼':''):'本次无法保存'
 $('guide').textContent=guided?'收起指引':'开启指引'
 $('chapters').replaceChildren()
 visits.forEach(([id,title],i)=>{
  const b=document.createElement('button')
  b.textContent=title;b.dataset.mark=done(id)?'印':digits[i]
  b.classList.toggle('visited',done(id))
  b.onclick=()=>choose(i,cake,travel)
  $('chapters').append(b)
 })
 choose(first()<0?8:first(),cake,travel)
 $('journey').showModal()
 $('depart').focus({preventScroll:true})
}
$('guide').onclick=()=>{guided=!guided;$('journey').close()}
$('fold').onclick=()=>$('journey').close()
$('scroll').addEventListener('load',()=>{if($('journey').open)drawStrip()})
const touch=matchMedia('(pointer:coarse)').matches
export function guide(x,z,yaw,wallHeight,cake,show){
 const button=$('trail')
 const i=first()
 const visible=guided&&show&&i!==-1
 if(button.hidden===visible)button.hidden=!visible
 if(!visible)return
 const wantBread=i===1&&!cake
 let [,name,,[tx,tz]]=visits[wantBread?0:i]
 if(i===8){
  if(wallHeight===8){tx=-55.7;tz=1.84;name='登楼题卷'}
  else if(wallHeight>0||Math.hypot(x+79,z-11)<2.6){tx=-56.5;tz=11;name='沿石阶登楼'}
  else name='前往城内石阶'
 }
 const distance=Math.round(Math.hypot(tx-x,tz-z))
 const tag='画师游记　'+count()+'/9　'+(touch?'轻触':'L')
 const direction=Math.round((Math.atan2(tx-x,z-tz)+yaw)*4/Math.PI)
 const arrow='↑↗→↘↓↙←↖'[(direction%8+8)%8]
 const next=(wantBread?'买一份蒸饼':name)+(distance>2?'　'+arrow+' '+distance+' 米':'　· 附近')
 if($('next').textContent!==next)$('next').textContent=next
 if($('progress').textContent!==tag)$('progress').textContent=tag
}
export function finishScroll(){
 const paper=$('keepsake'),ctx=paper.getContext('2d'),image=$('world')
 const width=paper.width,height=paper.height
 ctx.fillStyle='#243e38';ctx.fillRect(0,0,width,height)
 ctx.fillStyle='#e6d5ae';ctx.fillRect(27,24,width-54,height-48)
 ctx.strokeStyle='#9c763e';ctx.lineWidth=3;ctx.strokeRect(44,40,width-88,height-80)
 const w=1950,h=804,ratio=Math.min(image.width/w,image.height/h)
 ctx.drawImage(image,(image.width-w*ratio)*.5,(image.height-h*ratio)*.5,w*ratio,h*ratio,103,94,w,h)
 ctx.strokeRect(103,94,w,h)
 ctx.fillStyle='#283e35';ctx.font='149px Brush, KaiTi,serif';ctx.textAlign='center'
 Array.from('汴京入画').forEach((ch,i)=>ctx.fillText(ch,2221,239+157*i))
 ctx.fillStyle='#9b3527';ctx.fillRect(2161,777,116,116)
 ctx.strokeStyle='#f5dca2';ctx.strokeRect(2169,785,100,100)
 ctx.font='43px KaiTi,serif';ctx.fillStyle='#ffeed1'
 Array.from('清明纪游').forEach((ch,i)=>ctx.fillText(ch,2196+45*(i%2),828+44*Math.floor(i/2)))
 ctx.font='44px KaiTi,serif';ctx.fillStyle='#3a473d';ctx.textAlign='left'
 ctx.fillText('汴水春深，千帆过眼。今将一日所见，收作一卷。',110,990)
 ctx.fillStyle='#8a442e';ctx.font='38px KaiTi,serif'
 ctx.fillText('九印齐集　'+$('time').textContent+'　'+$('climate').textContent,1882,990)
 ctx.strokeStyle='#a33824';ctx.lineWidth=2
 visits.forEach((_,i)=>{
  const x=1205+i*68
  ctx.strokeRect(x,943,55,55)
  ctx.fillText('市田茶书鱼舟城宴画'[i],x+8,983)
 })
 $('ending').showModal()
}
$('print').onclick=()=>{
 const a=document.createElement('a')
 a.download='汴京入画·纪游长卷.png';a.href=$('keepsake').toDataURL('image/png');a.click()
}
$('again').onclick=()=>$('ending').close()
