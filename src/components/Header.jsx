import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <img src="../src/assets/logo-color.svg" className="header-img" />
      <nav className="header-container">
        <ul>
          <NavLink
            to={'/'}
            className={({ isActive }) => (isActive ? 'active' : 'none')}
          >
            <li className="nav-btn">Accueil</li>
          </NavLink>
          <NavLink
            to={'/about'}
            className={({ isActive }) => (isActive ? 'active' : 'none')}
          >
            <li className="nav-btn">A propos</li>
          </NavLink>
        </ul>
      </nav>
    </header>
  );
}
