import React from 'react';
import illustration from '../assets/illustration.png';
import arrowForward from '../assets/arrow-forward.png';

function IntroScreen({ meditation, onOpen }) {
  return (
    <section className="intro">
      <div className="intro-illustration" aria-hidden="true">
        <img src={illustration} alt="" draggable="false" />
      </div>

      <blockquote className="intro-quote">{meditation.quote}</blockquote>

      <button
        type="button"
        className="nav-arrow nav-arrow--forward"
        onClick={onOpen}
        aria-label="Abrir meditación"
      >
        <img src={arrowForward} alt="" draggable="false" />
      </button>
    </section>
  );
}

export default IntroScreen;
