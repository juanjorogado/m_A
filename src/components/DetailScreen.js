import React from 'react';
import arrowBack from '../assets/arrow-back.png';
import ReferencesList from './ReferencesList';

function DetailScreen({ meditation, onBack }) {
  return (
    <section className="detail">
      <header className="detail-meta">
        {meditation.author && <p>{meditation.author}</p>}
        {meditation.era && <p>{meditation.era}</p>}
        {meditation.source && <p>{meditation.source}</p>}
      </header>

      <div className="detail-body">
        {meditation.explanation && <p>{meditation.explanation}</p>}
        {meditation.context && <p>{meditation.context}</p>}
      </div>

      <button
        type="button"
        className="nav-arrow nav-arrow--back"
        onClick={onBack}
        aria-label="Volver"
      >
        <img src={arrowBack} alt="" draggable="false" />
      </button>

      <hr className="detail-divider" />

      <ReferencesList references={meditation.references} />
    </section>
  );
}

export default DetailScreen;
