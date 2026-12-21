
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

const API_URL =
  "https://restaurant-booking-server-a5ez.onrender.com/api/admin";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/stats`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load dashboard.");
        }

        setStats(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/admin/login");
  };

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const statCards = [
    {
      title: "Total Bookings",
      value: stats?.totalBookings ?? 0,
      icon: "▤",
    },
    {
      title: "Today's Bookings",
      value: stats?.todayBookings ?? 0,
      icon: "◷",
    },
    {
      title: "Confirmed Bookings",
      value: stats?.confirmedBookings ?? 0,
      icon: "✓",
    },
    {
      title: "Cancelled Bookings",
      value: stats?.cancelledBookings ?? 0,
      icon: "×",
    },
    {
      title: "Total Tables",
      value: stats?.totalTables ?? 0,
      icon: "▦",
    },
    {
      title: "Total Customers",
      value: stats?.totalCustomers ?? 0,
      icon: "♙",
    },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          <span className="admin-brand-icon">D</span>
          <span>Dine<span>Ease</span></span>
        </Link>

        <p className="admin-sidebar-label">MANAGEMENT</p>

        <nav className="admin-nav">
          <Link to="/admin" className="admin-nav-link active">
            <span>▦</span> Overview
          </Link>

          <Link to="/admin/bookings" className="admin-nav-link">
            <span>▤</span> Bookings
          </Link>

          <Link to="/admin/tables" className="admin-nav-link">
            <span>▥</span> Tables
          </Link>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>{user?.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="admin-logout"
            onClick={handleLogout}
          >
            ↪ Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">DINEEASE MANAGEMENT</span>
            <h1>Dashboard Overview</h1>
            <p>Welcome back, {user?.name || "Admin"}.</p>
          </div>

          <div className="admin-date">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
        </header>

        {loading && (
          <div className="admin-message">
            Loading dashboard statistics...
          </div>
        )}

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}

        {!loading && stats && (
          <>
            <section className="admin-welcome">
              <div>
                <span>RESTAURANT OVERVIEW</span>
                <h2>Everything in one place.</h2>
                <p>
                  Monitor reservations, customers and restaurant
                  activity from your dashboard.
                </p>
              </div>
              <div className="admin-welcome-symbol">D</div>
            </section>

            <section className="admin-stats-grid">
              {statCards.map((card) => (
                <div className="admin-stat-card" key={card.title}>
                  <div className="admin-stat-top">
                    <span>{card.title}</span>
                    <span className="admin-stat-icon">{card.icon}</span>
                  </div>

                  <strong>{card.value}</strong>
                </div>
              ))}
            </section>

            <section className="admin-quick-section">
              <div>
                <span className="admin-eyebrow">QUICK ACCESS</span>
                <h2>Manage your restaurant</h2>
                <p>
                  Open a section to manage your restaurant operations.
                </p>
              </div>

              <div className="admin-quick-grid">
                <Link to="/admin/bookings" className="admin-quick-card">
                  <span>▤</span>
                  <strong>Manage Bookings</strong>
                  <small>View and manage reservations</small>
                  <b>Open section →</b>
                </Link>

                <Link to="/admin/tables" className="admin-quick-card">
                  <span>▥</span>
                  <strong>Manage Tables</strong>
                  <small>View and add restaurant tables</small>
                  <b>Open section →</b>
                </Link>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
