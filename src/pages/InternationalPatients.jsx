import React, { useState } from 'react';
import { Globe, Plane, Home, Languages, ChevronDown, ChevronUp } from 'lucide-react';
import '../button.css';

const InternationalPatients = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const services = [
    { icon: <Plane size={32} />, title: "Travel & Visa Assistance", desc: "Dedicated support for medical visa letters, flight bookings, and complimentary airport transfers." },
    { icon: <Home size={32} />, title: "Accommodation", desc: "Assistance in arranging comfortable stay options ranging from budget to luxury hotels near the hospital." },
    { icon: <Languages size={32} />, title: "Language Translation", desc: "In-house interpreters for various international languages to ensure smooth communication with doctors." },
    { icon: <Globe size={32} />, title: "International Desk", desc: "A dedicated lounge and point-of-contact for all scheduling, billing, and administrative needs." }
  ];

  const faqs = [
    { q: "How do I initiate the process for medical treatment?", a: "You can start by sharing your recent medical reports via our secure patient portal or email. Our specialists will review them and provide a comprehensive treatment plan including cost estimates and duration of stay." },
    { q: "Will the hospital assist with my visa application?", a: "Yes. Once you confirm your treatment plan, we will issue a medical visa invitation letter to help expedite your visa process at the respective embassy." },
    { q: "Are international insurance plans accepted?", a: "We tie up with major international insurance providers. Our international desk will help verify your coverage and arrange for direct billing where applicable." },
    { q: "Can my family member stay with me in the hospital?", a: "Yes, our private and suite rooms are designed to accommodate one attendant comfortably. We also assist in arranging nearby lodging for additional family members." }
  ];

  return (
    <div>
      <div className="hero" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Global Healthcare Excellence</h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            We provide seamless medical care to patients from around the world.
          </p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Our International Services</h2>
          <div className="grid grid-cols-4">
            {services.map((service, idx) => (
              <div key={idx} className="card text-center">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--secondary-teal)' }}>
                  {service.icon}
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-text">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="accordion">
            {faqs.map((faq, idx) => (
              <div key={idx} className="accordion-item">
                <div 
                  className="accordion-header" 
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  {faq.q}
                  {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                {openFaq === idx && (
                  <div className="accordion-content">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternationalPatients;
