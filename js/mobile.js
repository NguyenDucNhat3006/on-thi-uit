// Bring navigation back on an upward swipe without taking space while reading.
(() => {
  const header = document.querySelector('.uit-head')
  const phone = matchMedia('(max-width: 710px) and (min-height: 560px)')
  let anchor = 0
  function update() {
    const y = Math.max(0, scrollY)
    if (y < 108 || !phone.matches || header.querySelector('details[open]')) {
      header.classList.remove('reading-down')
    } else {
      if (Math.abs(y - anchor) < 14) return
      header.classList.toggle('reading-down', y > anchor)
    }
    anchor = y
  }
  window.addEventListener('scroll', update, {passive:true})
  phone.addEventListener('change', update)
  header.addEventListener('focusin', () => header.classList.remove('reading-down'))
  update()
})()
