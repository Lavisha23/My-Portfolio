import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./Components/Navbar/navbar";
import Intro from "./Components/Intro/intro";
import Skill from "./Components/Skill/skill";
import Project from "./Components/Project/project";
import Contacts from "./Components/Contacts/contacts";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div>
      <Navbar />
      <Intro />
      <Skill />
      <Project />
      <Contacts />
    </div>
  );
}

export default App;
