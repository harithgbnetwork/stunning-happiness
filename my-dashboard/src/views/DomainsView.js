import React from 'react';
import SectionContainer from './SectionContainer'; // make sure this file exists

const DomainsView = () => {
  // Define the cards for this section
  const cards = [
    {
      title: 'Domains',
      description: 'Domain-related articles will appear here.',
      onClick: () => console.log('Domains card clicked'), // future click handler
    },
    // You can add more cards here later
    // {
    //   title: 'Domain Tips',
    //   description: 'Tips and best practices for domain management.',
    //   onClick: () => console.log('Domain Tips clicked'),
    // },
  ];

  return <SectionContainer header="Domains" cards={cards} />;
};

export default DomainsView;
