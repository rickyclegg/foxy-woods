// A scalloped web shared by the tree canopy, spider silk and log piles.
function web(c,x,y,rx,ry,color,width){
  c.save()
  c.translate(x,y)
  c.strokeStyle=color
  c.lineWidth=width
  c.beginPath()
  const step=Math.PI/5
  for(let i=0;i<10;i++){
    const a=i*step
    c.moveTo(0,0)
    c.lineTo(rx*Math.cos(a),ry*Math.sin(a))
    for(const r of [.25,.48,.71,.94]){
      c.moveTo(rx*r*Math.cos(a),ry*r*Math.sin(a))
      c.quadraticCurveTo(rx*r*.77*Math.cos(a+step/2),ry*r*.77*Math.sin(a+step/2),
        rx*r*Math.cos(a+step),ry*r*Math.sin(a+step))
    }
  }
  c.stroke()
  c.restore()
}

export function webLog(c,x,y,size){
  web(c,x+size*.16,y-33,size*.36,34,'#f0f9ffed',1.8)
  web(c,x-size*.28,y-24,size*.21,21,'#dfedffcf',1.35)
}

export function spider(c,x,y,time){
  c.save()
  y+=6*Math.sin(4*time)
  c.strokeStyle='#ecffff'
  c.lineWidth=3
  c.beginPath();c.moveTo(x,0);c.lineTo(x,y);c.stroke()
  web(c,x,14,143,142,'#ddfaffaf',2)
  c.translate(x,y)
  c.lineJoin='round';c.lineCap='round'
  function oval(x,y,w,h,color){
    c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI)
    c.fillStyle=color;c.fill()
  }
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    for(let i=0;i<4;i++){
      const bend=8*Math.sin(time*8+i)
      const leg=new Path2D(`M25 ${i*12-29} L${65+i*7} ${i*24-77+bend} L${108-i*5} ${i*25-33+bend}`)
      for(const [color,width] of [['#ceacff',15],['#150e29',11],['#562161',4]]){
        c.lineWidth=width;c.strokeStyle=color;c.stroke(leg)
      }
    }
    c.restore()
  }
  oval(0,-24,55,55,'#c58aff')
  oval(0,-24,51,51,'#271036')
  c.fillStyle='#ef3473';c.fill(new Path2D('M-21 -65H21L-14 -27H14Z'))
  oval(0,11,49,41,'#100a21')
  for(const side of [-1,1]){
    c.fillStyle='#fbf5ff'
    c.fill(new Path2D(`M${side*6} 38L${side*12} 57L${side*20} 37Z`))
    c.shadowColor='#ff1847';c.shadowBlur=12
    oval(side*34,-14,6,7,'#ff4161')
    oval(side*19,7,15,17,'#ff3858')
    c.shadowBlur=0
    oval(side*19,8,8,11,'#100621')
    oval(side*19-3,2,4,4,'white')
  }
  c.restore()
}

export function haunted({layer,shape,oval,gradient,rand,w,trailScale}){
  layer(0,c=>{
    c.fillStyle=gradient(0,710,'#100e31','#51286b','#bf5482','#6a89ad','#46ccc6')
    c.fillRect(0,0,w,900)
    for(let i=0;i<150;i++)oval(rand()*w,rand()*450,1.5,2,'#fff4dfaa')
    c.save()
    const {a,d}=c.getTransform()
    c.translate(.56*w,232);c.scale(1,a/d)
    c.shadowColor='#ff5451';c.shadowBlur=75
    oval(0,0,109,109,'#ff986c')
    c.shadowBlur=0
    for(const [x,y,r] of [[52,-32,23],[34,-59,9],[-45,51,19],[-70,22,8]])oval(x,y,r,r,'#e67467')
    c.restore()
    for(let i=0;i<20;i++)oval(rand()*w,120+rand()*320,rand()*180+50,rand()*9+3,'#3b195954')
  },false)
  layer(.09,c=>{
    for(let x=0;x<w;x+=58){
      const y=450+90*rand()
      c.save();c.translate(x,y)
      shape('#3a235d','M-9 235L-6 40L-49 -31L-9 16L0 -130L7 -38L49 -82L7 -8L13 240Z')
      c.restore()
    }
    c.save();c.translate(.55*w,508)
    oval(0,154,460,191,'#24193f')
    for(const [x,y,s] of [[-80,0,.88],[71,10,.75],[0,-24,1.26]]){
      c.save();c.translate(x,y);c.scale(s,s);c.rotate(x*.0014)
      shape('#201331','M-40 45L-44 -80L-64 -74L-27 -134L0 -215L23 -135L59 -81L41 -85L44 42Z')
      shape('#ae486c','M-49 -85L-22 -134L0 -215L-13 -130Z')
      for(const dx of [-20,14]){
        c.fillStyle='#ffb856';c.fillRect(dx,-62,10,24);c.fillRect(dx,-26,10,17)
      }
      c.restore()
    }
    c.restore()
  })
  function tree(c,x,scale,color,face){
    c.save();c.translate(x,680);c.scale(scale,Math.abs(scale))
    shape(color,`M-160 0L-61 -47L-28 -236L-75 -352L-204 -409L-231 -505L-279 -542L-209 -513L-175 -435L-132 -409L-164 -509L-101 -630L-131 -510L-91 -407L-42 -380L-75 -536L-51 -701L-138 -863L-84 -826L-2 -704L-14 -550L53 -624L88 -799L93 -632L166 -675L51 -552L-1 -448L38 -319L154 -413L158 -491L209 -572L182 -491L180 -415L271 -458L196 -394L149 -362L60 -256L81 -79L137 -20L211 0L84 -6L28 -27L55 8L-19 -9Z`)
    if(face){
      shape('#4d325d','M-92 0L-53 -37L-18 -220L-48 -343L-5 -249L0 -136L20 -94L10 -154L44 -80L5 -94Z M46 -312L159 -407L58 -290L65 -188Z')
      c.shadowBlur=18;c.shadowColor='#fd395b'
      shape('#ff9763','M-18 -278L10 -254Q-17 -249 -18 -278M24 -253L49 -281Q54 -252 24 -253M-16 -231L3 -221L7 -230L21 -218L29 -231L38 -227L56 -246Q35 -172 -16 -231')
      c.shadowBlur=0
      web(c,-128,-381,81,86,'#ccbeea6b',2)
    }
    c.restore()
  }
  layer(.21,c=>{
    for(let x=25;x<w;x+=180+rand()*130)tree(c,x,.57+rand()*.33,'#211938a8',false)
  })
  layer(.37,c=>{
    c.fillStyle=gradient(340,690,'#499eae00','#95fff98a','#14253f')
    c.fillRect(0,340,w,360)
    for(let x=15;x<w;x+=68+rand()*75){
      c.save();c.translate(x,682);c.rotate(rand()*.42-.21)
      c.scale(.65+rand()*.42,.55+rand()*.62)
      shape('#23304a','M-37 0V-88Q-30 -135 0 -120Q39 -117 36 -74V0Z')
      shape('#52607b','M-33 -12V-88Q-25 -131 8 -117Q-27 -105 -23 -73L-25 -12Z')
      c.fillStyle='#131d34';c.fillRect(-4,-92,8,58);c.fillRect(-19,-75,38,8)
      c.restore()
    }
  })
  layer(.59,c=>{
    tree(c,.11*w,1,'#170e2b',true)
    tree(c,.9*w,-1.12,'#170e2b',true)
    for(let i=0;i<19;i++)oval(rand()*w,641+rand()*20,130,8+rand()*13,'#8ef2ec29')
  })
  layer(1,c=>{
    trailScale()
    c.fillStyle=gradient(666,860,'#2a4d68','#8da6bb','#45416b','#1a1337')
    c.fillRect(0,666,w,1200)
    for(let i=0;i<220;i++)oval(rand()*w,680+rand()*119,rand()**3*42+1,1+rand()*2,i%2?'#d4ffff49':'#2c184b51')
    for(let x=0;x<w;x+=26)oval(x,669,31,10+rand()*27,'#191431')
    for(let x=30;x<w;x+=240+rand()*180){
      c.save();c.translate(x,646)
      c.fillStyle='#38464c';c.fillRect(-5,-38,10,16)
      for(let j=-1;j<=1;j++)oval(j*18,0,20,27,j?'#cb4028':'#ed6429')
      c.shadowBlur=8;c.shadowColor='#ffbe28'
      shape('#fff06d','M-28 -17L-8 -6L-25 -3ZM28 -17L8 -6L25 -3ZM-25 3L-11 10L-6 6L3 12L9 6L13 10L26 3Q6 36 -25 3')
      c.restore()
    }
  })
  layer(1.22,c=>{
    trailScale()
    c.fillStyle='#0d0920';c.fillRect(0,844,w,900)
    for(let x=0;x<w;x+=39){
      const y=847+rand()*25
      oval(x,y,78,53,'#0d0920')
      for(let j=-2;j<3;j++)oval(x+13*j,y-32,7,26+rand()*24,'#0d0920',j*.57)
      if(rand()<.18)for(const side of [-1,1])oval(x+side*12,y-9,8,4,'#a5ff72',-side*.48)
    }
  })
}
