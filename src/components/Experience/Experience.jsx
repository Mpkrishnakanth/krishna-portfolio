import React from 'react';
import './Experience.css';


import asuLogo from '../../assets/asu.png';
import broadridgeLogo from '../../assets/acc.png';
import smartLogo from '../../assets/smb.jpeg';


const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: 'Arizona State University',
      role: 'Graduate Teaching Assistant',
      duration: 'December 2024 - May 2026',
      logo: asuLogo,
      responsibilities: [
        'Serving as a Teaching Associate for the Information Assurance and Security, Decision Models for Supply Chain Management, Business for Statistics course, leading interactive sessions, developing targeted educational resources, and offering personalized guidance to enhance student understanding of cybersecurity principles and analytics insights.',
        
      ]
    },
    {
      id: 2,
      company: 'Accenture',
      role: 'Data Analyst',
      duration: 'Jun 2021 - Jun 2024',
      logo: broadridgeLogo,
      responsibilities: [
        'Collaborated with logistics and operations teams to understand reporting needs and analyze data from TMS and WMS systems, including pricing structures, improving data accuracy and usability by 25%',
        'Used SQL to pull data from complex databases and built Tableau dashboards that provided analytics insights to track shipment performance, delivery timelines, and costs, cutting reporting time by 20%',
        'Cleaned and prepared data using Excel (Power Query) for ad-hoc analysis, supporting insights into carrier rates, zones, dimensional weight, and additional charges, which improved cost visibility by 15%',
        'Helped transition reporting from legacy systems to modern BI tools, making data easier to access and increasing self-service reporting adoption by 30%, and enhanced analytics insights across teams.'
      ]
    },
    {
      id: 3,
      company: 'SmartBridge',
      role: 'Data Analyst Intern',
      duration: 'May 2020 - September 2020',
      logo: smartLogo,
      responsibilities: [
        'Built and maintained over 10 dashboards and automated reports using Power BI and Excel, reducing reporting turnaround time by 30% and enhancing access to real-time business insights.',
        'Structured clear and interactive visualizations to present key trends, KPIs, and business performance metrics, improving stakeholder understanding and engagement by 35%',
        'Collaborated with sales, operations, and finance teams to support over 15 ongoing and ad hoc reporting needs, leveraging pricing structures analysis and improving cross-functional data usage efficiency by 40% while ensuring 98% accuracy through thorough data cleaning, validation, and transformation processes',
        'Prepared and delivered weekly summaries and visual reports via PowerPoint for leadership, helping improve data-driven decision-making processes by 20%.'
      ]
    }
  ];

  return (
    <section className="experience section" id="experience">
      <div className="section-header">
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle">Professional journey</p>
      </div>

      <div className="timeline">
        {experiences.map((exp) => (
          <div key={exp.id} className="timeline-item">
            <div className="company-header">
              {/* Company logo */}
              <div className="company-logo">
                <img src={exp.logo} alt={`${exp.company} logo`} />
              </div>

              <div className="company-info">
                <h3>{exp.company}</h3>
                <div className="role">{exp.role}</div>
                <div className="duration">{exp.duration}</div>
              </div>
            </div>

            {/* Bullet list */}
            <ul className="responsibilities">
              {exp.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
