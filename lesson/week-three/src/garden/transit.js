// A named building is the subject of each of these sets. The matching
// vehicle sits on its own rails, apron or berth beside the landmark.
import { row, sides, paint } from './details.js'
export function transit(key,m,k,vehicle) {
  const {box:B,rod:R,ball:O,cyl:C,quad:Q,group:G,scaled}=m
  const {windowAt:W,fence:F}=k
  const {warm,white,trim,pine,jade,navy,lake,sky,glass,stone,rock,red,steel=0x9ebbcf,gold,cloud,orange}=paint
  const {PI,sin,cos}=Math
  if(key==='ferry'){
    for(const x of sides)for(const z of sides)for(let j=0;j<4;j++)C((j+.5)*.512*x,.267,.549*z,.064,.506,rock)
    B(0,.48,0,4.169,.177,1.428,stone)
    B(0,.672,0,4.051,.243,1.387,pine)
    B(0,.964,0,4.105,.289,1.416,white)
    B(0,1.329,0,4.033,.518,1.352,trim)
    for(const s of sides){
      G(0,0,0,s<0?PI:0,()=>{
        row(14,3.679,(x,i)=>{
          B(x,1.319,.691,.171,.344,.039,i%4?pine:glass,.016)
          B(x,.922,.718,.192,.229,.044,navy,.013)
        })
        F(0,.595,.755,3.962,.159,white,16)
        B(0,1.059,.729,4.146,.095,.111,pine)
      })
      G(s*2.018,0,0,s*PI/2,()=>row(4,.956,x=>W(x,1.259,0,.211,.449,pine,glass,false)))
      C(s*1.697,1.927,0,.019,.666,white)
      B(s*1.777,2.179,0,.174,.141,.026,jade)
    }
    B(0,1.632,0,4.205,.135,1.551,white)
    B(0,1.731,0,3.856,.092,1.375,0x67998c)
    B(-.563,1.923,0,1.253,.367,1.256,white)
    B(-.563,2.136,0,1.314,.091,1.316,pine)
    B(-.563,1.937,.632,1.161,.209,.029,glass)
    G(.152,.013,1.55,.16,()=>scaled(.649,vehicle))
  }
  if(key==='tram'){
    B(0,.096,0,4.32,.19,3.373,0xb7b49f,.076)
    B(0,1.417,-.678,4.043,2.472,1.475,0x9ac6df)
    B(0,2.615,-.668,4.201,.145,1.595,0x87acbd)
    for(const s of sides)G(0,0,0,s>0?0:PI,()=>{
      const z=s>0?.079:1.439
      row(10,3.568,x=>W(x,2.217,z,.333,.332,steel,glass,false))
      B(0,1.954,z,4.03,.092,.107,steel)
      B(0,2.436,z+.015,4.117,.101,.16,navy)
    })
    row(3,2.44,(x,i)=>{
      B(x,1.002,.094,1.086,1.635,.099,steel)
      B(x,.984,.166,.944,1.568,.082,0x263e4f)
      if(i===1)row(10,1.32,y=>B(x,.986+y,.225,.931,.103,.04,steel))
      for(const t of sides)R([x+t*.238,.198,.183],[x+t*.238+.159,.198,1.611],.018,navy)
    })
    B(-1.646,.489,.812,.346,.622,.37,pine)
    B(-1.646,.633,1.003,.243,.209,.047,warm)
    for(const x of sides){
      C(x*1.819,1.147,1.292,.034,1.944,pine)
      R([x*1.819,2.113,1.292],[x*1.819+.018,2.113,.027],.018,navy)
    }
    R([-1.819,2.113,1.292],[1.819,2.113,1.292],.014,navy)
    G(.071,.177,1.248,-1.137,()=>scaled(.583,vehicle))
  }
  if(key==='peak'){
    B(0,.166,0,3.313,.323,2.028,stone,.139)
    B(0,.672,0,2.928,.725,1.832,0xb6cad0)
    B(-.302,1.125,0,1.265,1.876,1.577,glass)
    B(1.034,1.316,0,.455,1.263,1.207,steel)
    row(4,1.212,x=>B(x-.302,1.374,.802,.039,1.449,.036,white))
    row(4,.827,y=>B(-.302,1.38+y,.802,1.283,.031,.038,steel))
    for(const s of sides)G(0,0,0,s>0?0:PI,()=>{
      for(let i=0;i<26;i++){
        const x=(i/13-1)*2.033,X=((i+1)/13-1)*2.033
        const y=u=>1.786+.207*u*u
        const t=u=>2.878+.024*u*u
        const p=u=>[u,y(u),.921]
        const q=u=>[u,t(u),.921]
        Q(p(x),p(X),q(X),q(x),i%4?0x5187a8:0x72b4cc)
        R(p(x),p(X),.083,white)
        R(q(x),q(X),.065,0xe2eff2)
        R(p(x),q(x),.012,steel)
        if(i===7||i===18)R(p(x),[x*1.464,t(x),.921],.064,trim)
        if(s>0){
          Q([x,y(x),-.92],[X,y(X),-.92],p(X),p(x),stone)
          Q(q(x),q(X),[X,t(X),-.921],[x,t(x),-.921],steel)
        }
      }
    })
    for(const x of sides)B(x*2.036,2.757,0,.118,.442,1.879,white)
    row(6,3.209,x=>B(x,3.012,0,.039,.187,1.714,white))
    G(.161,.546,1.338,-1.318,()=>scaled(.535,vehicle),.262)
  }
  if(key==='airport'){
    B(0,.077,0,4.791,.155,3.133,rock)
    B(.299,.708,-.731,3.919,1.137,1.345,0xdcc3a2)
    for(const z of [-1.39,-.049]){
      for(const y of [.521,1.001])B(.293,y,z,3.919,.215,.064,glass)
      row(14,3.822,x=>B(.299+x,.736,z,.051,1.028,.073,stone))
    }
    B(.298,1.315,-.722,4.031,.122,1.485,white)
    B(.298,1.397,-.619,3.816,.106,1.282,0x86aab9)
    G(-1.674,0,-.288,0,()=>{
      B(0,.997,0,.633,1.773,.656,trim)
      row(4,1.407,y=>B(0,1.01+y,0,.677,.09,.698,steel))
      C(0,1.878,0,.43,.325,stone,.593,8)
      C(0,2.217,0,.595,.418,glass,.677,8)
      C(0,2.438,0,.697,.081,white,.681,8)
      C(0,2.712,0,.02,.53,navy)
    })
    row(7,3.855,x=>B(x,.158,.818,.312,.016,.048,trim))
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)B(1.326+i*.176,1.511+j*.176,-1.003,.175,.175,.103,(i+j)%2?red:white,.006)
    G(.051,.187,1.063,-.94,()=>scaled(.525,vehicle),-.116)
  }
}
