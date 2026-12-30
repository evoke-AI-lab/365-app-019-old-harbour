import { test,expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
// @ts-expect-error Local editable JavaScript lesson
import { collection } from './catalogue.js'
// @ts-expect-error Local editable JavaScript lesson
import { stories } from './stories.js'
// @ts-expect-error Local editable JavaScript lesson
import { guideCast,cues,otherPhotos,previousCues } from './media.js'
// @ts-expect-error Local editable JavaScript lesson
import { reels } from './reels.js'
// @ts-expect-error Local editable JavaScript lesson
import { fresh,place,earn,readGarden,settings,edit } from './garden.js'
// @ts-expect-error Local editable JavaScript lesson
import { answers,begin,mark,nextScene,frameAt,timeAt,endTime,startQuiz,choose,check,proceed,isComplete,review } from './journey.js'

const hash=(file:string)=>createHash('sha256').update(readFileSync(file)).digest('hex')
const matchKeys=(data:object)=>expect(Object.keys(data)).toEqual(collection.map((p:{key:string})=>p.key))
const pair=(line:string[])=>{
  expect(line).toHaveLength(2)
  for(const entry of line)expect(entry.trim()).toBeTruthy()
  expect(line[1]).not.toMatch(/[\u3400-\u9fff]/)
}
test('48 editorial timelines and 240 bilingual three-choice questions point to real scenes',()=>{
  matchKeys(stories)
  const balance=[0,0,0]
  for(const {key} of collection){
    const {scenes,quiz}=stories[key]
    expect(scenes).toHaveLength(5)
    expect(quiz).toHaveLength(5)
    for(const line of scenes)pair(line)
    const trip=begin(fresh(),key)
    const slots=new Set()
    for(const [index,q] of quiz.entries()){
      pair(q.prompt)
      expect(scenes[q.scene]).toBeDefined()
      expect(q.options).toHaveLength(3)
      for(const line of q.options)pair(line)
      for(const n of [0,1])expect(new Set(q.options.map((line:string[])=>line[n])).size).toBe(3)
      const slot=answers(key,{...trip,solved:index}).indexOf(0)
      balance[slot]++
      slots.add(slot)
    }
    expect(slots.size).toBe(3)
  }
  expect(balance).toEqual([80,80,80])
  expect(reels.clock[1].file).toBe('terminus')
  expect(otherPhotos.terminus.date).toBe('1916')
  expect(stories.steps.scenes[2][0]).toContain('約')
  expect(stories.steps.scenes[3][0]).toContain('約')
  expect(stories.police.scenes[2][0]).toContain('報時塔')
})

test('five credited, distinct local photographs per film and a shared 1916 railway source',()=>{
  matchKeys(reels)
  const credits=readFileSync('notices/week-three/PHOTOS.md','utf8')
  const all=new Map<string,string[]>()
  for(const {key} of collection){
    const shots=reels[key]
    expect(shots).toHaveLength(5)
    const titles=new Set()
    for(const shot of shots){
      pair(shot.label)
      for(const value of [shot.page,shot.terms,shot.artist,shot.license,...shot.label])expect(credits).toContain(value)
      expect(shot.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(shot.terms).toMatch(/^https:\/\/creativecommons\.org\//)
      expect(shot.license).toMatch(/^(CC BY(-SA)? \d\.\d|CC BY-SA 3\.0 tw|CC0|Public domain)$/i)
      if(shot.license==='CC BY-SA 3.0 tw'){
        expect(key).toBe('lui')
        expect(shot.terms).toBe('https://creativecommons.org/licenses/by-sa/3.0/tw/deed.en')
      }
      expect(shot.date).toMatch(/\d{4}/)
      expect(shot.page).not.toMatch(/Kcrtst1952|cityu/i)
      expect(shot.file).toMatch(/^([a-z]+|(angle-[a-z]+|view-\d+)\.jpg)$/)
      const path='lesson/resources/'+(shot.file.endsWith('.jpg')?shot.file:'photo-'+shot.file+'.jpg')
      const digest=hash(path)
      expect(readFileSync(path).subarray(0,2).toString('hex')).toBe('ffd8')
      titles.add(shot.page)
      all.set(digest,[...(all.get(digest)||[]),key])
    }
    expect(titles.size).toBe(5)
    expect(stories[key].scenes.flat().join(' ')).not.toMatch(/模型|轉動模型|miniature|\bmodel\b/i)
  }
  expect(all.size).toBe(239)
  expect([...all.values()].filter(s=>s.length>1)).toEqual([['clock','terminus']])
  expect(reels.clock[1].date).toBe('1916')
  expect(reels.clock[2].date).toBe('1972')
  expect(reels.signal[0].date).toContain('1933')
  expect(reels.airport[1].date).toBe('2022')
  expect(reels.airport[3].date).toBe('1998.06')
  expect(reels.yamen[4].date).toBe('1989')
  expect(cues.tea[2]).toBe(11640)
})

test('first views are loaded from local resources without JPEG imports in the startup script',()=>{
  const moduleText=readFileSync('lesson/week-three/src/garden/images.js','utf8')
  expect(moduleText).not.toMatch(/data:image|import .*from .*\.jpg/)
  expect(moduleText).toContain('NEXT_PUBLIC_BASE_PATH')
  for(const {key} of collection){
    expect(hash('lesson/resources/photo-'+key+'.jpg')).toBe(hash('lesson/week-three/data/garden/'+key+'.jpg'))
  }
})

test('playing and pausing a photograph never depend on a frame renderer or timer loop',()=>{
  const player=readFileSync('lesson/week-three/src/garden/film.js','utf8')
  expect(player).not.toMatch(/requestAnimationFrame|setInterval|<canvas|ceramic\.js|paintToy|setProperty\('--slide'/)
  expect(player).toContain("'timeupdate'")
  expect(player).toContain('image.decode()')
  expect(player).toContain('clearTimeout(timer)')
})

test('revision 3 playheads stay inside the corresponding revised scene with stamps and attempts intact',()=>{
  expect(Object.keys(previousCues)).toHaveLength(9)
  for(const key of Object.keys(previousCues)){
    const game=fresh()
    const trip=begin(game,key),old=previousCues[key]
    for(let i=0;i<5;i++)for(const at of [old[i],Math.floor((old[i]+old[i+1])/2),old[i+1]-1]){
      trip.at=at
      trip.continuous=false
      trip.seen=(1<<i)-1
      const copy=readGarden(game,3)
      expect(frameAt(key,copy.journal[key].at)).toBe(i)
      expect(copy.journal[key].seen).toBe(trip.seen)
      expect(copy.journal[key].continuous).toBe(false)
      expect(trip.at).toBe(at)
      expect(readGarden(copy,4)).toEqual(copy)
    }
    trip.at=old[5]
    trip.seen=31
    trip.phase='quiz'
    trip.solved=2
    trip.attempts=[0,1,1,0,0]
    game.stamps.push(key)
    const restored=readGarden(game,3)
    expect(restored.journal[key]).toEqual({...trip,at:endTime(key)})
    expect(restored.stamps).toEqual([key])
    trip.at++
    expect(readGarden(game,3)).toBeNull()
  }
})

test('each local guide, recording and second photo has complete, traceable attribution',()=>{
  for(const data of [guideCast,cues,otherPhotos])matchKeys(data)
  const credit=readFileSync('notices/week-three/TOURS.md','utf8')
  const shots=new Set(),records=new Set(),names=new Map()
  for(const {key,photo} of collection){
    const [name,role]=guideCast[key]
    pair(name);pair(role)
    names.set(name[0],(names.get(name[0])||0)+1)
    expect(credit).toContain(name[0])
    expect(credit).toContain(name[1])
    const alt=otherPhotos[key]
    pair(alt.name)
    expect(alt.page).not.toEqual(photo.page)
    expect(alt.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    expect(alt.terms).toMatch(/^https:\/\/creativecommons\.org\//)
    for(const s of [alt.terms,alt.page,alt.artist,alt.license,alt.altDate])expect(credit).toContain(s)
    const jpg='lesson/resources/angle-'+key+'.jpg'
    expect(readFileSync(jpg).subarray(0,2).toString('hex')).toBe('ffd8')
    shots.add(hash(jpg))
    const mp3='lesson/resources/voice-'+key+'.mp3'
    expect(readFileSync(mp3).length).toBeGreaterThan(60000)
    records.add(hash(mp3))
  }
  expect(names.size).toBe(8)
  expect([...names.values()]).toEqual(Array(8).fill(6))
  expect(records.size).toBe(48)
  expect(shots.size).toBe(48)
})

test('all 240 timed scene boundaries select the matching caption and seeking cannot bypass reading',()=>{
  for(const {key} of collection){
    expect(cues[key]).toHaveLength(6)
    expect(timeAt(key,0)).toBe(0)
    expect(endTime(key)).toBeGreaterThan(18000)
    const trip=begin(fresh(),key)
    for(let i=0;i<5;i++){
      expect(timeAt(key,i+1)-timeAt(key,i)).toBeGreaterThan(999)
      expect(frameAt(key,timeAt(key,i))).toBe(i)
      expect(frameAt(key,timeAt(key,i+1)-1)).toBe(i)
      trip.at=endTime(key)
      expect(startQuiz(trip)).toBe(false)
      expect(choose(trip,0)).toBe(false)
      expect(nextScene(trip)).toBe(i)
      mark(trip,i)
    }
    expect(startQuiz(trip)).toBe(true)
    expect(nextScene(trip)).toBe(-1)
  }
})

test('a failed choice does not grant progress, retries shuffle and review never duplicates a stamp',()=>{
  for(const {key} of collection){
    const game=fresh(),trip=begin(game,key)
    for(let i=0;i<5;i++)mark(trip,i)
    startQuiz(trip)
    for(let i=0;i<5;i++){
      expect(check(key,trip)).toBe(false)
      const first=answers(key,trip)
      choose(trip,first.indexOf(1))
      check(key,trip)
      expect(trip.reply).toBe('retry')
      expect(choose(trip,first.indexOf(0))).toBe(false)
      expect(readGarden(game)).toEqual(game)
      proceed(trip)
      expect(trip.solved).toBe(i)
      expect(trip.attempts[i]).toBe(1)
      const next=answers(key,trip)
      expect(next.indexOf(0)).not.toBe(first.indexOf(0))
      choose(trip,next.indexOf(0))
      check(key,trip)
      expect(trip.reply).toBe('right')
      expect(earn(game,key)).toBe(false)
      proceed(trip)
    }
    expect(isComplete(trip)).toBe(true)
    expect(earn(game,key)).toBe(true)
    expect(earn(game,key)).toBe(false)
    expect(place(game,key)).toBe(true)
    expect(review(trip)).toBe(true)
    expect(trip.solved).toBe(0)
    expect(startQuiz(trip)).toBe(true)
    expect(game.items).toHaveLength(1)
    expect(readGarden(game)).toEqual(game)
  }
})

test('mid-film positions, selected choices, mistake feedback, skies and scenery survive a file round-trip',()=>{
  const original=fresh()
  const key='clock',trip=begin(original,key)
  trip.at=5321;mark(trip,0)
  expect(readGarden(original)).toEqual(original)
  const caseWith=(defect:object)=>readGarden({...original,journal:{clock:{...trip,...defect}}})
  for(const bad of [{at:NaN},{at:-2},{at:endTime(key)+1},{continuous:0},{seen:32},{seen:1.25},
    {solved:1},{phase:'skip'},{phase:'quiz'},{attempts:[0,0,0,0,1]},{attempts:[1]},{pick:4},{reply:'right'},{arbitrary:true}]){
    expect(caseWith(bad)).toBeNull()
  }
  for(const bad of [{scene:4},{scene:-1},{scene:.5},{bookmark:'blue'},{journal:{other:trip}},{journal:null}]){
    expect(readGarden({...original,...bad})).toBeNull()
  }
  for(let i=1;i<5;i++)mark(trip,i)
  startQuiz(trip)
  choose(trip,answers(key,trip).indexOf(2))
  expect(readGarden(original)).toEqual(original)
  check(key,trip)
  expect(caseWith({reply:'right'})).toBeNull()
  expect(caseWith({solved:5})).toBeNull()
  expect(settings).toHaveLength(4)
  for(let scene=0;scene<4;scene++)for(let mood=0;mood<3;mood++){
    const data=JSON.parse(JSON.stringify({...original,scene,mood}))
    expect(readGarden(data)).toEqual(data)
  }
})

test('a previous edition keeps its stamps, featured story, item positions and sizes, with the original skyline',()=>{
  const old=fresh()
  old.stamps=['clock','lui'];old.feature='clock'
  place(old,'lui',{x:.14,y:-.3});edit(old,1,'cw');edit(old,1,'grow')
  old.message='街角與海旁。'
  const {stamps,feature,mood,items,message}=old
  const legacy={stamps,feature,mood,items,message}
  expect(readGarden(legacy,2)).toEqual(old)
  expect(readGarden({stamps,mood,items,message},2).feature).toBeNull()
  expect(readGarden({...legacy,bookmark:'clock'},2)).toBeNull()
  expect(readGarden(legacy,3)).toBeNull()
  expect(readGarden(old,4)).toEqual(old)
  expect(readGarden(old,5)).toBeNull()
})

