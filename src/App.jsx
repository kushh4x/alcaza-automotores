import React from 'react';
import { Navigation, Hero, Inventory, Trust, Consignation, Contact, Footer } from './components';

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="inventory">
          <Inventory />
        </section>
        
        <section id="consignation">
          <Consignation />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
        
        <section id="trust">
          <Trust />
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
