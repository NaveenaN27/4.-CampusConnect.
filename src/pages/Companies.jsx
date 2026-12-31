import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Building2,
  MapPin,
  ArrowRight,
  Users,
  BriefcaseBusiness,
  Globe,
  Calendar,
  X,
} from "lucide-react";

function Companies() {
  const navigate = useNavigate();

  const companies = [
    {
      name: "Google",
      location: "Bangalore",
      category: "Technology",
      jobs: 25,
      founded: "1998",
      employees: "180K+",
      website: "https://www.google.com",
      description:
        "Google is a global technology company focused on search, cloud computing, AI, and digital innovation.",
      roles: [
        { role: "Software Engineer", salary: "₹12 - 25 LPA", type: "Full Time" },
        { role: "Web Developer", salary: "₹8 - 18 LPA", type: "Full Time" },
        { role: "Data Analyst", salary: "₹6 - 15 LPA", type: "Full Time" },
      ],
    },
    {
      name: "Microsoft",
      location: "Hyderabad",
      category: "Technology",
      jobs: 30,
      founded: "1975",
      employees: "220K+",
      website: "https://www.microsoft.com",
      description:
        "Microsoft develops software, cloud platforms, and technology products used worldwide.",
      roles: [
        { role: "Software Developer", salary: "₹15 - 30 LPA", type: "Full Time" },
        { role: "Cloud Engineer", salary: "₹12 - 22 LPA", type: "Full Time" },
        { role: "Software Intern", salary: "₹40K - 80K/month", type: "Internship" },
      ],
    },
    {
      name: "Amazon",
      location: "Chennai",
      category: "E-Commerce",
      jobs: 28,
      founded: "1994",
      employees: "1M+",
      website: "https://www.amazon.jobs",
      description:
        "Amazon is a multinational company operating in e-commerce, cloud computing, and digital services.",
      roles: [
        { role: "SDE", salary: "₹12 - 28 LPA", type: "Full Time" },
        { role: "Cloud Support Engineer", salary: "₹6 - 12 LPA", type: "Full Time" },
        { role: "Business Analyst", salary: "₹7 - 15 LPA", type: "Full Time" },
      ],
    },
    {
      name: "TCS",
      location: "Chennai",
      category: "IT Services",
      jobs: 35,
      founded: "1968",
      employees: "600K+",
      website: "https://www.tcs.com",
      description:
        "TCS provides IT services, consulting, and business solutions to organizations worldwide.",
      roles: [
        { role: "System Engineer", salary: "₹3.5 - 7 LPA", type: "Full Time" },
        { role: "Java Developer", salary: "₹4 - 9 LPA", type: "Full Time" },
        { role: "IT Intern", salary: "₹15K - 30K/month", type: "Internship" },
      ],
    },
    {
      name: "Infosys",
      location: "Bangalore",
      category: "IT Services",
      jobs: 32,
      founded: "1981",
      employees: "300K+",
      website: "https://www.infosys.com",
      description:
        "Infosys is a global IT consulting and digital services company.",
      roles: [
        { role: "Systems Engineer", salary: "₹3.5 - 8 LPA", type: "Full Time" },
        { role: "Python Developer", salary: "₹4 - 10 LPA", type: "Full Time" },
        { role: "Data Analyst", salary: "₹4 - 9 LPA", type: "Full Time" },
      ],
    },
    {
      name: "Wipro",
      location: "Chennai",
      category: "IT Services",
      jobs: 22,
      founded: "1945",
      employees: "230K+",
      website: "https://www.wipro.com",
      description:
        "Wipro offers IT consulting, technology services, and business process solutions.",
      roles: [
        { role: "Project Engineer", salary: "₹3.5 - 7 LPA", type: "Full Time" },
        { role: "Frontend Developer", salary: "₹4 - 9 LPA", type: "Full Time" },
        { role: "Software Intern", salary: "₹15K - 25K/month", type: "Internship" },
      ],
    },
    {
      name: "Accenture",
      location: "Bangalore",
      category: "Consulting",
      jobs: 26,
      founded: "1989",
      employees: "700K+",
      website: "https://www.accenture.com",
      description:
        "Accenture provides consulting, technology, and digital transformation services.",
      roles: [
        { role: "Application Developer", salary: "₹4 - 10 LPA", type: "Full Time" },
        { role: "Associate Software Engineer", salary: "₹4 - 8 LPA", type: "Full Time" },
        { role: "Data Engineer", salary: "₹6 - 14 LPA", type: "Full Time" },
      ],
    },
    {
      name: "IBM",
      location: "Hyderabad",
      category: "Technology",
      jobs: 20,
      founded: "1911",
      employees: "280K+",
      website: "https://www.ibm.com",
      description:
        "IBM specializes in enterprise technology, AI, cloud computing, and consulting.",
      roles: [
        { role: "Software Engineer", salary: "₹6 - 15 LPA", type: "Full Time" },
        { role: "AI Engineer", salary: "₹8 - 18 LPA", type: "Full Time" },
        { role: "Cloud Developer", salary: "₹7 - 16 LPA", type: "Full Time" },
      ],
    },
    {
      name: "HCL",
      location: "Chennai",
      category: "IT Services",
      jobs: 18,
      founded: "1976",
      employees: "220K+",
      website: "https://www.hcltech.com",
      description:
        "HCLTech is a global technology company providing IT and engineering services.",
      roles: [
        { role: "Graduate Engineer Trainee", salary: "₹3.5 - 6 LPA", type: "Full Time" },
        { role: "Java Developer", salary: "₹4 - 9 LPA", type: "Full Time" },
        { role: "Technical Support Engineer", salary: "₹3 - 6 LPA", type: "Full Time" },
      ],
    },
    {
      name: "Zoho",
      location: "Chennai",
      category: "Software",
      jobs: 15,
      founded: "1996",
      employees: "15K+",
      website: "https://www.zoho.com",
      description:
        "Zoho develops cloud-based business software and productivity applications.",
      roles: [
        { role: "Software Developer", salary: "₹5 - 12 LPA", type: "Full Time" },
        { role: "Web Developer", salary: "₹4 - 10 LPA", type: "Full Time" },
        { role: "QA Engineer", salary: "₹4 - 8 LPA", type: "Full Time" },
      ],
    },
    {
      name: "Flipkart",
      location: "Bangalore",
      category: "E-Commerce",
      jobs: 21,
      founded: "2007",
      employees: "30K+",
      website: "https://www.flipkart.com",
      description:
        "Flipkart is a major Indian e-commerce company offering online shopping services.",
      roles: [
        { role: "Software Development Engineer", salary: "₹10 - 25 LPA", type: "Full Time" },
        { role: "Data Analyst", salary: "₹6 - 14 LPA", type: "Full Time" },
        { role: "Product Intern", salary: "₹30K - 60K/month", type: "Internship" },
      ],
    },
    {
      name: "Adobe",
      location: "Noida",
      category: "Software",
      jobs: 19,
      founded: "1982",
      employees: "30K+",
      website: "https://www.adobe.com",
      description:
        "Adobe creates creative, digital marketing, and document management software.",
      roles: [
        { role: "Computer Scientist", salary: "₹15 - 30 LPA", type: "Full Time" },
        { role: "Frontend Engineer", salary: "₹10 - 22 LPA", type: "Full Time" },
        { role: "Software Intern", salary: "₹40K - 80K/month", type: "Internship" },
      ],
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);

  const filteredCompanies = companies.filter((company) => {
    const searchText = search.toLowerCase();

    return (
      company.name.toLowerCase().includes(searchText) ||
      company.location.toLowerCase().includes(searchText) ||
      company.category.toLowerCase().includes(searchText)
    );
  });

  const handleExploreJobs = (company) => {
    navigate("/jobs", {
      state: {
        company: company.name,
      },
    });
  };

  const handleApply = (company, role) => {
    navigate("/jobs", {
      state: {
        company: company.name,
        role: role.role,
        salary: role.salary,
        type: role.type,
        location: company.location,
      },
    });
  };

  return (
    <div className="companies-page">
      <div className="companies-header">
        <div>
          <h1>
            Explore <span>Companies</span>
          </h1>

          <p>
            Discover top companies and find exciting career opportunities.
          </p>
        </div>

        <div className="companies-stats">
          <div className="company-stat">
            <Building2 size={24} />
            <div>
              <h3>{companies.length}+</h3>
              <p>Companies</p>
            </div>
          </div>

          <div className="company-stat">
            <BriefcaseBusiness size={24} />
            <div>
              <h3>
                {companies.reduce((total, company) => total + company.jobs, 0)}+
              </h3>
              <p>Job Listings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="companies-search">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search companies, locations, or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button onClick={() => setSearch("")} className="clear-search">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="companies-grid">
        {filteredCompanies.map((company, index) => (
          <div className="company-card" key={company.name}>
            <div className="company-card-top">
              <div className="company-logo">
                <Building2 size={28} />
              </div>

              <span className="company-category">{company.category}</span>
            </div>

            <h2>{company.name}</h2>

            <div className="company-location">
              <MapPin size={16} />
              <span>{company.location}</span>
            </div>

            <p className="company-description">{company.description}</p>

            <div className="company-card-info">
              <div>
                <BriefcaseBusiness size={16} />
                <span>{company.jobs} Jobs</span>
              </div>

              <div>
                <Users size={16} />
                <span>{company.employees} Employees</span>
              </div>
            </div>

            <div className="company-card-buttons">
              <button
                className="explore-jobs-btn"
                onClick={() => handleExploreJobs(company)}
              >
                Explore Jobs
                <ArrowRight size={18} />
              </button>

              <button
                className="company-details-btn"
                onClick={() => setSelectedCompany(company)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="no-companies">
          <Building2 size={45} />
          <h2>No Companies Found</h2>
          <p>Try searching with another company name or location.</p>

          <button onClick={() => setSearch("")}>Clear Search</button>
        </div>
      )}

      {selectedCompany && (
        <div className="company-modal-overlay">
          <div className="company-modal">
            <button
              className="company-modal-close"
              onClick={() => setSelectedCompany(null)}
            >
              <X size={22} />
            </button>

            <div className="company-modal-header">
              <div className="company-logo">
                <Building2 size={32} />
              </div>

              <div>
                <h2>{selectedCompany.name}</h2>
                <p>{selectedCompany.category}</p>
              </div>
            </div>

            <p className="company-modal-description">
              {selectedCompany.description}
            </p>

            <div className="company-modal-info">
              <div>
                <MapPin size={18} />
                <span>{selectedCompany.location}</span>
              </div>

              <div>
                <Calendar size={18} />
                <span>Founded {selectedCompany.founded}</span>
              </div>

              <div>
                <Users size={18} />
                <span>{selectedCompany.employees} Employees</span>
              </div>

              <div>
                <BriefcaseBusiness size={18} />
                <span>{selectedCompany.jobs} Job Listings</span>
              </div>

              <div>
                <Globe size={18} />
                <a
                  href={selectedCompany.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official Website
                </a>
              </div>
            </div>

            <h3 className="company-modal-roles-title">
              Popular Job Roles
            </h3>

            <div className="company-modal-roles">
              {selectedCompany.roles.map((role, index) => (
                <div className="company-role-card" key={index}>
                  <div>
                    <h4>{role.role}</h4>
                    <p>{role.salary}</p>
                    <span>{role.type}</span>
                  </div>

                  <button onClick={() => handleApply(selectedCompany, role)}>
                    Apply Now
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              className="modal-explore-all-btn"
              onClick={() => handleExploreJobs(selectedCompany)}
            >
              Explore All Jobs
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Companies;