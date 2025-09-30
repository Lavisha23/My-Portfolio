import React from "react";
import './project.css';

const Project = () => {
  return (
    <section id="projects" data-aos="fade-up">
      <h2 id="project-heading">My Digital Creations</h2>
      <div className="project-container">
        <div className="project-card">
          <h3>Industrial Pipe Analysis</h3>
          <p>ANSYS-based simulation analyzing the effects of temperature on industrial pipes to ensure safety and efficiency in real-world operations.</p>
        </div>

        <div className="project-card">
          <h3>Smart Parking System</h3>
          <p>Arduino-based smart parking solution to optimize parking spaces and enhance user convenience.</p>
        </div>

        <div className="project-card">
          <h3>Amazon Price Tracker</h3>
          <p>Python app that tracks product prices and sends notifications for price changes to help users save money.</p>
        </div>

        <div className="project-card">
          <h3>Centralized College Database</h3>
          <p>SQL + Python-based DBMS to manage, analyze, and efficiently store college data for administration and reporting purposes.</p>
        </div>

        <div className="project-card">
          <h3>Handsmen Threads</h3>
          <p>Salesforce-based project for managing and automating tasks in Handsmen Threads, improving workflow efficiency and client interaction.</p>
        </div>
      </div>
    </section>
  );
};

export default Project;
