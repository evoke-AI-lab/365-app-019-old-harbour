import { geo } from './geo.js'
export { geo }
export const bounds = [834845, 816885, 838195, 820235]
export const sites = [
  { at: [836800, 818053], name: 'location0name', clue: 'location0clue', read: 'location0read' },
  { at: [836018, 818144], name: 'location1name', clue: 'location1clue', read: 'location1read' },
  { at: [836366, 817651], name: 'location2name', clue: 'location2clue', read: 'location2read' },
  { at: [835477, 819269], name: 'location3name', clue: 'location3clue', read: 'location3read' },
  { at: [837614, 818345], name: 'location4name', clue: 'location4clue', read: 'location4read' },
  { at: [835531, 818095], name: 'location5name', clue: 'location5clue', read: 'location5read' },
  { at: [835092, 818345], name: 'location6name', clue: 'location6clue', read: 'location6read' },
  { at: [836342, 818006], name: 'location7name', clue: 'location7clue', read: 'location7read' },
  { at: [836563, 817836], name: 'location8name', clue: 'location8clue', read: 'location8read' },
]
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
const limit = ([x, y]) => [
  clamp(Math.round(x), bounds[0], bounds[2]),
  clamp(Math.round(y), bounds[1], bounds[3]),
]
export const view = (w, h, center, span) => ({
  w,
  h,
  x: center[0],
  y: center[1],
  k: Math.max(w, h * 0.9) / span,
})
export const project = (v, [x, y]) => [v.w / 2 + (x - v.x) * v.k, v.h / 2 - (y - v.y) * v.k]
export const invert = (v, [x, y]) => [v.x + (x - v.w / 2) / v.k, v.y - (y - v.h / 2) / v.k]
export const register = (i, [x, y]) => [(x - geo[i].west) / geo[i].spanX, (geo[i].north - y) / geo[i].spanY]
export const entry = (s) => s.files[s.site]
export const radii = [30, 60, 120]
const empty = () => ({
  marks: [-1, -1, -1, -1],
  notes: ['', '', '', ''],
  spots: [null, null, null, null],
  pair: null,
  claim: '', source: '', opened: false,
})
export const hasWork = f => f.marks.some(x => x >= 0) || !!(f.claim || f.source || f.pair || f.notes.some(Boolean) || f.spots.some(Boolean))
export const inBounds = ([x,y]) => x >= bounds[0] && y >= bounds[1] && x <= bounds[2] && y <= bounds[3]
export function recordSpot(s, point) {
  if (!inBounds(point)) return false
  entry(s).spots[s.lead] = limit(point)
  return true
}
export function initial() {
  return {
    site: 0,
    free: [...sites[0].at],
    center: [...sites[0].at],
    span: 1460,
    ratio: 42,
    years: [1, 4],
    files: Array.from({ length: sites.length + 1 }, empty),
    lead: 1,
    mode: 'map',
    circle: false,
    radius: 60,
  }
}
export function adjust(s, center, span = s.span) {
  s.center = limit(center)
  s.span = clamp(Math.round(span), 280, 3800)
}
export const pin = (s) => sites[s.site]?.at || s.free
export function go(s, i) {
  s.site = i
  adjust(s, pin(s), 1460)
}
export function locate(s, point) {
  const p = limit(point)
  if (p.some((v, i) => v !== s.free[i])) s.files[sites.length] = empty()
  s.free = p
  s.site = sites.length
}
export function chooseYear(s, side, year) {
  if (s.years[1 - side] === year) s.years[1 - side] = s.years[side]
  s.years[side] = year
}
export function mark(s, i, status) {
  entry(s).marks[i] = status
}
// Only bound a change when an earlier observation of water precedes land.
// "Works" is not counted as completed land. Do not infer monotonic change.
export function interval(marks) {
  const lastSea = marks.lastIndexOf(0),
    firstLand = marks.indexOf(1)
  return lastSea < 0 || firstLand < 0 || firstLand <= lastSea
    ? null
    : [geo[lastSea].year, geo[firstLand].year]
}
const num = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi
const validPoint = (p) =>
  Array.isArray(p) && p.length === 2 && num(p[0], bounds[0], bounds[2]) && num(p[1], bounds[1], bounds[3])
// The optional pair belongs to one site. Until it is pinned by the reader,
// favour the narrowest non-conflicting observations. Never substitute a work
// boundary or a blank area for either observation.
export function pairFor(f) {
  if (f.pair) return f.pair.slice()
  if (interval(f.marks)) return [f.marks.lastIndexOf(0), f.marks.indexOf(1)]
  const readings = f.marks.flatMap((v, i) => v < 0 ? [] : [i])
  if (readings.length > 1) return [readings[0], readings.at(-1)]
  return readings[0] === 3 ? [1, 3] : [readings[0] ?? 1, 3]
}
export function pickPair(f, side, value) {
  const [a, b] = pairFor(f)
  f.pair = side ? [Math.min(a, value - 1), value] : [value, Math.max(b, value + 1)]
}
export function assess(f) {
  const [a, b] = pairFor(f)
  const [early, late] = [f.marks[a], f.marks[b]]
  const land = f.marks.indexOf(1)
  if (land >= 0 && f.marks.lastIndexOf(0) > land) return 'conflict'
  if (early === -1 || late === -1) return 'missing'
  if (early === 3 || late === 3) return 'unclear'
  if (early === 2 || late === 2) return 'works'
  if (early === late) return 'stable'
  const [first, last] = interval(f.marks)
  return geo[a].year === first && geo[b].year === last ? 'bracket' : 'wider'
}

// The lesson 004 shore exercise uses these same nine pins. Its two-sheet
// comparisons are an optional reading prompt, independent of the A/B claim.
// The original pier exercise has no equivalent land/works class here.
const comparisons = [
  [[1,2], [0,2]], [[1,2], [1,1]], [[1,2], [0,2]],
  [[0,1], [0,1]], [[1,2], [0,1]], [[0,1], [1,1]],
  [[0,2], [null,null]], [[1,3], [1,1]], [[1,2], [0,2]],
]
export function reviewEvidence(s) {
  const f = entry(s)
  const [pair, example] = comparisons[s.site] || [pairFor(f), [null,null]]
  const missing = pair.filter(i => f.marks[i] < 0)
  const revisit = pair.filter((i,j) => example[j] !== null && f.marks[i] !== 3 && f.marks[i] !== example[j])
  const untraced = pair.filter(i => !f.notes[i].trim() && !f.spots[i])
  const result = (reason, years = pair) => ({pair:pair.slice(), reason, years:years.slice()})
  if (missing.length) return result('Missing', missing)
  if (pair.every(i => f.marks[i] === 3)) return result('Unsure')
  if (revisit.length) return result('Revisit', revisit)
  if (untraced.length) return result('Trace', untraced)
  return result('Discuss')
}
// Keep the pin centred and all observed clues inside equal-sized evidence
// windows. The side length refers to the same HK1980 grid on all four scans.
export function evidenceSpan(s, w, h) {
  const [x, y] = pin(s)
  const k = Math.max(w, h * 0.9)
  const deltas = entry(s).spots.filter(Boolean).map(([e,n]) => Math.max(
    Math.abs(e-x) * k / w, Math.abs(n-y) * k / h,
  ))
  return Math.max(1480, Math.ceil(Math.max(0, ...deltas) / 0.375))
}
function record(x) {
  if (
    !x ||
    typeof x.claim !== 'string' ||
    x.claim.length > 600 ||
    typeof x.source !== 'string' ||
    x.source.length > 300 ||
    typeof x.opened !== 'boolean'
  )
    return null
  if (!Array.isArray(x.marks) || x.marks.length !== 4 || !x.marks.every((v) => num(v, -1, 3))) return null
  // v1 files before the evidence notebook have only marks, claim, source, opened.
  const { notes, spots, pair } = { ...empty(), ...x }
  if (!Array.isArray(notes) || notes.length !== 4 || !notes.every(n => typeof n === 'string' && n.length <= 120)) return null
  if (!Array.isArray(spots) || spots.length !== 4 || !spots.every(p => p === null || validPoint(p))) return null
  if (pair !== null && (!Array.isArray(pair) || pair.length !== 2 || !num(pair[0],0,2) || !num(pair[1],1,3) || pair[0] >= pair[1])) return null
  return {
    marks: x.marks.slice(), notes: notes.slice(), spots: spots.map(p => p && p.slice()), pair: pair && pair.slice(),
    claim: x.claim, source: x.source, opened: x.opened,
  }
}
export function clean(x) {
  if (
    !x ||
    !num(x.site, 0, sites.length) ||
    !validPoint(x.free) ||
    !validPoint(x.center) ||
    !num(x.span, 280, 3800) ||
    !num(x.ratio, 0, 100) ||
    !num(x.lead, 0, 3)
  )
    return null
  if (
    !Array.isArray(x.years) ||
    x.years.length !== 2 ||
    x.years[0] === x.years[1] ||
    !x.years.every((n) => num(n, 0, 4)) ||
    typeof x.circle !== 'boolean' ||
    (x.radius !== undefined && !radii.includes(x.radius)) ||
    !['map', 'story', 'book'].includes(x.mode)
  )
    return null
  if (!Array.isArray(x.files) || x.files.length !== sites.length + 1) return null
  const files = x.files.map(record)
  if (files.some((f) => !f)) return null
  return {
    site: x.site,
    free: x.free.slice(),
    center: x.center.slice(),
    span: x.span,
    ratio: x.ratio,
    years: x.years.slice(),
    files,
    lead: x.lead,
    mode: x.mode,
    circle: x.circle,
    radius: x.radius ?? 60,
  }
}

// Use the actual west, north and independent spans for every tile. Its outer
// bounds already incorporate the world-file half-pixel offset.
export function rasterWindow(v, sheet, width, height) {
  const [x, y] = project(v, [sheet.west, sheet.north])
  const w = sheet.spanX * v.k, h = sheet.spanY * v.k
  const l = Math.max(0,x), t = Math.max(0,y)
  const r = Math.min(v.w,x+w), b = Math.min(v.h,y+h)
  if (l >= r || t >= b) return null
  return [
    (l-x)*width/w, (t-y)*height/h, (r-l)*width/w, (b-t)*height/h,
    l, t, r-l, b-t,
  ]
}

export const modelGrid = { west:834840, north:820240, spanX:3360, spanY:3360 }
// The bundled geometry is simplified after original site centres are recorded.
// A strict one-metre matching limit accounts for rounding and simplification.
// This never changes the pin and never targets a student-selected position.
export function referenceOutlines(polygons) {
  const outlines = Array(sites.length).fill(null)
  const nearest = Array(sites.length).fill(1)
  for (const [, ...points] of polygons) {
    let area=0, u=0, v=0
    for (let i=0, j=points.length-2; i<points.length; j=i,i+=2) {
      const cross=points[j]*points[i+1]-points[i]*points[j+1]
      area+=cross
      u+=(points[j]+points[i])*cross
      v+=(points[j+1]+points[i+1])*cross
    }
    if (!area) continue
    const e=modelGrid.west+u/(3*area), n=modelGrid.north-v/(3*area)
    sites.forEach(({at},i) => {
      const gap=Math.hypot(e-at[0],n-at[1])
      if (gap >= nearest[i]) return
      nearest[i]=gap
      outlines[i]=Array.from({length:points.length/2},(_,j)=>[modelGrid.west+points[2*j],modelGrid.north-points[2*j+1]])
    })
  }
  return outlines
}

const winds = ['N','NE','E','SE','S','SW','W','NW']
export function offset(s,i) {
  const clue = entry(s).spots[i]
  if (!clue) return null
  const [x,y] = pin(s)
  const dx = clue[0]-x, dy = clue[1]-y
  const metres = Math.round(Math.hypot(dx,dy))
  const direction = metres ? winds[(Math.round(4*Math.atan2(dx,dy)/Math.PI)+8)%8] : null
  return { metres, direction }
}
