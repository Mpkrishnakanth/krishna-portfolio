import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';


 
const Contact = () => {
  const contactInfo = [
    {
      id: 1,
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'kmarkondapatnaikuni@gmail.com',
      link: 'mailto:kmarkondapatnaikuni@gmail.com'
    },
    {
      id: 2,
      icon: <FaPhone />,
      label: 'Phone',
      value: '+1 (602) 587 6990 ',
      link: 'tel:+16025876990'
    },
    {
      id: 3,
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Tempe, AZ',
      link: null
    }
  ];

  return (
    <section className="contact section" id="contact">
      <div className="contact-section">
        <div className="contact-info">
          <h2>Let's Work Together</h2>
          <p>
          I’m always open to learning about new projects and opportunities.
          If you have a question or simply want to connect, don’t hesitate to reach out!
          </p>

          <div className="contact-details">
            {contactInfo.map((item) => (
              <div key={item.id} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <div className="contact-text">
                  <strong>{item.label}</strong>
                  {item.link ? (
                    <a href={item.link}>{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-animation">
          <FaPaperPlane className="floating-icon" />
        </div>
      </div>
    </section>
  );
};

export default Contact;