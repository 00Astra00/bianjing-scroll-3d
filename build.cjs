// Run with Node.js and esbuild. The output can be opened via file://.
const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const code=process.argv[2]
 ? execFileSync(process.argv[2],['main.js','--bundle','--minify','--legal-comments=inline'],{encoding:'utf8',maxBuffer:4194304,windowsHide:true})
 : require('esbuild').buildSync({entryPoints:['main.js'],bundle:true,minify:true,legalComments:'inline',write:false}).outputFiles[0].text
const html=fs.readFileSync('screen.html','utf8').replace('FONT_DATA',fs.readFileSync('title.ttf','base64')).replace('/*BUNDLE*/',()=>code.replace(/<\/script/gi,'<\\/script'))
const licenses=['package/LICENSE','title-OFL.txt'].map(f=>fs.readFileSync(f,'utf8')).join('\n')
fs.writeFileSync('index.html',html.replace('SCROLL_DATA',fs.readFileSync('scroll.webp','base64'))+'\n<!--\n'+licenses+'\n-->')
