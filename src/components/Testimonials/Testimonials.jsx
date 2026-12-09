import React, { useState } from "react";
import "./Testimonials.css";
import { Pause, Play, Quote } from "lucide-react";
import naolPortrait from "../../assets/testimonial-naol-mock.svg";

const testimonialsData = [
  {
    id: "samuel-tadesse",
    name: "Naol Habte",
    role: "Civil Engineer",
    organization: "_",
    portrait: naolPortrait,
    quote:
      "He works through technical problems methodically and keeps communication clear. The finished application felt polished, fast, and easy to navigate."
  }
];

const Testimonials = ({ theme }) => {
  const [isPaused, setIsPaused] = useState(false);

  const renderTestimonialSet = (duplicate = false) => (
    <div className="testimonials-set" aria-hidden={duplicate || undefined}>
      {testimonialsData.map((testimonial) => (
        <article
          key={`${duplicate ? "copy-" : ""}${testimonial.id}`}
          className={`testimonial-card ${theme}`}
        >
          <div className="author-row">
            <img
              className="avatar-container"
              src={testimonial.portrait}
              alt={`Mock portrait for ${testimonial.name}`}
            />

            <div className="author-info">
              <h3 className="author-name">{testimonial.name}</h3>
              <p className="author-role">{testimonial.role}</p>
              <p className="author-org">{testimonial.organization}</p>
            </div>
          </div>

          <div className="quote-content">
            <Quote className="quote-mark" size={24} aria-hidden="true" />
            <blockquote className="quote-text">{testimonial.quote}</blockquote>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section id="testimonials" className={`testimonials-section ${theme}`}>
      <div className="testimonials-container">
        <div className="section-title-wrap">
          <span className="section-subtitle">KIND WORDS</span>
          <h2 className="section-title">WHAT PEOPLE SAY ABOUT ME</h2>
          <div className="section-line"></div>
        </div>

        <div
          className={`testimonials-marquee ${isPaused ? "paused" : ""}`}
          role="region"
          aria-label="Testimonials"
        >
          <div className="testimonials-track">
            {renderTestimonialSet()}
            {renderTestimonialSet(true)}
          </div>
        </div>

        <div className="testimonials-controls">
          <button
            type="button"
            className={`marquee-toggle ${theme}`}
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Resume testimonials motion" : "Pause testimonials motion"}
            aria-pressed={isPaused}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
