import React from 'react';
import './specials.css';
import greekSalad from '../../../assets/images/greek salad.webp';
import bruchetta from '../../../assets/images/bruchetta.webp';
import lemonDessert from '../../../assets/images/lemon dessert.webp';

const menuItems = [
  {
    id: 1,
    title: 'Greek salad',
    price: '$12.99',
    description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: greekSalad
  },
  {
    id: 2,
    title: 'Bruchetta',
    price: '$ 5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: bruchetta
  },
  {
    id: 3,
    title: 'Lemon Dessert',
    price: '$ 5.00',
    description: 'This comes straight from grandma\'s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.',
    image: lemonDessert
  }
];

const Specials = () => {
  return (
    <section className="specials">
      <div className="specials-container">
        <div className="specials-header">
          <h2 className="specials-title">This weeks specials!</h2>
          <button className="online-menu-button">Online Menu</button>
        </div>
        <div className="specials-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">{item.title}</h3>
                  <span className="card-price">{item.price}</span>
                </div>
                <p className="card-description">{item.description}</p>
                <a href="#delivery" className="delivery-link">
                  Order a delivery 🚴
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specials;

