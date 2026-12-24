import y0 from '../../data/harbour/1892.webp'
import y1 from '../../data/harbour/1947.webp'
import y2 from '../../data/harbour/1963.webp'
import y3 from '../../data/harbour/1970.webp'
import pack from '../../data/district.deflate'
import { unzlibSync, strFromU8 } from 'fflate'
import { surface, loadImage, text, box, dot, line, label, mono } from '../shared/art.js'
import { clamp, tx, en } from '../shared/ui.js'
import { geo, view, project, sites, pin } from './model.js'
const urls = [y0, y1, y2, y3]
const images = [],
  promises = []
const red = '#bd3d1f',
  navy = '#173d4b'
export const dates = () => ['1892', '1947', '1963', '1970', tx("kdcaa902093eb")]
export const mapData = () => [...geo, { west: 834840, north: 820240, spanX: 3360, spanY: 3360 }]
function modern() {
  const { p, h } = JSON.parse(strFromU8(unzlibSync(Uint8Array.from(atob(pack), (s) => s.charCodeAt(0)))))
  const out = surface(2400, 2400),
    c = out.getContext('2d')
  c.scale(out.width / 3360, out.width / 3360)
  // DTM background is indicative only. No interpolation of historical shores.
  c.fillStyle = '#124759'
  c.fillRect(0, 0, 3360, 3360)
  for (let i = 0; i < h.length; i++) {
    const x = i % 226,
      y = Math.floor(i / 226)
    if (h[i] > 0) {
      const col =
        clamp(Math.round((h[i - 1] - h[i + 1] + h[i - 226] - h[i + 226]) * 0.54 - h[i] * 0.13), -24, 24) || 0
      c.fillStyle = 'rgb(' + (227 + col) + ',' + (215 + col) + ',' + (189 + col) + ')'
      const l = h[i - 1],
        r = h[i + 1],
        t = h[i - 226],
        b = h[i + 226]
      c.beginPath()
      c.roundRect(x * 15 - 18, y * 15 - 18, 16, 16, [
        !l && !t ? 8 : 0,
        !r && !t ? 8 : 0,
        !r && !b ? 8 : 0,
        !l && !b ? 8 : 0,
      ])
      c.fill()
    } else {
      c.fillStyle = '#6ea3b5'
      c.fillRect(x * 15 - 10, y * 15 - 10, 1.35, 1.35)
    }
  }
  for (const [height, ...poly] of p) {
    const a = Math.min(8, height * 0.05)
    c.beginPath()
    c.moveTo(poly[0], poly[1])
    for (let i = 2; i < poly.length; i += 2) c.lineTo(poly[i], poly[i + 1])
    c.closePath()
    c.save()
    c.shadowColor = 'rgba(10,52,65,.33)'
    c.shadowOffsetX = a
    c.shadowOffsetY = 1.3 * a
    c.fillStyle = height > 110 ? '#bb7951' : height > 45 ? '#c38e60' : height > 20 ? '#bba680' : '#faf4de'
    c.fill()
    c.restore()
    c.strokeStyle = '#8a704d'
    c.lineWidth = 0.75
    c.stroke()
  }
  return out
}
export async function need(i) {
  if (!promises[i]) {
    promises[i] = (i === 4 ? Promise.resolve().then(modern) : loadImage(urls[i])).then((img) => {
      images[i] = img
      return img
    })
  }
  return promises[i]
}
export async function allMaps() {
  return Promise.all([0, 1, 2, 3, 4].map(need))
}
function paper(c, v, i) {
  const src = images[i],
    m = mapData()[i]
  const [x, y] = project(v, [m.west, m.north]),
    w = m.spanX * v.k,
    h = m.spanY * v.k
  c.fillStyle = i === 4 ? '#124759' : '#ece9dd'
  c.fillRect(0, 0, v.w, v.h)
  if (!src) {
    text(c, tx("ka2bbe03f653c"), v.w / 2, v.h / 2, 14, '#54625d', 550, 'center')
    return
  }
  const l = Math.max(0, x),
    t = Math.max(0, y),
    r = Math.min(v.w, x + w),
    b = Math.min(v.h, y + h)
  if (r <= l || b <= t) return
  const sx = src.width / w,
    sy = src.height / h
  c.drawImage(src, (l - x) * sx, (t - y) * sy, (r - l) * sx, (b - t) * sy, l, t, r - l, b - t)
  if (i === 4) {
    const names = [
      [836730, 818385, '紅磡站', 'Hung Hom Station'],
      [837360, 817936, '紅磡灣', 'Hung Hom Bay'],
      [835738, 817684, '尖沙咀', 'Tsim Sha Tsui'],
      [837290, 818746, '紅磡', 'Hung Hom'],
      [835516, 819184, '油麻地', 'Yau Ma Tei'],
      [836489, 819654, '何文田', 'Ho Man Tin'],
    ]
    for (const [x, y, z, e] of names) {
      const [px, py] = project(v, [x, y])
      const size = clamp(v.k * 22, 12, 21)
      c.save()
      c.shadowColor = '#102d38'
      c.shadowBlur = 5
      label(c, tx(z, e), px, py, '#123749bb', '#fff', size)
      c.restore()
    }
  }
}
function marker(c, v, point, ring = false, tiny = false, print = false) {
  const [x, y] = project(v, point)
  const weight = tiny ? 2 : 3
  if (ring) {
    c.save()
    c.beginPath()
    c.arc(x, y, 60 * v.k, 0, Math.PI * 2)
    c.fillStyle = '#f6702922'
    c.fill()
    c.setLineDash([6, 4])
    c.lineWidth = 2
    c.strokeStyle = red
    c.stroke()
    c.restore()
  }
  const r = tiny ? 6 : print ? 14 : 10
  dot(c, x, y, r, '#ffffff23', '#fff', weight + 3)
  dot(c, x, y, r, '#ffffff23', red, weight)
  dot(c, x, y, 2, red)
  if (tiny) return
  line(
    c,
    [
      [x, y - r],
      [x, y - r - 20],
    ],
    '#fff',
    7,
  )
  line(
    c,
    [
      [x, y - r],
      [x, y - r - 20],
    ],
    red,
    3.5,
  )
  dot(c, x, y - r - 24, print ? 15 : 11, red, 'white', 2.5)
  dot(c, x - 2, y - r - 26, 3, '#fff')
}
function scale(c, v, print = false) {
  const px =
    [10, 20, 50, 100, 200, 500, 1000]
      .filter((d) => d * v.k < Math.min(v.w * 0.32, print ? 160 : 125))
      .at(-1) || 10
  const len = px * v.k,
    x = print ? 28 : 18,
    y = v.h - (print ? 28 : 20)
  const sz = print ? 17 : 12
  box(c, x - 9, y - 18, Math.max(len + 18, 61), 31, 7, '#fffdf1ed')
  text(c, px + ' m', x, y - 6, sz, navy, 700, 'left', 200, mono)
  line(
    c,
    [
      [x, y - 2],
      [x, y + 5],
      [x + len, y + 5],
      [x + len, y - 2],
    ],
    navy,
    2,
  )
}
export function map(c, w, h, s, opt = {}) {
  const v = view(w, h, s.center, s.span)
  const split = (w * s.ratio) / 100
  const value = pin(s)
  const forced = opt.year !== undefined
  paper(c, v, forced ? opt.year : s.years[0])
  if (!forced) {
    c.save()
    c.beginPath()
    c.rect(split, 0, w - split, h)
    c.clip()
    paper(c, v, s.years[1])
    c.restore()
    c.save()
    c.shadowColor = '#091b3e77'
    c.shadowBlur = 8
    line(
      c,
      [
        [split, 0],
        [split, h],
      ],
      '#fff',
      5,
    )
    line(
      c,
      [
        [split, 0],
        [split, h],
      ],
      navy,
      1.5,
    )
    const x = clamp(split, 19, w - 19),
      y = h * 0.74
    dot(c, x, y, 20, navy, '#fff', 2.2)
    c.restore()
    for (const k of [-1, 1])
      line(
        c,
        [
          [x + k * 4, y - 5],
          [x + k * 9, y],
          [x + k * 4, y + 5],
        ],
        '#fff',
        2.1,
      )
  }
  marker(c, v, value, s.circle, opt.tiny, opt.print)
  if (!opt.tiny) {
    scale(c, v, opt.print)
    if (!forced) {
      for (let i = 0; i < 2; i++) {
        if ((i ? w - split : split) < (s.years[i] === 4 ? 117 : 80)) continue
        label(
          c,
          dates()[s.years[i]],
          i ? w - 14 : 14,
          30,
          navy,
          'white',
          w > 520 ? 16 : 14,
          i ? 'right' : 'left',
          14,
        )
      }
      label(c, 'N ↑', w - 14, h - 22, '#fffdf1df', navy, 13, 'right')
    }
  }
  return v
}
export function detail(c, w, h, s, i, span = 645, tiny = true, print = false) {
  map(c, w, h, { ...s, center: pin(s), span }, { year: i, tiny, print })
}
