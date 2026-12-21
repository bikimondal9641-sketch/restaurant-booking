
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://restaurant-booking-server-a5ez.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      if (data.user.role !== "admin") {
        setMessage("Access denied. Admin account required.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/admin");
    } catch (error) {
      setMessage("Cannot connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dine-auth-page">
      <header className="dine-auth-nav">
        <Link to="/" className="dine-auth-brand">
          <span className="dine-auth-brand-icon">D</span>
          <span>Dine<span>Ease</span></span>
        </Link>

        <Link to="/" className="dine-auth-home-link">
          ← Back to Home
        </Link>
      </header>

      <main className="dine-auth-main">
        <section className="dine-auth-visual">
          <div className="dine-auth-visual-overlay">
            <span className="dine-auth-eyebrow">
              DINEEASE MANAGEMENT
            </span>

            <h1>
              Manage with
              <br />
              <span>excellence.</span>
            </h1>

            <p>
              Welcome to the DineEase administration
              portal. Manage reservations and restaurant
              operations from one place.
            </p>

            <div className="dine-auth-visual-line" />

            <span className="dine-auth-visual-caption">
              ADMINISTRATION · CONTROL · EXCELLENCE
            </span>
          </div>
        </section>

        <section className="dine-auth-form-section">
          <div className="dine-auth-form-card">
            <span className="dine-auth-small-label">
              ADMINISTRATOR ACCESS
            </span>

            <h2>Admin Sign In</h2>

            <p className="dine-auth-description">
              Sign in with your administrator credentials.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="dine-auth-field">
                <label htmlFor="admin-email">
                  Email Address
                </label>

                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="dine-auth-field">
                <label htmlFor="admin-password">
                  Password
                </label>

                <div className="dine-auth-password-wrap">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="dine-auth-show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {message && (
                <div className="dine-auth-message">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="dine-auth-submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Admin Sign In"}
                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="dine-auth-footer">
              Authorized administrators only.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminLogin;
