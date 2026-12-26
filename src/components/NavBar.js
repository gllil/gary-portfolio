import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RESUME_PATH } from "../data/profile";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

function NavBar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="page-wrap site-header-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          Gary Llil
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="nav-resume"
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      <nav className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Resume
        </a>
      </nav>
    </header>
  );
}

export default NavBar;
