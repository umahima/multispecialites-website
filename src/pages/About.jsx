import React from 'react';
import { Target, Award, CheckCircle } from 'lucide-react';
import '../button.css';

const About = () => {
  return (
    <div>
      <div className="hero" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About Us</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            Committed to clinical excellence, patient safety, and compassionate care.
          </p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2rem', color: 'var(--primary-blue)', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                Hospital Overview
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Established in 2005, MediCare MultiSpeciality Hospital is a premier healthcare institution dedicated to providing world-class medical services. With a 500-bed capacity and specialized intensive care units, we cater to a diverse range of medical needs across over 40 specialities.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Our team comprises nationally and internationally acclaimed doctors, supported by trained nursing staff and cutting-edge technology. We believe in a patient-first approach, ensuring optimal outcomes and a comforting healing environment.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="card text-center" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>500+</h3>
                <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Beds</p>
              </div>
              <div className="card text-center" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--secondary-teal)', marginBottom: '0.5rem' }}>40+</h3>
                <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Specialities</p>
              </div>
              <div className="card text-center" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>1M+</h3>
                <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Happy Patients</p>
              </div>
              <div className="card text-center" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>20+</h3>
                <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-3">
            <div className="card text-center">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>
                <Target size={48} />
              </div>
              <h3 className="card-title">Our Mission</h3>
              <p className="card-text">
                To provide standard-setting medical care through state-of-the-art facilities, clinical research, and a compassionate healing environment that respects patient dignity.
              </p>
            </div>
            <div className="card text-center">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--secondary-teal)' }}>
                <CheckCircle size={48} />
              </div>
              <h3 className="card-title">Our Vision</h3>
              <p className="card-text">
                To be the healthcare destination of choice recognized globally for pioneering medical excellence, fostering innovation, and delivering the highest quality patient care.
              </p>
            </div>
            <div className="card text-center">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-cyan)' }}>
                <Award size={48} />
              </div>
              <h3 className="card-title">Our Values</h3>
              <p className="card-text">
                Integrity, Accessibility, Compassion, Transparency, and Excellence. We hold these core values above all else in our daily practice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
