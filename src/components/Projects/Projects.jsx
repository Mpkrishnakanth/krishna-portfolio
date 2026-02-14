import React from 'react';
import { FaGithub, FaRocket } from 'react-icons/fa';
import './Projects.css';


import astralMindsImg from '../../assets/P1.png';
import ld from '../../assets/P2.png';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Sales Insights Dashboard',
      date: 'Jun 2025',
      description:
        'Designed and delivered an interactive Power BI dashboard for AtliQ Technologies to analyze over 50,000 sales transactions across regions and product lines. Cleaned and modeled data in Excel and Power BI to track key KPIs such as revenue, contribution margin, and sales vs. target, reducing manual reporting time by 60%. Generated actionable insights that helped refine sales strategies, driving a 15% performance improvement in underperforming regions.',
      technologies: ['Power BI', 'Power Query', 'DAX', 'Microsoft Excel'],
      image: astralMindsImg,
      github: 'https://github.com/Preethi0602/astral-minds' 
    },
    {
        id: 2,
        title: 'Supply Chain Insights Dashboard ',
        date: 'Dec 2025',
        description:
          'Built a comprehensive Power BI supply chain dashboard analyzing 100,000+ delivery records across three major cities to monitor key performance metrics. Cleaned and transformed raw data using SQL and DAX to develop a flexible data model enabling in-depth analysis of product, customer, and city-level trends. The dashboard helped identify late and incomplete deliveries, improving OTIF by 20%, and became a key decision-making tool that contributed to a 25% increase in distributor contract renewals through enhanced delivery reliability.',
        technologies: ['Power BI', 'SQL', 'DAX'],
        image: ld,
        github: 'https://github.com/Preethi0602/literary-delights' 
      }
    
  ];

  return (
    <section className="projects section" id="projects">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Selected academic and engineering projects</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {/* Image only for Astral Minds */}
            {project.image ? (
              <div className="project-image project-image-real">
                <img src={project.image} alt={project.title} />
              </div>
            ) : (
              <div className="project-image">
                <div className="project-icon">
                  <FaRocket />
                </div>
              </div>
            )}

            <div className="project-content">
              <h3>{project.title}</h3>
              <div className="project-date">{project.date}</div>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>

              {/* GitHub ONLY for Astral Minds */}
              {project.github && (
                <div className="project-links">
                  <a
                    href={project.github}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
