import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Bug,
  CheckCircle,
  Wrench,
  LogOut,
  PlusCircle,
  Clock,
  Search
} from "lucide-react";
import API from "./api";
import SubmitError from "./SubmitError";
import ErrorDetails from "./ErrorDetails";
import "./Dashboard.css";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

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

  const categories = [...new Set(errors.map((error) => error.category || "Other"))]
    .sort((first, second) => first.localeCompare(second));
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredErrors = errors.filter((error) => {
    const matchesTitle = (error.title || "").toLowerCase().includes(normalizedSearch);
    const matchesStatus =
      !statusFilter || (error.status || "").toLowerCase() === statusFilter;
    const matchesSeverity =
      !severityFilter || (error.severity || "").toLowerCase() === severityFilter;
    const matchesCategory =
      !categoryFilter || (error.category || "Other") === categoryFilter;

    return matchesTitle && matchesStatus && matchesSeverity && matchesCategory;
  });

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

          {errors.length > 0 && (
            <div className="error-history-filters">
              <label className="error-search-field">
                <span className="visually-hidden">Search errors by title</span>
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search errors by title..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </label>

              <label className="error-filter-field">
                <span>Status</span>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="">All statuses</option>
                  <option value="open">Open</option>
                  <option value="resolved">Resolved</option>
                </select>
              </label>

              <label className="error-filter-field">
                <span>Severity</span>
                <select
                  value={severityFilter}
                  onChange={(event) => setSeverityFilter(event.target.value)}
                >
                  <option value="">All severities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </label>

              <label className="error-filter-field">
                <span>Category</span>
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                >
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {errors.length === 0 ? (
            <p>No errors submitted yet.</p>
          ) : filteredErrors.length === 0 ? (
            <p className="error-history-empty" role="status">
              No errors match your search and filters. Try adjusting or clearing them.
            </p>
          ) : (
            <div style={{
              display: "grid",
              gap: "15px",
              marginTop: "20px"
            }}>
              {filteredErrors.map((error) => (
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

