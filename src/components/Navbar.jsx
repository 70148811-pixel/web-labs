import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          📚 React Firebase CRUD
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/items" className="nav-link">
            View All
          </NavLink>
          <NavLink to="/create" className="nav-link">
            Create
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
