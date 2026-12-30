// Three imagined waterfronts share the island coordinates and camera.
// No decorative element in these backdrops represents a surveyed map pin.
const {sin, PI}=Math
const palette={
  1:[['#a2dbd6','#47bbad','#168c99'],['#fac092','#d57868','#896680'],['#635586','#245576','#133b57']],
  2:[['#91ded6','#47bcb1','#288e89'],['#f3ce97','#82b3a3','#388984'],['#61738b','#1c5c64','#144551']],
  3:[['#b5e1e3','#69bbcf','#3785ba'],['#f2aaa5','#a5729d','#575287'],['#885995','#383a76','#282759']]
}
export const waterFor=(scene,mood)=>palette[scene]?.[mood]
export const lawnFor=scene=>[
  ['#a2c661','#d5de68','#93bd43'],
  ['#92bd6b','#d9e48a','#a2c357'],
  ['#59ad76','#badd7b','#64ad56'],
  ['#a7b66e','#e2d986','#9eb651']
][scene]
export function scenery(g,mood,seed,tools){
  const {ellipse,roundBox,path,glow,bead,wash}=tools
  const night=mood===2,dusk=mood===1
  const pick=(a,b,c)=>night?c:dusk?b:a
  const random=list=>list[Math.floor(seed()*list.length)]
  const dot=(...args)=>ellipse(g,...args),box=(...args)=>roundBox(g,...args)
  const fill=(a,c)=>path(g,a,c,1,true),line=(a,c,w=2)=>path(g,a,c,w)
  const blend=(y,h,colours)=>wash(g,y,h,colours)
  const local=(x,y,s,paint)=>{
    g.save();g.translate(x,y);g.scale(s,s);paint();g.restore()
  }
  const lit=(x,y,r,color)=>glow(g,x,y,r,color)
  const ink=pick('#456369','#705361','#302a4e')
  const sunlit=pick('#fff4d1','#ffe1b4','#ffcb7c')
  const glowPane=()=>night?(seed()>.38?'#ffc165':'#785069'):dusk?(seed()>.74?'#ffebad':'#835566'):'#4b7981'
  function mountain(sequence,top,base){
    const ridge=[]
    for(let j=1;j<sequence.length;j++){
      const [x,y]=sequence[j-1],[b,h]=sequence[j]
      for(let a=x;a<b;a+=3){
        const v=(a-x)/(b-x)
        ridge.push([a,y+(h-y)*v+sin(a*.123)*2+seed()*4])
      }
    }
    fill([[0,230],...ridge,[1201,sequence.at(-1)[1]],[1201,230]],blend(60,166,[top,base]))
    for(const [x,y] of ridge)if(seed()>.57)dot(x,y,3+seed()*9,3+seed()*10,top)
    for(let j=0;j<280;j++){
      const [x,y]=random(ridge),r=2+seed()*6
      dot(x,y+(225-y)*seed(),r*1.6,r,seed()>.52?'#ffedb115':'#123e4421')
    }
  }
  function village(){
    mountain([[0,114],[136,87],[205,116],[368,198],[582,174],[837,140],[921,158],[1200,93]],
      pick('#91b976','#b77571','#40536c'),pick('#51927d','#985765','#34445c'))
    function house(x,w,foot,h){
      const top=foot-h,peak=13+seed()*16
      const dark=pick('#6a5544','#74513f','#392a40')
      const wall=random(night?['#456677','#735b69','#6d766c','#9b6660']:dusk?['#ad7563','#c2877d','#dfbd86','#9c7c81']:['#c5e1db','#e8b283','#a0c0ba','#f6d9a0','#dc8874'])
      const roof=random(night?['#476783','#633951','#51405a']:dusk?['#7f4757','#9c5253','#7c6571']:['#558692','#aa6349','#55707d'])
      for(let k=3;k<w;k+=16){
        line([[x+k,foot],[x+k-2,230]],dark,5)
        line([[x+k+1,foot],[x+k+14,230]],dark,2)
      }
      box(x,top,w,h,1,wall)
      for(let k=2;k<w;k+=5)line([[x+k,top],[x+k,foot]],'#714e4836',1.6)
      fill([[x,top],[x+w*.41,top-peak],[x+w,top-peak*.6],[x+w,top]],wall)
      fill([[x-5,top-1],[x+w*.406,top-peak-4],[x+w+3,top-peak],[x+w+5,top+2],[x+w*.42,top-peak+3],[x-5,top+4]],roof)
      line([[x-3,top],[x+w*.406,top-peak-2],[x+w+2,top-peak+1]],sunlit,2)
      fill([[x+w*.74,top-peak*.36],[x+w,top],[x+w,foot],[x+w*.74,foot]],'#2f244838')
      for(let k=6;k<w-16;k+=20){
        box(x+k,top+8,14,14,1,dark)
        for(const n of [0,6])box(x+k+1+n,top+9,5,12,1,glowPane())
        box(x+k-1,top+22,16,2,1,sunlit)
      }
      box(x-3,foot-3,w+6,5,1,dark)
      box(x-3,foot-4,w+6,2,1,sunlit)
      if(h>38){
        line([[x,foot-17],[x+w,foot-17]],ink,2)
        for(let k=1;k<w;k+=8)box(x+k,foot-17,2,14,1,ink)
      }
      if(seed()>.57)line([[x+7,top-6],[x+7,top-34],[x+16,top-34]],ink,1.5)
    }
    for(let x=-29;x<1200;){
      const w=38+seed()*29
      house(x,w,205,38+seed()*24)
      x+=w
    }
    for(let x=-41;x<1200;){
      const w=63+seed()*42
      if(x<287||x>596)house(x,w,199+seed()*11,29+seed()*31)
      x+=w+4+seed()*9
    }
    for(const x of [193,703,980]){
      const y=141+seed()*12
      line([[x,y],[x,201],[x,143],[x+42,164],[x+95,145],[x+94,200]],ink,2)
      for(let n=0;n<6;n++){
        const a=n*13+8
        box(x+a,n<3?y+a*.366:164-(a-42)*.31,8,11+(n%3)*2,1,random(['#f3b147','#e96754','#f4e9cf','#6eb9bb']))
      }
    }
  }
  function junk(x,y,s){
    local(x,y,s,()=>{
      dot(0,1,129,10,'#15383d52')
      dot(-19,14,53,2,'#fff8d1b5')
      for(const [a,base,t,d] of [[-79,-25,64,.73],[-19,-35,115,1.08],[47,-33,83,.91]]){
        local(a,base,d,()=>{
          line([[0,10],[0,-t-9]],'#633f36',4)
          const left=-t*.24,right=t*.4
          const col=blend(-t,t,[pick('#ff8a5b','#ffac63','#ff804f'),pick('#bc3932','#b82c3e','#922445')])
          fill([[left+9,-t*.84],[0,-t],[right*.77,-t*.88],[right+4,-t*.41],[right-4,0],[left-5,-9],[left,-t*.63]],col)
          for(let j=1;j<6;j++){
            const off=-t*j/6
            line([[left-1+(j===5?7:0),off],[right-(j===5?8:0),off+3]],'#862934',2.3)
            line([[left+2+(j===5?7:0),off+1.8],[right-(j===5?11:2),off+5]],'#ffcf875b',1)
          }
          line([[0,-t],[0,-6]],'#6e3b34',2)
        })
      }
      box(-77,-39,135,24,4,'#703e32')
      box(-81,-42,145,6,3,'#e0a865')
      for(let i=-68;i<55;i+=16)box(i,-34,10,9,1,sunlit)
      fill([[-112,-38],[-67,-24],[84,-26],[115,-43],[95,-6],[65,0],[-79,0]],'#62352d')
      line([[-109,-34],[-77,-18],[78,-18],[111,-36]],'#f1b867',4)
      line([[-79,-7],[77,-7],[96,-14]],'#c24835',4)
      line([[-124,2],[-92,1],[-84,4],[-65,3]],'#fff1d1',3)
    })
  }
  function valley(){
    mountain([[0,73],[146,120],[349,158],[521,111],[592,137],[729,154],[895,91],[1031,130],[1200,83]],
      pick('#79b27b','#a48471','#376275'),pick('#4e9583','#8b7561','#28435e'))
    mountain([[0,123],[157,170],[278,144],[410,168],[591,194],[795,133],[919,154],[1041,126],[1200,95]],
      pick('#4b9871','#987469','#235960'),pick('#277a6e','#665e5e','#183e57'))
    for(let x=-3;x<1200;x+=7){
      const y=204+sin(x/83)*11+seed()*8,h=12+seed()*22
      const shade=random(night?['#13465a','#205269']:dusk?['#645367','#705b5c']:['#377c60','#2f8563','#56936a'])
      fill([[x-8,y],[x,y-h],[x+9,y]],shade)
      fill([[x-12,y+9],[x,y-h*.63],[x+12,y+9]],shade)
      box(x-3,y+5,6,19,1,shade)
    }
    const cableY=x=>32+sin((x+42)*PI/1260)*53
    for(const x of [58,1125]){
      const y=cableY(x)-11
      line([[x-19,222],[x,y],[x+19,222]],ink,8)
      line([[x-25,y+4],[x+26,y+4]],ink,6)
      for(let a=1;a<6;a++)line([[x-a*3.6,y+25*a],[x+a*3.6,y+25*(a+1)],[x-(a+1)*3.6,y+25*(a+1)]],ink,2)
    }
    for(const offset of [-7,0])line(Array.from({length:121},(_,n)=>[n*10,cableY(n*10)+offset]),ink,2.7)
    for(const [x,s,col] of [[154,.68,'#f88a4b'],[381,1.1,'#de4841'],[665,.8,'#f6b641'],[880,1.08,'#148b98'],[1093,.61,'#c75248']]){
      local(x,cableY(x),s,()=>{
        box(-10,-9,20,11,4,ink)
        line([[-4,-4],[-13,16],[1,24]],ink,5)
        box(-30,19,60,43,12,col,ink,2)
        box(-33,21,66,7,4,sunlit)
        box(-25,29,50,21,5,ink)
        for(const a of [-23,-6,11])box(a,31,13,17,2,night?'#fed293':'#addfe9')
        for(const a of [-21,-4,13])line([[a,39],[a+7,33]],'#ffffff99',2)
        box(-20,54,40,3,1.5,'#fff3ba')
        if(night)lit(2,44,34,'#fff78352')
      })
    }
  }

  function lamp(x,y,size,color){
    local(x,y,size,()=>{
      line([[0,-31],[0,26]],ink,2)
      if(mood)lit(-2,2,39,dusk?'#ffe67766':'#ff9651a4')
      box(-7,-19,14,5,2,ink)
      box(-7,14,14,4,2,'#733632')
      bead(g,0,-1,14,16,mood?'#ffd77d':'#fff29d',color)
      for(const dx of [-6,6]){
        g.beginPath();g.moveTo(dx*.5,-15);g.quadraticCurveTo(dx*2.1,-1,dx*.5,14)
        g.strokeStyle='#9e2a365e';g.lineWidth=1.8;g.stroke()
      }
      box(-3,18,6,9,2,'#edaa34')
      box(-4,26,8,8,2,'#c72b36')
    })
  }
  function market(){
    const colours=night?['#234976','#503957','#764458','#34575e','#593b57']:
      dusk?['#a94c61','#d88277','#35918a','#a9657a','#8b6f7a']:['#e97362','#569da7','#7199a9','#eca94d','#54a977']
    // The opening between the blocks leaves a glimpse of distant hills.
    for(let x=-35;x<1200;){
      const w=64+seed()*41
      const n=2+Math.floor(seed()*3)
      const y=181-31*n,wall=random(colours)
      if(x>437&&x<745){x+=w;continue}
      box(x,y,w-1,228-y,3,wall)
      box(x+7,y-13,w*.36,14,3,wall)
      box(x-4,y-3,w+5,5,1,sunlit)
      box(x+3,y+3,4,220-y,1,'#ffffff56')
      for(let i=0;i<n;i++){
        const level=y+i*31+4
        for(let k=8;k<w-21;k+=22){
          box(x+k,level+2,18,19,1,ink)
          box(x+k+2,level+4,14,15,1,glowPane())
          line([[x+k+9,level+4],[x+k+9,level+19]],ink,1.6)
        }
        box(x-1,level+21,w+1,5,1,sunlit)
        line([[x,level+15],[x+w,level+15]],ink,1.4)
        for(let j=2;j<w;j+=8)line([[x+j,level+16],[x+j,level+21]],ink,1)
      }
      box(x+6,187,w-12,44,1,ink)
      box(x+10,190,w-20,27,1,night?'#c57a5c':'#748d7f')
      const paint=random(['#d14441','#217568','#df7848','#ba4061'])
      const count=Math.round(w/11)
      for(let i=0;i<count;i++)box(x+i*w/count,179,w/count+1,15,[1,1,4,4],i%2?paint:sunlit)
      for(let j=13;j<w-5;j+=18)dot(x+j,214,7,6,random(['#ffb45a','#ed7769','#ffc848']))
      if(seed()>.45){
        box(x-9,y+31,19,47,4,paint,sunlit,1.5)
        for(let j=0;j<3;j++)dot(x+.5,y+40+14*j,4.3,5.2,sunlit)
      }
      x+=w
    }
    const post=pick('#a93432','#992d38','#572641')
    for(const [x,y] of [[478,162],[718,162]]){
      box(x-5,y,12,227-y,2,post)
      box(x-9,208,20,16,3,ink)
    }
    box(467,162,264,9,2,post)
    fill([[450,130],[479,145],[552,138],[599,115],[646,138],[712,145],[745,130],[722,160],[473,160]],ink)
    line([[452,130],[483,144],[547,138],[598,115],[645,138],[711,144],[744,130]],sunlit,4)
    box(558,145,82,27,4,post,sunlit,2)
    for(let j=0;j<3;j++)dot(576+j*23,158,5.5,5.5,sunlit)
    for(const [start,end,y,d] of [[-43,380,31,56],[380,820,22,35],[820,1223,35,52]]){
      const arc=k=>[start+(end-start)*k,y+sin(k*PI)*d]
      line(Array.from({length:41},(_,i)=>arc(i/40)),ink,3)
      for(let i=0;i<8;i++){
        const [x,p]=arc((i+.48)/8),s=i%2?.82:1.05
        lamp(x,p+23*s,s,i%3===2?'#fc8f29':'#c62c36')
      }
    }
  }
  function waterside(scene){
    if(scene===1){
      junk(437,248,.97)
      junk(1094,283,.69)
    }
    if(scene===2){
      for(const [x,y,s] of [[52,286,.86],[1119,342,.7],[307,251,.5]]){
        local(x,y,s,()=>{
          dot(0,3,97,9,'#29726872')
          dot(0,0,84,11,pick('#b3ba77','#cf8663','#345362'))
          dot(-8,15,64,2,'#ffeebb8c')
          for(let j=0;j<13;j++)dot(seed()*154-76,seed()*9,5+seed()*6,3+seed()*4,ink)
          for(let j=0;j<8;j++){
            const a=j*17-61,h=43+seed()*46
            box(a-2,-h,5,h+2,2,ink)
            for(let k=0;k<3;k++){
              const w=(k+2)*6
              const y=-8-(2-k)*h*.2
              const light=pick('#a6c564','#d7aa60','#478276')
              const dark=pick('#2b705c','#635740','#183e46')
              const shade=g.createLinearGradient(a-w,y-19,a+w*.39,y+4)
              shade.addColorStop(0,light);shade.addColorStop(1,dark)
              const top=-h-4+k*h*.22
              g.beginPath();g.moveTo(a,top)
              g.quadraticCurveTo(a-5,(top+y)*.5,a-w,y-3)
              g.quadraticCurveTo(a-w-2,y+4,a,y+3)
              g.quadraticCurveTo(a+w+2,y+4,a+w,y-3)
              g.quadraticCurveTo(a+5,(top+y)*.5,a,top)
              g.fillStyle=shade;g.fill()
              dot(a-w*.42,y-5,w*.24,2.6,'#ffeda747',-.5)
            }
          }
        })
      }
    }
    if(scene===3){
      for(let i=0;i<41;i++){
        const x=i*31,shade=i%2===0?'#fe93577e':'#f9df8481'
        for(let j=0;j<19;j++){
          const l=seed()*17+5
          dot(x+11*seed(),225+seed()*88,l,2,shade)
        }
      }
      for(const [x,y,s] of [[34,366,.94],[1149,396,1.1]]){
        local(x,y,s,()=>{
          dot(0,2,71,12,'#173c4d62')
          box(-7,-135,14,133,4,ink)
          box(-58,-130,116,9,4,ink)
          for(const c of [-37,37])lamp(c,-81,1.55,'#d22f35')
        })
      }
    }
  }
  return {back:scene=>{if(scene===1)village();else if(scene===2)valley();else if(scene===3)market()},waterside}
}

