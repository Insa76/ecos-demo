import { navigate } from "../router.js"

export function POS() {

  const container = document.createElement("div")
  container.className = "pos-mainstage"

  const products = [
    { name: "IPA GOLD", price: 2000, hue: 40 },
    { name: "VIP BURGER", price: 3500, hue: 0 },
    { name: "PREMIUM COCKTAIL", price: 3000, hue: 280 },
    { name: "SPARKLING WATER", price: 1500, hue: 200 }
  ]

  let total = 0

  container.innerHTML = `
    <div class="pos-nav">
      <button id="goDashboard" class="pos-dashboard-btn">
      Dashboard Live
      </button>
    </div>  

    <div class="laser-bg"></div>

    <header class="stage-header">
      <h2>VIP MAINSTAGE BAR</h2>
      <div class="stage-balance">SALDO $12.500</div>
    </header>

    <section class="stage-grid"></section>

    <footer class="stage-footer">
      <div class="stage-total">
        TOTAL
        <span id="totalValue">$0</span>
      </div>
      <button id="chargeBtn" class="stage-charge">
        COBRAR
      </button>
    </footer>

    <div id="stageOverlay" class="stage-overlay hidden">
      <div class="stage-overlay-content">
        <h1>APPROVED</h1>
        <p>TRANSACTION COMPLETED</p>
      </div>
    </div>
  `;

  const dashboardBtn = container.querySelector("#goDashboard")

if (dashboardBtn) {
  dashboardBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    navigate("#dashboard")
  })
}

  const grid = container.querySelector(".stage-grid")
  const totalEl = container.querySelector("#totalValue")
  const overlay = container.querySelector("#stageOverlay")

  products.forEach(p => {

    const card = document.createElement("div")
    card.className = "stage-card"
    card.style.setProperty("--hue", p.hue)

    card.innerHTML = `
      <div class="stage-card-name">${p.name}</div>
      <div class="stage-card-price">$${p.price}</div>
    `

    card.onclick = () => {
      total += p.price
      totalEl.textContent = `$${total}`
      blast(card)
    }

    grid.appendChild(card)
  })

  container.querySelector("#chargeBtn").onclick = () => {

    overlay.classList.remove("hidden")
    createParticles(container)

    setTimeout(() => {
      overlay.classList.add("hidden")
      total = 0
      totalEl.textContent = "$0"
    }, 2000)
  }

  return container
}

/* ============= FX ============= */

function blast(el) {
  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.15)" },
      { transform: "scale(1)" }
    ],
    { duration: 300 }
  )
}

function createParticles(container) {
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div")
    p.className = "particle"
    p.style.left = Math.random() * 100 + "%"
    p.style.top = Math.random() * 100 + "%"
    container.appendChild(p)

    setTimeout(() => p.remove(), 1500)
  }
}