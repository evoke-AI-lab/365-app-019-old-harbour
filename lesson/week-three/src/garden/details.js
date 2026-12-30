// A miniature maker's kit. Units are local to the model. All decorative
// elements are solids too, including balustrades, lanterns, hands and window frames.
import { tau } from './sculpt.js'
export const paint={
  red:0xb84134, rose:0xe77456, dark:0x4f2820, ink:0x281b20,
  orange:0xe18140, warm:0xffdda0, gold:0xf8b538, butter:0xffecbc,
  trim:0xfff2d7, white:0xfffefa, stone:0xc9af94, rock:0x96816e, clay:0xc96649,
  tile:0x396664, sage:0x769784, pine:0x1b5547, mint:0x5db898, jade:0x168464,
  sky:0x6dbde0, navy:0x27475e, lake:0x3c7184, glass:0x467084, cloud:0xc8e3e2,
  cocoa:0x844a2d, wood:0xac6836, pink:0xff8190, peach:0xfeaa85, green:0x9ac83e,
}
export const sides=[-1,1]
export function row(n,span,fn){
  for(let i=0;i<n;i++)fn(n===1?0:(i/(n-1)-.5)*span,i)
}
export function details(m){
  const {group:G,box:B,ball:O,rod:R,cyl:C,chain:L,quad:Q}=m
  const {sin,cos,PI}=Math
  const {red,ink,warm,trim,butter,gold,pink,clay,tile,pine,white,stone,wood,cocoa,glass,rock,dark,sage,cloud}=paint
  const around=(w,d,fn)=>[0,1,2,3].forEach(i=>G(0,0,0,i*PI/2,()=>G(0,0,(i%2?w:d)/2,0,()=>fn(i%2?d:w,i))))
  const frontBack=(depth,fn)=>{for(const i of [0,1])G(0,0,0,PI*i,()=>G(0,0,depth*.5,0,()=>fn(i)))}
  function windowAt(x,y,z,w,h,frame=trim,pane=glass,bars=true){
    B(x,y,z,w,h,.049,frame,.011)
    B(x,y,z+.027,w*.76,h*.8,.03,pane,.009)
    if(bars){
      B(x,y,z+.047,.024,h*.81,.015,frame,0)
      B(x,y+.1*h,z+.046,.76*w,.025,.018,frame,0)
    }
    B(x,y-h/2,z+.025,w+.055,.045,.088,frame,.009)
  }
  function arched(x,y,z,w,h,c=trim,inside=dark){
    const r=w*.5,base=y+h-r
    B(x,y+(h-r)*.5,z,w,h-r,.05,c,.012)
    R([x,base,z-.025],[x,base,z+.025],r,c,r,18)
    B(x,y+(h-r)*.5,z+.028,w*.73,h-r,.044,inside,.01)
    R([x,base,z+.012],[x,base,z+.051],r*.73,inside,r*.73,18)
    B(x,base,z+.06,w*.73,.026,.02,c,0)
  }
  function stair(x,z,w,n=3,h=.1,c=stone){
    for(let i=0;i<n;i++)B(x,(n-i)*h/2,z+.115*i,w,(n-i)*h,.15,c,.016)
  }
  function fence(x,y,z,w,h,c=trim,n=8){
    for(const j of [0,1])B(x,y+h*j,z,w+.04,.039,.064,c,.013)
    row(n,w,(v,i)=>B(x+v,y+h/2,z,i===0||i===n-1?.054:.028,h+.02,.05,c,.008))
  }
  function plant(x,y,z,q=1){
    C(x,y+.1*q,z,.1*q,.19*q,clay,.134*q,10)
    C(x,y+.19*q,z,.147*q,.038*q,wood,.145*q,10)
    for(let i=0;i<5;i++){
      const t=tau*i/5
      O(x+cos(t)*q*.07,y+(.275+.045*(i%2))*q,z+sin(t)*q*.07,.064*q,.118*q,.06*q,i%2?0xa4c847:0x6fa447,8,5)
    }
  }
  function lantern(x,y,z,q=1){
    C(x,y,z,.026*q,.48*q,gold)
    O(x,y,z,.145*q,.158*q,.145*q,0xf33427,16,10)
    for(let i=0;i<6;i++){
      const t=tau*i/6
      O(x+cos(t)*.091*q,y,z+sin(t)*.091*q,.062*q,.141*q,.06*q,0xe53426,8,5)
    }
    for(const s of sides)C(x,y+.152*q*s,z,.069*q,.04*q,gold)
    C(x,y-.238*q,z,.043*q,.1*q,gold,.009*q,8)
  }
  function dial(x,y,z,r){
    const disk=(dz,w,h,c)=>R([x,y,z+dz],[x,y,z+dz+h],w,c,w,32)
    disk(0,r,.079,cocoa);disk(.06,r*.928,.045,gold);disk(.087,r*.86,.035,trim)
    for(let i=0;i<12;i++){
      const a=i*tau/12
      R([x+sin(a)*r*.646,y+cos(a)*r*.646,z+.127],[x+sin(a)*r*.785,y+cos(a)*r*.785,z+.127],r*.032,dark)
    }
    for(const [a,b] of [[-.34,.30],[.43,.51]])R([x,y,z+.145],[x+a*r,y+b*r,z+.145],r*.044,ink)
    disk(.127,r*.094,.044,ink)
  }
  function flag(x,y,z,h=.52){
    C(x,y+h/2,z,.024,h,cocoa)
    B(x+.155,y+h*.81,z,.3,h*.29,.038,red,.01)
    O(x,y+h,z,.046,.045,.046,gold,9,6)
  }
  function gable(x,y,z,w,h,d,c,trimColor=trim){
    for(const s of sides){
      const u=s*w/2
      const pts=[[x,y+h,z-d/2],[x+u,y,z-d/2],[x+u,y,z+d/2],[x,y+h,z+d/2]]
      Q(...(s>0?pts:pts.reverse()),c)
      R([x+u,y,z-d/2],[x+u,y,z+d/2],.045,trimColor)
      for(const k of sides){
        const Z=z+k*d/2
        Q([x,y,Z],[x+u,y,Z],[x,y+h,Z],[x,y+h,Z],trimColor)
        R([x+u,y,Z],[x,y+h,Z],.055,c)
      }
      row(Math.ceil(d/.14),d-.09,t=>R([x,y+h,z+t],[x+u,y,z+t],.022,c,.027,7))
    }
    R([x,y+h,z-d/2],[x,y+h,z+d/2],.052,c)
  }
  // Four gently curved tile fields and raised ridge ends.
  function eaves(y,w,d,h,c=tile,accent=sage,curl=.21){
    const ridge=Math.max(.01,(w-d)*.5)
    for(let side=0;side<4;side++)G(0,y,0,side*PI/2,()=>{
      const width=side%2?d:w, depth=side%2?w:d
      const path=(k,v)=>[(side%2?0:ridge)*k*(1-v)+width*.5*v*k,
        h*(1-v)**1.5+curl*(Math.abs(k)**5)*v**2,
        (side%2?ridge:0)*(1-v)+v*depth*.5]
      const n=Math.ceil(width/.136)
      for(let i=0;i<=n;i++){
        const x=2*i/n-1
        const a=path(x,0),b=path(x,.44),f=path(x,1)
        R(a,b,.045,c,.052,7);R(b,f,.052,c,.065,8)
        if(i<n){
          const k=x+2/n
          Q(a,path(k,0),path(k,.44),b,c)
          Q(b,path(k,.44),path(k,1),f,c)
          R(f,path(k,1),.053,accent,.053,8)
        }
      }
      for(const x of sides){
        const a=path(x,0),b=path(x,.44),f=path(x,1)
        L([a,b,f,[f[0]+x*.057,f[1]+.15,f[2]+.051]],.066,accent,10)
      }
    })
    B(0,y-.035,0,w-.1,.09,d-.11,c,.04)
    R([-ridge-.07,y+h,0],[ridge+.07,y+h,0],.079,accent)
  }
  return {around,frontBack,windowAt,arched,stair,fence,plant,lantern,dial,flag,gable,eaves}
}
