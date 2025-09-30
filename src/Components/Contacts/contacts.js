import React from "react";
import './contacts.css';
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contacts = () => {
  return (
    <section id="contacts" data-aos="flip-up" className="contacts-section">
      <h2>Contact Me</h2>
      <div className="contact-links">
        <a href="mailto:lavishapriyadalmeida@gmail.com" target="_blank" rel="noopener noreferrer">
          <FaEnvelope size={30} /> Email
        </a>
        <a href="https://www.linkedin.com/in/lavisha-priya-d-almeida-0ab95a2b4" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={30} /> LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Contacts;
