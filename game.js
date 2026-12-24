import {woodland} from './woods.js'
const $=s=>document.querySelector(s)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const [fox,tree,log]=await Promise.all(['fox','tree','log'].map(async name=>{
  const img=new Image()
  img.src='./art/'+name+'.svg'
  await img.decode()
  return img
}))
const sin=Math.sin, PI=Math.PI
let scale,W,H,floor,woods
function resize(){
  const ratio=Math.min(devicePixelRatio,2,2400/innerWidth,1800/innerHeight)
  canvas.width=Math.round(innerWidth*ratio)
  canvas.height=Math.round(innerHeight*ratio)
  scale=Math.min(canvas.height/900,canvas.width/1040)
  W=canvas.width/scale; H=canvas.height/scale; floor=H*.796
  woods=woodland(canvas.width,canvas.height,tree)
}
resize()
let pending
window.addEventListener('resize',()=>{
  clearTimeout(pending)
  pending=setTimeout(resize,100)
})
let state='ready',lives=3,distance=0,elapsed=0,time=0,jump=0,duck=0,hit=0,phase=0
let obstacles=[],next=0,count=0,best=0
try{best=Number(localStorage.getItem('foxy-best'))||0}catch{}
const meters=()=>Math.floor(distance/90)
function hud(){
  $('#hearts').innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 32 30" opacity="${i<lives?1:.28}"><path fill="#ff4539" stroke="#ffb358" stroke-width="2" d="M16 28Q-6 12 5 4Q11 0 16 7Q21 0 27 4Q38 12 16 28Z"/><path d="M6 11Q6 7 10 7" fill="none" stroke="#fff5b2" stroke-width="3" stroke-linecap="round"/></svg>`).join('')
  $('#hearts').ariaLabel=lives+' hearts'
}
function setState(value){
  state=value
  document.body.dataset.state=value
  $('h1').textContent=value==='paused'?'Paused':'Game Over'
  $('#start span').textContent=value==='paused'?'Resume':'Play Again'
  $('#result').textContent=meters()+' m  ·  Best '+Math.max(best,meters())+' m'
  document.activeElement.blur()
}
function start(){
  if(state!=='paused'){
    lives=3;distance=elapsed=hit=duck=jump=phase=count=0
    obstacles=[]; next=Math.min(W*.75,980);hud()
    $('#meters').textContent='0 m'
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
function leap(){
  if(state==='running'&&!jump&&hit<.88){jump=.001;duck=0}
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
    if(state==='running')leap()
    else start()
  }
  if(e.code==='ArrowDown'){e.preventDefault();crouch()}
})
canvas.addEventListener('wheel',e=>{
  if(!e.ctrlKey&&e.deltaY>0){e.preventDefault();crouch()}
},{passive:false})
let touch=null
canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  if(e.pointerType==='mouse')leap()
  else{
    canvas.setPointerCapture(e.pointerId)
    touch=e.clientY
  }
}
canvas.onpointermove=e=>{
  if(e.isPrimary&&touch!==null&&e.clientY-touch>22){touch=null;crouch()}
}
canvas.onpointerup=e=>{
  if(e.isPrimary&&touch!==null){
    if(e.clientY-touch>22)crouch()
    else leap()
    touch=null
  }
}
canvas.onpointercancel=()=>touch=null
if(matchMedia('(pointer:coarse)').matches){
  $('#tips b').textContent='Tap to jump'
  $('#tips span:last-child b').textContent='Swipe down to duck'
}

const altitude=()=>195*sin(PI*jump/.99)
function step(dt){
  const old=meters(), speed=445+205*Math.min(elapsed/95,1)
  elapsed+=dt; distance+=speed*dt;phase+=speed*dt/198*2*PI
  if(meters()!==old)$('#meters').textContent=meters()+' m'
  if(jump){jump+=dt;if(jump>=.99)jump=0}
  duck=Math.max(0,duck-dt);hit=Math.max(0,hit-dt)
  // Positions are distances from Fox, independent of viewport resizing.
  while(next-distance<W){
    obstacles.push({at:next,high:count===1||(count>1&&Math.random()<.48)})
    count++
    next+=1010+Math.random()*300
  }
  while(obstacles[0].at-distance < -W*.3-130)obstacles.shift()
  for(const item of obstacles){
    const dx=item.at-distance
    if(hit||item.passed||dx < -87||dx>99)continue
    if(item.high?!duck:altitude()<64){
      item.passed=true;hit=1.3;lives--;hud()
      if(!lives){
        best=Math.max(best,meters())
        try{localStorage.setItem('foxy-best',best)}catch{}
        jump=duck=0
        setState('over')
      }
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
function obstacle(item,x){
  const y=floor-(item.high?169:78)
  if(item.high){
    for(let dx of [-33,36]){
      ctx.fillStyle='#683023';ctx.fillRect(x+dx-4,0,8,y+38)
      ctx.fillStyle='#da8536';ctx.fillRect(x+dx-2,0,3,y+38)
      for(let j=0;j<6;j++)oval(x+dx+(j%2?7:-7),y-j*14,12,5,j%2?'#a55b12':'#75901e',j%2?-.7:.7)
    }
  }
  oval(x,floor,69,9,item.high?'#9e392429':'#81221c77')
  ctx.drawImage(log,x-66,y,132,85)
}
const leaves=Array.from({length:78},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
function particles(){
  leaves.forEach(([a,b,r,d],i)=>{
    const x=((a*W-distance*(.18+r*.63)-time*29+42*sin(time*d+b*10))%W+W)%W
    const y=(H*b+time*(21+r*55))%H
    if(i>29)oval(x,y,1+r*2,1+r*2,'#fff9b5aa')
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
  woods(ctx,distance*scale)
  ctx.save();ctx.scale(scale,scale)
  particles()
  const idle=state==='ready',x=W*(idle?(H>1250?.34:.27):.235)
  if(idle){
    const size=Math.min(H>1250?1.82:1.56,W/700)
    drawFox(x,floor,size,true)
    const bx=x+size*(150+12*sin(time*1.9)),by=floor-size*(100+10*sin(time*2.4))
    for(const side of [-1,1]){
      oval(bx+side*8,by,7+4*sin(time*15),14,'#743349',side*.7)
      oval(bx+side*8,by-2,4+3*sin(time*15),10,'#ffbc12',side*.7)
      oval(bx+side*5,by+8,6,6,'#a53a24')
    }
  }else{
    for(const item of obstacles)if(!item.high)obstacle(item,x+item.at-distance)
    if(!jump&&state!=='over')for(let i=0;i<6;i++){
      const t=(phase*.13+i*.17)%1
      oval(x-49-90*t,floor-19*sin(t*PI),7*t,5*t,'rgba(255,239,158,'+(1-t)+')')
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
