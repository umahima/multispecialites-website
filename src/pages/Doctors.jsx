import React from 'react';
import { Clock } from 'lucide-react';
import '../button.css';

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      speciality: "Senior Consultant - Cardiology",
      experience: "15 Years",
      timing: "Mon - Sat (9:00 AM - 1:00 PM)"
    },
    {
      name: "Dr. Michael Chen",
      speciality: "Head - Neurology",
      experience: "20 Years",
      timing: "Mon, Wed, Fri (2:00 PM - 6:00 PM)"
    },
    {
      name: "Dr. Emily Davis",
      speciality: "Consultant - Pediatrics",
      experience: "12 Years",
      timing: "Mon - Sat (10:00 AM - 4:00 PM)"
    },
    {
      name: "Dr. Robert Smith",
      speciality: "Director - Orthopedics",
      experience: "25 Years",
      timing: "Tue, Thu, Sat (9:00 AM - 2:00 PM)"
    },
    {
      name: "Dr. Ananya Patel",
      speciality: "Consultant - Gynecology",
      experience: "10 Years",
      timing: "Mon - Fri (11:00 AM - 5:00 PM)"
    },
    {
      name: "Dr. James Wilson",
      speciality: "Senior Consultant - Oncology",
      experience: "18 Years",
      timing: "Mon - Wed (10:00 AM - 2:00 PM)"
    }
  ];

  return (
    <div>
      <div className="hero" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Expert Doctors</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            Meet our team of highly qualified and experienced specialists spanning various medical disciplines.
          </p>
        </div>
      </div>

      <section className="section bg-light" style={{ minHeight: '60vh' }}>
        <div className="container">
          <div className="grid grid-cols-3">
            {doctors.map((doctor, idx) => (
              <div key={idx} className="card" style={{ padding: '2.5rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--bg-soft-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-blue)', margin: '0 auto 1.5rem' }}>
                  {doctor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="card-title text-center" style={{ marginBottom: '0.5rem' }}>{doctor.name}</h3>
                <p className="text-center" style={{ color: 'var(--secondary-teal)', fontWeight: '600', marginBottom: '1rem' }}>
                  {doctor.speciality}
                </p>
                <div style={{ marginBottom: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                  <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Experience:</span>
                    <span style={{ fontWeight: '500' }}>{doctor.experience}</span>
                  </p>
                  <p style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <Clock size={16} style={{ marginTop: '3px', color: 'var(--primary-blue)' }} />
                    <span>{doctor.timing}</span>
                  </p>
                </div>
                <button className="btn btn-primary btn-block" style={{ marginTop: 'auto' }}>
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
