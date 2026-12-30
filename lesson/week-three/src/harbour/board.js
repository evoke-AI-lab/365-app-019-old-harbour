import { $, clamp, listen, resize, cleanup, reduced, icon, touchWork, tx } from '../shared/ui.js'
import { coords, fit } from '../shared/art.js'
import { view, invert, project, adjust, pin } from './model.js'
import { map, dates, cross } from './map.js'

const factors = { in:0.70, out:1/0.70 }
export function board(s, page, tool, { drop, cancel, step }) {
  const t = $('#chart')
  const split = page === 'map'
  const placing = tool === 'place' || tool === 'spot'
  const fixed = tool === 'view'
  const slider = $('#cut')
  const sweepBtn = $('[data-act="sweep"]')
  let cursor, frame, preview, wheelTimer
  const viewport = () => view(t.clientWidth,t.clientHeight,s.center,s.span)
  function paint() {
    if (!t.isConnected || !t.clientWidth || !t.clientHeight) return
    const ratio = preview ?? s.ratio
    const c = fit(t)
    const v = map(c,t.clientWidth,t.clientHeight,s,split ? {ratio} : {year:s.lead})
    if (placing) cross(c,cursor || [v.w/2,v.h/2],tool === 'spot' ? '#b24700' : '#163b49',16)
    const [px,py] = project(v,pin(s))
    const warning = $('#outside')
    warning.hidden = px>=0 && px<=v.w && py>=0 && py<=v.h
    if (split) {
      const reading = Math.abs(px - v.w*ratio/100) < 2 ? tx('straddle') :
        dates()[s.years[px < v.w*ratio/100 ? 0 : 1]]
      const str = tx('underPin') + ' · ' + reading
      const output = $('#atPin')
      if (output.textContent !== str) output.textContent = str
      slider.value = Math.round(ratio)
      slider.setAttribute('aria-valuetext',Math.round(ratio) + '% · ' + str)
    }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame)
    frame = null
    if (preview !== undefined) {
      preview = undefined
      sweepBtn.innerHTML = icon('Play',17) + '<span>' + tx('playWipe') + '</span>'
      sweepBtn.setAttribute('aria-pressed','false')
      paint()
    }
  }
  function edge(value) {
    stop()
    s.ratio = clamp(Math.round(value),0,100)
    paint()
  }
  function sweep() {
    if (frame) return stop()
    if (reduced()) return edge(s.ratio >= 50 ? 0 : 100)
    const start = performance.now(), initial = s.ratio
    const path = [initial,initial >= 50 ? 100 : 0,initial >= 50 ? 0 : 100,initial]
    sweepBtn.innerHTML = icon('Pause',17) + '<span>' + tx('stopWipe') + '</span>'
    sweepBtn.setAttribute('aria-pressed','true')
    const tick = time => {
      const elapsed = Math.max(0,(time-start)/1450)
      const n = Math.floor(elapsed)
      if (n >= 3) return stop()
      const ease = (1-Math.cos(Math.PI*(elapsed-n)))/2
      preview = path[n]+(path[n+1]-path[n])*ease
      paint()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  function zoom(factor) {
    stop()
    adjust(s, fixed ? pin(s) : s.center, s.span * (factors[factor] || factor))
    paint()
  }
  function centre() {
    stop()
    adjust(s,pin(s),1460)
    cursor = null
    paint()
  }
  const pressed = new Map()
  let drag
  function startGesture() {
    const pos = [...pressed.values()]
    if (!pos.length) {
      drag = null
      return
    }
    const [x,y] = pos[0], v = viewport()
    if (pos.length === 1) drag = {x,y,v,tap:true}
    else drag = {from:s.span,dist:Math.max(10,Math.hypot(x-pos[1][0],y-pos[1][1]))}
  }
  listen(t,'pointerdown',e => {
    if (e.button !== 0 || pressed.size > 1) return
    stop()
    t.setPointerCapture(e.pointerId)
    pressed.set(e.pointerId,coords(e,t))
    startGesture()
  })
  listen(t,'pointermove',e => {
    if (!pressed.has(e.pointerId) || !drag) return
    const p = coords(e,t)
    pressed.set(e.pointerId,p)
    if (drag.dist) {
      const [[x,y],[a,b]] = [...pressed.values()]
      adjust(s,fixed ? pin(s) : s.center,drag.from*drag.dist/Math.max(10,Math.hypot(a-x,b-y)))
    } else {
      const dx = p[0]-drag.x, dy = p[1]-drag.y
      if (drag.tap && Math.hypot(dx,dy)<4) return
      drag.tap = false
      if (tool === 'pan' || tool === 'place') {
        const {x,y,k} = drag.v
        adjust(s,[x-dx/k,y+dy/k])
      } else if (placing) cursor = p
      else if (split) s.ratio = clamp(Math.round(p[0]/drag.v.w*100),0,100)
    }
    paint()
  })
  function end(e) {
    if (!pressed.has(e.pointerId)) return
    const clicked = drag?.tap && e.type === 'pointerup'
    const pos = coords(e,t)
    pressed.delete(e.pointerId)
    startGesture()
    if (drag) drag.tap = false
    if (clicked && placing) drop(invert(viewport(),pos))
    else if (clicked && split && fixed) edge(pos[0]/t.clientWidth*100)
    else if (!pressed.size) touchWork()
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) listen(t,type,end)
  listen(t,'wheel', e => {
    // Let ordinary wheel gestures scroll the lesson on compact displays.
    if (!e.ctrlKey && !e.metaKey && document.activeElement !== t) return
    if (!e.deltaY) return
    e.preventDefault()
    zoom(Math.exp(clamp(e.deltaY*0.002,-0.32,0.32)))
    clearTimeout(wheelTimer)
    wheelTimer = setTimeout(touchWork,250)
  },{passive:false})
  listen(t,'keydown',e => {
    const v = viewport()
    if (e.key === 'Escape') {
      stop()
      if (!fixed) cancel()
    } else if (e.key === 'Enter' && placing) drop(invert(v,cursor || [v.w/2,v.h/2]))
    else if (['+','=','-'].includes(e.key)) zoom(e.key === '-' ? 'out' : 'in')
    else if (e.key === 'Home') centre()
    else {
      const dir = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
      if (!dir) return
      if (placing) {
        cursor ||= [v.w/2,v.h/2]
        cursor = cursor.map((x,i) => clamp(x + (e.shiftKey ? 1 : 10)*dir[i],0,i ? v.h : v.w))
        paint()
      } else if (tool === 'pan') {
        adjust(s,[v.x + dir[0]*s.span*.09,v.y - dir[1]*s.span*.09])
        paint()
      } else if (dir[1]) zoom(dir[1] > 0 ? 'out' : 'in')
      else if (split) edge(s.ratio + dir[0]*(e.shiftKey ? 1 : 5))
      else step(dir[0])
    }
    e.preventDefault()
  })
  if (slider) listen(slider,'input',e => edge(+e.target.value))
  cleanup(() => {
    clearTimeout(wheelTimer)
    if (frame) cancelAnimationFrame(frame)
  })
  resize(t,paint)
  return {paint,edge,zoom,centre,sweep,stop}
}
