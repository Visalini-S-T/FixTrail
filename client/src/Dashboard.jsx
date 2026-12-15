import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Bug,
  CheckCircle,
  Wrench,
  LogOut,
  PlusCircle,
  Clock
} from "lucide-react";
import API from "./api";
import SubmitError from "./SubmitError";
import ErrorDetails from "./ErrorDetails";

function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState({
    totalErrors: 0,
    openErrors: 0,
    resolvedErrors: 0,
    totalFixes: 0
  });

  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSubmit, setShowSubmit] = useState(false);
  const [selectedError, setSelectedError] = useState(null);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("fixtrail_token");
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const [statsResponse, errorsResponse] = await Promise.all([
        API.get("/dashboard/stats", config),
        API.get("/errors", config)
      ]);

      setStats(statsResponse.data);
      setErrors(errorsResponse.data.errors || []);
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const cards = [
    { title: "Total Errors", value: stats.totalErrors, icon: Bug },
    { title: "Open Errors", value: stats.openErrors, icon: LayoutDashboard },
    { title: "Resolved Errors", value: stats.resolvedErrors, icon: CheckCircle },
    { title: "Total Solutions", value: stats.totalFixes, icon: Wrench }
  ];

  if (selectedError) {
    return (
      <ErrorDetails
        error={selectedError}
        onBack={() => setSelectedError(null)}
      />
    );
  }

  if (showSubmit) {
    return (
      <div>
        <button onClick={() => setShowSubmit(false)}>
          Back to Dashboard
        </button>
        <SubmitError />
      </div>
    );
  }

  return (
    <div style={{
      padding: "35px",
      fontFamily: "Arial, sans-serif",
      background: "#f5f7fb",
      minHeight: "100vh"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <h1>FixTrail Dashboard</h1>
          <p>Welcome back, {user.name}!</p>
        </div>

        <button onClick={onLogout}>
          <LogOut size={16} /> Logout
        </button>
      </header>

      <div style={{ marginTop: "30px" }}>
        <button onClick={() => setShowSubmit(true)}>
          <PlusCircle size={18} /> Submit New Error
        </button>
      </div>

      <h2 style={{ marginTop: "40px" }}>Overview</h2>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px"
          }}>
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <div key={card.title} style={{
                  padding: "25px",
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  background: "#fff"
                }}>
                  <Icon size={25} />
                  <h3>{card.title}</h3>
                  <h2>{card.value}</h2>
                </div>
              );
            })}
          </div>

          <h2 style={{ marginTop: "40px" }}>Error History</h2>

          {errors.length === 0 ? (
            <p>No errors submitted yet.</p>
          ) : (
            <div style={{
              display: "grid",
              gap: "15px",
              marginTop: "20px"
            }}>
              {errors.map((error) => (
                <div key={error._id} style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "10px",
                  border: "1px solid #ddd"
                }}>
                  <h3>
                    <button
                      type="button"
                      className="error-title-button"
                      onClick={() => setSelectedError(error)}
                    >
                      {error.title}
                    </button>
                  </h3>
                  <p>
                    Category: {error.category} | Severity: {error.severity}
                  </p>
                  <p>
                    <Clock size={14} /> Status: {error.status}
                  </p>
                  <p style={{ color: "#666", fontSize: "13px" }}>
                    Submitted: {new Date(error.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;

