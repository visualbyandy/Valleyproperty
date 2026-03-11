export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  type: 'House' | 'Condo' | 'Townhouse';
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Sun-Drenched Family Home',
    price: 425000,
    address: '1240 Oak Street',
    city: 'Sacramento',
    beds: 3,
    baths: 2,
    sqft: 1450,
    imageUrl: 'https://images.unsplash.com/photo-1703127659364-7fe29a993135?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGhvdXNlJTIwY2FsaWZvcm5pYXxlbnwwfHwwfHx8MA%3D%3D',
    type: 'House'
  },
  {
    id: '2',
    title: 'Modern Suburban Retreat',
    price: 585000,
    address: '882 Pine Avenue',
    city: 'Fresno',
    beds: 4,
    baths: 2.5,
    sqft: 1800,
    imageUrl: 'https://cdn.pixabay.com/photo/2026/02/24/14/28/rodzaqtana-property-10141641__340.png',
    type: 'House'
  },
  {
    id: '3',
    title: 'Cozy Valley Bungalow',
    price: 395000,
    address: '452 Maple Lane',
    city: 'Bakersfield',
    beds: 2,
    baths: 1,
    sqft: 1100,
    imageUrl: 'https://images.unsplash.com/photo-1576651997751-8313f097ef9f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhvdXNlJTIwY2FsaWZvcm5pYXxlbnwwfHwwfHx8MA%3D%3D',
    type: 'House'
  },
  {
    id: '4',
    title: 'Contemporary Townhome',
    price: 645000,
    address: '210 Cedar Court',
    city: 'Riverside',
    beds: 3,
    baths: 3,
    sqft: 1650,
    imageUrl: 'https://images.unsplash.com/photo-1761526628320-264f8ce834d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29udGVtcG9yYXJ5JTIwdG93biUyMGhvbWV8ZW58MHx8MHx8fDA%3D',
    type: 'Townhouse'
  },
  {
    id: '5',
    title: 'Charming Coastal Cottage',
    price: 725000,
    address: '77 Ocean View Dr',
    city: 'Eureka',
    beds: 3,
    baths: 2,
    sqft: 1550,
    imageUrl: 'https://images.unsplash.com/photo-1577618163295-29d57a40e2b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FsaWZvcm5pYSUyMGhvdXNlfGVufDB8fDB8fHww',
    type: 'House'
  },
  {
    id: '6',
    title: 'Spacious Garden Villa',
    price: 795000,
    address: '1502 Willow Way',
    city: 'Temecula',
    beds: 4,
    baths: 3,
    sqft: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1673286121437-ee387585d986?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2FsaWZvcm5pYSUyMGhvdXNlfGVufDB8fDB8fHww',
    type: 'House'
  }
];
