import React, { useState, useEffect, useMemo } from "react";
import "./Hero.css";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { FileText, Send, Play, Terminal } from "lucide-react";
import resume from "../../assets/resume_updated.pdf";

const titles = [
  "Full-Stack Developer",
  "Computer Engineer",
  "AI / ML Enthusiast",
];

// Tokenized code lines so syntax colors stay intact during typing
const codeLines = [
  [
    { text: "// amanti.config.js", type: "comment" },
  ],
  [
    { text: "const ", type: "keyword" },
    { text: "engineer", type: "var" },
    { text: " = {", type: "punct" },
  ],
  [
    { text: "  name", type: "prop" },
    { text: ": ", type: "punct" },
    { text: '"Amanti Wakshuma"', type: "string" },
    { text: ",", type: "punct" },
  ],
  [
    { text: "  stack", type: "prop" },
    { text: ": [", type: "punct" },
    { text: '"React"', type: "string" },
    { text: ", ", type: "punct" },
    { text: '"Node.js"', type: "string" },
    { text: ", ", type: "punct" },
    { text: '"AI/ML"', type: "string" },
    { text: "],", type: "punct" },
  ],
  [
    { text: "  build", type: "fn" },
    { text: ": () => ", type: "punct" },
    { text: '"Fast, scalable apps"', type: "string" },
  ],
  [
    { text: "};", type: "punct" },
  ],
  [
    { text: "", type: "plain" },
  ],
  [
    { text: "console", type: "var" },
    { text: ".", type: "punct" },
    { text: "log", type: "fn" },
    { text: "(engineer.", type: "punct" },
    { text: "build", type: "fn" },
    { text: "());", type: "punct" },
  ],
];

const outputLines = [
  { prefix: "$", text: " node amanti.config.js", type: "cmd" },
  { prefix: "✓", text: " Stack loaded: React · Node.js · AI/ML", type: "success" },
  { prefix: "›", text: ' Output: "Fast, scalable apps"', type: "result" },
  { prefix: "★", text: " Status: Ready to collaborate", type: "accent" },
];

// Deterministic starfield positions for smooth rendering without hydration/re-render jitter
const starsData = Array.from({ length: 56 }, (_, i) => {
  const seed1 = ((i * 37 + 13) % 97) / 97;
  const seed2 = ((i * 53 + 29) % 89) / 89;
  const seed3 = ((i * 19 + 7) % 41) / 41;
  const tones = ["white", "pink", "cyan", "violet"];
  return {
    id: i,
    top: `${(seed1 * 92 + 3).toFixed(2)}%`,
    left: `${(seed2 * 96 + 2).toFixed(2)}%`,
    size: i % 7 === 0 ? 3.2 : i % 3 === 0 ? 2.4 : 1.6,
    duration: `${(2.4 + seed3 * 3.2).toFixed(2)}s`,
    delay: `${(seed1 * 3.5).toFixed(2)}s`,
    tone: tones[i % tones.length],
  };
});

const Hero = ({ theme }) => {
  // Left role typewriter state
  const [titleIndex, setTitleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Terminal code + output animation state
  const totalCodeChars = useMemo(
    () =>
      codeLines.reduce(
        (sum, line) => sum + line.reduce((lSum, tok) => lSum + tok.text.length, 0) + 1,
        0
      ),
    []
  );

  const [typedChars, setTypedChars] = useState(0);
  const [visibleOutputs, setVisibleOutputs] = useState(0);
  const [runCycle, setRunCycle] = useState(0);

  // Role typewriter effect
  useEffect(() => {
    if (subIndex === titles[titleIndex].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }, 200);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 40 : 85
    );

    return () => clearTimeout(timeout);
  }, [subIndex, titleIndex, isDeleting]);

  // Terminal typing & output sequence
  useEffect(() => {
    if (typedChars < totalCodeChars) {
      const timeout = setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, 28);
      return () => clearTimeout(timeout);
    }

    if (visibleOutputs < outputLines.length) {
      const delay = visibleOutputs === 0 ? 280 : 420;
      const timeout = setTimeout(() => {
        setVisibleOutputs((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }

    // Hold complete state, then replay
    const resetTimeout = setTimeout(() => {
      setTypedChars(0);
      setVisibleOutputs(0);
      setRunCycle((prev) => prev + 1);
    }, 5200);

    return () => clearTimeout(resetTimeout);
  }, [typedChars, visibleOutputs, totalCodeChars, runCycle]);

  const handleReplay = () => {
    setTypedChars(0);
    setVisibleOutputs(0);
    setRunCycle((prev) => prev + 1);
  };

  // Slice tokenized code up to current typedChars
  const renderedLines = useMemo(() => {
    let remaining = typedChars;
    const lines = [];
    let lastStartedIdx = 0;

    for (let i = 0; i < codeLines.length; i++) {
      const tokens = codeLines[i];
      if (remaining <= 0) {
        lines.push({ tokens: [], showCursor: false });
        continue;
      }

      lastStartedIdx = i;
      const slicedTokens = [];

      for (const tok of tokens) {
        if (remaining <= 0) break;
        const take = Math.min(tok.text.length, remaining);
        if (take > 0) {
          slicedTokens.push({ text: tok.text.slice(0, take), type: tok.type });
          remaining -= take;
        }
      }

      // Consume the virtual newline char between lines
      if (remaining > 0) {
        remaining -= 1;
      }

      lines.push({ tokens: slicedTokens, showCursor: false });
    }

    if (typedChars < totalCodeChars && lines[lastStartedIdx]) {
      lines[lastStartedIdx] = { ...lines[lastStartedIdx], showCursor: true };
    }

    return lines;
  }, [typedChars, totalCodeChars]);

  return (
    <section id="home" className={`hero-section ${theme}`}>
      {/* GLOWING STARFIELD SKY */}
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-nebula hero-nebula-1" />
        <div className="hero-nebula hero-nebula-2" />
        {starsData.map((star) => (
          <span
            key={star.id}
            className={`hero-star star-${star.tone}`}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
        <span className="shooting-star shooting-star-1" />
        <span className="shooting-star shooting-star-2" />
      </div>

      <div className="hero-container">
        {/* LEFT COLUMN: INTRO & BUTTONS */}
        <div className="hero-left">
          <div className="hero-status">
            <span className="hero-status-dot" />
            <span>Available for Opportunities</span>
          </div>

          <h1 className="hero-heading">
            Hi, I&apos;m <span className="hero-name">Amanti Wakshuma</span>
          </h1>

          <div className="hero-role" aria-live="polite">
            <span className="hero-role-text">
              {titles[titleIndex].substring(0, subIndex)}
            </span>
            <span className="hero-cursor">|</span>
          </div>

          <p className="hero-summary">
            Computer Engineer building responsive web apps and intelligent
            software, and ready to work on Machine Learning projects.
          </p>

          <div className="hero-actions">
            <AnchorLink href="#contact" offset={60} className="hero-btn-primary">
              <Send size={17} />
              <span>Connect With Me</span>
            </AnchorLink>

            <a href={resume} download className="hero-btn-secondary">
              <FileText size={17} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: CODING TERMINAL CARD */}
        <div className="hero-right">
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots" aria-hidden="true">
                <span className="t-dot t-red" />
                <span className="t-dot t-yellow" />
                <span className="t-dot t-green" />
              </div>

              <div className="terminal-title">
                <Terminal size={13} />
                <span>amanti.config.js</span>
              </div>

              <button
                type="button"
                className="terminal-run-btn"
                onClick={handleReplay}
                title="Replay code execution"
                aria-label="Replay code execution"
              >
                <Play size={12} />
                <span>Run</span>
              </button>
            </div>

            <div className="terminal-body">
              <div className="terminal-code" aria-label="Animated code snippet">
                {codeLines.map((_, lineIdx) => {
                  const line = renderedLines[lineIdx];
                  return (
                    <div key={lineIdx} className="code-line">
                      <span className="line-num">{lineIdx + 1}</span>
                      <span className="line-content">
                        {line.tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={`tok-${tok.type}`}>
                            {tok.text}
                          </span>
                        ))}
                        {line.showCursor && <span className="code-cursor" />}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="terminal-divider">
                <span>TERMINAL OUTPUT</span>
              </div>

              <div className="terminal-output" aria-live="polite">
                {outputLines.map((out, idx) => (
                  <div
                    key={idx}
                    className={`output-line ${out.type} ${
                      idx < visibleOutputs ? "visible" : ""
                    }`}
                  >
                    <span className="output-prefix">{out.prefix}</span>
                    <span>{out.text}</span>
                  </div>
                ))}
                {typedChars >= totalCodeChars &&
                  visibleOutputs >= outputLines.length && (
                    <div className="output-line prompt visible">
                      <span className="output-prefix">$</span>
                      <span className="code-cursor" />
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
