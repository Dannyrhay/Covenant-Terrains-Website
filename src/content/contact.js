// One place for public contact details; the footer and the Contact page both read from here.
// Swap these for the confirmed details and account URLs.
export const CONTACT = {
  place: 'Accra, Ghana',
  email: 'covenantterrains@gmail.com',
  phone: '+233 56 047 7622',
};

export const SOCIAL_LINKS = [
  ['Facebook', 'https://facebook.com'],
  ['Instagram', 'https://instagram.com'],
  ['X', 'https://x.com'],
];

export const telHref = phone => `tel:${phone.replace(/\s/g, '')}`;
