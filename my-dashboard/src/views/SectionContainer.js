import React from 'react';

/* Generic Section Container for multiple cards */
const SectionContainer = ({ header, cards }) => {
  return (
    <div>
      {/* Page Header / Breadcrumb */}
      <h1 style={{ marginBottom: '20px', fontSize: '12px', fontWeight: 200 }}>
        {header}
      </h1>

      {/* Floating Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {cards.map((card, index) => (
          <div
            key={index}
            className="notes-card getting-started-card"
            style={{ cursor: card.onClick ? 'pointer' : 'default' }}
            onClick={card.onClick}
          >
            <div className="card-title">{card.title}</div>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionContainer;
