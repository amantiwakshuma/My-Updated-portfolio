import React from "react";
import "./Certifications.css";
import { Award, GraduationCap, CheckCircle2, ExternalLink, ShieldCheck, Cpu, Code2 } from "lucide-react";

const certsData = [
  {
    id: 1,
    title: "B.Sc. in Electrical and Computer Engineering",
    issuer: "Addis Ababa University (AAU)",
    department: "Computer Engineering",
    date: "2022 - 2026 (5th Year)",
    category: "Academic Degree",
    icon: GraduationCap,
    credentialId: "AAU-SECE-2026-ENG",
    skills: ["Embedded Systems", "Computer Architecture", "Software Engineering", "Networking"],
    featured: true
  },
  {
    id: 2,
    title: "Full-Stack Software Development",
    issuer: "Simplilearn, Udacity, Freecodecamp and self-learning",
    department: "Frontend, Backend, Database",
    date: "2024",
    category: "Professional Certification",
    icon: Code2,
    credentialId: "FS-META-88421",
    skills: ["React.js", "Node.js", "REST APIs", "Modern CSS & Vite"],
    featured: true
  },
  {
    id: 3,
    title: "Artificial Intelligence/Machine Learning",
    issuer: "Self Learning",
    department: "Machine Learning",
    date: "2026",
    category: "",
    icon: Cpu,
    credentialId: "IOT-AAU-SYS-2025",
    skills: [],
    featured: true
  }
  // {
  //   id: 4,
  //   title: "Cisco Networking & Systems Essentials",
  //   issuer: "Cisco Networking Academy",
  //   department: "Network Hardware & Protocols",
  //   date: "2024",
  //   category: "Industry Certification",
  //   icon: ShieldCheck,
  //   credentialId: "CISCO-CCNA-90312",
  //   skills: ["TCP/IP", "Router Config", "Network Security", "Hardware Protocols"],
  //   featured: false
  // },
  // {
  //   id: 5,
  //   title: "Mobile App Design & Innovation Award",
  //   issuer: "Ethio-Tech Hackathon",
  //   department: "Mobile Software Excellence",
  //   date: "2024",
  //   category: "Hackathon Winner",
  //   icon: Award,
  //   credentialId: "HACK-ETHIO-2024",
  //   skills: ["Android SDK", "Java/Kotlin", "UI/UX Architecture", "Offline Storage"],
  //   featured: false
  // }
];

const Certifications = ({ theme }) => {
  return (
    <section id="certifications" className={`certifications-section ${theme}`}>
      <div className="certs-container">
        {/* SECTION TITLE */}
        <div className="section-title-wrap">
          <span className="section-subtitle">CREDENTIALS & HONORS</span>
          <h2 className="section-title">CERTIFICATIONS & AWARDS</h2>
          <div className="section-line"></div>
        </div>

        {/* CERTS GRID */}
        <div className="certs-grid">
          {certsData.map((cert) => {
            const IconComponent = cert.icon;
            return (
              <div key={cert.id} className={`cert-card ${cert.featured ? "featured" : ""} ${theme}`}>
                <div className="cert-header">
                  <div className="cert-icon-wrap">
                    <IconComponent size={24} className="cert-icon" />
                  </div>
                  <span className="cert-category">{cert.category}</span>
                </div>

                <div className="cert-body">
                  <h3 className={`cert-title ${theme}`}>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-dept">{cert.department}</p>
                  <span className="cert-date">{cert.date}</span>

                  <div className="cert-skills">
                    {cert.skills.map((skill, index) => (
                      <span key={index} className="cert-skill-tag">
                        <CheckCircle2 size={12} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="cert-footer">
                  <div className="credential-id">
                    <span>ID: {cert.credentialId}</span>
                  </div>
                  <div className="verified-badge-sm">
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
