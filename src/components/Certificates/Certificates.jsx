import React from 'react';
import './Certificates.css';

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: 'Data Analytics Essentials',
      issuer: 'Cisco',
      date: 'Issued: Feb 2026'
    },
   
    {
      id: 2,
      title: 'Introduction to Career Skills in Data Analytics',
      issuer: 'Linkedin',
      date: 'Issued: Jan 2026'
    },
   
    {
      id: 3,
      title: 'Using Databases for Python',
      issuer: 'Coursera',
      date: 'Issued: Jun 2020'
    },
    {
      id:4,
      title: 'Python for Everybody',
      issuer: 'Coursera',
      date: 'Issued: Jun 2020'
    },
    {
      id:5,
      title:'SQL',
      issuer:'Skillnation',
      date:'Aug 2022'
    }
    
  ];

  return (
    <section className="certificates section" id="certificates">
      <div className="section-header">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">Professional certifications</p>
      </div>

      <div className="certificates-grid">
        {certificates.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <h3>{cert.title}</h3>
            <div className="certificate-issuer">{cert.issuer}</div>
            <div className="certificate-date">{cert.date}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;