import {reindeer,santa} from './christmas.js?v=8'
import {woodland} from './woods.js?v=8'
import {spider,webLog} from './haunted.js?v=8'
import {bird,fairy} from './flyers.js?v=8'
const $=s=>document.querySelector(s)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const [fox,tree,log]=await Promise.all(['fox','tree','log'].map(async name=>{
  const img=new Image()
  img.src='./art/'+name+'.svg'
  await img.decode()
  return img
}))
const sin=Math.sin, PI=Math.PI
const levels=['Sunny Glade','Golden Autumn','Frosty Pines','Haunted Woods','Firefly Woods','Christmas Woods']
const lengths=[320,370,410,450,490,530]
const appleFractions=[.18,.46,.74]
const unitsPerMetre=90
const boostPercent=50
let walkProgress=0
let stageStart=0,stageEnd=0,stageTime=0,fastest=Infinity
let scale,W,H,floor,woods,level=0
function scenery(){
  woods?.dispose()
  woods=woodland(canvas.width,canvas.height,tree,level)
}
function resize(){
  const ratio=Math.min(devicePixelRatio,2,2400/innerWidth,1800/innerHeight)
  canvas.width=Math.round(innerWidth*ratio)
  canvas.height=Math.round(innerHeight*ratio)
  scale=Math.min(canvas.height/900,canvas.width/1040)
  W=canvas.width/scale; H=canvas.height/scale; floor=H*.796
  scenery()
}
resize()
let pending
window.addEventListener('resize',()=>{
  clearTimeout(pending)
  pending=setTimeout(resize,100)
})
let state='ready',lives=3,distance=0,elapsed=0,time=0,jump=0,duck=0,hit=0,phase=0
const baseSpeeds=[445,525,595,655,710,770]
let stageApples=0,applePositions=[],apples=0,boost=0
const boostLabel=$('#boost')
let obstacles=[],next=0,logsLeft=0,best=0
try{
  best=Number(localStorage.getItem('foxy-distance-v6'))||0
  fastest=Number(localStorage.getItem('foxy-time-v7'))||Infinity
}catch{}
function formatTime(seconds){
  const total=Math.round(seconds)
  return Math.floor(total/60)+':'+String(total%60).padStart(2,'0')
}
const meters=()=>Math.floor(distance/unitsPerMetre)
function hud(){
  $('#hearts').innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 32 30" opacity="${i<lives?1:.28}"><path fill="#ff4539" stroke="#ffb358" stroke-width="2" d="M16 28Q-6 12 5 4Q11 0 16 7Q21 0 27 4Q38 12 16 28Z"/><path d="M6 11Q6 7 10 7" fill="none" stroke="#fff5b2" stroke-width="3" stroke-linecap="round"/></svg>`).join('')
  $('#hearts').ariaLabel=lives+' hearts'
}
function setState(value){
  state=value
  document.body.dataset.state=value
  $('h1').textContent=value==='paused'?'Paused':value==='won'?'You Win!':'Game Over'
  $('#start span').textContent=value==='paused'?'Resume':'Play Again'
  $('#result').textContent='Score '+meters()+' m  ·  Best '+Math.max(best,meters())+' m'
  if(value==='won')$('#result').textContent=meters()+' m in '+formatTime(elapsed)+' · Best '+formatTime(fastest)
  $('#appleScore').textContent=apples+' / '+(levels.length*appleFractions.length)+' apples collected'
  if(value==='complete'){
    $('h1').textContent='Level '+(level+1)+' Complete!'
    $('#result').textContent=lengths[level]+' m in '+formatTime(elapsed-stageTime)+' · Next up, '+levels[level+1]
    $('#start span').textContent='Start Level '+(level+2)
  }
  releaseInput()
  document.activeElement.blur()
}
function updateProgress(){
  const remaining=Math.ceil((stageEnd-distance)/unitsPerMetre)
  const label=remaining+' m left'
  if($('#remaining').textContent!==label)$('#remaining').textContent=label
  $('#intro').hidden=elapsed-stageTime>1.65
}
function beginLevel(index){
  if(level!==index){
    level=index
    scenery()
  }
  $('#level').textContent=level===5?'Finale':'Level '+(level+1)
  $('#intro').textContent=levels[level]
  document.body.dataset.christmas=String(level===5)
  stageStart=distance
  stageEnd=distance+lengths[level]*unitsPerMetre
  stageTime=elapsed
  updateProgress()
  lives=3
  hud()
  obstacles=[]; jump=duck=hit=0
  boost=0
  boostLabel.hidden=true
  boostLabel.textContent=''
  applePositions=appleFractions.map(f=>stageStart+f*(stageEnd-stageStart))
  $('#fruit').textContent='🍎 0/3'
  stageApples=0
  logsLeft=Math.floor(Math.random()*3)
  next=distance+Math.min(W*.75,980)+(level?650:0)
}
function finish(outcome){
  best=Math.max(best,meters())
  if(outcome==='won')fastest=Math.min(fastest,elapsed)
  try{
    localStorage.setItem('foxy-distance-v6',best)
    if(outcome==='won')localStorage.setItem('foxy-time-v7',fastest)
  }catch{}
  jump=duck=0
  if(outcome!=='over'){obstacles=[];hit=0}
  setState(outcome)
}
// Only the animation advances after the finish line. The result excludes the walk.
function walkOff(dt){
  const duration=Math.min(3.1,(W*.765+190)/470)
  walkProgress=Math.min(1,walkProgress+dt/duration)
  phase+=dt*2*PI*2.1
  if(jump){
    jump+=dt
    if(jump>=.99)jump=0
  }
  if(walkProgress===1)finish(level===levels.length-1?'won':'complete')
}
function start(){
  if(state==='walking')return
  if(state==='complete'){
    beginLevel(level+1)
  }else if(state==='ready'||state==='won'||state==='over'){
    distance=elapsed=phase=apples=0
    beginLevel(0)
  }
  setState('running')
}
function pause(){
  if(state==='running')setState('paused')
  else if(state==='paused')start()
}
$('#pause').onclick=pause
$('#start').onclick=start
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='running')pause()})
const full=$('#full')
full.hidden=!document.fullscreenEnabled&&!document.webkitFullscreenEnabled
full.onclick=()=>{
  const root=document.documentElement
  if(document.fullscreenElement||document.webkitFullscreenElement)
    (document.exitFullscreen||document.webkitExitFullscreen).call(document)
  else (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
  full.blur()
}
let held=null, pointer=null
function releaseInput(){
  held=pointer=null
}
window.addEventListener('blur',releaseInput)
function leap(source){
  if(state==='running'&&!jump&&hit<.88){
    jump=.001
    duck=0
    held=source
  }
}
function crouch(){
  if(state==='running'&&!jump&&hit<.88)duck=.88
}
window.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.code==='Escape')pause()
  if(e.target.tagName==='BUTTON'&&['Space','Enter'].includes(e.code))return
  if(['Space','ArrowUp','Enter'].includes(e.code)){
    e.preventDefault()
    if(state==='running')leap(e.code)
    else start()
  }
  if(e.code==='ArrowDown'){e.preventDefault();crouch()}
})
window.addEventListener('keyup',e=>{
  if(held===e.code)held=null
})
canvas.addEventListener('wheel',e=>{
  if(!e.ctrlKey&&e.deltaY>0){e.preventDefault();crouch()}
},{passive:false})
// Give swipes a short head start. A stationary finger takes off before release.
canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||state!=='running')return
  canvas.setPointerCapture(e.pointerId)
  pointer={id:e.pointerId,y:e.clientY,age:0,pending:e.pointerType!=='mouse'}
  if(!pointer.pending)leap(pointer.id)
}
function swipe(e){
  if(pointer?.id!==e.pointerId||e.pointerType==='mouse')return
  if(pointer.age<.24&&e.clientY-pointer.y>22){
    if(held===pointer.id)jump=0
    releaseInput()
    crouch()
  }
}
canvas.onpointermove=swipe
canvas.onpointerup=e=>{
  swipe(e)
  if(pointer?.id!==e.pointerId)return
  if(pointer.pending)leap(null)
  if(held===pointer.id)held=null
  pointer=null
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(pointer?.id===e.pointerId)releaseInput()
}
if(matchMedia('(pointer:coarse)').matches){
  $('#tips b').textContent='Tap to jump'
  $('#tips span:last-child b').textContent='Swipe down to duck'
}

// Offsets are shared by drawing and collisions. Each pile costs at most one heart.
const piles={
  single:[[0,0]],
  double:[[0,0],[110,0]],
  triple:[[0,0],[110,0],[220,0]],
  stack:[[0,0],[110,0],[55,60]]
}
function choosePile(){
  const roll=Math.random()
  if(level===0)return elapsed<10||roll<.74?'single':'double'
  if(roll<.48)return 'single'
  if(roll<.73)return 'double'
  return level>=2&&roll<.88?'triple':'stack'
}
function normalSpeed(){
  const progress=(distance-stageStart)/(stageEnd-stageStart)
  return baseSpeeds[level]+[70,60,50,50,50,50][level]*progress
}
function speedNow(){
  return normalSpeed()*(boost>0?1+boostPercent/100:1)
}
function updateApple(dt){
  if(boost>0){
    boost=Math.max(0,boost-dt)
    if(boost<1e-8)boost=0
  }
  const appleAt=applePositions[0]
  if(appleAt!==undefined){
    const dx=appleAt-distance
    if(dx < -100)applePositions.shift()
    else if(Math.abs(dx)<90&&altitude()>103){
      apples++
      applePositions.shift()
      $('#fruit').textContent='🍎 '+(++stageApples)+'/3'
      boost=10
    }
  }
  const text=boost?'Speed +'+boostPercent+'% · '+Math.ceil(boost)+'s':appleAt!==undefined&&appleAt-distance<W*.76?'Jump for the apple!':''
  if(text!==boostLabel.textContent){
    boostLabel.textContent=text
    boostLabel.hidden=!text
  }
}
const altitude=()=>195*sin(PI*jump/.99)
function step(dt){
  const speed=speedNow()
  dt=Math.min(dt,(stageEnd-distance)/speed)
  elapsed+=dt
  distance=Math.min(stageEnd,distance+speed*dt)
  if(stageEnd-distance<1e-7)distance=stageEnd
  phase+=speed*dt/198*2*PI
  updateProgress()
  if(distance===stageEnd){
    walkProgress=duck=hit=boost=0
    obstacles=[]
    setState('walking')
    return
  }
  if(pointer){
    pointer.age+=dt
    if(pointer.pending&&pointer.age>=.09){
      pointer.pending=false
      leap(pointer.id)
    }
  }
  if(jump){
    // Stretch the ascent near the apex by up to 0.16 seconds.
    jump+=dt*(held!=null&&jump>.16&&jump<.48 ? 2/3 : 1)
    if(jump>=.99){jump=0;held=null}
  }
  duck=Math.max(0,duck-dt);hit=Math.max(0,hit-dt)
  // Positions are distances from Fox, independent of viewport resizing.
  while(next-distance<W){
    // Leave room for takeoff and landing, including a triple pile's full width.
    const pickup=applePositions.find(at=>next>at-1620&&next<at+1440)
    if(pickup!==undefined){
      next=pickup+1440
      continue
    }
    if(next>stageEnd-Math.max(950,speed*1.3))break
    const high=logsLeft===0
    const pile=high?null:choosePile()
    const width=high?0:Math.max(...piles[pile].map(([offset])=>offset))
    obstacles.push({at:next,high,pile,width})
    logsLeft=high?1+Math.floor(Math.random()*3):logsLeft-1
    next+=width+Math.max(1010,speed*1.4)+Math.random()*300
  }
  updateApple(dt)
  while(obstacles.length&&obstacles[0].at+obstacles[0].width-distance < -W*.3-140)obstacles.shift()
  for(const item of obstacles){
    const dx=item.at-distance
    if(hit||item.passed||dx+item.width < -87||dx>99)continue
    const collision=item.high ? !duck : piles[item.pile].some(([offset,rise])=>
      dx+offset>=-87 && dx+offset<=99 && altitude()<64+rise)
    if(collision){
      item.passed=true;hit=1.3;lives--;hud()
      if(!lives)finish('over')
    }
  }
}
function oval(x,y,rx,ry,color,angle=0){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,2*PI);ctx.fill()
}
function drawFox(x,y,size,idle){
  ctx.save();ctx.translate(x,y);ctx.scale(size,size)
  const breathe=sin(time*3.4),bob=idle?breathe*2:jump?0:Math.cos(phase*2)*3
  const squash=duck?.73:1
  oval(0,0,88-altitude()*.15,10,'#81221c55')
  ctx.translate(0,-altitude())
  ctx.scale(1,squash)
  if(hit>.88){
    let t=(1.3-hit)/.42
    ctx.translate(0,-70-56*sin(t*PI));ctx.rotate(t*PI*2);ctx.translate(0,70)
  }
  if(hit&&hit<.88&&sin(time*31)>0)ctx.globalAlpha=.56
  ctx.translate(-135,duck?-127:-148)
  function part(index,x,y,a,dx=0,dy=0){
    ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(a)
    ctx.drawImage(fox,index*960,0,960,640,-x,-y,240,160)
    ctx.restore()
  }
  function leg(back,far){
    if(duck){
      const offset=(back?0:64)+(far?9:0)
      part(3,93,103,back?1.17:-1.17,offset,1)
      return
    }
    if(state==='walking'&&!jump){
      const stride=phase+(back?PI:0)+(far?PI:0)
      part(3,93,103,.59*sin(stride),(back?0:64)+(far?9:0),bob-6*Math.max(0,Math.cos(stride)))
      return
    }
    const swing=sin(phase+(back?PI:0)+(far?1.35:0))
    const a=idle?(far?.35:-.12):jump?(back?.99:-.93):swing*.94
    part(3,93,103,a,(back?0:64)+(far?9:0),bob-(idle||jump?0:Math.max(0,Math.cos(phase+(back?PI:0)+(far?1.35:0)))*10))
  }
  leg(true,true);leg(false,true)
  part(0,122,105,(duck?-.29:idle?.13*breathe-.09:jump?-.37:.12*sin(phase)-.29),-41,bob)
  part(1,135,100,0,0,bob)
  leg(true,false);leg(false,false)
  ctx.translate(163,78+bob+(duck?8:0))
  ctx.rotate(idle?-.06+.045*breathe:jump?-.17*Math.cos(jump*PI/.99):.035*sin(phase*2))
  ctx.translate(-163,-78)
  part(2,163,78,0)
  if(time%3.3<.13||hit>.9)oval(175,58,8,1.8,'#572015')
  else{
    oval(175,58,7.4,9.7,'#4a190f')
    oval(177,54,2.9,3,'#ffda88')
    oval(172,62,1.4,1.4,'#ff962a')
  }
  ctx.restore()
}
// Keep the owl's body at head height. The wing tips are decorative.
function owl(x){
  const flap=sin(time*10)
  ctx.save()
  ctx.translate(x,floor-162+4*flap)
  ctx.lineJoin='round'
  ctx.strokeStyle='#321b34'
  ctx.lineWidth=5
  function plumage(path,color){
    const shape=new Path2D(path)
    ctx.fillStyle=color
    ctx.fill(shape);ctx.stroke(shape)
  }
  for(const side of [-1,1]){
    ctx.save()
    ctx.scale(side,1)
    ctx.translate(31,1)
    ctx.rotate(-.32+.61*flap)
    plumage('M-8 -10Q23 -40 83 -35Q80 -18 57 -12L72 -12Q67 2 46 6L56 9Q44 26 0 22Z','#734260')
    plumage('M-6 -9Q13 -37 56 -29Q53 -18 38 -13L45 -10Q39 0 24 1L30 6Q15 15 -3 15Z','#b36659')
    ctx.restore()
    oval(side*16,50,10,7,'#ffaf23')
    ctx.stroke()
  }
  plumage('M-48 -17Q-52 57 0 51Q52 57 48 -17Z','#8f4650')
  oval(0,24,32,24,'#ffe5a1')
  for(const u of [-14,0,14])oval(u,32,4,6,'#cf7a44',u*.036)
  plumage('M-49 -64Q-29 -55 -17 -55Q0 -61 17 -55Q29 -55 49 -64L44 -37Q65 22 0 24Q-65 22 -44 -37Z','#904450')
  for(const side of [-1,1]){
    oval(side*21,-13,25,27,'#fff1c8')
    oval(side*20,-14,17,18,'#ee9a22')
    oval(side*20-3,-14,12,14,'#301b33')
    oval(side*20-7,-20,4,4,'#fff')
  }
  plumage('M-8 1Q0 -7 8 1L0 13Z','#ffb11e')
  ctx.restore()
}
function drawApple(x){
  ctx.save()
  ctx.translate(x,floor-220+8*sin(time*4))
  ctx.lineJoin='round'
  ctx.lineWidth=6
  ctx.strokeStyle='#692038'
  ctx.shadowColor='#ffdc33'
  ctx.shadowBlur=22
  oval(0,0,62+4*sin(time*6),62+4*sin(time*6),'#ffeb7680')
  ctx.shadowBlur=0
  ctx.stroke(new Path2D('M0 -19Q-2 -44 13 -57'))
  const leaf=new Path2D('M1 -39Q-31 -33 -35 -61Q-4 -65 1 -39')
  ctx.fillStyle='#94ef30';ctx.stroke(leaf);ctx.fill(leaf)
  const fruit=new Path2D('M0 -27C-58 -58 -56 14 -28 37Q-16 49 0 40Q16 49 28 37C56 14 58 -58 0 -27')
  ctx.fillStyle='#ff2e34';ctx.stroke(fruit);ctx.fill(fruit)
  oval(-24,-11,6,12,'#fff4cb',.45)
  for(let i=0;i<5;i++){
    const a=time+i*PI*.4
    oval(68*sin(a),68*Math.cos(a),4,8,'#fffaad',a)
  }
  ctx.restore()
}
function obstacle(item,x){
  if(item.high){
    oval(x,floor,69,9,'#32243a40')
    // Later creatures swoop down on approach, settling before reaching Fox.
    const approach=Math.max(0,Math.min(1,(x-W*.235-330)/400))
    const y=floor-162-(level>=2?approach*approach*112:0)
    if(level===1)owl(x)
    else if(level===3)spider(ctx,x,y,time)
    else if(level===4)fairy(ctx,x,y,time)
    else if(level===5)reindeer(ctx,x,y,time)
    else bird(ctx,x,y,time,level===2)
    return
  }
  const size=item.width?116:132
  oval(x+item.width/2,floor,68+item.width/2,9,'#81221c77')
  for(const [offset,rise] of piles[item.pile]){
    ctx.drawImage(log,x+offset-size/2,floor-78-rise,size,85)
    if(level===3)webLog(ctx,x+offset,floor-rise,size)
  }
}
function butterfly(x,y,size,color){
  ctx.save();ctx.translate(x,y);ctx.scale(size,size)
  for(const side of [-1,1]){
    oval(side*8,0,7+4*sin(time*15),14,'#542349',side*.7)
    oval(side*8,-2,4+3*sin(time*15),10,color,side*.7)
    oval(side*5,8,6,6,'#a53a64')
  }
  ctx.restore()
}
const leaves=Array.from({length:78},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
function particles(){
  leaves.forEach(([a,b,r,d],i)=>{
    const x=((a*W-distance*(.18+r*.63)-time*29+42*sin(time*d+b*10))%W+W)%W
    const y=(H*b+time*(21+r*55))%H
    if(state==='won'||state==='complete'){
      oval(x,y,8,3,['#ffdb32','#fe688a','#70faee'][i%3],a+time*4)
    }else if(level===2||level===5){
      const snowY=(H*b+time*(48+r*84))%H
      oval(x,snowY,2+4*r,2+4*r,'#ffffffdd')
    }else if(level===3){
      if(i<5){
        ctx.save()
        ctx.translate(x,H*(.24+.32*b)+30*sin(time*1.7+a*10))
        ctx.scale(.55+r*.6,.55+r*.6)
        ctx.globalAlpha=.28+.16*sin(time+a*20)
        ctx.fillStyle='#cafffb'
        ctx.fill(new Path2D('M-31 40V-5C-31 -55 31 -55 31 -5L37 42L14 29L0 42L-16 29Z'))
        for(const dx of [-12,12])oval(dx,-9,5,10,'#14092e')
        oval(0,11,7,11,'#14092e')
        ctx.restore()
      }else if(i<15)oval(x,H*.68+48*sin(time*.6+b*15),120*r+50,12,'#cfffff0a')
      else oval(x,y,2+2*r,2+2*r,'#afffea99')
    }else if(level===4){
      const fy=H*b+34*sin(time*1.3+a*21)
      ctx.save()
      ctx.globalAlpha=.58+.42*sin(time*3+21*d)
      oval(x,fy,10*r+4,10*r+4,'#baff6533')
      oval(x,fy,2+r*3,2+r*3,'#ffff95')
      ctx.restore()
    }else if(level===0&&i<6){
      butterfly(x,H*(.2+.4*b)+45*sin(time*2+a*35),.6+r*.45,i%2?'#ff86b4':'#ffbc12')
    }else if(level===0||i>29)oval(x,y,1+r*2,1+r*2,'#fff9b5aa')
    else{
      ctx.save();ctx.translate(x,y);ctx.rotate(time*(.7+d)+a*10)
      ctx.scale(.55+r,.24+Math.abs(sin(time*2+a*10)))
      ctx.fillStyle=['#ffc20c','#f23e0c','#ff8915'][i%3]
      ctx.fill(new Path2D('M-14 0Q-7 -13 14 0Q0 10 -14 0'))
      ctx.fillStyle='#9e2e1455';ctx.fill(new Path2D('M-18 1L10 0Q-1 9 -12 1'))
      ctx.restore()
    }
  })
}
function draw(){
  woods(ctx,distance*scale,time)
  ctx.save();ctx.scale(scale,scale)
  particles()
  const x=W*(state==='ready'?(H>1250?.34:.27):.235)
  if(state==='ready'){
    const size=Math.min(H>1250?1.82:1.56,W/700)
    drawFox(x,floor,size,true)
    const bx=x+size*(150+12*sin(time*1.9)),by=floor-size*(100+10*sin(time*2.4))
    butterfly(bx,by,1,'#ffbc12')
  }else if(state==='walking'){
    drawFox(x+(W+190-x)*walkProgress,floor,1,false)
  }else if(state==='won'){
    santa(ctx,W*.77,floor,Math.min(1.28,H/1060,W/920),time)
  }else if(state!=='complete'){
    for(const item of obstacles)if(!item.high)obstacle(item,x+item.at-distance)
    if(!jump&&state!=='over')for(let i=0;i<6;i++){
      const t=(phase*.13+i*.17)%1
      oval(x-49-90*t,floor-19*sin(t*PI),7*t,5*t,'rgba(255,239,158,'+(1-t)+')')
    }
    for(const at of applePositions)if(at-distance<W)drawApple(x+at-distance)
    if(boost>0){
      for(let i=0;i<16;i++){
        const t=(time*2+i/16)%1
        oval(x-70-190*t,floor-altitude()-70+31*sin(i*15),28*t,4*(1-t),'#fff472')
      }
    }
    drawFox(x,floor,1,false)
    for(const item of obstacles)if(item.high)obstacle(item,x+item.at-distance)
  }
  ctx.restore()
}
let last=performance.now()
function frame(now){
  let dt=Math.min(.08,(now-last)/1000)
  last=now
  if(state!=='paused'){
    time+=dt
    if(state==='walking')walkOff(dt)
    if(state==='over')hit=Math.max(0,hit-dt)
    while(dt>0&&state==='running'){
      const delta=Math.min(1/120,dt)
      step(delta);dt-=delta
    }
  }
  draw()
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
