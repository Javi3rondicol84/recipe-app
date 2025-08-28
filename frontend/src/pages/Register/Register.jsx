import './Register.css';

export default function Register() {
  return (
    <div className="register-page">
      <div className="register-container">
        <h1 className="register-title">Register</h1>
        <form className="register-form">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Your name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@example.com" required />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" required />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input type="password" id="confirmPassword" placeholder="Confirm your password" required />

          <button type="submit" className="register-button">Sign Up</button>
        </form>
        <p className="register-footer-text">
          Already have an account? <a href="/login" className="register-login-link">Login</a>
        </p>
      </div>
    </div>
  );
}
