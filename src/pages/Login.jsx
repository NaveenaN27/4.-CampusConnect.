
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    localStorage.setItem("userEmail", email);

    alert("Login Successful!");

    navigate("/dashboard");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <Link to="/" className="auth-logo">
          <GraduationCap size={36} />
          <span>
            Connect<span className="logo-highlight">Campus</span>
          </span>
        </Link>

        <div className="auth-heading">
          <h1>Welcome Back!</h1>

          <p>
            Login to continue your career journey.
          </p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">

          <label>Email Address</label>

          <div className="auth-input">
            <Mail size={20} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="auth-input">
            <Lock size={20} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          <div className="auth-options">
            <label className="remember-label">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="auth-submit-btn">
            Login <ArrowRight size={20} />
          </button>

        </form>

        <div className="auth-bottom">
          <p>
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </div>

      </div>

    </div>
  );
}

export default Login;
