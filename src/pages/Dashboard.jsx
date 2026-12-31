
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  ArrowRight,
  LogOut,
  MapPin,
  Trophy,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("connectCampusUser") || "{}"
  );

  const email = localStorage.getItem("userEmail") || "student@gmail.com";

  const handleLogout = () => {
    localStorage.removeItem("userEmail");

    alert("Logged out successfully!");

    navigate("/login");
  };

  const dashboardStats = [
    {
      icon: BriefcaseBusiness,
      title: "Available Jobs",
      value: "500+",
    },
    {
      icon: Building2,
      title: "Companies",
      value: "200+",
    },
    {
      icon: GraduationCap,
      title: "Internships",
      value: "100+",
    },
    {
      icon: Trophy,
      title: "Career Growth",
      value: "100%",
    },
  ];

  return (
    <div className="dashboard-page">

      <section className="dashboard-welcome">

        <div>
          <span className="section-tag">STUDENT DASHBOARD</span>

          <h1>
            Welcome Back,{" "}
            <span className="section-gradient">
              {user.name || "Student"}!
            </span>
          </h1>

          <p>{email}</p>
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </section>

      <section className="dashboard-stats">

        {dashboardStats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="dashboard-stat-card" key={index}>
              <div className="dashboard-stat-icon">
                <Icon size={26} />
              </div>

              <h2>{stat.value}</h2>

              <p>{stat.title}</p>
            </div>
          );
        })}

      </section>

      <section className="dashboard-content">

        <div className="dashboard-section-heading">
          <h2>Explore Opportunities</h2>

          <p>
            Find the perfect opportunity for your career.
          </p>
        </div>

        <div className="dashboard-links-grid">

          <Link to="/jobs" className="dashboard-link-card">
            <BriefcaseBusiness size={32} />

            <h3>Find Jobs</h3>

            <p>Explore exciting job opportunities.</p>

            <span>
              Explore Jobs <ArrowRight size={16} />
            </span>
          </Link>

          <Link to="/companies" className="dashboard-link-card">
            <Building2 size={32} />

            <h3>Explore Companies</h3>

            <p>Discover top companies hiring students.</p>

            <span>
              View Companies <ArrowRight size={16} />
            </span>
          </Link>

          <Link to="/internships" className="dashboard-link-card">
            <GraduationCap size={32} />

            <h3>Internships</h3>

            <p>Gain experience and develop skills.</p>

            <span>
              Find Internships <ArrowRight size={16} />
            </span>
          </Link>

          <Link to="/contact" className="dashboard-link-card">
            <UserRound size={32} />

            <h3>Contact Us</h3>

            <p>Get help with your career journey.</p>

            <span>
              Contact <ArrowRight size={16} />
            </span>
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
