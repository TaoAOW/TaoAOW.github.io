// Freeze the full warning into a texture before breaking it into moving pieces.
function makeShards(w:number,h:number) {
  const random = Math.random
  const count = 17
  const angles = Array.from({length:count},(_,i)=>(i+random()*.65)*Math.PI*2/count)
  const rings = [0,.12,.31,.62,1.55].map(r=>angles.map(a=>{
    const d = r*(.86+random()*.3)
    return [w*(.49+Math.cos(a)*d), h*(.48+Math.sin(a)*d)]
  }))
  return rings.slice(1).flatMap((outer,j)=>outer.flatMap((p,i)=>{
    const k=(i+1)%count
    const inner=rings[j]
    const pieces=[[inner[i],p,outer[k]]]
    if(j) pieces.push([inner[i],outer[k],inner[k]])
    return pieces
  })).map(points=>{
    const path = new Path2D()
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1])
    const x=(xs[0]+xs[1]+xs[2])/3, y=(ys[0]+ys[1]+ys[2])/3
    path.moveTo(xs[0],ys[0])
    path.lineTo(xs[1],ys[1])
    path.lineTo(xs[2],ys[2])
    path.closePath()
    const speed=.65+random()*2.1
    const dx=(x-w*.49)*speed, dy=(y-h*.48)*speed
    const sx=Math.max(0,Math.floor(Math.min(...xs))), sy=Math.max(0,Math.floor(Math.min(...ys)))
    const sw=Math.min(w,Math.ceil(Math.max(...xs)))-sx, sh=Math.min(h,Math.ceil(Math.max(...ys)))-sy
    return {path,x,y,dx,dy,sx,sy,sw,sh,spin:random()*2-1}
  }).filter(p=>p.sw>0 && p.sh>0)
}

export function fracture(canvas:HTMLCanvasElement) {
  const out=canvas.getContext('2d')
  const signal=document.createElement('canvas')
  const ctx=signal.getContext('2d')
  const noise=document.createElement('canvas')
  noise.width=256
  noise.height=128
  const snow=noise.getContext('2d')
  if(!out || !ctx || !snow) return ()=>{}
  const scale=Math.min(1.5,devicePixelRatio,1600/Math.max(innerWidth,innerHeight))
  const w=canvas.width=signal.width=Math.round(innerWidth*scale)
  const h=canvas.height=signal.height=Math.round(innerHeight*scale)
  const unit=Math.min(w,h)
  const shards=makeShards(w,h)
  const pixels=snow.createImageData(noise.width,noise.height)
  const random=Math.random
  const alphabet='0#7/23!9@8*%?<>01_ツキヲメ'
  const code=(n:number)=>Array.from({length:n},()=>alphabet[Math.floor(random()*alphabet.length)]).join('')
  const ground=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.72)
  ground.addColorStop(0,'#63091b')
  ground.addColorStop(.45,'#240514')
  ground.addColorStop(1,'#050513')
  const alarm=new Path2D('M-5 -60H5L65 43 59 52H-59L-65 43Z M0 -46 52 43H-52Z')
  const warning = (ms:number) => {
    ctx.save()
    ctx.fillStyle=ground
    ctx.fillRect(0,0,w,h)
    ctx.translate(w/2,h*.46)
    ctx.strokeStyle='#ff495b'
    ctx.save()
    ctx.rotate(ms*.00095)
    for (const r of [.316,.335,.404]) {
      ctx.globalAlpha=.42
      ctx.lineWidth=r===.335 ? unit*.013 : 1
      ctx.setLineDash(r===.335 ? [2,unit*.009] : [unit*.17,unit*.045,unit*.024,unit*.018])
      ctx.beginPath()
      ctx.arc(0,0,r*unit,0,Math.PI*2)
      ctx.stroke()
    }
    ctx.restore()
    ctx.fillStyle='#ff5664'
    ctx.font='bold '+Math.max(11,unit*.018)+'px monospace'
    ctx.globalAlpha=.6
    for(let i=0;i<14;i++){
      const x=i%2 ? -w*.47 : w*.34
      ctx.fillText(code(10+i%5),x,h*((i*17%15)/16-.38),w*.14)
    }
    ctx.globalAlpha=1
    ctx.save()
    ctx.translate(0,-unit*.114)
    ctx.scale(unit/720,unit/720)
    ctx.shadowBlur=22
    ctx.shadowColor='#fa183f'
    ctx.lineWidth=4
    ctx.stroke(alarm)
    ctx.fillRect(-5,-13,10,29)
    ctx.fillRect(-5,23,10,10)
    ctx.restore()
    ctx.textAlign='center'
    ctx.font='900 '+unit*.108+'px "Microsoft YaHei",sans-serif'
    const title=ms<165 ? code(6) : (ms>650 && ms<740 ? '现#入%':'现实入侵')
    ctx.fillStyle='#10e2ff'
    ctx.fillText(title,unit*.006,unit*.11,unit*.5)
    ctx.fillStyle='#ff1238'
    ctx.fillText(title,-unit*.007,unit*.11,unit*.5)
    ctx.fillStyle='#fff0f3'
    ctx.fillText(title,0,unit*.11,unit*.5)
    ctx.font='bold '+Math.max(13,unit*.026)+'px monospace'
    ctx.fillStyle='#ff9aab'
    ctx.fillText(ms>1050 ? code(22) : 'R E A L I T Y   /   B R E A C H',0,unit*.184,unit*.56)
    ctx.restore()
  }

  let frozen = false
  return (ms:number)=>{
    const time=Math.min(ms,1190)
    const burst=Math.max(0,(ms-1190)/790)
    const shock=ms<145 || (ms>585 && ms<742) || (ms>1090 && ms<1390)
    if (!burst || !frozen) warning(time)
    frozen = burst > 0
    out.clearRect(0,0,w,h)
    if(!burst) out.drawImage(signal,0,0)
    else {
      const t=burst**.75
      out.strokeStyle='rgba(255,158,164,.75)'
      for(const {path,x,y,dx,dy,sx,sy,sw,sh,spin} of shards) {
        out.save()
        out.translate(x+t*dx,y+t*dy+t*t*h*.48)
        out.rotate(spin*t*2.2)
        out.scale(Math.cos(spin*t*4),1)
        out.translate(-x,-y)
        out.clip(path)
        out.drawImage(signal,sx,sy,sw,sh,sx,sy,sw,sh)
        out.stroke(path)
        out.restore()
      }
    }
    // Horizontal sync loss and moving bands of analog snow.
    const data=pixels.data
    for(let i=0;i<data.length;i+=4){
      const v=random()*255
      data[i]=v
      data[i+1]=v*.9
      data[i+2]=v
      data[i+3]=255
    }
    snow.putImageData(pixels,0,0)
    out.save()
    out.imageSmoothingEnabled=false
    out.fillStyle=out.createPattern(noise,'repeat')!
    out.globalAlpha=shock ? .2:.043
    out.fillRect(0,0,w,h)
    out.globalAlpha=shock ? .6:.17
    out.fillRect(0,(ms*.00165%1)*h,w,shock?h*.115:3)
    if(ms<1510) for(let i=0;i<(shock?28:6);i++){
      const y=random()*h, band=1+random()**3*h*(shock ? .065:.014)
      const shift=(random()-.5)*w*(shock ? .31:.052)
      out.globalAlpha=shock ? .85:.57
      if(i%4===0) out.fillRect(0,y,w,band)
      else out.drawImage(signal,0,y,w,band,shift,y,w,band)
    }
    out.restore()
  }
}
