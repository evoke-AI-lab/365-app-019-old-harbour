// Small CPU triangle renderer. A depth pass keeps arches and gaps correct from
// either side. A separate light-space z buffer makes the eaves cast shadows.
import { buildToy } from './models.js'
const { min, max, floor, ceil, sin, cos, round }=Math
const models=new Map(), frames=new Map()
let pixelCount=0
function model(key){
  let mesh=models.get(key)
  if(!mesh){
    mesh=buildToy(key)
    if(models.size>=4) models.delete(models.keys().next().value)
    models.set(key,mesh)
  }
  return mesh
}
function raster(faces,verts,size,depth,pixels){
  const N=size-1, s=pixels?6:3
  depth.fill(-Infinity)
  for(let f=0;f<faces.length;f+=3){
    const a=faces[f]*s, b=faces[f+1]*s, c=faces[f+2]*s
    const x=verts[a],y=verts[a+1],z=verts[a+2]
    const bx=verts[b],by=verts[b+1],cx=verts[c],cy=verts[c+1]
    const x0=max(0,ceil(min(x,bx,cx))),x1=min(N,floor(max(x,bx,cx)))
    const y0=max(0,ceil(min(y,by,cy))),y1=min(N,floor(max(y,by,cy)))
    if(x1<x0||y1<y0)continue
    const area=(bx-x)*(cy-y)-(by-y)*(cx-x)
    if(area>-.00001&&area<.00001)continue
    const du=(cy-y)/area, dv=(y-by)/area, eu=(x-cx)/area, ev=(bx-x)/area
    const dzb=verts[b+2]-z, dzc=verts[c+2]-z
    for(let j=y0;j<=y1;j++){
      let u=(x0-x)*du+(j-y)*eu, v=(x0-x)*dv+(j-y)*ev
      for(let i=x0, k=j*size+x0;i<=x1;i++,k++,u+=du,v+=dv){
        if(u<-.00006||v<-.00006||u+v>1.00006)continue
        const d=z+dzb*u+dzc*v
        if(depth[k]>=d) continue
        depth[k]=d
        if(pixels){
          const t=k*4,w=1-u-v
          pixels[t]=verts[a+3]*w+verts[b+3]*u+verts[c+3]*v
          pixels[t+1]=verts[a+4]*w+verts[b+4]*u+verts[c+4]*v
          pixels[t+2]=verts[a+5]*w+verts[b+5]*u+verts[c+5]*v
          pixels[t+3]=255
        }
      }
    }
  }
}
// The camera looks down on a model. +y on the panel points downwards.
// The sunlight comes from above the left shoulder, toward the front.
const lx=-.518,ly=-.731,lz=.444
const ux=.651,uz=.759, vx=.555,vy=-.683,vz=-.476
function shade(pixels,depth,N,light,D,quick){
  const half=N/2, ratio=D/N, bias=D*.008
  const d=max(1,round(.008*N)), e=2*d, b=3*d
  const taps=[d,-d,N*d,-N*d,e*(N+1),e*(1-N),e*(N-1),-e*(1+N),b,-b,b*N,-b*N]
  for(let j=0,k=0;j<N;j++) for(let i=0;i<N;i++,k++){
    const z=depth[k]
    if(z===-Infinity)continue
    const x=i-half,y=j-half
    let shadow=0,ao=0
    if(!quick){
      const a=round(D/2+ratio*(ux*x+uz*z)), b=round(D/2+ratio*(vx*x+vy*y+vz*z))
      const plane=(lx*x+ly*y+lz*z)*ratio + bias
      const w=b*D+a
      for(let dy=-D;dy<=D;dy+=D)for(let dx=-1;dx<=1;dx++)
        if(light[w+dy+dx]>plane)shadow++
      for(let t=0;t<taps.length;t++){
        const bump=depth[k+taps[t]]-z
        if(bump>d*.55&&bump<.21*N)ao+=min(1,(bump-d*.55)/e)
      }
    }
    const p=k*4, value=shadow*.024+ao*.021
    pixels[p]*=1-value
    pixels[p+1]*=1-value*.94
    pixels[p+2]*=1-value*.78
  }
}
export function renderPixels(mesh,N,yaw,tilt,quick=false){
  const {points,faces,radius}=mesh
  const c=cos(yaw),s=sin(yaw),t=cos(tilt),u=sin(tilt)
  const scale=.486*N/radius
  const verts=new Float32Array(points.length/9*6)
  const D=min(N,360), ratio=D/N
  const rays=quick?null:new Float32Array(points.length/3)
  for(let a=0,b=0,d=0;a<points.length;a+=9,b+=6,d+=3){
    const x=(c*points[a]+s*points[a+2])*scale
    const w=-s*points[a]+c*points[a+2]
    const y=(u*w-t*points[a+1])*scale
    const z=(t*w+u*points[a+1])*scale
    verts[b]=N/2+x;verts[b+1]=N/2+y;verts[b+2]=z
    const nx=c*points[a+3]+s*points[a+5]
    const nw=-s*points[a+3]+c*points[a+5]
    const ny=u*nw-t*points[a+4], nz=t*nw+u*points[a+4]
    const sun=max(0,lx*nx+ly*ny+lz*nz)
    const sky=max(0,-ny)
    const spec=max(0,-.304*nx-.430*ny+.85*nz)**24
    const rim=max(0,.84*nx-.44*ny-.32*nz)**4
    const light=.738+.094*sky+.282*sun
    const shine=spec*41+rim*29
    verts[b+3]=points[a+6]*light+shine+sun*10
    verts[b+4]=points[a+7]*light+shine+sun*6
    verts[b+5]=points[a+8]*(light+.037-sun*.067)+shine+3
    if(rays){
      rays[d]=D/2+(ux*x+uz*z)*ratio
      rays[d+1]=D/2+(vx*x+vy*y+vz*z)*ratio
      rays[d+2]=(lx*x+ly*y+lz*z)*ratio
    }
  }
  const pixels=new Uint8ClampedArray(N*N*4),depth=new Float32Array(N*N)
  const light=quick?null:new Float32Array(D*D)
  if(!quick)raster(faces,rays,D,light,null)
  raster(faces,verts,N,depth,pixels)
  shade(pixels,depth,N,light,D,quick)
  let left=N,top=N,right=0,bottom=0
  for(let j=0,k=3;j<N;j++)for(let i=0;i<N;i++,k+=4)if(pixels[k]){
    left=min(left,i);top=min(top,j);right=max(right,i);bottom=max(bottom,j)
  }
  return {pixels,left,top,w:right-left+1,h:bottom-top+1,size:N}
}
// A bounded cache holds only finished small views, never every angle of a drag.
export function portrait(key,yaw=-.38,tilt=.21,size=270,quick=false){
  const id=[key,yaw.toFixed(3),tilt.toFixed(3),size].join('|')
  if(!quick&&frames.has(id)){
    const old=frames.get(id)
    frames.delete(id);frames.set(id,old)
    return old
  }
  const img=renderPixels(model(key),size,yaw,tilt,quick)
  const canvas=document.createElement('canvas')
  canvas.width=size;canvas.height=size
  canvas.getContext('2d').putImageData(new ImageData(img.pixels,size,size),0,0)
  const frame={...img,canvas}
  if(!quick){
    pixelCount+=size*size
    while(pixelCount>5400000&&frames.size){
      const oldest=frames.keys().next().value
      pixelCount-=frames.get(oldest).size**2
      frames.delete(oldest)
    }
    frames.set(id,frame)
  }
  return frame
}
export function paintToy(g,frame,x,foot,w,h){
  const f=min(w/frame.w,h/frame.h)
  const width=frame.w*f,height=frame.h*f
  const left=x-width/2,top=foot-height
  g.drawImage(frame.canvas,frame.left,frame.top,frame.w,frame.h,left,top,width,height)
  return {left,top,width,height,frame}
}
