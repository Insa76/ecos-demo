import { navigate } from "../router.js"

export function Dashboard() {

  const container = document.createElement("div")
  container.className = "dash-mainstage"

  container.innerHTML = `

    <div class="pos-nav">
      <button id="goInicio" class="pos-dashboard-btn">
        Inicio
      </button>
    </div>   

    <div class="dash-bg"></div>

    <header class="dash-header">
      <h1>VIP CONTROL ROOM</h1>
      <span>LIVE EVENT ANALYTICS</span>
    </header>

    <section class="dash-kpis">

      <div class="dash-kpi">
        <span>INGRESOS</span>
        <strong id="rev">$0</strong>
      </div>

      <div class="dash-kpi">
        <span>PERSONAS DENTRO</span>
        <strong id="inside">0</strong>
      </div>

      <div class="dash-kpi">
        <span>VENTAS/MIN</span>
        <strong id="sales">0</strong>
      </div>

      <div class="dash-kpi critical">
        <span>ALERTAS</span>
        <strong id="alerts">0</strong>
      </div>

    </section>

    <section class="dash-middle">

      <div class="dash-analytics">

       <div class="dash-left">
         <canvas id="chart"></canvas>

         <div class="dash-heatmap">
         <canvas id="heatmapCanvas"></canvas>
         </div>
       </div>

       <div class="dash-right">
          <div class="ai-insights">
           <h3>AI INSIGHTS</h3>
           <div id="aiFeed"></div>
          </div>

        </div>

      </div>

      <div class="dash-map">

        <div class="gate" id="gateA">
          <div class="gate-name">PUERTA A</div>
          <div class="gate-stats">
            <span class="gate-flow">0/min</span>
            <span class="gate-inside">0 dentro</span>
          </div>
        </div>

        <div class="gate" id="gateB">
          <div class="gate-name">PUERTA B</div>
          <div class="gate-stats">
            <span class="gate-flow">0/min</span>
            <span class="gate-inside">0 dentro</span>
          </div>
        </div>

        <div class="gate vip" id="gateVIP">
          <div class="gate-name">PUERTA VIP</div>
          <div class="gate-stats">
            <span class="gate-flow">0/min</span>
            <span class="gate-inside">0 dentro</span>
          </div>
        </div>

      </div>

    </section>
  `;

  container.querySelector("#goInicio")
    .addEventListener("click", () => navigate("/"))

  animateKPIs(container)
  animateChart(container)
  animateGates(container)
  animateHeatmap(container)

  return container
}

/* =========================================================
   KPI ANIMATIONS
========================================================= */

function animateKPIs(container) {

  const rev = container.querySelector("#rev")
  const inside = container.querySelector("#inside")
  const sales = container.querySelector("#sales")
  const alerts = container.querySelector("#alerts")

  let revenue = 150000
  let people = 4200

  setInterval(() => {

    revenue += Math.floor(Math.random() * 3000)
    people += Math.floor(Math.random() * 6 - 3)

    rev.textContent = "$" + revenue.toLocaleString("es-AR")
    inside.textContent = people
    sales.textContent = Math.floor(Math.random() * 45)
    alerts.textContent = Math.random() > 0.85 ? 1 : 0

  }, 2000)
}

/* =========================================================
   CINEMATIC CHART (más lento y elegante)
========================================================= */

function animateChart(container) {

  const canvas = container.querySelector("#chart")
  const ctx = canvas.getContext("2d")

  function resizeCanvas() {
    const width = canvas.parentElement.clientWidth
    canvas.width = width
    canvas.height = 260
  }

  // 🔥 esperar layout
  requestAnimationFrame(() => {
    resizeCanvas()
    draw()
  })

  let points = Array.from({ length: 50 }, () => Math.random() * 100)
  let frame = 0

  function draw() {

    frame++

    if (frame % 10 === 0) {
      points.shift()
      points.push(Math.random() * 100)
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.beginPath()
    ctx.moveTo(0, 200 - points[0])

    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(i * (canvas.width / points.length), 200 - points[i])
    }

    ctx.strokeStyle = "#00ffd0"
    ctx.lineWidth = 2
    ctx.shadowColor = "#00ffd0"
    ctx.shadowBlur = 25
    ctx.stroke()
    ctx.shadowBlur = 0

    requestAnimationFrame(draw)
  }
}

/* =========================================================
   GATES
========================================================= */

function animateGates(container) {

  const config = [
    { id: "gateA", base: 18 },
    { id: "gateB", base: 32 },
    { id: "gateVIP", base: 10 }
  ]

  setInterval(() => {

    config.forEach(g => {

      const el = container.querySelector("#" + g.id)
      const flowEl = el.querySelector(".gate-flow")
      const insideEl = el.querySelector(".gate-inside")

      const flow = Math.floor(g.base + Math.random() * 20)
      const inside = Math.floor(200 + Math.random() * 180)

      flowEl.textContent = `${flow}/min`
      insideEl.textContent = `${inside} dentro`

      el.classList.remove("low", "medium", "high")

      if (flow > 45) el.classList.add("high")
      else if (flow > 30) el.classList.add("medium")
      else el.classList.add("low")

    })

  }, 2200)
}

/* =========================================================
   HEATMAP + AI
========================================================= */

function animateHeatmap(container) {

  const canvas = container.querySelector("#heatmapCanvas")
  const ctx = canvas.getContext("2d")
  const aiFeed = container.querySelector("#aiFeed")

  // 🔥 ZONAS RESPONSIVE
  const zones = [
    { name: "Puerta A", xFactor: 0.15, yFactor: 0.25 },
    { name: "Puerta B", xFactor: 0.85, yFactor: 0.25 },
    { name: "Main Bar", xFactor: 0.5, yFactor: 0.45 },
    { name: "VIP Lounge", xFactor: 0.75, yFactor: 0.7 },
    { name: "Dancefloor", xFactor: 0.35, yFactor: 0.65 }
  ]

  // 🔥 RANDOMIZER (estaba faltando en tu scope)
  function randomize(z) {
    z.access = Math.random()
    z.consumption = Math.random()
    z.occupancy = Math.random()
  }

  function intensity(z) {
    return (
      z.occupancy * 0.4 +
      z.consumption * 0.35 +
      z.access * 0.25
    )
  }

  function resizeCanvas() {
    const width = canvas.parentElement.clientWidth
    if (!width) return

    canvas.width = width
    canvas.height = 420
  }

  function drawZone(z) {

    const x = canvas.width * z.xFactor
    const y = canvas.height * z.yFactor

    const i = intensity(z)
    const radius = 80 + i * 100

    if (!isFinite(x) || !isFinite(y) || !isFinite(radius)) return

    const gradient = ctx.createRadialGradient(
      x, y, 0,
      x, y, radius
    )

    gradient.addColorStop(0, getMixedColor(z))
    gradient.addColorStop(1, "transparent")

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  function drawLabels() {
    ctx.fillStyle = "rgba(255,255,255,.8)"
    ctx.font = "14px sans-serif"

    zones.forEach(z => {
      const x = canvas.width * z.xFactor
      const y = canvas.height * z.yFactor
      ctx.fillText(z.name, x - 40, y - 90)
    })
  }

  function generateInsight() {

  if (!aiFeed) return

  const hottest = [...zones]
    .sort((a, b) => intensity(b) - intensity(a))[0]

  const i = intensity(hottest)

  let message = ""
  let type = "normal"

  if (i > 0.85) {
    message = `⚠ ${hottest.name} entrando en zona crítica`
    type = "critical"
  }
  else if (hottest.consumption > 0.8) {
    message = `💰 ${hottest.name} con consumo elevado`
    type = "money"
  }
  else if (hottest.occupancy > 0.75) {
    message = `👥 Alta ocupación en ${hottest.name}`
    type = "crowd"
  }
  else {
    message = `🟢 Operación estable`
    type = "normal"
  }

  // 🔥 Anti-duplicado
  if (message === lastInsight) return
  lastInsight = message

  insightCooldown = true
  setTimeout(() => insightCooldown = false, 6000)

  const row = document.createElement("div")
  row.className = `ai-row ai-${type}`
  row.textContent = message

  // Fade in
  row.style.opacity = "0"
  row.style.transform = "translateY(10px)"
  row.style.transition = "all 0.6s ease"

  aiFeed.prepend(row)

  requestAnimationFrame(() => {
    row.style.opacity = "1"
    row.style.transform = "translateY(0)"
  })

  while (aiFeed.children.length > 4) {
    aiFeed.removeChild(aiFeed.lastChild)
  }
}

  // 🔥 INIT
  zones.forEach(randomize)

  requestAnimationFrame(() => {
    resizeCanvas()
    loop()
  })

  let lastInsight = ""
let insightCooldown = false

setInterval(() => {
  zones.forEach(randomize)

  if (!insightCooldown) {
    generateInsight()
  }

}, 4000)

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    zones.forEach(drawZone)
    drawLabels()
    requestAnimationFrame(loop)
  }
}

function getMixedColor(z) {

  const i = z.occupancy * 0.4 +
            z.consumption * 0.35 +
            z.access * 0.25

  if (z.name.includes("VIP"))
    return `rgba(255,0,200,${0.4 + i * 0.6})`

  if (i < 0.3) return `rgba(0,150,255,${0.3 + i})`
  if (i < 0.6) return `rgba(0,255,150,${0.4 + i})`
  if (i < 0.8) return `rgba(255,200,0,${0.5 + i})`
  return `rgba(255,0,80,${0.6 + i})`
}