import { withGarden } from '../garden/play.js'
import {
  run, $, $$, btn, tx, listen, show, resize, modal, dismiss, toast, page, output,
} from '../shared/ui.js'
import { fit } from '../shared/art.js'
import {
  sites, initial, go, adjust, clean, pin, locate, entry, chooseYear, mark, hasWork,
  pairFor, pickPair, evidenceSpan, inBounds, recordSpot,
} from './model.js'
import { detail, letterDetail, allMaps } from './map.js'
import { render } from './views.js'
import { board } from './board.js'
import { total, reading, help, card } from './evidence.js'
import { compareControls, checkControl } from './controls.js'

let s = initial()
let tool = 'view'
let chart

function resetTool() {
  tool = 'view'
  adjust(s, pin(s))
}
function setTool(value) {
  if (tool === value || value === 'view') resetTool()
  else tool = value
  show()
  const canvas = $('#chart')
  canvas?.focus({preventScroll:true})
  if (canvas && tool !== 'view') canvas.scrollIntoView({block:'nearest'})
}
function drop(p) {
  if (!inBounds(p)) return toast(tx('outside'))
  if (tool === 'spot') {
    recordSpot(s,p)
    setTool('view')
    return
  }
  if (tool !== 'place') return
  const old = s.files[sites.length]
  const commit = () => {
    locate(s,p)
    resetTool()
    show()
  }
  if (hasWork(old) && p.some((value,i) => Math.round(value)!==s.free[i])) {
    modal(tx('k855972acf531'),
      `<p>${tx('kdf8443ab33fc')}</p><div class="actions">
        ${btn('_save',tx('k97dd8d6de73f'),'Download')}${btn('_close',tx('k1800e4dbf3b7'))}
        <button type="button" class="solid" id="replace">${tx('k2fbde17be8f1')}</button>
      </div>`)
    $('#replace').onclick = () => { dismiss(); commit() }
  } else commit()
}
function inspect(i,top = true) {
  s.lead = i
  resetTool()
  show('story',top)
}
function step(delta) {
  inspect((s.lead+4+delta)%4,false)
}
function advance(first) {
  if (total(s)===4) {
    resetTool()
    show('book',true)
    return
  }
  if (!first && entry(s).marks[s.lead] < 0) {
    toast(tx('kbbba96c9ec4d'))
    $('[data-act="mark:0"]').focus()
    return
  }
  let i = first ? (s.years[0]===4 ? s.years[1] : s.years[0]) : s.lead
  while (entry(s).marks[i]>=0) i = (i+1)%4
  inspect(i)
}
function thumbs() {
  for (const t of $$('canvas[data-year]')) {
    const w=t.clientWidth, h=t.clientHeight
    if (!w || !h) continue
    const large = t.dataset.large==='1'
    detail(fit(t),w,h,s,+t.dataset.year,large ? evidenceSpan(s,w,h) : 1910,!large)
  }
  for (const t of $$('canvas[data-letter]')) {
    if (t.clientWidth && t.clientHeight) letterDetail(fit(t),t.clientWidth,t.clientHeight,+t.dataset.letter)
  }
}
function mount(k) {
  s.mode=k
  chart=null
  listen($('#site'),'change',e => {
    tool='view'
    go(s,+e.target.value)
    show()
  })
  if (k==='map' || k==='book') {
    for (let j=0; j<2; j++) {
      listen($('#'+(k==='book'?'pair':'year')+j),'change',e => {
        if (k==='book') pickPair(entry(s),j,+e.target.value)
        else chooseYear(s,j,+e.target.value)
        show()
      })
    }
  }
  if (k!=='book') chart=board(s,k,tool,{drop,cancel:()=>setTool('view'),step})
  if (k==='story') listen($('#finding'),'input',e => { entry(s).notes[s.lead]=e.target.value })
  if (k==='book') {
    for (const id of ['claim','source']) listen($('#'+id),'input',e => {entry(s)[id]=e.target.value})
  }
  const thumb=$('canvas[data-year]')
  if (thumb) resize(thumb,thumbs)
  const root=$('#workspace')
  allMaps().then(() => {
    if (!root.isConnected) return
    root.dataset.ready='1'
    chart?.paint()
    thumbs()
  }).catch(() => {
    if (root.isConnected) toast(tx('kd3d6d5058db7'))
  })
}
function action(a,arg) {
  if (a!=='sweep') chart?.stop()
  switch(a) {
    case 'swap':
      s.years.reverse()
      show()
      break
    case 'zoom': chart.zoom(arg); break
    case 'center':
      if (tool==='pan') setTool('view')
      else chart.centre()
      break
    case 'edge': chart.edge(+arg); break
    case 'sweep': chart.sweep(); break
    case 'control': compareControls(); break
    case 'check': checkControl(+arg); break
    case 'radius':
      s.circle=!s.circle
      show()
      break
    case 'size':
      s.radius=+arg
      show()
      break
    case 'cancelTool': setTool('view'); break
    case 'pan':
    case 'place':
    case 'spot': setTool(a); break
    case 'removeSpot':
      entry(s).spots[s.lead]=null
      resetTool()
      show()
      break
    case 'inspect': inspect(+arg); break
    case 'revisit':
      adjust(s,pin(s),1040)
      inspect(+arg)
      break
    case 'lead': step(+arg); break
    case 'mark':
      mark(s,s.lead,entry(s).marks[s.lead]===+arg ? -1 : +arg)
      show()
      break
    case 'start':
    case 'advance': advance(a==='start'); break
    case 'guide':
      entry(s).opened=!entry(s).opened
      show()
      $('#interpret')?.scrollIntoView({block:'nearest'})
      break
    case 'autoPair':
      entry(s).pair=null
      show()
      break
    case 'comparePair':
      s.years=pairFor(entry(s))
      s.ratio=42
      resetTool()
      show('map',true)
      break
    case 'toMap':
      chooseYear(s,0,s.lead)
      s.ratio=60
      resetTool()
      show('map',true)
      break
    case 'makeCard': output(); break
  }
}
run(withGarden({
  start:'map',
  icon:'MapPinned',
  tabs:() => [
    ['map',tx('k4335b064ea0c'),'Layers'],
    ['story',tx('k71af2bbc86f8'),'ScanSearch'],
    ['book',tx('k9a787ee0cf7c'),'BookMarked'],
  ],
  render:k=>render(s,k,tool),
  mount, action,
  before:resetTool,
  help,
  reading:()=>reading(s,page()),
  output:()=>card(structuredClone(s)),
  outputLabel:()=>tx('k5c1a7322c203'),
  save:()=>s,
  validate:clean,
  load:value => {
    s=value
    tool=s.mode!=='book' && s.center.some((x,i)=>x!==pin(s)[i]) ? 'pan':'view'
    return s.mode
  },
  reset:()=>{s=initial(); tool='view'},
}))
