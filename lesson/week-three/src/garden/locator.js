import { coast } from './coast.js'
import { collection } from './catalogue.js'
import { ellipse,roundBox,wash } from './harbour-scene.js'
import { clip } from './garden.js'

export const levels=[.714,.292,.098,.037,.012]
export function mapView(key,level){
  if(level===0)return {lon:114.132,lat:22.348,level}
  const place=collection.find(d=>d.key===key)
  return {lon:place.lon,lat:place.lat,level}
}
export function drawMap(canvas,place,view,stamps,en){
  const g=canvas.getContext('2d'),w=1000,h=675
  const factor=clip(572/Math.max(1,canvas.clientWidth),1,1.73)
  const dx=w/levels[view.level],dy=dx/Math.cos(22.3*Math.PI/180)
  const project=(lon,lat)=>[w*.5+(lon-view.lon)*dx,h*.5-(lat-view.lat)*dy]
  g.save();g.scale(canvas.width/w,canvas.height/h)
  g.fillStyle=wash(g,0,h,['#c8edf2','#97dfeb','#74c8e5']);g.fillRect(0,0,w,h)
  g.lineWidth=1.5;g.strokeStyle='#ffffff43'
  for(let i=0;i<17;i++){
    g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()
  }
  const body=new Path2D()
  for(const ring of coast){
    for(let j=0;j<ring.length;j+=2){
      const [x,y]=project(114+ring[j]*.00001,22+ring[j+1]*.00001)
      if(!j)body.moveTo(x,y);else body.lineTo(x,y)
    }
    body.closePath()
  }
  g.save()
  g.translate(0,7);g.strokeStyle='#4a9b9f';g.lineWidth=4;g.stroke(body);g.fillStyle='#4a9b9f';g.fill(body)
  g.restore()
  g.fillStyle=wash(g,0,h,['#c1dca6','#aed791','#9ac77c']);g.strokeStyle='#f5ecbf';g.lineWidth=3.4
  g.stroke(body);g.fill(body)
  g.textAlign='center';g.textBaseline='middle'
  for(const [lon,lat,label,english] of [
    [114.128,22.459,'新界','New Territories'],[113.96,22.249,'大嶼山','Lantau'],
    [114.187,22.354,'九龍','Kowloon'],[114.192,22.244,'香港島','Hong Kong Island'],
    [114.196,22.2957,'維多利亞港','Victoria Harbour']
  ]){
    const [x,y]=project(lon,lat)
    const text=en?english:label
    g.font='bold '+Math.round((view.level?24:22)*factor)+'px system-ui'
    if(x-g.measureText(text).width/2<5||x+g.measureText(text).width/2>w-5||y<25||y>h-32)continue
    if(label==='維多利亞港'&&!view.level)continue
    g.lineWidth=5;g.strokeStyle='#eef5d6b3';g.strokeText(text,x,y)
    g.fillStyle='#356658';g.fillText(text,x,y)
  }
  const points=[]
  for(const item of collection){
    const [x,y]=project(item.lon,item.lat)
    if(x<0||x>w||y<0||y>h)continue
    points.push({x,y,key:item.key})
    if(item===place)continue
    ellipse(g,x,y+2,12,12,'#18494d49')
    ellipse(g,x,y,11,11,'#fffff9')
    ellipse(g,x,y,8,8,stamps.includes(item.key)?'#eb932d':'#147683')
    if(view.level>2&&factor<1.23) {
      g.font='700 19px system-ui';g.fillStyle='#185755';g.textAlign='left'
      const title=item.name[en?1:0]
      if(g.measureText(title).width+x+18<w)g.fillText(title,x+16,y)
      g.textAlign='center'
    }
  }
  const [x,y]=project(place.lon,place.lat)
  ellipse(g,x,y,24,11,'#12393c4f')
  g.fillStyle='#d84931';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-13,y-21,x-29,y-29,x-29,y-51)
  g.arc(x,y-51,29,Math.PI,2*Math.PI);g.bezierCurveTo(x+29,y-29,x+13,y-21,x,y)
  g.strokeStyle='#fff4da';g.lineWidth=6;g.stroke();g.fill()
  ellipse(g,x,y-51,12,12,'#fff5d8')
  g.font='750 '+Math.round(25*factor)+'px system-ui'
  const label=place.name[en?1:0]
  const width=minWidth(g.measureText(label).width+38,w-38)
  const box=Math.round(34+factor*18)
  const left=clip(x-width/2,12,w-width-12),top=y<box+97?y+22:y-box-96
  roundBox(g,left,top,width,box,15,'#fffaf0','#bc5d38',2)
  g.fillStyle='#743923';g.fillText(label,left+width/2,top+box/2,width-22)
  roundBox(g,18,17,57,89,19,'#fff9e9e0')
  g.fillStyle='#17584f';g.font='800 '+Math.round(23*factor)+'px system-ui';g.fillText(en?'N':'北',46,39)
  g.beginPath();g.moveTo(46,58);g.lineTo(61,91);g.lineTo(46,83);g.lineTo(31,91);g.closePath();g.fill()
  const km=[10,5,2,.5,.2][view.level],bar=km*dy/111.2
  roundBox(g,19,h-80,bar+45,61,11,'#fffcf0de')
  g.fillStyle='#185851';g.font='700 '+Math.round(19*factor)+'px system-ui'
  g.fillText(km>=1?km+(en?' km':' 公里'):(km*1000)+(en?' m':' 米'),40+bar/2,h-56,bar+31)
  g.fillRect(40,h-35,bar,4)
  g.restore()
  return points
}
const minWidth=(length,w)=>Math.min(w,length)
export function nearPoints(points,x,y,radius){
  return points.map(p=>({...p,distance:Math.hypot(p.x-x,p.y-y)}))
    .filter(p=>p.distance<radius).sort((a,b)=>a.distance-b.distance)
}
