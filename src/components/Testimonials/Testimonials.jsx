import React, { useState, useEffect } from "react";
import "./Testimonials.css";
import { Quote, Star, ChevronLeft, ChevronRight, UserCheck, Pause, Play } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    name: "",
    role: "",
    org: "",
    avatar: "🔥",
    initials: "",
    rating: 5,
    quote: "WORKING ON IT, I WILL UPDATE IT SOON!",
    avatarBg: "linear-gradient(135deg, #ff1867, #e13cf0)"
  },
 {
    id: 1,
    name: "",
    role: "",
    org: "",
    avatar: "🔥",
    initials: "",
    rating: 5,
    quote: "WORKING ON IT, I WILL UPDATE IT SOON!",
    avatarBg: "linear-gradient(135deg, #ff1867, #e13cf0)"
  },
  // {
  //   id: 3,
  //   name: "Eden Alemu",
  //   role: "Product & UI/UX Director",
  //   org: "Ilma Mootii Mobile App",
  //   avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
  //   initials: "EA",
  //   rating: 5,
  //   quote: "Amanti transformed our mobile application vision into a fluid, user-centered interface. His technical problem-solving speed, attention to UX interactions, and commitment to deadlines are outstanding.",
  //   avatarBg: "linear-gradient(135deg, #ff9100, #ff1867)"
  // },
  // {
  //   id: 4,
  //   name: "Bruk Tesfaye",
  //   role: "Senior Systems Architect",
  //   org: "IoT Health Systems Initiative",
  //   avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250",
  //   initials: "BT",
  //   rating: 5,
  //   quote: "In our IoT Patient Vitals Monitoring System project, Amanti integrated hardware sensor streams with an interactive web dashboard flawlessly. A dedicated computer engineer and valuable teammate!",
  //   avatarBg: "linear-gradient(135deg, #00e676, #00b0ff)"
  // }
];

const Testimonials = ({ theme }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // AUTO-SLIDE TIMER
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className={`testimonials-section ${theme}`}>
      <div className="testimonials-container">
        {/* SECTION TITLE */}
        <div className="section-title-wrap">
          <span className="section-subtitle">ENDORSEMENTS & RECOMMENDATIONS</span>
          <h2 className="section-title">WHAT PEOPLE SAY ABOUT ME</h2>
          <div className="section-line"></div>
        </div>

        {/* CAROUSEL / GRID DISPLAY */}
        <div
          className="testimonials-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            className={`test-nav-btn prev-btn ${theme}`}
            onClick={prevTestimonial}
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <div className={`testimonial-card ${theme}`}>
            <Quote size={52} className="quote-icon-bg" />

            {/* RATING STARS */}
            <div className="star-rating">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} size={18} className="star-filled" />
              ))}
            </div>

            {/* QUOTE TEXT */}
            <p className={`quote-text ${theme}`}>
              "{current.quote}"
            </p>

            {/* AUTHOR PROFILE DETAILS */}
            <div className="author-row">
              <div className="avatar-container">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="author-avatar-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="author-avatar-fallback"
                  style={{ background: current.avatarBg, display: 'none' }}
                >
                  <span>{current.initials}</span>
                </div>
              </div>

              <div className="author-info">
                <h3 className={`author-name ${theme}`}>{current.name}</h3>
                <p className="author-role">
                  {current.role}
                </p>
                <p className="author-org">
                  <span>{current.org}</span>
                </p>
              </div>

              <div className="verified-badge">
                <UserCheck size={16} />
                <span>Verified Recommendation</span>
              </div>
            </div>
          </div>

          <button
            className={`test-nav-btn next-btn ${theme}`}
            onClick={nextTestimonial}
            aria-label="Next Testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* DOT INDICATORS & AUTOPLAY STATUS */}
        <div className="test-controls-bar">
          <div className="test-dots">
            {testimonialsData.map((_, index) => (
              <span
                key={index}
                className={`test-dot ${index === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(index)}
              ></span>
            ))}
          </div>

          <button
            className="pause-toggle-btn"
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
            <span>{isPaused ? "Paused" : "Auto Playing"}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
