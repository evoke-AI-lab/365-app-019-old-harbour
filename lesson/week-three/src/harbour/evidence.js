import { tx, en } from '../shared/ui.js'
import { text, poster, box, mono } from '../shared/art.js'
import { geo, entry, sites, pin, pairFor, assess, evidenceSpan, offset } from './model.js'
import { dates, detail, allMaps } from './map.js'

export const place = i => sites[i] ? tx(sites[i].name) : tx('k86fa0d7687a7')
export const grid = s => 'E ' + pin(s)[0] + '  ·  N ' + pin(s)[1]
export const statuses = () => ['k96fd8932a4c0','k62b0496c1417','k2415e4d29e49','k78eab0e5a1ed'].map(k => tx(k))
export const status = n => n < 0 ? tx('k96442f11e933') : statuses()[n]
export const total = s => entry(s).marks.filter(n => n >= 0).length
export const credit = () => tx('credit') + ' · DATA.GOV.HK / CSDI'
export const yearLabel = i => geo[i].year + ' · HIST-' + geo[i].key
export const pairTitle = f => pairFor(f).map(i => geo[i].year + ' ' + status(f.marks[i])).join('  →  ')
export const verdict = f => {
  const reason = assess(f)
  return tx('status' + reason[0].toUpperCase() + reason.slice(1))
}
export const pending = f => [3, -1].map(n => {
  const years = geo.filter((_,i) => f.marks[i] === n).map(m => m.year)
  return years.length ? status(n) + ' · ' + years.join(' / ') : null
}).filter(Boolean)
export function clueOffset(s,i) {
  const delta = offset(s,i)
  if (!delta) return ''
  if (!delta.direction) return tx('clueHere')
  return tx('clueOffset').replace('{wind}',tx('wind'+delta.direction)).replace('{metres}',String(delta.metres))
}
export const cleanPrint = value => value.replace(/\s+/gu, ' ').trim() || '—'

// Only the pupil can bring this concise observation into a response. Keep
// composite project notes and other sites out of the response by default.
export function reading(s, page) {
  const f = entry(s)
  const prefix = place(s.site) + ' · HK1980 ' + grid(s)
  if (page === 'map') return prefix + '\n' + s.years.map(i => dates()[i]).join(' ↔ ') +
    (s.circle ? ' · ' + tx('k8edbe3cac057') + ' ' + s.radius + ' m' : '')
  const observed = f.marks.flatMap((v,i) => v < 0 ? [] : [geo[i].year + ' ' + status(v)])
  if (!observed.length) return ''
  return [prefix, observed.join(' / '), page === 'book' && tx('evidencePair') + ' · ' +
    pairFor(f).map(i => geo[i].year).join(' → ')].filter(Boolean).join('\n')
}
export function help() {
  const lang = en() ? 'en' : 'tc'
  const site = 'https://data.gov.hk/' + lang
  return {
    intro: tx('k9265292518d9'),
    steps: [
      [tx('k33c0fcfe4d9b'), tx('k7c905a4e5c51')],
      [tx('kc371486018c8'), tx('k3b3960208051')],
      [tx('kce69e3b7e1a1'), tx('kd2a355e90530')],
    ],
    extra: '<h3>' + tx('alignTitle') + '</h3><p>' + tx('alignIntro') + ' ' + tx('measureNote') + '</p>',
    limit: tx('k9ccee0c2ec9e'),
    sources: [
      [tx('mapSource'), site + '-data/dataset/hk-landsd-openmap-historical-maps'],
      [tx('buildingSource'), site + '-data/dataset/hk-landsd-openmap-landsd-building'],
      [tx('terrainSource'), 'https://www.landsd.gov.hk/' + lang + '/spatial-data/open-data/kf_dtm.html'],
      [tx('termsSource'), site + '/terms-and-conditions'],
    ],
    credit: credit() + ' · HIST-HG11, HIST-HD28, HIST-HD25, HIST-HE08. ' + tx('k847aa1a74934'),
  }
}

export async function card(s) {
  await allMaps()
  const f = entry(s)
  const pair = pairFor(f)
  const notes = f.notes.flatMap((note,i) => {
    const point = f.spots[i]
    const coord = point ? '\n' + clueOffset(s,i) + '  [E ' + point[0] + ' · N ' + point[1] + ']' : ''
    return note.trim() || point ? [[yearLabel(i), (note.trim() ? cleanPrint(note) : tx('observed')) + coord]] : []
  })
  const lang = en() ? 'en' : 'tc'
  return poster({
    heading: place(s.site),
    tag: 'HK1980   ·   ' + grid(s) + '     /     ' + tx('compareTag') + '     /     ' + total(s) + ' / 4',
    wide: true, height: 1060, back: '#f4f0e5', color: '#9d391e', ink: '#143843',
    art(c,w,h) {
      const pw = (w - 18) / 2, ph = (h - 18) / 2
      const span = evidenceSpan(s,pw,ph-74)
      c.fillStyle = '#f4f0e5'
      c.fillRect(0,0,w,h)
      for (let i=0; i<4; i++) {
        const ix = pair.indexOf(i)
        const ink = ix < 0 ? '#183e49' : '#903419'
        c.save()
        c.translate((i%2)*(pw+18), Math.floor(i/2)*(ph+18))
        box(c,0,0,pw,ph,16,ink)
        c.clip()
        detail(c,pw,ph-74,s,i,span,false,true)
        if (ix >= 0) {
          box(c,17,17,56,48,11,ink)
          text(c,ix ? 'B' : 'A',45,41,30,'white',760,'center',51,mono)
        }
        text(c, String(geo[i].year), 23, ph-36,36,'#fff',760,'left',118,mono)
        text(c, 'HIST-'+geo[i].key, 144,ph-36,23,'#ffdfaa',680,'left',180,mono)
        text(c,status(f.marks[i]),pw-26,ph-36,29,'#fff',680,'right',400)
        c.restore()
      }
    },
    rows: [
      [tx('evidencePair') + '  A → B', pairTitle(f) + '\n' + verdict(f)],
      ...notes,
      [tx('ka339bd2baa00'),cleanPrint(f.claim)],
      [tx('k1a61a51a845d'),[...pending(f),cleanPrint(f.source)].join('\n')],
    ],
    notes: [
      tx('k278dd2e4962f'),
      f.spots.some(Boolean) && tx('evidenceKey') + ' ' + tx('offsetCaution'),
      s.circle && tx('studyRing') + ' ' + s.radius + ' ' + tx('studyOnly'),
      tx('blankLegend'),
    ],
    credit: [credit(),tx('k847aa1a74934'),
      'data.gov.hk/'+lang+'-data/dataset/hk-landsd-openmap-historical-maps   ·   data.gov.hk/'+lang+'/terms-and-conditions'].join('\n'),
  })
}
