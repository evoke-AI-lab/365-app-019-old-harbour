// Our little figurines are meshes, so a turn reveals the back and both sides.
// Right-handed, y up. Positions, unit normals and RGB travel together per vertex.
export const tau = Math.PI * 2
const { sin, cos, sqrt, max, min, hypot } = Math
const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a]
const unit = ([x,y,z]) => {
  const f=1/(hypot(x,y,z)||1)
  return [x*f,y*f,z*f]
}
const identity=[1,0,0,0,1,0,0,0,1]
const turn=(m,x,y,z)=>[
  m[0]*x+m[1]*y+m[2]*z, m[3]*x+m[4]*y+m[5]*z, m[6]*x+m[7]*y+m[8]*z
]
const mul=(a,b)=>a.map((_,i)=>{
  const r=i-i%3,c=i%3
  return a[r]*b[c]+a[r+1]*b[c+3]+a[r+2]*b[c+6]
})
export function sculpt(){
  const points=[], faces=[]
  let rot=identity,at=[0,0,0]
  function group(x,y,z,yaw,draw,pitch=0,bank=0){
    const prev=rot, base=at
    at=turn(rot,x,y,z).map((v,i)=>v+base[i])
    let m=[cos(yaw),0,sin(yaw),0,1,0,-sin(yaw),0,cos(yaw)]
    if(pitch) m=mul(m,[1,0,0,0,cos(pitch),-sin(pitch),0,sin(pitch),cos(pitch)])
    if(bank) m=mul(m,[cos(bank),-sin(bank),0,sin(bank),cos(bank),0,0,0,1])
    rot=mul(rot,m)
    draw()
    rot=prev;at=base
  }
  const vertex=(p,n,c)=>{
    const [x,y,z]=turn(rot,...p), [a,b,d]=turn(rot,...n)
    points.push(x+at[0],y+at[1],z+at[2],a,b,d,c>>16,c>>8&255,c&255)
    return points.length/9-1
  }
  function quad(p,q,r,s,c){
    const n=unit(cross(sub(q,p),sub(r,p)))
    const a=vertex(p,n,c),b=vertex(q,n,c),d=vertex(r,n,c),e=vertex(s,n,c)
    faces.push(a,b,d,a,d,e)
  }
  function grid(w,h,make){
    for(let j=0;j<h;j++) for(let i=0;i<w;i++){
      const a=make(i,j)
      if(i&&j) faces.push(a-w-1,a-w,a,a-w-1,a,a-1)
    }
  }
  function box(x,y,z,w,h,d,c,r=.03){
    const size=[w/2,h/2,d/2]
    r=max(0,min(r,...size))
    const inner=size.map(v=>v-r)
    const lanes=size.map(v=>{
      if(!r)return [-v,v]
      const p=v-r
      return r>.074 ? [-v,-p-r*.5,-p,p,p+r*.5,v] : [-v,-p,p,v]
    })
    for(let axis=0;axis<3;axis++) for(const sign of [-1,1]){
      const u=(axis+1)%3,v=(axis+2)%3
      grid(lanes[u].length,lanes[v].length,(i,j)=>{
        const p=[0,0,0],normal=[0,0,0]
        p[axis]=size[axis]*sign;p[u]=lanes[u][i];p[v]=lanes[v][j]
        normal[axis]=sign
        if(!r)return vertex([p[0]+x,p[1]+y,p[2]+z],normal,c)
        const a=p.map((k,n)=>min(inner[n],max(-inner[n],k)))
        const n=unit(sub(p,a))
        return vertex([a[0]+n[0]*r+x,a[1]+n[1]*r+y,a[2]+n[2]*r+z],n,c)
      })
    }
  }
  function ball(x,y,z,a,b,d,c,N=14,L=9){
    grid(N+1,L+1,(i,j)=>{
      const t=tau*i/N, e=(j/L-.5)*Math.PI
      const u=cos(e)*sin(t),v=sin(e),w=cos(e)*cos(t)
      return vertex([x+u*a,y+v*b,z+w*d],unit([u/a,v/b,w/d]),c)
    })
  }
  function rod(a,b,r,c,R=r,n=12){
    const del=sub(b,a),len=hypot(...del)
    if(!len)return
    const axis=unit(del),u=unit(cross(axis, Math.abs(axis[0])>.85?[0,1,0]:[1,0,0])),v=cross(axis,u)
    const rings=[]
    for(let end=0;end<2;end++){
      const p=end?b:a, k=end?R:r
      const cap=end?axis:axis.map(x=>-x),center=vertex(p,cap,c)
      const ring=[]
      let last
      for(let i=0;i<=n;i++){
        const t=i*tau/n
        const ray=u.map((s,j)=>s*cos(t)+v[j]*sin(t))
        const q=p.map((s,j)=>s+k*ray[j])
        const f=vertex(q,cap,c)
        if(i)faces.push(center,last,f)
        last=f
        ring.push(vertex(q,unit(ray.map((s,j)=>s+axis[j]*(r-R)/len)),c))
      }
      rings.push(ring)
    }
    for(let i=0;i<n;i++){
      const [u,v]=rings
      faces.push(u[i],v[i],u[i+1],v[i],v[i+1],u[i+1])
    }
  }
  function chain(path,r,c,n=8){
    for(let i=1;i<path.length;i++){
      rod(path[i-1],path[i],r,c,r,n)
      if(i+1<path.length)ball(...path[i],r,r,r,c,n,4)
    }
  }
  const cyl=(x,y,z,r,h,c,R=r,n=18)=>rod([x,y-h/2,z],[x,y+h/2,z],r,c,R,n)
  function scaled(f,draw){
    const cursor=points.length
    draw()
    for(let i=cursor;i<points.length;i+=9)for(let j=0;j<3;j++)
      points[i+j]=at[j]+(points[i+j]-at[j])*f
  }
  function finish(){
    let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
    for(let i=0;i<points.length;i+=9)for(let j=0;j<3;j++){
      lo[j]=min(lo[j],points[i+j]);hi[j]=max(hi[j],points[i+j])
    }
    const center=lo.map((v,j)=>(v+hi[j])/2)
    let radius=0
    for(let i=0;i<points.length;i+=9){
      for(let j=0;j<3;j++)points[i+j]-=center[j]
      radius=max(radius,sqrt(points[i]**2+points[i+1]**2+points[i+2]**2))
    }
    return {points:new Float32Array(points), faces:new Uint32Array(faces), radius}
  }
  return {box,ball,rod,cyl,chain,group,quad,scaled,finish}
}
