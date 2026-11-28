import React, { useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import Hero from '../../components/Hero';
import About from '../../components/About';
import Programs from '../../components/Programs';
import Spaces from '../../components/Spaces';
import RecoveryStories from '../../components/RecoveryStories';
import Staff from '../../components/Staff';
import Patent from '../../components/Patent';
import ContactForm from '../../components/ContactForm';
import { INSTITUTION_INFO } from '../../constants';

const Home: React.FC = () => {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }, []);

  return (
    <div>
      <main>
        <Hero />
        <About />
        <Programs />
        <Spaces />
        <RecoveryStories />
        <Staff />
        <Patent />
        <ContactForm />
      </main>

      <div className="s-mobilebar">
        <a href={INSTITUTION_INFO.telHref} className="s-btn s-btn--ghost">
          <Phone size={17} aria-hidden="true" />
          전화 상담
        </a>
        <a href="#contact" className="s-btn s-btn--primary">
          <Calendar size={17} aria-hidden="true" />
          상담 예약
        </a>
      </div>
    </div>
  );
};

export default Home;
