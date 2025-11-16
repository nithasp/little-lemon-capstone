import React from 'react';
import './about.css';
import aboutImage1 from '../../../assets/images/about/about1.webp';
import aboutImage2 from '../../../assets/images/about/about2.webp';
import aboutImage3 from '../../../assets/images/about/about3.webp';

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">Little Lemon</h2>
          <h3 className="about-subtitle">Chicago</h3>
          <p className="about-description">
            Amet luctus venenatis lectus magna fringilla. Ullamcorper dignissim cras tincidunt 
            lobortis feugiat vivamus at augue eget. Vel elit scelerisque mauris pellentesque 
            pulvinar pellentesque habitant morbi tristique senectus. Eleifend mi in nulla posuere 
            sollicitudin aliquam ultrices sagittis. Velit dignissim sodales ut eu sem integer.
          </p>
        </div>
        <div className="about-images">
          <img src={aboutImage3} alt="Restaurant interior" className="about-image-1" />
          <img src={aboutImage2} alt="Chef preparing food" className="about-image-2" />
        </div>
      </div>
    </section>
  );
};

export default About;

