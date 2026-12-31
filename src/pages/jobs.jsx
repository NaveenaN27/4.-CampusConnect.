
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Building2,
  ArrowRight,
  X,
  IndianRupee,
  GraduationCap,
  Clock,
  CalendarDays,
  CheckCircle,
} from "lucide-react";

const companies = [
  "Google", "Microsoft", "Amazon", "Apple", "Meta",
  "Netflix", "Adobe", "Oracle", "IBM", "Intel",
  "Cisco", "Accenture", "TCS", "Infosys", "Wipro",
  "HCLTech", "Tech Mahindra", "Capgemini", "Cognizant",
  "Deloitte", "EY", "PwC", "KPMG", "Salesforce",
  "SAP", "NVIDIA", "Qualcomm", "Samsung", "Sony",
  "Flipkart", "Paytm", "PhonePe", "Zomato", "Swiggy",
  "Uber", "Ola", "Airbnb", "LinkedIn", "Twitter",
  "Spotify", "Tesla", "Dell", "HP", "Lenovo",
  "Bosch", "Siemens", "JPMorgan", "Goldman Sachs",
  "Morgan Stanley", "Walmart", "Target", "Citi",
  "HSBC", "Barclays", "American Express", "Visa",
  "Mastercard", "Fidelity", "Zoho", "Freshworks",
  "Razorpay", "Groww", "Dream11", "Meesho",
  "Myntra", "BYJU'S", "Unacademy", "Tata Motors",
  "Reliance", "Mahindra", "L&T", "Bajaj",
  "Airtel", "Jio", "Vodafone Idea", "Red Hat",
  "VMware", "Atlassian", "ServiceNow", "PayPal",
  "Dropbox", "Booking.com", "Expedia", "AMD",
  "Arm", "Broadcom", "Fujitsu", "Toshiba",
  "Panasonic", "LG", "Canon", "D-Link",
  "Tata Elxsi", "Persistent Systems", "Mphasis",
  "Hexaware", "LTIMindtree", "UST", "Virtusa",
  "Publicis Sapient",
];

const roles = [
  {
    role: "Software Engineer",
    salary: "₹6 - 15 LPA",
    skills: ["Java", "Python", "DSA"],
    qualification: "B.E / B.Tech / MCA",
    experience: "Fresher / 0-2 Years",
  },
  {
    role: "Frontend Developer",
    salary: "₹5 - 12 LPA",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    qualification: "B.E / B.Tech / BCA",
    experience: "Fresher / 0-2 Years",
  },
  {
    role: "Backend Developer",
    salary: "₹6 - 14 LPA",
    skills: ["Java", "Spring Boot", "SQL"],
    qualification: "B.E / B.Tech / MCA",
    experience: "0-2 Years",
  },
  {
    role: "Full Stack Developer",
    salary: "₹7 - 16 LPA",
    skills: ["React", "Node.js", "MongoDB"],
    qualification: "B.E / B.Tech / MCA",
    experience: "Fresher / 0-2 Years",
  },
  {
    role: "Data Analyst",
    salary: "₹4 - 10 LPA",
    skills: ["SQL", "Python", "Power BI"],
    qualification: "B.Sc / B.E / B.Tech",
    experience: "Fresher",
  },
  {
    role: "Java Developer",
    salary: "₹4 - 10 LPA",
    skills: ["Java", "Spring Boot", "SQL"],
    qualification: "B.E / B.Tech / MCA",
    experience: "Fresher",
  },
  {
    role: "Python Developer",
    salary: "₹5 - 12 LPA",
    skills: ["Python", "Django", "SQL"],
    qualification: "B.E / B.Tech / BCA",
    experience: "0-2 Years",
  },
  {
    role: "UI UX Designer",
    salary: "₹4 - 9 LPA",
    skills: ["Figma", "UI Design", "Prototyping"],
    qualification: "Any Bachelor's Degree",
    experience: "Fresher",
  },
  {
    role: "Software Testing Engineer",
    salary: "₹4 - 8 LPA",
    skills: ["Manual Testing", "Selenium", "Java"],
    qualification: "B.E / B.Tech / MCA",
    experience: "Fresher",
  },
  {
    role: "Cloud Engineer",
    salary: "₹6 - 14 LPA",
    skills: ["AWS", "Azure", "Linux"],
    qualification: "B.E / B.Tech / MCA",
    experience: "0-2 Years",
  },
];

const locations = [
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Coimbatore",
  "Mumbai",
  "Pune",
  "Delhi",
  "Noida",
  "Kochi",
  "Kolkata",
];

const generatedJobs = companies.flatMap((company, companyIndex) =>
  roles.map((role, roleIndex) => ({
    id: companyIndex * roles.length + roleIndex + 1,
    company,
    role: role.role,
    location: locations[(companyIndex + roleIndex) % locations.length],
    type: roleIndex === 9 ? "Internship" : "Full Time",
    salary:
      roleIndex === 9
        ? "₹20K - 35K / month"
        : role.salary,
    experience: role.experience,
    qualification: role.qualification,
    skills: role.skills,
    description: `Join ${company} as a ${role.role}. Work with the team to develop, maintain, and improve software applications. Use your skills to contribute to real-world projects and build your career.`,
    lastDate: "28 February 2027",
  }))
);

function Jobs() {
  const locationState = useLocation();

  // Companies page-la irundhu selected company receive pannum
  const companyFromState = locationState.state?.company || "";

  const selectedCompany =
    typeof companyFromState === "object"
      ? companyFromState.name || ""
      : companyFromState;

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredJobs = generatedJobs.filter((job) => {
    const searchText = search.toLowerCase();
    const locationText = location.toLowerCase();

    const matchesCompany =
      !selectedCompany ||
      job.company.toLowerCase() === selectedCompany.toLowerCase();

    const matchesSearch =
      job.role.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesLocation = job.location
      .toLowerCase()
      .includes(locationText);

    const matchesType =
      jobType === "All" || job.type === jobType;

    return (
      matchesCompany &&
      matchesSearch &&
      matchesLocation &&
      matchesType
    );
  });

  const handleApply = (job) => {
    setSelectedJob(job);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="jobs-page">
      {/* HERO SECTION */}
      <section className="jobs-hero">
        <span className="section-tag">
          🚀 CAREER OPPORTUNITIES
        </span>

        <h1>
          Find Your{" "}
          <span className="section-gradient">
            Dream Job
          </span>
        </h1>

        <p>
          {selectedCompany
            ? `Explore job opportunities at ${selectedCompany}.`
            : `Explore ${generatedJobs.length}+ job opportunities from top companies.`}
        </p>

        {selectedCompany && (
          <div className="selected-company-banner">
            <Building2 size={20} />
            Showing jobs at <strong>{selectedCompany}</strong>
          </div>
        )}

        <div className="jobs-search-box">
          <div className="search-input">
            <Search size={20} />

            <input
              placeholder="Search job, company or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="search-input">
            <MapPin size={20} />

            <input
              placeholder="Search location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* JOBS LIST */}
      <section className="jobs-list-section">
        <div className="jobs-filter">
          <div>
            <h2>
              Available Jobs ({filteredJobs.length})
            </h2>

            <p>
              {selectedCompany
                ? `Find your dream career at ${selectedCompany}.`
                : "Find your dream career opportunity."}
            </p>
          </div>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="All">All Jobs</option>
            <option value="Full Time">Full Time</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-card-header">
                <div className="job-company-icon">
                  <Building2 size={28} />
                </div>

                <span className="job-type">
                  {job.type}
                </span>
              </div>

              <h3>{job.role}</h3>
              <h4>{job.company}</h4>

              <div className="job-location">
                <MapPin size={16} />
                {job.location}
              </div>

              <div className="job-detail-item job-salary-detail">
                <IndianRupee size={19} />

                <div>
                  <small>Salary Package</small>
                  <strong>{job.salary}</strong>
                </div>
              </div>

              <div className="job-detail-item">
                <Clock size={19} />

                <div>
                  <small>Experience</small>
                  <strong>{job.experience}</strong>
                </div>
              </div>

              <div className="job-detail-item">
                <GraduationCap size={19} />

                <div>
                  <small>Qualification</small>
                  <strong>{job.qualification}</strong>
                </div>
              </div>

              <div className="job-skills-section">
                <h5>Skills Required</h5>

                <div className="job-skills">
                  {job.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="job-description-section">
                <h5>Job Description</h5>
                <p>{job.description}</p>
              </div>

              <div className="job-deadline">
                <CalendarDays size={16} />
                Last Date: {job.lastDate}
              </div>

              <button
                className="apply-btn"
                onClick={() => handleApply(job)}
              >
                Apply Now <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="no-jobs">
            <BriefcaseBusiness size={45} />
            <h3>No Jobs Found</h3>
            <p>
              Try another search or location.
            </p>
          </div>
        )}
      </section>

      {/* APPLICATION FORM */}
      {selectedJob && (
        <div className="application-overlay">
          <div className="application-modal">
            <button
              className="application-close"
              type="button"
              onClick={() => setSelectedJob(null)}
            >
              <X size={24} />
            </button>

            {!submitted ? (
              <>
                <span className="section-tag">
                  JOB APPLICATION
                </span>

                <h2>
                  Apply for{" "}
                  <span className="section-gradient">
                    {selectedJob.role}
                  </span>
                </h2>

                <p className="application-company">
                  {selectedJob.company} • {selectedJob.location}
                </p>

                <form
                  className="application-form"
                  onSubmit={handleSubmit}
                >
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter email"
                    required
                  />

                  <label>Phone Number</label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10 digit phone number"
                    required
                  />

                  <label>College Name</label>
                  <input
                    type="text"
                    placeholder="Enter college name"
                    required
                  />

                  <label>Degree</label>
                  <select required defaultValue="">
                    <option value="" disabled>
                      Select degree
                    </option>
                    <option>B.E</option>
                    <option>B.Tech</option>
                    <option>B.Sc</option>
                    <option>BCA</option>
                    <option>MCA</option>
                    <option>MBA</option>
                    <option>Other</option>
                  </select>

                  <label>Graduation Year</label>
                  <select required defaultValue="">
                    <option value="" disabled>
                      Select year
                    </option>

                    {[
                      "2025",
                      "2026",
                      "2027",
                      "2028",
                      "2029",
                      "2030",
                    ].map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>

                  <label>Upload Resume</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                  />

                  <label>Cover Letter</label>
                  <textarea
                    rows={4}
                    placeholder="Why are you suitable for this job?"
                  />

                  <button
                    type="submit"
                    className="application-submit"
                  >
                    Submit Application
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            ) : (
              <div className="application-success">
                <CheckCircle size={65} />

                <h2>🎉 Application Submitted!</h2>

                <p>
                  Your application for{" "}
                  <strong>{selectedJob.role}</strong> at{" "}
                  <strong>{selectedJob.company}</strong>{" "}
                  has been submitted successfully.
                </p>

                <button
                  className="application-submit"
                  onClick={() => setSelectedJob(null)}
                  type="button"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
