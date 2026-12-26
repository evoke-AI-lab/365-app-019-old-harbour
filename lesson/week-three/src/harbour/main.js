// icons: Map MapPinned MapPin Layers Compass Crosshair Locate Search ScanLine History ArrowLeftRight BookMarked Clock3 Blend ListChecks CircleDashed ScanSearch
import {
  run,
  $,
  $$,
  btn,
  ib,
  icon,
  chosen,
  segments,
  select,
  tx,
  en,
  esc,
  listen,
  show,
  resize,
  modal,
  dismiss,
  toast,
  clamp,
  page,
} from '../shared/ui.js'
import { text, fit, coords, poster, box, line, label, mono } from '../shared/art.js'
import {
  geo,
  sites,
  view,
  project,
  invert,
  initial,
  go,
  adjust,
  clean,
  pin,
  locate,
  entry,
  chooseYear,
  interval,
  mark,
} from './model.js'
import { map, dates, detail, need, allMaps } from './map.js'
let s = initial(),
  put = false
const own = sites.length
const place = (i) => (sites[i] ? tx(...sites[i].name) : tx("k86fa0d7687a7"))
const grid = () =>
  pin(s)
    .map((v, i) => (i ? 'N ' : 'E ') + v)
    .join('  ·  ')
const works = () => [
  tx("k96fd8932a4c0"),
  tx("k62b0496c1417"),
  tx("k2415e4d29e49"),
  tx("k78eab0e5a1ed"),
]
const status = (v) => (v < 0 ? tx("k96442f11e933") : works()[v])
const source = '© 香港特別行政區政府 地政總署 · DATA.GOV.HK / CSDI'
const total = () => entry(s).marks.filter((n) => n >= 0).length
function advice() {
  const bracket = interval(entry(s).marks)
  return bracket
    ? tx("k0d12ab5f0ef9") +
        ' ' +
        bracket.join(' → ')
    : tx("k84a53b39e54d")
}
const hint = () =>
  sites[s.site]
    ? tx(...sites[s.site].clue)
    : tx("k0312d15611bd")
function title() {
  return `<div class="titleRow"><div><span class="over">${tx("k039b0aaa3217")}　/　1892—1970</span><h2>${place(s.site)}</h2></div>
 <div class="siteSelect">${select(
   'site',
   tx("ka324d675ad06"),
   [...sites, 0].map((_, i) => [i, place(i)]),
   s.site,
 )}</div></div>`
}
function picker(j) {
  return select(
    'year' + j,
    j ? tx("ke2728f0944e0") : tx("kbf896f455d72"),
    dates().map((year, k) => [k, year]),
    s.years[j],
  )
}
function strip() {
  return `<div class="thumbnails">${geo.map(({ year }, i) => `<button data-act="inspect:${i}" type="button" class="thumb ${page() === 'story' && s.lead === i ? 'current' : ''}"><canvas data-year="${i}"></canvas><span><b>${year}</b><small>${status(entry(s).marks[i])}</small></span></button>`).join('')}</div>`
}
function slider() {
  return `${title()}<div class="split atlas">
  <section class="panel mapFrame">
   <div class="years">${picker(0)}${ib('swap', tx("k5c4f3876ca64"), 'ArrowLeftRight', 'ghost')}${picker(1)}</div>
   <div class="pane"><canvas id="chart" tabindex="0" aria-label="${tx("kac6f810d7867")}"></canvas>
    <div class="mapnav">${ib('zoom:in', tx("kac62d875476d"), 'Plus', 'glass')}${ib('zoom:out', tx("kbc5d648cf04c"), 'Minus', 'glass')}${ib('center', tx("k7b8beba27f9e"), 'Locate', 'glass')}</div>
    <div class="toolnote" hidden></div>
   </div>
   <div class="bar">${ib('edge:100', tx("k436673515b17"), 'ChevronLeft', 'ghost')}<input type="range" id="cut" min="0" max="100" value="${s.ratio}" aria-label="${tx("k5141eb56c7b9")}">${ib('edge:0', tx("k353301c6c8cd"), 'ChevronRight', 'ghost')}</div>
  </section>
  <div class="stack">
    <section class="panel pad stack pinPanel">
     <div class="between"><div class="row"><i></i><b>${tx("k63a71688769b")}</b></div>${btn('place', put ? tx("kb556fa00a3f4") : tx("kc371d63504b3"), 'MapPin', put ? 'solid small' : 'tinted small', chosen(put))}</div>
     <div class="gridref num">${grid()}</div>
     <p>${put ? tx("k9b6108e63423") : hint()}</p>
     ${btn('radius', tx("k8edbe3cac057"), 'CircleDashed', s.circle ? 'selected' : '', chosen(s.circle))}
     ${s.circle ? `<p class="note">${tx("ka194bcbbd71d")}</p>` : ''}
    </section>
    <section class="panel pad stack roll">
      <div class="between"><h3>${tx("kbb569293e432")}</h3><b class="num">${total()} / 4</b></div>${strip()}
      ${btn('_tab:story', tx("k90f836043b6f"), 'ArrowRight', 'solid')}
    </section>
  </div>
 </div><p class="note attribution">${tx("k343defb6094f")}　${source}</p>`
}
function story() {
  const markNow = entry(s).marks[s.lead]
  return `${title()}<div class="split atlas">
  <div class="panel inspect"><div class="between yearTitle">${ib('lead:-1', tx("k08c3fd658ac3"), 'ChevronLeft')}<div><b>${geo[s.lead].year}</b><span>HIST-${geo[s.lead].key}</span></div>${ib('lead:1', tx("k37d5f887dcec"), 'ChevronRight')}</div>
   <div class="pane"><canvas id="chart" tabindex="0" aria-label="${tx("k1828d7860084")}"></canvas>
   <div class="mapnav">${ib('zoom:in', tx("kac62d875476d"), 'Plus', 'glass')}${ib('zoom:out', tx("kbc5d648cf04c"), 'Minus', 'glass')}${ib('center', tx("k7b8beba27f9e"), 'Locate', 'glass')}</div></div>
   <div class="roll">${strip()}</div>
  </div>
  <div class="panel pad stack">
    <span class="over">${tx("k03383817c79e")}　${total()} / 4</span>
    <h3>${geo[s.lead].year} · ${tx("k93974fa77029")}</h3>
    <div class="pair classify">${works()
      .map((t, i) =>
        btn(
          'mark:' + i,
          t,
          markNow === i ? 'Check' : '',
          markNow === i ? 'selected' : '',
          chosen(i === markNow),
        ),
      )
      .join('')}</div>
    <p class="note">${tx("kbbba96c9ec4d")}</p>
    ${btn('advance', total() === 4 ? tx("k9810f9e9c33b") : tx("k0355a01f7493"), 'ArrowRight', 'solid')}
    <aside class="warning">${icon('ScanSearch')}<span>${hint()}</span></aside>
    ${btn('toMap', tx("k4bf0807c1ca4"), 'Layers')}
  </div>
 </div><p class="note attribution">${source}　·　${grid()}</p>`
}
function book() {
  const file = entry(s)
  return `${title()}<div class="split atlas notesbook">
 <div class="stack"><div class="pair sheets">${geo.map(({ year }, i) => `<button class="sheet" type="button" data-act="inspect:${i}"><canvas data-year="${i}"></canvas><span><b>${year}</b> ${status(file.marks[i])} ${icon('ZoomIn', 17)}</span></button>`).join('')}</div>
 <p class="note">${source}　·　HK1980　${grid()}</p>
 <aside class="warning">${icon('History')}<span>${advice()}</span></aside></div>
 <section class="panel pad stack">
   <div class="between"><h3>${tx("k58467891de41")}</h3><span class="num">${total()} / 4</span></div>
   <label class="field"><span>${tx("kf08c2086b6b1")}</span><textarea id="claim" maxlength="600" rows="4" placeholder="${tx("kc78b665c9a6c")}">${esc(file.claim)}</textarea></label>
   <label class="field"><span>${tx("kc39b3755c969")}</span><textarea id="source" maxlength="300" rows="2">${esc(file.source)}</textarea></label>
   ${btn('_export', tx("k5c1a7322c203"), 'Download', 'solid')}
   ${sites[s.site] ? btn('guide', file.opened ? tx("kcf4cc997a613") : tx("k1a02e80ff85c"), 'BookOpen', 'tinted') : ''}
   ${sites[s.site] && file.opened ? `<p>${tx(...sites[s.site].read)}</p>` : ''}
   <p class="note">${tx("k5b7060374d1a")}</p>
 </section></div>`
}
function sketch() {
  const canvas = $('#chart')
  if (canvas) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    const c = fit(canvas)
    map(c, w, h, s, page() === 'story' ? { year: s.lead } : {})
    if (put) {
      line(
        c,
        [
          [w / 2 - 13, h / 2],
          [w / 2 + 13, h / 2],
        ],
        '#db470d',
        3,
      )
      line(
        c,
        [
          [w / 2, h / 2 - 13],
          [w / 2, h / 2 + 13],
        ],
        '#db470d',
        3,
      )
    }
    const rng = $('#cut')
    if (rng) rng.value = s.ratio
  }
}
function thumbs() {
  for (const t of $$('canvas[data-year]')) {
    const big = page() === 'book'
    detail(fit(t), t.clientWidth, t.clientHeight, s, +t.dataset.year, big ? 1830 : 2010, !big)
  }
}
function update() {
  sketch()
  thumbs()
}
function relocate(p) {
  const old = s.files[own]
  const commit = () => {
    put = false
    locate(s, p)
    adjust(s, p)
    show()
  }
  if (old.marks.some((x) => x >= 0) || old.claim || old.source) {
    modal(
      tx("k855972acf531"),
      `<p>${tx("kdf8443ab33fc")}</p><div class="actions">${btn('_save', tx("k97dd8d6de73f"), 'Download')}${btn('_close', tx("k1800e4dbf3b7"))}<button class="solid" id="replace">${tx("k2fbde17be8f1")}</button></div>`,
    )
    $('#replace').onclick = () => {
      dismiss()
      commit()
    }
  } else commit()
}
function zoom(factor, at) {
  const t = $('#chart'),
    w = t.clientWidth,
    h = t.clientHeight
  const point = at || [w / 2, h / 2]
  const v = view(w, h, s.center, s.span),
    p = invert(v, point)
  adjust(s, s.center, s.span * factor)
  const next = invert(view(w, h, s.center, s.span), point)
  adjust(s, [s.center[0] + p[0] - next[0], s.center[1] + p[1] - next[1]])
  sketch()
}

function interact(t) {
  const pressed = new Map()
  let d
  const resetDrag = () => {
    const pos = [...pressed.values()]
    if (!pos.length) {
      d = null
      return
    }
    const [x, y] = pos[0],
      v = view(t.clientWidth, t.clientHeight, s.center, s.span)
    const split = page() === 'map' && !put && Math.abs(clamp((v.w * s.ratio) / 100, 19, v.w - 19) - x) < 26
    if (pos.length === 1) d = { x, y, v, split, origin: s.center.slice(), tap: true }
    else {
      const a = (x + pos[1][0]) / 2,
        b = (y + pos[1][1]) / 2
      d = { v, at: invert(v, [a, b]), k: Math.hypot(x - pos[1][0], y - pos[1][1]), span: s.span }
    }
  }
  listen(t, 'pointerdown', (e) => {
    if (e.button !== 0) return
    t.setPointerCapture(e.pointerId)
    pressed.set(e.pointerId, coords(e, t))
    resetDrag()
  })
  listen(t, 'pointermove', (e) => {
    const [x, y] = coords(e, t)
    if (!pressed.has(e.pointerId)) {
      t.style.cursor = put
        ? 'crosshair'
        : page() === 'map' && Math.abs(x - (t.clientWidth * s.ratio) / 100) < 25
          ? 'ew-resize'
          : 'grab'
      return
    }
    pressed.set(e.pointerId, [x, y])
    if (d.at) {
      const [[ax, ay], [bx, by]] = [...pressed.values()]
      const dist = Math.max(10, Math.hypot(ax - bx, ay - by))
      adjust(s, s.center, (d.span * d.k) / dist)
      const pos = invert(view(d.v.w, d.v.h, [0, 0], s.span), [(bx + ax) / 2, (ay + by) / 2])
      adjust(s, [d.at[0] - pos[0], d.at[1] - pos[1]])
    } else if (d.split) s.ratio = clamp(Math.round((x / d.v.w) * 100), 0, 100)
    else if (Math.hypot(x - d.x, y - d.y) > 4 || !d.tap) {
      d.tap = false
      adjust(s, [d.origin[0] - (x - d.x) / d.v.k, d.origin[1] + (y - d.y) / d.v.k])
    }
    sketch()
  })
  const end = (e) => {
    const drop = d?.tap && put && e.type === 'pointerup'
    pressed.delete(e.pointerId)
    resetDrag()
    if (d) d.tap = false
    if (drop) relocate(invert(view(t.clientWidth, t.clientHeight, s.center, s.span), coords(e, t)))
  }
  listen(t, 'pointerup', end)
  listen(t, 'pointercancel', end)
  listen(
    t,
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) <= 0) return
      e.preventDefault()
      zoom(Math.exp(clamp(e.deltaY * 0.002, -0.32, 0.32)), coords(e, t))
    },
    { passive: false },
  )
  listen(t, 'keydown', (e) => {
    if (e.key === 'Enter' && put) {
      e.preventDefault()
      relocate(s.center)
      return
    }
    if (e.key === '+' || e.key === '=' || e.key === '-') {
      zoom(e.key === '-' ? 1.35 : 0.72)
      e.preventDefault()
      return
    }
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
    if (!delta) return
    e.preventDefault()
    adjust(
      s,
      s.center.map((v, i) => v + s.span * 0.09 * delta[i]),
    )
    sketch()
  })
}
function help() {
  return {
    intro: tx("k9265292518d9"),
    steps: [
      [
        tx("k33c0fcfe4d9b"),
        tx("k7c905a4e5c51"),
      ],
      [
        tx("kc371486018c8"),
        tx("k3b3960208051"),
      ],
      [
        tx("kce69e3b7e1a1"),
        tx("kd2a355e90530"),
      ],
    ],
    limit: tx("k9ccee0c2ec9e"),
    sources: [
      [
        '地政總署 · 九龍半島歷史地圖',
        'https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-historical-maps',
      ],
      ['地政總署 · 建築物', 'https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-landsd-building'],
      ['地政總署 · 數碼地形模型', 'https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html'],
      ['DATA.GOV.HK · 使用條款', 'https://data.gov.hk/tc/terms-and-conditions'],
    ],
    credit:
      source +
      ' · HIST-HG11, HD28, HD25, HE08. ' +
      tx("k847aa1a74934"),
  }
}
async function card() {
  await allMaps()
  const file = entry(s),
    b = interval(file.marks)
  return poster({
    heading: place(s.site),
    tag: 'HK1980　·　' + grid() + '　/　' + total() + ' of 4',
    wide: true,
    height: 998,
    back: '#f4f0e4',
    color: '#9c3b22',
    ink: '#18313c',
    art: (c, w, h) => {
      const pw = (w - 14) / 2,
        ph = (h - 14) / 2
      c.fillStyle = '#f4f0e4'
      c.fillRect(0, 0, w, h)
      for (let i = 0; i < 4; i++) {
        c.save()
        c.translate((i % 2) * (pw + 14), Math.floor(i / 2) * (ph + 14))
        box(c, 0, 0, pw, ph, 15, '#eee')
        c.clip()
        detail(c, pw, ph - 67, s, i, 1830, false, true)
        box(c, 0, ph - 67, pw, 67, 0, '#173947')
        text(c, String(geo[i].year), 23, ph - 34, 30, 'white', 740, 'left', 170, mono)
        text(c, geo[i].key, 125, ph - 34, 23, '#e5c492', 680, 'left', 150, mono)
        text(c, status(file.marks[i]), pw - 26, ph - 34, 27, '#fff', 630, 'right')
        c.restore()
      }
    },
    rows: [
      [tx("kfef5cb690023"), advice()],
      [tx("ka339bd2baa00"), file.claim || '—'],
      [tx("k1a61a51a845d"), file.source || '—'],
    ],
    notes: [
      tx("k278dd2e4962f"),
      s.circle &&
        tx("k0ef3c321adf8"),
    ],
    credit:
      source +
      '　·　HIST-HG11 / HD28 / HD25 / HE08　·　data.gov.hk/en-data/dataset/hk-landsd-openmap-historical-maps',
  })
}
run({
  start: 'map',
  icon: 'MapPinned',
  tabs: () => [
    ['map', tx("k4335b064ea0c"), 'Layers'],
    ['story', tx("k71af2bbc86f8"), 'ScanSearch'],
    ['book', tx("k9a787ee0cf7c"), 'BookMarked'],
  ],
  render: (k) => (k === 'map' ? slider() : k === 'story' ? story() : book()),
  mount: (k) => {
    s.mode = k
    listen($('#site'), 'change', (e) => {
      put = false
      go(s, +e.target.value)
      show()
    })
    if (k === 'map') {
      listen($('#cut'), 'input', (e) => {
        s.ratio = Number(e.target.value)
        sketch()
      })
      for (let j = 0; j < 2; j++)
        listen($('#year' + j), 'change', (e) => {
          chooseYear(s, j, +e.target.value)
          show()
        })
    }
    if (k !== 'book') {
      const t = $('#chart')
      resize(t, sketch)
      interact(t)
    } else
      for (const id of ['claim', 'source'])
        listen($('#' + id), 'input', (e) => (entry(s)[id] = e.target.value))
    const thumb = $('canvas[data-year]')
    if (thumb) resize(thumb, thumbs)
    const root = $('#workspace')
    allMaps()
      .then(() => {
        if (root.isConnected) {
          root.dataset.ready = '1'
          update()
        }
      })
      .catch(() => toast(tx("kd3d6d5058db7")))
  },
  before: () => {
    put = false
  },
  action(a, arg) {
    if (a === 'swap') {
      s.years.reverse()
      show()
    }
    if (a === 'zoom') zoom(arg === 'in' ? 0.66 : 1.5)
    if (a === 'center') {
      adjust(s, pin(s), 1460)
      sketch()
    }
    if (a === 'edge') {
      s.ratio = +arg
      sketch()
    }
    if (a === 'radius') {
      s.circle = !s.circle
      show()
    }
    if (a === 'place') {
      put = !put
      show()
      $('#chart').focus({ preventScroll: true })
    }
    if (a === 'inspect') {
      s.lead = +arg
      put = false
      adjust(s, pin(s), s.lead === 0 ? 2320 : 1360)
      show('story', true)
    }
    if (a === 'lead') {
      s.lead = (s.lead + 4 + Number(arg)) % 4
      adjust(s, pin(s), s.lead === 0 ? 2320 : 1360)
      show()
    }
    if (a === 'mark') {
      mark(s, s.lead, +arg)
      show()
    }
    if (a === 'advance') {
      if (total() === 4) show('book', true)
      else {
        do {
          s.lead = (s.lead + 1) % 4
        } while (entry(s).marks[s.lead] >= 0)
        adjust(s, pin(s), s.lead === 0 ? 2320 : 1360)
        show('story', true)
      }
    }
    if (a === 'guide') {
      entry(s).opened = !entry(s).opened
      show()
    }
    if (a === 'toMap') {
      chooseYear(s, 0, s.lead)
      s.ratio = 48
      show('map', true)
    }
  },
  help,
  output: card,
  save: () => s,
  validate: clean,
  load: (v) => {
    s = v
    put = false
    return s.mode
  },
  reset: () => {
    s = initial()
    put = false
  },
})
