import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import '../button.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us. We will get back to you shortly.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <div className="hero" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Contact Us</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            We're here to help. Get in touch with us for medical assistance or any queries.
          </p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-cols-2" style={{ gap: '4rem' }}>
            
            {/* Contact Details */}
            <div>
              <h2 style={{ fontSize: '2rem', color: 'var(--primary-blue)', marginBottom: '2rem', fontWeight: 'bold' }}>
                Get In Touch
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
                Our representatives are available 24/7 to assist you. Please reach out to us via phone, email, or by visiting our facility.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--bg-soft-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)', flexShrink: 0 }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Address</h4>
                    <p style={{ color: 'var(--text-muted)' }}>123 Health Avenue, Medical City<br />MC 45678, State, Country</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--bg-soft-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary-teal)', flexShrink: 0 }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Phone Number</h4>
                    <p style={{ color: 'var(--text-muted)' }}>Emergency: +1 (800) 123-4567<br />General: +1 (800) 987-6543</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--bg-soft-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', flexShrink: 0 }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Email</h4>
                    <p style={{ color: 'var(--text-muted)' }}>info@medicarehospital.com<br />appointments@medicarehospital.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h3 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Send Us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Send Message
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
