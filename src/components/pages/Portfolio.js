import React from "react";
import ProjectCards from "../ProjectCards";

function Portfolio() {
  return (
    <div className="page-wrap">
      <div className="page-hero">
        <p className="eyebrow">Portfolio</p>
        <h1 className="page-title">Featured 2026 Projects</h1>
        <p className="section-copy">
          Full-stack work spanning e-commerce, SaaS web applications, scheduling,
          and accounting integrations.
        </p>
      </div>
      <section className="section">
        <ProjectCards />
      </section>
    </div>
  );
}

export default Portfolio;
