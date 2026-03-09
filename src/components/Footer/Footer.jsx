import React from "react";
import "./Footer.css";
import footer_logo from "../../assets/footer_logo.svg";
import user_icon from "../../assets/user_icon.svg";

const Footer = () => {
  return (
    <div className="footer ">
      <div className="footer-top">
        <div className="footer-top-left">
          <h1>Amantii</h1>
          <p>
            "Engineers don’t just solve problems — they turn vision into
            reality, one thoughtful solution at a time."
          </p>
        </div>

        {/* <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input type="email" placeholder="Enter your email" />

          </div>
          <div className="footer-subscribe">Subscribe</div>

          
        </div> */}
      </div>

      <hr />

      <div className="footer-bottom">
        <p className="footer-bottom-left">
          &copy; 2026 Amanti Wakshuma. All rights are reserved.
        </p>
        <div className="footer-bottom-right">
          
        </div>
      </div>
    </div>
  );
};

export default Footer;
