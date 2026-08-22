import React, { useState } from "react";
import "./Contact.css";
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, ExternalLink } from "lucide-react";

const Contact = ({ theme }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("amentiwakshuma@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.target);
    formData.append("access_key", "3185eac4-3b8c-4154-b3f8-7a50e2f556c1");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      }).then((res) => res.json());

      if (res.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={`contact-section-wrap ${theme}`}>
      <div className="contact-container">
        {/* SECTION TITLE */}
        <div className="section-title-wrap">
          <span className="section-subtitle">GET IN TOUCH</span>
          <h2 className="section-title">LET'S BUILD SOMETHING GREAT</h2>
          <div className="section-line"></div>
        </div>

        <div className="contact-grid">
          {/* LEFT CONTACT INFO CARD */}
          <div className={`contact-info-card ${theme}`}>
            <div className="status-indicator">
              <span className="status-dot"></span>
              <span>Available for Freelance & Full-time Roles</span>
            </div>

            <h3 className={`info-heading ${theme}`}>Let's Connect & Collaborate</h3>

            <p className={`info-desc ${theme}`}>
              Have an innovative project, an engineering opportunity, or a software query?
              Feel free to reach out directly. I respond within 24 hours.
            </p>

            <div className="contact-methods">
              <div className={`contact-method-item ${theme}`}>
                <div className="method-icon-wrap">
                  <Mail size={22} />
                </div>
                <div className="method-text">
                  <span className="method-label">Direct Email</span>
                  <a href="mailto:amentiwakshuma@gmail.com" className={`method-value ${theme}`}>
                    amentiwakshuma@gmail.com
                  </a>
                </div>
                <button
                  className={`copy-btn ${theme}`}
                  onClick={copyEmail}
                  title="Copy email address"
                >
                  {copied ? <CheckCircle size={16} color="#00e676" /> : <Copy size={16} />}
                </button>
              </div>

              <div className={`contact-method-item ${theme}`}>
                <div className="method-icon-wrap">
                  <Phone size={22} />
                </div>
                <div className="method-text">
                  <span className="method-label">Phone & Telegram</span>
                  <a href="tel:+251917401522" className={`method-value ${theme}`}>
                    +251 917 401 522
                  </a>
                </div>
              </div>

              <div className={`contact-method-item ${theme}`}>
                <div className="method-icon-wrap">
                  <MapPin size={22} />
                </div>
                <div className="method-text">
                  <span className="method-label">Current Location</span>
                  <span className={`method-value ${theme}`}>Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>

            <div className="quick-stats-badge">
              <span>AAU Computer Engineering (5th Year)</span>
            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className={`contact-form-card ${theme}`}>
            {submitted ? (
              <div className="form-success-state">
                <CheckCircle size={64} className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I've received your inquiry and will get back to you shortly.</p>
                <button className="reset-form-btn" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="contact-form">
                <div className="form-group">
                  <label className={`form-label ${theme}`}>YOUR NAME</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Alex Alex"
                    className={`form-input ${theme}`}
                  />
                </div>

                <div className="form-group">
                  <label className={`form-label ${theme}`}>EMAIL ADDRESS</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. alex@example.com"
                    className={`form-input ${theme}`}
                  />
                </div>

                <div className="form-group">
                  <label className={`form-label ${theme}`}>YOUR MESSAGE</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe your project, question, or collaboration..."
                    className={`form-input textarea ${theme}`}
                  ></textarea>
                </div>

                <button type="submit" disabled={loading} className="submit-form-btn">
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
