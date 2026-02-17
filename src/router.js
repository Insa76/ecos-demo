import { Landing } from "./screens/landing.js"
import { Ticket } from "./screens/ticket.js"
import { Wallet } from "./screens/wallet.js"
import { Validator } from "./screens/validator.js"
import { POS } from "./screens/pos.js"
import { Dashboard } from "./screens/dashboard.js"

/* ===================================================
   ROUTES MAP
=================================================== */

const routes = {
  "": Landing,
  "landing": Landing,
  "ticket": Ticket,
  "wallet": Wallet,
  "validator": Validator,
  "pos": POS,
  "dashboard": Dashboard
}

const flowOrder = ["", "ticket", "wallet", "validator", "pos", "dashboard"]

function renderFlowIndicator(currentHash) {

  const existing = document.getElementById("flowIndicator")
  if (existing) existing.remove()

  const wrapper = document.createElement("div")
  wrapper.id = "flowIndicator"
  wrapper.className = "flow-indicator"

  flowOrder.forEach((step, index) => {

    const dot = document.createElement("div")
    dot.className = "flow-dot"

    if (step === currentHash) dot.classList.add("active")

    wrapper.appendChild(dot)
  })

  document.body.appendChild(wrapper)
}

/* ===================================================
   RENDER ROUTE
=================================================== */

export function renderRoute() {

  const root = document.getElementById("app")

  // 🔥 LIMPIAMOS EL #
  const hash = location.hash.replace("#", "")

  const screen = routes[hash] || Landing

  root.innerHTML = ""
  root.appendChild(screen())

  renderFlowIndicator(hash)
}

/* ===================================================
   NAVIGATION HELPER
=================================================== */

export function navigate(route) {

  const target = "#" + route

  if (location.hash === target) {
    renderRoute()
  } else {
    location.hash = target
  }
}

/* ===================================================
   INIT ROUTER
=================================================== */

export function initRouter() {
  window.addEventListener("hashchange", renderRoute)
  renderRoute() // render inicial una sola vez
}