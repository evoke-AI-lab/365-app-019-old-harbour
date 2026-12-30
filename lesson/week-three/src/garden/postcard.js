import { byKey } from './catalogue.js'
import { isArt } from './garden.js'
import { drawGarden, surface, roundBox, ellipse } from './harbour-scene.js'
import { printSeal } from './seal.js'

const font=(g,size,weight=580)=>{g.font=weight+' '+size+'px -apple-system, "PingFang TC", system-ui, sans-serif'}
function wrap(g,text,width){
  const chunks=text.match(/(?:[A-Za-z0-9’'–.-]+|.)[，。！？、）」；：,.!?]*\s*/gu)||[]
  const rows=[]
  let line=''
  for(const token of chunks){
    if(line&&g.measureText(line+token).width>width){
      rows.push(line.trim());line=''
    }
    if(g.measureText(token).width>width){
      for(const letter of token){
        if(g.measureText(line+letter).width>width){rows.push(line);line=''}
        line+=letter
      }
    }else line+=token
  }
  if(line)rows.push(line.trim())
  return rows
}
function lines(g,text,x,y,width,leading,maxLines){
  const rows=wrap(g,text,width)
  for(const [n,row] of rows.slice(0,maxLines).entries()){
    g.fillText(row+(n+1===maxLines&&rows.length>maxLines?'…':''),x,y+n*leading,width)
  }
  return y+leading*Math.min(rows.length,maxLines)
}
function story(g,place,english,y){
  const texts=[place.clue[+english],place.why[+english]]
  let rows,leading
  for(let size=25;size>=17;size--){
    font(g,size,520);leading=Math.round(size*1.33)
    rows=texts.map(s=>wrap(g,s,351))
    if(y+(rows[0].length+rows[1].length-1)*leading+19<=969)break
  }
  for(const [i,part] of rows.entries()){
    g.fillStyle=i?'#15565c':'#334f4a'
    for(const line of part){g.fillText(line,1413,y,351);y+=leading}
    y+=16
  }
}
function stamp(g,key,en){
  g.save();g.translate(1581,233);g.rotate(.094)
  roundBox(g,-145,-151,290,302,7,'#f6d8ba','#be6547',3)
  for(const sign of [-1,1])for(let i=-6;i<=6;i++){
    ellipse(g,sign*145,i*22,6.1,6.1,'#fff7e8')
    ellipse(g,i*21,sign*151,6.1,6.1,'#fff7e8')
  }
  printSeal(g,key,en,0,0,263,true)
  g.restore()
}
export function postcard(game,en,demo){
  const [canvas,g]=surface(1840,1270)
  const [island,scene]=surface(1608,1072)
  drawGarden(scene,game,{demo,quiet:true,full:true})
  const t=(zh,eng)=>en?eng:zh
  const objects=game.items.filter(i=>isArt(i.key)),placed=objects.map(p=>p.key)
  const feature=game.feature||placed.at(-1)||game.stamps.at(-1)||(demo?'clock':null)
  g.fillStyle='#fff7e8';g.fillRect(0,0,1840,1270)
  roundBox(g,22,22,1796,1226,23,null,'#286465',3)
  g.fillStyle='#15565c';font(g,56,770)
  g.fillText(t('我的香港小花園','My Little Hong Kong'),75,115)
  font(g,28,570);g.fillStyle='#ad4c32'
  g.fillText(demo?t('示範花園','SAMPLE GARDEN'):t('海濱明信片','HARBOUR POSTCARD'),77,159)
  g.textAlign='right';font(g,25,670);g.fillStyle='#226069'
  g.fillText(t('印章','STAMPS')+'   '+game.stamps.length+' / 48',1317,134)
  g.textAlign='left'
  g.save()
  g.beginPath();g.roundRect(70,192,1254,836,23);g.clip()
  g.drawImage(island,70,192,1254,836)
  g.restore()
  g.strokeStyle='#b2a988';g.lineWidth=2;g.setLineDash([12,10])
  g.beginPath();g.moveTo(1362,74);g.lineTo(1362,1192);g.stroke();g.setLineDash([])
  const hint=t('我把香港的故事，放進了這座小花園。','A little garden of Hong Kong stories.')
  font(g,32,585);g.fillStyle='#234b46'
  lines(g,game.message||hint,80,1098,1220,43,3)
  if(feature){
    const place=byKey.get(feature)
    stamp(g,feature,en)
    font(g,24,670);g.fillStyle='#ae4a33'
    g.fillText(demo?t('示例地標','Sample landmark'):t('收藏故事','A collected story'),1413,463)
    font(g,33,760);g.fillStyle='#184e55'
    const afterName=lines(g,place.name[en?1:0],1413,521,350,40,3)
    story(g,place,en,afterName+24)
    font(g,22,650);g.fillStyle='#336566'
    lines(g,place.area[en?1:0],1413,1014,340,31,2)
    g.fillText(place.lat.toFixed(4)+'° N    '+place.lon.toFixed(4)+'° E',1413,1081,350)
  }else{
    font(g,42,770)
    lines(g,t('維港花園','A harbour garden'),1413,297,341,58,3)
  }
  font(g,21,540);g.fillStyle='#59644e'
  lines(g,t('自由構圖 · 模型及位置經過簡化','Creative layout · Models and positions simplified'),1413,1147,350,28,2)
  if(feature&&byKey.get(feature).gallery){
    font(g,17,540)
    g.fillText(t('位置資料 © 香港特區政府及資料提供者','Location © HKSAR Government and providers'),1413,1210,350)
  }
  return canvas
}
