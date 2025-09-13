import React from "react";
import logo from "/assets/images/logo/EHL-logo.png";
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header
      className="header  header-light header-topbar header-topbar1 header-shadow"
      id="navbar-spy "
    >

      <nav className="navbar navbar-expand-lg navbar-sticky" id="primary-menu">
        <Link className="navbar-brand" to="/">
           <img
      className="logo logo-dark"
      src={logo}
      alt="EHL Logo"
      style={{ height: "50px", width: "auto" }}
    />
    <img
      className="logo logo-mobile h-46"
      src={logo}
      alt="EHL Logo"
      style={{ height: "35px", width: "auto" }}
    />
  </Link> 

        <div className="module-holder module-holder-phone">
          <button
            className="navbar-toggler collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav" style={{ marginLeft: "auto" }}>
            <li className="nav-item active" data-hover="">
              <Link to="/"><span>HOME</span></Link>
            </li>
            <li className="nav-item has-dropdown" id="departments" data-hover=""><a class="dropdown-toggle" href="#" data-toggle="dropdown"><span>ABOUT US</span></a> 
            <ul class="dropdown-menu"> 
              <li class="nav-item"><Link to="/about"><span>Introduction</span></Link></li> 
              <li class="nav-item"><Link to="/who-we-are"><span>Who We Are</span></Link></li> 
              <li class="nav-item"><Link to="/mission-vision"><span>Mission & Vision</span></Link></li> 
              </ul> 
              </li>
            <li className="nav-item" data-hover="">
              <Link to="/services"><span>OUR SERVICES</span></Link>
            </li>
            <li className="nav-item" data-hover="">
              <Link to="/projects"><span>OUR PROJECTS</span></Link>
            </li>
            <li className="nav-item" data-hover="">
              <Link to="/certifications"><span>OUR CERTIFICATIONS</span></Link>
            </li>
            <li className="nav-item" id="contact" data-hover="">
              <Link to="/contact"><span>CONTACT</span></Link>
            </li>
          </ul>
          <div className="module-holder">
            <div className="module-contact">
              <Link className="btn btn--primary" to="/contact">
                Get In Touch <i className="energia-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
