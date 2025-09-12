import { useAuth } from '../../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import './Header.css';

export default function Header() {
  const { isLoggedIn, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">
          <NavLink to="/home">MyRecipe</NavLink>
        </h1>

        {/* Botón hamburguesa para mobile */}
        <button className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <NavLink 
            to="/home" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink 
            to="/recipes" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onClick={() => setMenuOpen(false)}
          >
            Recipes
          </NavLink>
          <NavLink 
            to="/favorites" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onClick={() => setMenuOpen(false)}
          >
            Favorites
          </NavLink>
          <NavLink 
            to="/shopping-list" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onClick={() => setMenuOpen(false)}
          >
            Shopping List
          </NavLink>

          {isLoggedIn ? (
            <button onClick={logout} className="nav-link login">
              Logout
            </button>
          ) : (
            <NavLink 
              to="/login" 
              className={({ isActive }) => isActive ? "nav-link active login" : "nav-link login"}
              onClick={() => setMenuOpen(false)}
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
