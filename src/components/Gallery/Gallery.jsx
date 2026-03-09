import React, { useState } from "react";
import "./Gallery.css";

import website1 from "./images/website1.jpg";
import website2 from "./images/website2.jpg";
import ios1 from "./images/ios1.jpg";
import android1 from "./images/android1.jpg";

const projects = [
  {
    id: 1,
    category: "website",
    img: website1,
    title: "Website Project",
    desc: "Modern responsive website built with React.",
  },
  {
    id: 2,
    category: "ios",
    img: ios1,
    title: "iOS App",
    desc: "Mobile iOS application UI design.",
  },
  {
    id: 3,
    category: "website",
    img: website2,
    title: "Portfolio Website",
    desc: "Personal portfolio website project.",
  },
  {
    id: 4,
    category: "android",
    img: android1,
    title: "Android App",
    desc: "Android mobile application.",
  },
  {
    id: 5,
    category: "website",
    img: website1,
    title: "Landing Page",
    desc: "Landing page built with modern UI.",
  },
  {
    id: 6,
    category: "android",
    img: android1,
    title: "Android UI",
    desc: "Android UI design concept.",
  },
  {
    id: 7,
    category: "ios",
    img: ios1,
    title: "iOS Mobile App",
    desc: "Cross-platform iOS application.",
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projects">
      <div className="container auto-show">

        {/* MENU LINKS */}
        <div className="items-links">
          <span
            className={`item-link ${filter === "all" ? "menu-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Projects
          </span>

          <span
            className={`item-link ${filter === "website" ? "menu-active" : ""}`}
            onClick={() => setFilter("website")}
          >
            Website
          </span>

          <span
            className={`item-link ${filter === "android" ? "menu-active" : ""}`}
            onClick={() => setFilter("android")}
          >
            Android
          </span>

          <span
            className={`item-link ${filter === "ios" ? "menu-active" : ""}`}
            onClick={() => setFilter("ios")}
          >
            iOS
          </span>
        </div>

        {/* GALLERY */}
        <div className="gallery auto-show">
          {filteredProjects.map((project) => (
            <div
              className="project-img"
              key={project.id}
              data-name={project.category}
            >
              <img src={project.img} alt={project.title} />

              <div className="overlay">
                <h4>{project.title}</h4>

                <p>{project.desc}</p>

                <div className="action">
                  <a href="#" className="btn">
                    Live Demo
                  </a>

                  <a href="#" className="btn btn-light">
                    Github
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;