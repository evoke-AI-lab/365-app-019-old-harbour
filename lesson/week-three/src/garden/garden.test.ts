import { expect, test } from 'vitest'
import { readFileSync } from 'node:fs'
// @ts-expect-error Editable lesson source
import { collection, cardObservation } from './catalogue.js'
// @ts-expect-error Editable lesson source
import { buildToy } from './models.js'
// @ts-expect-error Editable lesson source
import { arrange, edit, earn, fresh, place, readGarden, nextStop, within } from './garden.js'
// @ts-expect-error Local software rasteriser
import { renderPixels } from './ceramic.js'
// @ts-expect-error The map reads the same positions as the cards
import { mapView, nearPoints } from './locator.js'
// @ts-expect-error Editable lesson source
import { answers,begin,mark,startQuiz,choose,check,proceed } from './journey.js'

function finishTour(game:ReturnType<typeof fresh>,key:string) {
  const trip=begin(game,key)
  for(let i=0;i<5;i++)mark(trip,i)
  expect(startQuiz(trip)).toBe(true)
  for(let i=0;i<5;i++){
    expect(choose(trip,answers(key,trip).indexOf(0))).toBe(true)
    expect(check(key,trip)).toBe(true)
    expect(proceed(trip)).toBe(true)
  }
  game.bookmark=null
  return earn(game,key)
}
test('48 distinct three-dimensional toys have a bilingual, sourced historical observation', () => {
  const ids = new Set<string>()
  const footprints = new Set<number>()
  for(const place of collection) {
    ids.add(place.key)
    expect(place.lon).toBeGreaterThan(113.8)
    expect(place.lon).toBeLessThan(114.5)
    expect(place.lat).toBeGreaterThan(22.1)
    expect(place.lat).toBeLessThan(22.6)
    for(const pair of [place.name, place.area, place.clue, place.ask, place.why, ...place.answers]) {
      expect(pair[0]).toMatch(/[\u3400-\u9fff]/)
      expect(pair[1]).toMatch(/[a-z]/i)
      expect(pair[1]).not.toMatch(/[\u3400-\u9fff]/)
    }
    expect(place.source[0]).toMatch(/^https:\/\//)
    expect(place.source[1]).toMatch(/^https:\/\//)
    expect(place.photo.page).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
    const mesh = buildToy(place.key)
    expect(mesh.points.length).toBeGreaterThan(1200)
    expect(mesh.points.every(Number.isFinite)).toBe(true)
    expect(mesh.faces.length % 3).toBe(0)
    footprints.add(mesh.faces.length)
  }
  expect(ids.size).toBe(48)
  expect(footprints.size).toBeGreaterThan(40)
})
test('a stamp belongs to evidence, stays unique, and survives a validated round trip', () => {
  const game = fresh()
  const item = collection[0]
  expect(place(game,item.key)).toBe(false)
  expect(earn(game,item.key,1-item.correct)).toBe(false)
  expect(earn(game,item.key,item.correct)).toBe(false)
  expect(finishTour(game,item.key)).toBe(true)
  expect(earn(game,item.key)).toBe(false)
  expect(game.stamps).toEqual([item.key])
  expect(place(game,item.key)).toBe(true)
  expect(place(game,item.key)).toBe(false)
  expect(readGarden(JSON.parse(JSON.stringify(game)))).toEqual(game)
  expect(readGarden({...game, stamps:[]})).toBeNull()
  expect(readGarden({...game, stamps:['unknown']})).toBeNull()
  expect(readGarden({...game, items:Array(500).fill(game.items[0])})).toBeNull()
})
test('a full garden can be rearranged without losing stamps, rotations, messages or decorations', () => {
  const game=fresh()
  for(const p of collection){
    expect(finishTour(game,p.key)).toBe(true)
    expect(place(game,p.key,{x:0,y:0})).toBe(true)
  }
  expect(nextStop(game,'clock')).toBeNull()
  game.feature='blue'
  game.message='從海旁望向城市。'
  edit(game,1,'ccw')
  for(let i=0;i<36;i++)expect(place(game,'blossom')).toBe(true)
  const before=structuredClone(game.items.slice(48))
  expect(place(game,'trail')).toBe(false)
  expect(arrange(game)).toBe(true)
  expect(new Set(game.items.slice(0,48).map((o:{x:number,y:number})=>[o.x,o.y].join(','))).size).toBe(48)
  expect(game.items[0].turn).toBe(23)
  expect(game.items.slice(48)).toEqual(before)
  expect(readGarden(game)).toEqual(game)
  expect(edit(game,1,'remove')).toBe(true)
  expect(place(game,'clock')).toBe(true)
  expect(game.stamps).toHaveLength(48)
  expect(readGarden(game)).toEqual(game)
})
test('bounds, turn, colour, message and featured stamp validation preserve previously earned items',()=>{
  const game=fresh()
  finishTour(game,'clock')
  place(game,'clock',{x:17,y:23})
  const first=game.items[0]
  expect(first.x).toBeCloseTo(within(17,23).x)
  expect(readGarden(game)).toEqual(game)
  for(const defect of [{turn:24},{scale:1.481},{key:'blue'},{id:0},{x:1.3},{y:NaN},{hidden:1}]){
    expect(readGarden({...game,items:[{...first,...defect}]})).toBeNull()
  }
  for(const defect of [{mood:3},{message:'x'.repeat(91)},{feature:'blue'},{message:'\n'},{stamps:['clock','clock']}]){
    expect(readGarden({...game,...defect})).toBeNull()
  }
  expect(readGarden({...game,items:[first,first]})).toBeNull()
  expect(readGarden({...game,items:[first,{...first,id:2}]})).toBeNull()
})
test('every licensed image is local, every zoom centre follows the selected place and nearby pins stay distinct',()=>{
  const images=new Set<string>()
  const attribution=readFileSync('notices/week-three/GARDEN.md','utf8')
  for(const p of collection){
    expect(p.photo.artist).toBeTruthy()
    expect(p.photo.license).toBeTruthy()
    expect(p.photo.terms).toMatch(/^https:\/\//)
    for(const link of [p.photo.page,p.photo.terms,...p.source]){
      expect(attribution).toContain(link)
    }
    expect(attribution).toContain(p.photo.artist)
    images.add(p.photo.page)
    const bytes=readFileSync('lesson/week-three/data/garden/'+p.key+'.jpg')
    expect(bytes[0]).toBe(255)
    expect(bytes[1]).toBe(216)
    for(const level of [1,2,3,4])expect(mapView(p.key,level)).toEqual({lon:p.lon,lat:p.lat,level})
  }
  expect(images.size).toBe(48)
  expect(nearPoints([{x:4,y:1,key:'a'},{x:1,y:0,key:'b'},{x:20,y:2,key:'c'}],0,0,5)
    .map((p:{key:string})=>p.key)).toEqual(['b','a'])
})
test('camera rotation changes the rendered building and preserves the roof and base',()=>{
  for(const key of ['bank','clock','lui','expo','ferry','stadium']){
    const model=buildToy(key)
    const a=renderPixels(model,124,-.42,.23,false),b=renderPixels(model,124,1.22,.32,false)
    expect(a.w*a.h).toBeGreaterThan(450)
    expect(Math.min(a.left,a.top,b.left,b.top)).toBeGreaterThan(0)
    expect(Math.max(a.left+a.w,a.top+a.h,b.left+b.w,b.top+b.h)).toBeLessThan(124)
    expect(Buffer.from(a.pixels).equals(Buffer.from(b.pixels))).toBe(false)
  }
})
test('all English and Chinese observations fit the 240-character classroom field without revealing unearned answers',()=>{
  for(const p of collection)for(const english of [false,true]){
    const clue=cardObservation(p,english,false)
    const earned=cardObservation(p,english,true)
    expect(clue).toContain(p.clue[Number(english)])
    expect(clue).not.toContain('✓')
    expect(earned).toContain('✓ '+p.answers[p.correct][Number(english)])
    expect(earned.length).toBeLessThanOrEqual(240)
  }
})
