// Paint the woodland once at each screen size. The layers wrap as Fox runs.
export function woodland(width,height,tree) {
  const layers=[]
  const w=Math.max(1040,width/height*900), h=900
  let c, seed=1632
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const pick=a=>a[Math.floor(rand()*a.length)]
  function layer(speed,paint,wrap=true){
    const canvas=document.createElement('canvas')
    canvas.width=width; canvas.height=height
    c=canvas.getContext('2d')
    c.scale(width/w,height/h)
    for(const dx of wrap?[-w,0,w]:[0]){
      c.save(); c.translate(dx,0);seed=1632;paint();c.restore()
    }
    layers.push({canvas,speed})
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
    for(let i=0;i<80;i++){
      let a=rand()*6.28,rad=rand()*r*1.35
      leaf(x+Math.cos(a)*rad,y+Math.sin(a)*rad*.7,rand()*r/120+.35,rand()*6,pick(cols))
    }
    c.restore()
  }
  layer(0,()=>{
    c.fillStyle=gradient(0,650,'#ffac48','#ffeaa1','#fff6bf','#ffce66');c.fillRect(0,0,w,h)
    oval(.68*w,350,90,90*900*width/(w*height),'#fffde0')
    for(let i=0;i<25;i++) oval(rand()*w,260+rand()*200,60+rand()*160,4+rand()*11,'#fffae388')
  },false)
  layer(.055,()=>{
    for(let j=0;j<3;j++){
      let col=['#ffda80','#ffc060','#ef9748'][j]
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
      let col=pick(['#d66b3973','#e5863660','#f5953899'])
      shape(col,'M-19 570Q-3 353 -12 209L-79 108L-9 184L-15 0H9L4 129L70 61L10 155L22 570Z')
      c.restore()
      crown(x,y,80+rand()*70,['#ffb22e','#ffd149','#ffdf65'])
    }
  })
  layer(.32,()=>{
    for(let [u,y,r] of [[.16,174,260],[.26,72,233],[.39,-41,197],[.64,-90,224],[.78,88,214],[.86,171,231],[.98,65,205]]){
      c.save();c.globalAlpha=.69;c.translate(u*w,0);c.scale(u<.5?1:-1,1)
      c.drawImage(tree,-110,46,205,621);c.restore()
      crown(u*w,y,r,['#ed7621','#ff9c1a','#ffd032'])
    }
    for(let x=0;x<w;x+=65)crown(x,649+rand()*50,67+rand()*64,pick([['#db5727','#f07d22','#ffaf25'],['#f0871a','#ffb721','#ffda4a']]))
  })
  layer(.56,()=>{
    for(let [u,y,s] of [[.045,716,1.14],[.968,729,1.07]]){
      c.save();c.translate(w*u,y);c.scale(u<.5?s:-s,s);c.drawImage(tree,-150,-749,409,750);c.restore()
    }
    for(let [u,y,r] of [[.19,-20,232],[.07,100,196],[.31,-85,168],[.76,-75,201],[.94,80,232],[.89,-48,247],[0,34,175]])
      crown(u*w,y,r,['#ac3422','#df4716','#ff8a12'])
    for(let x=0;x<w;x+=59){
      let depth=(1+Math.cos(x/w*6.28))/2
      crown(x,712-rand()*95*depth,60+rand()*75*depth,pick([['#852434','#b73524','#f46b19'],['#b53521','#d94e14','#ff921c']]))
    }
  })
  layer(0,()=>{
    for(let i=0;i<8;i++){
      let x=w*(.41+rand()*.36)
      c.fillStyle=gradient(70,715,'#fffcd400','#fffda531','#fff8ba07')
      c.beginPath();c.moveTo(x,40);c.lineTo(x+rand()*95,40);c.lineTo(x-205,730);c.lineTo(x-414,730);c.fill()
    }
  },false)
  function tuft(x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s)
    shape(col,'M0 0Q-5 -22 -25 -31Q-11 -33 0 -20L-2 -45Q10 -36 8 -16Q16 -28 30 -26Q18 -21 12 0Z')
    c.restore()
  }
  // Keep the trail and its plants in proportion on portrait screens.
  function trailScale(){
    c.translate(0,716)
    c.scale(1,900*width/(w*height))
    c.translate(0,-716)
  }
  function mushroom(x,y,s){
    c.save();c.translate(x,y);c.scale(s,s)
    shape('#ffda88','M-10 0L-4 -31L5 -31L10 0Z')
    oval(0,-27,24,6,'#99202a')
    shape('#ff4317','M-25 -27Q-5 -73 25 -27Q0 -21 -25 -27')
    for(let [X,Y,R] of [[-11,-34,4],[0,-42,4],[9,-32,3]])oval(X,Y,R,R*.84,'#fff1ad')
    c.restore()
  }
  layer(1,()=>{
    trailScale()
    c.fillStyle=gradient(672,868,'#f99127','#ffcb5e','#eca039','#c65822','#8c2b21');c.fillRect(0,675,w,900)
    for(let i=0;i<w/4;i++)tuft(rand()*w,684,.32+rand()*.55,pick(['#ffac15','#ffcd31','#f88a0f']))
    for(let i=0;i<25;i++){
      let x=rand()*w
      oval(x,680,40,7,'#da6729')
      if(i%6===0){mushroom(x,682,.9);mushroom(x+23,684,.56)}
      else oval(x,674,14+rand()*16,6+rand()*7,'#c85830')
      tuft(x-21,687,.6,'#ffac17')
    }
    for(let i=0;i<w/3;i++){
      let x=rand()*w,y=688+rand()*136
      oval(x,y,2+rand()**4*51,1+rand()*2,pick(['#d6572140','#fff29380','#f4902255']))
      if(rand()<.23)leaf(x,y,rand()+.45,rand()-.5,pick(['#eb5418','#ffde43','#bc3c20']))
    }
  })
  layer(1.24,()=>{
    trailScale()
    c.fillStyle='#38182b';c.fillRect(0,895,w,700)
    for(let x=0;x<w;x+=48){
      let y=844+26*Math.sin(x/w*12.56-2)
      oval(x,y+56,109,91,'#591f2b')
      tuft(x,y-12,1+rand(),pick(['#9c2730','#bf3c1c']))
      if(rand()<.18)mushroom(x,y-9,1.18)
      for(let i=0;i<7;i++)leaf(x,y,3+rand()*4,rand()*3-3,pick(['#792133','#4b1b30','#ab2e25']))
      oval(x,y+73,88,72,'#38182b')
      tuft(x,y+19,1+rand(), '#38182b')
    }
  })
  return (ctx,distance)=>{
    for(let {canvas,speed} of layers){
      let dx=Math.round(distance*speed)%width
      ctx.drawImage(canvas,-dx,0)
      if(dx)ctx.drawImage(canvas,width-dx,0)
    }
  }
}
