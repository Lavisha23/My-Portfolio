import React from "react";
import './contacts.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Contacts = () => {
  return (
    <section id="contacts">
      <h1>Contact Information</h1>
      <div className='cont'>
        <a href="https://www.linkedin.com/in/lavisha-priya-d-almeida-0ab95a2b4" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faLinkedin} size="2x" />
        </a>
        <a href="mailto:lavishapriyadalmeid@gmail.com">
          <FontAwesomeIcon icon={faEnvelope} size="2x" />
        </a>
      </div>
    </section>
  )
}

export default Contacts;
