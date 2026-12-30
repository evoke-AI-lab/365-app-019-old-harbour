import y0 from '../../data/harbour/1892.webp'
import y1 from '../../data/harbour/1947.webp'
import y2 from '../../data/harbour/1963.webp'
import y3 from '../../data/harbour/1970.webp'
import pack from '../../data/district.deflate'
import { unzlibSync, strFromU8 } from 'fflate'
import { surface, loadImage, text, box, dot, line, label, mono, shape } from '../shared/art.js'
import { clamp, tx, en } from '../shared/ui.js'
import { geo, view, project, pin, entry, referenceOutlines, modelGrid, rasterWindow } from './model.js'
import { lettering } from './geo.js'
const urls = [y0, y1, y2, y3]
const images = [],
  promises = []
const red = '#b52a13',
  navy = '#173d4b'
export const dates = () => [...geo.map(m => String(m.year)), tx('kdcaa902093eb')]
const sheets = [...geo, modelGrid]
let outlines = []
function modern() {
  const { p, h } = JSON.parse(strFromU8(unzlibSync(Uint8Array.from(atob(pack), (s) => s.charCodeAt(0)))))
  outlines = referenceOutlines(p)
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
    }).catch(error => {
      promises[i] = null
      throw error
    })
  }
  return promises[i]
}
export async function allMaps() {
  return Promise.all([0, 1, 2, 3, 4].map(need))
}
function paper(c, v, i, site, minX=0, maxX=v.w) {
  const src = images[i]
  c.fillStyle = '#e0ded1'
  c.fillRect(0, 0, v.w, v.h)
  if (!src) {
    text(c, tx("ka2bbe03f653c"), v.w / 2, v.h / 2, 14, '#54625d', 550, 'center')
    return
  }
  const clip = rasterWindow(v,sheets[i],src.width,src.height)
  if (!clip || clip[4]>0 || clip[5]>0 || clip[6]<v.w || clip[7]<v.h) {
    // Outside a cropped scan there is no map. Do not extend a colour that
    // could be mistaken for a shore or open water.
    c.save()
    c.beginPath()
    for (let a = -v.h; a <= v.w; a += 12) {
      c.moveTo(a, 0)
      c.lineTo(a+v.h, v.h)
    }
    c.strokeStyle = '#c3c4b5'
    c.lineWidth = 1.5
    c.stroke()
    c.restore()
  }
  if (!clip) return
  c.drawImage(src,...clip)
  if (i === 4) {
    const visible = []
    if (outlines[site]) {
      const vertices=outlines[site].map(p=>project(v,p))
      shape(c,vertices,'#ef805a','#fff7dd',4)
      shape(c,vertices,'','#8f3317',1.5)
    }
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
      const size = clamp(v.k * 22, 14, 20)
      c.save()
      c.font='700 '+size+'px "PingFang HK", system-ui, sans-serif'
      const half=c.measureText(tx(z,e)).width/2+14
      c.restore()
      if (px-half < minX+6 || px+half > maxX-6 || py<67 || py>v.h-60) continue
      if (px+half>v.w-66 && Math.abs(py-v.h/2)<116) continue
      if (visible.some(([x,y,r])=>Math.abs(px-x)<half+r && Math.abs(py-y)<39)) continue
      if (Math.abs(px - v.w / 2) < 93 && Math.abs(py - v.h / 2) < 60) continue
      if (v.k < 0.28 && (z === '紅磡' || z === '紅磡站')) continue
      c.save()
      visible.push([px,py,half])
      c.shadowColor = '#102d38'
      c.shadowBlur = 5
      label(c, tx(z, e), px, py, '#123749bb', '#fff', size)
      c.restore()
    }
  }
}
function marker(c, v, point, radius = 0, tiny = false, print = false) {
  const [x, y] = project(v, point)
  if (radius) {
    c.save()
    dot(c, x, y, radius * v.k, '#f8a52a14', '#fffbebed', print ? 5 : 3.5)
    c.setLineDash(print ? [10, 7] : [5, 4])
    dot(c, x, y, radius * v.k, '', red, print ? 3 : 2)
    c.restore()
  }
  // A small reference circle must not disappear beneath the symbol itself.
  const base = tiny ? 5 : print ? 13 : 9
  const r = radius ? Math.max(2,Math.min(base,radius*v.k-4)) : base
  c.save()
  c.shadowColor = '#47201345'
  c.shadowBlur = 5
  c.shadowOffsetY = 1
  if (r>3) dot(c, x, y, r, '#ffffff22', '#fff', tiny ? 4 : print ? 8 : 6)
  c.restore()
  if (r>3) dot(c, x, y, r, '', red, tiny ? 2 : print ? 4 : 3)
  dot(c, x, y, tiny ? 1.2 : 2.2, red, '#fff', 1)
  if (tiny) return
  const head = print ? 16 : 12
  const y0 = y - r - head * 1.85
  line(c, [[x, y - r - 1], [x, y0]], '#fff', 7)
  line(c, [[x, y - r - 1], [x, y0]], red, 3.5)
  dot(c, x, y0, head, red, 'white', 2.5)
  dot(c, x, y0, head * 0.38, '#fff8eb')
}
export function cross(c, [x, y], col = navy, size = 12) {
  for (const [color, width] of [['#ffffffef', 5], [col, 2.4]]) {
    line(c, [[x-size, y],[x+size,y]], color, width)
    line(c, [[x,y-size],[x,y+size]], color, width)
  }
}
// An observed feature is a frame, visually distinct from the fixed pin.
function clue(c, [x, y], r) {
  for (const dx of [-1,1]) for (const dy of [-1,1]) {
    const path = [[x+dx*r, y+dy*r*0.36],[x+dx*r,y+dy*r],[x+dx*r*0.36,y+dy*r]]
    line(c, path, '#fffdf6', 6)
    line(c, path, '#b24700', 3)
  }
}
function scale(c, v, print = false) {
  const px = [10, 20, 50, 100, 200, 500, 1000, 2000]
    .filter(d => d * v.k < Math.min(v.w * 0.31, print ? 164 : 114)).at(-1) || 10
  const len = px * v.k, x = print ? 27 : 16, y = v.h - (print ? 25 : 16)
  const sz = print ? 19 : 14
  box(c, x - 8, y - sz - 7, Math.max(len + 16, sz * 4.8), sz + 18, 7, '#fffdf0ed')
  text(c, px + ' m', x, y - sz / 2, sz, navy, 700, 'left', 180, mono)
  line(c, [[x, y], [x, y + 5], [x + len, y + 5], [x + len, y]], navy, 2)
}
function compass(c, w, h, print) {
  const x = w - (print ? 42 : 27), y = h - (print ? 42 : 27)
  c.save()
  c.translate(x,y)
  if (print) c.scale(1.35,1.35)
  dot(c,0,0,19,'#fffdf2ef','#13354642',1)
  text(c, 'N', 0, -8, 13, navy, 760, 'center', 22, mono)
  shape(c,[[-6,12],[0,-1],[6,12],[0,9]],navy)
  shape(c,[[0,0],[6,12],[0,9]],red)
  c.restore()
}
function divider(c, w, h, split) {
  c.save()
  c.shadowColor = '#092c4588'
  c.shadowBlur = 7
  line(c, [[split,0],[split,h]], '#fff', 5)
  line(c, [[split,0],[split,h]], navy, 1.6)
  const x = clamp(split, 23, w-23), y = Math.round(h * 0.71)
  dot(c, x, y, 21, navy, '#fff', 2.4)
  c.restore()
  for (const k of [-1,1]) {
    line(c, [[x+k*5,y-5],[x+k*10,y],[x+k*5,y+5]], '#fff', 2.2)
  }
}
export function map(c, w, h, s, opt = {}) {
  const v = view(w,h,s.center,s.span)
  if (!w || !h) return v
  const split = w * (opt.ratio ?? s.ratio) / 100
  const forced = opt.year !== undefined
  c.save()
  c.beginPath()
  c.rect(0, 0, w, h)
  c.clip()
  paper(c, v, forced ? opt.year : s.years[0],s.site,0,forced ? w : split)
  if (!forced) {
    c.save()
    c.beginPath()
    c.rect(split, 0, w - split, h)
    c.clip()
    paper(c, v, s.years[1],s.site,split,w)
    c.restore()
    divider(c,w,h,split)
  }
  const observations = entry(s).spots
  for (const i of forced ? [opt.year] : s.years) {
    if (!observations[i] || opt.hideClues) continue
    const p = project(v,observations[i])
    if (forced || (i === s.years[0] ? p[0] < split : p[0] >= split))
      clue(c,p,opt.tiny ? 7 : opt.print ? 23 : 15)
  }
  marker(c, v, pin(s), s.circle && !opt.tiny ? s.radius : 0, opt.tiny, opt.print)
  if (!opt.tiny) {
    scale(c,v,opt.print)
    if (w > 214) compass(c,w,h,opt.print)
    if (!forced) {
      for (let i = 0; i < 2; i++) {
        const str = dates()[s.years[i]]
        if ((i ? w - split : split) < (s.years[i] === 4 ? (en() ? 139 : 106) : 75)) continue
        label(c,str,i ? w-12 : 12,26,navy,'white',w>520?16:14,i?'right':'left',12)
      }
    }
  }
  c.restore()
  return v
}
export function detail(c, w, h, s, i, span = 1460, tiny = true, print = false) {
  map(c, w, h, { ...s, center: pin(s), span }, { year:i,tiny,print })
}
export function letterDetail(c, w, h, i) {
  paper(c, view(w, h, lettering[i], 370), i)
}
export function controlDetail(c, w, h, control, i) {
  const ref = control.picks[1]
  const v = view(w,h,ref,165)
  paper(c, v, i)
  const [x,y] = project(v,control.picks[i])
  dot(c, x,y,10, '#f59a2c33','#fff',6)
  dot(c, x,y,10, '',red,3)
  cross(c,[w/2,h/2],navy,12)
  scale(c,v)
}
