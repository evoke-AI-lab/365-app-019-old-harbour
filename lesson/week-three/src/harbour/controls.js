import { $, $$, modal, tx, icon, toast } from '../shared/ui.js'
import { fit } from '../shared/art.js'
import { controls, geo, separation } from './geo.js'
import { allMaps, controlDetail } from './map.js'
import { credit } from './evidence.js'

// The inspection has its own view. It never rewrites the pin or any world
// file parameters. Switch junctions in place so the four crops stay aligned.
let choose
export function checkControl(index) {
  choose?.(index)
}
export function compareControls() {
  modal(tx('alignTitle'), `<div class="controlStudy">
    <div class="checkPicker" role="group" aria-label="${tx('chooseCheck')}">
      ${controls.map(({key},i) => `<button type="button" data-act="check:${i}" aria-label="${key} · ${tx('align'+key)}">
        <b>${key}</b><span>${tx('align'+key)}</span>
      </button>`).join('')}
    </div>
    <div class="ctrlCaption" aria-live="polite">
      <b id="ctrlName"></b><span id="ctrlPosition" class="num"></span>
    </div>
    <div class="ctrlGrid">${geo.map((m,i) => `<figure>
      <canvas aria-hidden="true" data-control="${i}"></canvas>
      <figcaption><b>${m.year}</b><small>HIST-${m.key}</small><span></span></figcaption>
    </figure>`).join('')}</div>
    <div class="ctrlKey"><span><i aria-hidden="true">+</i> ${tx('crossRef')}</span><span><i aria-hidden="true">○</i> ${tx('ringRef')}</span></div>
    <aside class="warning">${icon('ScanSearch')}${tx('alignQuestion')}</aside>
    <p class="note">${tx('observeControls')} ${tx('alignNames')}</p>
    <details><summary>${tx('method')}</summary><p>${tx('alignIntro')} ${tx('measureNote')}</p></details>
    <p class="note">${credit()}</p>
  </div>`,true)
  const sheet = $('#sheet')
  const canvases = $$('canvas[data-control]',sheet)
  const buttons = $$('.checkPicker button',sheet)
  const values = $$('.ctrlGrid figcaption span',sheet)
  let current = controls[0]
  const paint = () => {
    for (const c of canvases) {
      if (!c.isConnected || !c.clientWidth) continue
      controlDetail(fit(c),c.clientWidth,c.clientHeight,current,+c.dataset.control)
    }
  }
  choose = index => {
    current = controls[index]
    const [x,y] = current.picks[1]
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)))
    $('#ctrlName').textContent = current.key + ' · ' + tx('align'+current.key)
    $('#ctrlPosition').textContent = 'HK1980 · E ' + x + ' · N ' + y
    values.forEach((el,i) => {
      el.textContent = i===1 ? tx('baseYear') : tx('gapAbout')+separation(current,i)+' m'
    })
    paint()
  }
  choose(0)
  const observer = new ResizeObserver(paint)
  observer.observe(canvases[0])
  sheet.addEventListener('close', () => {
    observer.disconnect()
    if (!sheet.open) choose = undefined
  }, {once:true})
  allMaps().then(paint).catch(() => toast(tx('kd3d6d5058db7')))
}
