import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Sección 1: Logo + texto */}
        <div className="footer-brand">
          <h2 className="footer-logo">MyRecipe</h2>
          <p className="footer-text">&copy; {new Date().getFullYear()} MyRecipe. All rights reserved.</p>
        </div>

        {/* Sección 2: Links útiles */}
        <div className="footer-links">
          <h3 className="footer-section-title">Quick Links</h3>
          <ul>
            <li><a href="/home" className="footer-link">Home</a></li>
            <li><a href="/recipes" className="footer-link">Recipes</a></li>
            <li><a href="/shopping-list" className="footer-link">Shopping List</a></li>
            <li><a href="/login" className="footer-link">Login</a></li>
          </ul>
        </div>

        {/* Sección 3: Redes sociales (dummy) */}
        <div className="footer-social">
          <h3 className="footer-section-title">Follow Us</h3>
          <div className="social-icons">
            <a href="#" className="social-icon">FB</a>
            <a href="#" className="social-icon">TW</a>
            <a href="#" className="social-icon">IG</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
