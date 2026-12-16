
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email.trim(), password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-section">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="login-icon">
          <ShieldCheck size={32} />
        </div>

        <span className="section-tag">SECURE ADMIN ACCESS</span>

        <h1>
          Welcome <span>Back.</span>
        </h1>

        <p>Sign in to manage your PixelCraft Digital website.</p>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="admin-email">Email Address</label>

          <div className="login-input">
            <Mail size={19} />

            <input
              id="admin-email"
              name="pixelcraft-admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="off"
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>

          <div className="login-input">
            <Lock size={19} />

            <input
              id="admin-password"
              name="pixelcraft-admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login to Dashboard"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <div className="login-security">
          <Lock size={14} />
          <span>Your admin session is protected.</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Login;
