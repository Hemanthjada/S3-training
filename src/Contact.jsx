
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import ScrollReveal from "./ScrollReveal";
import Section3D from "./Section3D";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      formData.subject || "Website enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href =
      `mailto:info@s3datacomsolutions.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-container">
        <ScrollReveal>
          <div className="section-heading">
            <p className="section-label">GET IN TOUCH</p>

            <h2>
              Let's start a <span>conversation.</span>
            </h2>

            <p className="section-subtitle">
              Have a project or business requirement? Send us a message.
            </p>
          </div>
        </ScrollReveal>

        <div className="contact-container">
          <ScrollReveal>
            <div className="contact-info">
              <h3>Contact Information</h3>

              <p>
                We would be happy to hear from you. Reach out to
                discuss your requirements.
              </p>

              <div className="contact-item">
                <Mail />
                <div>
                  <span>Email</span>
                  <p>info@s3datacomsolutions.com</p>
                </div>
              </div>

              <div className="contact-item">
                <Phone />
                <div>
                  <span>Phone</span>
                  <p>Contact us through email for inquiries.</p>
                </div>
              </div>

              <div className="contact-item">
                <MapPin />
                <div>
                  <span>Location</span>
                  <p>India</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
              />

              <label>Message</label>
              <textarea
                name="message"
                placeholder="Write your message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="primary-button">
                Send Message <Send size={17} />
              </button>
            </form>
          </ScrollReveal>
        </div>

        {/* 3D Contact Animation */}
        <Section3D variant="contact" className="contact-3d" />

      </div>
    </section>
  );
}

export default Contact;
