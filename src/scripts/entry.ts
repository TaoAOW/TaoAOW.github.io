import { fracture } from './fracture'

const gate = document.querySelector<HTMLDialogElement>('#entry-gate')!
const intro = gate.querySelector<HTMLElement>('#intrusion')!
const frame = gate.querySelector<HTMLElement>('.frame')!
const confirm = frame.querySelector('button')!
const key = 'tao:entry:v3'
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let start = Date.now()
export const entryTime = () => start

function ready() {
  intro.remove()
  frame.hidden = false
  confirm.disabled = false
  confirm.focus({preventScroll:true})
}

function playIntro() {
  gate.showModal()
  if (motion.matches) { ready(); return }
  intro.hidden = false
  const paint = fracture(intro.querySelector('canvas')!)
  const phase = intro.querySelector<HTMLElement>('#phase')!
  const fill = intro.querySelector<HTMLElement>('.load i')!
  const percent = intro.querySelector('strong')!
  const began = performance.now()
  function step(now:number) {
    const ms = Math.max(0,now-began)
    if (ms >= 1980 || motion.matches) { ready(); return }
    const stable = ms >= 1440
    const value = stable ? 100 : Math.min(99,Math.floor(ms / 12))
    percent.textContent = value+'%'
    fill.style.width = value+'%'
    phase.textContent = stable ? '信号恢复' : value === 99 ? '进程中断' : ms>470 ? '检测到异常信号' : '正在接入 TAO-001'
    if (stable) {
      intro.classList.add('stable')
      intro.style.opacity = String(Math.min(1,(1980-ms)/390))
    }
    if (ms>=1300 && frame.hidden) {
      frame.hidden = false
      frame.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:440})
    }
    paint(ms)
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export function startGate() {
  gate.removeAttribute('open')
  gate.addEventListener('cancel',event=>event.preventDefault())
  confirm.onclick = () => {
    try { sessionStorage.setItem(key, String(start)) } catch {}
    gate.close()
    const view = document.querySelector<HTMLElement>('[data-view]:not([hidden])')!
    view.focus({preventScroll:true})
    if (!motion.matches) view.animate([{opacity:.25},{opacity:1}],{duration:270})
  }
  try {
    const saved = Number(sessionStorage.getItem(key))
    if (saved>0) { start=saved; return }
  } catch {}
  playIntro()
}
