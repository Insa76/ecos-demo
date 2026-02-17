import "./styles/base.css"
import "./styles/layout.css"
import "./styles/theme.css"
import "./style.css"

import { initRouter } from "./router.js"
import { injectDemoControl } from "./demoController.js"

/* =====================================================
   DEMO NAVIGATION WRAPPER (HASH BASED)
===================================================== */

function renderLayout() {

  const app = document.getElementById("app")

  app.innerHTML = `
    <nav class="demo-nav">
      <button data-link="#dashboard">Dashboard</button>
      <button data-link="#wallet">Wallet</button>
      <button data-link="#pos">POS</button>
      <button data-link="#landing">Home</button>
    </nav>

    <div id="view"></div>
  `

  /* =========================
     NAVIGATION HANDLERS
  ========================= */

  document.querySelectorAll("[data-link]").forEach(btn => {

    btn.addEventListener("click", () => {
      location.hash = btn.dataset.link
    })

  })

}

/* =====================================================
   INIT
===================================================== */

function init() {

  renderLayout()
  initRouter()
  injectDemoControl()

}

init()