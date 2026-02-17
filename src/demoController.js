import { navigate } from "./router.js"
import { Icons } from "./ui/icons.js"

/* ===================================================
   AUTO DEMO MODE — ECOS VIP SHOWCASE
=================================================== */

const sequence = [
  "",
  "#ticket",
  "#wallet",
  "#validator",
  "#pos",
  "#dashboard"
]

let index = 0
let interval = null
let isRunning = false

const DELAY = 5000

/* ===================================================
   CORE
=================================================== */

export function startDemo() {

  if (isRunning) return

  isRunning = true
  updateButton()

  interval = setInterval(() => {

    index++
    if (index >= sequence.length) index = 0

    navigate(sequence[index])

  }, DELAY)
}

export function stopDemo() {
  clearInterval(interval)
  interval = null
  isRunning = false
  updateButton()
}

export function toggleDemo() {
  isRunning ? stopDemo() : startDemo()
}

/* ===================================================
   UI CONTROL (CINEMATIC FLOAT BUTTON)
=================================================== */

let btn

export function injectDemoControl() {

  const btn = document.createElement("button")
  btn.id = "demoToggle"
  btn.innerText = "🎬 Auto Demo"

  btn.className = "demo-toggle"

  btn.onclick = () => {
    toggleDemo()
    btn.innerText = isRunning ? "⏸ Pausar Demo" : "🎬 Auto Demo"
  }

  document.body.appendChild(btn)

  const badge = document.createElement("div")
  badge.id = "demoBadge"
  badge.className = "demo-badge hidden"
  badge.textContent = "AUTO PLAY ACTIVE"

  document.body.appendChild(badge)
}

/* ===================================================
   BUTTON STATE
=================================================== */

function updateButton() {

  if (!btn) return

  if (isRunning) {
    btn.innerHTML = `
      ${Icons.alert(18)}
      <span>Pausar</span>
    `
    btn.style.background =
      "linear-gradient(135deg,#dc2626,#991b1b)"
  } else {
    btn.innerHTML = `
      ${Icons.dashboard(18)}
      <span>Demo</span>
    `
    btn.style.background =
      "linear-gradient(135deg,#16a34a,#15803d)"
  }
}