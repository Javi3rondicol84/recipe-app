import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo"><a href="/home">MyRecipe</a></h1>
        <nav className="nav">
          <a href="/home" className="nav-link">Home</a>
          <a href="/recipes" className="nav-link">Recipes</a>
          <a href="/favorites" className="nav-link">Favorites</a>
          <a href="/shopping-list" className="nav-link">Shopping List</a>
          <a href="/login" className="nav-link login">Login</a>
        </nav>
      </div>
    </header>
  );
}
