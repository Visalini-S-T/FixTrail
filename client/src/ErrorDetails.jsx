import { useEffect, useState } from "react";
import { ArrowLeft, Check, Clock3, Heart, Send, Wrench } from "lucide-react";
import API from "./api";
import "./ErrorDetails.css";

function ErrorDetails({ error, onBack }) {
  const [fixes, setFixes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [solution, setSolution] = useState("");
  const [stepsText, setStepsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [helpfulLoading, setHelpfulLoading] = useState({});

  useEffect(() => {
    const fetchFixes = async () => {
      setLoading(true);
      setLoadError("");

      try {
        const token = localStorage.getItem("fixtrail_token");
        const response = await API.get(`/fixes/${error._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFixes(response.data.fixes || []);
      } catch (requestError) {
        setLoadError(
          requestError.response?.data?.message ||
            "Unable to load solutions. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFixes();
  }, [error._id]);

  const showMessage = (type, text) => {
    setMessageType(type);
    setMessage(text);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setSaving(true);

    const steps = stepsText
      .split("\n")
      .map((step) => step.trim())
      .filter(Boolean);

    try {
      const token = localStorage.getItem("fixtrail_token");
      const response = await API.post(
        `/fixes/${error._id}`,
        { solution, steps },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setFixes((currentFixes) => [response.data.fix, ...currentFixes]);
      setSolution("");
      setStepsText("");
      showMessage("success", response.data.message || "Solution saved successfully.");
    } catch (requestError) {
      showMessage(
        "error",
        requestError.response?.data?.message || "Unable to save solution."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleHelpful = async (fixId) => {
    setMessage("");
    setHelpfulLoading((current) => ({ ...current, [fixId]: true }));

    try {
      const token = localStorage.getItem("fixtrail_token");
      const response = await API.post(
        `/fixes/helpful/${fixId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setFixes((currentFixes) =>
        currentFixes.map((fix) =>
          fix._id === fixId
            ? { ...fix, helpfulCount: response.data.helpfulCount }
            : fix
        )
      );
      showMessage("success", response.data.message || "Feedback submitted.");
    } catch (requestError) {
      showMessage(
        "error",
        requestError.response?.data?.message || "Unable to submit feedback."
      );
    } finally {
      setHelpfulLoading((current) => ({ ...current, [fixId]: false }));
    }
  };

  return (
    <main className="error-details-page">
      <div className="error-details-shell">
        <button type="button" className="details-back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <header className="details-header">
          <div className="details-heading-icon"><Wrench size={22} /></div>
          <div>
            <p className="details-eyebrow">ERROR MEMORY</p>
            <h1>{error.title}</h1>
          </div>
        </header>

        <section className="details-card" aria-label="Error information">
          <div className="error-meta">
            <div className="error-meta-item">
              <span>Category</span>
              <strong>{error.category || "Other"}</strong>
            </div>
            <div className="error-meta-item">
              <span>Severity</span>
              <strong className={`severity-value severity-${error.severity || "medium"}`}>
                {error.severity || "medium"}
              </strong>
            </div>
            <div className="error-meta-item">
              <span>Status</span>
              <strong>{error.status || "open"}</strong>
            </div>
            <div className="error-meta-item">
              <span>Created</span>
              <strong className="created-value">
                <Clock3 size={14} />
                {error.createdAt
                  ? new Date(error.createdAt).toLocaleString()
                  : "Date unavailable"}
              </strong>
            </div>
          </div>

          <div className="original-log-section">
            <h2>Original error log</h2>
            <pre className="original-log">{error.originalLog}</pre>
          </div>
        </section>

        <section className="solutions-section">
          <div className="section-heading">
            <div>
              <p className="details-eyebrow">COMMUNITY KNOWLEDGE</p>
              <h2>Solutions</h2>
            </div>
            <span className="solution-count">{fixes.length}</span>
          </div>

          {message && (
            <p className={`details-message ${messageType}`} role={messageType === "error" ? "alert" : "status"}>
              {messageType === "success" && <Check size={16} />}
              {message}
            </p>
          )}

          {loading ? (
            <p className="details-state">Loading solutions...</p>
          ) : loadError ? (
            <p className="details-message error" role="alert">{loadError}</p>
          ) : fixes.length === 0 ? (
            <div className="empty-solutions">
              <Wrench size={20} />
              <p>No solutions yet. Share the first fix for this error.</p>
            </div>
          ) : (
            <div className="solution-list">
              {fixes.map((fix) => (
                <article className="solution-card" key={fix._id}>
                  <p className="solution-text">{fix.solution}</p>
                  {fix.steps?.length > 0 && (
                    <div className="solution-steps">
                      <h3>Resolution steps</h3>
                      <ol>
                        {fix.steps.map((step, index) => (
                          <li key={`${fix._id}-${index}`}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  <div className="solution-footer">
                    <button
                      type="button"
                      className="helpful-button"
                      onClick={() => handleHelpful(fix._id)}
                      disabled={helpfulLoading[fix._id]}
                    >
                      <Heart size={16} />
                      {helpfulLoading[fix._id] ? "Sending..." : "Helpful"}
                      <span>{fix.helpfulCount || 0}</span>
                    </button>
                    <time>
                      {fix.createdAt ? new Date(fix.createdAt).toLocaleDateString() : ""}
                    </time>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="solution-form-card">
          <div className="section-heading">
            <div>
              <p className="details-eyebrow">CONTRIBUTE</p>
              <h2>Add a solution</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="solution-form">
            <label>
              Solution
              <textarea
                value={solution}
                onChange={(event) => setSolution(event.target.value)}
                placeholder="Describe what fixed this error..."
                rows={4}
                required
              />
            </label>
            <label>
              Step-by-step instructions
              <textarea
                value={stepsText}
                onChange={(event) => setStepsText(event.target.value)}
                placeholder={"Enter one step per line\nFor example: Check the database connection string"}
                rows={5}
              />
              <span className="field-hint">Enter each resolution step on a separate line.</span>
            </label>
            <button type="submit" className="submit-solution-button" disabled={saving}>
              <Send size={16} />
              {saving ? "Saving..." : "Save solution"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default ErrorDetails;
