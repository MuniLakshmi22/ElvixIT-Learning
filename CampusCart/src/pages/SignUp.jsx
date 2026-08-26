import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from || "/";

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    login(email.trim());

    navigate(redirectPath, { replace: true });
  };

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="auth-label">JOIN CAMPUSCART</p>

        <h1>Create Account</h1>

        <p>
          Create your student shopping account to continue.
        </p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <label htmlFor="name">Full Name</label>

        <input
          id="name"
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
        />

        <label htmlFor="signup-email">Email Address</label>

        <input
          id="signup-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />

        <label htmlFor="signup-password">Password</label>

        <input
          id="signup-password"
          type="password"
          placeholder="Minimum 6 characters"
          value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
          autoComplete="new-password"
        />

        <label htmlFor="confirm-password">
          Confirm Password
        </label>

        <input
          id="confirm-password"
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(event) =>
            setConfirmPassword(event.target.value)
          }
          autoComplete="new-password"
        />

        <button
          type="submit"
          className="primary-button full-button"
        >
          Create Account
        </button>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link
            to="/signin"
            state={{ from: redirectPath }}
          >
            Sign In
          </Link>
        </p>
      </form>
    </section>
  );
}

export default SignUp;