import { setupArchive } from './archive'
import { startGate, entryTime } from './entry'

const main = document.querySelector('main')!
const views = new Map([...main.querySelectorAll<HTMLElement>('[data-view]')].map(v => [v.dataset.view!, v]))
const room = views.get('room')!
const desktop = views.get('desktop')!
const terminal = views.get('terminal')!
const input = document.querySelector<HTMLInputElement>('#cmd')!
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let current = ''
let transition: Animation | undefined
main.querySelectorAll<HTMLElement>('.archive').forEach(setupArchive)

function clock(date: number, seconds = false) {
  return new Date(date).toTimeString().slice(0, seconds ? 8 : 5)
}
function tick() { desktop.querySelector('time')!.textContent = clock(Date.now()) }
tick()
window.setInterval(tick,10000)
function updateLog() {
  const times = document.querySelectorAll('.events time')
  times.forEach((t,i) => { t.textContent = clock(entryTime()+[0,840,2340,3990][i],true) })
}

function show() {
  const hash = location.hash.slice(1)
  const id = views.has(hash) ? hash : hash ? 'room' : main.dataset.initial!
  if (current === id) return
  const view = views.get(id)!
  const previous = current
  current = id
  transition?.cancel()
  const connect = previous === 'room' && id === 'desktop' && !reduced.matches
  const screen = room.querySelector('.monitor')!.getBoundingClientRect()
  views.forEach(v => {
    v.hidden = v !== view && !(connect && v === room)
    v.inert = v !== view
  })
  document.title = id === 'room' ? '韬的博客 · TaoAOW' : view.getAttribute('aria-label') + ' · TaoAOW'
  view.scrollTop = 0
  if (!reduced.matches && previous) {
    if (connect) {
      const clip = 'inset('+screen.top+'px '+(innerWidth-screen.right)+'px '+(innerHeight-screen.bottom)+'px '+screen.left+'px)'
      transition = desktop.animate([
        {clipPath:clip, opacity:.3, filter:'brightness(2.2)'},
        {clipPath:clip, opacity:1, filter:'brightness(1.45)',offset:.16},
        {clipPath:'inset(0px)',opacity:1,filter:'brightness(1)'}
      ],{duration:760,easing:'cubic-bezier(.54,.02,.15,1)'})
      transition.onfinish = () => { if (current === 'desktop') room.hidden = true }
    } else {
      transition = view.animate([{opacity:.36,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:260})
    }
  }
  if (id === 'log') {
    document.querySelector<HTMLElement>('#alert-dot')!.hidden = true
    updateLog()
  }
  const back = view.querySelector<HTMLAnchorElement>('.back')
  if (back && view.classList.contains('archive')) {
    back.href = previous === 'projects' ? '#projects' : '#desktop'
    back.querySelector('span')!.textContent = previous === 'projects' ? '返回管理器' : '返回桌面'
  }
  if (previous) view.focus({preventScroll:true})
  if (view === terminal && matchMedia('(pointer:fine)').matches) input.focus()
}

window.addEventListener('hashchange',show)
window.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || document.querySelector('#entry-gate[open]')) return
  views.get(current)?.querySelector<HTMLAnchorElement>('.back')?.click()
})

// This is a local, allowlisted command palette. Text is never evaluated.
const output = document.querySelector<HTMLElement>('#history')!
function print(line:string, prompt=false) {
  const text = document.createElement('div')
  if (prompt) text.className = 'prompt'
  text.textContent = line
  output.append(text)
  if (output.childElementCount>100) output.firstElementChild?.remove()
  output.parentElement!.scrollTop = output.parentElement!.scrollHeight
}
function run(command:string) {
  if (!command) return
  print('guest@tao:~$ '+command,true)
  switch(command.toLowerCase().replace(/\.exe$/,'')) {
    case 'help': print('ls  列出项目\nopen 项目名  打开档案\ncat Error.log  查看异常日志\nwhoami  访客身份    date  本地时间\nclear  清屏    exit  返回桌面'); break
    case 'ls': print('晶胞.exe  [jingbao]\n异形工厂.exe  [shapez]'); break
    case 'open jingbao': case 'open 晶胞': location.hash = 'jingbao'; break
    case 'open shapez': case 'open 异形工厂': location.hash = 'shapez'; break
    case 'cat error.log': location.hash='log'; break
    case 'date': print(new Date().toLocaleString('zh-CN')); break
    case 'whoami': print('guest / TAO-001  ·  公开档案只读权限'); break
    case 'clear': output.replaceChildren(); break
    case 'exit': location.hash='desktop'; break
    default: print('未知命令，输入 help 查看可用命令。')
  }
}
document.querySelector<HTMLFormElement>('#command')!.onsubmit = e => {
  e.preventDefault()
  run(input.value.trim())
  input.value = ''
  input.focus()
}
terminal.querySelectorAll<HTMLButtonElement>('.commands button').forEach(button => {
  button.onclick = () => run(button.textContent!)
})
startGate()
show()
