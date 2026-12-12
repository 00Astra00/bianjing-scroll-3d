import {T,begin,finish,min} from './craft.js'
import {city,pagoda,bridge,markets,bridgeLights} from './town.js'
import {position,story,rider,sheltered,fishing,finale,afterFrame} from './controls.js'
import {pastimes} from './pastimes.js'
import {mount} from './horse.js'
import {compose,photo} from './lens.js'
import {river} from './river.js'
import {grove} from './grove.js'
import {riverside,animateLife} from './life.js'
import {gate} from './gate.js'
import {district,skyline} from './district.js'
import {countryside} from './fields.js'
const $=id=>document.getElementById(id),canvas=$('world')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.067,520)
let moveLife,turnWheel,moveHorse,moveLine,renderer,draw
async function init(){
 renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 draw=river(scene,renderer,cam)
 await document.fonts.load('48px Brush','汴京入画')
 begin();city(true);pagoda(-20,-52);pagoda(41,39);finish(scene,false)
 begin();city(false);finish(scene)
 begin();bridge();finish(scene)
 begin();markets();riverside();finish(scene)
 begin();grove();finish(scene)
 begin();gate();finish(scene)
 begin();district();finish(scene)
 begin();skyline();finish(scene,false)
 turnWheel=countryside(scene)
 moveLife=animateLife(scene)
 begin();bridgeLights();finish(scene,false)
 moveHorse=mount(scene)
 moveLine=pastimes(scene)
 resize()
 frame(0)
 $('enter').innerHTML='入画漫游<svg viewBox="0 0 30 24"><path d="M1 13h26l-8-7m8 7-7 5"/></svg>'
 $('enter').disabled=false
 $('continue').disabled=false
}
let elapsed=0,last=0,frames=0,previousMode
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 renderer.setPixelRatio(min(devicePixelRatio,1.5,Math.sqrt(2300000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight)
}
window.onresize=resize
function frame(now){
 const dt=document.querySelector('dialog[open]')?0:min(.08,(now-last)*.001)
 last=now
 if(!photo.active)elapsed+=dt
 const boatZ=position(cam,dt,elapsed)
 compose(cam,dt)
 turnWheel(elapsed)
 moveHorse(document.body.dataset.mode==='walk'&&rider,cam)
 moveLine(document.body.dataset.mode==='walk'&&fishing,finale)
 const wakeZ=moveLife(elapsed,boatZ,story)
 // The water shader projects the last reflection in world space between updates.
 const mode=document.body.dataset.mode
 const printing=mode==='walk'&&finale>=7
 if(printing){
  cam.aspect=1950/804;cam.updateProjectionMatrix()
  const scale=renderer.getPixelRatio()
  renderer.setSize(1950/scale,804/scale,false)
 }
 const refresh=printing||mode!==previousMode||frames++%(mode==='home'||mode==='map'?3:2)===0
 draw(elapsed,wakeZ,refresh,dt,sheltered)
 afterFrame(dt)
 if(printing)resize()
 previousMode=mode
 requestAnimationFrame(frame)
}
init().catch(err=>{$('enter').textContent='无法绘制场景';$('vol').textContent='请启用浏览器硬件加速和 WebGL 2';console.error(err)})
