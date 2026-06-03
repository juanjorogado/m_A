import React from 'react';

function formatReference(reference) {
  if (reference.author) {
    return `${reference.title}, ${reference.author}`;
  }
  return reference.title;
}

function ReferencesList({ references }) {
  if (!references || references.length === 0) {
    return null;
  }

  return (
    <ul className="references-list">
      {references.map((reference, index) => (
        <li key={index} className="reference-item">
          {reference.url ? (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reference-link"
            >
              {formatReference(reference)}
            </a>
          ) : (
            <span className="reference-link">{formatReference(reference)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default ReferencesList;
