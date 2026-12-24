import { test, expect } from 'vitest'
// @ts-expect-error Editable mapping module
import * as model from './model.js'
const {
  geo,
  sites,
  bounds,
  project,
  invert,
  register,
  initial,
  adjust,
  go,
  locate,
  view,
  mark,
  interval,
  clean,
  chooseYear,
  entry,
} = model

test('all four scans cover each saved grid position', () => {
  expect(geo.map((v: { year: number }) => v.year)).toEqual([1892, 1947, 1963, 1970])
  for (const { at } of sites) {
    for (let i = 0; i < 4; i++) {
      const [u, v] = register(i, at)
      expect(u).toBeGreaterThan(0)
      expect(u).toBeLessThan(1)
      expect(v).toBeGreaterThan(0)
      expect(v).toBeLessThan(1)
    }
  }
})
test('screen interaction and export project to the same point', () => {
  const s = initial()
  for (const [w, h] of [
    [340, 390],
    [1230, 680],
    [592, 397],
  ]) {
    const v = view(w, h, s.center, s.span)
    for (const { at } of sites) {
      const xy = invert(v, project(v, at))
      expect(xy[0]).toBeCloseTo(at[0])
      expect(xy[1]).toBeCloseTo(at[1])
    }
    expect(project(v, [836800, 818153])[1]).toBeLessThan(h / 2)
  }
})
test('placing the divider at the same era swaps rather than clones it', () => {
  const s = initial()
  const [a, b] = s.years
  chooseYear(s, 1, a)
  expect(s.years).toEqual([b, a])
})
test('each location has separate evidence and changing a free pin never silently carries it to a new site', () => {
  const s = initial()
  mark(s, 1, 0)
  mark(s, 2, 2)
  go(s, 1)
  expect(entry(s).marks).toEqual([-1, -1, -1, -1])
  go(s, 0)
  expect(entry(s).marks).toEqual([-1, 0, 2, -1])
  locate(s, [835600, 818008])
  mark(s, 0, 3)
  locate(s, [835670, 818104])
  expect(entry(s).marks).toEqual([-1, -1, -1, -1])
  expect(s.files[0].marks).toEqual([-1, 0, 2, -1])
  expect(clean(s)).toEqual(s)
})
test('bound changes between observations without dating the event exactly', () => {
  expect(interval([0, 0, 2, 1])).toEqual([1947, 1970])
  expect(interval([3, 1, 1, 1])).toBeNull()
  expect(interval([0, 3, 2, 2])).toBeNull()
  expect(interval([1, 0, 1, 1])).toBeNull()
})
test('clamp spatial controls, refuse malformed or oversize notes', () => {
  const s = initial()
  adjust(s, [-50, 0], 20)
  expect(s.center).toEqual([bounds[0], bounds[1]])
  expect(clean(s)).toEqual(s)
  expect(clean({ ...s, span: 0 })).toBeNull()
  expect(clean({ ...s, years: [0, 0] })).toBeNull()
  expect(clean({ ...s, site: 999 })).toBeNull()
  expect(clean({ ...s, files: null })).toBeNull()
  entry(s).claim = 'x'.repeat(601)
  expect(clean(s)).toBeNull()
})
