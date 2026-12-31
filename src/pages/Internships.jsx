
import React, { useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  ArrowRight,
  Clock,
  IndianRupee,
  X,
  User,
  Mail,
  Phone,
  GraduationCap,
  Send,
} from "lucide-react";

function Internships() {
  const internships = [
    {
      company: "Google",
      role: "Web Development Intern",
      location: "Bangalore",
      duration: "3 Months",
      stipend: "₹30,000/month",
      type: "Remote",
    },
    {
      company: "Microsoft",
      role: "Software Engineering Intern",
      location: "Hyderabad",
      duration: "6 Months",
      stipend: "₹40,000/month",
      type: "Hybrid",
    },
    {
      company: "Amazon",
      role: "Frontend Developer Intern",
      location: "Chennai",
      duration: "3 Months",
      stipend: "₹25,000/month",
      type: "On-site",
    },
    {
      company: "Zoho",
      role: "UI/UX Design Intern",
      location: "Chennai",
      duration: "2 Months",
      stipend: "₹15,000/month",
      type: "On-site",
    },
    {
      company: "Infosys",
      role: "Java Developer Intern",
      location: "Bangalore",
      duration: "4 Months",
      stipend: "₹20,000/month",
      type: "Hybrid",
    },
    {
      company: "TCS",
      role: "Data Analyst Intern",
      location: "Coimbatore",
      duration: "3 Months",
      stipend: "₹18,000/month",
      type: "Remote",
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedInternship, setSelectedInternship] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    resume: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const filteredInternships = internships.filter((internship) =>
    internship.role.toLowerCase().includes(search.toLowerCase()) ||
    internship.company.toLowerCase().includes(search.toLowerCase()) ||
    internship.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = (internship) => {
    setSelectedInternship(internship);
    setSubmitted(false);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      college: "",
      degree: "",
      resume: "",
    });
  };

  const handleCloseForm = () => {
    setSelectedInternship(null);
    setSubmitted(false);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();

    setSubmitted(true);

    alert(
      `Application Submitted Successfully!\n\nName: ${formData.fullName}\nCompany: ${selectedInternship.company}\nRole: ${selectedInternship.role}`
    );

    setSelectedInternship(null);
  };

  return (
    <div className="internships-page">
      {/* HERO SECTION */}
      <section className="internships-hero">
        <span className="section-tag">STUDENT OPPORTUNITIES</span>

        <h1>
          Find Your <span className="section-gradient">Internship</span>
        </h1>

        <p>
          Gain practical experience and develop your skills
          with exciting internship opportunities.
        </p>

        <div className="internship-search">
          <Search size={22} />

          <input
            type="text"
            placeholder="Search internship, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* INTERNSHIPS LIST */}
      <section className="internships-list-section">
        <div className="internships-heading">
          <h2>Available Internships</h2>

          <span>{filteredInternships.length} Opportunities</span>
        </div>

        <div className="internships-grid">
          {filteredInternships.map((internship, index) => (
            <div className="internship-card" key={index}>
              <div className="internship-card-top">
                <div className="internship-company-icon">
                  <Building2 size={28} />
                </div>

                <span className="internship-type">
                  {internship.type}
                </span>
              </div>

              <h3>{internship.role}</h3>
              <h4>{internship.company}</h4>

              <div className="internship-info">
                <MapPin size={16} />
                {internship.location}
              </div>

              <div className="internship-info">
                <Clock size={16} />
                {internship.duration}
              </div>

              <div className="internship-info">
                <IndianRupee size={16} />
                {internship.stipend}
              </div>

              <button
                className="internship-apply-btn"
                onClick={() => handleApply(internship)}
              >
                Apply Now <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {filteredInternships.length === 0 && (
          <div className="no-jobs">
            <Search size={45} />
            <h3>No Internships Found</h3>
            <p>Try searching for another internship.</p>
          </div>
        )}
      </section>

      {/* APPLICATION FORM MODAL */}
      {selectedInternship && (
        <div className="internship-modal-overlay">
          <div className="internship-application-modal">
            <button
              className="internship-modal-close"
              onClick={handleCloseForm}
              type="button"
            >
              <X size={22} />
            </button>

            <div className="application-modal-header">
              <div className="internship-company-icon">
                <Building2 size={28} />
              </div>

              <span className="section-tag">INTERNSHIP APPLICATION</span>

              <h2>Apply for Internship</h2>

              <h3>{selectedInternship.role}</h3>

              <p>
                {selectedInternship.company} • {selectedInternship.location}
              </p>
            </div>

            <form
              className="internship-application-form"
              onSubmit={handleSubmitApplication}
            >
              <div className="application-form-group">
                <label>
                  <User size={16} /> Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="application-form-group">
                <label>
                  <Mail size={16} /> Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="application-form-group">
                <label>
                  <Phone size={16} /> Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </div>

              <div className="application-form-group">
                <label>
                  <GraduationCap size={16} /> College Name
                </label>

                <input
                  type="text"
                  name="college"
                  placeholder="Enter your college name"
                  value={formData.college}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="application-form-group">
                <label>
                  <GraduationCap size={16} /> Degree / Department
                </label>

                <input
                  type="text"
                  name="degree"
                  placeholder="Example: B.E. Computer Science"
                  value={formData.degree}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="application-form-group">
                <label>Resume Link</label>

                <input
                  type="url"
                  name="resume"
                  placeholder="Paste your resume Google Drive link"
                  value={formData.resume}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="internship-submit-btn"
              >
                Submit Application <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Internships;
