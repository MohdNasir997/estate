export interface Category {
  id: string;
  name: string;
  count: number;
  image: string;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Luxury Homes',
    count: 24,
    image: '/assets/house_1.jpg',
  },
  {
    id: '2',
    name: 'Apartments',
    count: 18,
    image: '/assets/house_2.jpg',
  },
  {
    id: '3',
    name: 'Villas',
    count: 12,
    image: '/assets/house_3.jpg',
  },
  {
    id: '4',
    name: 'Commercial',
    count: 8,
    image: '/assets/house_4.jpg',
  },
  {
    id: '5',
    name: 'Land',
    count: 6,
    image: '/assets/house_5.jpg',
  },
  {
    id: '6',
    name: 'Condos',
    count: 15,
    image: '/assets/house_6.jpg',
  },
];
