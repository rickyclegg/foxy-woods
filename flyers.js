// Coordinates are relative to the centre of the flying obstacle.
function paint(ctx,path,fill,stroke='#19203e',width=4){
  const p=new Path2D(path)
  ctx.fillStyle=fill
  ctx.fill(p)
  if(width){
    ctx.strokeStyle=stroke
    ctx.lineWidth=width
    ctx.stroke(p)
  }
}
function disc(ctx,x,y,w,h,fill,angle=0){
  ctx.beginPath()
  ctx.ellipse(x,y,w,h,angle,0,Math.PI*2)
  ctx.fillStyle=fill
  ctx.fill()
}

export function bird(ctx,x,y,time,crow){
  const flap=Math.sin(time*(crow?8:12))
  const plumage=crow?'#242239':'#2374cd'
  const highlight=crow?'#504972':'#55dcff'
  const ink=crow?'#120f21':'#182344'
  ctx.save()
  ctx.translate(x,y+flap*5)
  ctx.lineJoin='round'
  function wing(far){
    ctx.save()
    ctx.translate(5,3)
    ctx.rotate(-.42+flap*.72+(far?-.45:0))
    ctx.scale(far?.84:1,1)
    paint(ctx,'M-6 6Q14 -28 43 -34L116 -50Q112 -33 89 -23L110 -25Q99 -6 77 -4L93 -2Q83 12 55 13L66 19Q20 35 -6 6Z',far?ink:plumage,ink)
    paint(ctx,'M6 3Q18 -21 51 -29L89 -39L55 -17L71 -20L39 0L54 -3Q34 13 6 3',far?plumage:highlight,ink,0)
    ctx.restore()
  }
  wing(true)
  paint(ctx,'M36 6L113 7L100 17L111 26L88 28L97 39L28 29Z',plumage,ink)
  paint(ctx,'M-55 5Q-69 -35 -33 -50L-4 -71L-9 -52L12 -59L3 -37L18 -12L70 14Q52 50 -7 47Q-44 44 -55 5Z',plumage,ink)
  paint(ctx,'M-53 -10Q-24 18 -8 -9L-5 12L29 34Q-30 61 -53 -10',crow?'#393552':'#eefaff',ink,0)
  paint(ctx,'M-54 -24L-24 -45L-8 -56L-16 -43L2 -47L-19 -26Z',highlight,ink,0)
  paint(ctx,'M-55 -16Q-78 -15 -88 4L-74 0L-48 5Z',crow?'#605679':'#ffb230',ink)
  disc(ctx,-34,-15,14,14,crow?'#ff9635':'#ffffff')
  disc(ctx,-38,-15,8,10,ink)
  disc(ctx,-41,-20,3,3,'white')
  if(crow)paint(ctx,'M-52 -30L-49 -17L-15 -29L-8 -39Z',ink,ink,0)
  wing(false)
  ctx.restore()
}

export function fairy(ctx,x,y,time){
  ctx.save()
  ctx.translate(x,y+5*Math.sin(time*6))
  const outline='#582353'
  ctx.lineJoin='round'
  for(const side of [-1,1]){
    ctx.save()
    ctx.scale(side*(.8+.2*Math.sin(time*16)),1)
    ctx.shadowColor='#83ffff'
    ctx.shadowBlur=14
    paint(ctx,'M8 14Q25 -51 95 -60Q103 -15 41 4Q82 3 73 37Q40 48 8 14Z','#85f9ffcc','#f3ffff',3)
    paint(ctx,'M17 10L86 -51L50 -15ZM25 12L65 30L41 15Z','#fff',null,0)
    ctx.restore()
    disc(ctx,side*11,40,6,16,'#ffbf91',-side*.22)
    disc(ctx,side*15,51,8,6,'#f54998')
    disc(ctx,side*32,5,22,6,'#ffcc96',-side*.36)
  }
  paint(ctx,'M-13 -8L-39 32L-16 29L0 39L14 29L38 32L14 -9Z','#ff48a5',outline)
  paint(ctx,'M-16 6L0 26L16 6Z','#ffb4df',null,0)
  disc(ctx,13,-59,20,18,'#ff973f')
  disc(ctx,0,-29,38,36,outline)
  disc(ctx,0,-29,35,33,'#ffb231')
  disc(ctx,-2,-22,30,26,'#ffd19c')
  paint(ctx,'M-36 -19Q-6 -26 1 -44Q13 -26 34 -24Q26 -61 1 -59Q-34 -58 -36 -19Z','#ffb231',null,0)
  for(const side of [-1,1]){
    disc(ctx,side*13-3,-21,5,7,outline)
    disc(ctx,side*13-4,-24,2,2,'white')
    disc(ctx,side*21-2,-12,5,3,'#fa907e')
  }
  paint(ctx,'M-8 -11Q-3 -3 3 -11Q-3 -8 -8 -11',outline,outline,1)
  paint(ctx,'M-46 2L-61 -42L-57 -43L-42 1Z','#ffe47d',outline,2)
  ctx.shadowColor='#ffef60';ctx.shadowBlur=12
  paint(ctx,'M-60 -61L-54 -50L-40 -50L-51 -40L-48 -27L-60 -34L-73 -27L-69 -41L-80 -50L-66 -50Z','#ffeb39','#fff9b3',3)
  ctx.restore()
}
