// Run with Node.js, Playwright and Chrome. This uses an isolated, offline profile.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const path=require('node:path')

async function test(){
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  // Advance the simulation in fixed intervals so movement does not depend on GPU speed.
  await page.addInitScript(()=>{
   let frame,now=0
   window.requestAnimationFrame=f=>frame=f
   window.advance=ms=>{
    for(let i=0;i<ms;i+=64){now+=Math.min(ms-i,64);frame(now)}
   }
  })
  const step=ms=>page.evaluate(ms=>window.advance(ms),ms)
  const press=async k=>{await page.keyboard.press(k);await step(60)}
  const click=async id=>{await page.evaluate(id=>document.getElementById(id).click(),id);await step(100)}
  const run=async(k,ms)=>{
   await page.keyboard.down('Shift');await page.keyboard.down(k);await step(ms)
   await page.keyboard.up(k);await page.keyboard.up('Shift');await step(300)
  }
  const visit=async i=>{
   await press('l')
   await page.locator('#chapters button').nth(i).click()
   await click('depart')
  }
  const start=async id=>{
   await page.waitForFunction(()=>!document.querySelector('#enter').disabled,null,{polling:100})
   await step(200);await click(id)
  }
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href)
  await start('enter')
  await visit(0);await press('e');await press('f')
  await page.reload();await start('continue')
  assert.match(await page.innerText('#purse'),/10 文 · 蒸饼/)
  await visit(1);await press('e')
  await visit(2);await press('e');await press('f')
  for(const k of ['e','f','e','e','e'])await press(k)
  await visit(4);await press('e');await press('e')
  assert.match(await page.innerText('#sceneText'),/提早/)
  await press('e');await step(7200)
  assert.match(await page.innerText('#sceneText'),/脱钩/)
  await press('e')
  for(let i=0;i<54&&!await page.locator('#act.bite').count();i++)await step(100)
  await press('e');await step(1250)
  assert.match(await page.innerText('#purse'),/18 文/)
  await press('f');await visit(5);await press('e');await press('e')
  await visit(6);await run('w',1600)
  await visit(7);await press('f');await press('e')
  await visit(8);await run('w',4200);await run('a',1660)
  assert.equal(await page.innerText('#act span'),'登楼题卷')
  await press('e');await step(7250)
  assert.ok(await page.isVisible('#ending'))
  const file=page.waitForEvent('download')
  await click('print')
  assert.equal(await (await file).failure(),null)
  await click('again');await page.reload();await start('continue')
  assert.equal(await page.innerText('#where'),'汴京城楼')
  await press('l')
  assert.equal(await page.locator('#chapters .visited').count(),9)
  assert.deepEqual(errors,[])
  console.log('Offline walkthrough, save, resume, nine seals and PNG export passed.')
 }finally{await browser.close()}
}
test().catch(err=>{console.error(err);process.exitCode=1})

