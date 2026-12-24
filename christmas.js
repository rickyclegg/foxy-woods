// Art for the Christmas finale. The bulbs move at the same speed as the firs.
export function christmas({layer,shape,oval,gradient,rand,w,trailScale}){
  layer(0,c=>{
    c.fillStyle=gradient(0,690,'#0d154b','#224486','#397bb2','#8dded7','#e6b2ea')
    c.fillRect(0,0,w,900)
    for(let i=0;i<165;i++)oval(rand()*w,rand()*470,1+rand(),1.6,'#fffbe7')
    c.save()
    const {a,d}=c.getTransform()
    c.translate(w*.58,187);c.scale(1,a/d)
    c.shadowColor='#b3faff';c.shadowBlur=60
    oval(0,0,77,77,'#fffad6')
    c.restore()
  },false)
  layer(.09,c=>{
    for(let x=0;x<w;x+=315){
      c.save();c.translate(x,626);c.scale(1,.57+rand()*.54)
      shape('#5178af','M-388 60L-46 -280L0 -336L71 -235L389 60Z')
      shape('#c5eeff','M-106 -221L-46 -280L0 -336L104 -204L51 -227L44 -203L-9 -258L-37 -225L-47 -242Z')
      c.restore()
    }
  })
  layer(.21,c=>{
    for(let x=0;x<w;x+=50+rand()*50){
      c.save();c.translate(x,700);c.scale(.7+rand()*.6,.52+rand()*.66)
      shape('#245686','M0 -380L54 -238L35 -249L76 -157L52 -169L112 8H-115L-56 -165L-73 -151L-34 -252L-51 -237Z')
      c.restore()
    }
    for(let x=70;x<w;x+=310){
      c.save();c.translate(x,648)
      shape('#85384f','M-70 0V-90L0 -162L70 -90V0Z')
      c.fillStyle='#66284a';c.fillRect(31,-166,24,67)
      shape('#fffafa','M-95 -77L0 -174L95 -77L78 -73L0 -143L-75 -70Z')
      c.shadowColor='#ffb640';c.shadowBlur=24
      c.fillStyle='#ffe483'
      for(const side of [-1,1])for(let i=0;i<2;i++)c.fillRect(side*38-14+i*16,-71,12,30)
      oval(0,-105,11,11,'#ffe483')
      c.restore()
    }
  })
  const bulbs=['#ff3352','#ffc32e','#78ffbf','#ff6be6','#59dfff']
  const firs=Array.from({length:Math.round(w/385)},(_,i)=>[w*(i+.26)/Math.round(w/385),.75+rand()*.43])
  function decorate(c,lightsOnly){
    firs.forEach(([x,s],tree)=>{
      c.save();c.translate(x,672);c.scale(s,s)
      if(!lightsOnly){
        c.fillStyle='#472342';c.fillRect(-28,-160,56,170)
      }
      for(let i=0;i<4;i++){
        c.save();c.translate(0,-78-i*112);c.scale(1-.14*i,1-.09*i)
        if(!lightsOnly){
          shape('#073451','M0 -235Q-75 -89 -198 0L-96 -11L-120 22L0 8L105 22L95 -6L198 0Q75 -89 0 -235')
          shape('#09615b','M0 -235Q-75 -89 -198 0Q-100 -63 -132 -19Q-66 -52 -83 -20Q-11 -51 0 -22Q40 -56 99 -18L89 -40L198 0Q75 -89 0 -235')
          shape('#d6f6ff','M0 -235Q-67 -100 -176 -21Q-126 -18 -82 -60Q-65 -42 -17 -75Q38 -36 85 -58Q132 -17 176 -21Q67 -100 0 -235')
          c.lineWidth=4;c.strokeStyle='#0a223c'
          c.stroke(new Path2D('M-151 -50Q0 41 151 -50'))
        }
        const {a,d}=c.getTransform()
        const aspect=Math.min(1,a/d)
        for(let j=-4;j<=4;j++){
          const color=bulbs[(j+5+i+tree)%bulbs.length]
          const u=j*36,v=2-j*j*2.6
          c.shadowColor=color;c.shadowBlur=lightsOnly?24:10
          oval(u,v,lightsOnly?11:8,(lightsOnly?13:10)*aspect,color)
          oval(u-2,v-3*aspect,4,4*aspect,'#fffbdc')
          c.shadowBlur=0
        }
        c.restore()
      }
      c.translate(0,-579)
      const {a,d}=c.getTransform()
      c.scale(1,Math.min(1,a/d))
      c.shadowColor='#ffcb32';c.shadowBlur=23
      shape('#ffdf53','M0 -34L9 -11L34 -10L15 5L21 29L0 16L-21 29L-15 5L-34 -10L-9 -11Z')
      c.restore()
    })
  }
  layer(.58,c=>decorate(c,false))
  layer(.58,c=>decorate(c,true),true,t=>.38+.34*Math.sin(t*3))
  layer(1,c=>{
    trailScale()
    c.fillStyle=gradient(665,860,'#cffaff','#fff','#99cbee','#5384c4','#19325c')
    c.fillRect(0,665,w,1000)
    for(let x=0;x<w;x+=42)oval(x,667,70,16+rand()*21,'#e0faff')
    for(let i=0;i<140;i++)oval(rand()*w,690+rand()*103,2+rand()**3*48,2,rand()<.5?'#78aeed66':'#fff')
  })
  layer(1.22,c=>{
    trailScale()
    c.fillStyle='#092542';c.fillRect(0,835,w,900)
    for(let x=0;x<w;x+=51){
      const y=853+rand()*22
      oval(x,y,86,61,'#123758')
      oval(x,y-40,67,19,'#bce6ff')
      for(let j=-2;j<3;j++)oval(x+14*j,y,11,37,'#07524c',j*.54)
      for(let j=-1;j<2;j++)oval(x+12*j,y-21+9*Math.abs(j),8,8,'#f83350')
    }
  })
}

function artist(c,ink){
  c.lineJoin='round';c.lineCap='round'
  function fill(color,width){
    c.fillStyle=color;c.fill()
    if(width){c.strokeStyle=ink;c.lineWidth=width;c.stroke()}
  }
  function path(data,color,width=4){
    const p=new Path2D(data)
    c.fillStyle=color;c.fill(p)
    if(width){c.strokeStyle=ink;c.lineWidth=width;c.stroke(p)}
  }
  function oval(x,y,w,h,color,width=0,angle=0){
    c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);fill(color,width)
  }
  return {path,oval}
}

export function reindeer(c,x,y,t){
  c.save();c.translate(x,y+5*Math.sin(t*6));c.scale(.86,.86)
  const ink='#442035',fur='#bd6133',cream='#ffdd9f'
  const {path,oval}=artist(c,ink)
  for(let i=0;i<6;i++){
    const f=(t*1.5+i/6)%1
    oval(88+105*f,12+Math.sin(i*7)*22,5*(1-f),8*(1-f),'#ffeb7d')
  }
  oval(79,-7,22,11,cream,4,-.48)
  for(const sign of [-1,1])for(const far of [1,-1]){
    c.save();c.translate(9+sign*38,17)
    c.rotate(-sign*(.89+.35*Math.sin(t*9+far*1.7)))
    path('M-10 -7L-7 44H8L11 -7Z',far===1?fur:'#854029')
    oval(0,43,10,8,ink)
    c.restore()
  }
  oval(15,5,65,35,fur,5)
  oval(12,23,43,12,cream)
  path('M-14 -32L-5 -10Q20 18 63 -14L54 -23Z','#e8383e')
  path('M-53 10L-74 -33L-33 -46L-6 7Q-10 41 -44 25Z',fur)
  path('M-61 -6L-25 -24L-19 -13L-54 7Z','#158a67')
  oval(-42,5,9,10,'#ffdb46',3)
  for(const s of [-1,1]){
    c.save();c.translate(-58+s*14,-54);c.scale(s,1)
    for(const [color,width] of [[ink,14],['#e79246',7]]){
      c.strokeStyle=color;c.lineWidth=width
      c.stroke(new Path2D('M0 0Q23 -18 29 -53M20 -30L12 -49M27 -41L43 -48'))
    }
    c.restore()
  }
  oval(-23,-55,22,11,fur,4,-.42)
  oval(-61,-38,40,34,fur,5)
  oval(-88,-24,27,18,cream,3)
  oval(-68,-43,8,11,ink)
  oval(-70,-47,3,4,'white')
  c.shadowColor='#ff1633';c.shadowBlur=18
  oval(-110,-30,13,12,'#ff243f',3)
  oval(-114,-34,4,3,'white')
  c.restore()
}

export function santa(c,x,y,size,t){
  c.save();c.translate(x,y);c.scale(size,size)
  const ink='#4c2033',red='#e82039',snow='#fffaf1'
  const {path,oval}=artist(c,ink)
  oval(0,0,135,14,'#314c8559')
  for(const [x,s,color] of [[-136,1,'#078569'],[-194,.7,'#e63955']]){
    c.save();c.translate(x,0);c.scale(s,s)
    path('M-34 0V-62H34V0Z',color)
    path('M-38 -62H38V-48H-38Z',color)
    c.fillStyle='#ffcf49';c.fillRect(-6,-62,12,62)
    for(const side of [-1,1])oval(12*side,-70,15,7,'#ffdb4e',2,-side*.48)
    c.restore()
  }
  for(const side of [-1,1]){
    oval(side*38,-27,24,28,red,5)
    oval(side*45,-12,32,14,'#281d36',5)
  }
  c.save()
  c.translate(-65,-143)
  c.rotate(-.84+.26*Math.sin(5*t))
  oval(0,-32,24,54,red,5)
  oval(0,-95,23,30,'#008269',5)
  oval(21,-88,11,15,'#008269',4)
  oval(0,-69,28,13,snow,4)
  c.restore()
  oval(79,-115,27,56,red,5,-.3)
  oval(95,-72,21,27,'#008269',4)
  oval(92,-88,25,13,snow,4)
  path('M-72 -145Q-108 -65 -71 -46Q0 -28 76 -46Q105 -96 63 -156Z',red,6)
  path('M-84 -86Q0 -71 84 -86V-65Q0 -48 -84 -65Z','#2e1831')
  path('M-20 -87H20V-55H-20Z','#ffce32')
  path('M-11 -79H11V-64H-11Z',ink,0)
  oval(0,-44,83,13,snow,4)
  c.translate(0,3*Math.sin(t*3))
  path('M-77 -206Q-99 -151 -69 -139Q-70 -106 -38 -108Q0 -63 39 -108Q73 -105 70 -136Q105 -162 72 -211Z',snow,5)
  oval(0,-199,73,56,'#ffbf8f',4)
  for(const s of [-1,1]){
    oval(s*47,-185,15,10,'#ff8178')
    oval(s*28,-215,16,6,snow,0,s*.13)
    oval(s*26,-201,6,8,ink)
    oval(s*28,-204,2.6,3,'white')
  }
  oval(0,-158,21,21,ink)
  oval(0,-149,13,8,'#f37979')
  for(const s of [-1,1])oval(s*24,-174,30,13,snow,2,s*.18)
  oval(0,-185,17,12,'#ff8862',3)
  path('M-70 -236Q-38 -358 61 -305Q92 -286 111 -239L53 -255L67 -230Z',red,5)
  oval(108,-238,23,24,snow,4)
  path('M-80 -255Q-85 -219 -64 -224Q0 -243 68 -224Q90 -220 78 -255Q5 -281 -80 -255Z',snow,5)
  c.restore()
}
