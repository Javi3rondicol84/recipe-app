import './Login.css';

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">Login</h1>
        <form className="login-form">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@example.com" required />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" required />

          <button type="submit" className="login-button">Sign In</button>
        </form>
        <p className="login-footer-text">
          Don't have an account? <a href="/register" className="login-register-link">Register</a>
        </p>
      </div>
    </div>
  );
}
