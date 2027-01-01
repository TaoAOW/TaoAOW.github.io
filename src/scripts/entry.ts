import { fracture } from './fracture'

const gate = document.querySelector<HTMLDialogElement>('#entry-gate')!
const intro = gate.querySelector<HTMLElement>('#intrusion')!
const frame = gate.querySelector<HTMLElement>('.frame')!
const confirm = frame.querySelector('button')!
const key = 'tao:entry:v2'
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let start = Date.now()
export const entryTime = () => start

function ready() {
  intro.hidden = true
  intro.querySelectorAll('[data-fragment]').forEach(part => part.remove())
  intro.querySelector<HTMLElement>('.alert')!.style.visibility=''
  frame.hidden = false
  confirm.disabled = false
  confirm.focus({preventScroll:true})
}

// Cut the warning itself into interlocking fragments when the connection breaks.
function splitSignal(symbol:HTMLElement) {
  const pieces = [
    ['0 0, 70% 0, 42% 52%, 0 35%', -24,-18,-8],
    ['70% 0, 100% 0, 100% 44%, 42% 52%', 33,-15,6],
    ['0 35%, 42% 52%, 19% 77%, 0 82%', -46,12,3],
    ['19% 77%, 42% 52%, 100% 44%, 100% 54%', 38,1,-2],
    ['19% 77%, 100% 54%, 100% 92%, 65% 83%', 16,23,9],
    ['0 82%, 19% 77%, 65% 83%, 100% 92%, 100% 100%, 0 100%', -15,24,-3],
  ] as const
  symbol.style.visibility='hidden'
  for (const [points,x,y,turn] of pieces) {
    const part = symbol.cloneNode(true) as HTMLElement
    part.style.visibility='visible'
    part.style.clipPath='polygon('+points+')'
    part.dataset.fragment=''
    symbol.parentElement!.append(part)
    const effect=part.animate([
      { transform:'none' },
      { transform:'translate('+x*.35+'px,0)', offset:.13 },
      { transform:'translate('+x+'px,'+y+'px) rotate('+turn+'deg)',offset:.58 },
      { transform:'none' }
    ],{duration:830,easing:'cubic-bezier(.4,0,.4,1)'})
    effect.onfinish=()=>{ part.remove(); symbol.style.visibility='' }
  }
}

function playIntro() {
  gate.showModal()
  if (motion.matches) { ready(); return }
  intro.hidden = false
  const paint = fracture(intro.querySelector('canvas')!)
  const phase = intro.querySelector<HTMLElement>('#phase')!
  const fill = intro.querySelector<HTMLElement>('.load i')!
  const percent = intro.querySelector('strong')!
  const headline = intro.querySelector<HTMLElement>('.breach')!
  const caption = intro.querySelector<HTMLElement>('.breach-en')!
  const symbol = intro.querySelector<HTMLElement>('.alert')!
  let shattered = false
  const began = performance.now()
  function step(now:number) {
    const ms = now - began
    if (ms>4140 || motion.matches) { ready(); return }
    const stable = ms>3160
    const stalled = ms>2200 && !stable
    if (stalled && !shattered) {
      shattered = true
      splitSignal(symbol)
    }
    const value = stable ? 100 : stalled ? 99 : Math.max(0, Math.floor(ms*.045))
    percent.textContent = value+'%'
    fill.style.width = value+'%'
    phase.textContent = stable ? '连接已稳定' : stalled ? '进程已中断…' : ms>1050 ? '检测到未知变量' : '正在接入 TAO-001'
    if (headline.dataset.state !== String(stable)) {
      headline.dataset.state = String(stable)
      headline.textContent = stable ? '信号恢复' : '现实入侵'
      headline.dataset.text = headline.textContent
      caption.textContent = stable ? 'SIGNAL RESTORED' : 'REALITY BREACH'
    }
    if (stable) {
      intro.classList.add('stable')
      frame.hidden = false
      intro.style.opacity = String(Math.min(1,(4140-ms)/580))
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
    if (!motion.matches) view.animate([{opacity:.25},{opacity:1}],{duration:400})
  }
  try {
    const saved = Number(sessionStorage.getItem(key))
    if (saved>0) { start=saved; return }
  } catch {}
  playIntro()
}
