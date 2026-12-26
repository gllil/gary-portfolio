import React from "react";
import { profile, RESUME_PATH } from "../data/profile";

function PageFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-inner">
        <div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
        <div>© Copyright 2026 Gary Llil</div>
      </div>
    </footer>
  );
}

export default PageFooter;
