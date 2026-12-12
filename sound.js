export function soundscape(){
 const ctx=new AudioContext(),vol=ctx.createGain()
 vol.gain.value=.26;vol.connect(ctx.destination)
 const buf=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
 const data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 function noise(f,level,time=0,out=vol){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  src.buffer=buf;src.loop=!time;filter.type='lowpass';filter.frequency.value=f
  gain.gain.value=level;src.connect(filter).connect(gain).connect(out);src.start()
  if(time){gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+time);src.stop(ctx.currentTime+time)}
  return gain.gain
 }
 const outdoors=ctx.createGain()
 outdoors.connect(vol)
 const rain=noise(5400,0,0,outdoors)
 noise(390,.13,0,outdoors);noise(3900,.023,0,outdoors)
 function at(x,z,hz,level,r){
  const p=new PannerNode(ctx,{positionX:x,positionY:2,positionZ:z,refDistance:r,rolloffFactor:1.9})
  p.connect(outdoors);noise(hz,level,0,p)
 }
 for(const z of [-27,0,27])at(0,z,810,.39,9)
 at(75,-8,1840,.46,5)
 for(const x of [-92,23,-23])at(x,4,285,.52,7)
 const listener=ctx.listener
 function listen(cam,inside,wet){
  if(ctx.state!=='running')return
  const {x,y,z}=cam.position,m=cam.matrixWorld.elements
  listener.positionX.value=x;listener.positionY.value=y;listener.positionZ.value=z
  listener.forwardX.value=-m[8];listener.forwardY.value=-m[9];listener.forwardZ.value=-m[10]
  outdoors.gain.setTargetAtTime(inside ? .24 : 1,ctx.currentTime,.17)
  rain.setTargetAtTime(wet*.31,ctx.currentTime,.13)
 }
 function birds(){
  if(ctx.state==='running')for(let j=0;j<3;j++){
   const t=ctx.currentTime+.21*j,tone=ctx.createOscillator(),gain=ctx.createGain()
   tone.frequency.setValueAtTime(1730+j*41,t);tone.frequency.exponentialRampToValueAtTime(2710,t+.093)
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.064,t+.04);gain.gain.exponentialRampToValueAtTime(.0001,t+.17)
   tone.connect(gain).connect(vol);tone.start(t);tone.stop(t+.18)
  }
  setTimeout(birds,4800+Math.random()*7300)
 }
 setTimeout(birds,1300)
 function bell(){
  if(ctx.state!=='running')return
  for(const hz of [460,955,1367]){
   const tone=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
   tone.frequency.value=hz;gain.gain.setValueAtTime(.17*460/hz,t)
   gain.gain.exponentialRampToValueAtTime(.0001,t+1.84)
   tone.connect(gain).connect(vol);tone.start();tone.stop(t+1.9)
  }
 }
 return {toggle:on=>on?ctx.resume():ctx.suspend(),bell,listen,step:(bridge,horse)=>{
  if(ctx.state==='running')noise(horse?460:bridge?330:1260,horse?2:bridge?1.5:.36,horse ? .14 : .26)
 }}
}
