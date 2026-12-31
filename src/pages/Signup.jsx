
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("connectCampusUser", JSON.stringify(user));
    localStorage.setItem("userEmail", email);

    alert("Account Created Successfully!");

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
          <h1>Create Account</h1>

          <p>
            Join ConnectCampus and start your career journey.
          </p>
        </div>

        <form onSubmit={handleSignup} className="auth-form">

          <label>Full Name</label>

          <div className="auth-input">
            <UserRound size={20} />

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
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

          <label className="remember-label">
            <input type="checkbox" required />
            I agree to the Terms & Conditions
          </label>

          <button type="submit" className="auth-submit-btn">
            Create Account <ArrowRight size={20} />
          </button>

        </form>

        <div className="auth-bottom">
          <p>
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>

      </div>

    </div>
  );
}

export default Signup;
