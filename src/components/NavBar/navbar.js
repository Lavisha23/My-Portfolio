import React, { useState } from "react";
import "./navbar.css";
import { Link } from "react-scroll";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navHeader">
        
        <div className="menuIcon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </div>
      </div>

      <div className={`desktopMenu ${menuOpen ? "active" : ""}`}>
        <Link to="intro" className="desktopMenuListItem" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="skill" className="desktopMenuListItem" onClick={() => setMenuOpen(false)}>About</Link>
        <Link to="project" className="desktopMenuListItem" onClick={() => setMenuOpen(false)}>Projects</Link>
        <Link to="contacts" className="desktopMenuListItem" onClick={() => setMenuOpen(false)}>Contact</Link>
      </div>
    </nav>
  );
};

export default NavBar;
