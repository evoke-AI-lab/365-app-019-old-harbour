import { btn, ib, icon, chosen, select, tx, esc } from '../shared/ui.js'
import { geo, sites, entry, radii, pairFor, reviewEvidence } from './model.js'
import { dates } from './map.js'
import { grid, place, statuses, status, total, credit, yearLabel, pairTitle, verdict, pending, clueOffset } from './evidence.js'

const flag = `<svg class="siteStamp" viewBox="0 0 56 56" aria-hidden="true" width="52" height="52">
 <circle cx="28" cy="28" r="26" fill="#153d49"/>
 <path d="M14 31Q25 22 28 11V31M31 17L41 31H31" fill="#f9ecd0"/>
 <path d="M13 33H44L39 39H19Z" fill="#ee8554"/>
 <path d="M11 40l5 2 6-2 6 2 6-2 6 2 5-2" fill="none" stroke="#fcfaf2" stroke-width="1.8"/>
 </svg>`
function siteLabel(s,i) {
  const marks=s.files[i].marks
  const unsure=geo.flatMap((m,j)=>marks[j]===3 ? [m.year] : [])
  if (unsure.length) return place(i)+' · '+status(3)+' '+unsure.join(' / ')
  const n=marks.filter(x=>x>=0).length
  return place(i)+(n?' · '+n+'/4':'')
}
function header(s, page, tool) {
  const name = place(s.site)
  const pinAction = tool==='place' ? tx('kb556fa00a3f4') : tx('kc371d63504b3')
  return `<header class="siteHeader">
    <h1 class="sr-only">${name} · ${tx({map:'k4335b064ea0c',story:'k71af2bbc86f8',book:'k9a787ee0cf7c'}[page])}</h1>
    <div class="where">${flag}
      <div class="siteTitle">
       <label class="siteControl"><span class="sr-only">${tx('switchSite')}</span>
         <b aria-hidden="true">${name}</b>${icon('ChevronDown',21)}
         <select id="site">${[...sites,null].map((_,i) =>
           `<option value="${i}" ${s.site===i ? 'selected' : ''}>${siteLabel(s,i)}</option>`).join('')}</select>
       </label>
       <span class="coordinates num">HK1980 · ${grid(s)}</span>
      </div>
    </div>
    ${page==='map' ? btn('place',pinAction,'MapPin','freePin',chosen(tool==='place')+' aria-label="'+pinAction+'"') : ''}
    <div class="evidenceTools">
      ${btn('control',tx('align'),'Crosshair','controlLink')}
      ${btn('radius',tx('k8edbe3cac057') + (s.circle ? ' · ' + s.radius + ' m' : ''),'CircleDashed','circleLink',chosen(s.circle))}
    </div>
  </header>${s.circle ? `<div class="circleStrip">
    <div role="group" aria-label="${tx('ringCompare')}">${radii.map(n => btn('size:'+n,n+' m','','',chosen(s.radius===n))).join('')}</div>
    <p>${tx('ka194bcbbd71d')}</p>
  </div>` : ''}`
}
function picker(s,j) {
  const value = s.years[j]
  return `<div class="mapSelect">
    ${select('year'+j,tx(j ? 'ke2728f0944e0':'kbf896f455d72'),dates().map((year,k) => [k,k===4 ? tx('shortModel') : year]),value)}
    <span class="sheetCode">${value===4 ? tx('referenceOnly') : 'HIST-'+geo[value].key}</span>
  </div>`
}
function progress(s) {
  return `<span class="count num">${total(s)} / 4</span>`
}
function strip(s, page) {
  const f = entry(s)
  return `<div class="thumbnails">${geo.map(({year},i) => {
    const mark = f.marks[i]
    const compact = {'-1':'shortUnread',2:'shortWorks',3:'shortUnclear'}[mark]
    const hasClue = !!(f.notes[i] || f.spots[i])
    return `<button data-act="inspect:${i}" type="button" class="thumb" data-status="${mark}"
      aria-label="${yearLabel(i)} · ${status(mark)}" ${page==='story'&&s.lead===i ? 'aria-current="true"' : ''}>
      <canvas data-year="${i}" aria-hidden="true"></canvas>
      <span><b>${year}</b><small>${page==='story' && compact ? tx(compact) : status(mark)}</small></span>
      ${hasClue ? '<i>'+icon('NotebookPen',15)+'</i>' : ''}
    </button>`
  }).join('')}</div>`
}
function pane(s, page, tool) {
  const split = page === 'map'
  const capture = tool==='place' || tool==='spot'
  const help = {spot:'spotPrompt', place:'k9b6108e63423', pan:'panPrompt'}[tool]
  const label = place(s.site)+' · '+(split ? s.years.map(i=>dates()[i]).join(' / ') : yearLabel(s.lead))
  return `<div class="pane" data-tool="${tool}">
    <canvas id="chart" tabindex="0" aria-label="${label} · ${tx(help || (split ? 'kac6f810d7867' : 'k1828d7860084'))}"></canvas>
    <div class="mapnav">
      ${ib('zoom:in',tx('kac62d875476d'),'Plus','glass')}
      ${ib('zoom:out',tx('kbc5d648cf04c'),'Minus','glass')}
      ${ib('center',tx('k7b8beba27f9e'),'Locate','glass')}
      ${!capture ? ib('pan',tx(tool==='pan' ? 'relock' : 'panMap'),'Move','glass',chosen(tool==='pan')) : ''}
    </div>
    <span id="outside" hidden>${tx('away')}</span>
    ${tool!=='view' ? `<div class="mapPrompt"><span>${tx(help)}</span>${ib('cancelTool',tx('k1800e4dbf3b7'),'X','ghost')}</div>` : ''}
  </div>`
}
function foot(s, model = false) {
  const marked = entry(s).spots.some(Boolean)
  const modern = model && s.years.includes(4)
  return `<footer class="sourceRow note">
   <p>${marked ? tx('evidenceKey')+' '+tx('offsetCaution')+' ' : ''}${modern ? tx(sites[s.site] ? 'modelContext':'k343defb6094f')+' ' : ''}${tx('blankLegend')}</p>
   <p>${credit()}</p>
  </footer>`
}
function overlay(s,tool) {
  const totalMarks = total(s)
  const clue = sites[s.site] ? tx(sites[s.site].clue) : tx('k0312d15611bd')
  return `<div class="split atlas">
    <section class="panel mapFrame">
      <div class="years">${picker(s,0)}${ib('swap',tx('k5c4f3876ca64'),'ArrowLeftRight','ghost')}${picker(s,1)}</div>
      ${pane(s,'map',tool)}
      <div class="revealBar">
        ${btn('edge:100',dates()[s.years[0]],'ChevronLeft','',`aria-label="${tx('k436673515b17')} · ${dates()[s.years[0]]}"`)}
        <input type="range" id="cut" min="0" max="100" value="${s.ratio}" aria-label="${tx('k5141eb56c7b9')}">
        ${btn('edge:0',dates()[s.years[1]],'ChevronRight','',`aria-label="${tx('k353301c6c8cd')} · ${dates()[s.years[1]]}"`)}
      </div>
      <div class="readout">
        <span class="dragHint">${icon('MoveHorizontal',19)}${tx('opening')}</span>
        <output id="atPin" for="cut"></output>${btn('sweep',tx('playWipe'),'Play','',chosen(false))}
      </div>
    </section>
    <section class="panel logPanel">
      <aside class="leadClue">
        <h2>${icon('Compass',22)}${tx('tips')}</h2><p>${clue}</p>
      </aside>
      <div class="fieldBook">
        <div class="between"><h2>${tx('fourDates')}</h2>${progress(s)}</div>
        ${strip(s,'map')}
        ${btn('start',tx(totalMarks===4 ? 'k9810f9e9c33b' : totalMarks ? 'storyResume' : 'storyStart'),'ArrowRight','solid proceed')}
      </div>
    </section>
  </div>${foot(s,true)}`
}
function story(s,tool) {
  const f = entry(s), i = s.lead, mark = f.marks[i]
  const selectedSpot = !!f.spots[i]
  const markIcon = ['Blend','Map','ScanLine','CircleHelp']
  const question = tx(mark===3 ? 'uncertainWhy' : 'observed')
  return `<div class="split atlas">
    <section class="panel inspect">
      <div class="yearTitle">${ib('lead:-1',tx('k08c3fd658ac3'),'ChevronLeft','ghost')}
        <div><b>${geo[i].year}</b><span>HIST-${geo[i].key}</span></div>
        ${ib('lead:1',tx('k37d5f887dcec'),'ChevronRight','ghost')}
      </div>
      ${pane(s,'story',tool)}
      <div class="roll">${strip(s,'story')}</div>
    </section>
    <section class="panel logPanel journal">
      <div class="between"><h2>${geo[i].year} · ${tx('detailQuestion')}</h2>${progress(s)}</div>
      <div id="classify" class="classify" role="group" aria-label="${tx('markGroup')}">
        ${statuses().map((t,j) => btn('mark:'+j,t,j===mark ? 'Check' : markIcon[j],'',chosen(j===mark))).join('')}
      </div>
      <p class="note markHelp">${tx('markHelp')}</p>
      <aside class="observationTip">${icon('ScanSearch')}<p>${tx('yearClue'+geo[i].year)}</p></aside>
      <label class="field"><span>${question}</span>
        <textarea id="finding" maxlength="120" rows="2" placeholder="${tx(mark===3 ? 'unknownInput':'clueInput')}">${esc(f.notes[i])}</textarea>
      </label>
      <div class="spotActions">
       ${btn('spot',tx(tool==='spot' ? 'cancelSpot' : selectedSpot ? 'moveSpot' : 'addSpot'),'ScanLine','',chosen(tool==='spot'))}
       ${selectedSpot ? ib('removeSpot',tx('removeSpot'),'Trash2') : ''}
       ${ib('toMap',tx('compareAgain'),'Layers')}
      </div>
      ${selectedSpot ? `<p class="distance" role="status">${icon('Compass',18)}${clueOffset(s,i)}</p>` : ''}
      ${btn('advance',tx(total(s)===4 ? 'k9810f9e9c33b' : 'k0355a01f7493'),'ArrowRight','solid proceed')}
    </section>
  </div>${foot(s)}`
}
function review(s) {
  const f = entry(s)
  const site = sites[s.site]
  const {pair, reason, years} = reviewEvidence(s)
  const feedback = tx('review'+reason).replace('{years}',years.map(i=>geo[i].year).join(' / '))
  const heading = tx(s.site===0 ? 'reviewExcerpt' : 'reviewPair')
  return `<aside class="interpret" id="interpret" data-result="${reason}" aria-live="polite">
    <h3>${heading}</h3>
    <p>${feedback}</p>
    ${pair.map(i=>{
      const side = s.site===0 ? tx(i===1 ? 'reviewEast' : 'reviewWest') : 'HIST-'+geo[i].key
      const alt = s.site===0 ? tx('reviewText'+i) : ''
      const label = [tx('reviewBack'), yearLabel(i), status(f.marks[i]), alt].filter(Boolean).join(' · ')
      return `<button type="button" class="trace" data-act="revisit:${i}" aria-label="${esc(label)}">
        ${s.site===0 ? '<canvas data-letter="'+i+'" aria-hidden="true"></canvas>' : ''}
        <span><b>${geo[i].year}</b><small>${side}</small>${icon('ZoomIn',17)}</span>
      </button>`
    }).join('')}
    ${site && reason!=='Missing' ? '<p><strong>'+tx('reviewHeading')+'</strong> · '+tx(site.read)+'</p>' : ''}
    ${!site ? '<p>'+tx('reviewCustom')+'</p>' : ''}
  </aside>`
}
function evidence(s) {
  const f = entry(s)
  const pair = pairFor(f)
  const pendingText = pending(f)
  return `<div class="split atlas notesbook">
    <section class="panel evidencePanel">
      <div class="between"><h2>${tx('pairLabel')}</h2>${btn('comparePair',tx('showPair'),'Layers','tinted')}</div>
      <div id="datesPair" class="datesPair">${pair.map((i,j) => {
        const options = geo.flatMap((m,index) => (j ? index>0 : index<3) ? [[index,m.year]] : [])
        return `<div class="eachSheet">
          ${select('pair'+j,(j?'B':'A')+' · '+tx(j?'late':'early'),options,i)}
          <button type="button" class="sheet" data-act="inspect:${i}" aria-label="${yearLabel(i)} · ${status(f.marks[i])}">
           <canvas data-year="${i}" data-large="1" aria-hidden="true"></canvas>
           <span><b>${status(f.marks[i])}</b><small>HIST-${geo[i].key}</small>${icon('ZoomIn',18)}</span>
          </button></div>`
      }).join('')}</div>
      <div class="pairCaption">${f.pair ? btn('autoPair',tx('auto'),'RefreshCw','ghost') : '<p>'+tx(total(s) ? 'suggested':'pickFirst')+'</p>'}
        <span>${tx('compareTag')}</span>
      </div>
      <aside class="verdict" role="status">
        <h3>${pairTitle(f)}</h3>
        <p>${verdict(f)} ${tx('noExact')}</p>
        ${pendingText.map(label => `<small>${label}</small>`).join('')}
      </aside>
      <div class="ledger">
       <div class="between"><h3>${tx('otherSheets')}</h3>${progress(s)}</div>
       ${geo.map((m,i) => `<button data-act="inspect:${i}" type="button">
          <b>${m.year}</b><span>${status(f.marks[i])}</span><span>${f.spots[i] ? icon('ScanLine',16) : ''}${esc(f.notes[i]) || (f.spots[i] ? '' : '—')}${f.spots[i] ? '<small>'+clueOffset(s,i)+'</small>' : ''}</span>${icon('ChevronRight',16)}
       </button>`).join('')}
      </div>
    </section>
    <section class="panel logPanel notebook">
      <h2>${icon('NotebookPen',23)}${tx('myCase')}</h2>
      <label class="field"><span>${tx('kf08c2086b6b1')}</span><textarea id="claim" maxlength="600" rows="4" placeholder="${tx('kc78b665c9a6c')}">${esc(f.claim)}</textarea></label>
      <label class="field"><span>${tx('noteLimit')}</span><textarea id="source" maxlength="300" rows="3" placeholder="${tx('noteExample')}">${esc(f.source)}</textarea></label>
      ${btn('makeCard',tx('k5c1a7322c203'),'Download','solid proceed')}
      <p class="note">${tx('k5b7060374d1a')}</p>
      ${btn('guide',tx(f.opened ? 'kcf4cc997a613':'k1a02e80ff85c'),'BookOpen','tinted',`aria-expanded="${f.opened}"`)}
      ${f.opened ? review(s) : ''}
    </section>
  </div>${foot(s)}`
}
export function render(s, page, tool) {
  return header(s,page,tool) + (page==='map' ? overlay(s,tool) : page==='story' ? story(s,tool) : evidence(s))
}
