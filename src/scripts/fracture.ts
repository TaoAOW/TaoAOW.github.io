// Irregular radial tessellation. Each shard travels along its own fracture line.
export function fracture(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const tau = Math.PI * 2
  const random = Math.random
  const spokes = 24
  const rings = [0.27,0.44,0.65,0.95,1.4,2.1,3.3].map(radius =>
    Array.from({length:spokes},(_,n) => {
      const angle = tau * (n + random()*.65) / spokes
      const r = radius * (.87 + random()*.26)
      return [r*Math.cos(angle), r*Math.sin(angle)]
    })
  )
  const triangles = rings.slice(1).flatMap((outer,j) => {
    const inner = rings[j]
    return outer.flatMap((p,n) => {
      const next = (n+1) % spokes
      return [[p,inner[n],outer[next]],[inner[n],inner[next],outer[next]]]
    })
  }).map(points => {
    const x = points.reduce((sum,p)=>sum+p[0]/3,0)
    const y = points.reduce((sum,p)=>sum+p[1]/3,0)
    const path = new Path2D()
    points.forEach(([px,py],i) => {
      if(i===0) path.moveTo(px-x,py-y)
      else path.lineTo(px-x,py-y)
    })
    path.closePath()
    return {path,x,y,energy:random(),spin:random()*2-1}
  })
  const data = Array.from({length:32},()=>Array.from({length:18},()=>random()>.5?'0':'1'))
  const tears = Array.from({length:52},()=>({x:random(),y:random(),rate:random(),w:random()}))
  let w = 0, h = 0
  return (ms:number) => {
    if (w!==innerWidth || h!==innerHeight) {
      w=innerWidth
      h=innerHeight
      const scale=Math.min(1.5,devicePixelRatio)
      canvas.width=w*scale
      canvas.height=h*scale
      ctx.setTransform(scale,0,0,scale,0,0)
    }
    const size=Math.min(w,h)
    const cold=ms>3160
    const color=cold?'#42dfff':'#ff334f'
    const burst = Math.max(0,Math.min(1,(ms-1600)/1350))
    const scatter = burst * burst
    ctx.clearRect(0,0,w,h)
    ctx.fillStyle=color
    ctx.strokeStyle=color
    ctx.font='12px monospace'
    data.slice(0,Math.ceil(w/72)).forEach((stream,i) => {
      const y=(i*173+ms*(.05+.02*(i%4)))%(h+300)-280
      stream.forEach((bit,n)=>{
        ctx.globalAlpha=.018*n
        ctx.fillText(bit,i*72+20,y+n*15)
      })
    })
    ctx.save()
    ctx.translate(w/2,h/2)
    ctx.scale(size,size)
    ctx.lineWidth=1/size
    for (const shard of triangles) {
      const {path,x,y,energy,spin}=shard
      const displacement = 1 + scatter * (.3+energy*.9)
      ctx.save()
      ctx.translate(x*displacement,y*displacement)
      ctx.rotate(spin*scatter*1.45)
      ctx.globalAlpha=.025+energy*.16+scatter*.16
      ctx.stroke(path)
      ctx.globalAlpha=energy**4*(.12+scatter*.3)
      ctx.fillStyle=spin>0?color:'#070211'
      ctx.fill(path)
      ctx.restore()
    }
    ctx.rotate(ms*.00025)
    for (const radius of [.335,.36,.415]) {
      ctx.lineWidth=(radius===.36 ? 7 : 1.3)/size
      ctx.setLineDash(radius===.36 ? [2/size,8/size] : [.28,.024,.041,.01])
      ctx.globalAlpha=.44
      ctx.beginPath()
      ctx.arc(0,0,radius+scatter*.12,0,tau)
      ctx.stroke()
    }
    ctx.restore()
    ctx.fillStyle=color
    tears.forEach(({x,y,rate,w:width},index)=>{
      ctx.globalAlpha=.4*Math.max(0,Math.sin(ms*.008+index))
      ctx.fillRect((x*w+ms*rate*.12)%(w+150)-120,y*h,width*155,index%4===0?9:1.5)
    })
    ctx.globalAlpha=1
  }
}
