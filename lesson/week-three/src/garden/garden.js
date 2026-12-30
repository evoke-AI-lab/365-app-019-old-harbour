import { collection, byKey } from './catalogue.js'
import { isComplete,validProgress,upgradePlayheads } from './journey.js'

export const decor={
  blossom:['花樹','Blossom'], shrub:['灌木','Shrub'], flowers:['花叢','Flowers'],
  trail:['石徑','Path'], bench:['長椅','Bench'], lantern:['庭燈','Lamp'],
  tree:['榕樹','Banyan'], fence:['木欄','Fence']
}
export const climates=[['晴日','Day'],['晚霞','Dusk'],['夜色','Night']]
export const gardenViews=['garden','find','album']
export const maxItems=84
export const clip=(n,a,b)=>Math.max(a,Math.min(n,b))
export const settings=[['維港天際線','Harbour skyline'],['漁村帆影','Fishing village'],['山谷纜車','Cable cars'],['花燈夜市','Lantern market']]
export const fresh=()=>({stamps:[],items:[],mood:0,message:'',feature:null,scene:0,journal:{},bookmark:null})
export const started=g=>!!(g.stamps.length||g.items.length||g.mood||g.message||g.scene||Object.keys(g.journal).length)
export const isSample=g=>!g.stamps.length&&!g.items.length
export const owned=(g,key)=>g.stamps.includes(key)
export const available=(g,key)=>Object.hasOwn(decor,key)||owned(g,key)
export const isArt=key=>byKey.has(key)
export function nextStop(game,key,group=-1){
  const start=byKey.get(key)?.index??-1
  for(let i=1;i<=collection.length;i++){
    const node=collection[(start+i)%collection.length]
    if((group===-1||node.theme===group)&&!owned(game,node.key))return node.key
  }
  return group===-1?null:nextStop(game,key)
}
export function earn(game,key){
  if(!isArt(key)||owned(game,key)||!isComplete(game.journal[key]))return false
  game.stamps.push(key)
  return true
}
// Positions are independent of screen width and pixel density. The shoreline
// is an ellipse in these coordinates, so dragging across a corner is clamped.
export function within(x,y){
  const f=Math.max(1,Math.hypot(x,y))
  const round=v=>Math.round(v*10000)/10000
  return {x:round(x/f),y:round(y/f)}
}
export const examples=[
  ['clock',-.613,.122,1.1],['blue',-.106,-.469,1.05],
  ['manmo',.52,-.397,.952],['ferry',.348,.697,1.044],
  ['tram',-.315,.696,.804]
].map(([key,x,y,scale],i)=>({id:-i-1,key,x,y,scale,turn:0}))
function clearing(game,key){
  const suggestion=examples.find(i=>i.key===key)
  if(!game.items.length)return suggestion||{x:0,y:.193,scale:1}
  const positions=[{x:0,y:.165}]
  if(suggestion)positions.unshift(suggestion)
  for(const r of [.57,.84,.31,.958])for(let j=0;j<18;j++){
    const t=j*Math.PI/9+1.29
    positions.push({x:r*Math.cos(t),y:r*Math.sin(t)})
  }
  let best,score=-Infinity
  for(const {x,y} of positions){
    const distance=Math.min(...game.items.map(i=>Math.hypot(x-i.x,(y-i.y)*.73)))
    if(distance>.433)return within(x,y)
    if(distance>score){score=distance;best={x,y}}
  }
  return within(best.x,best.y)
}
export function place(game,key,point=null){
  if(!available(game,key)||game.items.length>=maxItems||
    (isArt(key)&&game.items.some(i=>i.key===key)))return false
  const pos=point||clearing(game,key)
  if(!Number.isFinite(pos.x)||!Number.isFinite(pos.y))return false
  let id=1+Math.max(0,...game.items.map(i=>i.id))
  if(id>1e8){id=1;while(game.items.some(i=>i.id===id))id++}
  const item={id,key,...within(pos.x,pos.y),turn:0,scale:isArt(key)?(game.items.length>9?.674:1):1}
  game.items.push(item)
  return true
}
// Taller silhouettes get the back rows. Place the others on an ellipse
// without moving any student-made paths, flowers or furniture.
export function arrange(game){
  const order=['bank','ifc','icc','clock','jardine','hsbc','signal','cape','iron']
  const height=i=>order.includes(i.key)?order.indexOf(i.key):order.length
  const pieces=game.items.filter(i=>isArt(i.key)).sort((a,b)=>height(a)-height(b))
  const count=pieces.length
  if(count<2)return false
  const rows=count<=4?2:count<=9?3:count<=18?4:count<=30?5:6
  const slots=Array.from({length:rows},(_,j)=>{
    const y=(j/(rows-1)*2-1)*(count>12?.837:.6)
    return {y,half:Math.sqrt(1-y*y)*.98,count:0}
  })
  for(let n=0;n<count;n++){
    const slot=slots.reduce((best,row)=>row.half/(row.count+.56)>best.half/(best.count+.56)?row:best)
    slot.count++
  }
  let i=0
  for(const row of slots){
    for(let j=0;j<row.count;j++){
      const x=row.count===1?0:(j/(row.count-1)*2-1)*row.half*(row.count===2?.66:1)
      Object.assign(pieces[i++],within(x,row.y),{scale:clip(Math.round(279/Math.sqrt(count))/100,.4,1.04)})
    }
  }
  return true
}
export function edit(game,id,op){
  const i=game.items.findIndex(piece=>piece.id===id)
  if(i<0)return false
  const item=game.items[i]
  switch(op){
    case 'remove':game.items.splice(i,1);break
    case 'cw':case 'ccw':item.turn=(item.turn+(op==='cw'?1:23))%24;break
    case 'grow':case 'shrink':
      item.scale=clip(Math.round((item.scale+(op==='grow'?.12:-.12))*100)/100,.4,1.48);break
    case 'left':case 'right':case 'up':case 'down':{
      const dx=op==='left'?-.06:op==='right'?.06:0
      const dy=op==='up'?-.085:op==='down'?.085:0
      Object.assign(item,within(item.x+dx,item.y+dy));break
    }
    default:return false
  }
  return true
}
export const sameKeys=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
export function readGarden(value,revision=4){
  if(revision===2){
    if(!sameKeys(value,['stamps','items','mood','message','feature'])&&!sameKeys(value,['stamps','items','mood','message']))return null
    value={...fresh(),...value}
  }else if(![3,4].includes(revision)||!sameKeys(value,Object.keys(fresh())))return null
  if(revision===3)value={...value,journal:upgradePlayheads(value.journal)}
  const {stamps,items,mood,message}=value
  if(!Array.isArray(stamps)||stamps.length>collection.length||!stamps.every(isArt)||
     new Set(stamps).size!==stamps.length||!Array.isArray(items)||items.length>maxItems||
     !Number.isInteger(mood)||!climates[mood]||typeof message!=='string'||message.length>90||
     /[\u0000-\u001f\u007f]/.test(message))return null
  if(value.feature!=null&&!stamps.includes(value.feature))return null
  if(!Number.isInteger(value.scene)||!settings[value.scene]||!validProgress(value.journal,value.bookmark,stamps))return null
  const ids=new Set(), keys=new Set()
  for(const item of items){
    if(!sameKeys(item,['id','key','x','y','turn','scale']))return null
    const {id,key,x,y,turn,scale}=item
    if(typeof key!=='string'||!available(value,key)||!Number.isInteger(id)||id<1||
       id>1e8||ids.has(id)||!Number.isInteger(turn)||turn<0||turn>23||
       ![x,y,scale].every(Number.isFinite)||scale<.4||scale>1.48||Math.hypot(x,y)>1.00015)return null
    if(isArt(key)&&keys.has(key))return null
    ids.add(id);keys.add(key)
  }
  return structuredClone({...value,feature:value.feature??null})
}
