import { NavLink } from 'react-router-dom'

const enlaces = [
  { to: '/inicio', label: 'Inicio' },
  { to: '/docentes', label: 'Listar docentes' },
  { to: '/crear', label: 'Formulario crear docentes' },
]

function MenuNavegacion() {
  return (
    <nav className="nav-menu card shadow-sm mb-4">
      <div className="card-body py-3">
        <ul className="nav nav-pills gap-2">
          {enlaces.map((enlace) => (
            <li className="nav-item" key={enlace.to}>
              <NavLink className="nav-link" to={enlace.to}>
                {enlace.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default MenuNavegacion
