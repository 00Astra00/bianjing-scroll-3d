import {begin,finish,ball,pole,local,sin} from './craft.js'

// The rider looks down the neck towards local -Z.
export function mount(scene){
 const bay=0x875036,black=0x37261f,leather=0x542e21,brass=0xe4aa58
 begin()
 ball(0,-.93,.04,.38,.54,.75,bay)
 for(let i=0;i<9;i++){
  const u=i/8,h=-.87+.53*u,z=-.26-.76*u
  ball(0,h,z,.32-.155*u,.45-.16*u,.32-.094*u,bay)
  ball(.036*sin(i*1.35),h+.33-.1*u,z,.103,.16,.235,black,true)
 }
 ball(0,-.213,-1.2,.205,.256,.366,bay)
 ball(0,-.361,-1.487,.157,.2,.279,bay)
 ball(0,-.416,-1.671,.149,.125,.15,black)
 ball(0,-.098,-1.35,.048,.126,.169,0xf2dfbb)
 for(const s of [-1,1]){
  local(.132*s,-.022,-1.16,0,()=>{
   ball(0,.091,0,.06,.161,.052,bay,false,-.24*s)
   ball(.005*s,.107,.02,.042,.117,.04,black,false,-.24*s)
  })
  ball(.18*s,-.191,-1.294,.032,.032,.045,black)
  pole([s*.145,-.02,-1.087],[s*.199,-.23,-1.108],.024,leather)
  pole([s*.209,-.235,-1.108],[s*.156,-.369,-1.545],.024,leather)
  ball(s*.205,-.227,-1.113,.042,.042,.042,brass)
  pole([s*.16,-.373,-1.55],[s*.36,-.606,-.73],.014,leather)
  pole([s*.36,-.606,-.73],[s*.403,-.51,-.15],.014,leather)
 }
 const horse=finish(scene,false)
 return (rider,cam)=>{
  horse.visible=!!rider
  if(!rider)return
  horse.position.copy(cam.position)
  horse.position.y+=.034*sin(rider.step*2)*rider.weight-.53
  horse.rotation.set(.026*sin(rider.step*2)*rider.weight,rider.yaw,.021*sin(rider.step)*rider.weight,'YXZ')
 }
}
