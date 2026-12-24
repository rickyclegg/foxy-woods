// Painted at the same trail height as the woods so jumps and slides line up.
export function desert({layer,shape,oval,gradient,rand,w,trailScale}){
  layer(0,c=>{
    c.fillStyle=gradient(0,670,'#50409c','#e57798','#ffbb60','#ffea99')
    c.fillRect(0,0,w,900)
    c.save()
    c.translate(.64*w,345)
    const {a,d}=c.getTransform()
    c.scale(1,a/d)
    c.shadowColor='#ffdc5a';c.shadowBlur=50
    oval(0,0,120,120,'#fff2a5')
    c.restore()
    for(let i=0;i<28;i++)oval(rand()*w,100+rand()*370,50+rand()*150,2+rand()*6,'#ffddb74d')
  },false)
  layer(.08,c=>{
    for(let x=0;x<w;x+=170+220*rand()){
      c.save();c.translate(x,670);c.scale(.7+rand(),.55+rand()*.75)
      shape('#b65567','M-220 0L-92 -114L-66 -231L-46 -234L-36 -311L42 -311L50 -290L75 -287L87 -163L125 -141L136 -68L246 0Z')
      shape('#de7159','M-36 -311L42 -311L29 -279L20 -103L-33 -80L-48 -161L-68 -124L-46 -234Z')
      shape('#fb995d','M-36 -311H42L-32 -295L-44 -245ZM-62 -225L34 -243L-64 -208Z')
      c.restore()
    }
  })
  function dune(y,offset,light,dark){
    layer(offset,c=>{
      for(let x=0;x<w;x+=w/2){
        const r=w/2
        c.save();c.translate(x,y+rand()*60);c.scale(r/500,1)
        shape(light,'M-500 60Q-300 10 -80 -70Q0 -98 98 -45Q250 40 500 80V380H-500Z')
        shape(dark,'M-56 -77Q136 -41 132 96L500 79Q273 50 98 -45Q0 -98 -56 -77')
        c.restore()
      }
    })
  }
  dune(521,.17,'#f79645','#ca5150')
  dune(610,.32,'#ffc35b','#dd6553')
  function cactus(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s)
    c.lineCap='round';c.lineJoin='round'
    for(const [color,width] of [['#184446',44],['#328369',34],['#84bc63',9]]){
      c.strokeStyle=color;c.lineWidth=width
      c.stroke(new Path2D('M0 0V-214M0 -84Q-68 -84 -68 -120V-157M0 -134Q64 -134 64 -170V-195'))
      c.translate(-4,0)
    }
    for(let i=-1;i<2;i++)oval(12+i*11,-245,8,15,'#ff476b',i*.6)
    oval(12,-236,9,8,'#ffca41')
    c.restore()
  }
  layer(.68,c=>{
    trailScale()
    for(let x=70;x<w;x+=280+rand()*200){
      cactus(c,x,686,.62+rand()*.8)
      cactus(c,x+98,683,.39)
    }
  })
  layer(1,c=>{
    trailScale()
    c.fillStyle=gradient(670,858,'#ffb844','#ffdc86','#fe9f48','#b73e3b')
    c.fillRect(0,675,w,1000)
    for(let i=0;i<220;i++)oval(rand()*w,681+rand()*130,rand()**3*47+2,1+rand()*3,i%2?'#ffec9766':'#d85b343d')
    for(let i=0;i<36;i++){
      const x=rand()*w
      oval(x,675,22,9,'#b65239');oval(x-3,672,18,5,'#ed8450')
    }
  })
  layer(1.22,c=>{
    trailScale()
    c.fillStyle='#60233e';c.fillRect(0,848,w,900)
    for(let x=0;x<w;x+=52){
      const y=850+rand()*35
      oval(x,y,84,64,'#863049')
      oval(x,y+17,74,61,'#562040')
      for(let j=-2;j<3;j++)oval(x+13*j,y-34,9,31+rand()*23,'#322039',j*.56)
    }
  })
}
