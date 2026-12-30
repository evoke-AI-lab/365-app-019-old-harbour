import {$,btn,ib,icon,esc,en,tx,listen,cleanup,touchWork,toast} from '../shared/ui.js'
import {byKey} from './catalogue.js'
import {images} from './images.js'
import {reels} from './reels.js'
import {guideCast,cues} from './media.js'
import {stories} from './stories.js'
import {frameAt,endTime,mark,viewed,nextScene,timeAt,startQuiz,answers,choose,check,proceed,review} from './journey.js'

const t=tx,word=p=>p[+en()]
const asset=file=>process.env.NEXT_PUBLIC_BASE_PATH+'/work/resources/'+file
export const angleFile=k=>asset('angle-'+k+'.jpg')
const pad=n=>String(n).padStart(2,'0')
export const timecode=ms=>Math.floor(ms/60000)+':'+pad(Math.floor(ms/1000)%60)
const soundGlyph=off=>`<svg aria-hidden="true" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z"/>${off?'<path d="m16 9 6 6m-6 0 6-6"/>':'<path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>'}</svg>`
const seenCount=trip=>[0,1,2,3,4].filter(i=>viewed(trip,i)).length
// Resolve only the pictures for the current stop, under the same local
// resources path as the audio in file, standalone and portal modes.
export const shotUrl=shot=>images[shot.file]||asset(shot.file)
const subject=(key,shot)=>word(byKey.get(key).name)+' · '+word(shot.label)
const photoTime=shot=>shot.date.startsWith('≤')?
  t('最遲於 ','By ')+shot.date.slice(2):shot.date
export function guideLine(key){
  const [name,role]=guideCast[key]
  return `<span class="film-host"><strong>${esc(word(name))}</strong><span>${esc(word(role))}</span></span>`
}
export function trailer(key,trip,owned){
  const ongoing=trip&&trip.solved<5
  const play=ongoing?(trip.phase==='quiz'?t('繼續小測','Resume quiz'):t('繼續導賞','Continue tour')):
    owned?t('重溫導賞','Watch again'):t('播放導賞','Watch tour')
  return `<div class="film-invite">${guideLine(key)}
    ${btn('watch',play,'Play','solid film-watch','id="watch"')}
    <span class="film-facts">${t('粵語','Cantonese')} · ${timecode(endTime(key))} · ${trip?.solved?t('答對 ','Correct ')+trip.solved+'/5':t('五題小測','5 questions')}</span>
  </div>`
}

export function filmMarkup(key,trip,fromMap){
  const p=byKey.get(key),caps=t('導賞字幕','Tour captions')
  return `<div class="film">
    <div class="film-bar" ${fromMap?'id="pickLandmark"':''}>
      ${btn('leaveFilm',fromMap?t('返回地圖','Back to map'):t('返回花園','Back to garden'),'ArrowLeft','film-return')}
      <h2><small>${pad(1+p.index)}</small> ${esc(word(p.name))}</h2>
      ${btn('filmSources',t('照片與出處','Photo credits'),'BookOpen','mlhk-link')}
    </div>
    <div class="film-pair">
      <section class="film-left" id="look">
        <div id="theatre" class="film-theatre" aria-label="${t('地標導賞播放器','Landmark tour player')}">
          <div class="film-window" id="${fromMap?'placeView':'gardenView'}" data-act-film="${key}">
            <div id="filmShots" class="film-shot"></div>
            <button class="film-glass" type="button" data-act="transport" aria-label="${t('播放或暫停','Play or pause')}"><span>${icon('Play',26)}</span></button>
            <div id="filmLoupe" hidden tabindex="0" aria-label="${t('放大的照片，可捲動查看','Enlarged photograph, scroll to inspect')}"></div>
            <div class="film-tags"><span id="filmKind"></span><span id="filmNum"></span></div>
          </div>
          <div class="film-caption" role="region" aria-label="${caps}"><span id="filmSubtitle"></span></div>
          <div class="film-controls">
            <input type="range" id="playhead" min="0" step="10" max="${endTime(key)}" value="${trip.at}" aria-label="${t('影片播放位置','Tour position')}">
            <div class="film-buttons">
              ${ib('transport',t('播放','Play'),'Play','film-toggle','id="playSwitch"')}
              ${ib('replay',t('從頭重播','Replay from start'),'RotateCcw')}
              <span id="filmTime"><span id="filmElapsed"></span><span id="filmDuration"> / ${timecode(endTime(key))}</span></span>
              <button type="button" class="square" id="mute" data-act="mute"></button>
              ${btn('speed','1×','','','id="filmRate"')}
              ${ib('theatre',t('全螢幕','Full screen'),'Expand','','id="filmExpand"')}
            </div>
          </div>
          <span id="filmAudioError" hidden>${t('此裝置未能播放聲音。畫面與字幕仍可播放。','Audio is unavailable here. The film and captions will continue.')}</span>
          <audio id="narrator" preload="metadata" src="${asset('voice-'+key+'.mp3')}"></audio>
        </div>
        <div class="film-reel" aria-label="${t('五段導賞','Five scenes')}">
          ${reels[key].map((shot,i)=>`<button type="button" data-act="cue:${i}" class="film-frame" aria-label="${esc(t('重溫第 '+(i+1)+' 段','Review scene '+(i+1))+' · '+word(shot.label))}">
          <img src="${esc(shotUrl(shot))}" decoding="async" alt="" fetchpriority="${i===frameAt(key,trip.at)?'high':'low'}">
          <span>${timecode(timeAt(key,i))}</span><b>${icon('Check',14)}</b></button>`).join('')}
        </div>
      </section>
      <aside class="film-paper" id="claimPlace" aria-live="polite"></aside>
    </div>
    </div>`
}
// A film is a sequence of stills. Each photograph stays in place until
// its spoken cue ends. The manual model viewer lives outside the player.
function showShot(key,shot){
  const photo=new Image()
  photo.alt=subject(key,shot)
  photo.decoding='async'
  const missing=document.createElement('p')
  missing.className='film-missing'
  missing.hidden=true
  missing.textContent=t('未能載入照片。仍可閱讀圖說和字幕。','Photo unavailable. The description and captions are still available.')
  photo.addEventListener('error',()=>{
    photo.hidden=true
    missing.hidden=false
  },{once:true})
  photo.src=shotUrl(shot)
  const caption=document.createElement('figcaption')
  caption.textContent=photoTime(shot)+' · '+word(shot.label)
  const figure=document.createElement('figure')
  figure.className='film-print'
  const matte=document.createElement('div')
  matte.className='film-photo'
  matte.append(photo,missing)
  figure.append(matte,caption)
  $('#filmShots').replaceChildren(figure)
}
function questions(key,trip){
  const head=`<div class="film-byline">${guideLine(key)}<small>${t('粵語導賞','Cantonese audio')}</small></div>`
  const story=stories[key]
  if(trip.phase!=='quiz'){
    const done=nextScene(trip)<0
    const read=trip.phase==='read',i=frameAt(key,trip.at)
    const action=trip.solved===5?t('再做五題','Try again'):trip.solved||trip.pick!==-1?t('繼續小測','Resume quiz'):t('開始五題小測','Start 5 questions')
    return head+`<div class="film-heading"><h3>${read?t('分段閱讀','Read the story'):t('導賞手記','Tour notebook')}</h3><b>${seenCount(trip)} / 5</b></div>
      <div class="film-meter">${[0,1,2,3,4].map(k=>`<i class="${viewed(trip,k)?'done':''}"></i>`).join('')}</div>
      ${read?`<div class="film-reading"><b>${t('第 '+(i+1)+' 段','Scene '+(i+1))}</b><p>${esc(word(story.scenes[i]))}</p></div>`:
        `<p>${done?t('五段線索齊備。每題都可返回相應片段核對。','All five clues are here. You can revisit any scene during the quiz.'):
          t('看完五段導賞，或逐段閱讀，再答對五題收集印章。','Watch or read the five scenes. Solve all five questions for your stamp.')}</p>`}
      ${done&&!read?btn('quizBegin',action,'ListChecks','solid'):
        read?btn('readNext',done&&i===4?action:t('已讀，下一段','Read · Next'),'Check','solid'):
        btn('filmRead',t('分段閱讀','Read scene by scene'),'BookOpen','film-read')}
      ${read?btn('filmContinue',t('返回影片','Back to film'),'Play','mlhk-link'):''}
      ${!done&&!read?btn('resumeNeeded',t('尋找未看的片段','Find an unseen scene'),'ScanSearch','mlhk-link'):''}
      ${done&&read&&i<4?btn('quizBegin',action,'ListChecks'):''}
      <details class="film-script"><summary>${t('完整字幕','Full transcript')}</summary>
        ${story.scenes.map((line,n)=>`<button data-act="cue:${n}" type="button"><b>${timecode(timeAt(key,n))}</b><span>${esc(word(line))}</span></button>`).join('')}
      </details>`
  }
  const index=trip.solved,question=story.quiz[index],reply=trip.reply,correct=reply==='right'
  return `<div class="film-heading">
    <h3>${t('地標小測','Landmark quiz')} <b>${index+1} / 5</b></h3>
    ${btn('quizRead',t('重溫片段','Review scene'),'RotateCcw','mlhk-link')}</div>
    <div class="film-meter">${[0,1,2,3,4].map((q)=>`<i class="${q<index||q===index&&correct?'done':q===index?'now':''}"></i>`).join('')}</div>
    <h3 class="film-prompt" tabindex="-1">${esc(word(question.prompt))}</h3>
    <div class="film-choices">${answers(key,trip).map((option,i)=>
      `<button type="button" data-act="pick:${i}" aria-pressed="${i===trip.pick}" class="${reply&&i===trip.pick?'is-'+reply:''}" ${reply?'disabled':''}>
        <b>${reply&&i===trip.pick?icon(correct?'Check':'X',18):'ABC'[i]}</b><span>${esc(word(question.options[option]))}</span></button>`).join('')}</div>
    ${reply?`<section class="film-reply ${correct?'is-right':'is-retry'}" tabindex="-1">
      <strong>${correct?t('答對了','Correct'):t('再找一次證據','Check the evidence')} · ${t('第 '+(question.scene+1)+' 段','Scene '+(question.scene+1))}</strong>
      <p>${esc(word(story.scenes[question.scene]))}</p>
      </section>
      ${btn('continueQuiz',correct?(index===4?t('完成及蓋印','Finish and stamp'):t('下一題','Next question')):t('讀過線索，再試一次','Read the clue · Retry'),correct?'Check':'RefreshCw','solid')}`:
      btn('checkQuiz',t('確認答案','Check answer'),'Check','solid',trip.pick<0?'disabled':'')}
      ${btn('filmRead',t('翻閱導賞','Read the story'),'BookOpen','mlhk-link')}
  `
}


let muted=false,rate=1
export function mountFilm(key,trip,autoplay,finish,leave,sources){
  const track=$('#narrator'),head=$('#playhead'),paper=$('#claimPlace'),theatre=$('#theatre'),loupe=$('#filmLoupe')
  const film=stories[key],frames=Array.from(document.querySelectorAll('.film-frame'))
  const time=$('#filmElapsed'),sub=$('#filmSubtitle'),seekLabel=$('#playSwitch'),volume=$('#mute')
  const total=endTime(key),timing=cues[key]
  let at=trip.at,alive=true,playing=false,silent=false,pos=0,started=0,scene=-1,slot=-1
  let timer=0,eligible=-1,full=false,resumeDrag=false,round=0,stopAfter=-1
  const paintPaper=()=>{
    const open=paper.querySelector('details')?.open
    paper.innerHTML=questions(key,trip)
    if(open&&paper.querySelector('details'))paper.querySelector('details').open=true
  }
  const focusOn=(selector,scroll=true)=>{
    const el=paper.querySelector(selector)
    el?.focus({preventScroll:true})
    if(scroll&&innerWidth<820)el?.scrollIntoView({block:'nearest'})
  }
  const save=()=>{
    if(!alive)return
    trip.at=Math.min(total,Math.max(0,Math.round(at)))
    trip.continuous=eligible===frameAt(key,trip.at)
    touchWork()
  }
  const refresh=()=>{
    seekLabel.innerHTML=icon(playing?'Pause':'Play')
    const text=playing?t('暫停','Pause'):t('播放','Play')
    seekLabel.setAttribute('aria-label',text);seekLabel.title=text
    theatre.classList.toggle('playing',playing)
    volume.innerHTML=soundGlyph(muted)
    const audioLabel=muted?t('開啟聲音','Unmute'):t('靜音','Mute')
    volume.setAttribute('aria-label',audioLabel);volume.title=audioLabel
    volume.setAttribute('aria-pressed',String(muted))
    $('#filmRate').textContent=rate+'×'
    $('#filmRate').setAttribute('aria-label',t('調整播放速度，目前 ','Playback speed, now ')+rate+'×')
    track.muted=muted
    track.playbackRate=rate
    $('#filmAudioError').hidden=!silent
    theatre.classList.toggle('film-full',full)
    $('#filmExpand').setAttribute('aria-label',full?t('離開全螢幕','Exit full screen'):t('全螢幕','Full screen'))
    $('#filmExpand').setAttribute('aria-pressed',String(full))
  }
  const warmed=new Set()
  const prime=i=>{
    const image=frames[i]?.querySelector('img')
    if(!image||!image.decode||warmed.has(i))return
    warmed.add(i)
    // Decode at most once per image. Navigation never waits for a
    // neighbouring shot, and a failed decode cannot stop the narration.
    image.decode().catch(()=>{})
  }
  function render(force=false){
    const i=frameAt(key,at)
    head.value=String(at)
    const elapsed=timecode(at)
    if(time.textContent!==elapsed){
      time.textContent=elapsed
      head.setAttribute('aria-valuetext',elapsed+' / '+timecode(total))
    }
    if(i!==slot||force){
      if(i!==slot){
        loupe.hidden=true
        loupe.replaceChildren()
        showShot(key,reels[key][i])
        prime(i+1);prime(i-1)
        sub.textContent=word(film.scenes[i])
        $('#filmNum').textContent=(i+1)+' / 5'
        slot=i
      }
      $('#filmKind').innerHTML=ib('magnify',loupe.hidden?t('放大照片','Enlarge photo'):t('縮回照片','Fit photo'),
        loupe.hidden?'ZoomIn':'ZoomOut','','aria-pressed="'+!loupe.hidden+'"')
      for(let j=0;j<5;j++){
        frames[j].classList.toggle('seen',viewed(trip,j))
        frames[j].setAttribute('aria-current',String(i===j))
      }
    }
    scene=i
  }
  function observed(index){
    if(viewed(trip,index))return
    mark(trip,index)
    frames[index].classList.add('seen')
    if(trip.phase!=='quiz')paintPaper()
    save()
  }
  function halt(commit=true){
    if(!alive)return
    if(playing){
      // Keep the exact playhead when pausing between two native updates.
      const now=silent?pos+(performance.now()-started)*rate:track.currentTime*1000
      if(now>at&&frameAt(key,now)===scene)at=Math.min(total,now)
    }
    round++;playing=false;clearTimeout(timer);track.pause()
    refresh();render(true)
    if(commit)save()
  }
  function seek(milliseconds){
    loupe.hidden=true
    stopAfter=-1
    at=Math.max(0,Math.min(total,Math.round(milliseconds)))
    eligible=at<=timeAt(key,frameAt(key,at))+150?frameAt(key,at):-1
    try{track.currentTime=at/1000}catch{}
    pos=at;started=performance.now()
    render(true)
  }
  function ended(){
    if(!alive||!playing)return
    if(stopAfter===4){
      playing=false;seek(timeAt(key,4));halt()
      if(!full&&innerWidth<820)paper.scrollIntoView({block:'nearest'})
      return
    }
    at=total
    stopAfter=-1
    if(eligible===4)observed(4)
    halt()
    if(!full&&innerWidth<820&&trip.phase!=='quiz'&&nextScene(trip)<0)paper.scrollIntoView({block:'nearest'})
  }
  // A single deadline at the next cue supplements the media element's
  // timeupdate event. A muted or unavailable recording still has a bounded
  // clock. No clock runs in read mode, while paused, or outside this page.
  function schedule(){
    clearTimeout(timer)
    if(!alive||!playing)return
    const due=(timing[scene+1]-at)/rate
    timer=setTimeout(tick,Math.max(50,Math.min(silent?250:1500,Math.ceil(due)+3)))
  }
  function tick(){
    if(!alive||!playing)return
    const before=frameAt(key,at)
    const ms=silent?pos+(performance.now()-started)*rate:track.currentTime*1000
    at=Math.min(total,Math.max(0,ms))
    const i=frameAt(key,at)
    if(i!==before){
      if(stopAfter===before){
        playing=false;seek(timeAt(key,before))
        halt()
        if(!full&&innerWidth<820)paper.scrollIntoView({block:'nearest'})
        return
      }
      const complete=eligible===before&&i===before+1
      eligible=i===before+1?i:-1
      if(complete)observed(before)
    }
    if(at>=total||(!silent&&track.ended)){ended();return}
    render();schedule()
  }
  function fallback(){
    if(!alive||!playing||silent)return
    track.pause();silent=true;pos=at;started=performance.now()
    refresh();schedule()
  }
  function run(){
    if(!alive)return
    if(!loupe.hidden){loupe.hidden=true;render(true)}
    if(at>=total-20)seek(0)
    if(trip.phase==='read'){trip.phase='film';paintPaper()}
    if(playing)return
    playing=true
    const token=++round
    pos=at;started=performance.now()
    if(at<=timeAt(key,frameAt(key,at))+150)eligible=frameAt(key,at)
    refresh()
    if(!silent){
      try{
        if(Math.abs(track.currentTime*1000-at)>80)track.currentTime=at/1000
        track.play().catch(()=>{if(round===token)fallback()})
      }catch{fallback()}
    }
    schedule()
  }
  function jump(i,play=false){
    halt(false);seek(timeAt(key,i));save()
    if(trip.phase==='read')paintPaper()
    if(play)run()
    if(innerWidth<820&&!full)theatre.scrollIntoView({block:'nearest'})
  }
  const openQuiz=()=>{
    if(trip.solved===5)review(trip)
    if(!startQuiz(trip))return
    halt();paintPaper()
    focusOn('.film-prompt')
    if(innerWidth<820)paper.scrollIntoView({block:'start'})
  }
  function exitScreen(){
    full=false
    if(document.fullscreenElement===theatre)document.exitFullscreen()?.catch(()=>{})
    refresh()
  }
  const act=(a,arg)=>{
    if(!alive)return
    switch(a){
      case 'transport':if(playing)halt();else run();break
      case 'magnify':{
        halt(false)
        loupe.hidden=!loupe.hidden
        if(!loupe.hidden&&$('#filmShots img').hidden){
          loupe.hidden=true
          toast(t('未能放大照片，請閱讀圖說。','Photo unavailable. See the description.'))
        }
        if(!loupe.hidden){
          loupe.replaceChildren($('#filmShots img').cloneNode(false))
          loupe.scrollLeft=(loupe.scrollWidth-loupe.clientWidth)/2
          loupe.scrollTop=(loupe.scrollHeight-loupe.clientHeight)/2
          loupe.focus({preventScroll:true})
        }
        render(true);save();break
      }
      case 'replay':jump(0,true);break
      case 'speed':{
        const resume=playing;halt(false)
        rate=rate===1?1.25:rate===1.25?1.5:rate===1.5?.75:1
        refresh();if(resume)run();break
      }
      case 'theatre':
        if(full)exitScreen()
        else{
          full=true;refresh()
          // Where native fullscreen is unavailable, keep the in-page cinema.
          try{theatre.requestFullscreen?.().catch(()=>{})}catch{}
        }
        break
      case 'mute':muted=!muted;refresh();break
      case 'cue':
        if(/^[0-4]$/.test(arg))jump(Number(arg),trip.phase!=='read')
        break
      case 'filmRead':{
        halt(false);trip.phase='read'
        let i=trip.seen===31?0:nextScene(trip)
        if(trip.solved<5&&trip.seen===31&&(trip.pick>=0||trip.solved))i=film.quiz[trip.solved].scene
        seek(timeAt(key,i));save();paintPaper();focusOn('[data-act="readNext"]')
        break
      }
      case 'filmContinue':trip.phase='film';paintPaper();save();run();break
      case 'readNext':{
        if(trip.phase!=='read')break
        const readOnce=trip.seen===31
        mark(trip,scene)
        const next=nextScene(trip)
        if(next<0&&(scene===4||!readOnce)){openQuiz();break}
        const i=next<0?scene+1:next
        seek(timeAt(key,i));save();paintPaper()
        focusOn('[data-act="readNext"]')
        break
      }
      case 'resumeNeeded':if(nextScene(trip)>=0)jump(nextScene(trip),true);break
      case 'quizBegin':openQuiz();break
      case 'quizRead':
        if(trip.solved<5){
          const proof=film.quiz[trip.solved].scene
          jump(proof,true)
          stopAfter=proof
        }
        break
      case 'pick':
        if(choose(trip,+arg)){
          halt(false);paintPaper();save();focusOn('[data-act="pick:'+arg+'"]',false)
        }
        break
      case 'checkQuiz':
        if(check(key,trip)){
          halt(false)
          const proof=film.quiz[trip.solved].scene
          seek(timeAt(key,proof))
          paintPaper();save();focusOn('.film-reply')
        }
        break
      case 'continueQuiz':
        if(proceed(trip)){
          halt(false)
          if(trip.solved===5){finish();return}
          paintPaper();save();focusOn('.film-prompt')
        }
        break
      case 'leaveFilm':halt();leave();break
      case 'filmSources':halt();sources(scene);break
    }
  }
  listen(head,'input',()=>{
    if(playing){resumeDrag=true;halt(false)}
    seek(+head.value)
    if(trip.phase==='read')paintPaper()
  })
  listen(head,'change',()=>{save();if(resumeDrag){resumeDrag=false;run()}})
  listen(track,'timeupdate',()=>{
    // A queued native update can arrive after pause, seek or a switch
    // to silent playback. Only sample the active, settled media clock.
    if(playing&&!silent&&!track.seeking)tick()
  })
  listen(track,'ended',()=>{if(!silent)ended()})
  listen(track,'error',fallback)
  listen(track,'loadedmetadata',()=>{
    if(alive&&at&&Math.abs(track.currentTime*1000-at)>250)track.currentTime=at/1000
  })
  listen(document,'visibilitychange',()=>{if(document.hidden&&playing)halt()})
  listen(document,'fullscreenchange',()=>{
    if(document.fullscreenElement!==theatre&&full){full=false;refresh()}
  })
  listen(document,'keydown',e=>{
    if(e.key==='Escape'&&!loupe.hidden){e.preventDefault();act('magnify');return}
    if(e.key==='Escape'&&full){e.preventDefault();exitScreen()}
    if(e.target===head||e.target.closest('input,textarea,button,select,dialog,summary')||e.ctrlKey||e.altKey||e.metaKey)return
    if(e.key===' '&&theatre.contains(e.target)){e.preventDefault();act('transport')}
  })
  // Pause before the shared project's save, load, export or language action.
  // A pending playback must never invalidate a download confirmation.
  listen(document,'click',e=>{
    if(!playing)return
    if(e.composedPath().some(el=>el?.matches?.('dd365-bar,dd365-desk,[data-kit],.subTools,.investigate,.nativeActions')))halt()
  },{capture:true})
  listen(window,'pagehide',()=>{if(playing)halt()})
  cleanup(()=>{
    alive=false;round++;clearTimeout(timer)
    track.pause();track.removeAttribute('src');track.load()
    if(document.fullscreenElement===theatre)document.exitFullscreen()?.catch(()=>{})
  })
  refresh();seek(at)
  // A learner who saved halfway through a scene can finish it. A seek
  // halfway into that scene remains a seek after closing and reopening.
  if(trip.continuous)eligible=frameAt(key,at)
  paintPaper()
  if(autoplay&&trip.phase==='film')run()
  return act
}

