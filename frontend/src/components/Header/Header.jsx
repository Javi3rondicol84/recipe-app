import { useAuth } from '../../context/AuthContext';
import { NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const { isLoggedIn, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">
          <NavLink to="/home">MyRecipe</NavLink>
        </h1>
        <nav className="nav">
          <NavLink 
            to="/home" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Home
          </NavLink>
          <NavLink 
            to="/recipes" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Recipes
          </NavLink>
          <NavLink 
            to="/favorites" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Favorites
          </NavLink>
          <NavLink 
            to="/shopping-list" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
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
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
