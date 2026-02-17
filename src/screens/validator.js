import { Icons } from "../ui/icons.js"

export function Validator() {

  const el = document.createElement("div")

  el.innerHTML = `
    <div style="
      padding:60px;
      text-align:center;
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:20px;
    ">

      ${Icons.validator(48)}

      <h1>Acceso VIP</h1>
      <p>Ingreso aprobado en 2.1 segundos</p>

      <a href="#pos" class="btn">
        ${Icons.pos(20)}
        Ir a POS
      </a>

    </div>
  `

  return el
}