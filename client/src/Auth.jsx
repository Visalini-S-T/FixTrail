import { useState } from "react";
import API from "./api";
import { ShieldCheck, Mail, Lock, User, ArrowRight } from "lucide-react";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await API.post(endpoint, payload);

      if (isRegister) {
        setIsRegister(false);
        setError("Registration successful. Please log in.");
        setPassword("");
      } else {
        onLogin(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand-logo">
          <ShieldCheck size={30} />
        </div>
        <h1>FixTrail</h1>
        <p className="brand-tagline">
          Your developer error memory.
        </p>
        <div className="brand-message">
          <h2>Debug smarter.<br />Remember solutions.</h2>
          <p>
            Keep track of recurring errors, save proven fixes,
            and spend less time solving the same problem twice.
          </p>
          <div className="brand-points">
            <span>? Smart error fingerprinting</span>
            <span>? Reusable solutions</span>
            <span>? Personal debugging history</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <div className="mobile-brand">
            <ShieldCheck size={26} />
            <span>FixTrail</span>
          </div>

          <span className="auth-eyebrow">
            DEVELOPER WORKSPACE
          </span>
          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-subtitle">
            {isRegister
              ? "Start building your personal error knowledge base."
              : "Sign in to continue to your workspace."}
          </p>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <label className="auth-field">
                <span>Full name</span>
                <div className="auth-input">
                  <User size={18} />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </label>
            )}

            <label className="auth-field">
              <span>Email address</span>
              <div className="auth-input">
                <Mail size={18} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>

            <label className="auth-field">
              <span>Password</span>
              <div className="auth-input">
                <Lock size={18} />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>
            </label>

            {error && (
              <div className="auth-message" role="alert">
                {error}
              </div>
            )}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister
              ? "Already have an account?"
              : "New to FixTrail?"}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </p>

          <p className="auth-footer">
            Secure personal workspace · FixTrail
          </p>
        </div>
      </section>
    </main>
  );
}

export default Auth;
