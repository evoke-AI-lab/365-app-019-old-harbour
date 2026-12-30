// Landmark silhouettes of the harbour. The ledges, ribs and roof curves
// remain geometry when a pupil views the miniature from behind or above.
import { paint, row, sides } from './details.js'
import { tau } from './sculpt.js'

export function city(key,m,k){
  const {box:B,rod:R,cyl:C,group:G,ball:O,quad:Q,chain:L}=m
  const {frontBack,around,windowAt:W,arched:A,plant}=k
  const {sin,cos,PI,abs,sqrt}=Math
  const {butter,navy,glass,cloud,white,trim,stone,lake,red,clay,sky,rock,pine,gold,mint,tile,warm,sage}=paint
  const steel=0xb2cedc,ice=0xdef2f7,night=0x244969,ocean=0x558baf
  function stage(w,d,c=stone){
    B(0,.085,0,w,.174,d,c,.078)
    B(0,.196,0,w+.044,.067,d+.041,trim,.026)
  }
  function tree(x,y,z,r=.203){
    C(x,y+r*.617,z,r*.157,r*1.24,rock)
    O(x,y+r*1.775,z,r,r*1.181,r,0x77ad5b,12,8)
  }
  function band(y,w,d,h,c){
    B(0,y,0,w,h,d,c,Math.min(.084,h*.421))
  }
  function panels(w,d,y,h,n,tint=steel){
    around(w,d,(span,side)=>{
      const count=side%2?Math.ceil(n*d/w):n
      row(count,span-.124,x=>B(x,y,.006,.017,h,.023,tint,0))
    })
  }
  function ring(y,a,b,y2,c,d,tint,n=40,angle=0){
    const p=(j,height,x,z)=>[x*sin(angle+j*tau/n),height,z*cos(angle+j*tau/n)]
    for(let j=0;j<n;j++)Q(p(j,y,a,b),p(j+1,y,a,b),p(j+1,y2,c,d),p(j,y2,c,d),Array.isArray(tint)?tint[j%tint.length]:tint)
  }
  function frustum(y,w,d,Y,W,D,c){
    for(const s of sides){
      Q([-s*w,y,s*d],[s*w,y,s*d],[s*W,Y,s*D],[-s*W,Y,s*D],c)
      Q([s*w,y,s*d],[s*w,y,-s*d],[s*W,Y,-s*D],[s*W,Y,s*D],c)
    }
  }
  switch(key){
    case 'bank':{
      stage(2.23,2.154)
      B(0,.389,0,1.773,.387,1.74,night,.063)
      const corners=[[-.785,.785],[.785,.785],[.785,-.785],[-.785,-.785]]
      const heights=[2.657,3.741,4.816,3.738]
      for(let j=0;j<4;j++){
        const e=(j+1)%4, [x,z]=corners[j],[u,v]=corners[e]
        const a=[x,heights[j],z],b=[u,heights[e],v]
        const p=t=>[x,t,z], q=t=>[u,t,v]
        Q(p(.512),q(.512),b,a,j%2?0x386689:0x3d7998)
        const ridge=[0,5.602,0]
        Q(a,b,ridge,ridge,j%2?0x7ea7c6:0x315778)
        R(a,b,.042,ice); R(a,ridge,.043,ice)
        R(p(.526),a,.059,steel)
        const count=Math.round((Math.min(a[1],b[1])-.506)/1.071)
        for(let i=0;i<count;i++){
          const h=.512+i*1.071
          R(p(h),q(h+1.071),.031,ice)
          R(q(h),p(h+1.071),.031,ice)
          for(let n=1;n<=5;n++)R(p(h+n*.181),q(h+n*.181),.007,0x82afc5,.006,5)
        }
      }
      for(const x of sides){
        C(.091*x,5.897,0,.023,1.104,steel,.018)
        O(.091*x,6.451,0,.028,.028,.028,0xed7754,7,5)
      }
      break
    }
    case 'ifc':{
      stage(2.116,1.892)
      band(.381,1.946,1.697,.366,steel)
      // Rounded tower divided into thin vertical fins and a tiered crown.
      const tiers=[[.499,.895],[2.985,.851],[4.156,.785],[4.79,.708],[5.129,.571],[5.36,.403],[5.459,.295]]
      for(let j=0;j<tiers.length-1;j++){
        const [y,a]=tiers[j],[h,b]=tiers[j+1]
        ring(y,a,a*.84,h,b,b*.84,[0x628cae,0x79a8c8,0x5489af,0x78a0bd],36)
        for(let i=0;i<36;i++){
          const t=i*tau/36
          R([a*sin(t),y,.84*a*cos(t)],[b*sin(t),h,.84*b*cos(t)],i%4?.012:.022,ice,undefined,6)
        }
      }
      for(const [y,r] of [[1.431,.895],[2.819,.864],[4.132,.795],[4.825,.71],[5.335,.471]])ring(y,r,r*.843,y+.052,r,r*.843,steel,36)
      for(let i=0;i<12;i++)G(0,0,0,i*tau/12,()=>B(0,5.345,.305,.088,.39,.065,ice))
      O(0,5.414,0,.278,.104,.249,cloud)
      break
    }
    case 'icc':{
      stage(2.136,2.101)
      const bands=[[.239,1.973],[.745,1.618],[1.827,1.582],[3.067,1.541],[4.321,1.483],[5.47,1.328]]
      for(let j=0;j<bands.length-1;j++){
        const [y,w]=bands[j],[Y,W]=bands[j+1]
        frustum(y,w/2,w*.48,Y,W/2,W*.48,0x78b3d5)
        for(let i=0;i<4;i++)G(0,0,0,PI*i/2,()=>{
          row(10,.91,v=>R([v*w,y,w*(i%2?.5:.48)],[v*W,Y,W*(i%2?.5:.48)],.009,i%2?0x579abe:ice,.009,6))
        })
        if(j>0)band(y,w+.034,w*.96+.034,.107,night)
        band(y+.057,w+.041,w*.96+.037,.033,ice)
      }
      B(0,5.475,0,1.338,.11,1.283,steel)
      B(0,5.564,0,1.195,.093,1.125,lake)
      for(const s of sides){
        B(.75*s,.487,.757,.476,.516,.737,glass,.071)
        R([s*1.013,.25,1.048],[s*.716,1.065,.721],.039,ice)
      }
      break
    }
    case 'hsbc':{
      stage(2.674,1.755)
      B(0,2.271,0,2.109,3.572,1.104,night)
      for(let j=0;j<23;j++){
        const y=.574+.15*j
        band(y,2.162,1.156,.041,j%5?steel:ice)
      }
      for(const s of sides)for(const t of sides){
        for(const a of sides)C(s*.849+.135*a,2.336,t*.61,.073,4.124,ice)
        row(18,3.759,y=>B(s*.849,y+2.314,t*.621,.431,.057,.16,steel,.009))
        B(s*.854,4.429,t*.61,.423,.17,.232,white)
        G(s*1.132,0,t*.237,0,()=>{
          B(0,1.987,0,.301,3.391,.314,0x708c9a)
          row(15,3.17,y=>B(0,y+2.036,0,.361,.045,.357,ice))
        })
      }
      frontBack(1.286,()=>{
        for(let i=0;i<5;i++){
          const y=.675+i*.796
          B(0,y,0,1.779,.055,.071,ice)
          for(const s of sides)R([0,y,.018],[.773*s,y+.414,.018],.043,ice)
        }
      })
      B(0,4.156,0,.963,.194,.819,white)
      break
    }
    case 'jardine':{
      stage(2.261,1.894)
      B(0,.473,0,1.534,.587,1.291,night)
      B(0,2.442,0,1.931,3.644,1.585,0xf3e8d1,.051)
      around(1.931,1.586,(span,i)=>{
        row(14,3.219,(v,y)=>row(i%2?6:7,span-.335,(x,j)=>{
          R([x,v+2.461,-.004],[x,v+2.461,.019],.072,(j*7+y*5)%11?navy:warm,.072,10)
        }))
      })
      for(const y of [.693,2.327,4.212])band(y,1.971,1.633,.071,stone)
      B(0,4.301,0,1.747,.118,1.376,trim)
      break
    }
    case 'choi':{
      stage(4.289,2.651,sage)
      const colours=[0x7db1c4,0xa7cbaa,0xffefb7,0xf8bb8c,0xf99389,0xefadb5,0x9ec9d9]
      for(const j of [0,1])G(j?1.685:-.352,0,j?.083:-.642,j?-PI/2:0,()=>{
        const w=j?2.033:3.331
        B(0,1.493,0,w,2.525,.699,trim,.049)
        for(let i=0;i<7;i++){
          const y=.451+i*.337
          B(0,y,.351,w,.327,.045,colours[i],.008)
          row(j?7:12,w-.296,(x,a)=>{
            B(x,y,.384,.183,.166,.031,glass,.006)
            B(x-.053,y,.408,.021,.15,.019,white,0)
            if((a+3*i)%5===0)B(x+.03,y-.098,.437,.119,.057,.088,white,.008)
          })
          B(0,y-.141,-.36,w,.061,.101,stone)
          B(0,y,-.354,w-.12,.119,.046,navy)
        }
        B(0,2.751,0,w+.064,.083,.784,white)
      })
      B(-.427,.245,.679,2.732,.056,1.115,0xe7956c)
      B(-.427,.281,.678,1.7,.025,.933,0x70bfc4)
      C(-.423,.315,.684,.231,.018,butter)
      for(const x of [-1.56,.723]){
        C(x,.543,.643,.027,.595,white)
        B(x,.869,.646,.341,.22,.03,white)
        C(x,.798,.733,.079,.019,red)
      }
      tree(-1.879,.251,.137,.168)
      break
    }
    case 'coliseum':{
      stage(3.711,3.356)
      B(0,.457,0,2.109,.495,1.946,night,.071)
      band(.611,2.479,2.212,.098,steel)
      frustum(.664,1.136,1.052,1.596,1.819,1.728,trim)
      for(let j=0;j<4;j++)G(0,0,0,j*PI/2,()=>{
        const x=j%2?1.048:1.134,z=j%2?1.134:1.048
        row(27,2,(t,i)=>R([t*x,.681,z+.016],[t*(x+.68),1.608,z+.694],i%5?.008:.016,white,.012,6))
        for(const s of sides)R([s*x,.253,z],[s*1.558,1.238,z+.436],.039,white)
      })
      band(1.613,3.692,3.504,.115,white)
      band(1.714,3.539,3.396,.137,steel)
      band(1.802,3.359,3.186,.066,cloud)
      row(5,2.016,x=>B(x,.452,.999,.254,.146,.037,x>0?red:gold))
      break
    }
    case 'tai':{
      stage(3.501,2.21)
      B(0,1.208,-.145,3.191,2.018,1.412,clay)
      B(0,1.169,.56,3.267,1.894,.228,0xe4ceb0)
      for(const y of [.28,.971,1.511,2.108])B(0,y,-.021,3.313,.097,1.527,trim)
      for(const s of sides){
        G(1.611*s,0,-.154,PI*s/2,()=>{
          for(const y of [.601,1.246,1.798])row(3,.956,x=>W(x,y,0,.263,.355,trim,glass))
        })
        B(1.381*s,1.222,.658,.467,2.084,.352,stone)
        for(const y of [.624,1.267,1.807])W(1.378*s,y,.835,.22,.326,trim,navy)
        for(const x of [.461,.834])C(x*s,1.574,.747,.061,1.071,trim)
      }
      row(5,1.956,x=>{
        A(x,.289,.707,.366,.581,stone,night)
        W(x,1.297,.689,.263,.343,trim,glass)
        W(x,1.806,.699,.273,.329,trim,navy)
      })
      B(0,2.251,.614,3.349,.133,.514,trim)
      B(0,2.405,.714,1.118,.155,.301,stone)
      B(0,1.191,-.884,3.154,1.881,.071,red)
      G(0,0,-.931,PI,()=>row(6,2.743,x=>{A(x,.323,0,.308,.655);W(x,1.559,0,.276,.451)}))
      tree(-1.286,.264,1.076,.171)
      break
    }
    case 'expo':{
      stage(4.118,2.718)
      B(0,.771,0,3.787,1.047,2.151,0x347498,.201)
      for(let i=0;i<5;i++)band(.421+.18*i,3.847,2.212,.054,ice)
      panels(3.806,2.209,.784,1.032,14,0x73b3c7)
      for(const s of sides)G(s<0?-.681:.922,0,s<0?-.149:.227,s<0?.097:-.108,()=>{
        const roof=(i,j)=>{
          const a=i/16,b=j/10
          const wing=s<0
          const x=(a-.5)*(wing?3.109:2.374)
          const lift=(wing?1.006:.554)*sin(a*PI)**.712
          const rise=(wing?.714:.39)*(1-a)
          return [x,1.135+lift+.278*b*b+rise+.106*sin(b*PI),
            (b-.5)*(wing?3.145:2.907)+.255*sin(a*PI)+.196*s*(a-.5)]
        }
        for(let i=0;i<16;i++)for(let j=0;j<10;j++){
          Q(roof(i,j),roof(i,j+1),roof(i+1,j+1),roof(i+1,j),i%2?0xd2dbd9:0xced6d5)
          if(j===9)R(roof(i,10),roof(i+1,10),.044,white)
          if(j===0)R(roof(i,0),roof(i+1,0),.038,ice)
          if(i%3===0)R(roof(i,j),roof(i,j+1),.015,white,.015,6)
          if(j===9){
            const a=roof(i,9),b=roof(i+1,9)
            Q([a[0],1.198,a[2]],a,b,[b[0],1.198,b[2]],i%3?ocean:lake)
          }
        }
        B(0,.527,1.17,1.155,.172,.337,trim)
        for(const y of [.741,.939,1.137]){
          B(-.091,y,1.313,s<0?2.281:1.962,.059,.349,white)
          B(-.091,y+.079,1.261,s<0?2.235:1.929,.098,.178,glass)
        }
      })
      break
    }
    case 'space':{
      stage(3.907,2.346)
      B(.746,.881,-.221,2.212,1.297,1.672,trim,.121)
      B(1.013,1.497,-.306,1.517,.247,1.544,stone,.058)
      B(.993,.619,.629,1.575,.524,.142,navy)
      B(1.037,1.038,.652,1.633,.168,.397,white)
      G(-.846,0,.055,0,()=>{
        // Segmented planetarium shell, with the lower half set into its drum.
        C(0,.451,0,.992,.469,stone,.993,32)
        for(let j=0;j<11;j++){
          const a=j*PI/22,b=(j+1)*PI/22
          ring(.567+1.199*sin(a),1.013*cos(a),1.013*cos(a),.567+1.199*sin(b),1.013*cos(b),1.013*cos(b),[0xfff5dd,0xeee3cd,0xf6ebd2],36)
        }
        for(let i=0;i<16;i++){
          const path=[]
          for(let j=0;j<=10;j++)path.push([1.017*sin(i*tau/16)*cos(j*PI/20),.568+1.202*sin(j*PI/20),1.017*cos(i*tau/16)*cos(j*PI/20)])
          L(path,.009,0xd6c7ac,6)
        }
      })
      tree(1.53,.222,.854,.163)
      break
    }
    case 'culture':{
      stage(4.028,2.194)
      B(0,.526,0,3.907,.537,1.914,0xa37664)
      B(0,.521,.943,2.642,.291,.133,navy)
      const roof=(a,z)=>[a*1.93,1.261+1.17*Math.pow(abs(a),1.78)+.087*z,z]
      for(let j=0;j<24;j++){
        const a=j/12-1,b=(j+1)/12-1
        Q(roof(a,-.965),roof(a,.965),roof(b,.965),roof(b,-.965),0xe2bc9b)
        for(const s of sides){
          const A=roof(a,.963*s),B=roof(b,.963*s)
          const points=[[A[0],.702,A[2]],[B[0],.702,B[2]],B,A]
          Q(...(s>0?points:points.reverse()),j%3?0xf3c59d:0xeebf97)
          R(A,B,.034,butter)
        }
      }
      for(const s of sides){
        Q([s*1.93,.682,s*.965],[s*1.93,.682,-s*.965],roof(s,-s*.965),roof(s,s*.965),0xd29a79)
        row(4,.763,x=>R([s*.917+x,.29,1.052],[s*.626+x,1.083,1.007],.058,trim))
      }
      B(0,.776,1.134,3.058,.099,.421,trim)
      break
    }
    case 'mplus':{
      stage(4.024,2.361)
      B(0,.462,0,3.604,.489,1.941,night)
      B(0,.976,0,3.989,.628,2.25,0x415a58)
      B(0,1.294,0,3.993,.055,2.274,0x88a292)
      panels(3.985,2.251,.973,.611,45,0x728d7e)
      B(0,2.205,-.351,3.464,1.867,.482,0x354848)
      frontBack(.491,i=>G(0,0,i?.35:-.35,0,()=>{
        row(41,3.374,(x,j)=>{
          B(x,2.193,0,.026,1.827,.041,j%3?0x719492:0x80b0a7,.007)
          if(!i)for(let l=0;l<6;l++){
            const y=1.699+l*.109+.268*cos(j*.19)
            B(x,y,.031,.051,.062,.035,(l+j)%6===0?warm:0xbbecc8,.009)
          }
        })
      }))
      for(const x of sides)tree(x*1.492,.242,1.076,.157)
      break
    }
    case 'palace':{
      stage(3.881,2.647)
      B(0,.552,0,2.714,.758,1.861,0x53433a)
      for(let j=0;j<17;j++){
        const w=2.811+j*.052, d=1.848+j*.032
        B(0,.916+j*.098,0,w,.117,d,j%2?0xa77253:0xb58561,.027)
      }
      B(0,2.582,0,3.724,.16,2.417,0xd2a37e)
      B(-.323,1.339,1.079,1.418,1.407,.357,0x523832)
      B(-.323,1.368,1.267,1.209,.916,.088,night)
      B(-.323,1.181,1.283,1.352,.171,.27,0x875039)
      B(1.549,1.467,.257,.326,1.189,1.071,navy)
      for(const s of sides){
        B(1.432*s,.57,.926,.17,.608,.272,0xa24c2d)
        plant(1.476*s,.214,1.301,.704)
      }
      break
    }
    case 'stadium':{
      stage(4.206,3.339,steel)
      const sizes=[[.25,1.566,1.205],[.446,1.849,1.459],[.798,2.065,1.661],[1.155,2.081,1.681],[1.485,1.972,1.57],[1.631,1.712,1.393]]
      for(let j=0;j<sizes.length-1;j++){
        const [y,a,b]=sizes[j],[h,c,d]=sizes[j+1]
        ring(y,a,b,h,c,d,[0x83a3d0,0x89b4d7,0x809bc2,0x758fbc,0x86bed4,0x9ba9d9],56)
      }
      ring(1.624,1.747,1.416,1.759,1.277,.921,ice,56)
      ring(1.757,1.284,.919,1.39,1.107,.792,0x435d79,48)
      O(0,1.337,0,1.131,.094,.845,0x588c55,36,10)
      for(const s of sides)B(.932*s,1.764,0,.571,.071,1.398,white,.031)
      B(0,.838,1.591,1.903,.671,.286,0x224e65,.127)
      for(let j=0;j<4;j++)B(0,.618+j*.132,1.74,1.751,.034,.042,steel,.009)
      B(0,.463,1.632,2.216,.167,.381,white)
      break
    }
    default:return false
  }
  return true
}
