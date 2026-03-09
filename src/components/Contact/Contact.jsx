
import React from "react";
import "./Contact.css";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import contact from "../../assets/contact.svg";
import contact_light from "../../assets/contact_light.svg";

const Contact = ({ theme, setTheme }) => {
  // RECEIVING CONTACT FORM
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "3185eac4-3b8c-4154-b3f8-7a50e2f556c1");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };

  // FORM SUBMITTING FUNCTION
  const GlitchForm = () => {
    const fields = [
      { id: "your-name", label: "YOUR_NAME", name: "name", type: "text" },
      { id: "email", label: "EMAIL", name: "email", type: "email" },
      { id: "message", label: "MESSAGE", name: "message", type: "textarea" },
    ];

    return (
      <div className="form-fields">
        {fields.map(({ id, label, name, type }) => (
          <div key={id} className="glitch-input-wrapper">
            <div className="input-container">
              {type === "textarea" ? (
                <textarea
                  id={id}
                  className="holo-input"
                  placeholder=""
                  name={name}
                  required
                  rows={4}
                />
              ) : (
                <input
                  type={type}
                  id={id}
                  className="holo-input"
                  placeholder=""
                  name={name}
                  required
                />
              )}

              <label
                htmlFor={id}
                className="input-label"
                data-text={label}
              >
                {label}
              </label>

              <div className="input-border"></div>
              <div className="input-scanline"></div>
              <div className="input-glow"></div>

              <div className="input-data-stream">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="stream-bar"
                    style={{ "--i": i }}
                  ></div>
                ))}
              </div>

              <div className="input-corners">
                <div className="corner corner-tl"></div>
                <div className="corner corner-tr"></div>
                <div className="corner corner-bl"></div>
                <div className="corner corner-br"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div id="contact" className="contact auto-show">
      <div className="contact-title">
        <img src={theme === 'dark' ? contact : contact_light} alt="contact" />
        <h1>CONTACT ME</h1>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's connect</h1>

          <p className={`${theme}`}>
            Have an idea, a project, or just want to connect? I'm always open to
            meaningful conversations, collaboration, and learning from
            others—feel free to reach out and let's build something great
            together.
          </p>
          
          <div className={`contact-details ${theme}`}>
            <div className="contact-detail">
              <img src={mail_icon} alt="mail" />
              <p>amentiwakshuma@gmail.com</p>
            </div>
            
            <div className="contact-detail">
              <img src={call_icon} alt="phone" />
              <p>+251917401522</p>
            </div>
            
            <div className="contact-detail">
              <img src={location_icon} alt="location" />
              <p>Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-right">
          <GlitchForm />

          <button type="submit" className={`contact-submit ${theme}`}>
            <div className="svg-wrapper-1">
              <div className="svg-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path
                    fill="currentColor"
                    d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                  ></path>
                </svg>
              </div>
            </div>
            <span>Submit</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
