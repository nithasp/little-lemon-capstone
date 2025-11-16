import React from 'react';
import './testimonials.css';
import profile1 from '../../../assets/images/testimonial/testimonial1.jpg';
import profile2 from '../../../assets/images/testimonial/testimonial2.jpg';
import profile3 from '../../../assets/images/testimonial/testimonial3.jpg';
import profile4 from '../../../assets/images/testimonial/testimonial4.jpg';

const testimonials = [
  {
    id: 1,
    rating: 5,
    name: 'Sarah M.',
    review: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: profile1
  },
  {
    id: 2,
    rating: 5,
    name: 'John D.',
    review: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: profile2
  },
  {
    id: 3,
    rating: 5,
    name: 'Maria L.',
    review: 'This comes straight from grandma\'s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.',
    image: profile3
  },
  {
    id: 4,
    rating: 5,
    name: 'David R.',
    review: 'We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.',
    image: profile4
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <div className="testimonial-header">
                <img src={testimonial.image} alt={testimonial.name} className="profile-image" />
                <h4 className="customer-name">{testimonial.name}</h4>
              </div>
              <p className="review-text">{testimonial.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

