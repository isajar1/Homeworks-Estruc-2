import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function LoginPage() {
  const navigate = useNavigate();
  const { login, error, clearError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await login(email, password);
      navigate("/tasks");
    } catch {
      return;
    }
  };

  return (
    <main className="auth-shell">
      <div className="card auth-card shadow-sm">
        <div className="card-body p-4">
          <span className="badge text-bg-dark mb-3">Challenge 07</span>
          <h1 className="h3 mb-2">Login</h1>
          <p className="text-secondary mb-4">
            Sign in with Firebase and continue to your tasks.
          </p>

          <form onSubmit={handleSubmit} className="d-grid gap-3">
            <input
              className="form-control"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onFocus={clearError}
              required
            />
            <input
              className="form-control"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onFocus={clearError}
              required
            />

            {error && <div className="alert alert-danger mb-0">{error}</div>}

            <button className="btn btn-dark" type="submit">
              Login
            </button>
          </form>

          <p className="mt-4 mb-0 text-secondary">
            No account yet? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
