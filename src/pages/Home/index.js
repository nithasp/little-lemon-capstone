import React from 'react';
import Hero from './hero/hero';
import Specials from './specials/specials';
import Testimonials from './testimonials/testimonials';
import About from './about/about';

const Home = () => {
  return (
    <main>
      <Hero />
      <Specials />
      <Testimonials />
      <About />
    </main>
  );
};

export default Home;

