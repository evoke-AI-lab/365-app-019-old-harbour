import {
  $, $$, btn, ib, icon, en, tx, esc, listen, show, cleanup, modal, dismiss, resize,
  toast, page, output, touchWork, chosen, select
} from '../shared/ui.js'
import { collection, byKey, themes, startAngle, eventLabel, cardObservation } from './catalogue.js'
import {
  decor, climates, settings, fresh, started, owned, earn, nextStop, place, edit, isArt,
  examples, clip, sameKeys, readGarden, gardenViews, isSample, arrange
} from './garden.js'
import { images } from './images.js'
import { portrait, paintToy } from './ceramic.js'
import {
  drawGarden, hitPiece, sceneWidth, sceneHeight, toLand, onLand, swatch, ellipse, previewScene
} from './harbour-scene.js'
import { drawMap, mapView, levels, nearPoints } from './locator.js'
import { postcard } from './postcard.js'
import { printSeal } from './seal.js'
import { begin } from './journey.js'
import { guideCast,otherPhotos } from './media.js'
import { angleFile,shotUrl,trailer,filmMarkup,mountFilm } from './film.js'
import { reels } from './reels.js'
import { stories } from './stories.js'

const t=tx
const word=pair=>pair[en()?1:0]
const oldKeys=['map','story','book']
const inGarden=()=>gardenViews.includes(page())
const placeName=key=>word(isArt(key)?byKey.get(key).name:decor[key])
const itemLabel=(p,i)=>String(i+1)+' · '+placeName(p.key)
const num=n=>String(n).padStart(2,'0')
const chapters=()=>themes.map((pair,i)=>[i,(i+1)+' · '+word(pair)])
const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`
const photoSource='https://data.gov.hk/en-data/dataset/hk-devb-amo-declared-monuments-with-image'
const mapSource='https://data.gov.hk/en-data/dataset/hk-censtatd-census_geo-2021-population-census-by-dcd'
const terms='https://data.gov.hk/en/terms-and-conditions'
const stampCount=()=>game.stamps.length+' / '+collection.length
let game=fresh(), key='clock',focus=null,section=0,drawer='',celebrate=false
let moveMode=false, view=mapView('clock',0),filtered=false
let yaw=startAngle(key),tilt=.228,plate=null
let painted=[],paintLarge=null
let filmAction=null,autoStart=false
const focusItem=()=>game.items.find(x=>x.id===focus)
const active=()=>byKey.get(key)
const pieceFor=k=>game.items.find(i=>i.key===k)
const extra={
  airport:['https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/kaiching-taklong.html','房委會 · 格仔山','Housing Authority · Checkerboard Hill (Chinese)'],
  sky:['https://www.hko.gov.hk/tc/education/friends_hko/e-newsletter/vol79/observatory-tour.html','天文台 · 草地的儀器','Observatory instruments (Chinese)'],
  ifc:['https://www.hkma.gov.hk/media/eng/publication-and-research/annual-report/2003/Professional.pdf#page=8','金管局年報（英文）','HKMA annual report'],
  mplus:['https://www.mplus.org.hk/en/press/m-plus-opens-to-public-211112/','M+ 開幕公告（英文）','Opening announcement'],
}
function visit(k,keepZoom=false){
  if(!byKey.has(k))return
  if(game.bookmark!==k)game.bookmark=null
  key=k;focus=pieceFor(k)?.id??null
  section=active().theme
  celebrate=false;moveMode=false
  yaw=startAngle(k);tilt=.228
  view=mapView(key,keepZoom?view.level:0)
}
const adjacent=step=>collection[(active().index+step+collection.length)%collection.length]
function chooseObject(id){
  const item=game.items.find(o=>o.id===id)
  if(!item)return
  if(isArt(item.key))visit(item.key)
  else {celebrate=false;moveMode=false}
  focus=id
}
function photoKeys(k){
  return k==='clock'||k==='terminus'?['terminus','clock']:
    k==='airport'?['airport','stadium']:k==='stadium'?['stadium','airport']:
    k==='iron'?['iron','cape']:k==='cape'?['cape','iron']:
    k==='signal'?['signal','police']:k==='police'?['police','signal']:
    k==='ifc'?['ifc','icc']:k==='icc'?['icc','ifc']:[k]
}
const dated={terminus:'1916',clock:'2013',pier:'2006',airport:'1998.06',stadium:'2024.10'}
const photoName=k=>(dated[k]||otherPhotos[k].date)+' · '+placeName(k)
function sourcesFor(p){
  const data=p.photo,extraLink=extra[p.key]
  const historic=p.key==='terminus'
  const source=link(p.source[en()?1:0],t('查閱史料','Historical record'))
  return `<div class="mlhk-links">${source}
    ${p.gallery?link(p.gallery,t('古蹟辦圖輯','AMO photographs')):''}
    ${extraLink?link(extraLink[0],t(extraLink[1],extraLink[2])):''}
    ${link(data.page,t('相片原頁','Photo page'))}</div>
    <p class="mlhk-fine">${esc(data.title)} · ${esc(data.artist)} · Wikimedia Commons ·
    ${link(data.terms,historic?t('公有領域','Public domain'):data.license)}</p>`
}
// Inside a film, open at the exact photograph just seen. The five controls
// change the displayed credit without changing a saved quiz or playhead.
function sceneSources(index=0){
  if(!Number.isInteger(index)||index<0||index>4)return
  const shots=reels[key],shot=shots[index],p=active()
  const cast=guideCast[key],more=extra[key]
  const date=shot.date.startsWith('≤')?t('不遲於 ','By ')+shot.date.slice(2):shot.date
  modal(t('照片與出處','Photo credits'),`<section class="mlhk-proof mlhk-photo-record">
    <h3>${esc(placeName(key))} · ${index+1} / 5</h3>
    <div class="mlhk-contact" role="group" aria-label="${t('五張導賞照片','Five tour photographs')}">
      ${shots.map((s,i)=>`<button type="button" data-act="shotCredit:${i}" aria-pressed="${index===i}" ${index===i?'data-first':''}
        aria-label="${esc((i+1)+' · '+word(s.label))}"><img decoding="async" alt="" src="${esc(shotUrl(s))}"><span>${i+1}</span></button>`).join('')}
    </div>
    <div class="mlhk-photopane" tabindex="0"><img src="${esc(shotUrl(shot))}" alt="${esc(word(shot.label))}"></div>
    <div class="mlhk-proofbar">
      <strong>${esc(date)} · ${esc(word(shot.label))}</strong>
      ${btn('photoZoom',t('放大照片','Enlarge'),'ZoomIn','','aria-pressed="false"')}
    </div>
    <p class="mlhk-fine">${link(shot.page,shot.title)} · ${esc(shot.artist)} · Wikimedia Commons · ${link(shot.terms,shot.license)}</p>
    <div class="mlhk-links">
      ${link(p.source[+en()],t('查閱史料','Historical record'))}
      ${more?link(more[0],t(more[1],more[2])):''}
      ${btn('proof:'+photoKeys(key)[0],t('對照其他史料','Compare evidence'),'BookOpen','mlhk-link')}
    </div>
    <p class="mlhk-fine">${t('日期標示照片年代。≈ 表示約數，< 表示早於該日期。事件年份請參考史料。','Dates refer to the photos. ≈ means approximately and < means before. Check historical records for event dates.').replace('<','&lt;')}</p>
    <p class="mlhk-fine">${esc(word(cast[0]))} · ${esc(word(cast[1]))} · ${t('虛構導賞員，粵語旁白由 ElevenLabs 合成。','Fictional guide with Cantonese narration generated by ElevenLabs.')}</p>
  </section>`,true)
}
function photoDialog(k){
  const p=byKey.get(k),set=photoKeys(key)
  const alt=otherPhotos[key],cast=guideCast[key]
  modal(t('看照片，查史料','Inspect the photograph'),`<section class="mlhk-proof">
    <div class="mlhk-proofbar">${set.length>1?set.map(o=>btn('proof:'+o,photoName(o),'','',chosen(o===k))).join(''):''}
      ${btn('photoZoom',t('放大照片','Enlarge'),'ZoomIn','','aria-pressed="false"')}</div>
    <div class="mlhk-photopane" tabindex="0"><img src="${images[k]}" alt="${esc(photoName(k))}"></div>
    <h3>${esc(photoName(k))}</h3>
    <p>${esc(word(p.clue))}</p>
    ${sourcesFor(p)}
    ${p.key!==key?`<hr><h3>${esc(word(active().name))}</h3>${sourcesFor(active())}`:''}
    ${key==='clock'&&k!=='terminus'?`<h3>${photoName('terminus')}</h3>${sourcesFor(byKey.get('terminus'))}`:''}
    <hr><h3>${esc(alt.altDate)} · ${esc(word(alt.name))}</h3>
    <div class="mlhk-photopane second-angle" tabindex="0"><img src="${angleFile(key)}" alt="${esc(word(alt.name))}"></div>
    <p class="mlhk-fine">${link(alt.page,alt.title)} · ${esc(alt.artist)} · Wikimedia Commons · ${link(alt.terms,alt.license)}</p>
    ${btn('shotCredit:0',t('查看五張導賞照片','View all five tour photos'),'Image','mlhk-link')}
    <p class="mlhk-fine">${t('粵語導賞由虛構角色聲演，使用 ElevenLabs 合成語音。','The fictional guide uses Cantonese speech generated with ElevenLabs.')} ${esc(word(cast[0]))} · ${esc(word(cast[1]))}</p>
    <p class="mlhk-fine">${t('照片標題的日期是攝影時間。印章上的年份指線索事件。模型經簡化，請以照片及史料核對。','A date in a photo title refers to the photograph. Stamp dates refer to events. Check simplified models against photographs and records.')}</p>
  </section>`,true)
}
function miniCanvas(k,role='thumb'){
  return `<canvas class="mlhk-mini" data-mini="${k}" data-kind="${role}" width="240" height="208" aria-hidden="true"></canvas>`
}
function sealCanvas(k){
  return `<canvas class="mlhk-ink" width="300" height="300" data-ink="${k}" role="img"
    aria-label="${esc(placeName(k)+' · '+eventLabel(byKey.get(k),en()))}"></canvas>`
}
function modelMarkup(expanded=false){
  const label=t('拖動旋轉，或用方向鍵查看不同角度','Drag to rotate or use the arrow keys')
  return `<div class="mlhk-object${expanded?' mlhk-large':''}">
    <canvas id="${expanded?'orbitLarge':'orbit'}" width="${expanded?920:400}" height="${expanded?770:310}"
      tabindex="0" role="img" aria-label="${esc(placeName(key)+' · '+label)}"></canvas>
    <div class="mlhk-orbitbar">
    ${ib('spinLeft',t('向左轉','Turn left'),'RotateCcw')}
    ${expanded?btn('homeAngle',t('正面','Front'),'RefreshCw'):ib('bigModel',t('放大立體模型','Enlarge 3D model'),'Expand')}
    ${ib('spinRight',t('向右轉','Turn right'),'RotateCcw','mlhk-mirror')}</div>
    </div>`
}
function card(){
  const p=active(),stamped=owned(game,key),inPlace=!!pieceFor(key)
  const mainPhoto=photoKeys(key)[0]
  const next=nextStop(game,key)
  return `<aside class="mlhk-card" id="clueCard">
    <div class="mlhk-heading">
      ${ib('previousStop',t('上一處','Previous landmark'),'ChevronLeft')}
      <div><p class="mlhk-label">${num(p.index+1)} &nbsp;·&nbsp; ${esc(word(p.area))}</p>
      <h2>${esc(word(p.name))}</h2></div>
      ${ib('nextStop',t('下一處','Next landmark'),'ChevronRight')}
    </div>
    <div class="mlhk-compare" id="look">
      ${modelMarkup()}
      <button type="button" class="mlhk-photo" data-act="proof:${mainPhoto}" aria-label="${esc(t('放大照片並查閱史料','Enlarge photograph and view sources')+' · '+photoName(mainPhoto))}">
        <img src="${images[mainPhoto]}" alt="${esc(photoName(mainPhoto))}">
        <span>${icon('ZoomIn',17)}${esc(dated[mainPhoto]||t('實景照片','Photo'))}</span></button>
    </div>
    <div class="mlhk-sourceline"><span>${t('拖動模型轉向','Drag to rotate')}</span>
      ${btn('proof:'+mainPhoto,t('照片與出處','Photo credits'),'BookOpen','mlhk-link')}</div>
    <section id="claimPlace" class="mlhk-claim" aria-live="polite">
    ${stamped?`<div class="mlhk-earned${celebrate?' is-new':''}">
        <div class="mlhk-imprint">${sealCanvas(p.key)}</div>
        <h3>${celebrate?t('蓋印成功！','Stamp collected!'):t('已收藏','Collected')}</h3>
        <p>${esc(word(p.why))}</p></div>
        <div class="mlhk-row">
          ${btn('arrange',inPlace?t('在花園調整','Arrange in garden'):t('放進花園','Add to garden'),'Layers','solid')}
          ${next?btn('nextClue',t('下一枚','Next stamp'),'ArrowRight','mlhk-reverse'):btn('viewAlbum',t('集齊了！','All collected!'),'BookMarked')}</div>
        `:`<p class="mlhk-text">${esc(word(stories[key]?.scenes[0]||p.clue))}</p>`}
    ${trailer(key,game.journal[key],stamped)}
    </section>
    <div class="mlhk-foot">
      ${page()==='garden'?btn('onMap',t('在地圖定位','Find on map'),'MapPin','mlhk-link'):btn('toIsland',t('回到花園','Garden'),'Layers','mlhk-link')}
      ${key==='coliseum'?btn('oldMaps',t('比較舊地圖','Old maps'),'History','mlhk-link'):
        photoKeys(key).length>1?btn('proof:'+photoKeys(key)[1],t('對照照片','Compare photos'),'Image','mlhk-link'):''}</div>
  </aside>`
}
function drawerContents(){
  if(!drawer)return ''
  const placed=game.items
  if(drawer==='scene')return `<div class="mlhk-drawer mlhk-scenes" aria-label="${t('選擇花園背景','Choose a backdrop')}">
    ${settings.map((s,i)=>`<button type="button" data-act="scene:${i}" ${chosen(game.scene===i)}>
       <canvas width="340" height="136" data-backdrop="${i}" aria-hidden="true"></canvas>
       <span>${esc(word(s))}</span></button>`).join('')}
    </div>`
  if(drawer==='list')return `<div class="mlhk-drawer mlhk-list">
    ${placed.length?select('pieces',t('選取園內物件','Choose an item in the garden'),placed.map((p,i)=>[p.id,itemLabel(p,i)]),focus??placed.at(-1).id):
      `<p>${t('自己的花園還沒有擺設。先收集一枚印章，或選一棵花樹。','Collect a stamp or add a tree to start your own garden.')}</p>`}
    ${placed.filter(i=>isArt(i.key)).length>1?btn('arrangeRows',t('按行排列建築','Arrange buildings in rows'),'Layers'):''}
    </div>`
  if(drawer==='decor')return `<div class="mlhk-drawer mlhk-tray">
    ${Object.entries(decor).map(([k,pair])=>`<button type="button" data-act="plant:${k}">${miniCanvas(k,'plant')}<span>${esc(word(pair))}</span></button>`).join('')}
    </div>`
  if(drawer==='shelf')return `<div class="mlhk-drawer">
    ${game.stamps.length?`<div class="mlhk-shelf">${game.stamps.map(k=>`<button type="button" data-act="put:${k}">${miniCanvas(k)}
    <span>${esc(placeName(k))}</span>${pieceFor(k)?icon('Check',17):icon('Plus',17)}</button>`).join('')}</div>`:
    `<p>${t('觀看導賞或分段閱讀，再答對五題，收集第一座地標。','Watch or read the tour and solve all five questions for your first miniature.')}</p>`}</div>`
  return `<div class="mlhk-drawer mlhk-writing">
    ${game.stamps.length>1?select('featured',t('故事印章','Featured stamp'),[['',t('最近放進花園的建築','Last building placed')],...game.stamps.map(k=>[k,placeName(k)])],game.feature??''):''}
    <label for="message">${t('明信片寄語','Postcard message')}</label>
    <input id="message" maxlength="90" type="text" autocomplete="off" value="${esc(game.message)}" placeholder="${t('寫下花園故事，請勿填寫個人資料。','Tell your garden’s story. Leave out personal details.')}">
    ${btn('makePostcard',t('預覽明信片','Preview postcard'),'Image','solid')}</div>`
}
function tools(){
  const item=focusItem()
  const rotate=item&&(!Object.hasOwn(decor,item.key)||['bench','trail','fence'].includes(item.key))
  return `<div class="mlhk-tools">
    <div class="mlhk-tabs">
    ${[['decor',t('花木小徑','Decor'),'Plus'],['shelf',t('我的收藏','Shelf'),'BookMarked'],['list',t('園內物件','Items'),'ListChecks'],['note',t('明信片','Postcard'),'Image']].map(([id,name,ic])=>btn('tray:'+id,name,ic,'',chosen(drawer===id))).join('')}
    </div>
    ${drawerContents()}
    ${item?`<div class="mlhk-edit"><div class="mlhk-selected">
      <span>${esc(placeName(item.key))}</span>
      ${ib('unselect',t('取消選取','Deselect'),'X')}</div>
      <div class="mlhk-bits">
        ${btn('moveItem',t('移動','Move'),'Move','',chosen(moveMode))}
        ${rotate?ib('adjust:ccw',t('物件向左轉','Rotate item left'),'RotateCcw')+ib('adjust:cw',t('物件向右轉','Rotate item right'),'RotateCcw','mlhk-mirror'):''}
        ${ib('adjust:shrink',t('縮小物件','Shrink item'),'Minus','',item.scale<=.4?'disabled':'')}
        ${ib('adjust:grow',t('放大物件','Enlarge item'),'Plus','',item.scale>=1.48?'disabled':'')}
        ${ib('adjust:remove',t('收起物件，保留印章','Remove item and keep stamp'),'Trash2','mlhk-remove')}
      </div>
      <div class="mlhk-dials">
        <label for="itemScale">${t('大小','Size')}
          <input type="range" id="itemScale" min="40" max="148" value="${Math.round(item.scale*100)}">
          <output id="scaleReadout" for="itemScale">${Math.round(item.scale*100)}%</output></label>
        ${rotate?`<label for="itemTurn">${t('轉向','Turn')}
          <input type="range" id="itemTurn" min="0" max="23" value="${item.turn}">
          <output id="turnReadout" for="itemTurn">${item.turn*15}°</output></label>`:''}
      </div>
      ${moveMode?`<div class="mlhk-nudge"><span>${t('輕觸新位置或使用方向鍵。','Tap a new spot or use the arrows.')}</span>
        ${['left','up','down','right'].map((k,i)=>ib('adjust:'+k,word([['向左移','Move left'],['向上移','Move up'],['向下移','Move down'],['向右移','Move right']][i]),'ArrowRight','mlhk-dir-'+i)).join('')}</div>`:''}
      </div>`:''}
    </div>`
}
function garden(){
  const sample=isSample(game)
  return `<section class="mlhk-island">
    <div class="mlhk-stage" id="gardenView">
      <canvas id="island" tabindex="0" role="img" width="1440" height="960"
        aria-label="${esc(sample?t('示範花園。選一座建築，或使用名稱旁的前後按鈕。','Sample garden. Pick a building or use the previous and next buttons.'):t('海濱花園。拖動擺設，或從園內物件選取後使用方向鍵。','Harbour garden. Drag a piece or select it in Items and use the arrow keys.'))}"></canvas>
      <div class="mlhk-badges">
        <span class="mlhk-sample">${sample?t('示範花園','Sample garden'):t('我的花園','My garden')}</span>
        ${btn('viewAlbum',stampCount(),'BookMarked','mlhk-count',`aria-label="${t('翻看印章簿','Open stamp book')} ${stampCount()}"`)}
      </div>
      <div class="mlhk-mood">${climates.map((p,i)=>btn('mood:'+i,word(p),'','',chosen(game.mood===i))).join('')}</div>
      ${btn('tray:scene',t('換景','Scenes'),'Image','mlhk-scene-toggle',chosen(drawer==='scene'))}
    </div>
    <div class="mlhk-direction" role="status">
      <p>${sample?t('選一座建築，觀看粵語導賞或閱讀字幕。答對五題，便可放入自己的花園。','Choose a building. Watch or read the tour, then solve five questions to add it to your garden.'):
        celebrate&&focusItem()?t('已蓋印，收藏已放進花園。試試拖動它，或按「移動」指定位置。','Stamped and placed in your garden. Drag the miniature or choose Move.'):
        focusItem()?t('選取時物件會暫時移到最前。拖動它，或按「移動」指定位置。','A selected item comes to the front temporarily. Drag it or choose Move.'):
        game.stamps.length===collection.length?t('你已集齊 48 枚印章！在「明信片」選一枚說故事吧。','All 48 stamps collected! Choose a story for your postcard.'):
        t('在園內選取物件，或到印章簿尋找下一件收藏。','Select an item or find your next miniature in the stamp book.')}</p>
      ${btn('toClue',!nextStop(game,key)&&owned(game,key)?t('集齊了','Completed'):owned(game,key)?t('下一枚','Next stamp'):t('看導賞','Watch'),'Play','solid mlhk-shortcut')}
    </div>
    ${tools()}
  </section>`
}
function extras(){
  return `<div class="mlhk-legacy">${btn('oldMaps',t('舊活動 · 這裏曾經是海嗎？','Old maps · Was This the Sea?'),'History','mlhk-link')}
    ${btn('makePostcard',t('匯出明信片','Export postcard'),'Download','mlhk-link')}</div>`
}
function find(){
  const p=active()
  return `<section class="mlhk-find">
    <div class="mlhk-location" id="pickLandmark">
      ${select('sitePicker',t('尋找建築','Find a landmark'),collection.map(o=>[o.key,num(o.index+1)+' · '+word(o.name)]),key)}
      <div class="mlhk-level">
        ${ib('mapOut',t('縮小地圖','Zoom out'),'ZoomOut','',view.level===0?'disabled':'')}
        ${ib('mapHome',t('全港位置','All Hong Kong'),'Map')}
        ${ib('mapIn',t('放大附近位置','Zoom in here'),'ZoomIn','',view.level===levels.length-1?'disabled':'')}
      </div>
    </div>
    <div id="placeView"><canvas id="locator" width="1200" height="810" tabindex="0" role="img"
      aria-label="${esc(word(p.name)+' · '+word(p.area)+' · '+t('左右方向鍵切換地點，按加減號縮放。','Use left and right for places and plus or minus to zoom.'))}"></canvas></div>
    <p class="mlhk-coordinates">${icon('MapPin')}${esc(word(p.area))} · ${p.lat.toFixed(4)}° N · ${p.lon.toFixed(4)}° E</p>
    <p class="mlhk-fine">${t('紅色是選取位置，金色是已收集地點。位置約略，底圖按 2021 年普查圖形簡化。','Red marks the selected site. Gold marks collected sites. Approximate locations on a simplified 2021 census map.')}
    ${link(mapSource,t('政府統計處','Census and Statistics Department'))}</p>
    <div class="mlhk-map-actions">${btn('mapNear',t('附近地點','Nearby places'),'Locate')+btn('viewAlbum',t('翻看印章簿','Stamp book'),'BookMarked')}</div>
  </section>`
}
function album(){
  const list=collection.filter(p=>(section<0||section===p.theme)&&(!filtered||owned(game,p.key)))
  const count=section<0?game.stamps.length:collection.filter(p=>p.theme===section&&owned(game,p.key)).length
  return `<div class="mlhk-album">
    <div class="mlhk-passport">
      <div><span class="mlhk-label">${t('香港地標 · 旅行印記','HONG KONG · LANDMARKS')}</span>
       <h2>${t('我的印章簿','My stamp book')} <span>${stampCount()}</span></h2></div>
      ${btn('nextClue',nextStop(game,key)?t('尋找下一枚','Find the next stamp'):t('佈置花園','Arrange garden'),'ArrowRight','solid mlhk-reverse','id="albumStart"')}
    </div>
    <div class="mlhk-booktools" id="albumTheme">
      ${ib('prevChapter',t('上一組','Previous set'),'ChevronLeft')}
      ${select('chapter',t('收藏主題','Collection'),[[-1,t('全部地點','All landmarks')],...chapters()],section)}
      ${ib('nextChapter',t('下一組','Next set'),'ChevronRight')}
      ${btn('filter',t('只看已收集','Collected only'),'Check','',chosen(filtered))}
    </div>
    <div class="mlhk-track" aria-label="${t('各組印章數量','Stamps in each set')}">
      ${themes.map((pair,i)=>{
        const n=collection.filter(o=>o.theme===i&&owned(game,o.key)).length
        return `<button data-act="theme:${i}" type="button" ${chosen(section===i)} title="${esc(word(pair))}">
          <span>${i+1}</span><b>${n===6?icon('Check',17):n+'/6'}</b></button>`
      }).join('')}
    </div>
    <p class="mlhk-bookhint">${count===6&&section>=0?t('本組已集齊。再看看各座建築的故事。','Set complete. Revisit the stories behind these landmarks.'):t('選一枚印章，翻看照片和線索。未蓋印的收藏也可以探索。','Choose a stamp to explore a story, including those you have yet to collect.')}</p>
    <div class="mlhk-grid" id="stampSheet">
    ${list.length?list.map((p,i)=>`<button type="button" ${i===0?'id="albumExample"':''} class="mlhk-ticket${owned(game,p.key)?' mlhk-won':''}" data-act="discover:${p.key}">
       <span class="mlhk-index">${num(p.index+1)}</span>
       ${owned(game,p.key)?sealCanvas(p.key):miniCanvas(p.key,'stamp')}
       <strong>${esc(word(p.name))}</strong>
       <span class="mlhk-seal">${owned(game,p.key)?t('已蓋印','Stamped'):game.journal[p.key]?t('繼續 ','Resume ')+game.journal[p.key].solved+'/5':t('看導賞','Watch tour')}</span>
     </button>`).join(''):`<div id="albumExample" class="mlhk-empty"><p>${t('這一組還沒有印章。','No stamps in this set yet.')}</p>
       ${btn('filter',t('查看本組所有建築','See all in this set'),'Eye')}</div>`}
    </div>
    <div class="mlhk-legacy">${btn('toIsland',t('佈置花園','Arrange garden'),'Layers','mlhk-link')}
      <span class="mlhk-fine">${t('印章上的年份指線索事件。','Each date refers to the event in the clue.')}</span>
      ${btn('makePostcard',t('匯出明信片','Export postcard'),'Download','mlhk-link')}</div>
  </div>`
}
export function renderGarden(k){
  if(game.bookmark&&k!=='album')return `<div class="mlhk">${filmMarkup(game.bookmark,game.journal[game.bookmark],k==='find')}</div>`
  return `<div class="mlhk" data-view="${k}">${k==='album'?album():`<div class="mlhk-layout">${k==='garden'?garden():find()}${card()}</div>`}
    ${k==='garden'?extras():''}</div>`
}
function drawThumbnail(canvas){
  if(canvas.dataset.ink){
    printSeal(canvas.getContext('2d'),canvas.dataset.ink,en(),150,150,288)
    return
  }
  const k=canvas.dataset.mini
  if(!isArt(k)){swatch(canvas,k);return}
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height
  const p=portrait(k,startAngle(k),.229,232)
  ellipse(g,w/2,h-16,Math.min(w*.38,h*p.w/p.h*.44),10,'#55372421')
  paintToy(g,p,w/2,h-13,w*.903,h-26)
}
function thumbnails(){
  const elements=$$('.mlhk-mini, .mlhk-ticket .mlhk-ink')
  const seal=$('.mlhk-imprint .mlhk-ink')
  if(seal)drawThumbnail(seal)
  if(!elements.length)return
  if(!('IntersectionObserver' in window)){elements.forEach(drawThumbnail);return}
  const queue=[]
  let frame=0
  const next=()=>{
    frame=0
    const c=queue.shift()
    if(c?.isConnected)drawThumbnail(c)
    if(queue.length)frame=requestAnimationFrame(next)
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){
      observer.unobserve(e.target);queue.push(e.target)
    }
    if(!frame)frame=requestAnimationFrame(next)
  },{rootMargin:elements.length<=8?'1400px':'280px'})
  elements.forEach(el=>observer.observe(el))
  cleanup(()=>{observer.disconnect();cancelAnimationFrame(frame)})
}
function orbit(canvas,big=false){
  if(!canvas)return
  const g=canvas.getContext('2d')
  let start=null,frame=0
  const draw=(quick=false)=>{
    const {width:w,height:h}=canvas
    const size=quick?222:big?852:395
    const figurine=portrait(key,yaw,tilt,size,quick)
    g.clearRect(0,0,w,h)
    const beam=Math.min(w*.895,(h-44)*figurine.w/figurine.h)
    ellipse(g,w/2,h-29,beam*.479,Math.min(20,beam*.088),'#53342626')
    paintToy(g,figurine,w/2,h-23,w*.9,h-47)
  }
  const stop=()=>{
    if(!start)return
    start=null;cancelAnimationFrame(frame);frame=0;draw()
    if(big)plate?.()
  }
  listen(canvas,'pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return
    start={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt}
    canvas.setPointerCapture(e.pointerId)
  })
  listen(canvas,'pointermove',e=>{
    if(!start||start.id!==e.pointerId)return
    const width=canvas.getBoundingClientRect().width
    yaw=start.yaw+(e.clientX-start.x)*5.2/width
    tilt=clip(start.tilt+(e.clientY-start.y)*2.18/width,-.11,1.22)
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw(true)})
  })
  for(const event of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,event,stop)
  listen(canvas,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return
    e.preventDefault()
    if(e.key==='Home'){yaw=startAngle(key);tilt=.228}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.31:.31
    else tilt=clip(tilt+(e.key==='ArrowDown'?.144:-.144),-.11,1.225)
    draw()
    if(big)plate?.()
  })
  cleanup(()=>cancelAnimationFrame(frame))
  draw()
  if(big)paintLarge=draw
  else plate=draw
}
function nativePoint(e,canvas,w,h){
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]
}
function island(canvas){
  const sample=()=>isSample(game)
  const g=canvas.getContext('2d')
  let drag=null,frame=0
  const paint=()=>{
    painted=drawGarden(g,game,{demo:sample(),focus:drag?.id??(sample()?examples.find(x=>x.key===key)?.id:focus)})
  }
  paint()
  for(const thumb of $$('canvas[data-backdrop]'))previewScene(thumb,+thumb.dataset.backdrop,game.mood)
  // Redraw live while a finger moves. Each completed gesture is one
  // entry in the project history, regardless of how many ticks it used.
  for(const name of ['itemScale','itemTurn']){
    const slider=$('#'+name),item=focusItem()
    if(!item||!slider)continue
    const size=name==='itemScale',readout=$(size?'#scaleReadout':'#turnReadout')
    slider.setAttribute('aria-valuetext',readout.value)
    listen(slider,'input',()=>{
      if(size){
        item.scale=Number(slider.value)/100
        readout.value=slider.value+'%'
        $('[data-act="adjust:shrink"]').disabled=item.scale<=.4
        $('[data-act="adjust:grow"]').disabled=item.scale>=1.48
      }else{
        item.turn=Number(slider.value)
        readout.value=item.turn*15+'°'
      }
      slider.setAttribute('aria-valuetext',readout.value)
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})
    })
    listen(slider,'change',()=>{paint();touchWork()})
  }
  // Completing a tap before replacing the stage keeps a touch browser from
  // delivering its follow-up click to a newly exposed tab or toolbar button.
  listen(canvas,'click',e=>{
    if(!sample()&&!moveMode)return
    const [x,y]=nativePoint(e,canvas,sceneWidth,sceneHeight)
    if(sample()){
      const hit=hitPiece(painted,x,y)
      const entry=examples.find(i=>i.id===hit)
      if(entry){visit(entry.key);show();revealCard()}
      return
    }
    if(moveMode&&focusItem()&&onLand(x,y)){
      Object.assign(focusItem(),toLand(x,y));moveMode=false;touchWork();show();return
    }
  })
  listen(canvas,'pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||sample()||moveMode)return
    const [x,y]=nativePoint(e,canvas,sceneWidth,sceneHeight)
    const hit=hitPiece(painted,x,y)
    const item=game.items.find(o=>o.id===hit)
    if(!item)return
    drag={x,y,id:hit,startX:item.x,startY:item.y,pointer:e.pointerId}
    canvas.setPointerCapture(e.pointerId);canvas.classList.add('mlhk-grab')
  })
  listen(canvas,'pointermove',e=>{
    if(!drag||e.pointerId!==drag.pointer)return
    const [x,y]=nativePoint(e,canvas,sceneWidth,sceneHeight)
    if(Math.hypot(x-drag.x,y-drag.y)<6&&!drag.moved)return
    drag.moved=true
    const item=game.items.find(i=>i.id===drag.id)
    Object.assign(item,toLand(598+drag.startX*438+x-drag.x,482+drag.startY*179+y-drag.y))
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})
  })
  const stop=e=>{
    if(!drag||e.pointerId!==drag.pointer)return
    const {id,startX,startY}=drag
    drag=null;cancelAnimationFrame(frame);frame=0
    if(e.type==='pointercancel'){
      const item=game.items.find(o=>o.id===id)
      if(item)Object.assign(item,{x:startX,y:startY})
    }
    chooseObject(id);touchWork();show()
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,type,stop)
  listen(canvas,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(e.key))return
    e.preventDefault()
    if(sample()){
      const i=examples.findIndex(x=>x.key===key)
      if(e.key==='Enter'||e.key===' '){revealCard(true);return}
      visit(examples[(i+(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1)+examples.length)%examples.length].key);show()
    }else if(game.items.length){
      if(!focusItem()||e.key==='Enter'||e.key===' '){
        const i=game.items.findIndex(o=>o.id===focus)
        chooseObject(game.items[(i+1)%game.items.length].id);show()
      }else{
        edit(game,focus,e.key.slice(5).toLowerCase());touchWork();paint()
      }
    }
  })
  cleanup(()=>cancelAnimationFrame(frame))
}
function chooseNearby(points){
  if(!points.length)return
  if(points.length===1){visit(points[0].key,true);show();revealCard();return}
  modal(t('選取附近的地點','Choose a nearby place'),`<div class="mlhk-near">${points.map(entry=>{
    const p=byKey.get(entry.key)
    return btn('near:'+p.key,word(p.name)+' · '+word(p.area),owned(game,p.key)?'Check':'MapPin')
  }).join('')}</div>`)
}
let mapPoints=[]
function mountMap(canvas){
  resize(canvas,()=>{mapPoints=drawMap(canvas,active(),view,game.stamps,en())})
  listen(canvas,'click',e=>{
    const [x,y]=nativePoint(e,canvas,1000,675)
    const near=nearPoints(mapPoints,x,y,Math.max(32,22000/canvas.clientWidth))
    if(near.length)chooseNearby(near)
    else if(view.level<levels.length-1){view.level++;show()}
    else toast(t('請選取地圖圓點或使用地點選單。','Choose a dot or use the landmark list.'))
  })
  listen(canvas,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight','-','+','=','Enter'].includes(e.key))return
    e.preventDefault()
    if(e.key==='Enter'){revealCard(true);return}
    if(e.key.startsWith('Arrow'))visit(adjacent(e.key==='ArrowLeft'?-1:1).key,true)
    else view.level=clip(view.level+(e.key==='-'?-1:1),0,levels.length-1)
    show()
  })
  listen($('#sitePicker'),'change',e=>{visit(e.target.value,true);show()})
}
function revealCard(focus=false){
  const target=$('#clueCard')
  if(target&&innerWidth<820)target.scrollIntoView({block:'start',behavior:'instant'})
  if(focus)$('#orbit')?.focus({preventScroll:true})
}
function scrollGarden(){
  if(innerWidth<820)window.scrollTo({top:0,behavior:'instant'})
}
export function mountGarden(k){
  plate=null;paintLarge=null
  filmAction=null
  if(game.bookmark&&k!=='album'){
    const current=game.bookmark
    filmAction=mountFilm(current,game.journal[current],autoStart,collectStamp,()=>{
      game.bookmark=null;redrawAndRemember();revealCard(true)
    },sceneSources)
    autoStart=false
    $('#workspace').dataset.ready='1'
    return
  }
  thumbnails()
  if(k==='garden')island($('#island'))
  if(k==='find')mountMap($('#locator'))
  if(k==='album'){
    listen($('#chapter'),'change',e=>{section=Number(e.target.value);filtered=false;show()})
  }else orbit($('#orbit'))
  listen($('#pieces'),'change',e=>{chooseObject(Number(e.target.value));show()})
  listen($('#featured'),'change',e=>{game.feature=e.target.value||null;touchWork()})
  listen($('#message'),'input',e=>{
    game.message=e.target.value.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,90)
  })
  $('#workspace').dataset.ready='1'
}
function redrawAndRemember(target=page(),top=false){
  show(target,top)
  touchWork()
}
function put(k){
  if(isArt(k)&&!owned(game,k))return
  const placed=isArt(k)?pieceFor(k):null
  if(!placed&&!place(game,k)){
    toast(t('花園已滿。先收起一件擺設，印章仍會保留。','Your island is full. Remove a piece first. Stamps stay in your book.'));return
  }
  chooseObject(placed?.id??game.items.at(-1).id)
  drawer=''
  redrawAndRemember('garden',true)
}
function collectStamp(){
  const gained=earn(game,key)
  game.bookmark=null
  if(!gained){
    redrawAndRemember();toast(t('五題全對，原有印章已保留。','Five correct. Your original stamp is safe.'))
    return
  }
  celebrate=true;drawer=''
  if(place(game,key))focus=game.items.at(-1).id
  else focus=null
  redrawAndRemember('garden',true)
  if(!focus)toast(t('已蓋印。花園已滿，收藏已放進收藏架。','Stamped. The garden is full. Your piece is on the shelf.'))
}
function watch(){
  const trip=begin(game,key)
  if(!trip)return
  if(trip.solved===5){trip.phase='film';trip.at=0;trip.continuous=true}
  autoStart=trip.phase==='film'&&trip.at===0
  drawer='';moveMode=false;celebrate=false
  redrawAndRemember(page(),true)
}
function play(a,arg,rest,button){
  if(filmAction&&!['proof','photoZoom','shotCredit'].includes(a)){filmAction(a,arg);return}
  switch(a){
    case 'watch':watch();break
    case 'spinLeft':case 'spinRight':case 'homeAngle':
      if(a==='homeAngle'){yaw=0;tilt=.177}
      else yaw+=a==='spinLeft'?-Math.PI/6:Math.PI/6
      plate?.()
      if($('#sheet').open)paintLarge?.()
      break
    case 'bigModel':
      modal(placeName(key),`<div class="mlhk-enlarge">${modelMarkup(true)}
        <p>${t('左右拖動旋轉，上下拖動俯視。也可使用方向鍵。','Drag sideways to turn or vertically to tilt. Arrow keys work too.')}</p></div>`,true)
      orbit($('#orbitLarge'),true)
      break
    case 'proof':photoDialog(arg);break
    case 'shotCredit':sceneSources(+arg);break
    case 'photoZoom':{
      const enlarged=$('.mlhk-photopane').classList.toggle('is-wide')
      $('.second-angle')?.classList.toggle('is-wide',enlarged)
      button.setAttribute('aria-pressed',String(enlarged))
      button.innerHTML=icon(enlarged?'ZoomOut':'ZoomIn')+esc(enlarged?t('縮回照片','Fit photo'):t('放大照片','Enlarge'))
      $('.mlhk-photopane')?.focus({preventScroll:true});break
    }
    case 'nextStop':case 'previousStop':
      visit(adjacent(a==='nextStop'?1:-1).key,true);show();break
    case 'plant':case 'put':put(arg);break
    case 'arrange':put(key);break
    case 'arrangeRows':
      if(arrange(game)){
        focus=null;celebrate=false;moveMode=false;drawer=''
        redrawAndRemember('garden',true)
      }
      break
    case 'toClue':{
      if(!owned(game,key)){watch();break}
      if(owned(game,key)){
        const next=nextStop(game,key)
        if(!next){show('album',true);break}
        visit(next);show()
      }
      revealCard(true);break
    }
    case 'unselect':focus=null;moveMode=false;show();break
    case 'moveItem':
      moveMode=!moveMode;show()
      if(moveMode){scrollGarden();$('#island')?.focus({preventScroll:true})}
      break
    case 'adjust':
      if(edit(game,focus,arg)){
        celebrate=false
        if(arg==='remove'){focus=null;moveMode=false;celebrate=false}
        redrawAndRemember()
        if(arg==='remove')toast(t('已收起。可按「復原」放回原位。','Removed. Undo will put it back.'))
      }
      break
    case 'mood':
      game.mood=+arg;redrawAndRemember();break
    case 'scene':
      if(/^[0-3]$/.test(arg)){
        game.scene=+arg
        redrawAndRemember()
        $('[data-act="scene:'+arg+'"]')?.focus({preventScroll:true})
      }
      break
    case 'tray':
      drawer=drawer===arg?'':arg
      if(drawer==='list'&&!focusItem()&&game.items.length)chooseObject(game.items.at(-1).id)
      moveMode=false;show()
      if(drawer)$('#message, .mlhk-drawer')?.scrollIntoView({block:'nearest'})
      break
    case 'nextClue':{
      const first=page()==='album'&&section!==-1?collection[section*6].key:key
      const next=page()==='album'&&!owned(game,first)?first:nextStop(game,key,section)
      if(next){visit(next);show('find',true);revealCard()}
      else show('garden',true)
      break
    }
    case 'discover':visit(arg);show('find',true);revealCard();break
    case 'viewAlbum':section=active().theme;filtered=false;show('album',true);break
    case 'toIsland':show('garden',true);break
    case 'onMap':view=mapView(key,1);show('find',true);break
    case 'near':visit(arg,true);show();revealCard();break
    case 'mapNear':{
      const p=active()
      chooseNearby(collection.filter(o=>o!==p).sort((a,b)=>Math.hypot(a.lon-p.lon,a.lat-p.lat)-Math.hypot(b.lon-p.lon,b.lat-p.lat)).slice(0,7));break
    }
    case 'mapIn':case 'mapOut':case 'mapHome':
      view=mapView(key,a==='mapHome'?0:clip(view.level+(a==='mapIn'?1:-1),0,levels.length-1))
      show();break
    case 'filter':filtered=!filtered;show();break
    case 'theme':section=+arg;filtered=false;show();break
    case 'prevChapter':case 'nextChapter':
      section=(section+(a==='nextChapter'?1:-1)+themes.length)%themes.length
      filtered=false;show();break
    case 'makePostcard':output();break
  }
}
function guide(){
  return {
    intro:t('八位導賞員帶你走訪 48 處香港地標。聽粵語故事或分段閱讀，核對照片及歷史紀錄。每站答對五題，可獲一枚印章和一件收藏。',
      'Eight guides introduce 48 Hong Kong landmarks. Listen in Cantonese or read each scene. Compare photos and records, then solve five questions per site to earn a stamp and miniature.'),
    steps:[
      [t('收集第一件','Your first stamp'),t('按花園的建築或名稱旁的箭頭，拖動模型轉向。按「播放導賞」觀看五段影片，或按「分段閱讀」。小測遇到疑難，可按「重溫片段」找線索。','Choose a building or use the arrows by its name. Turn the model, then select Watch tour or Read scene by scene. In the quiz use Review scene to check the evidence.')],
      [t('查證地點','Check the location'),t('在「地標地圖」選擇地點，放大位置。靠得很近的圓點可從選單分辨。按照片查看原始出處。','Use the map and zoom controls. A list separates nearby dots. Select the photograph for source links.')],
      [t('佈置與帶走','Design and take home'),t('按「換景」選背景。拖動建築，或在「園內物件」選取，用滑桿調整大小和轉向。收起建築仍保留印章。匯出明信片後，在「檔案」另存可重開的作品。','Choose Scenes for a backdrop. Drag a building or find it in Items. Use the Size and Turn sliders. Removed buildings keep their stamps. Export a postcard and save your editable project in Files.')],
    ],
    limit:t('模型是創作，比例和細節經過簡化。花園是自由構圖，地圖為約略位置。印章年份指線索中的事件。導賞聲音由 ElevenLabs 預先合成。活動、相片和錄音可離線使用，外部連結須連線。',
      'Models are stylised. Garden positions are invented and map pins approximate. Dates identify events. ElevenLabs speech was generated in advance. The activity, photos and audio work offline. Source links require a connection.'),
    sources:[
      [t('古物古蹟辦事處 · 法定古蹟','Antiquities and Monuments Office · Declared monuments'),photoSource],
      [t('政府統計處 · 2021 年人口普查地區圖形','Census and Statistics Department · 2021 census boundaries'),mapSource],
      [t('資料一線通使用條款','DATA.GOV.HK terms'),terms],
      [t('1916 年九龍火車站舊照','Kowloon Terminus, 1916'),byKey.get('terminus').photo.page]
    ],
    extra:btn('oldMaps',t('開啟舊活動《這裏曾經是海嗎？》','Old activity · Was This the Sea?'),'History'),
    credit:t('部分位置和底圖資料版權屬香港特別行政區政府及相關資料提供者。每張照片的作者、原頁和獨立授權見「照片與出處」。','Some locations and map data © HKSAR Government and the respective providers. Photo credits lists each image, creator, original page and licence.'),
  }
}
function observation(){
  const clue=cardObservation(active(),en(),owned(game,key))
  return game.journal[key]?.solved===5&&clue.length<=234?clue+' · 5/5':clue
}
function reset(){
  game=fresh();drawer='';filtered=false;section=0;visit('clock')
}
// The original harbour inquiry and the new game share one protected notebook.
// A file containing only map work keeps the original activity shape.
export function withGarden(harbour){
  const initialMaps=JSON.stringify(harbour.save())
  let mapOnly=false,lastMaps=initialMaps,lastGame=JSON.stringify(game),lastView='garden'
  const syncView=(view,legacyOnly=false)=>{
    lastMaps=JSON.stringify(harbour.save());lastGame=JSON.stringify(game)
    lastView=view;mapOnly=legacyOnly
  }
  const gameTabs=()=>[
    ['garden',t('海濱花園','Garden'),'Layers'],
    ['find',t('地標地圖','Map'),'MapPinned'],
    ['album',t('印章簿','Stamps'),'BookMarked'],
  ]
  const save=()=>{
    const legacy=harbour.save()
    const maps=JSON.stringify(legacy),garden=JSON.stringify(game)
    // Merely looking around or switching between editions must not create
    // an undo step or trigger the shared unsaved-work guard.
    if(lastGame!==garden)lastView='garden'
    else if(lastMaps!==maps)lastView=legacy.mode
    lastMaps=maps;lastGame=garden
    if(!started(game)&&(mapOnly||maps!==initialMaps))return legacy
    return {project:'HK-GARDEN',revision:4,garden:game,harbour:legacy,view:lastView}
  }
  const validate=value=>{
    if(value?.project===undefined)return harbour.validate(value)
    if(!sameKeys(value,['project','revision','garden','harbour','view'])||
       value.project!=='HK-GARDEN'||![2,3,4].includes(value.revision)||!['garden',...oldKeys].includes(value.view))return null
    const restored=readGarden(value.garden,value.revision),maps=harbour.validate(value.harbour)
    if(!restored||!maps||value.view!=='garden'&&value.view!==maps.mode)return null
    if(restored.bookmark&&value.view!=='garden')return null
    return {...value,revision:4,garden:restored,harbour:maps}
  }
  return {
    start:'garden',icon:'MapPinned',
    tabs:()=>page()?(inGarden()?gameTabs():harbour.tabs()):[...gameTabs(),...harbour.tabs()],
    render:k=>gardenViews.includes(k)?renderGarden(k):
      `<div class="mlhk-switch">${btn('backGarden',t('返回我的香港小花園','My Little Hong Kong'),'ArrowLeft','mlhk-link')}
      <span>${t('這裏曾經是海嗎？','Was This the Sea?')}</span></div>`+harbour.render(k),
    mount:k=>{
      $('#studio').classList.toggle('isGarden',inGarden())
      if(inGarden())mountGarden(k)
      else harbour.mount(k)
    },
    action:(a,arg,...args)=>{
      if(a==='oldMaps'||a==='backGarden'){
        if($('#sheet').open)dismiss()
        game.bookmark=null
        show(a==='oldMaps'?'map':'garden',true)
      }else if(inGarden())play(a,arg,...args)
      else harbour.action(a,arg,...args)
    },
    before:k=>{game.bookmark=null;if(oldKeys.includes(k))harbour.before(k);else{moveMode=false;drawer=''}},
    help:()=>inGarden()?guide():harbour.help(),
    reading:()=>inGarden()?observation():harbour.reading(),
    output:()=>inGarden()?postcard(game,en(),isSample(game)):harbour.output(),
    outputLabel:()=>inGarden()?t('花園明信片','Garden postcard'):harbour.outputLabel(),
    save,validate,
    load:(value,history)=>{
      const gardenFile=value.project==='HK-GARDEN'
      const old=harbour.load(gardenFile?value.harbour:value)
      const keepKey=key,keepFocus=focus
      reset()
      if(gardenFile){
        game=value.garden
        visit(game.bookmark||(history?keepKey:(game.stamps.at(-1)||Object.keys(game.journal).at(-1)||'clock')))
        if(history&&game.items.some(i=>i.id===keepFocus))focus=keepFocus
        syncView(value.view)
        return value.view
      }
      syncView(old,true)
      return old
    },
    reset:()=>{reset();harbour.reset();syncView('garden')},
  }
}
