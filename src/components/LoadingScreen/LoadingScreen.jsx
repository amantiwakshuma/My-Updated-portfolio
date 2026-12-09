import React from "react";
import { Code2, Terminal } from "lucide-react";
import "./LoadingScreen.css";

const LoadingScreen = ({ theme, isExiting }) => (
  <div
    className={`site-loader ${theme} ${isExiting ? "is-exiting" : ""}`}
    role="status"
    aria-live="polite"
    aria-label="Loading Amanti Wakshuma's portfolio"
  >
    <div className="loader-orb loader-orb-one" aria-hidden="true" />
    <div className="loader-orb loader-orb-two" aria-hidden="true" />

    <div className="loader-content">
      <div className="loader-brand">
        <Code2 className="loader-brand-icon" aria-hidden="true" />
        <span>Amantii</span>
      </div>

      <div className="loader-terminal">
        <div className="loader-terminal-header">
          <div className="loader-terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="loader-terminal-title">
            <Terminal size={14} aria-hidden="true" />
            <span>amanti.portfolio</span>
          </div>
          <span className="loader-terminal-status">BOOTING</span>
        </div>

        <div className="loader-code">
          <p className="loader-code-comment">// Building something meaningful</p>
          <p>
            <span className="loader-code-keyword">const</span>{" "}
            <span className="loader-code-variable">engineer</span> ={" "}
            <span className="loader-code-string">&quot;Amanti Wakshuma&quot;</span>;
          </p>
          <p>
            <span className="loader-code-keyword">await</span>{" "}
            <span className="loader-code-variable">portfolio</span>.
            <span className="loader-code-function">load</span>();
          </p>
        </div>

        <div className="loader-progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <p className="loader-caption">
        Preparing your experience<span className="loader-ellipsis">...</span>
      </p>
    </div>
  </div>
);

export default LoadingScreen;
