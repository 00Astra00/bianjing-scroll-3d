const $=id=>document.getElementById(id)
const entries=[
 ['farmer','田头农人',.873,'在蒸饼铺买饼。到东郊后，往溪桥西侧路旁的篱笆走，交给农夫。','田垄与茅舍之间，行人各有去处。你送来的蒸饼，正好够田里歇一晌。'],
 ['vendor','街边小贩',.481,'靠近虹桥两岸任一摊位，看向货品，招呼摊主。','从桥头到街巷，一顶棚、几只筐就能开张。看看画里，摊主把货摆在了哪些人必经的地方？'],
 ['tea','茶博士',.307,'从起点向右沿街走，进张家茶庄，坐下品茶。','河岸店铺的檐下适合歇脚。面朝汴河坐定，就能看挑担的行人和来往的货船。'],
 ['boat','漕船船工',.509,'步行到虹桥正中，凭栏看船过桥。','船工在忙着放倒桅杆。沿着船头向上看，桥边有不少人正俯身望向河面。'],
 ['gate','入城行旅',.181,'从虹桥一路向西，走进城门拱洞。','城楼把长街和郊路隔开，驮队、车马、行人在门洞前汇到一起。画中的城门叫东角子门。'],
 ['diner','酒楼食客',.095,'从城门进入汴京大街，走进右手边的孙家酒楼，点一席菜。','街面上的招牌和装饰各不相同。留意大店门前的彩楼欢门，再找找只撑起一顶棚的小摊。']
]
const key='bianjing.album.1',buttons=[]
export const found=new Set()
let saved=true,current=0,timer
try{
 const ids=localStorage.getItem(key)?.split(',')||[]
 for(const [id] of entries)if(ids.includes(id))found.add(id)
}catch{saved=false}
function progress(){
 return found.size+' / '+entries.length
}
function page(i){
 current=i
 const [id,name,center,clue,text]=entries[i],unlocked=found.has(id)
 buttons.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
 $('entry').textContent=name
 $('note').textContent=unlocked?text:clue
 $('detail').hidden=!unlocked
 $('unseen').hidden=unlocked
 if(unlocked){
  const canvas=$('detail'),ctx=canvas.getContext('2d')
  ctx.drawImage($('scroll'),center*14400-720,0,1440,675,0,0,canvas.width,canvas.height)
 }
}
entries.forEach(([id,name],i)=>{
 const b=document.createElement('button')
 b.textContent=name;b.onclick=()=>page(i)
 $('portraits').append(b);buttons.push(b)
})
export function album(){
 $('count').textContent=(found.size===entries.length?'全卷集齐　':'已遇见　')+progress()
 $('storage').textContent=saved?'图鉴进度自动保存在此浏览器':'浏览器未开放存储，进度仅保留到关页'
 buttons.forEach((b,i)=>b.classList.toggle('found',found.has(entries[i][0])))
 $('book').showModal()
 page(current)
}
$('scroll').addEventListener('load',()=>{if($('book').open)page(current)})
$('shut').onclick=()=>$('book').close()
export function meet(id){
 if(found.has(id))return
 found.add(id)
 current=entries.findIndex(a=>a[0]===id)
 try{localStorage.setItem(key,[...found].join(','))}catch{saved=false}
 const seal=$('imprint')
 seal.textContent=found.size===entries.length?'图鉴已集齐 · 画中人已遍访':'图鉴 · '+entries[current][1]+'　'+progress()
 seal.hidden=false
 clearTimeout(timer);timer=setTimeout(()=>seal.hidden=true,3400)
}
