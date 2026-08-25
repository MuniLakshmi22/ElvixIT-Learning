import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from || "/";

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    login(email.trim());

    navigate(redirectPath, { replace: true });
  };

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="auth-label">WELCOME BACK</p>

        <h1>Sign In</h1>

        <p>
          Sign in to continue shopping and complete your
          checkout.
        </p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />

        <button
          type="submit"
          className="primary-button full-button"
        >
          Sign In
        </button>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link
            to="/signup"
            state={{ from: redirectPath }}
          >
            Create one
          </Link>
        </p>
      </form>
    </section>
  );
}

export default SignIn;