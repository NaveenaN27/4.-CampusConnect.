import React from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Trophy,
  GraduationCap,
  Rocket,
  CheckCircle,
  MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

function Home() {
  const features = [
    {
      icon: BriefcaseBusiness,
      title: "Top Job Opportunities",
      text: "Explore the best campus placements and job opportunities.",
    },
    {
      icon: GraduationCap,
      title: "Internship Programs",
      text: "Gain practical experience through internships.",
    },
    {
      icon: Building2,
      title: "Top Companies",
      text: "Connect with leading companies across industries.",
    },
    {
      icon: Trophy,
      title: "Career Growth",
      text: "Build your skills and achieve your career goals.",
    },
  ];

  const stats = [
    { number: "300+", label: "Companies" },
    { number: "10K+", label: "Students" },
    { number: "500+", label: "Available Jobs" },
    { number: "95%", label: "Success Rate" },
  ];

  const jobs = [
    {
      company: "Google",
      role: "Software Engineer",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹12 - 25 LPA",
    },
    {
      company: "Microsoft",
      role: "Frontend Developer",
      location: "Hyderabad",
      type: "Full Time",
      salary: "₹10 - 20 LPA",
    },
    {
      company: "Amazon",
      role: "Web Developer",
      location: "Chennai",
      type: "Internship",
      salary: "₹25K / month",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">

          <div className="hero-content">
            <div className="hero-badge">
              <Rocket size={16} />
              Your Career Journey Starts Here
            </div>

            <h1>
              Discover Your
              <span className="hero-title-gradient">
                Future Career
              </span>
              With ConnectCampus
            </h1>

            <p className="hero-description">
              Connect with top companies, explore exciting job
              opportunities, and turn your dreams into reality.
              Your future starts with one click.
            </p>

            <div className="hero-buttons">
              <Link to="/jobs" className="primary-btn">
                Explore Jobs <ArrowRight size={20} />
              </Link>

              <Link to="/signup" className="secondary-btn">
                Get Started
              </Link>
            </div>

            <div className="hero-trust">
              <CheckCircle size={18} />
              Trusted by thousands of students
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="hero-image">
            <img
              src="/future.png"
              alt="Students building their future"
            />

            {/* DREAM CAREER CARD ONLY */}
            <div className="floating-card floating-card-two">
              <div className="floating-icon pink">
                <Trophy size={22} />
              </div>

              <div>
                <h4>Dream Career</h4>
                <p>Your future awaits</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-container">

          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="section-heading">
          <span className="section-tag">
            WHY CONNECTCAMPUS?
          </span>

          <h2>
            Everything You Need
            <span className="section-gradient">
              {" "}To Succeed
            </span>
          </h2>

          <p>
            Discover the tools and opportunities to build
            your professional future.
          </p>
        </div>

        <div className="features-grid">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="feature-card" key={index}>

                <div className="feature-icon">
                  <Icon size={28} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>

                <Link to="/jobs" className="feature-link">
                  Learn More <ArrowRight size={16} />
                </Link>

              </div>
            );
          })}

        </div>
      </section>

      {/* FEATURED JOBS SECTION */}
      <section className="featured-jobs">

        <div className="jobs-heading">

          <div>
            <span className="section-tag">
              LATEST OPPORTUNITIES
            </span>

            <h2>Featured Jobs</h2>

            <p>
              Explore exciting opportunities from top companies.
            </p>
          </div>

          <Link to="/jobs" className="view-all-btn">
            View All Jobs <ArrowRight size={18} />
          </Link>

        </div>

        <div className="jobs-grid">

          {jobs.map((job, index) => (
            <div className="job-card" key={index}>

              <div className="job-company-icon">
                <Building2 size={28} />
              </div>

              <span className="job-type">
                {job.type}
              </span>

              <h3>{job.role}</h3>

              <h4>{job.company}</h4>

              <div className="job-location">
                <MapPin size={16} />
                {job.location}
              </div>

              <div className="job-card-bottom">

                <span>{job.salary}</span>

                <Link to="/jobs" className="apply-btn">
                  Apply <ArrowRight size={16} />
                </Link>

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">

        <div className="cta-content">

          <span className="section-tag">
            START YOUR JOURNEY
          </span>

          <h2>
            Ready To Build Your
            <span className="section-gradient">
              {" "}Dream Career?
            </span>
          </h2>

          <p>
            Join ConnectCampus today and discover opportunities
            that match your skills and ambitions.
          </p>

          <Link to="/signup" className="primary-btn">
            Join ConnectCampus <ArrowRight size={20} />
          </Link>

        </div>
      </section>

    </div>
  );
}

export default Home;
