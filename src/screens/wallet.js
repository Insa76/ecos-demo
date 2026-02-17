import { Icons } from "../ui/icons.js"

export function Wallet() {

  const el = document.createElement("div")
  el.className = "screen wallet-screen"

  el.innerHTML = `
    <div class="wallet-bg-animated"></div>

    <div class="wallet-card">

      <div class="wallet-header">
        <div class="wallet-icon pulse">
          ${Icons.wallet(42)}
        </div>
        <h1>VIP Digital Wallet</h1>
        <span class="wallet-event">ECOS Festival 2026</span>
      </div>

      <div class="wallet-balance" id="balanceBox">
        <span>Saldo disponible</span>
        <strong id="balanceAmount">$ 0</strong>
      </div>

      <div class="wallet-qr">
        ${Icons.qr(100)}
      </div>

      <div class="wallet-actions">
        <button id="topupBtn" class="wallet-primary">
          ${Icons.wallet(18)}
          Recargar saldo
        </button>

        <button id="goPos" class="wallet-secondary">
          ${Icons.pos(18)}
          Ir a POS Demo
        </button>
      </div>

      <div class="wallet-history">
        <h3>Últimos movimientos</h3>
        <div id="txList"></div>
      </div>

    </div>
  `

  const balanceEl = el.querySelector("#balanceAmount")
  const txContainer = el.querySelector("#txList")
  const chart = el.querySelector("#miniChart")
  const balanceBox = el.querySelector("#balanceBox")

  let balance = 18500

  animateBalance(balanceEl, balance)
  renderTransactions(txContainer)
  enableParallax(el)

  el.querySelector("#goPos").onclick = () => {
    location.hash = "#pos"
  }

  el.querySelector("#topupBtn").onclick = () => {
    simulateTopup(balanceEl, txContainer, balanceBox)
  }

  return el
}

/* ================================
   BALANCE COUNTER
================================ */

function animateBalance(element, target) {

  const startValue = parseInt(element.textContent.replace(/\D/g, "")) || 0
  const duration = 1200
  const start = performance.now()

  function update(now) {

    const progress = Math.min((now - start) / duration, 1)
    const value = Math.floor(startValue + (target - startValue) * progress)

    element.textContent = `$ ${value.toLocaleString("es-AR")}`

    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }

  requestAnimationFrame(update)
}



/* ================================
   TRANSACTIONS
================================ */

let tx = [
  { type:"debit", amount:-2000, title:"Cerveza", location:"Main Bar", time:"22:14" },
  { type:"debit", amount:-3500, title:"Combo VIP", location:"VIP", time:"22:42" },
  { type:"credit", amount:+10000, title:"Recarga Online", location:"MP", time:"21:05" }
]

function renderTransactions(container) {

  container.innerHTML = ""

  tx.forEach((t,index)=>{

    const row = document.createElement("div")
    row.className = `wallet-tx ${t.type}`
    row.style.animationDelay = `${index * 0.1}s`

    row.innerHTML = `
      <div>
        <div>${t.title}</div>
        <small>${t.location} · ${t.time}</small>
      </div>
      <div>${t.amount>0?"+":""}$${Math.abs(t.amount)}</div>
    `

    container.appendChild(row)
  })
}

/* ================================
   TOPUP SIMULATION
================================ */

function simulateTopup(balanceEl, container, box) {

  const current = parseInt(balanceEl.textContent.replace(/\D/g,"")) || 0
  const amount = 5000

  animateBalance(balanceEl, current + amount)

  box.classList.add("glow")
  setTimeout(()=> box.classList.remove("glow"), 900)

  tx.unshift({
    type:"credit",
    amount,
    title:"Recarga Online",
    location:"MercadoPago",
    time:new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})
  })

  renderTransactions(container)
}

/* ================================
   PARALLAX 3D
================================ */

function enableParallax(container) {

  container.addEventListener("mousemove", e => {

    const x = (e.clientX / window.innerWidth - 0.5) * 10
    const y = (e.clientY / window.innerHeight - 0.5) * 10

    container.querySelector(".wallet-card").style.transform =
      `rotateY(${x}deg) rotateX(${-y}deg)`
  })

  container.addEventListener("mouseleave", ()=>{
    container.querySelector(".wallet-card").style.transform =
      "rotateY(0deg) rotateX(0deg)"
  })
}