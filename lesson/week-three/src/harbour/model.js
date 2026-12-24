import { geo } from './geo.js'
export { geo }
export const bounds = [834845, 816885, 838195, 820235]
export const sites = [
  {
    at: [836800, 818053],
    name: ['香港體育館', 'Hong Kong Coliseum'],
    clue: [
      '在 1947 年圖找紅磡灣。再在 1963 年圖找出表示填海工程的英文。',
      'Find Hung Hom Bay on the 1947 map. Look for English lettering about reclamation in 1963.',
    ],
    read: [
      '1947 年圖把這裏畫在灣內。1963 年圖把這一帶列為填海工程範圍。1970 年圖的海堤輪廓較清晰，不能據此推算體育館落成年份。',
      'This lies in the bay in 1947. The 1963 map labels reclamation in this area. The 1970 outline is clearer but cannot date the construction of the stadium.',
    ],
  },
  {
    at: [836018, 818144],
    name: ['香港天文台百周年紀念大樓', 'HKO Centenary Building'],
    clue: [
      '在不同版本尋找天文台的英文名稱，看看海岸相對它移向哪一方。',
      'Find the Observatory label. Which way does the shore move relative to it?',
    ],
    read: [
      '天文台一帶在早期圖中已位於陸上。今天的大樓位置只是定位參照，舊圖上的建築物未必是同一幢。',
      'The Observatory area is on land in the early maps. A modern building anchors the pin, but an earlier footprint need not be that same building.',
    ],
  },
  {
    at: [836366, 817651],
    name: ['尖沙咀中心', 'Tsim Sha Tsui Centre'],
    clue: [
      '在 1947 年和 1963 年找火車路軌，沿東面海岸向南追蹤。',
      'Follow the eastern shore south along the railway in 1947 and 1963.',
    ],
    read: [
      '留意圖釘距離海邊很近，圖上岸線和填海界線的意思可能不同。接近界線時，可以把判斷列作待查。',
      'The pin is near the shore. A reclamation boundary can differ from the waterline. Mark uncertain evidence for follow-up.',
    ],
  },
  {
    at: [835477, 819269],
    name: ['油麻地戲院', 'Yau Ma Tei Theatre'],
    clue: [
      '以 1892 年的岸線為起點，再找 1947 年的街道和碼頭。',
      'Start from the 1892 coastline. Find streets and piers on the 1947 sheet.',
    ],
    read: [
      '1892 年這個位置靠近岸線。1947 年的街道已向西伸展。比較兩圖可以討論岸線變化，不能把戲院建成年份當作填海年份。',
      'The site was near the shore in 1892. By 1947 streets extend westward. A theatre construction date would not date reclamation.',
    ],
  },
  {
    at: [837614, 818345],
    name: ['黃埔號', 'The Whampoa'],
    clue: [
      '找船塢的英文標記。圖中哪些形狀可能是伸入陸地的水域？',
      'Find the dock labels. Which shapes might be water extending into land?',
    ],
    read: [
      '船塢區同時有陸地、構築物和水面。先辨認船塢的邊，再考慮圖釘的位置是否足以作出判定。',
      'A dock complex includes buildings, land and water. Check its edges before deciding if this pin is unambiguous.',
    ],
  },
  {
    at: [835531, 818095],
    name: ['九龍公園體育館', 'Kowloon Park Sports Centre'],
    clue: [
      '留意 1892 年的軍事用地。在 1947 年圖尋找彌敦道和兵房。',
      'Locate the military land in 1892, then Nathan Road and the barracks in 1947.',
    ],
    read: [
      '這一帶在早期圖已是陸地。改變的可以是土地用途，未必是海岸位置。',
      'The early maps show land here. Land use can change even if the coast does not cross the pin.',
    ],
  },
  {
    at: [835092, 818345],
    name: ['香港西九龍站', 'Hong Kong West Kowloon Station'],
    clue: [
      '先找 1947 年圖西邊的防波堤，再看南北兩端的岸線。',
      'Look for the western breakwater on the 1947 sheet. Trace the coast to the north and south.',
    ],
    read: [
      '防波堤內的水面仍然是水域。1892 年圖西邊有圖框和空白，不能只憑空白判斷。',
      'Sheltered water is still water. The 1892 margin and unmarked areas cannot be classified from blank space alone.',
    ],
  },
  {
    at: [836342, 818006],
    name: ['香港科學館', 'Hong Kong Science Museum'],
    clue: [
      '在 1963 年圖比較圖釘、鐵路和工程邊界，放大後是否更容易判讀？',
      'Compare the railway, pin and works boundary in 1963. Does zooming help?',
    ],
    read: [
      '鐵路以東有狹長線條，可能標示堤岸或界線。把不確定的地方和原因寫下，比猜一個年份可靠。',
      'Narrow marks east of the railway may indicate a seawall or boundary. Document the ambiguity before trying to date a change.',
    ],
  },
  {
    at: [836563, 817836],
    name: ['千禧新世界香港酒店', 'New World Millennium Hong Kong Hotel'],
    clue: [
      '比較 1963 年和 1970 年圖上紅磡灣南面的斜線及海岸。',
      'Compare the diagonal edges south of Hung Hom Bay in 1963 and 1970.',
    ],
    read: [
      '界線包圍某處，不代表當時工程已經完成。若要確定實際完工時間，還需要工程紀錄或有日期的照片。',
      'An enclosed boundary does not prove completion. Check works records or dated photographs to determine when work finished.',
    ],
  },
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
const empty = () => ({ marks: [-1, -1, -1, -1], claim: '', source: '', opened: false })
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
  return { marks: x.marks.slice(), claim: x.claim, source: x.source, opened: x.opened }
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
  }
}
