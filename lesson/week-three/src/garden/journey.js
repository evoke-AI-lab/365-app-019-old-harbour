import { byKey } from './catalogue.js'
import { cues,previousCues } from './media.js'
import { stories } from './stories.js'

const bounded=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&
  Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))

// Times are measured on the final local recordings. A saved playhead is
// distinct from the visited segments. Seeking to the end cannot unlock a quiz.
export const timeAt=(key,index)=>cues[key][index]
export const endTime=key=>timeAt(key,5)
export function frameAt(key,position){
  for(let n=1;n<5;n++)if(position<cues[key][n])return n-1
  return 4
}
// A revised voice can be several seconds longer or shorter. Preserve the
// old scene and its relative position, including the exact end of a tour.
// Map only a valid old timestamp. New files still use strict current bounds.
export function upgradePlayheads(journal){
  if(!journal||typeof journal!=='object'||Array.isArray(journal))return null
  const output={...journal}
  for(const [key,old] of Object.entries(previousCues)){
    if(!Object.hasOwn(output,key))continue
    const trip=output[key]
    if(!trip||!bounded(trip.at,0,old[5]))return null
    const current=cues[key],end=old.findIndex(ms=>ms>trip.at)
    let at=current[5]
    if(end>0){
      const i=end-1
      const ratio=(trip.at-old[i])/(old[end]-old[i])
      at=Math.min(current[end]-1,current[i]+Math.round(ratio*(current[end]-current[i])))
    }
    output[key]={...trip,at}
  }
  return output
}
export const viewed=(trip,segment)=>!!(trip.seen&(1<<segment))
export function nextScene(trip){
  for(let i=0;i<5;i++)if(!viewed(trip,i))return i
  return -1
}
export const newTrip=()=>({at:0,continuous:true,seen:0,solved:0,pick:-1,attempts:[0,0,0,0,0],phase:'film',reply:''})
export function begin(game,key){
  if(!byKey.has(key)||!stories[key])return null
  game.bookmark=key
  return game.journal[key]??=newTrip()
}
export function review(trip){
  if(trip.solved!==5)return false
  Object.assign(trip,newTrip(),{seen:31})
  return true
}
export function mark(trip,scene){
  if(!bounded(scene,0,4))return false
  trip.seen|=1<<scene
  return true
}
export function startQuiz(trip){
  if(trip.seen!==31||trip.solved===5)return false
  trip.phase='quiz'
  return true
}
export function answers(key,trip){
  const p=byKey.get(key)
  const q=trip.solved
  if(!p||q>=5)return []
  const order=[0,1,2]
  // Mix both the location of the best choice and the two distractors.
  const patterns=[[1,2,0,2,1],[0,2,1,0,1],[2,1,2,1,0],[1,0,2,0,2],[2,0,1,2,0],[0,1,2,1,0]]
  const offset=(patterns[(p.index*5+Math.floor(p.index/6))%6][q]+trip.attempts[q])%3
  if((p.index+q+trip.attempts[q])%2)[order[1],order[2]]=[order[2],order[1]]
  return order.map((_,i)=>order[(3+i-offset)%3])
}
export function choose(trip,choice){
  if(trip.phase!=='quiz'||trip.seen!==31||trip.solved>=5||trip.reply||!bounded(choice,0,2))return false
  trip.pick=choice
  return true
}
export function check(key,trip){
  if(!byKey.has(key)||!stories[key]||trip.phase!=='quiz'||trip.seen!==31||
    trip.solved>=5||trip.reply||trip.pick<0)return false
  if(answers(key,trip)[trip.pick]!==0){trip.reply='retry';return true}
  trip.reply='right'
  return true
}
export function proceed(trip){
  if(!trip.reply||trip.phase!=='quiz'||trip.solved===5)return false
  if(trip.reply==='right')trip.solved++
  else trip.attempts[trip.solved]=Math.min(999,trip.attempts[trip.solved]+1)
  trip.pick=-1
  trip.reply=''
  if(trip.solved===5)trip.phase='film'
  return true
}
export function isComplete(trip){
  return trip?.seen===31&&trip.solved===5&&trip.reply===''&&trip.pick===-1
}
export function validProgress(journal,bookmark,stamps){
  if(!journal||typeof journal!=='object'||Array.isArray(journal)||
     Object.keys(journal).length>48||bookmark!==null&&(!byKey.has(bookmark)||!Object.hasOwn(journal,bookmark)))return false
  for(const [key,trip] of Object.entries(journal)){
    if(!byKey.has(key)||!exact(trip,Object.keys(newTrip()))||typeof trip.continuous!=='boolean'||
      !bounded(trip.at,0,endTime(key))||!bounded(trip.seen,0,31)||!bounded(trip.solved,0,5)||
      !bounded(trip.pick,-1,2)||!['film','read','quiz'].includes(trip.phase)||
      !['','right','retry'].includes(trip.reply)||!Array.isArray(trip.attempts)||trip.attempts.length!==5||
      !trip.attempts.every((n,i)=>bounded(n,0,999)&&(i<=trip.solved||n===0)))return false
    if(trip.seen!==31&&(trip.phase==='quiz'||trip.solved||trip.pick!==-1||trip.attempts.some(Boolean)))return false
    if(trip.solved===5&&(!isComplete(trip)||!stamps.includes(key)||trip.phase==='quiz'))return false
    if(trip.reply&&(trip.pick<0||(trip.reply==='right')!==(answers(key,trip)[trip.pick]===0)))return false
  }
  return true
}

