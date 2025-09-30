import React from "react";
import './skill.css';

const Skill = () => {
  return (
    <section id="skill" data-aos="zoom-in">
      <h2 className="educ">Learning Journey</h2>
      <div className="education">
        <div className="be">
          <h3>Bachelor of Engineering (B.E.), Computer Science and Engineering</h3>
          <p>St. Joseph Engineering College, Vamanjoor, Mangaluru — 2023–Present</p>
        </div>
        <div className="pu">
          <h3>Pre-University Course (PUC), PCMC</h3>
          <p>Madeleine PU College, Mulki — 2021–2023 | 94%</p>
        </div>
        <div className="sslc">
          <h3>SSLC (Secondary School Leaving Certificate)</h3>
          <p>Bethany English Medium High School, Mulki — 2020–2021 | 93.6%</p>
        </div>
      </div>

      <h2 className="title">My Digital Toolkit</h2>
      <div className="skills-container">
        <div className="skill-box">
          <h3>Programming Languages</h3>
          <p>C, C++, Java, Python, SQL</p>
        </div>
        <div className="skill-box">
          <h3>Web Development</h3>
          <p>HTML, CSS, JavaScript, React</p>
        </div>
        <div className="skill-box">
          <h3>Software & Tools</h3>
          <p>ANSYS, CAD, MATLAB</p>
        </div>
      </div>
    </section>
  );
};

export default Skill;
