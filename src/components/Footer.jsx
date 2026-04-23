import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Activity } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container grid grid-cols-4 footer-grid">
        <div className="footer-col">
          <div className="logo footer-logo mb-4">
            <Activity className="logo-icon text-white" />
            <span className="logo-text text-white">MediCare</span>
          </div>
          <p className="footer-text">
            Providing world-class healthcare with state-of-the-art infrastructure and compassionate medical professionals.
          </p>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/specialities">Specialities</Link></li>
            <li><Link to="/doctors">Our Doctors</Link></li>
            <li><Link to="/international">International Patients</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li><Link to="/payment">Online Payment</Link></li>
            <li><Link to="/contact">Book Appointment</Link></li>
            <li><Link to="/contact">Health Checkup</Link></li>
            <li><Link to="/contact">Emergency Care</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={20} />
              <span>123 Health Avenue, Medical City, MC 45678</span>
            </li>
            <li>
              <Phone size={20} />
              <span>+1 (800) 123-4567</span>
            </li>
            <li>
              <Mail size={20} />
              <span>info@medicarehospital.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} MediCare MultiSpeciality Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
