import React from 'react';
import './Education.css';

import asuLogo from '../../assets/asu.png';
import nitLogo from '../../assets/gtm (1).jpg';


const Education = () => {
  const education = [
    {
      id: 1,
      school: 'Arizona State University',
      degree: 'Master of Science in Data Science, Analytics and Engineering',
      duration: 'Aug 2024 - May 2026',
      logo: asuLogo,
      description:
        'Relevant coursework: Data Mining, Data Visualization, Analytics for Business, Statistical Machine Learning, Predictive Analytics.'
    },
    {
      id: 2,
      school: 'Gandhi Institute of Technology and Management, Visakhapatnam',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      duration: 'April 2017 - May 2021',
      logo: nitLogo,
      description:
        'Relevant coursework: Data Structures and Algorithms, Computer Networks, Object-Oriented Programming, Artificial Intelligence, Software Engineering.'
    }
  ];

  return (
    <section className="education section" id="education">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic background and qualifications</p>
      </div>

      <div className="education-grid">
        {education.map((edu) => (
          <div key={edu.id} className="education-card">
            {/* School logo */}
            <div className="education-header">
            <div className="school-logo">
              <img src={edu.logo} alt={`${edu.school} logo`} />
            </div>
            <h3>{edu.school}</h3>
     </div>


            
            <div className="degree">{edu.degree}</div>
            <div className="duration">{edu.duration}</div>
            <p className="description">{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
