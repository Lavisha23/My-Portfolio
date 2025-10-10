import React from "react";
import './skill.css';
const Skill = () => {
  return (
    <section id="skill">
      <h2 className="educ">Learning Journey</h2><br></br>
      <div className="container">
      
        <div className="be">
          <span>Bachelor of Engineering (B.E.), Computer Science and Engineering</span>
          <p>St. Joseph Engineering College, Vamanjoor, Mangaluru — 2023–Present</p>
        </div>
        <div className="pu">
          <span>Pre-University Course (PUC), PCMC</span>
          <p>Madeline PU College, Mulki — 2021–2023 | Scored 94%</p>
        </div>
        <div className="sslc">
          <span>SSLC (Secondary School Leaving Certificate)</span>
          <p>Bethany English Medium High School, Mulki — 2020–2021 | Scored 93.6%</p>
        </div>
      <h2 className="title">My Digital Toolkit</h2>
              <p className="about">Passionate about programming and continuously exploring new technologies, I enjoy solving problems and building efficient solutions. I also have experience working with technical tools that strengthen my creativity and practical approach.</p>

      
        
       
        {/* Programming Languages */}
        <div className="programlang">
          <h3>Programming Languages</h3>
          <div className="skill">
            <span>C</span>
          </div>
          <div className="skill">
            <span>C++</span>
          </div>
          <div className="skill">
            <span>Java</span>
          </div>
          <div className="skill">
            <span>Python</span>
          </div>
          <div className="skill">
            SQL
          </div>
        </div>

        {/* Web Development */}
        <div className="webdev">
          <h3>Web Development</h3>
          <div className="skill">
            <span>HTML / CSS / JS</span>
            
          </div>
          <div className="skill">
            <span>React</span>
            
          </div>
        </div>

        {/* Software & Tools */}
        <div className="softwaretool">
          <h3>Software & Tools</h3>
          <div className="skill">
            <span>ANSYS</span>
            <div className="bar">
              <div className="progress" style={{ width: "75%" }}></div>
            </div>
          </div>
          <div className="skill">
            <span>CAD</span>
            <div className="bar">
              <div className="progress" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skill;
