import React from 'react';
import { useChefData } from '../../data/ChefData';
import './About.css';

const About = () => {
  const { chefInfo, careerHistory, skills } = useChefData();

  return (
    <div className="about-page">
      <section className="about-section">
        <div className="container">
          <div className="about-wrapper">
            <div className="about-content">
              <div className="section-header">
                <h2 className="section-title">אודותיי</h2>
                <p className="section-subtitle">{chefInfo.subtitle}</p>
              </div>
              
              <div className="about-text">
                <p className="lead">{chefInfo.description}</p>
              </div>

              {/* Career History */}
              <div className="career-history">
                <h3>היסטוריה תעסוקתית</h3>
                {careerHistory.map((item, index) => (
                  <div key={index} className="career-item">
                    <div className="career-year">{item.period}</div>
                    <div className="career-content">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="skills-section">
                <h3>מיומנויות מקצועיות</h3>
                <div className="skills-grid">
                  {skills.map((skill, index) => (
                    <div key={index} className="skill-item">
                      <span className="skill-icon">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="about-image">
              <div className="image-placeholder">
                <span>תמונה: שף במטבח</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
