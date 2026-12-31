
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your message has been submitted successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span className="section-tag">GET IN TOUCH</span>

        <h1>
          Contact <span className="section-gradient">Us</span>
        </h1>

        <p>
          Have questions? We are here to help you
          start your career journey.
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-info">

          <h2>Let's Talk!</h2>

          <p>
            Connect with us for support, opportunities,
            or any questions about ConnectCampus.
          </p>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Mail size={24} />
            </div>

            <div>
              <h3>Email</h3>
              <p>support@connectcampus.com</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Phone size={24} />
            </div>

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <MapPin size={24} />
            </div>

            <div>
              <h3>Location</h3>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>

        </div>

        <div className="contact-form-card">

          <div className="contact-form-heading">
            <MessageCircle size={28} />

            <h2>Send Us a Message</h2>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="contact-form-row">

              <div className="contact-field">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="contact-field">
              <label>Subject</label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Message</label>

              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <Send size={18} />
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;
