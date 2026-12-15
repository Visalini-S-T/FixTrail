
import { useState } from "react";
import { Bug, Send } from "lucide-react";
import API from "./api";

function SubmitError() {
  const [title, setTitle] = useState("");
  const [originalLog, setOriginalLog] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [category, setCategory] = useState("Other");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("fixtrail_token");

      const response = await API.post(
        "/errors/analyze",
        { title, originalLog, severity, category },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.isDuplicate) {
        setMessage("Duplicate error detected! This error already exists.");
      } else {
        setMessage("Error submitted successfully!");
      }

      setTitle("");
      setOriginalLog("");
      setSeverity("medium");
      setCategory("Other");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to submit error."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "750px", margin: "40px auto", padding: "20px" }}>
      <h1><Bug size={28} /> Submit New Error</h1>
      <p>Save an error log and let FixTrail check for duplicates.</p>

      <form onSubmit={handleSubmit}>
        <label>Error Title</label>
        <input
          type="text"
          placeholder="Example: Database Connection Error"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Error Log</label>
        <textarea
          placeholder="Paste your complete error log here..."
          value={originalLog}
          onChange={(e) => setOriginalLog(e.target.value)}
          required
          rows={8}
          style={inputStyle}
        />

        <label>Severity</label>
        <select value={severity} onChange={(e) => setSeverity(e.target.value)} style={inputStyle}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
          <option value="Other">Other</option>
          <option value="Database">Database</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Network">Network</option>
          <option value="Authentication">Authentication</option>
        </select>

        <button type="submit" disabled={loading}>
          <Send size={16} />
          {loading ? "Submitting..." : "Submit Error"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0 20px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  boxSizing: "border-box"
};

export default SubmitError;
