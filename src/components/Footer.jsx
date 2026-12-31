
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="logo">
            <span style={{ fontSize: "32px" }}>🎓</span>
            <span>
              Connect<span className="logo-highlight">Campus</span>
            </span>
          </Link>

          <p>
            Connecting students with their dream careers.
            Find jobs, internships, and placement opportunities
            all in one place.
          </p>

          {/* Social Links */}
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              💻
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              💼
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              📸
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/internships">Internships</Link>
        </div>

        {/* Students */}
        <div className="footer-links">
          <h3>For Students</h3>
          <Link to="/signup">Create Account</Link>
          <Link to="/login">Student Login</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Stay Connected</h3>

          <p>
            Start your career journey with ConnectCampus.
          </p>

          <Link to="/contact" className="footer-contact-btn">
            Contact Us <span>→</span>
          </Link>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © 2026 ConnectCampus. All rights reserved.
        </p>

        <p>Made with ❤️ for Students</p>
      </div>
    </footer>
  );
}

export default Footer;
