
import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Search,
  Menu,
} from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="logo">
          <GraduationCap size={32} />
          <span>Connect<span className="logo-highlight">Campus</span></span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Buttons */}
        <div className="nav-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/signup" className="signup-btn">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu */}
        <button className="menu-btn">
          <Menu size={26} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
