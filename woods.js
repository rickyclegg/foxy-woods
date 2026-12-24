import {christmas} from './christmas.js?v=7'
import {haunted} from './haunted.js?v=7'
// Paint the woodland once at each screen size. The layers wrap as Fox runs.
export function woodland(width,height,tree,level) {
  const layers=[]
  const winter=level===2, night=level===4
  const palette=(sun,autumn,snow,twilight)=>[sun,autumn,snow,null,twilight][level]
  const w=Math.max(1040,width/height*900), h=900
  let c, seed=1632
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const pick=a=>a[Math.floor(rand()*a.length)]
  function layer(speed,paint,wrap=true,opacity=null){
    const canvas=document.createElement('canvas')
    canvas.width=width; canvas.height=height
    c=canvas.getContext('2d')
    c.scale(width/w,height/h)
    for(const dx of wrap?[-w,0,w]:[0]){
      c.save(); c.translate(dx,0);seed=1632;paint(c);c.restore()
    }
    layers.push({canvas,speed,opacity})
  }
  function shape(color,path){
    c.fillStyle=color;c.fill(new Path2D(path))
  }
  function oval(x,y,r,s,color,angle=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,s,angle,0,Math.PI*2);c.fill()
  }
  function gradient(y1,y2,...colors){
    let g=c.createLinearGradient(0,y1,0,y2)
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
    return g
  }
  function leaf(x,y,size,angle,color){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
    shape(color,'M0 0Q3 -8 13 0Q6 6 0 0');c.restore()
  }
  function crown(x,y,r,cols){
    c.save()
    c.translate(x,y)
    c.scale(1,Math.max(.65,900*width/(w*height)))
    c.translate(-x,-y)
    oval(x,y,r,.73*r,cols[0])
    for(let i=0;i<26;i++){
      let a=i*2.4,rad=r*(.71+.29*rand()), X=x+Math.cos(a)*rad,Y=y+Math.sin(a)*rad*.71
      oval(X,Y,r*(.18+.18*rand()),r*(.15+.15*rand()),cols[0])
    }
    for(let i=0;i<40;i++){
      let a=i*2.4,rad=r*rand()
      oval(x+Math.cos(a)*rad,y+Math.sin(a)*rad*.62-r*.19,r*(.12+rand()*.24),r*.2,cols[1])
    }
    if(winter){
      for(let i=-3;i<=3;i++){
        oval(x+r*i*.29,y-r*(.71-i*i*.034),r*.34,r*.19,'#f4fcff')
      }
    }
    for(let i=0;i<80;i++){
      let a=rand()*6.28,rad=rand()*r*1.35
      leaf(x+Math.cos(a)*rad,y+Math.sin(a)*rad*.7,rand()*r/120+.35,rand()*6,pick(cols))
    }
    c.restore()
  }
  function trailScale(){
    c.translate(0,716)
    c.scale(1,900*width/(w*height))
    c.translate(0,-716)
  }
  function draw(ctx,distance,time){
    for(let {canvas,speed,opacity} of layers){
      if(opacity)ctx.globalAlpha=opacity(time)
      let dx=Math.round(distance*speed)%width
      ctx.drawImage(canvas,-dx,0)
      if(dx)ctx.drawImage(canvas,width-dx,0)
      if(opacity)ctx.globalAlpha=1
    }
  }
  // Release old backing buffers before drawing a new season on mobile.
  draw.dispose=()=>{for(const {canvas} of layers)canvas.width=0}
  if(level===5){
    christmas({layer,shape,oval,gradient,rand,w,trailScale})
    return draw
  }
  if(level===3){
    haunted({layer,shape,oval,gradient,rand,w,trailScale})
    return draw
  }

  layer(0,()=>{
    c.fillStyle=gradient(0,650,...palette(['#55cfe2','#93e4fa','#fffac8','#ffe592'],['#ffac48','#ffeaa1','#fff6bf','#ffce66'],['#427fbf','#91d8f7','#ffe6d8','#bfe9ff'],['#19164e','#443584','#9861bd','#ff99af']));c.fillRect(0,0,w,h)
    if(night){
      for(let i=0;i<145;i++)oval(rand()*w,rand()*480,1+rand(),1.5,'#fffadd')
      c.shadowColor='#92fbff';c.shadowBlur=42
    }
    oval(.59*w,325,90,90*900*width/(w*height),night?'#dcffff':'#fffde0')
    c.shadowBlur=0
    for(let i=0;i<25;i++) oval(rand()*w,260+rand()*200,60+rand()*160,4+rand()*11,palette('#fffae388','#fffae388','#fffffe66','#ffbaff22'))
  },false)
  layer(.055,()=>{
    for(let j=0;j<3;j++){
      let col=palette(['#ace5ab','#7ac698','#479e86'],['#ffda80','#ffc060','#ef9748'],['#b2d6e7','#87b7d7','#578ab2'],['#9264bb','#644c9f','#503289'])[j]
      for(let x=0;x<w;x+=18+rand()*32){
        let y=420+Math.sin(x/w*12.56+j)*54+rand()*110+j*74
        c.save();c.translate(x,y);c.scale(.5+rand()*.55,1)
        shape(col,'M0 0L21 50L12 46L39 88L24 83L62 145L43 139L90 219H-90L-45 139L-62 145L-24 83L-40 88L-14 46L-22 50Z')
        c.restore()
        oval(x,y+225,92,105,col)
      }
    }
  })
  layer(.16,()=>{
    for(let x=0;x<w;x+=60+rand()*85){
      let y=120+rand()*200+Math.sin(x/w*6.28-1.6)*84
      c.save();c.translate(x,y);c.scale(rand()>.5?1:-1,1)
      let col=pick(palette(['#37958273','#50916a60','#88b85799'],['#d66b3973','#e5863660','#f5953899'],['#567eaa73','#51739760','#678ab199'],['#34286699','#51377699','#63519999']))
      shape(col,'M-19 570Q-3 353 -12 209L-79 108L-9 184L-15 0H9L4 129L70 61L10 155L22 570Z')
      c.restore()
      crown(x,y,80+rand()*70,palette(['#85c73e','#b7e851','#ddfa65'],['#ffb22e','#ffd149','#ffdf65'],['#85bada','#d7f6ff','#f9ffff'],['#443793','#7351bc','#b681ff']))
    }
  })
  if(winter)layer(.24,()=>{
    for(let x=0;x<w;x+=130+rand()*90){
      c.save()
      c.translate(x,690)
      c.scale(.75,.46+rand()*.53)
      for(let i=0;i<4;i++){
        c.save()
        c.translate(0,-170-i*92)
        c.scale(1-i*.14,1)
        shape('#29648a','M0 -169Q-43 -59 -147 36L-94 24L-113 56L0 36L106 57L87 25L142 37Q44 -58 0 -169')
        shape('#eafaff','M0 -171Q-50 -53 -140 14Q-104 33 -61 -10Q-54 19 -13 -17Q17 27 52 -9Q87 28 140 15Q55 -57 0 -171')
        c.restore()
      }
      c.restore()
    }
  })
  layer(.32,()=>{
    for(let [u,y,r] of [[.16,174,260],[.26,72,233],[.39,-41,197],[.64,-90,224],[.78,88,214],[.86,171,231],[.98,65,205]]){
      c.save();c.globalAlpha=.69;c.translate(u*w,0);c.scale(u<.5?1:-1,1)
      c.drawImage(tree,-110,46,205,621);c.restore()
      crown(u*w,y,r,palette(['#348344','#69b739','#c8e442'],['#ed7621','#ff9c1a','#ffd032'],['#5389ac','#a2d5ef','#eaffff'],['#282765','#47378e','#8860ce']))
    }
    for(let x=0;x<w;x+=65)crown(x,649+rand()*50,67+rand()*64,pick([palette(['#348351','#6dab38','#afe54c'],['#db5727','#f07d22','#ffaf25'],['#48839b','#c7ebff','#f9ffff'],['#263777','#50469e','#8285f3']),palette(['#71aa23','#a2d737','#f1ff80'],['#f0871a','#ffb721','#ffda4a'],['#5897be','#b2def2','#eaffff'],['#354893','#715ac2','#b99aff'])]))
  })
  layer(.56,()=>{
    for(let [u,y,s] of [[.045,716,1.14],[.968,729,1.07]]){
      c.save();c.translate(w*u,y);c.scale(u<.5?s:-s,s);c.drawImage(tree,-150,-749,409,750);c.restore()
    }
    for(let [u,y,r] of [[.19,-20,232],[.07,100,196],[.31,-85,168],[.76,-75,201],[.94,80,232],[.89,-48,247],[0,34,175]])
      crown(u*w,y,r,palette(['#13533b','#258344','#8bc937'],['#ac3422','#df4716','#ff8a12'],['#31587f','#71adcf','#dbf5ff'],['#141841','#292469','#6851a9']))
    for(let x=0;x<w;x+=59){
      let depth=(1+Math.cos(x/w*6.28))/2
      crown(x,712-rand()*95*depth,60+rand()*75*depth,pick([palette(['#0c4943','#237739','#73b536'],['#852434','#b73524','#f46b19'],['#2b6188','#8ebde4','#eefaff'],['#121947','#2a2d74','#755bca']),palette(['#176443','#489532','#95c947'],['#b53521','#d94e14','#ff921c'],['#4478aa','#abd8f3','#ffffff'],['#19336a','#375298','#46bec8'])]))
    }
  })
  layer(0,()=>{
    for(let i=0;i<8;i++){
      let x=w*(.41+rand()*.36)
      c.fillStyle=gradient(70,715,...palette(['#fffcd400','#fffda531','#fff8ba07'],['#fffcd400','#fffda531','#fff8ba07'],['#fffcd400','#fffda531','#fff8ba07'],['#cac8ff00','#cecaff22','#cecaff00']))
      c.beginPath();c.moveTo(x,40);c.lineTo(x+rand()*95,40);c.lineTo(x-205,730);c.lineTo(x-414,730);c.fill()
    }
  },false)
  function tuft(x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s)
    shape(col,'M0 0Q-5 -22 -25 -31Q-11 -33 0 -20L-2 -45Q10 -36 8 -16Q16 -28 30 -26Q18 -21 12 0Z')
    c.restore()
  }
  function mushroom(x,y,s){
    c.save();c.translate(x,y);c.scale(s,s)
    if(winter){
      oval(0,-5,32,16,'#92c2e4')
      oval(0,-11,31,14,'#ffffff')
      c.restore();return
    }
    if(level===0){
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3
        oval(12*Math.cos(a),-20+12*Math.sin(a),11,7,s<.8?'#ff81ad':'#fffdeb',a)
      }
      oval(0,-20,8,8,'#ffaf16')
      c.restore();return
    }
    if(night){c.shadowColor='#45ffef';c.shadowBlur=22}
    shape(night?'#beffff':'#ffda88','M-10 0L-4 -31L5 -31L10 0Z')
    oval(0,-27,24,6,'#99202a')
    shape(night?'#26edda':'#ff4317','M-25 -27Q-5 -73 25 -27Q0 -21 -25 -27')
    for(let [X,Y,R] of [[-11,-34,4],[0,-42,4],[9,-32,3]])oval(X,Y,R,R*.84,'#fff1ad')
    c.restore()
  }
  layer(1,()=>{
    trailScale()
    c.fillStyle=gradient(672,868,...palette(['#eca451','#ffdf8a','#c98b49','#8c5923','#694024'],['#f99127','#ffcb5e','#eca039','#c65822','#8c2b21'],['#cae7fb','#f8ffff','#bee9fa','#7eb9e1','#447cba'],['#6b5ab7','#ba9bee','#8267bc','#48367a','#291b50']));c.fillRect(0,675,w,900)
    for(let i=0;i<w/4;i++)tuft(rand()*w,684,.32+rand()*.55,pick(palette(['#77bb1e','#b5e132','#569c23'],['#ffac15','#ffcd31','#f88a0f'],['#87c3de','#b5e4fc','#ffffff'],['#3f63b3','#46a9c4','#7058be'])))
    for(let i=0;i<25;i++){
      let x=rand()*w
      oval(x,680,40,7,palette('#99722c','#da6729','#8ebadb','#4f3b7e'))
      if(i%(level===1?6:3)===0){mushroom(x,682,.9);mushroom(x+23,684,.56)}
      else oval(x,674,14+rand()*16,6+rand()*7,palette('#b9804b','#c85830','#aac7e0','#6f56a6'))
      tuft(x-21,687,.6,palette('#8ebe24','#ffac17','#eaffff','#519cdf'))
    }
    for(let i=0;i<w/3;i++){
      let x=rand()*w,y=688+rand()*136
      oval(x,y,2+rand()**4*51,1+rand()*2,pick(palette(['#aa602140','#fff29380','#c7783255'],['#d6572140','#fff29380','#f4902255'],['#68b0e140','#ffffffdd','#6c9edf55'],['#513d8540','#edcaff80','#b399fe55'])))
      if(rand()<.23)leaf(x,y,rand()+.45,rand()-.5,pick(palette(['#94af18','#ffda43','#6b7920'],['#eb5418','#ffde43','#bc3c20'],['#89c4e3','#ffffff','#a2d6ff'],['#42caca','#a6dcff','#5740ac'])))
    }
  })
  layer(1.24,()=>{
    trailScale()
    c.fillStyle=palette('#0c3029','#38182b','#18345d','#0c1030');c.fillRect(0,895,w,700)
    for(let x=0;x<w;x+=48){
      let y=844+26*Math.sin(x/w*12.56-2)
      oval(x,y+56,109,91,palette('#134830','#591f2b','#416a98','#161c44'))
      tuft(x,y-12,1+rand(),pick(palette(['#387323','#609622'],['#9c2730','#bf3c1c'],['#91cced','#d7efff'],['#244880','#2f6e8e'])))
      if(winter)oval(x,y-29,66,17,'#ecfaff')
      if(rand()<.18)mushroom(x,y-9,1.18)
      for(let i=0;i<7;i++)leaf(x,y,3+rand()*4,rand()*3-3,pick(palette(['#125237','#133f32','#278344'],['#792133','#4b1b30','#ab2e25'],['#40789f','#21597f','#5ca5ca'],['#192056','#141944','#353574'])))
      oval(x,y+73,88,72,palette('#0c3029','#38182b','#18345d','#0c1030'))
      tuft(x,y+19,1+rand(), palette('#0c3029','#38182b','#18345d','#0c1030'))
    }
  })
  return draw
}
