import React from "react";
import "./navbar.css";
import { Link } from 'react-scroll';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="desktopMenu">
        <Link to="intro" smooth={true} duration={500} className="desktopMenuListItem">Home</Link>
        <Link to="skill" smooth={true} duration={500} className="desktopMenuListItem">About</Link>
        <Link to="projects" smooth={true} duration={500} className="desktopMenuListItem">Projects</Link>
        <Link to="contacts" smooth={true} duration={500} className="desktopMenuListItem">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;

