import { Icons } from "../ui/icons.js"

export function Ticket() {

  const el = document.createElement("div")
  el.className = "screen ticket-screen"

  el.innerHTML = `
  <div class="screen-inner">

    <div class="ticket-wrapper">

      <div class="ticket-card">

        <div class="ticket-header">
          <span class="ticket-badge">VIP PASS</span>
          <span class="ticket-status">CONFIRMADO</span>
        </div>

        <div class="ticket-body">

          <div class="ticket-icon">
            ${Icons.ticket(48)}
          </div>

          <h1 class="ticket-name">Carlos Insaurralde</h1>
          <p class="ticket-event">ECOS Festival 2026</p>
          <p class="ticket-date">15 Feb · Buenos Aires</p>

        </div>

        <div class="ticket-qr">
          <div class="qr-fake"></div>
        </div>

        <button id="goWallet" class="ticket-btn">
          ${Icons.wallet(18)}
          Ver mi Wallet
        </button>

      </div>

    </div>

  </div>
  `

  // animación entrada
  setTimeout(() => {
    el.querySelector(".ticket-card").classList.add("visible")
  }, 100)

  el.querySelector("#goWallet").onclick = () => {
    location.hash = "#wallet"
  }

  return el
}