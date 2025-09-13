import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
const Footer = () => {
  return (
    <footer className="footer footer-1">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            {/* Company Info */}
            <div className="col-12 col-sm-6 col-md-6 col-lg-4">
              <div className="footer-widget widget-links">
                <div className="footer-widget-title">
                  <h5>Energy Homeland</h5>
                </div>
                <div className="widget-content">
                  <p className="justify">
                    Established in 2012, Energy Homeland has rapidly emerged as a premier provider of integrated MEP (Mechanical, Electrical, Plumbing) contracting, Testing & Commissioning, Fit-Out Works, Verification and Validation, Fire and Life Safety Services, and Close Out Documentation solutions across Saudi Arabia.
                  </p>
                </div>
              </div>
            </div>

            {/* Spacer */}
            <div className="col-12 col-sm-6 col-md-6 col-lg-1"></div>

            {/* Links */}
            <div className="col-12 col-sm-6 col-md-6 col-lg-2">
              <div className="footer-widget widget-links">
                <div className="footer-widget-title">
                  <h5>Our Links</h5>
                </div>
                <div className="widget-content">
                  <ul>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/services">Our Services</Link></li>
                    <li><Link to="/projects">Our Projects</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-12 col-sm-6 col-md-6 col-lg-5">
              <div className="footer-widget widget-contact">
                <div className="footer-widget-title">
                  <h5>Contact Us</h5>
                </div>
                <div className="widget-content">
                <ul>
                  <li className="directions mb-15">
                    <a
                      href="tel:+966598559254"
                      className="d-flex align-items-center gap-2 text-white text-decoration-none"
                    >
                      <FiPhone size={18} /> +966 598559254
                    </a>
                  </li>
                  <li className="directions mb-15">
                    <a
                      href="mailto:info@ehlengineering.com"
                      className="d-flex align-items-center gap-2 text-white text-decoration-none"
                    >
                      <FiMail size={18} /> info@ehlengineering.com
                    </a>
                  </li>
                  <li className="directions mb-15">
                    <span className="d-flex align-items-center gap-2 text-white">
                      <FiMapPin size={18} /> Energy Homeland Riyadh, Kingdom of Saudi Arabia – 12872
                    </span>
                  </li>
                </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row" style={{ borderTop: '1px solid #aaaaaa' }}>
            <div className="col-lg-6">
              <div className="footer-copyright">
                <span  className="text-white">
                  &copy; {new Date().getFullYear()} Energy Homeland. All rights reserved.
                </span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="footer-copyright fl-r">
                <span className="text-white">
                  Designed & Developed By{' '}
                  <a  className="text-white" href="https://rationaltabs.com" target="_blank" rel="noopener noreferrer">
                    RationalTabs Technologies
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
