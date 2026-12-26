import React, { useState } from "react";
import { functions } from "../../firebase/config";
import { profile } from "../../data/profile";

function Contact({ embedded = false }) {
  const [sent, setSent] = useState(false);
  const [formObject, setFormObject] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleInputChange(event) {
    setFormObject({
      ...formObject,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const contactEmail = functions.httpsCallable("contactEmail");

    contactEmail(formObject).then(() => {
      setSent(true);
    });
  }

  const content = (
    <div className="contact-layout">
      <div>
        <p className="contact-copy">
          I am based in {profile.location} and open to software engineering
          conversations. Email is the fastest way to reach me.
        </p>
        <div className="contact-links">
          <a className="btn-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a
            className="btn-ghost"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="btn-ghost"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="contact-panel">
        {sent ? (
          <h3>Message sent successfully</h3>
        ) : (
          <form className="contact-form-modern" onSubmit={handleSubmit}>
            <label htmlFor="name">
              Full Name
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                onChange={handleInputChange}
                required
              />
            </label>
            <label htmlFor="email">
              Email
              <input
                id="email"
                name="email"
                type="email"
                placeholder="email@example.com"
                onChange={handleInputChange}
                required
              />
            </label>
            <label htmlFor="message">
              Message
              <textarea
                id="message"
                name="message"
                maxLength={500}
                placeholder="How can I help?"
                onChange={handleInputChange}
                required
              />
            </label>
            <button className="btn-primary" type="submit">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <div className="page-wrap">
      <div className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1 className="page-title">Let’s talk</h1>
      </div>
      <section className="section">{content}</section>
    </div>
  );
}

export default Contact;
