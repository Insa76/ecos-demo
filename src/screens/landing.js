import { navigate } from "../router.js"

export function Landing() {

  const el = document.createElement("div")
  el.className = "landing-cinematic"

  el.innerHTML = `
    <div class="landing-bg"></div>

    <div class="landing-content">
      <h1 class="landing-title">ECOS</h1>
      <p class="landing-sub">VIP EXPERIENCE PLATFORM</p>

      <div class="landing-actions">
        <button data-nav="ticket">Comprar Ticket</button>
        <button data-nav="validator">Acceso VIP</button>
        <button data-nav="pos">POS Barra</button>
        <button data-nav="dashboard">Control Room</button>
      </div>

       <div class="demo-nav-inner">
         <a href="http://127.0.0.1:5500/index.html" class="back-btn">
         ← Volver a Signos
         </a>
       </div>

    </div>
    
  `

  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.nav)
  })

  return el
}