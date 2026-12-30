// The display island is a made-up setting for a pupil's work. Its coordinates
// never stand in for the surveyed location on the separate Hong Kong map.
import { portrait, paintToy } from './ceramic.js'
import { startAngle } from './catalogue.js'
import { examples, isArt, within } from './garden.js'
import {scenery,waterFor,lawnFor} from './backdrops.js'
const { PI,cos,sin,abs,sqrt,min,max }=Math
const tau=PI*2
export const sceneWidth=1200, sceneHeight=800
const land={x:598,y:482,rx:546,ry:223}
const anchor=(x,y)=>[land.x+x*438,land.y+y*179]
export const toLand=(x,y)=>within((x-land.x)/438,(y-land.y)/179)
export const onLand=(x,y)=>Math.hypot((x-land.x)/land.rx,(y-land.y)/land.ry)<1
export function randomize(n){
  let seed=n
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
export function surface(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');g.imageSmoothingQuality='high'
  return [c,g]
}
export function ellipse(g,x,y,rx,ry,c,angle=0){
  g.beginPath();g.ellipse(x,y,rx,ry,angle,0,tau);g.fillStyle=c;g.fill()
}
export function roundBox(g,x,y,w,h,r,fill,stroke,width=1){
  g.beginPath();g.roundRect(x,y,w,h,r)
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function path(g,points,c,width=1,fill=false){
  g.beginPath()
  for(const [i,[x,y]] of points.entries())i?g.lineTo(x,y):g.moveTo(x,y)
  if(fill){g.closePath();g.fillStyle=c;g.fill()}
  else{g.lineJoin='round';g.lineCap='round';g.strokeStyle=c;g.lineWidth=width;g.stroke()}
}
export function wash(g,y,h,colours){
  const p=g.createLinearGradient(0,y,0,y+h)
  colours.forEach((c,i)=>p.addColorStop(i/(colours.length-1),c))
  return p
}
function glow(g,x,y,r,c){
  const p=g.createRadialGradient(x,y,0,x,y,r)
  p.addColorStop(0,c);p.addColorStop(1,'rgba(255,239,202,0)')
  ellipse(g,x,y,r,r,p)
}
function shadow(g,x,y,rx,ry,alpha=.23){
  g.save();g.translate(x,y);g.scale(rx,ry)
  const p=g.createRadialGradient(0,0,.1,0,0,1)
  p.addColorStop(0,'rgba(32,54,24,'+alpha+')');p.addColorStop(.7,'rgba(32,55,27,'+alpha*.5+')')
  p.addColorStop(1,'rgba(46,48,17,0)')
  ellipse(g,0,0,1,1,p)
  g.restore()
}
function bead(g,x,y,r,d,bright,shade){
  const p=g.createRadialGradient(x-r*.421,y-d*.47,.02*r,x,y,max(r,d)*1.14)
  p.addColorStop(0,bright);p.addColorStop(1,shade)
  ellipse(g,x,y,r,d,p)
}
function skyline(g,mood,rnd,scene=0){
  const dusk=mood===1,night=mood===2
  const sky=night?['#162850','#363f73','#94608c','#ffb68c']:dusk?['#9376c7','#ffb9b4','#ffda9e']:['#67c8f4','#c4e9fa','#fff4d8']
  g.fillStyle=wash(g,0,232,sky);g.fillRect(0,0,1200,237)
  const sunX=dusk?901:159, sunY=dusk?94:74
  if(night){
    for(let j=0;j<126;j++)ellipse(g,rnd()*1200,rnd()*155,rnd()*1.4+.42,rnd()*1.4+.32,'#fff6daaf')
    glow(g,1023,69,99,'#e6eefb70')
    ellipse(g,1023,69,25,25,'#ffedc0')
  }else{
    for(let j=0;j<7;j++){
      const x=rnd()*1200,y=31+rnd()*77
      for(let i=0;i<13;i++){
        const r=13+rnd()*26
        ellipse(g,x+(i-6)*16,y-rnd()*18,r*1.61,r*.729,dusk?'#fff0dd33':'#fffbf44a')
      }
    }
    glow(g,sunX,sunY,251,'#ffefb4e8')
    glow(g,sunX,sunY,101,'#fff9d8')
    ellipse(g,sunX,sunY,24,24,'#fffde7')
  }
  const ridges=[[0,137],[94,124],[171,89],[270,129],[365,109],[440,57],[503,84],[568,93],[681,58],[740,81],[806,107],[924,86],[1028,129],[1117,107],[1200,129]]
  for(let layer=0;layer<2;layer++){
    const p=[[0,231]]
    for(let j=1;j<ridges.length;j++){
      const [a,b]=ridges[j-1], [c,d]=ridges[j]
      for(let x=a;x<c;x+=7){
        const y=b+(x-a)/(c-a)*(d-b)+rnd()*8+layer*(34+18*sin(x/171))
        p.push([x,y])
      }
    }
    p.push([1200,136+layer*34],[1200,237])
    path(g,p,layer?night?'#283556':dusk?'#956777':'#7bb1b8':night?'#4a4572':dusk?'#c28a94':'#96c6d1',1,true)
  }
  const tower=(x,h,w,kind=0)=>{
    const y=225-h
    const col=night?['#1d3353','#254669','#312d54']:dusk?['#986284','#b9808c','#cc9692']:['#6c99b2','#8cb6c5','#96b6c8','#9db6be']
    const colour=col[Math.floor(rnd()*col.length)]
    roundBox(g,x,y,w,h,kind===1?[w*.42,w*.42,0,0]:[2,2,0,0],wash(g,y,h,[colour,night?'#1d3750':dusk?'#a2758a':'#c1d4d3']))
    if(kind===2){
      path(g,[[x,y],[x+w*.6,y-16],[x+w,y]],colour,1,true)
      for(const k of [-2,2])path(g,[[x+w*.6+k,y-15],[x+w*.6+k,y-32]],colour,1.6)
      for(let j=1;j<5;j++){
        const a=y+(j-1)*h/4,b=a+h/4
        path(g,[[x,a],[x+w,b]],'#f1f6ef93',1.65)
        path(g,[[x,b],[x+w,a]],'#f1f6ef93',1.65)
      }
    }
    if(!kind&&rnd()<.49)roundBox(g,x+w*.18,y-rnd()*9,w*.61,11,1,colour)
    g.fillStyle=night?'#b5c8fc20':'#fff7d83d';g.fillRect(x+1,y+4,w*.24,h-4)
    g.fillStyle='#18265719';g.fillRect(x+w*.758,y+4,w*.242,h-4)
    for(let j=y+6;j<221;j+=6)for(let k=3;k<w-3;k+=5)if(rnd()<(night?.64:.5)){
      g.fillStyle=night?(rnd()<.68?'#ffd881bb':'#a0dbf398'):'#fff4e785'
      g.fillRect(x+k,j,kind===1?1.4:2.4,kind===1?4.9:2.2)
    }
  }
  const world=scene?scenery(g,mood,rnd,{ellipse,roundBox,path,glow,bead,wash}):null
  if(world)world.back(scene)
  else{
    for(let x=-9;x<1200;){const w=12+rnd()*26;tower(x,35+rnd()*66,w);x+=w*.79}
    tower(304,124,31);tower(759,123,38,2);tower(951,174,46,1);tower(1016,111,41)
    for(let x=-5;x<1200;){const w=15+rnd()*22;tower(x,18+rnd()*48,w);x+=w*.85}
  }
  if(!night)g.fillStyle=wash(g,44,181,['#ffffff03','#faf8ef28','#ffe9bd4d'])
  else g.fillStyle=wash(g,44,181,['#07152a00','#8eb2fa18'])
  g.fillRect(0,42,1200,184)
  if(!night)glow(g,sunX,sunY,303,'#ffebba99')
  const harbour=night?['#33547e','#184e71','#103750']:dusk?['#e19e8a','#4a94a6','#196c86']:['#8cd7da','#46c1c8','#198caa']
  g.fillStyle=wash(g,224,576,waterFor(scene,mood)||harbour)
  g.fillRect(0,224,1200,576)
  for(let i=0;i<2870;i++){
    const x=rnd()*1200,y=225+rnd()*575
    const l=3+rnd()*22,ref=abs(x-(night?1023:sunX))<(32+(y-210)*.226)*rnd()
    ellipse(g,x,y,l,ref?2.2:rnd()*1.526,ref?'#ffecb5b0':rnd()<.6?'#e7fcfc34':'#19446221')
  }
  world?.waterside(scene)
  if(scene===2||scene===3)return
  for(const [x,y,w] of [[435,69,12],[462,54,7],[866,104,11],[893,95,8],[662,33,8]]){
    g.beginPath();g.moveTo(x-w,y-4);g.quadraticCurveTo(x-3,y-7,x,y);g.quadraticCurveTo(x+6,y-9,x+w,y-5)
    g.strokeStyle=night?'#ead7caab':'#285776a2';g.lineWidth=2.4;g.stroke()
  }
}
export function previewScene(canvas,scene,mood){
  const g=canvas.getContext('2d')
  g.save()
  g.scale(canvas.width/737,canvas.height/295)
  g.translate(scene===0?-293:-212,0)
  skyline(g,mood,randomize(772),scene)
  g.restore()
}
function quay(g,rnd,scene){
  const {x,y,rx,ry}=land
  ellipse(g,x+6,y+68,rx+12,ry+4,'#0d636f66')
  for(let i=0;i<167;i++){
    const a=rnd()*PI
    ellipse(g,x+cos(a)*(rx+16),y+65+sin(a)*(ry+6),rnd()*9+3,rnd()*3+1,'#eaffef9c')
  }
  for(let i=55;i>0;i-=2)ellipse(g,x,y+i,rx,ry,'#756257')
  for(let j=0;j<3;j++)for(let i=-1;i<39;i++){
    const point=(a,h)=>[x+cos(a)*rx,y+sin(a)*ry+h]
    const a=(i+(j%2)*.5)*PI/38,b=a+PI/38
    path(g,[point(a,j*17+6),point(b,j*17+6),point(b,j*17+22),point(a,j*17+22)],
      ['#a8876f','#b2967c','#cdb299','#be9c80'][Math.floor(rnd()*4)],1,true)
    path(g,[point(a,j*17+7),point(b,j*17+7)],'#ffdfb875',1.8)
  }
  ellipse(g,x,y,rx+1,ry+2,'#ead6ae')
  ellipse(g,x,y-2,rx-11,ry-9,'#699f32')
  ellipse(g,x,y-6,rx-12,ry-11,wash(g,259,439,lawnFor(scene)))
  for(let j=0;j<1960;j++){
    const a=rnd()*tau, r=sqrt(rnd())
    ellipse(g,x+cos(a)*r*(rx-18),y-6+sin(a)*r*(ry-17),rnd()*6+.8,rnd()*2+.4,rnd()<.54?'#fffba039':'#47874224')
  }
  const track=(p,width)=>{
    const stroke=(c,w)=>{
      g.beginPath();g.moveTo(...p[0]);g.bezierCurveTo(...p[1]);g.bezierCurveTo(...p[2])
      g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()
    }
    stroke('#809e42',width+6);stroke('#e5bc88',width+2);stroke('#f6d9a9',width)
    g.setLineDash([2,14]);stroke('#c69c7885',width);g.setLineDash([])
  }
  track([[875,655],[637,565,728,475,533,454],[384,434,499,379,292,348]],34)
  track([[549,457],[675,398,811,496,895,414],[951,359,856,347,766,321]],22)
  for(let j=0;j<15;j++){
    const a=.113+j*.196,x=land.x+cos(a)*518,y=land.y+sin(a)*211
    if(x>784&&x<963)continue
    ellipse(g,x,y,8,4,'#9c7248')
    roundBox(g,x-4,y-21,8,21,3,'#936445')
    ellipse(g,x,y-21,6,3,'#e4c896')
  }
  // A timber landing projects into the bay.
  for(const x of [827,966])for(const y of [676,732]){
    roundBox(g,x-8,y-18,16,56,5,'#764b37')
    ellipse(g,x,y+35,8,5,'#634432')
  }
  path(g,[[822,660],[927,638],[994,726],[875,747]],'#75492f',1,true)
  for(let i=0;i<9;i++){
    const x=821+i*6.35,y=652+i*10.1
    path(g,[[x,y],[x+106+i, y-19],[x+112+i,y-10],[x+5,y+9]],i%2?'#e5aa68':'#d9985a',1,true)
  }
  for(const [x,y] of [[834,671],[932,650],[876,741],[986,718]]){
    roundBox(g,x-8,y-26,16,37,6,'#936040')
    ellipse(g,x,y-24,8,4,'#f6ca89')
    roundBox(g,x-9,y-16,18,3,2,'#402c27')
  }
}
function flower(g,x,y,r,c){
  for(let i=0;i<5;i++){
    const a=tau*i/5
    ellipse(g,x+r*.68*cos(a),y+r*.613*sin(a),r*.58,r*.368,c,a)
  }
  ellipse(g,x,y,r*.362,r*.307,'#ffda61')
}
function greenery(g,key,x,y,scale,rnd){
  g.save();g.translate(x,y);g.scale(scale,scale)
  shadow(g,6,1,48,12)
  if(key==='tree'||key==='blossom'){
    const spring=key==='blossom'
    for(const [a,b] of [[-27,-72],[4,-84],[29,-65]]){
      path(g,[[0,0],[-3,-38],[a,b]],'#745035',9)
      path(g,[[-2,-3],[-5,-41],[a-1,b+3]],'#b98252',3)
    }
    for(const [cx,cy,r] of [[-23,-65,24],[29,-64,26],[10,-93,31],[-17,-88,30],[6,-70,29]]){
      bead(g,cx,cy,r,r*.961,spring?'#ffbbcb':'#b6d964',spring?'#c64c64':'#448139')
      for(let i=0;i<25;i++){
        const t=rnd()*tau,R=rnd()*r
        const fx=cx+cos(t)*R,fy=cy+sin(t)*R
        if(spring)flower(g,fx,fy,3.2+rnd()*4.8,rnd()<.541?'#f7869c':'#ffc8d7')
        else ellipse(g,fx,fy,rnd()*4+2,2.2,rnd()<.621?'#eef47479':'#2e6e2c47',t)
      }
    }
  }else{
    for(let i=0;i<14;i++){
      const r=8+rnd()*12,t=i*2.3
      const x=cos(t)*24*rnd(), y=-r+rnd()*6
      bead(g,x,y,r,r*.91,'#b9dc5b','#38743d')
    }
    if(key==='flowers')for(let i=0;i<17;i++){
      const a=i*2.368
      flower(g,cos(a)*26*rnd(),-12-rnd()*19,3.7+5.442*rnd(),['#fff9e0','#ff6c8d','#ffaea7','#ffca54'][i%4])
    }
  }
  g.restore()
}
function decorate(g,item,x,y){
  const {key,scale,turn}=item
  const angle=turn*PI/12
  const rnd=randomize(item.id*7431+137)
  g.save();g.translate(x,y)
  g.scale(scale,scale)
  if(key==='bench'||key==='fence'||key==='trail'){
    g.scale(1,.75);g.rotate(angle)
    if(key==='trail'){
      for(const [x,y,w] of [[-25,-1,22],[0,3,23],[25,-2,22]]){
        ellipse(g,x,y+3,w*.53,17,'#a57d59')
        ellipse(g,x,y,w*.53,17,'#f5d19c')
      }
    }else{
      shadow(g,3,2,58,17,.32)
      for(const s of [-1,1]){
        roundBox(g,s*34-4,-62,9,62,4,key==='bench'?'#235445':'#ae6e40')
        if(key==='bench')roundBox(g,s*34-4,-19,9,28,4,'#21473d')
      }
      for(let j=0;j<3;j++){
        roundBox(g,-44,-57+j*11,88,10,4,wash(g,-57+j*11,10,['#ffcf82','#b46937']))
        if(key==='bench')roundBox(g,-46,-23+j*4,92,7,3,wash(g,-23+j*4,7,['#e9b06d','#984623']))
      }
      if(key==='bench')for(const s of [-1,1])roundBox(g,s*38-3,-34,8,24,4,'#1f5144')
    }
  }else{
    g.transform(1,0,sin(angle)*.141,1,0,0)
    if(key==='lantern'){
      shadow(g,4,2,26,9)
      roundBox(g,-3,-71,6,71,3,'#20584c')
      roundBox(g,-9,-12,18,12,4,'#194b41')
      glow(g,0,-76,42,'#ffdb79c2')
      bead(g,0,-74,14,18,'#fff3a6','#ee593c')
      for(const h of [-92,-59])roundBox(g,-8,h,16,6,3,'#a85b2f')
      path(g,[[-15,-90],[0,-102],[15,-90]],'#245d51',1,true)
    }else greenery(g,key,0,0,1,rnd)
  }
  g.restore()
}
let backing
function background(mood,scene=0){
  if(backing?.mood===mood&&backing.scene===scene)return backing.canvas
  const [canvas,g]=surface(1500,1000)
  g.scale(1.25,1.25)
  const rnd=randomize(772)
  skyline(g,mood,rnd,scene)
  quay(g,rnd,scene)
  // Tint the new lawns before planting so a hard edge never crosses the
  // tree canopy. Keep the original skyline's compositing for older files.
  const tint=()=>ellipse(g,land.x,land.y+5,land.rx+3,land.ry+25,mood===1?'#cb6d472c':'#0a244378')
  if(mood&&scene)tint()
  for(const [x,y,q,key] of [
    [172,438,1.274,'blossom'],[225,379,.825,'tree'],[332,317,.684,'tree'],[412,308,.769,'blossom'],
    [644,291,.81,'tree'],[722,304,.67,'tree'],[825,324,1.244,'blossom'],[978,389,.974,'tree'],
    [1021,429,.987,'blossom'],[1084,487,.811,'tree'],[234,607,.989,'blossom'],[102,529,.786,'tree']
  ])greenery(g,key,x,y,q,rnd)
  for(const [x,y,q] of [[181,476,.9],[376,336,.7],[618,327,.78],[903,371,.9],[369,633,1.2],[1108,514,.88],[974,571,.72],[767,657,.682],[177,573,1.135],[945,406,.671],[525,648,.8]]){
    greenery(g,'flowers',x,y,q,rnd)
    greenery(g,'shrub',x-37*q,y+7*q,q*.882,rnd)
  }
  for(let j=0;j<68;j++){
    const t=rnd()*tau,r=.784+rnd()*.133
    const x=land.x+cos(t)*land.rx*r,y=land.y+sin(t)*land.ry*r
    if(x>802&&x<927&&y>594)continue
    flower(g,x,y,1.891+rnd()*3.711,j%2?'#fffbe2':'#ffcca6')
  }
  if(mood){
    if(!scene)tint()
    for(const x of [233,580,930]){
      const y=land.y+sqrt(1-((x-land.x)/land.rx)**2)*land.ry-32
      decorate(g,{key:'lantern',id:x,scale:.691,turn:0},x,y)
    }
  }
  backing={mood,scene,canvas}
  return canvas
}
const proportions={
  clock:[215,331],ferry:[322,188],tram:[254,171],blue:[253,241],manmo:[256,224],
  bank:[187,361],ifc:[176,325],icc:[192,326],jardine:[197,286],hsbc:[211,282],
  expo:[304,217],airport:[307,219],stadium:[268,199],choi:[302,217],space:[277,191],
}
export function drawGarden(g,game,{demo=false,focus=null,full=false,quiet=false}={}){
  g.save()
  g.scale(g.canvas.width/sceneWidth,g.canvas.height/sceneHeight)
  g.imageSmoothingQuality='high'
  g.drawImage(background(game.mood,game.scene),0,0,1200,800)
  const items=[...(demo?examples:game.items)]
  // Temporarily raise a selected piece, even when a taller building hides
  // it completely. Prints and deselected views keep natural depth order.
  const layer=i=>!demo&&!quiet&&focus===i.id?2:i.key==='trail'?0:1
  items.sort((a,b)=>layer(a)-layer(b)||a.y-b.y||a.id-b.id)
  const count=items.filter(i=>isArt(i.key)).length
  const resolution=full?(count>16?376:542):count>21?232:count>12?300:376
  const drawn=[]
  for(const item of items){
    const [x,y]=anchor(item.x,item.y)
    const sc=item.scale*(1+item.y*.089)
    const active=focus===item.id
    if(!isArt(item.key)){
      const h=({tree:124,blossom:124,bench:47,lantern:106,trail:22,fence:49}[item.key]??47)*sc
      const w=(item.key==='lantern'?48:105)*sc
      if(active)ellipse(g,x,y+2,w*.548,14,'#fff3b8eb')
      decorate(g,{...item,scale:sc},x,y)
      drawn.push({left:x-w/2,top:y-h,width:w,height:h+11,id:item.id})
      continue
    }
    const [w,h]=proportions[item.key]||[251,239]
    const frame=portrait(item.key,startAngle(item.key)+item.turn*PI/12,.229,resolution)
    const foot=min(y,736)
    const boxWidth=min(w*sc,2*min(x-12,sceneWidth-12-x))
    const boxHeight=min(h*sc,foot-40)
    const width=min(boxWidth,boxHeight*frame.w/frame.h)
    const size=min(boxWidth*frame.h/frame.w,boxHeight)
    shadow(g,x+.107*width,foot-6,width*.687,max(12,width*.171),.47)
    shadow(g,x,foot-8,width*.511,max(12,width*.134),.37)
    if(active&&!quiet){
      g.beginPath();g.ellipse(x,foot-3,width*.575,width*.168+4,0,0,tau)
      g.strokeStyle='#ffeb84';g.lineWidth=8;g.stroke()
      g.strokeStyle='#fffef4';g.lineWidth=3;g.stroke()
    }
    if(game.mood===2)glow(g,x,foot-size*.128,width*.784,'#ffc14947')
    const hit=paintToy(g,frame,x,foot,boxWidth,boxHeight)
    drawn.push({...hit,id:item.id})
    if(active&&!quiet){
      const cy=max(31,hit.top-24)
      path(g,[[x-15,cy-6],[x,cy+10],[x+15,cy-6]],'#124741',11)
      path(g,[[x-15,cy-6],[x,cy+10],[x+15,cy-6]],'#ffe178',6)
    }
  }
  g.restore()
  return drawn
}
export function hitPiece(boxes,x,y){
  for(let i=boxes.length-1;i>=0;i--){
    const b=boxes[i],u=(x-b.left)/b.width,v=(y-b.top)/b.height
    if(u<0||v<0||u>=1||v>=1)continue
    if(!b.frame)return b.id
    const {size,left,top,w,h,pixels}=b.frame
    const alpha=pixels[(Math.floor(top+h*v)*size+Math.floor(left+w*u))*4+3]
    if(alpha>0)return b.id
  }
  return null
}
export function swatch(canvas,key){
  const g=canvas.getContext('2d')
  g.clearRect(0,0,canvas.width,canvas.height)
  g.save();g.scale(canvas.width/144,canvas.height/144)
  decorate(g,{key,id:1,turn:0,scale:['blossom','tree','lantern'].includes(key)?.918:1.183},72,['blossom','tree','lantern'].includes(key)?131:96)
  g.restore()
}
