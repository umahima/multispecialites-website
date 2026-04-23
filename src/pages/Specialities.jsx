import React from 'react';
import '../button.css';

const Specialities = () => {
  const sections = [
    {
      title: "Super Specialities",
      items: ["Cardiology", "Neurology", "Oncology", "Gastroenterology", "Nephrology", "Urology"]
    },
    {
      title: "Broad Specialities",
      items: ["General Medicine", "General Surgery", "Orthopedics", "Pediatrics", "Obstetrics & Gynecology"]
    },
    {
      title: "Auxiliary Services",
      items: ["Physiotherapy", "Dietetics & Nutrition", "Clinical Psychology", "Speech Therapy"]
    },
    {
      title: "Diagnostic Services",
      items: ["Radiology & Imaging", "Pathology", "Microbiology", "Biochemistry", "Blood Bank"]
    }
  ];

  return (
    <div className="pt-8">
      {/* Page Header */}
      <div className="hero" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Specialities</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            Comprehensive healthcare services under one roof.
          </p>
        </div>
      </div>

      {sections.map((section, idx) => (
        <section key={idx} className={`section ${idx % 2 === 0 ? 'bg-light' : ''}`}>
          <div className="container">
            <h2 className="section-title">{section.title}</h2>
            <div className="grid grid-cols-3">
              {section.items.map((item, i) => (
                <div key={i} className="card">
                  <h3 className="card-title" style={{ marginBottom: '0.5rem' }}>{item}</h3>
                  <p className="card-text">
                    Comprehensive diagnosis and advanced treatment for all conditions related to {item.toLowerCase()}.
                  </p>
                  <button className="btn btn-outline-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Specialities;
