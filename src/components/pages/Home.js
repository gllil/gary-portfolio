import React, { useEffect } from "react";
import {
  education,
  experience,
  profile,
  RESUME_PATH,
  skillGroups,
} from "../../data/profile";
import ProjectCards from "../ProjectCards";
import Contact from "./Contact";

function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  return (
    <div className="page-wrap">
      <section className="hero" id="top">
        <div className="hero-card">
          <img
            src="./images/ProfilePhoto.jpg"
            alt="Gary Llil"
            className="profile-photo"
          />
          <div>
            <p className="eyebrow">{profile.location}</p>
            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.headline}</p>
            <p className="hero-stack">{profile.headlineDetail}</p>
            <div className="hero-actions">
              <a
                className="btn-primary"
                href={RESUME_PATH}
                download="Gary_Llil_Resume.pdf"
              >
                Download Resume
              </a>
              <a
                className="btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn-secondary" href="#contact">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>About Me</h2>
        </div>
        <div className="section-card">
          <p className="about-copy">{profile.summary}</p>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article
              className="timeline-item"
              key={`${job.company}-${job.title}`}
            >
              <div className="timeline-dates">{job.dates}</div>
              <div>
                <h3>
                  {job.company} — {job.title}
                </h3>
                <p className="timeline-meta">{job.location}</p>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Featured 2026 Projects</h2>
          <p className="section-copy">
            Full-stack work spanning e-commerce, SaaS web applications,
            scheduling, and accounting integrations.
          </p>
        </div>
        <ProjectCards />
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Core Skills</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="badge-row">
                {group.skills.map((skill) => (
                  <span className="tech-badge" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2>Education</h2>
        </div>
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.school}>
              <h3>{item.school}</h3>
              <p>
                {item.credential}
                {item.year ? ` · ${item.year}` : ""}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Contact</h2>
        </div>
        <Contact embedded />
      </section>
    </div>
  );
}

export default Home;
