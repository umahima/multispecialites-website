import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Activity, Stethoscope, Shield, Brain, Baby, Eye } from 'lucide-react';
import '../button.css';

const Home = () => {
  const services = [
    { icon: <Heart size={32} />, title: "Cardiology", desc: "Advanced heart care and surgeries." },
    { icon: <Brain size={32} />, title: "Neurology", desc: "Expert care for brain and nervous system." },
    { icon: <Baby size={32} />, title: "Pediatrics", desc: "Comprehensive childcare from birth to young adult." },
    { icon: <Eye size={32} />, title: "Ophthalmology", desc: "State-of-the-art eye diagnostics and treatment." },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">World-class Healthcare for You</h1>
          <p className="hero-subtitle">
            Providing compassionate, innovative, and patient-centered care with state-of-the-art medical technology. Your health is our priority.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/doctors" className="btn btn-primary">Book Appointment</Link>
            <Link to="/about" className="btn btn-outline-primary" style={{ backgroundColor: 'white' }}>Learn More</Link>
          </div>
        </div>
      </section>

      {/* Specialities Highlight */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Our Key Specialities</h2>
          <div className="grid grid-cols-4">
            {services.map((service, index) => (
              <div key={index} className="card text-center">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>
                  {service.icon}
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-text">{service.desc}</p>
                <Link to="/specialities" className="btn btn-outline-primary" style={{ marginTop: 'auto' }}>
                  View Details
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-4" style={{ paddingTop: '2rem' }}>
            <Link to="/specialities" className="btn btn-primary">View All Specialities</Link>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-3">
            <div className="card" style={{ backgroundColor: 'var(--primary-blue)', color: 'white' }}>
              <Stethoscope size={40} style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Top Doctors</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                Our team includes highly qualified and experienced medical professionals to provide the best care possible.
              </p>
            </div>
            <div className="card" style={{ backgroundColor: 'var(--secondary-teal)', color: 'white' }}>
              <Activity size={40} style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Emergency Care</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                24/7 dedicated emergency and trauma care center equipped to handle all medical emergencies.
              </p>
            </div>
            <div className="card" style={{ backgroundColor: 'var(--accent-cyan)', color: 'white' }}>
              <Shield size={40} style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Advanced Tech</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                We utilize the latest medical technologies to ensure accurate diagnostics and effective treatments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
