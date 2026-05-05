import { NavLink, Outlet } from 'react-router-dom'
import './App.css'

export default function Shell() {
  return (
    <div className="shell">
      <nav className="site-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
        >
          Toto Picker
        </NavLink>
        <NavLink
          to="/multi"
          className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
        >
          Multi Pick
        </NavLink>
      </nav>
      <Outlet />
    </div>
  )
}
