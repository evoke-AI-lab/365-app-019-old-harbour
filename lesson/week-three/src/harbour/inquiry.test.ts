import { expect, test } from 'vitest'
// @ts-expect-error The activity uses editable JavaScript modules
import * as m from './model.js'
// @ts-expect-error Source control observations are recorded in the map grid
import * as g from './geo.js'

test('the three visual check points use each scan’s unique transform with a stationary 1947 reference', () => {
  expect(g.controls).toHaveLength(3)
  for (const control of g.controls) {
    expect(control.picks).toHaveLength(4)
    for (let i = 0; i < 4; i++) {
      const pos = control.picks[i]
      const norm = m.register(i, pos)
      expect(g.unmap(i, norm)[0]).toBeCloseTo(pos[0], 6)
      expect(g.unmap(i, norm)[1]).toBeCloseTo(pos[1], 6)
      expect(g.separation(control, i, 1)).toBe(g.separation(control, 1, i))
      expect(g.separation(control, i, i)).toBe(0)
      expect(m.project(m.view(360, 228, control.picks[1], 150), control.picks[1])).toEqual([180, 114])
    }
  }
})

test('fixed pin stays at screen centre and its normalized position never depends on the divider', () => {
  const s = m.initial()
  const before = m.pin(s).slice()
  for (const span of [280, 640, 1460, 3800]) {
    for (let j = 0; j < 5; j++) {
      m.chooseYear(s, 0, j)
      m.adjust(s, m.pin(s), span)
      for (const ratio of [0, 8, 41, 50, 100]) {
        s.ratio = ratio
        const v = m.view(302, 411, s.center, s.span)
        expect(m.project(v, m.pin(s))).toEqual([151, 205.5])
        expect(m.pin(s)).toEqual(before)
        if (j < 4) expect(g.unmap(j, m.register(j, before))).toEqual(before)
      }
    }
  }
})

test('the pair follows the evidence until the reader selects a pair, which stays with that site', () => {
  const s = m.initial()
  const f = m.entry(s)
  f.marks = [0, 0, 2, 1]
  expect(m.pairFor(f)).toEqual([1, 3])
  expect(m.assess(f)).toBe('bracket')
  m.pickPair(f, 0, 0)
  expect(m.pairFor(f)).toEqual([0, 3])
  expect(m.assess(f)).toBe('wider')
  m.pickPair(f, 1, 2)
  expect(m.assess(f)).toBe('works')
  m.pickPair(f, 0, 2)
  expect(m.pairFor(f)).toEqual([2, 3])
  m.pickPair(f, 1, 1)
  expect(m.pairFor(f)).toEqual([0, 1])
  m.go(s, 1)
  expect(m.entry(s).pair).toBeNull()
  m.go(s, 0)
  expect(m.pairFor(m.entry(s))).toEqual([0, 1])
})

test('an incomplete, ambiguous, conflicting or unchanged pair must not become a date claim', () => {
  const f = m.entry(m.initial())
  for (const [marks, reason] of [
    [[-1,-1,-1,-1], 'missing'], [[0,3,2,3], 'unclear'], [[0,2,2,2], 'works'],
    [[1,0,2,1], 'conflict'], [[0,1,0,1], 'conflict'], [[1,1,1,1], 'stable'],
    [[0,3,2,1], 'bracket'],
  ]) {
    f.marks = marks
    expect(m.assess(f)).toBe(reason)
  }
})

test('restore original .dd365 records, validate new annotations, compare radii, and guard replacements', () => {
  const s = m.initial()
  const legacy = JSON.parse(JSON.stringify(s))
  delete legacy.radius
  for (const f of legacy.files) {
    delete f.notes
    delete f.spots
    delete f.pair
  }
  expect(m.clean(legacy)).toEqual(s)
  const f = m.entry(s)
  f.notes[1] = 'HUNG HOM BAY'
  f.spots[1] = [836845, 818097]
  f.pair = [1, 2]
  s.radius = 120
  const saved = m.clean(s)
  expect(saved).toEqual(s)
  f.spots[1][0] = 0
  expect(m.entry(saved).spots[1][0]).toBe(836845)
  expect(m.clean(s)).toBeNull()
  expect(m.clean({...saved, radius: 777})).toBeNull()
  for (const bad of [{pair:[2,2]}, {pair:[3,2]}, {pair:[1,4]}, {notes:[null]}, {spots:[]},
    {spots:[null, 5, null, null]}, {notes:['','','','x'.repeat(121)]}]) {
    const invalid = structuredClone(saved)
    Object.assign(m.entry(invalid), bad)
    expect(m.clean(invalid)).toBeNull()
  }
  m.locate(saved, [835600, 818008])
  expect(m.hasWork(m.entry(saved))).toBe(false)
  m.entry(saved).notes[2] = 'Check the shore'
  expect(m.hasWork(m.entry(saved))).toBe(true)
})

test('equal-scale evidence details include every cited point, even at the edge of the selected window', () => {
  const s = m.initial()
  const f = m.entry(s)
  f.spots = [[834845,816885], [838195,820235], null, [836880,818017]]
  for (const [w, h] of [[158,133],[346,207],[775,360]]) {
    const v = m.view(w, h, m.pin(s), m.evidenceSpan(s, w, h))
    for (const p of f.spots.filter(Boolean)) {
      const [x,y] = m.project(v,p)
      expect(Math.abs(x-w/2)).toBeLessThan(w*0.46)
      expect(Math.abs(y-h/2)).toBeLessThan(h*0.46)
    }
  }
})

test('sample windows match map coordinates including half-pixel offsets and clipped borders', () => {
  for (const [i, sheet] of g.geo.entries()) {
    const width = [3328,2506,3328,1960][i]
    for (const centre of [m.sites[0].at,[834845,816885],[838195,820235]]) {
      for (const [w, h, span] of [[319,415,280],[801,409,1460],[788,454,3800]]) {
        const v = m.view(w,h,centre,span)
        const [sx, sy, sw, sh, dx, dy, dw, dh] = m.rasterWindow(v, sheet, width, width)
        for (const [x,y] of [centre, m.invert(v,[dx+dw*.3,dy+dh*.75])]) {
          const [u,r] = m.register(i,[x,y])
          const [px,py] = m.project(v,[x,y])
          expect(dx+(u*width-sx)*dw/sw).toBeCloseTo(px,6)
          expect(dy+(r*width-sy)*dh/sh).toBeCloseTo(py,6)
        }
      }
    }
  }
})

test('the closest matching model polygons identify all nine modern anchors without moving a pin', async () => {
  const { readFileSync } = await import('node:fs')
  const { inflateSync } = await import('node:zlib')
  const data = JSON.parse(inflateSync(readFileSync(new URL('../../data/district.deflate', import.meta.url))).toString())
  const snapshot = JSON.stringify(m.sites)
  const shapes = m.referenceOutlines(data.p)
  expect(shapes).toHaveLength(9)
  for (const shape of shapes) expect(shape.length).toBeGreaterThan(2)
  expect(m.referenceOutlines([[20,0,1,5,6,7,8]])[0]).toBeFalsy()
  expect(JSON.stringify(m.sites)).toBe(snapshot)
})

test('a marked clue gets a grid distance and bearing, not a coastline or a completion date', () => {
  const s = m.initial()
  expect(m.offset(s,1)).toBeNull()
  expect(m.recordSpot(s,[0,0])).toBe(false)
  expect(m.recordSpot(s,[836830,818093])).toBe(true)
  expect(m.offset(s,1)).toEqual({metres:50,direction:'NE'})
  m.recordSpot(s,[836800,818050])
  expect(m.offset(s,1)).toEqual({metres:3,direction:'S'})
  m.recordSpot(s,[836800,818053])
  expect(m.offset(s,1)).toEqual({metres:0,direction:null})
  expect(m.pin(s)).toEqual([836800,818053])
})

test('every combination of readings and chronological pairs obeys the water-to-land rule', () => {
  const file = m.entry(m.initial())
  let count = 0
  for (let n = 0; n < 625; n++) {
    file.marks = [0,1,2,3].map(i => Math.floor(n / 5 ** i) % 5 - 1)
    for (const p of [null,[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]) {
      file.pair = p
      const [a,b] = m.pairFor(file)
      expect(a < b && a >= 0 && b <= 3).toBe(true)
      const prove = m.interval(file.marks) !== null && file.marks[a] === 0 && file.marks[b] === 1
      expect(['bracket','wider'].includes(m.assess(file))).toEqual(prove)
      count++
    }
  }
  expect(count).toBe(4375)
})

test('a second reading checks visible clues and never changes the pupil’s chosen comparison', () => {
  const s = m.initial()
  const file = m.entry(s)
  file.pair = [0, 3]
  expect(m.reviewEvidence(s)).toEqual({ pair:[1,2], reason:'Missing', years:[1,2] })
  file.marks = [3,0,1,1]
  const copy = structuredClone(s)
  expect(m.reviewEvidence(s)).toEqual({ pair:[1,2], reason:'Revisit', years:[2] })
  expect(s).toEqual(copy)
  file.marks[2] = 2
  expect(m.reviewEvidence(s).reason).toBe('Trace')
  file.notes[1] = 'HUNG HOM BAY'
  expect(m.reviewEvidence(s).years).toEqual([2])
  file.spots[2] = [836648,818060]
  expect(m.reviewEvidence(s).reason).toBe('Discuss')
  expect(file.pair).toEqual([0,3])
  expect(m.pin(s)).toEqual([836800,818053])
})

test('uncertainty, a pier and a custom position do not trigger a prescribed land or water answer', () => {
  const s = m.initial()
  for (let i = 0; i <= m.sites.length; i++) {
    m.go(s,i)
    const {pair} = m.reviewEvidence(s)
    expect(pair[0]).toBeLessThan(pair[1])
    const f = m.entry(s)
    f.marks = [3,3,3,3]
    expect(m.reviewEvidence(s).reason).toBe('Unsure')
    expect(f.marks).toEqual([3,3,3,3])
  }
  m.go(s,6)
  m.entry(s).marks = [3,3,0,3]
  expect(m.reviewEvidence(s).reason).toBe('Trace')
  m.go(s,9)
  m.entry(s).pair = [0,3]
  m.entry(s).marks = [1,3,3,2]
  expect(m.reviewEvidence(s)).toEqual({pair:[0,3],reason:'Trace',years:[0,3]})
})

test('the two Hung Hom legend details are on the documented sides of the same pin and inside each scan', () => {
  const [x] = m.sites[0].at
  expect(g.lettering[1][0]).toBeGreaterThan(x)
  expect(g.lettering[2][0]).toBeLessThan(x)
  for (const i of [1,2]) {
    expect(m.inBounds(g.lettering[i])).toBe(true)
    expect(g.unmap(i, m.register(i,g.lettering[i]))).toEqual(g.lettering[i])
  }
})
