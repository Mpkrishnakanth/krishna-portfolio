import React from 'react';
import { FaLaptopCode, FaChartBar, FaDatabase, FaCloud, FaTools } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    {
      id: 1,
      category: 'Programming Languages',
      icon: <FaLaptopCode />,
      skills: [
        'Python',
        'Java',
        'JavaScript',
        'R',
        'MATLAB'
      ]
    },
    {
      id: 2,
      category: 'Data Analysis & Analytics',
      icon: <FaChartBar />,
      skills: [
        'Statistical Analysis',
        'Data Visualization',
        'SQL Querying',
        'Python Analytics',
        'Business Intelligence',
        'KPI Tracking',
        'Reporting',
        'Analytics Insights',
        'Pricing Structures'
      ]
    },
    {
      id: 3,
      category: 'Libraries & Analytical Tools',
      icon: <FaTools />,
      skills: [
        'Pandas'
      ]
    },
    {
      id: 4,
      category: 'Databases & Data Warehousing',
      icon: <FaDatabase />,
      skills: [
        'MySQL',
        'NoSQL',
        'Oracle',
        'Amazon Redshift'
      ]
    },
    {
      id: 5,
      category: 'BI & Visualization Tools',
      icon: <FaChartBar />,
      skills: [
        'Power BI',
        'Tableau',
        'Amazon QuickSight',
        'MS Excel'
      ]
    },
    {
      id: 6,
      category: 'Cloud & Platforms',
      icon: <FaCloud />,
      skills: [
        'AWS',
        'Google Colab'
      ]
    },
    {
      id: 7,
      category: 'Web Development',
      icon: <FaLaptopCode />,
      skills: [
        'HTML',
        'CSS'
      ]
    },
    {
      id: 8,
      category: 'Version Control',
      icon: <FaTools />,
      skills: [
        'GitHub'
      ]
    },
    {
      id: 9,
      category: 'Productivity Tools',
      icon: <FaTools />,
      skills: [
        'MS Office',
        'MS Word'
      ]
    }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="section-header">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">Tools and technologies I work with</p>
      </div>

      <div className="skills-section">
        <div className="skills-categories">
          {skillsData.map((category) => (
            <div key={category.id} className="skill-category">
              <h3 className="skill-category-title">
                <span className="category-icon">{category.icon}</span>
                {category.category}:
              </h3>

              <p className="skill-list">
                {category.skills.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
