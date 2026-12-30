// A small relief print drawn from each landmark's actual three-dimensional
// relief. Paper, ink, cast shadows and cut lines come from the lesson artwork.
import { byKey, startAngle, eventLabel } from './catalogue.js'
import { portrait } from './ceramic.js'
import { surface, ellipse, roundBox, randomize } from './harbour-scene.js'

const inks=['#b04026','#805386','#086961','#8c4b23','#28608a','#6c5432','#245486','#9f3b56']
function engrave(frame,ink,seed){
  const {left,top,w,h,size,pixels}=frame
  const [layer,g]=surface(w,h)
  const mark=g.createImageData(w,h),d=mark.data
  const colour=[1,3,5].map(n=>parseInt(ink.slice(n,n+2),16))
  const tone=i=>.28*pixels[i]+.60*pixels[i+1]+.12*pixels[i+2]
  const rnd=randomize(19+seed*13)
  for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
    const i=4*((y+top)*size+x+left)
    if(!pixels[i+3])continue
    const shade=tone(i)
    const rim=!pixels[i-1]||!pixels[i+7]||!pixels[i-size*4+3]||!pixels[i+size*4+3]
    const cut=Math.max(Math.abs(tone(i-4)-shade),Math.abs(tone(i-size*4)-shade))
    const inked=rim||cut>45?1:shade<75?.93:shade<125?.79:shade<172?.59:shade<218?.32:.12
    d[j]=colour[0];d[j+1]=colour[1];d[j+2]=colour[2]
    d[j+3]=Math.round(inked*(rnd()<.019?51:235+rnd()*20))
  }
  g.putImageData(mark,0,0)
  return layer
}
export function printSeal(g,key,english,x,y,size,large=false){
  const p=byKey.get(key),ink=inks[p.theme]
  const frame=portrait(key,startAngle(key),.229,large?420:232)
  const layer=engrave(frame,ink,p.index)
  g.save()
  g.translate(x,y);g.scale(size/300,size/300)
  g.lineJoin='round';g.lineCap='round'
  roundBox(g,-141,-143,282,286,36,'#fff9e7',ink,7)
  roundBox(g,-131,-133,262,266,29,null,ink,2.3)
  g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle'
  g.font='800 21px system-ui'
  g.fillText(english?'HONG KONG':'香　港',0,-112,149)
  for(const sign of [-1,1]){
    for(let i=0;i<3;i++)ellipse(g,sign*(86+i*10),-113,i===1?4:2.2,i===1?4:2.2,ink)
    g.beginPath();g.moveTo(sign*69,106);g.lineTo(sign*111,106);g.strokeStyle=ink;g.lineWidth=3;g.stroke()
  }
  const scale=Math.min(233/frame.w,171/frame.h)
  g.drawImage(layer,-frame.w*scale/2,-8-frame.h*scale/2,frame.w*scale,frame.h*scale)
  g.font='850 37px -apple-system, "PingFang TC", system-ui, sans-serif'
  g.fillText(eventLabel(p,english),0,107,125)
  g.restore()
}
