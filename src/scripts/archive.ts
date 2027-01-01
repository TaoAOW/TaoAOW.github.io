const seen = new Set<string>()
const key = 'tao:archive:read:v1'
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]')
  if (Array.isArray(saved)) saved.forEach(id => seen.add(id))
} catch {}

export function setupArchive(panel: HTMLElement) {
  const folders = [...panel.querySelectorAll<HTMLButtonElement>('.folder')]
  const dossiers = [...panel.querySelectorAll<HTMLElement>('.dossier')]
  const files = [...panel.querySelectorAll<HTMLButtonElement>('.file')]
  const tray = panel.querySelector<HTMLElement>('.tray')!
  const meter = panel.querySelector<HTMLElement>('.meter')!
  const manager = document.querySelector<HTMLElement>('[data-progress="'+panel.dataset.view+'"]')!
  const prev = panel.querySelector<HTMLButtonElement>('.prev')!
  const next = panel.querySelector<HTMLButtonElement>('.next')!
  let current = 0

  function progress() {
    let count = 0
    dossiers.forEach((d,i) => {
      let unread = false
      d.querySelectorAll<HTMLButtonElement>('.file').forEach(file => {
        const read = seen.has(file.dataset.file!)
        file.querySelector<HTMLElement>('.new')!.hidden = read
        if (!read) unread = true
        else count++
      })
      folders[i].querySelector<HTMLElement>('.new')!.hidden = !unread
    })
    const pct = Math.round(count / files.length * 100)
    meter.setAttribute('aria-valuenow', String(pct))
    meter.style.setProperty('--read', pct + '%')
    meter.querySelector('strong')!.textContent = manager.textContent = pct + '%'
  }

  // Keep the active folder on screen both on rotation and on return from the desktop.
  function align(smooth:boolean) {
    if (!tray.clientWidth) return
    const active = folders[current]
    const middle = active.offsetLeft + (active.offsetWidth - tray.clientWidth)/2
    const left = Math.round(middle / active.offsetWidth) * active.offsetWidth
    tray.scrollTo({left,behavior:smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'})
  }
  new ResizeObserver(() => align(false)).observe(tray)

  function select(i: number, moveFocus = false) {
    if (i < 0 || i >= folders.length) return
    current = i
    prev.disabled = !i
    next.disabled = i === folders.length - 1
    folders.forEach((folder,j) => {
      folder.setAttribute('aria-pressed', String(i === j))
      dossiers[j].hidden = i !== j
    })
    const active = folders[i]
    if (moveFocus) active.focus({preventScroll:true})
    align(true)
  }

  folders.forEach((folder,i) => {
    folder.onclick = () => select(i)
    const d = dossiers[i]
    const choices = [...d.querySelectorAll<HTMLButtonElement>('.files button')]
    const entries = [...d.querySelectorAll<HTMLElement>('article')]
    const reader = d.querySelector<HTMLElement>('.reader')!
    function open(index:number, focusReader = false) {
      choices.forEach((choice,j) => {
        choice.setAttribute('aria-pressed', String(j === index))
        entries[j].hidden = j !== index
      })
      reader.scrollTop = 0
      if (focusReader) reader.focus({preventScroll:true})
      const id = choices[index].dataset.file
      if (!id) return
      seen.add(id)
      try { localStorage.setItem(key, JSON.stringify([...seen])) } catch {}
      progress()
    }
    choices.forEach((choice,j) => {
      choice.onclick = () => open(j)
      const advance = entries[j].querySelector<HTMLButtonElement>('.begin,.continue')!
      if (i === folders.length-1 && j === choices.length-1) {
        advance.textContent = '返回桌面 ↗'
        advance.onclick = () => { location.hash = 'desktop' }
      } else advance.onclick = () => {
        if (j < choices.length - 1) open(j+1,true)
        else {
          select(i+1)
          dossiers[i+1].querySelector<HTMLButtonElement>('.file')!.click()
          dossiers[i+1].querySelector<HTMLElement>('.reader')!.focus({preventScroll:true})
        }
      }
    })
  })
  prev.onclick = () => select(current-1)
  next.onclick = () => select(current+1)
  panel.addEventListener('keydown', e => {
    if (e.target instanceof HTMLInputElement) return
    if (!['ArrowRight','ArrowLeft'].includes(e.key) || e.altKey || e.metaKey) return
    e.preventDefault()
    select(current + (e.key === 'ArrowRight' ? 1 : -1),true)
  })
  let start = 0
  tray.addEventListener('touchstart', e => { start = e.touches[0].clientX }, {passive:true})
  tray.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx) > 40) select(current+(dx<0 ? 1 : -1))
  })
  let lastWheel = 0
  tray.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (Math.abs(delta)<8) return
    e.preventDefault()
    if (e.timeStamp - lastWheel > 310) select(current + Math.sign(delta))
    lastWheel = e.timeStamp
  }, {passive:false})
  progress()
  select(0)
}
